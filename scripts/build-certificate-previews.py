"""Render the original certificate PDFs as web previews with Poppler."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import math
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/data/certificates.json"
certificates = json.loads(DATA.read_text())


def render(certificate):
    pdf = ROOT / "public" / certificate["pdf"].lstrip("/")
    info = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True, check=True).stdout
    size = re.search(r"Page size:\s*([\d.]+) x ([\d.]+) pts", info)
    if not size:
        raise ValueError(f"Missing PDF page dimensions: {pdf.name}")
    width, height = map(float, size.groups())
    subprocess.run([
        "pdftoppm", "-f", "1", "-singlefile", "-scale-to", "1200",
        "-jpeg", "-jpegopt", "quality=88", str(pdf), str(pdf.with_suffix("")),
    ], capture_output=True, check=True)
    image = pdf.with_suffix(".jpg")
    if not image.is_file() or image.stat().st_size == 0:
        raise ValueError(f"Missing certificate preview: {image.name}")
    return {**certificate, "image": certificate["pdf"].removesuffix(".pdf") + ".jpg",
            "imageWidth": math.ceil(width * 1200 / max(width, height)),
            "imageHeight": math.ceil(height * 1200 / max(width, height))}


with ThreadPoolExecutor(max_workers=4) as executor:
    rendered = list(executor.map(render, certificates))
DATA.write_text(json.dumps(rendered, ensure_ascii=False, indent=2) + "\n")
print(f"Rendered {len(rendered)} certificate previews from the original PDFs.")
