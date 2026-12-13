"""Refresh collection.md from a fetched paper repository, without reading local edits.

Usage: python3 _scripts/sync_collection.py ../01awesome-hyperbolics [--check]
Fetch the paper repository's origin/main first. Run a Jekyll build after syncing.
"""

import argparse
import html
from pathlib import Path
import re
import subprocess

PAGE = Path(__file__).resolve().parents[1] / "collection.md"
SOURCE = "marlin-codes/Awesome-Hyperbolic-Representation-and-Deep-Learning"

# Keep the working destinations from the site's link audit until upstream fixes them.
REPLACEMENTS = {
    "https://nurendra.com/hyperbolic-networks-tutorial/":
        "https://archives.iw3c2.org/www2022/tutorials/",
    "https://nurendra.me/hyperbolic-networks-tutorial/kdd-2022/":
        "https://creddy.net/TUTORIAL/Hyperbolic/kdd-2022/index.html",
    "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=9157196":
        "https://openaccess.thecvf.com/content_CVPR_2020/html/Long_Searching_for_Actions_on_the_Hyperbole_CVPR_2020_paper.html",
    "https://assets.amazon.science/0c/9d/51d98f1040b1bfa7dc52d1015750/mixed-curvature-multi-relational-graph-neural-network-for-knowledge-graph-completion.pdf":
        "https://www.amazon.science/publications/mixed-curvature-multi-relational-graph-neural-network-for-knowledge-graph-completion",
    "https://assets.amazon.science/55/d9/58097f0d41b886269b30e5c68522/hyperbolic-representations-of-source-code.pdf":
        "https://www.amazon.science/publications/hyperbolic-representations-of-source-code",
    "[Lorentzian fully hyperbolic generative adversarial network](https://arxiv.org/abs/2201.12825), arxiv":
        "[Autoencoding Hyperbolic Representation for Adversarial Generation](https://arxiv.org/abs/2201.12825), arXiv",
    "**CVPR2025**": "**CVPR 2025**",
    "Hyperbolic Hyperbolic embeddings": "Hyperbolic embeddings",
    # This page does not load MathJax.
    r"$\ell_1$": "ℓ₁",
    r"$\kappa$": "κ",
    "$^2$": "²",
}


def split_once(text, marker):
    if text.count(marker) != 1:
        raise ValueError(f"Expected exactly one {marker!r}. Check the source format.")
    return text.split(marker)


def format_list(text):
    if re.search(r"<[!/a-zA-Z]|\{\{|\{%|\]\((?!https?://|#[\w-]+\))", text):
        raise ValueError("Review unexpected markup or links in the paper list.")
    for old, new in REPLACEMENTS.items():
        text = text.replace(old, new)
    text = re.sub(r"(hyperbolic-representations-of-source-code\), AAAI 2022)(?= *\\|$)", r"\1 Workshop", text, flags=re.M)
    text = re.sub(r"(?m)^([ \t]*)(https?://\S+)[ \t]*$", r"\1<\2>", text)
    text = "\n".join(line.rstrip() for line in text.strip().splitlines())
    text = re.sub(r" +\\(?=\n\n|$)", "", text)
    return re.sub(r"\n{3,}", "\n\n", text)


def make_outline(sections, previous):
    # Retain the site's compact labels for existing anchors.
    labels = dict(re.findall(r'<a href="#([^"]+)">([^<]+)</a>', previous))
    rows = ['    <li><a href="#latest-update">Latest Update</a></li>']
    groups = 0
    for level, title in re.findall(r"^(#{2,3}) (.+)$", sections, re.M):
        anchor = re.sub(r"[^a-z0-9 -]", "", title.lower()).replace(" ", "-")
        label = labels.get(anchor, html.escape(title))
        link = f'<a href="#{anchor}">{label}</a>'
        if level == "##":
            if groups:
                rows.extend(["      </ul>", "    </li>"])
            rows.extend([f"    <li>{link}", '      <ul class="subsection">'])
            groups += 1
        else:
            rows.append(f"        <li>{link}</li>")
    if not groups:
        raise ValueError("Could not find the collection's categories.")
    rows.extend(["      </ul>", "    </li>", '    <li><a href="#citation">Citation</a></li>'])
    return "\n".join(rows)


