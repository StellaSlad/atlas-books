# Card banner images

Drop the raw file here — **no conversion needed** — and reference it from the
page's frontmatter with a path relative to that content file:

    image: ../../assets/banners/elimination.jpg

Omit the field and the generated hexagon placeholder is drawn instead, so
covering only some pages is fine.

## Why this folder and not public/

Anything in `public/` is served exactly as it was dropped there. Anything here
goes through Astro's build pipeline, which for each image:

- converts it to WebP
- generates a responsive srcset, so a phone does not fetch a 2048px file
- hashes the filename, so it can be cached permanently
- supplies width and height, so the card does not shift as it loads

The banners arrive as 0.5–1MB JPEGs from an image model. Through the pipeline
that becomes a few tens of kilobytes at the size actually displayed. Hand
-optimising them would work too, and would get skipped by about the third one.

## What to ask the generator for

- **4:1 landscape.** 2048x512 is a good source size. Most models compose badly at
  that ratio — ask for 16:9 and crop the middle band rather than squashing.
- **No text in the image.** Headings sit below it, and baked-in lettering cannot
  be translated, resized, or read by a screen reader.
- **Low contrast.** These sit beside body copy; a busy banner fights it.

Do not pre-convert or pre-shrink. Astro does it better, and from the original it
has more to work with.

## Rules that are not stylistic

See `docs/05-legal-and-placeholders.md`. Nothing that reproduces or imitates the
book covers or the publisher's design language, no real people's likenesses
(including any adaptation's cast), and no prompting in the style of a named
living artist.
