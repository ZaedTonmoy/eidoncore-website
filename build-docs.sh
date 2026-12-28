#!/bin/bash
# ============================================
# Build client-docs markdown → nextjs-homepage/src/data/docs.json
# Reads every .md from ../client-docs/ (or the folder given as $1) and
# outputs a single JSON array to nextjs-homepage/src/data/docs.json,
# the file the /docs page imports at build time.
# ============================================

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DOCS_SRC="${1:-$SCRIPT_DIR/../client-docs}"
OUT="$SCRIPT_DIR/nextjs-homepage/src/data/docs.json"

if [ ! -d "$DOCS_SRC" ]; then
  echo "Error: client-docs directory not found at $DOCS_SRC"
  exit 1
fi

echo "Building docs.json from $DOCS_SRC ..."

python3 - "$DOCS_SRC" "$OUT" <<'PYEOF'
import sys, os, json, re, posixpath, unicodedata

docs_src = sys.argv[1]
out_path = sys.argv[2]

CATEGORIES = {
    'getting-started': 'Getting Started', 'onboarding': 'Getting Started', 'dashboard': 'Getting Started',
    'projects': 'Core Features', 'tasks': 'Core Features', 'clients': 'Core Features',
    'invoicing': 'Core Features', 'expenses': 'Core Features', 'services': 'Core Features', 'messaging': 'Core Features',
    'proposals': 'Core Features', 'tickets': 'Core Features',
    'team': 'Team & Workflow', 'automations': 'Team & Workflow',
    'reports': 'Team & Workflow', 'notifications': 'Team & Workflow',
    'ai-copilot': 'Team & Workflow', 'email-integration': 'Team & Workflow',
    'mobile': 'Team & Workflow',
    'ai-connector': 'Configuration',
    'settings': 'Configuration', 'client-portal': 'Configuration', 'files': 'Configuration',
    'intake-forms': 'Configuration', 'security': 'Configuration',
    'keyboard-shortcuts': 'Configuration',
}

# Files inside subdirectories that should be extracted as standalone articles
# instead of being merged into the parent directory article.
# Format: { 'parent-dir': { 'filename.md': 'slug' } }
STANDALONE_FILES = {
    'settings': { 'ai-connector.md': 'ai-connector' },
}

# Human-readable titles for directory-based (merged) articles
DIR_TITLES = {
    'settings': 'Settings', 'invoicing': 'Invoicing', 'clients': 'Clients',
    'tasks': 'Tasks', 'client-portal': 'Client Portal', 'notifications': 'Notifications',
    'security': 'Security', 'services': 'Services', 'proposals': 'Proposals',
    'tickets': 'Tickets',
}

ICONS = {
    'getting-started': 'play-circle', 'onboarding': 'clipboard', 'dashboard': 'layout',
    'projects': 'folder', 'tasks': 'check-circle', 'clients': 'users',
    'invoicing': 'wallet', 'services': 'wrench', 'messaging': 'message-circle',
    'proposals': 'file-text',
    'tickets': 'life-buoy',
    'team': 'user-plus', 'automations': 'zap', 'reports': 'bar-chart',
    'notifications': 'bell', 'settings': 'settings', 'client-portal': 'globe',
    'files': 'file', 'intake-forms': 'edit', 'security': 'lock',
    'keyboard-shortcuts': 'command',
    'ai-connector': 'bot',
    'expenses': 'wallet', 'ai-copilot': 'bot', 'email-integration': 'message-circle',
    'mobile': 'globe',
}

ORDER = {
    'getting-started': 1, 'onboarding': 2, 'dashboard': 3,
    'projects': 4, 'tasks': 5, 'clients': 6, 'invoicing': 7,
    'services': 8, 'messaging': 9, 'proposals': 10,
    'tickets': 11,
    'team': 12, 'automations': 13,
    'reports': 14, 'notifications': 15, 'ai-connector': 16,
    'settings': 17,
    'client-portal': 18, 'files': 19, 'intake-forms': 20, 'security': 21,
    'keyboard-shortcuts': 22,
    # Pages added after the original list; fractional orders slot them in place.
    'expenses': 7.5, 'ai-copilot': 15.5, 'email-integration': 15.6, 'mobile': 15.7,
}

def slug_of(heading):
    """Heading id, by the same rule as the hosted docs (and headingSlug in docs-markdown.ts)."""
    text = re.sub(r'`|\*\*', '', heading)
    text = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', text).lower()
    text = unicodedata.normalize('NFKD', text)
    text = ''.join(c for c in text if c.isalnum() or c.isspace() or c in '_-')
    return re.sub(r'[\s_-]+', '-', text.strip()).strip('-')

problems = []

def resolve_link(target, page):
    """Turn a link to another docs page into "#<page path>/<section>", the ids the /docs page uses."""
    if re.match(r'(https?:|mailto:|tel:)', target):
        return target
    path, _, section = target.partition('#')
    if path.startswith('/'):
        path = path[1:]
    elif path:
        path = posixpath.normpath(posixpath.join(posixpath.dirname(page), path))
    else:
        path = page
    path = re.sub(r'\.md$', '', path).rstrip('/')
    if path == 'changelog':
        return '/changelog/'
    if path in ('', 'index'):
        path = 'getting-started'
        section = ''
    if path not in PAGES:
        print(f'Warning: {page}: no page for the link {target}')
    elif section and section not in PAGES[path]:
        print(f'Warning: {page}: no section for the link {target}')
    return f'#{path}/{section}' if section else f'#{path}'

