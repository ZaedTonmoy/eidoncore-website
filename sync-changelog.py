#!/usr/bin/env python3
"""Convert changelog.json to changelog.md for Documentation.ai.

Writes the same <Update> layout the docs repo's changelog.md uses, so a sync never
changes how the Documentation.ai changelog looks. Curly braces in release notes are
wrapped in code spans and "<" is escaped, because bare braces or angle brackets break
the Documentation.ai (MDX) build.
"""
import json, re, sys

src = sys.argv[1] if len(sys.argv) > 1 else "changelog/changelog.json"
dst = sys.argv[2] if len(sys.argv) > 2 else "changelog.md"

data = json.load(open(src, encoding="utf-8"))

TYPE_LABELS = {"feature": "🚀 New", "improvement": "✨ Improved", "fix": "🐛 Fixed"}
TYPE_ORDER = ["feature", "improvement", "fix"]

# Tags are picked from the release title and summary: the three topics mentioned most.
TAGS = [
    ("Billing", r"invoic|billing|payment|refund|autopay|credit note|tax|quickbooks|xero|pay "),
    ("AI", r"\bai\b|copilot|connector"),
    ("Messaging", r"messag|chat"),
    ("Projects", r"project"),
    ("Tasks", r"task"),
    ("Proposals", r"proposal"),
    ("Tickets", r"ticket"),
    ("CRM", r"crm|organization"),
    ("Client Portal", r"portal"),
    ("Offerings", r"offering|catalog|cart|store"),
    ("Mobile", r"phone|mobile|pwa"),
    ("Security", r"security|sign-out|sign out|password|2fa|authenticator"),
    ("Notifications", r"notification"),
    ("Plans", r"plan|lifetime|allowance|limit"),
    ("Automations", r"automation"),
    ("Reports", r"report"),
    ("Localization", r"german|translat|locali|language"),
    ("Performance", r"faster|performance|speed"),
    ("Email", r"email|gmail"),
]


def version_key(v):
    return tuple(int(x) for x in re.findall(r"\d+", v))


def tags_for(entry):
    text = (entry.get("title", "") + " " + entry.get("summary", "")).lower()
    scored = []
    for i, (name, pattern) in enumerate(TAGS):
        n = len(re.findall(pattern, text))
        if n:
            scored.append((-n, i, name))
    scored.sort()
    return [s[2] for s in scored[:3]] or ["Platform"]


def attr(text):
    return text.replace('"', "&quot;")


def body(text):
    text = re.sub(r"(\{+[^}]*\}+)", r"`\1`", text)
    return text.replace("<", "&lt;")


lines = [
    "---",
    'title: "Changelog"',
    'description: "All notable changes, new features, improvements, and bug fixes across every Eidoncore platform release."',
    "---",
    "",
    "All notable changes to the EidonCore platform.",
    "",
]

for entry in sorted(data, key=lambda e: version_key(e["version"]), reverse=True):
    lines.append(
        f'<Update label="{entry["date"]}" description="v{entry["version"]} — {attr(entry["title"])}" '
        f"tags={{{json.dumps(tags_for(entry))}}}>"
    )
    lines.append("")
    if entry.get("summary"):
        lines.append(f'> {body(entry["summary"])}')
        lines.append("")

    grouped = {}
    for c in entry.get("changes", []):
        grouped.setdefault(c.get("type", "feature"), []).append(c["text"])

    for t in TYPE_ORDER:
        if t in grouped:
            lines.append(f"### {TYPE_LABELS[t]}")
            for item in grouped[t]:
                lines.append(f"- {body(item)}")
            lines.append("")

    lines.append("</Update>")
    lines.append("")

with open(dst, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"✓ Generated {dst} with {len(data)} versions ({len(lines)} lines)")
