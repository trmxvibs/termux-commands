import json
import re
from pathlib import Path

ROOT = Path(r"D:\termux-commands")
COMMANDS_DIR = ROOT / "commands"
OUT_FILE = ROOT / "assets" / "commands-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)


def clean_md(text: str) -> str:
    text = re.sub(r"\*\*(.*?)\*\*", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def parse_file(path: Path):
    letter = path.stem.upper()
    content = path.read_text(encoding="utf-8", errors="ignore")
    sections = re.split(r"(?m)^##\s+", content)
    items = []
    for sec in sections[1:]:
        lines = sec.splitlines()
        header = lines[0].strip()
        m = re.match(r"`([^`]+)`(?:\s*\(([^)]+)\))?", header)
        if not m:
            continue
        name = m.group(1).strip()
        subtitle = m.group(2).strip() if m.group(2) else ""

        body = "\n".join(lines[1:])

        desc_m = re.search(
            r"\*\*Description:\*\*\s*(.*?)(?=\n\s*\*\*Use Case:\*\*|\n\s*###|\n---|$)",
            body,
            re.S,
        )
        desc = clean_md(desc_m.group(1)) if desc_m else ""

        use_m = re.search(
            r"\*\*Use Case:\*\*\s*(.*?)(?=\n\s*###|\n---|$)",
            body,
            re.S,
        )
        use_case = clean_md(use_m.group(1)) if use_m else ""

        examples = re.findall(r"```(?:bash|sh|shell)?\n(.*?)```", body, re.S)
        example = examples[0].strip() if examples else name
        output = examples[1].strip() if len(examples) > 1 else ""

        items.append(
            {
                "name": name,
                "subtitle": subtitle,
                "letter": letter,
                "description": desc,
                "useCase": use_case,
                "example": example,
                "output": output,
            }
        )
    return items


all_commands = []
for md_file in sorted(COMMANDS_DIR.glob("*.md")):
    all_commands.extend(parse_file(md_file))

OUT_FILE.write_text(
    "window.TERMUX_COMMANDS = " + json.dumps(all_commands, indent=2, ensure_ascii=False) + ";\n",
    encoding="utf-8",
)
print(f"Generated {len(all_commands)} commands -> {OUT_FILE}")
