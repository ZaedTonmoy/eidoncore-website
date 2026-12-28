// Turns the help docs' Markdown (plus the Documentation.AI components the docs use) into HTML
// for the /docs page. build-docs.sh has already pointed every link to another guide at
// "#<page path>/<section>", which is also the id each heading gets here.

type Attrs = Record<string, string>;

const COMPONENTS =
  "Steps|Step|Tabs|Tab|Columns|Card|Callout|ExpandableGroup|Expandable|CodeGroup|Image";
const TAG = new RegExp(`</?(?:${COMPONENTS})\\b(?:"[^"]*"|[^">])*>`, "g");
const TAG_LINE = new RegExp(`^<(${COMPONENTS})\\b((?:"[^"]*"|[^">])*?)(/?)>$`);
const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

const CALLOUT_LABELS: Record<string, string> = {
  info: "Note",
  tip: "Tip",
  alert: "Important",
  success: "Good to know",
};

function esc(s: string) {
  return s
    .replace(/&(?!#?\w+;)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Same rule as the hosted docs, so a section link works in both places. */
export function headingSlug(text: string) {
  return text
    .replace(/`|\*\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-|-$/g, "");
}

function link(href: string, html: string, className = "") {
  const external = /^https?:/.test(href) && !href.startsWith("https://eidoncore.com/");
  const cls = className ? ` class="${className}"` : "";
  return `<a href="${esc(href)}"${cls}${external ? ' target="_blank" rel="noopener"' : ""}>${html}</a>`;
}

function inline(source: string): string {
  // Code spans and escaped characters are set aside first, so nothing inside them is formatted.
  const kept: string[] = [];
  const keep = (html: string) => `\u0000${kept.push(html) - 1}\u0000`;
  return esc(
    source
      .replace(/`([^`]+)`/g, (_, code: string) => keep(`<code>${esc(code)}</code>`))
      .replace(/\\([\\`*_{}[\]()#+\-.!|<>])/g, (_, char: string) => keep(esc(char)))
  )
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, href: string) => link(href, text))
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\u0000(\d+)\u0000/g, (_, i: string) => kept[Number(i)]);
}

function parseAttrs(source: string): Attrs {
  const attrs: Attrs = {};
  for (const m of source.matchAll(/([\w-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
  return attrs;
}

function dedent(lines: string[]) {
  const indents = lines.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut));
}

function table(rows: string[]) {
  const cells = (row: string) =>
    row
      .trim()
      .replace(/^\||\|$/g, "")
      .split(/(?<!\\)\|/)
      .map((c) => inline(c.trim()));
  const hasRule = rows.length > 1 && /^[\s|:-]+$/.test(rows[1]);
  const head = cells(rows[0]).map((c) => `<th>${c}</th>`).join("");
  const body = rows
    .slice(hasRule ? 2 : 1)
    .map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="docs-table-wrapper"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function component(name: string, attrs: Attrs, body: () => string): string {
  const title = attrs.title ? inline(attrs.title) : "";
  switch (name) {
    case "Steps":
      return `<ol class="docs-steps">${body()}</ol>`;
    case "Step":
      return `<li><p class="docs-step-title">${title}</p>${body()}</li>`;
    case "Tabs":
      return `<div class="docs-tabs">${body()}</div>`;
    case "Tab":
      return `<section class="docs-tab"><p class="docs-tab-title">${title}</p>${body()}</section>`;
    case "Columns":
      return `<div class="docs-cards docs-cards-${attrs.cols === "3" ? 3 : 2}">${body()}</div>`;
    case "Card":
      return `<div class="docs-card"><p class="docs-card-title">${attrs.href ? link(attrs.href, title) : title}</p>${body()}</div>`;
    case "Callout": {
      const kind = attrs.kind in CALLOUT_LABELS ? attrs.kind : "info";
      return `<div class="docs-callout docs-callout-${kind}"><p class="docs-callout-title">${title || CALLOUT_LABELS[kind]}</p>${body()}</div>`;
    }
    case "Expandable":
      return `<details${attrs["default-open"] === "true" ? " open" : ""}><summary>${title}</summary>${body()}</details>`;
    case "Image": {
      const size = attrs.width && attrs.height ? ` width="${esc(attrs.width)}" height="${esc(attrs.height)}"` : "";
      const caption = attrs.caption ? `<figcaption>${inline(attrs.caption)}</figcaption>` : "";
      return `<figure><img src="${esc(attrs.src || "")}" alt="${esc(attrs.alt || "")}"${size} loading="lazy" decoding="async">${caption}</figure>`;
    }
    default:
      return body();
  }
}

function render(lines: string[], heading: (level: number, text: string) => string): string {
  const inner = (block: string[]) => render(dedent(block), heading);
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const text = line.trim();

    if (!text) {
      i++;
      continue;
    }

    if (text.startsWith("```")) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith("```"); i++) code.push(lines[i]);
      i++;
      const source = dedent(code).join("\n").trimEnd();
      html += `<div class="docs-code-block"><div class="docs-code-header"><span class="docs-code-lang">${esc(text.slice(3).trim() || "code")}</span><button class="docs-copy-btn" data-code="${encodeURIComponent(source)}">Copy</button></div><pre><code>${esc(source)}</code></pre></div>`;
      continue;
    }

    const tag = text.match(TAG_LINE);
    if (tag) {
      const [, name, attrs, selfClosing] = tag;
      const block: string[] = [];
      i++;
      if (!selfClosing) {
        for (let depth = 1; i < lines.length; i++) {
          const t = lines[i].trim();
          if (t === `</${name}>` && --depth === 0) break;
          if (t.match(TAG_LINE)?.[1] === name && !t.endsWith("/>")) depth++;
          block.push(lines[i]);
        }
        i++;
      }
      html += component(name, parseAttrs(attrs), () => inner(block));
      continue;
    }

    if (text.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
      html += table(rows);
      continue;
    }

    const head = text.match(/^(#{2,5})\s+(.+)/);
    if (head) {
      html += heading(head[1].length, head[2]);
      i++;
      continue;
    }

    if (/^---+$/.test(text)) {
      html += "<hr>";
      i++;
      continue;
    }

    if (text.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i++].trim().replace(/^>\s?/, ""));
      }
      html += `<blockquote>${inner(quote)}</blockquote>`;
      continue;
    }

    const first = line.match(LIST_ITEM);
    if (first) {
      const indent = first[1].length;
      const ordered = /\d/.test(first[2]);
      let items = "";
      while (i < lines.length) {
        const item = lines[i].match(LIST_ITEM);
        if (!item || item[1].length !== indent || /\d/.test(item[2]) !== ordered) break;
        const block: string[] = [];
        let next = i + 1;
        // An item owns every deeper-indented line after it, blank lines in between included.
        while (next < lines.length) {
          const l = lines[next];
          if (l.trim() && l.length - l.trimStart().length <= indent) break;
          block.push(l);
          next++;
        }
        const lead = [item[3]];
        while (block.length && block[0].trim() && !LIST_ITEM.test(block[0]) && !/^[<|>#`]/.test(block[0].trim())) {
          lead.push(block.shift()!.trim());
        }
        items += `<li>${inline(lead.join(" "))}${inner(block)}</li>`;
        i = next;
      }
      const start = ordered && first[2] !== "1." ? ` start="${parseInt(first[2], 10)}"` : "";
      html += ordered ? `<ol${start}>${items}</ol>` : `<ul>${items}</ul>`;
      continue;
    }

    const para = [text];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,5}\s|>|```|\||---+$)/.test(lines[i].trim()) &&
      !TAG_LINE.test(lines[i].trim()) &&
      !LIST_ITEM.test(lines[i])
    ) {
      para.push(lines[i++].trim());
    }
    html += `<p>${inline(para.join(" "))}</p>`;
  }
  return html;
}

/**
 * @param path   the page's path in the docs, used as the start of every heading id
 * @param demote levels to push headings down by, for a page shown inside a larger guide
 */
export function renderDocsMarkdown(source: string, path: string, demote = 0) {
  const headings: { id: string; text: string; level: number }[] = [];
  const used = new Map<string, number>();
  const lines = source
    .split(/(```[\s\S]*?```)/)
    // Each component tag gets its own line; code blocks are left as they are.
    .map((part, i) => (i % 2 ? part : part.replace(TAG, (tag) => `\n${tag.replace(/\s*\n\s*/g, " ")}\n`)))
    .join("")
    .split("\n");

  const html = render(lines, (level, text) => {
    const slug = headingSlug(text);
    const seen = used.get(slug) ?? 0;
    used.set(slug, seen + 1);
    const id = `${path}/${slug}${seen ? `-${seen}` : ""}`;
    headings.push({ id, text: text.replace(/`|\*\*/g, ""), level: level + demote });
    return `<h${level + demote} id="${esc(id)}">${inline(text)}</h${level + demote}>`;
  });
  return { html, headings };
}
