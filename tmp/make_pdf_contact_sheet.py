from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tmp" / "pdf-libs"))

from PIL import Image, ImageDraw

pages = sorted(
    (path for path in (ROOT / "tmp" / "pdf-render").glob("guide-*.png") if path.stem.removeprefix("guide-").isdigit()),
    key=lambda path: int(path.stem.removeprefix("guide-")),
)
thumb_width = 300
thumb_height = 424
padding = 22
label_height = 28
columns = 3
rows = (len(pages) + columns - 1) // columns
sheet = Image.new("RGB", (columns * (thumb_width + padding) + padding, rows * (thumb_height + label_height + padding) + padding), "#ddd4c7")
draw = ImageDraw.Draw(sheet)
for index, page in enumerate(pages):
    image = Image.open(page).convert("RGB")
    image.thumbnail((thumb_width, thumb_height))
    column = index % columns
    row = index // columns
    x = padding + column * (thumb_width + padding) + (thumb_width - image.width) // 2
    y = padding + row * (thumb_height + label_height + padding)
    sheet.paste(image, (x, y))
    draw.text((x, y + thumb_height + 6), f"Page {index + 1}", fill="#392d28")

sheet.save(ROOT / "tmp" / "pdf-render" / "guide-contact-sheet.png")
