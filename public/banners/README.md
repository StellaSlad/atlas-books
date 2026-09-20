# Card banner images

Drop banner images here and reference them from a page's frontmatter:

    image: /banners/elimination.webp

Omit the field and the generated hexagon placeholder is drawn instead, so
partial coverage is fine — pages without an image simply keep the placeholder.

## Requirements

- **4:1 landscape.** 2048x512 is a good source size; the card crops to fit.
- **WebP**, quality ~78. Keep each file under about 150KB — the whole site's
  HTML is currently around 40KB a page, and a careless 2MB PNG would dwarf it.
- **No text in the image.** Headings sit below it, and baked-in lettering cannot
  be translated, resized or read by a screen reader.
- **Low contrast.** These sit next to body copy; a busy banner fights it.

## Rules that are not stylistic

See `docs/05-legal-and-placeholders.md`. In short: nothing that reproduces or
imitates the book covers or the publisher's design language, no real people's
likenesses (including any adaptation's cast), and no prompting in the style of a
named living artist.
