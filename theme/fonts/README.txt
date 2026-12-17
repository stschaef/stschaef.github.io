Twin Peaks Adventor Condensed (tpac-regular.woff2, tpac-bold.woff2)

For the Twin Peaks scheme (theme/twin-peaks.css). The show's opening credits are set in the
condensed weights of ITC Avant Garde Gothic (https://fontsinuse.com/uses/17063), a commercial
typeface. These fonts stand in for it: they are TeX Gyre Adventor (an Avant Garde Gothic
clone from GUST's e-foundry, version 2.501, from TeX Live) Regular and Bold, with every glyph,
advance width and kerning value scaled horizontally to 78%, and renamed, as the GUST Font
License (GUST-FONT-LICENSE.txt, alongside) asks of a modified font.

texgyreadventor-{regular,italic,bold,bolditalic}.woff2 are TeX Gyre Adventor itself, unmodified
(converted from the TeX Live OpenType files to WOFF2), for body text.

LeteSansMath.woff2 and LeteSansMath-Bold.woff2 are Lete Sans Math 0.63 (CTAN, lete-sans-math),
unmodified, converted to WOFF2: a sans-serif OpenType math font for the MathML formulas, under
the SIL Open Font License 1.1 (OFL-LeteSansMath.txt). There is no Avant Garde math font; this is
the open math font that sits best beside it.

theme/twin-peaks.css names "ITC Avant Garde Gothic Condensed" first, so a browser with the real
typeface installed uses it instead.

Rebuild with tools/condense-font.py (needs python3 with fonttools and brotli):
  condense-font.py texgyreadventor-bold.otf tpac-bold.woff2 'Twin Peaks Adventor Condensed' Bold 0.78
  condense-font.py texgyreadventor-regular.otf tpac-regular.woff2 'Twin Peaks Adventor Condensed' Regular 0.78
