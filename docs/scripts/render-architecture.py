#!/usr/bin/env python3
"""Render architecture-only vector sources into native 4K looping GIFs."""
from pathlib import Path
from io import BytesIO
import math
import xml.etree.ElementTree as ET
from PIL import Image, ImageDraw
from svgpathtools import parse_path
import cairosvg

ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "docs/assets/contextheist-dossier"
NAMES = ["architecture","evidence-trace"]
WIDTH, HEIGHT = 3840, 2160
RED = (215, 25, 32)
FRAMES = 12
NS = "{http://www.w3.org/2000/svg}"

def render(name):
    source = DIR / (name + ".svg")
    root = ET.fromstring(source.read_text())
    x0, y0, w, h = map(float, root.get("viewBox").split())
    scale = min(WIDTH / w, HEIGHT / h)
    ox, oy = (WIDTH - w * scale) / 2, (HEIGHT - h * scale) / 2
    paths = []
    for item in root.iter():
        if item.tag == NS + "polyline" and item.get("data-signal") == "on":
            points = item.get("points").split()
            paths.append(parse_path("M" + " L".join(points)))
        elif item.tag == NS + "path" and item.get("marker-end") and item.get("stroke") == "#d71920":
            paths.append(parse_path(item.get("d")))
    assert paths, "No signal paths in " + name
    png = cairosvg.svg2png(url=str(source), output_width=WIDTH, output_height=HEIGHT, background_color="white")
    base = Image.open(BytesIO(png)).convert("RGB")
    palette = base.quantize(colors=128)
    frames = []
    for i in range(FRAMES):
        frame = base.copy()
        draw = ImageDraw.Draw(frame)
        for j, path in enumerate(paths):
            t = .13 + .74 * (((i + j*2) % FRAMES) / (FRAMES-1))
            p = path.point(t)
            x, y = round(ox + (p.real-x0)*scale), round(oy + (p.imag-y0)*scale)
            draw.ellipse((x-15,y-15,x+15,y+15),fill="white",outline=RED,width=4)
            draw.ellipse((x-7,y-7,x+7,y+7),fill=RED)
        frames.append(frame.quantize(palette=palette,dither=Image.Dither.NONE))
    output = DIR / (name + ".gif")
    frames[0].save(output,save_all=True,append_images=frames[1:],duration=180,loop=0,optimize=True,disposal=1)
    with Image.open(output) as result:
        assert result.size == (WIDTH, HEIGHT) and result.n_frames == FRAMES, output
    print(f"{name}: {WIDTH}x{HEIGHT}, {FRAMES} frames, {output.stat().st_size} bytes")

if __name__ == "__main__":
    for name in NAMES:
        render(name)
    readme = ROOT / "README.md"
    content = readme.read_text()
    for name in NAMES:
        old = 'src="docs/assets/contextheist-dossier/' + name + '.svg"'
        new = 'src="docs/assets/contextheist-dossier/' + name + '.gif"'
        content = content.replace(old, new)
    readme.write_text(content)
