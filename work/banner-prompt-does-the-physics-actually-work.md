# Banner prompt — does-the-physics-actually-work

Save the result as `src/assets/banners/does-the-physics-actually-work.jpg`.
Full JPEG, no pre-shrinking — the build handles conversion. See
`src/assets/banners/README.md`.

## Before you generate: the spoiler constraint

**No mushroom cloud, no explosion, no fire, no blast imagery of any kind.**

The card banner is visible in listings and previews, before a reader has opted
into anything. A detonation on the card gives away the book two beat to someone
who has not chosen to see it — the same rule that keeps spoilers out of titles
and meta descriptions applies here. The essay's bomb material sits inside a
spoiler drawer; the banner must respect that.

The banner is about **spacetime and the study of it**, not about the weapon.

## The prompt

> A wide cinematic photograph of a dim nineteenth-century study at night. A
> wooden desk with scattered handwritten papers, an open notebook, a brass desk
> lamp throwing a small pool of warm light, and a tall shelf of old books behind
> it. The air above the desk bends: the space in the upper third of the image
> curves and distorts as though seen through a lens, the shelves and papers
> stretching and warping smoothly around an unseen point, dissolving into a faint
> field of deep blue-violet starlight. Physical objects and warped space blend
> continuously, no visible seam. Muted, desaturated palette — ink blacks, warm
> amber, deep indigo, dusty parchment. Very low contrast, soft focus, no bright
> highlights. Quiet and contemplative, not dramatic. Photographic, shallow depth
> of field, fine film grain. No text, no lettering, no symbols, no figures, no
> people.

## Settings

- **Ask for 16:9**, then crop the middle horizontal band to **4:1** (~2048×512).
  Most models compose badly at 4:1 directly — do not ask for it and do not
  squash.
- Generate three or four and pick the flattest. These sit next to body copy; a
  busy banner fights the text.

## Negative prompt

```
text, letters, numbers, equations, symbols, watermark, signature, people,
faces, hands, explosion, fire, mushroom cloud, smoke, blast, bright highlights,
high contrast, neon, saturated colour, sci-fi spaceship, portal ring, wormhole
tunnel cliche, clock faces, book covers, logos
```

## Why these constraints

- **No text** — headings sit below the image, and baked-in lettering cannot be
  translated, resized, or read by a screen reader. This site has a large
  non-native-English readership.
- **No equations specifically** — image models render mathematics as plausible
  nonsense, which on a page arguing about physics would be its own small joke at
  the site's expense.
- **No figures or faces** — no real people's likenesses, including any
  adaptation's cast (`docs/05-legal-and-placeholders.md`).
- **No counting** — nothing in the composition depends on an exact number of
  anything; image models are unreliable at quantities.
- **Nothing resembling the book covers** or the publisher's design language.
- **Do not name a living artist** in the prompt.
- **No portal/tunnel cliché** — the glowing ring reads as generic science
  fiction and pulls against the dark academia register the rest of the site
  holds.

## If it comes out wrong

The usual failure is too much drama: a bright swirling vortex, high contrast, a
clear "portal". Push back toward *a room that is quietly wrong* — the distortion
should be something you notice second, after the desk.
