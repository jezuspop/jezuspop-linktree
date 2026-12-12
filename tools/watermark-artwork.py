"""Export a small, visibly watermarked JezusPOP web preview, never a print master."""
import argparse
from pathlib import Path
from PIL import Image, ImageChops, ImageOps

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
logo_path = Path(__file__).resolve().parents[1] / "images" / "logo.png"

art = Image.open(args.source).convert("RGBA")
art = art.crop(art.getbbox())
art.thumbnail((825, 825), Image.Resampling.LANCZOS)
logo = Image.open(logo_path).convert("RGBA")
logo.thumbnail((max(90, round(art.width * .15)), 165), Image.Resampling.LANCZOS)
logo = logo.rotate(16, resample=Image.Resampling.BICUBIC, expand=True)
alpha = logo.getchannel("A")
light = ImageChops.multiply(ImageOps.grayscale(logo), alpha)
dark = ImageChops.subtract(alpha, light)
mark = Image.new("RGBA", logo.size)
shade = Image.new("RGBA", logo.size, "#201920")
shade.putalpha(dark.point(lambda x: round(x * .12)))
shine = Image.new("RGBA", logo.size, "#fff5f8")
shine.putalpha(light.point(lambda x: round(x * .20)))
mark.alpha_composite(shade)
mark.alpha_composite(shine)

w, h = art.size
pattern = Image.new("RGBA", art.size)
dx, dy = round(mark.width * 1.65), round(mark.height * 1.52)
for row, y in enumerate(range(-mark.height // 4, h, dy)):
    for x in range(-mark.width // 4 - (row % 2) * (dx // 2), w, dx):
        pattern.alpha_composite(mark, (x, y))

merged = Image.alpha_composite(art, pattern)
merged.putalpha(art.getchannel("A"))
merged.save(args.output, "WEBP", quality=84, method=6)
