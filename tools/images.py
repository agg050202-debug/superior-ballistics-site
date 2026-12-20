"""Make the site's images from the app's own App Store screenshots and icon.

    python tools/images.py

Reads (never writes) the sibling PyBallistics Simplified checkout:
  mobile/app-store/screenshots/plain/1206x2622/*.png   (iPhone 6.3" set)
  mobile/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x-dark.png
and writes WebP files to src/assets/img/ plus src/assets/img/sizes.json.

Left out on purpose:
  03-bullet  shows a third-party maker's name on the bullet.
  04-scope   shows a reticle drawing (no reticle images on the site).
On 05-weather the one-line weather credit under the button is painted over
with the card's background: the iPhone app credits Apple Weather from the
paid release on, so the old credit line would be wrong there.
Set SB_APP=<path to PyBallistics Simplified> if it is somewhere else.
"""
import json
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
APP = Path(os.environ.get("SB_APP", ROOT.parent / "PyBallistics Simplified"))
SHOTS = APP / "mobile/app-store/screenshots/plain/1206x2622"
ICON = APP / "mobile/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x-dark.png"
OUT = ROOT / "src/assets/img"

FRAMES = {
    "solution": "01-solution.png",
    "rifle": "02-new-rifle.png",
    "weather": "05-weather.png",
    "group": "06-group.png",
    "bc": "07-bc.png",
}
WIDTHS = (360, 640)


def mask_weather_credit(im):
    """Paint the credit line under 'Get my position and weather' with the page colour."""
    w, h = im.size
    px = im.load()
    # the credit line sits between the blue button (ends ~y 622) and the azimuth card (~y 800);
    # its text is grey, so blue pixels of the button are not counted
    gray = lambda c: sum(c) < 560 and abs(c[0] - c[2]) < 30
    rows = [y for y in range(640, 800) if any(gray(px[x, y]) for x in range(60, w - 60, 2))]
    bg = px[w // 2, rows[0] - 10] if rows else None
    if rows:
        y0, y1 = rows[0] - 6, rows[-1] + 6
        for y in range(y0, y1 + 1):
            for x in range(0, w):
                px[x, y] = bg
    return im


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sizes = {}
    for name, fn in FRAMES.items():
        im = Image.open(SHOTS / fn).convert("RGB")
        if name == "weather":
            im = mask_weather_credit(im)
        for wdt in WIDTHS:
            hgt = round(im.height * wdt / im.width)
            im.resize((wdt, hgt), Image.LANCZOS).save(OUT / f"{name}-{wdt}.webp", "WEBP", quality=84, method=6)
        sizes[name] = [WIDTHS[-1], round(im.height * WIDTHS[-1] / im.width)]
    # close-up of the range card on the Solution screen, for the range card presets row
    rc = Image.open(SHOTS / FRAMES["solution"]).convert("RGB").crop((30, 1190, 1176, 2336))
    for wdt in WIDTHS:
        rc.resize((wdt, wdt), Image.LANCZOS).save(OUT / f"rangecard-{wdt}.webp", "WEBP", quality=86, method=6)
    sizes["rangecard"] = [WIDTHS[-1], WIDTHS[-1]]
    icon = Image.open(ICON).convert("RGB")
    for wdt in (64, 180, 512):
        icon.resize((wdt, wdt), Image.LANCZOS).save(OUT / f"icon-{wdt}.png", "PNG", optimize=True)
    icon.resize((128, 128), Image.LANCZOS).save(OUT / "icon-128.webp", "WEBP", quality=90)
    # social card: icon on the site's ground, 1200x630
    card = Image.new("RGB", (1200, 630), (10, 12, 15))
    big = icon.resize((420, 420), Image.LANCZOS)
    card.paste(big, (390, 105))
    card.save(OUT / "og.png", "PNG", optimize=True)
    (OUT / "sizes.json").write_text(json.dumps(sizes, indent=1))
    print("wrote", len(list(OUT.iterdir())), "files to", OUT)


if __name__ == "__main__":
    main()
