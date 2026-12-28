#!/usr/bin/env python3
"""Cuts the site's two letter files to what nearly every page needs, beside the whole ones.

  python3 scripts/cut-letters.py        (npm run vendor -- --only fonts runs it)

A first visit waited for both whole files (273 KB) before the room's first door sign could be drawn. The cut ones hold
every Latin letter with its accents, the marks and signs, and none of the Greek, Cyrillic and rarer Latin: those stay in
the whole files, which a browser asks for only when such a letter is to be drawn (`unicode-range`, public/bitportal.css;
src/shared/letters.ts for the signs in the 3D places). scripts/letters.json says which letters are where, for the style's
test (test/letters.test.ts).

The widths narrower than the usual go too: no page asks for one. Nothing about a letter that is kept changes.

The Ubuntu Font Licence 1.0 (public/fonts/LICENCE.txt), 2 (c): a changed file keeps the font's name and adds
"derivative X" to it. So it does here, in the file and in its name.

Needs fontTools with brotli. The same version gives the same bytes; another may not.
"""
import json
from pathlib import Path

import fontTools
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "public" / "fonts"
WITH = "4.62.1"
NEW = "BitPortal Latin"
# What a browser uses by itself, and `tnum` for the columns of figures.
FEATURES = ["ccmp", "locl", "liga", "kern", "mark", "mkmk", "tnum"]
FILES = {
    "UbuntuSans-var.woff2": "UbuntuSans-derivative-BitPortalLatin.woff2",
    "UbuntuSansMono-var.woff2": "UbuntuSansMono-derivative-BitPortalLatin.woff2",
}


def kept(c: int) -> bool:
    return (
        c < 0x180  # Latin with the accents of Europe's languages
        or 0x218 <= c <= 0x21B  # Romanian
        or 0x300 <= c < 0x370  # accents that join a letter
        or 0x1E00 <= c <= 0x1EFF
        or 0x2000 <= c < 0x2C00  # dashes, quotation marks, money, arithmetic
        or c >= 0xE000  # the fonts' own signs
    )


def ranges(points) -> list:
    out = []
    for c in sorted(points):
        if out and c == out[-1][1] + 1:
            out[-1][1] = c
        else:
            out.append([c, c])
    return [f"U+{a:04X}" if a == b else f"U+{a:04X}-{b:04X}" for a, b in out]


def rename(font: TTFont) -> None:
    for record in font["name"].names:
        name = str(record)
        if record.nameID in (1, 3, 16):
            record.string = f"{name} derivative {NEW}"
        elif record.nameID == 4:
            record.string = f"{name} derivative {NEW}"
        elif record.nameID in (6, 25):
            record.string = f"{name}-derivative{NEW.replace(' ', '')}"


def main() -> None:
    if fontTools.version != WITH:
        raise SystemExit(f"cut-letters: fontTools {WITH} is wanted, this is {fontTools.version}")
    said = {}
    for whole, cut in FILES.items():
        font = TTFont(FONTS / whole, lazy=False, recalcTimestamp=False)
        points = set(font.getBestCmap())
        keep = {c for c in points if kept(c)}
        options = Options()
        options.layout_features = FEATURES
        options.name_IDs = ["*"]
        options.notdef_outline = True
        subsetter = Subsetter(options)
        subsetter.populate(unicodes=keep)
        subsetter.subset(font)
        if any(axis.axisTag == "wdth" for axis in font["fvar"].axes):
            font = instantiateVariableFont(font, {"wdth": 100})
        rename(font)
        font.flavor = "woff2"
        font.save(FONTS / cut)
        said[cut] = {"whole": whole, "here": ranges(keep), "onlyInTheWhole": ranges(points - keep)}
        print(f"{cut}: {len(keep)} letters, {(FONTS / cut).stat().st_size / 1024:.1f} KB; {len(points - keep)} only in {whole}")
    (ROOT / "scripts" / "letters.json").write_text(json.dumps(said, indent=1) + "\n")


if __name__ == "__main__":
    main()
