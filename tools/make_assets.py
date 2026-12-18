#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL (deterministic)."""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
ACCENT = (250, 204, 21)
BG = (7, 8, 5)
TEXT = (254, 252, 232)
MUTED = (214, 211, 196)
# Demo Wolf numbers (fictional series, mirrors src/demo.ts).
WOLF = [13, 0, 0, 12, 27, 29, 41, 44, 56, 71, 69, 84, 87, 101, 99, 114, 118, 100, 98, 85, 83]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            continue
    return ImageFont.load_default()


def draw_disc(img, cx, cy, r, groups, spots, seed):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(r, 0, -2):  # radial-ish gradient, limb darkening
        t = i / r
        col = (
            int(255 - 75 * t),
            int(247 - 90 * t),
            int(204 - 170 * t),
        )
        d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=col + (255,))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=ACCENT + (200,), width=3)
    rnd = random.Random(seed)
    per = max(1, round(spots / max(1, groups)))
    for _ in range(groups):
        ang = rnd.random() * math.tau
        rad = math.sqrt(rnd.random()) * 0.7
        gx, gy = cx + math.cos(ang) * rad * r, cy + math.sin(ang) * rad * r * 0.88
        for _ in range(per):
            sx = gx + (rnd.random() - 0.5) * r * 0.28
            sy = gy + (rnd.random() - 0.5) * r * 0.2
            s = r * (0.03 + rnd.random() * 0.055)
            d.ellipse([sx - s * 1.8, sy - s * 1.4, sx + s * 1.8, sy + s * 1.4],
                      fill=(120, 53, 15, 110))
            d.ellipse([sx - s, sy - s * 0.8, sx + s, sy + s * 0.8], fill=(28, 16, 5, 235))


def card(d, box):
    d.rounded_rectangle(box, radius=24, fill=(28, 26, 14, 255), outline=(250, 204, 21, 90), width=2)


def make_print():
    img = Image.new("RGB", (1280, 800), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([-260, -300, 620, 420], fill=(250, 204, 21, 36))
    d.rounded_rectangle([48, 40, 196, 78], radius=19, outline=ACCENT, width=2)
    d.text((70, 48), "ARA 1457", font=font(22, True), fill=ACCENT)
    d.text((48, 96), "Sunspot Diary", font=font(58, True), fill=TEXT)
    d.text((48, 168), "Wolf number R = 10g + f · local solar-cycle diary",
           font=font(24), fill=MUTED)
    for i, label in enumerate(["EN", "PT", "ES"]):
        x = 1020 + i * 74
        d.rounded_rectangle([x, 44, x + 64, 86], radius=21,
                            fill=ACCENT if i == 0 else (30, 28, 16, 255))
        d.text((x + 16, 52), label, font=font(20, True),
               fill=(28, 21, 3) if i == 0 else MUTED)
    card(d, [48, 230, 640, 740])
    draw_disc(img, 344, 460, 205, groups=6, spots=23, seed=1457)
    d.text((120, 692), "Solar disc · latest entry 2026-12-17", font=font(20), fill=MUTED)
    card(d, [672, 230, 1232, 740])
    d.text((712, 262), "Wolf number R", font=font(24), fill=MUTED)
    d.text((712, 296), "83", font=font(110, True), fill=ACCENT)
    stats = [("Groups (g)", "6"), ("Spots (f)", "23"), ("Mean R", "63.38"),
             ("Max R", "118"), ("Active days", "19"), ("Spotless", "2")]
    for i, (label, value) in enumerate(stats):
        x = 712 + (i % 3) * 168
        y = 470 + (i // 3) * 118
        d.text((x, y), label.upper(), font=font(16, True), fill=MUTED)
        d.text((x, y + 26), value, font=font(40, True), fill=TEXT)
    img.save(ASSETS / "print.png")


def make_gif():
    frames = []
    for i, wolf in enumerate(WOLF):
        img = Image.new("RGB", (880, 520), BG)
        d = ImageDraw.Draw(img, "RGBA")
        d.text((36, 28), "ARA 1457 · Sunspot Diary", font=font(32, True), fill=TEXT)
        groups = round(wolf / 14) if wolf else 0
        spots = max(0, wolf - 10 * groups)
        draw_disc(img, 250, 290, 175, groups=groups, spots=max(spots, groups), seed=1457 + i)
        d.text((520, 120), "Wolf number R", font=font(24), fill=MUTED)
        d.text((520, 152), str(wolf), font=font(96, True), fill=ACCENT)
        # R line up to current day
        x0, y0, w, h = 520, 430, 320, 130
        pts = [(x0 + j * w / (len(WOLF) - 1), y0 - v / 130 * h) for j, v in enumerate(WOLF[: i + 1])]
        if len(pts) > 1:
            d.line(pts, fill=ACCENT, width=4)
        d.ellipse([pts[-1][0] - 6, pts[-1][1] - 6, pts[-1][0] + 6, pts[-1][1] + 6], fill=ACCENT)
        d.text((520, 452), f"day {i + 1}/{len(WOLF)} · R = 10g + f", font=font(20), fill=MUTED)
        frames.append(img)
    frames += [frames[-1]] * 6
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=260, loop=0)


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    make_print()
    make_gif()
    print("wrote assets/print.png and assets/demo.gif")