def render(page, readme, papers):
    heading = r"(?m)^(#{2,3}) \[([^\n]+)\]\(#[^) \n]+\)[ \t]*$"
    readme = re.sub(heading, r"\1 \2", readme)
    _, updates = split_once(readme, "## Latest Update\n")
    updates, citation = split_once(updates, "\n## Citation\n")
    _, topics = split_once(papers, "</table>")
    topics = re.sub(heading, r"\1 \2", topics)
    survey = re.search(r"(?m)^\*\*Survey paper:\*\* \[([^\]\n]+)\]\((https?://[^\s)]+)\)[ \t]*$", readme)
    years = re.findall(r"(?m)^### (\d{4})[ \t]*$", updates)
    if not survey or not years or "## Papers by Conference\n" not in updates or not re.search(r"(?m)^## ", topics):
        raise ValueError("Check the survey, conference years and topic headings.")
    news = re.findall(r"^- (.+)$", updates, re.M)
    if len(news) < 2 or sum(line.count("🔥") for line in news) != 2 or not all(
        line.rstrip().endswith("🔥") for line in news[:2]
    ):
        raise ValueError("Check the two latest update markers.")
    for block in (updates, topics):
        entries = re.split(r"(?m)^\d+\. ", block)[1:]
        if not entries or any("](http" not in entry.split("\n\n")[0] for entry in entries):
            raise ValueError("Missing or unlinked paper entries.")
    updates, topics = format_list(updates), format_list(topics)
    bib = re.search(r"```bibtex\s*\n(.*?)\n```", citation, re.S)
    if not bib or not bib[1].startswith("@") or "{%" in bib[1]:
        raise ValueError("Check the README citation.")
    head, body = split_once(page, "\n## Latest Update\n")
    _, tail = split_once(body, "\n## Citation\n")
    start = '<div class="sticky-outline">\n  <ul>\n'
    before, outline = split_once(head, start)
    prefix, navigation = split_once(before, "<!-- collection links -->")
    _, suffix = split_once(navigation, "<!-- /collection links -->")
    year_links = " · ".join(f"[{year}](#{year})" for year in years)
    before = (
        prefix + "<!-- collection links -->\n" + format_list(survey[0]) + "\n\n"
        "[Latest Update](#latest-update) · [Papers by Conference](#papers-by-conference) "
        f"({year_links}) · [Topics](#1-surveys-books-tools-tutorials) · [Citation](#citation)\n\n"
        "<!-- /collection links -->" + suffix
    )
    old, end, after = outline.partition("\n  </ul>\n</div>")
    if not end:
        raise ValueError("Missing outline end.")
    head = before + start + make_outline(updates + "\n\n" + topics, old) + end + after
    before, code = split_once(tail, '<pre id="bib-text">')
    _, after = split_once(code, "</pre>")
    before = before.replace("To cite this repository:", "To cite the survey:")
    tail = before + '<pre id="bib-text">{% raw %}' + html.escape(bib[1], quote=False) + "{% endraw %}</pre>" + after
    return f"{head}\n## Latest Update\n\n{updates}\n\n---\n\n{topics}\n\n## Citation\n{tail}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repository", type=Path)
    parser.add_argument("--check", action="store_true", help="Fail if collection.md needs refreshing")
    args = parser.parse_args()

    def git(*params):
        return subprocess.check_output(["git", "-C", str(args.repository), *params], encoding="utf-8")

    remote = git("remote", "get-url", "origin").strip().removesuffix(".git")
    if remote not in (f"https://github.com/{SOURCE}", f"git@github.com:{SOURCE}"):
        raise SystemExit("Unexpected paper repository origin.")
    revision = git("rev-parse", "refs/remotes/origin/main").strip()
    page = PAGE.read_text(encoding="utf-8")
    updated = render(page, git("show", revision + ":README.md"), git("show", revision + ":papers.md"))
    if page == updated:
        print(f"Collection matches {revision[:12]}.")
    elif args.check:
        raise SystemExit(f"Collection differs from {revision[:12]}.")
    else:
        PAGE.write_text(updated, encoding="utf-8")
        print(f"Refreshed collection from {revision[:12]}.")


if __name__ == "__main__":
    main()
