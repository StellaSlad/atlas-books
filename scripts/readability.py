#!/usr/bin/env python3
"""
THE READABILITY GATE.

Companion to the citation gate in src/content/config.ts. That one makes the
sourcing rule mechanical; this one does the same for the sentence-length rule,
for the same reason -- a rule a writer has to remember is a rule that decays.

The audience is adult dark academia readers worldwide, many of them reading
English as a second or third language, arriving from a search engine on a phone.
The site average (Flesch ~60, ~15 words per sentence) is fine and is not the
problem. The problem is the long tail: one 47-word sentence undoes a page of
careful work, because the reader stalls and re-reads.

Thresholds, measured against the 26 pages as they stood on 2026-09-21:
    > 30 words   WARN    -- must be justified, see docs/07 on the exceptions
    > 40 words   FAIL    -- a defect regardless of how well it reads aloud

Usage:
    python scripts/readability.py                       # whole site
    python scripts/readability.py src/content/analysis/foo.md
    python scripts/readability.py --max 30 --fail-over 40
"""
import argparse
import glob
import re
import sys

if hasattr(sys.stdout, "reconfigure"):          # em dashes on a Windows console
    sys.stdout.reconfigure(encoding="utf-8")

WARN_OVER = 30
FAIL_OVER = 40

# Idioms and figurative phrases flagged in the 2026-09-21 readability pass.
# Each is a small wall for a non-native reader. The value is the plain
# alternative; an empty value means "decide in context, there is no single swap".
# Keep one only when it carries the argument -- see docs/07-essay-prompt.md.
IDIOMS = {
    r"holding pattern": "a long stretch where nothing is resolved",
    r"root(s|ing|ed)? for": "side with",
    r"bounce[sd]? (off|hard)": "give up on / be badly disappointed",
    r"(doing|does) (more |real |the )?work": "matters more than it looks",
    r"on the strength of": "because of",
    r"scratch the same itch": "give you the same thing",
    r"at the hands of": "killed by / done by",
    r"full ride": "full scholarship",
    r"at arm's length": "at a distance",
    r"low-hanging": "easy",
    r"cuts? both ways": "",
    r"on the nose": "",
    r"thumb on the scale": "",
    r"earns? its place": "",
    r"a (structural )?tell\b": "a clue",
    r"comes? due": "is asked for",
    r"repays attention": "is worth looking at closely",
    r"rhymes? (almost )?line for line": "matches point for point",
    r"pleased with itself": "smug",
    r"trip(s|ped)? (people|you) up": "confuse",
    r"sitting with": "thinking about",
    r"caught fire": "became popular",
    r"set pieces": "action scenes",
    r"close in\b": "from inside (a head)",
    r"category error": "mistakes what kind of thing it is",
    r"orthogonal": "unrelated",
    r"\berudition\b": "scholarship",
    r"\brarefied\b": "rare and exclusive",
    r"\bcoy\b": "evasive",
    r"\bcompounds?\b": "makes worse",
    r"propagates?": "spreads",
    r"like[- ]for[- ]like": "directly",
}


def syllables(word):
    word = re.sub(r"[^a-z]", "", word.lower())
    if not word:
        return 0
    count, prev_vowel = 0, False
    for ch in word:
        is_vowel = ch in "aeiouy"
        if is_vowel and not prev_vowel:
            count += 1
        prev_vowel = is_vowel
    if word.endswith("e") and count > 1:
        count -= 1
    return max(count, 1)


def prose_of(path):
    """Body prose only: no frontmatter, headings, tables, callout markers or code."""
    text = open(path, encoding="utf-8").read()
    if text.startswith("---"):
        text = text.split("---", 2)[2]
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)

    kept = []
    for line in text.split("\n"):
        s = line.strip()
        if s.startswith("#") or s.startswith("|") or s.startswith("---"):
            continue
        if re.match(r"^>\s*\[!", s):        # callout opener, not prose
            continue
        s = re.sub(r"^>\s*", "", s)         # callout / aside body stays in scope
        s = re.sub(r"^([-*+]|\d+\.)\s+", "", s)
        kept.append(s)

    body = "\n".join(kept)
    body = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", body)
    body = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", body)    # keep link text
    body = body.replace("||", "")                           # inline spoiler pipes
    body = re.sub(r"[*_`]", "", body)
    return re.sub(r"\n{2,}", "\n\n", body)


def sentences_of(body):
    body = re.sub(r"\b(Mr|Mrs|Ms|Dr|St|vs|etc|e\.g|i\.e|Prof)\.", r"\1<DOT>", body)
    out = []
    for para in body.split("\n\n"):
        para = " ".join(para.split())
        if not para:
            continue
        for s in re.split(r"(?<=[.!?])\s+(?=[A-Z\"“'(])", para):
            s = s.replace("<DOT>", ".").strip()
            if len(s.split()) >= 3:
                out.append(s)
    return out


def check(path, warn_over, fail_over):
    sents = sentences_of(prose_of(path))
    if not sents:
        return 0, 0

    words = sum(len(s.split()) for s in sents)
    sylls = sum(syllables(w) for s in sents for w in s.split())
    avg = words / len(sents)
    flesch = 206.835 - 1.015 * avg - 84.6 * (sylls / words)

    long_ones = sorted(
        (s for s in sents if len(s.split()) > warn_over),
        key=lambda s: -len(s.split()),
    )
    fails = [s for s in long_ones if len(s.split()) > fail_over]

    hits = []
    joined = " ".join(sents)
    for pattern, plain in IDIOMS.items():
        for m in re.finditer(pattern, joined, re.I):
            hits.append((m.group(0), plain))

    status = "FAIL" if fails else ("WARN" if long_ones or hits else "ok")
    print(f"\n{status:4}  {path}")
    print(f"      {len(sents)} sentences | avg {avg:.1f} words | Flesch {flesch:.0f} "
          f"| over {warn_over}w: {len(long_ones)} | over {fail_over}w: {len(fails)}")

    for s in long_ones:
        n = len(s.split())
        mark = "FAIL" if n > fail_over else "warn"
        print(f"      [{mark} {n}w] {s}")
    for phrase, plain in hits:
        suffix = f"  ->  {plain}" if plain else "  ->  (no single swap; decide in context)"
        print(f"      [idiom] \"{phrase}\"{suffix}")

    return len(fails), len(long_ones)


def main():
    ap = argparse.ArgumentParser(description="Readability gate for Atlas Six Notes.")
    ap.add_argument("paths", nargs="*", help="files to check; default is all content")
    ap.add_argument("--max", type=int, default=WARN_OVER, dest="warn",
                    help=f"warn above this many words (default {WARN_OVER})")
    ap.add_argument("--fail-over", type=int, default=FAIL_OVER, dest="fail",
                    help=f"fail above this many words (default {FAIL_OVER})")
    args = ap.parse_args()

    paths = args.paths or [
        p for p in sorted(glob.glob("src/content/*/*.md"))
        if not p.endswith("README.md")
    ]
    if not paths:
        print("No content files found. Run from the repository root.")
        return 2

    total_fail = total_warn = 0
    for p in paths:
        f, w = check(p, args.warn, args.fail)
        total_fail += f
        total_warn += w

    print(f"\n{'=' * 60}")
    print(f"{len(paths)} page(s) | {total_warn} sentence(s) over {args.warn}w "
          f"| {total_fail} over {args.fail}w")
    if total_fail:
        print(f"FAIL: {total_fail} sentence(s) over {args.fail} words. "
              f"These are defects. Split them.")
        return 1
    print("PASS: no sentence over the hard limit.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