def clean(text, page):
    """Drop what the /docs page can't show and point links at its own sections."""
    # MDX comments ({/* ... */}, e.g. VERIFY notes for reviewers) are hidden on
    # Documentation.ai, so hide them here too.
    text = re.sub(r'\{/\*.*?\*/\}', '', text, flags=re.S)
    # Diagrams need a drawing library the website doesn't load.
    text = re.sub(r'```mermaid\n.*?```\n?', '', text, flags=re.S)
    text = re.sub(r'(\]\(|href=")([^)"\s]+)', lambda m: m[1] + resolve_link(m[2], page), text)
    return re.sub(r'\n{3,}', '\n\n', text).strip()

def parse_md_file(filepath):
    """Parse a markdown file, returning (title, body_content)."""
    with open(filepath, 'r', encoding='utf-8') as f:
        raw = f.read()

    title = None
    body = raw
    if raw.startswith('---'):
        end = raw.find('---', 3)
        if end != -1:
            fm = raw[3:end]
            body = raw[end+3:].strip()
            for line in fm.strip().split('\n'):
                if line.startswith('title:'):
                    title = line[6:].strip().strip('"').strip("'")

    # Fallback: extract title from first H1
    if not title:
        title_match = re.match(r'^#\s+(.+)', body)
        title = title_match.group(1).strip() if title_match else None

    # Content = everything after frontmatter, skip H1 if present
    lines = body.split('\n')
    content_start = 0
    for i, line in enumerate(lines):
        if line.startswith('# '):
            content_start = i + 1
            break
    content = '\n'.join(lines[content_start:]).strip()
    return title, content


# Every page and its section ids, to check links against.
PAGES = {}
for root, dirs, files in os.walk(docs_src):
    dirs[:] = [d for d in dirs if not d.startswith('.') and d in CATEGORIES]
    for f in files:
        if f.endswith('.md'):
            path = os.path.relpath(os.path.join(root, f), docs_src)[:-3].replace(os.sep, '/')
            body = re.sub(r'```.*?```', '', parse_md_file(os.path.join(root, f))[1], flags=re.S)
            PAGES[path] = {slug_of(h) for h in re.findall(r'^#{1,6} +(.+)$', body, flags=re.M)}

def page_of(filepath):
    """One docs page: its path in the docs, its title and its text."""
    path = os.path.relpath(filepath, docs_src)[:-3].replace(os.sep, '/')
    title, content = parse_md_file(filepath)
    title = title or path.split('/')[-1].replace('-', ' ').title()
    return {'path': path, 'title': title, 'content': clean(content, path)}

def add_article(slug, title, pages):
    if slug not in CATEGORIES:
        problems.append(f'{slug}: add it to CATEGORIES, ICONS and ORDER in build-docs.sh, or it never shows')
        return
    articles.append({
        'slug': slug,
        'title': title,
        'category': CATEGORIES[slug],
        'icon': ICONS.get(slug, 'book'),
        'order': ORDER.get(slug, 99),
        'pages': pages,
    })

articles = []
processed_slugs = set()

# First pass: process subdirectories (e.g., services/) — all .md files become one article
for entry in sorted(os.listdir(docs_src)):
    entry_path = os.path.join(docs_src, entry)
    if not os.path.isdir(entry_path) or entry.startswith('.'):
        continue
    slug = entry
    if slug not in CATEGORIES:
        if any(f.endswith('.md') for f in os.listdir(entry_path)):
            add_article(slug, slug, [])
        continue

    # Collect .md files, putting overview.md first then rest alphabetically
    # Exclude standalone files that will be processed separately
    standalone_map = STANDALONE_FILES.get(slug, {})
    all_md = sorted(f for f in os.listdir(entry_path) if f.endswith('.md') and f not in standalone_map)
    
    # Process standalone files as separate articles
    for sa_file, sa_slug in standalone_map.items():
        sa_path = os.path.join(entry_path, sa_file)
        if os.path.exists(sa_path):
            page = page_of(sa_path)
            add_article(sa_slug, page['title'], [page])
            processed_slugs.add(sa_slug)
    
    if not all_md:
        continue
    md_files = []
    if 'overview.md' in all_md:
        md_files.append('overview.md')
        all_md.remove('overview.md')
    md_files.extend(all_md)

    # Use the directory title map, then fall back to slug
    article_title = DIR_TITLES.get(slug, slug.replace('-', ' ').title())

    add_article(slug, article_title, [page_of(os.path.join(entry_path, f)) for f in md_files])
    processed_slugs.add(slug)

# Second pass: process top-level .md files (skip if slug already handled by a subdirectory)
for fname in sorted(os.listdir(docs_src)):
    if not fname.endswith('.md') or fname == 'index.md' or fname == 'changelog.md':
        continue
    slug = fname[:-3]
    if slug in processed_slugs:
        continue
    page = page_of(os.path.join(docs_src, fname))
    add_article(slug, page['title'], [page])

if problems:
    sys.exit('Docs not built:\n  ' + '\n  '.join(problems))

articles.sort(key=lambda a: a['order'])

with open(out_path, 'w', encoding='utf-8') as f:
    json.dump(articles, f, indent=2, ensure_ascii=False)

print(f"✓ Generated {out_path} with {len(articles)} articles")
PYEOF
