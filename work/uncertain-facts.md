# Uncertain Facts — Owner Review Queue

Claims the agent wanted but could not support to the standard in
`docs/02-anti-hallucination-protocol.md`.

**For the agent:** a long queue is a correct outcome, not a failure. Padding the
site to keep this short is exactly the thing the protocol exists to prevent.
Write entries so they can be checked fast — state the claim precisely, say where
it would be used, say what would settle it, and give any locating hint you have.
Leave the verdict blank.

**For the owner:** you have Books 1 and 2. Work down the list, fill in Verdict
and Correction, and hand the file back. Anything you can't check, mark `skip` and
the agent will leave the claim off the site.

---

## How to fill this in

| Verdict | Means |
| --- | --- |
| `confirmed` | Matches the books. Agent may promote it to the ledger and publish |
| `wrong` | Not what the text says. Put the right version in Correction |
| `partly` | Close but off. Explain in Correction |
| `skip` | Can't check, or not worth the effort. Claim stays off the site |

---

## Entry template

```
### uf-000 — [short label]

**Claim as drafted:** [the exact sentence the agent wants to publish]

**Would appear on:** [slug(s)]

**Why it's here:** [medium-tier only | sources conflict | high-risk category |
came from background knowledge rather than a fetched source]

**What the agent found:**
- [tier] [source](url) — says X
- [tier] [source](url) — says Y

**How to check:** [what to look for — which book, roughly where, what would
settle it]

**Verdict:**

**Correction:**
```

---

## Priority order

Put entries in this order so the owner's reading time goes where it matters most:

1. **Blocking** — a Tier 1 page can't ship without it (character roster and
   spellings, reading order, anything on the homepage)
2. **Improves a shipping page** — the page works without it but is thinner
3. **Tier 2 groundwork** — plot beats for the recap pages, not needed yet

---

## Queue

<!-- Stage 1 output goes below this line, grouped by the priority tiers above. -->

### Blocking

### Improves a shipping page

### Tier 2 groundwork
