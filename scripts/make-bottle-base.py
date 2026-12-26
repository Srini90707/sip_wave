"""Builds sip-wave-bottle-base.webp: the hero photo without its surface details.

The rotating hero bottle moves everything that differs between the photo and this
image (logo, droplets, ridges). Run it again if the photo changes:

    pip install numpy opencv-python
    python scripts/make-bottle-base.py

OUTLINE must match the one in src/components/product/rotatingBottle.ts.
"""

from pathlib import Path

import cv2
import numpy as np

HERO = Path(__file__).parent.parent / "public" / "images" / "hero"

# (row, left edge, right edge) of the bottle in photo pixels.
OUTLINE = np.array([
    (134, 312, 408), (142, 304, 416), (196, 303, 417), (204, 301, 419), (210, 311, 411),
    (225, 310, 411), (240, 299, 422), (258, 286, 436), (280, 273, 450), (305, 263, 458),
    (335, 253, 467), (365, 250, 470), (395, 251, 470), (480, 252, 469), (552, 252, 469),
    (560, 250, 469), (585, 254, 467), (605, 260, 460), (630, 264, 457), (660, 261, 458),
    (680, 258, 461), (700, 253, 466), (720, 251, 469), (760, 251, 469), (790, 254, 466),
    (815, 261, 459), (828, 275, 445), (836, 300, 420),
], dtype=np.float32)

# (first row, last row, median size). Details smaller than half the size are removed.
SECTIONS = [(136, 176, 15), (176, 196, 15), (212, 264, 21), (270, 394, 31), (410, 548, 0),
            (568, 756, 51), (756, 832, 41)]
LOGO_ROWS = (444, 518)
COLUMNS = 440

photo = cv2.imread(str(HERO / "sip-wave-bottle.webp"))
height, width = photo.shape[:2]
rows = np.arange(height, dtype=np.float32)
left = np.interp(rows, OUTLINE[:, 0], OUTLINE[:, 1]).astype(np.float32)
right = np.interp(rows, OUTLINE[:, 0], OUTLINE[:, 2]).astype(np.float32)
center, radius = (left + right) / 2, (right - left) / 2

# Straighten the bottle so every row spans the same width.
u = np.linspace(-1, 1, COLUMNS, dtype=np.float32)
flat = cv2.remap(photo, center[:, None] + radius[:, None] * u, np.repeat(rows[:, None], COLUMNS, 1),
                 cv2.INTER_CUBIC).astype(np.float32)
base = flat.copy()
middle = np.abs(u) < 0.8

for first, last, size in SECTIONS:
    part = flat[first:last]
    if size == 0:  # Label: the logo covers under half the rows, so a column median drops it.
        smooth = np.repeat(np.median(part, axis=0, keepdims=True), len(part), 0)
        smooth = cv2.GaussianBlur(smooth, (0, 0), 2)
    else:
        smooth = cv2.medianBlur(part.astype(np.uint8), size).astype(np.float32)
        smooth = cv2.GaussianBlur(smooth, (0, 0), 1.5)
    # Rings that run all the way round look the same from every side: keep them.
    rings = np.median((part - smooth)[:, middle], axis=1, keepdims=True)
    if size == 0:  # ...but the logo is wide enough to look like one.
        rings[LOGO_ROWS[0] - first:LOGO_ROWS[1] - first] = 0
    smooth += rings
    # Ease into the untouched rows next to the section.
    ramp = np.minimum(np.arange(len(part)), np.arange(len(part))[::-1]) / 5
    ramp = np.clip(ramp, 0, 1)[:, None, None]
    base[first:last] = part + (smooth - part) * ramp

xs = np.arange(width, dtype=np.float32)[None, :]
position = (xs - center[:, None]) / radius[:, None]
restored = cv2.remap(base, (position + 1) / 2 * (COLUMNS - 1), np.repeat(rows[:, None], width, 1),
                     cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
inside = (np.abs(position) < 1) & (rows[:, None] >= 136) & (rows[:, None] < 832)
result = np.where(inside[..., None], restored, photo)
cv2.imwrite(str(HERO / "sip-wave-bottle-base.webp"), np.clip(result, 0, 255).astype(np.uint8),
            [cv2.IMWRITE_WEBP_QUALITY, 90])
