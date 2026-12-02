"""Build the 1200x630 social sharing card (public/og.png) in the site's ink-and-paper style."""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'pdf'))
from build import ROOT, TEMP, unpack_woff  # noqa: E402

WIDTH, HEIGHT = 1200, 630
PAPER, INK, MUTED = '#f3f3f0', '#202020', '#5b5b5b'
BAND = 74
FONTS = {
    'Display': 'node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff',
    'Mono': 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff',
}


def font(name, size):
    target = TEMP / 'fonts' / f'{name}.ttf'

    if not target.exists():
        target.parent.mkdir(parents=True, exist_ok=True)
        unpack_woff(ROOT / FONTS[name], target)

    return ImageFont.truetype(str(target), size)


def film_band(draw, top):
    """A dark strip with sprocket holes, the same divider the site uses between sections."""
    draw.rectangle((0, top, WIDTH, top + BAND), fill=INK)
    for x in range(14, WIDTH, 50):
        draw.rounded_rectangle((x, top + 24, x + 26, top + 48), radius=6, fill=PAPER)


image = Image.new('RGB', (WIDTH, HEIGHT), PAPER)
draw = ImageDraw.Draw(image)

film_band(draw, 0)
film_band(draw, HEIGHT - BAND)
draw.line((0, BAND + 5, WIDTH, BAND + 5), fill=INK, width=3)
draw.line((0, HEIGHT - BAND - 6, WIDTH, HEIGHT - BAND - 6), fill=INK, width=3)

avatar = Image.open(ROOT / 'public/icon.png').convert('RGBA').resize((330, 330), Image.LANCZOS)
image.paste(avatar, (70, 150), avatar)

left = 440
label = 'DESENVOLVEDOR FULL STACK'
mono = font('Mono', 22)
label_width = draw.textlength(label, font=mono)
draw.rounded_rectangle((left, 138, left + label_width + 44, 186), radius=24, outline=INK, width=3)
draw.text((left + 22, 148), label, font=mono, fill=INK)

draw.text((left - 4, 204), 'João Victor', font=font('Display', 104), fill=INK)
draw.text((left - 4, 310), 'Fonseca', font=font('Display', 104), fill=INK)
draw.text((left - 1, 432), 'Web & Mobile.', font=font('Display', 58), fill=PAPER, stroke_width=3, stroke_fill=INK)
draw.text((WIDTH - 70, 458), 'jotafon.com', font=font('Mono', 24), fill=MUTED, anchor='ra')

image.save(ROOT / 'public/og.png', optimize=True)
print(ROOT / 'public/og.png')
