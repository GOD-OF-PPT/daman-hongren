#!/usr/bin/env python3
"""Generate museum-grade Tang Stone Stele (摩崖碑刻) Open Graph social cards (1200x630) and Apple Touch Icon (180x180)."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

SONGTI = "/System/Library/Fonts/Supplemental/Songti.ttc"
BASKERVILLE = "/System/Library/Fonts/Supplemental/Baskerville.ttc"
HEITI = "/System/Library/Fonts/STHeiti Medium.ttc"

# Tang Stone Stele & Gold Leaf palette (Edition: stele)
BASALT = (17, 18, 16)          # #111210
CHAMBER = (24, 25, 22)         # #181916
CHALK = (236, 232, 223)        # #ECE8DF
ASH = (169, 164, 153)          # #A9A499
MORTAR = (58, 57, 52)          # subtle carved hairline grid
GOLD = (200, 164, 100)         # #C8A464
GOLD_WASH = (38, 34, 25)       # soft bronze-tinted stone cell


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size=size, index=index)
    except OSError:
        return ImageFont.load_default()


def draw_stele_frame(img: Image.Image) -> ImageDraw.ImageDraw:
    draw = ImageDraw.Draw(img)
    w, h = img.size
    # Subtle stone rubbing vertical striations
    for x in range(0, w, 6):
        if (x // 6) % 3 == 0:
            draw.line([(x, 0), (x, h)], fill=(20, 21, 19), width=1)
    # Right stone chamber panel
    draw.rectangle([w - 310, 0, w, h], fill=CHAMBER)
    # Zero-radius outer border + inner engraved hairline
    draw.rectangle([34, 34, w - 34, h - 34], outline=MORTAR, width=2)
    draw.rectangle([44, 44, w - 44, h - 44], outline=(42, 41, 38), width=1)
    # Gold architectural corner crop-marks
    m = 34
    t = 24
    # top-left
    draw.line([(m, m + t), (m, m), (m + t, m)], fill=GOLD, width=3)
    # top-right
    draw.line([(w - m - t, m), (w - m, m), (w - m, m + t)], fill=GOLD, width=3)
    # bottom-left
    draw.line([(m, h - m - t), (m, h - m), (m + t, h - m)], fill=GOLD, width=3)
    # bottom-right
    draw.line([(w - m - t, h - m), (w - m, h - m), (w - m, h - m - t)], fill=GOLD, width=3)
    return draw


def draw_gold_seal(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    size: int,
    chars: tuple[str, str, str, str],
) -> None:
    draw.rectangle([x, y, x + size, y + size], fill=BASALT, outline=GOLD, width=3)
    pad = max(5, size // 11)
    draw.rectangle(
        [x + pad, y + pad, x + size - pad, y + size - pad],
        outline=GOLD,
        width=1,
    )
    f = load_font(SONGTI, int(size * 0.34), index=0)
    positions = [
        (x + size * 0.71, y + size * 0.29),
        (x + size * 0.71, y + size * 0.71),
        (x + size * 0.29, y + size * 0.29),
        (x + size * 0.29, y + size * 0.71),
    ]
    for ch, (cx, cy) in zip(chars, positions):
        bbox = draw.textbbox((0, 0), ch, font=f)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        draw.text((cx - tw / 2 - bbox[0], cy - th / 2 - bbox[1]), ch, fill=GOLD, font=f)


def draw_right_stele_matrix(draw: ImageDraw.ImageDraw) -> None:
    """Draw an engraved 2x8 vertical stone matrix on the right panel."""
    col_right = "世人生死事大福田"
    col_left = "自性若迷福何可救"
    cell_w = 64
    cell_h = 52
    start_x = 958
    start_y = 74
    glyph_font = load_font(SONGTI, 30, index=0)

    for col_idx, chars in enumerate([col_left, col_right]):
        is_gold_col = col_idx == 0
        for row_idx, ch in enumerate(chars):
            x0 = start_x + col_idx * cell_w
            y0 = start_y + row_idx * cell_h
            x1 = x0 + cell_w
            y1 = y0 + cell_h
            fill_bg = GOLD_WASH if is_gold_col else BASALT
            draw.rectangle([x0, y0, x1, y1], fill=fill_bg, outline=MORTAR, width=1)
            bbox = draw.textbbox((0, 0), ch, font=glyph_font)
            tw = bbox[2] - bbox[0]
            th = bbox[3] - bbox[1]
            cx = (x0 + x1) / 2
            cy = (y0 + y1) / 2
            draw.text(
                (cx - tw / 2 - bbox[0], cy - th / 2 - bbox[1]),
                ch,
                fill=GOLD if is_gold_col else CHALK,
                font=glyph_font,
            )


def generate_og_zh() -> None:
    img = Image.new("RGB", (1200, 630), BASALT)
    draw = draw_stele_frame(img)

    draw.line([(890, 56), (890, 574)], fill=MORTAR, width=1)
    draw_right_stele_matrix(draw)
    draw_gold_seal(draw, 982, 502, 74, ("东", "山", "法", "门"))

    kicker_font = load_font(HEITI, 21, index=0)
    title_font = load_font(SONGTI, 66, index=0)
    quote_font = load_font(SONGTI, 27, index=0)
    meta_font = load_font(SONGTI, 21, index=0)

    draw.text((88, 96), "禅宗五祖 · 大满弘忍大师 · 唐黄梅东山摩崖拓本", fill=GOLD, font=kicker_font)
    draw.line([(88, 138), (280, 138)], fill=GOLD, width=2)

    draw.text((84, 174), "自性若迷，", fill=CHALK, font=title_font)
    draw.text((84, 262), "福何可救？", fill=GOLD, font=title_font)

    draw.text(
        (88, 382),
        "吾向汝说，世人生死事大，汝等终日只求福田，",
        fill=ASH,
        font=quote_font,
    )
    draw.text(
        (88, 426),
        "不求出离生死苦海；自性若迷，福何可救？",
        fill=ASH,
        font=quote_font,
    )

    draw.line([(88, 496), (832, 496)], fill=MORTAR, width=1)
    draw.text(
        (88, 520),
        "偈句精解  ·  东山法门  ·  当代现实意义  ·  个人发展与悟解",
        fill=CHALK,
        font=meta_font,
    )

    out = PUBLIC / "og-cover-zh.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Generated {out} ({img.size[0]}x{img.size[1]})")


def generate_og_en() -> None:
    img = Image.new("RGB", (1200, 630), BASALT)
    draw = draw_stele_frame(img)

    draw.line([(890, 56), (890, 574)], fill=MORTAR, width=1)
    draw_right_stele_matrix(draw)
    draw_gold_seal(draw, 982, 502, 74, ("大", "满", "弘", "忍"))

    kicker_font = load_font(BASKERVILLE, 21, index=0)
    title_font = load_font(BASKERVILLE, 54, index=0)
    quote_font = load_font(BASKERVILLE, 25, index=2)
    meta_font = load_font(BASKERVILLE, 20, index=0)

    draw.text(
        (88, 94),
        "FIFTH CHAN PATRIARCH DAMAN HONGREN  ·  601–674 CE",
        fill=GOLD,
        font=kicker_font,
    )
    draw.line([(88, 134), (280, 134)], fill=GOLD, width=2)

    draw.text((84, 166), "If Self-Nature Is Deluded,", fill=CHALK, font=title_font)
    draw.text((84, 234), "How Can Blessings", fill=CHALK, font=title_font)
    draw.text((84, 302), "Save You?", fill=GOLD, font=title_font)

    draw.text(
        (88, 396),
        "“All day long you seek only fields of merit, never striving",
        fill=ASH,
        font=quote_font,
    )
    draw.text(
        (88, 432),
        "to emerge from the bitter sea of birth and death.”",
        fill=ASH,
        font=quote_font,
    )

    draw.line([(88, 496), (832, 496)], fill=MORTAR, width=1)
    draw.text(
        (88, 522),
        "Exegesis  ·  East Mountain Zen  ·  Modern Resonance  ·  Personal Awakening",
        fill=CHALK,
        font=meta_font,
    )

    out = PUBLIC / "og-cover-en.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Generated {out} ({img.size[0]}x{img.size[1]})")


def generate_apple_touch_icon() -> None:
    img = Image.new("RGB", (180, 180), BASALT)
    draw = ImageDraw.Draw(img)
    draw.rectangle([12, 12, 168, 168], outline=GOLD, width=5)
    draw.rectangle([24, 24, 156, 156], outline=MORTAR, width=2)
    f = load_font(SONGTI, 84, index=0)
    ch = "忍"
    bbox = draw.textbbox((0, 0), ch, font=f)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(((180 - tw) / 2 - bbox[0], (180 - th) / 2 - bbox[1]), ch, fill=GOLD, font=f)
    out = PUBLIC / "apple-touch-icon.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Generated {out} ({img.size[0]}x{img.size[1]})")


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    generate_og_zh()
    generate_og_en()
    generate_apple_touch_icon()


if __name__ == "__main__":
    main()
