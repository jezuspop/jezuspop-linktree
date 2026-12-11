"""Bake the merch outline into a web-size transparent mockup (requires Pillow)."""
import sys
from PIL import Image, ImageChops, ImageFilter

source, target = sys.argv[1:]
if source == target:
    raise SystemExit("Keep the original front mockup separate from the sticker.")
image = Image.open(source).convert("RGBA")
if image.size != (825, 825):
    raise SystemExit("Use an 825px square front mockup.")
alpha = image.getchannel("A")
left, top, right, bottom = alpha.getbbox()
if left < 16 or top < 16 or right > 799 or bottom > 796:
    raise SystemExit("Leave more transparent space around the garment for the outline.")
rim = alpha.filter(ImageFilter.MaxFilter(25))
outline = alpha.filter(ImageFilter.MaxFilter(33))
shadow = ImageChops.offset(outline, 10, 13)
result = Image.new("RGBA", image.size)
for color, mask in [("#111111", shadow), ("#111111", outline), ("#fff7e9", rim)]:
    layer = Image.new("RGBA", image.size, color)
    layer.putalpha(mask)
    result.alpha_composite(layer)
result.alpha_composite(image)
result.save(target, "WEBP", quality=86, method=6)
