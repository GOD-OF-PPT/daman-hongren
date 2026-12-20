#!/usr/bin/env python3
"""Generate museum-grade Open Graph social cards (1200x630) and Apple Touch Icon (180x180)."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

SONGTI = "/System/Library/Fonts/Supplemental/Songti.ttc"
BASKERVILLE = "/System/Library/Fonts/Supplemental/Baskerville.ttc"
HEITI = "/System/Library/Fonts/STHeiti Medium.ttc"

# Xuan paper & ink palette (Edition I: Dongshan Scroll)
PAPER = (245, 241, 232)
PAPER_SHADE = (237, 231, 219)
INK = (26, 25, 23)
MIST = (102, 97, 87)
RULE = (212, 203, 186)
CINNABAR = (184, 59, 43)
IVORY = (245, 241, 232)


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size=size, index=index)
    except OSError:
        return ImageFont.load_default()


def draw_paper_frame(img: Image.Image) -> ImageDraw.ImageDraw:
    draw = ImageDraw.Draw(img)
    w, h = img.size
    # Subtle horizontal paper grain bands
    for y in range(0, h, 4):
        if (y // 4) % 3 == 0:
            draw.line([(0, y), (w, y)], fill=(242, 237, 227), width=1)
    # Soft right-side vertical mist wash
    draw.rectangle([w - 300, 0, w, h], fill=PAPER_SHADE)
    # Double museum frame
    draw.rectangle([34, 34, w - 34, h - 34], outline=INK, width=2)
    draw.rectangle([44, 44, w - 44, h - 44], outline=RULE, width=1)
    return draw


def draw_cinnabar_seal(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    size: int,
    chars: tuple[str, str, str, str],
) -> None:
    draw.rounded_rectangle([x, y, x + size, y + size], radius=6, fill=CINNABAR)
    pad = max(4, size // 12)
    draw.rounded_rectangle(
        [x + pad, y + pad, x + size - pad, y + size - pad],
        radius=3,
        outline=IVORY,
        width=2,
    )
    f = load_font(SONGTI, int(size * 0.34), index=0)
    # Traditional seal order: top-right, bottom-right, top-left, bottom-left
    positions = [
        (x + size * 0.71, y + size * 0.28),
        (x + size * 0.71, y + size * 0.71),
        (x + size * 0.29, y + size * 0.28),
        (x + size * 0.29, y + size * 0.71),
    ]
    for ch, (cx, cy) in zip(chars, positions):
        bbox = draw.textbbox((0, 0), ch, font=f)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        draw.text((cx - tw / 2 - bbox[0], cy - th / 2 - bbox[1]), ch, fill=IVORY, font=f)


def generate_og_zh() -> None:
    img = Image.new("RGB", (1200, 630), PAPER)
    draw = draw_paper_frame(img)

    # Vertical ink column divider separating right classical column
    draw.line([(900, 64), (900, 566)], fill=RULE, width=1)

    # Right classical vertical inscription column
    vert_font = load_font(SONGTI, 36, index=0)
    col1 = "世人生死事大"
    col2 = "自性若迷福何可救"
    for idx, ch in enumerate(col1):
        draw.text((1045, 92 + idx * 54), ch, fill=MIST, font=vert_font)
    for idx, ch in enumerate(col2):
        draw.text((972, 92 + idx * 54), ch, fill=INK, font=vert_font)

    # Cinnabar seal on lower right
    draw_cinnabar_seal(draw, 1028, 452, 86, ("东", "山", "法", "门"))

    # Left main editorial typography
    kicker_font = load_font(HEITI, 22, index=0)
    title_font = load_font(SONGTI, 66, index=0)
    quote_font = load_font(SONGTI, 28, index=0)
    meta_font = load_font(SONGTI, 22, index=0)

    draw.text((92, 100), "禅宗五祖 · 大满弘忍大师 · 六祖坛经行由品", fill=CINNABAR, font=kicker_font)
    draw.line([(92, 144), (240, 144)], fill=CINNABAR, width=2)

    draw.text((88, 178), "自性若迷，", fill=INK, font=title_font)
    draw.text((88, 266), "福何可救？", fill=INK, font=title_font)

    draw.text(
        (92, 384),
        "吾向汝说，世人生死事大，汝等终日只求福田，",
        fill=MIST,
        font=quote_font,
    )
    draw.text(
        (92, 428),
        "不求出离生死苦海；自性若迷，福何可救？",
        fill=MIST,
        font=quote_font,
    )

    draw.line([(92, 498), (840, 498)], fill=RULE, width=1)
    draw.text(
        (92, 520),
        "偈句精解  ·  东山法门  ·  当代现实意义  ·  个人发展与悟解",
        fill=INK,
        font=meta_font,
    )

    out = PUBLIC / "og-cover-zh.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Generated {out} ({img.size[0]}x{img.size[1]})")


def generate_og_en() -> None:
    img = Image.new("RGB", (1200, 630), PAPER)
    draw = draw_paper_frame(img)

    draw.line([(900, 64), (900, 566)], fill=RULE, width=1)

    # Vertical Chinese calligraphy watermark on right panel
    vert_font = load_font(SONGTI, 38, index=0)
    col = "自性若迷福何可救"
    for idx, ch in enumerate(col):
        draw.text((1010, 74 + idx * 46), ch, fill=MIST, font=vert_font)

    draw_cinnabar_seal(draw, 990, 472, 78, ("大", "满", "弘", "忍"))

    kicker_font = load_font(BASKERVILLE, 22, index=0)
    title_font = load_font(BASKERVILLE, 54, index=0)
    quote_font = load_font(BASKERVILLE, 25, index=2)  # Italic if available
    meta_font = load_font(BASKERVILLE, 21, index=0)

    draw.text(
        (90, 96),
        "FIFTH CHAN PATRIARCH DAMAN HONGREN  ·  601–674 CE",
        fill=CINNABAR,
        font=kicker_font,
    )
    draw.line([(90, 136), (250, 136)], fill=CINNABAR, width=2)

    draw.text((88, 168), "If Self-Nature Is Deluded,", fill=INK, font=title_font)
    draw.text((88, 236), "How Can Blessings", fill=INK, font=title_font)
    draw.text((88, 304), "Save You?", fill=INK, font=title_font)

    draw.text(
        (90, 398),
        "“All day long you seek only fields of merit, never striving",
        fill=MIST,
        font=quote_font,
    )
    draw.text(
        (90, 434),
        "to emerge from the bitter sea of birth and death.”",
        fill=MIST,
        font=quote_font,
    )

    draw.line([(90, 498), (840, 498)], fill=RULE, width=1)
    draw.text(
        (90, 522),
        "Exegesis  ·  East Mountain Zen  ·  Modern Resonance  ·  Personal Awakening",
        fill=INK,
        font=meta_font,
    )

    out = PUBLIC / "og-cover-en.png"
    img.save(out, format="PNG", optimize=True)
    print(f"Generated {out} ({img.size[0]}x{img.size[1]})")


def generate_apple_touch_icon() -> None:
    img = Image.new("RGB", (180, 180), CINNABAR)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([14, 14, 166, 166], radius=18, outline=IVORY, width=5)
    draw.rounded_rectangle([24, 24, 156, 156], radius=10, outline=(245, 241, 232), width=2)
    f = load_font(SONGTI, 84, index=0)
    ch = "忍"
    bbox = draw.textbbox((0, 0), ch, font=f)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(((180 - tw) / 2 - bbox[0], (180 - th) / 2 - bbox[1]), ch, fill=IVORY, font=f)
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
