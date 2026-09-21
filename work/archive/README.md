# work/archive — the quarantine

Raw source material as fetched: full review text, page captures, anything whose
**exact wording belongs to someone else**. It is the evidence layer behind
`work/reviews.json`.

**Everything in this directory is untracked except this README.** The ignore rule
is in `.gitignore`:

```
work/archive/*
!work/archive/README.md
```

So the folder you are reading this in is probably empty in git and full on the
owner's machine. That is the intended state.

## Why untracked rather than deleted later

The original plan was to commit originals here and delete them at some point.
**Git does not work that way.** `git rm` removes a file from the current tree, not
from history: the blob stays in every clone and on the remote, and one command
reads it back out of a deleted path. Removing it for real means rewriting history
with `git filter-repo` or BFG, which changes every commit id, breaks existing
clones, and leaves unreferenced objects reachable on the remote for a while
afterwards.

Untracked makes the promise true instead of aspirational. Delete the directory
and it is gone, because it was never in history. The repository is private today,
which makes this a precaution rather than a fix — but going public publishes the
*whole history*, and that is a decision someone will make years from now without
re-reading this file.

## Rules

- **Never commit anything here.** A pre-commit hook in `.githooks/pre-commit`
  refuses it; the hook is a backstop, not permission to try.
- **Never copy wording out of here into a page**, a heading, a meta description
  or a commit message. Findings travel to `work/reviews.json` as structured
  fields, which is a format that cannot carry a sentence.
- **Assume it contains book text too.** Reader reviews quote the novels, so the
  contents fall under the `docs/05` rule against reproducing book text as well as
  under the reviewer's own copyright. Treat the whole directory as never-publish.
- **Do not delete it on a schedule.** The archive exists so a claim can be
  re-checked after a source goes dead — Locus already blocks the fetcher,
  SuperSummary is paywalled, links rot. Deleting the originals while keeping the
  conclusions leaves the conclusions unverifiable forever. Delete when handing the
  repository to someone else, and let that be the only trigger.

## File naming

`<review-id>.md`, matching the `id` in `work/reviews.json`, so an entry and its
evidence are one lookup apart.

A capture that takes many reviews in one pass may instead be one batch file,
`<source>-capture-<date>.md`, with each review under an `### <review-id>` heading.
Every entry's `archive` field names the file that holds it either way.

Each file opens with what was fetched, from where, when, and **how much was
truncated** — a capture cut at a character limit is not the review, and anything
resting on a reviewer's full argument has to go back to the source.

A batch file also carries the sampling record: how those reviews were selected,
what the selection excludes, and any pattern noticed across them that is an
observation about the sample rather than a finding from one review.

## Reader reviews and names

A reader review is a private individual's writing under a handle. The handle and
the text stay here; `work/reviews.json` carries only the id, the rating and the
derived findings. The site has no reason to name a reader, and a structured
record that cannot name one is the cheapest way to guarantee it never does.

Professional reviews are different: outlet and critic byline are public
attribution, they belong in the tracked ledger, and a review is cited properly by
naming its author.
