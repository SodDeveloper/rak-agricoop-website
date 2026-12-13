"""Prepare the web media for the AGRICOOP site from the source bundle.

Usage:
    python3 scripts/prepare_media.py --src /path/to/agricoop-assets --out public

Requires: pillow, numpy, rembg (birefnet-general model), pymatting.

What it does
- Converts the two CMYK pack renders (Optimal, Farmer) to sRGB through ICC
  profiles (relative colorimetric + black point compensation), so browsers do
  not guess the conversion.
- Cuts every pack out of its background with BiRefNet, decontaminates the edge
  colours, trims to the pack and exports transparent sRGB WebP in three heights.
  Nothing is enlarged past its source pixels (ALPHA stays within 720x1280).
- Palm Secrets already ships with alpha; its baked drop shadow is removed so it
  sits on the page like the other packs, with clean transparent edges.
- Exports the three AGRICOOP lifestyle photographs as-is (sRGB WebP).
- Exports the illustrative scene photographs at their native size, plus a
  same-canvas cut-out of the hero's foreground palm for the layered opening.
- Writes brand files, favicons, a grain tile and an Open Graph card.
"""

from __future__ import annotations

import argparse
import io
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms, ImageDraw, ImageFilter

CMYK_PROFILE = Path("/usr/share/color/icc/ghostscript/default_cmyk.icc")

PACKS = {
    # id: (source file, kind)
    "agri-20": ("agricoop-npk-20-20-20-te-25kg.jpeg", "photo"),
    "agri-12": ("agricoop-npk-12-12-17-25kg.jpeg", "photo"),
    "agri-13": ("agricoop-map-13-0-46-25kg.jpeg", "photo"),
    "optimal": ("optimal-npk-18-18-18-te-25kg-cmyk.jpeg", "cmyk"),
    "farmer": ("farmer-npk-20-20-20-te-cmyk.jpeg", "cmyk"),
    "palm": ("palm-secrets-12-6-24.png", "alpha"),
    "sapro-1": ("saprogro-1l.jpeg", "white"),
    "sapro-5": ("saprogro-5l.jpeg", "white"),
    "sapro-20": ("saprogro-20l.jpeg", "white"),
    "alpha": ("alpha-pk-0-45-55-te-1l.jpeg", "white"),
}

SCENES = [
    "hero-palms",
    "aerial",
    "dark-fronds",
    "dates",
    "hands-soil",
    "seeds",
    "irrigation",
    "fertilizer",
    "fodder",
    "grains",
    "livestock",
    "poultry",
    "tools",
    "advisory",
]

PACK_HEIGHTS = {"lg": 1400, "sm": 640, "xs": 220}


def to_srgb(path: Path) -> Image.Image:
    im = Image.open(path)
    if im.mode == "CMYK":
        cmyk = ImageCms.getOpenProfile(str(CMYK_PROFILE))
        srgb = ImageCms.createProfile("sRGB")
        transform = ImageCms.buildTransform(
            cmyk,
            srgb,
            "CMYK",
            "RGB",
            renderingIntent=ImageCms.Intent.RELATIVE_COLORIMETRIC,
            flags=ImageCms.Flags.BLACKPOINTCOMPENSATION,
        )
        return ImageCms.applyTransform(im, transform)
    icc = im.info.get("icc_profile")
    if icc and im.mode in ("RGB", "RGBA"):
        src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
        dst = ImageCms.createProfile("sRGB")
        mode = im.mode
        return ImageCms.profileToProfile(im, src, dst, outputMode=mode)
    return im


def cutout(session, rgb: Image.Image) -> np.ndarray:
    from rembg import remove

    mask = remove(rgb, session=session, only_mask=True)
    return np.asarray(mask, dtype=np.float64) / 255.0


def decontaminate(rgb: Image.Image, alpha: np.ndarray) -> Image.Image:
    from pymatting import estimate_foreground_ml

    img = np.asarray(rgb.convert("RGB"), dtype=np.float64) / 255.0
    fg = estimate_foreground_ml(img, alpha)
    out = np.dstack([np.clip(fg, 0, 1), alpha])
    return Image.fromarray((out * 255).round().astype(np.uint8), "RGBA")


def trim(im: Image.Image, pad_ratio: float = 0.015) -> Image.Image:
    alpha = np.asarray(im.split()[-1])
    ys, xs = np.where(alpha > 6)
    top, bottom, left, right = ys.min(), ys.max(), xs.min(), xs.max()
    pad = int((bottom - top) * pad_ratio)
    box = (
        max(0, left - pad),
        max(0, top - pad),
        min(im.width, right + pad + 1),
        min(im.height, bottom + pad + 1),
    )
    return im.crop(box)


def save_webp(im: Image.Image, path: Path, quality: int = 84) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    params = {"quality": quality, "method": 6}
    if im.mode == "RGBA":
        params["alpha_quality"] = 95
        params["exact"] = False
    im.save(path, "WEBP", **params)


def fit_height(im: Image.Image, height: int) -> Image.Image:
    if im.height <= height:
        return im
    width = round(im.width * height / im.height)
    return im.resize((width, height), Image.LANCZOS)


def fit_width(im: Image.Image, width: int) -> Image.Image:
    if im.width <= width:
        return im
    height = round(im.height * width / im.width)
    return im.resize((width, height), Image.LANCZOS)


def build_packs(src: Path, out: Path, report: list[str]) -> None:
    from rembg import new_session

    session = new_session("birefnet-general")
    for pid, (file, kind) in PACKS.items():
        source = to_srgb(src / "products" / file)
        if kind == "alpha":
            rgba = source.convert("RGBA")
            on_white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
            on_white.alpha_composite(rgba)
            mask = cutout(session, on_white.convert("RGB"))
            original = np.asarray(rgba.split()[-1], dtype=np.float64) / 255.0
            alpha = np.minimum(original, mask)
            alpha[alpha < 0.02] = 0
            pack = decontaminate(on_white.convert("RGB"), alpha)
        else:
            rgb = source.convert("RGB")
            alpha = cutout(session, rgb)
            alpha[alpha < 0.02] = 0
            pack = decontaminate(rgb, alpha)
        pack = trim(pack)
        for size, height in PACK_HEIGHTS.items():
            variant = fit_height(pack, height)
            save_webp(variant, out / "media" / "packs" / f"{pid}-{size}.webp")
            report.append(f"packs/{pid}-{size}.webp {variant.width}x{variant.height}")
        if kind == "photo":
            photo = source.convert("RGB")
            for size, width in {"lg": 1080, "sm": 640}.items():
                variant = fit_width(photo, width)
                save_webp(variant, out / "media" / "photos" / f"{pid}-{size}.webp", 82)
                report.append(f"photos/{pid}-{size}.webp {variant.width}x{variant.height}")


def build_scenes(src: Path, out: Path, report: list[str]) -> None:
    for name in SCENES:
        im = to_srgb(src / "scene-photos" / f"{name}.jpg").convert("RGB")
        save_webp(im, out / "media" / "scenes" / f"{name}.webp", 80)
        report.append(f"scenes/{name}.webp {im.width}x{im.height}")
        small = fit_width(im, 720)
        save_webp(small, out / "media" / "scenes" / f"{name}-sm.webp", 78)
        report.append(f"scenes/{name}-sm.webp {small.width}x{small.height}")


def build_hero_palm(src: Path, out: Path, report: list[str]) -> None:
    """Cut the foreground date palm out of the hero photo on the same canvas.

    The cut-out is stacked exactly over the hero photo, so the giant wordmark
    can pass between the two layers without revealing anything behind the palm.
    """
    from rembg import new_session

    session = new_session("birefnet-general")
    rgb = to_srgb(src / "scene-photos" / "hero-palms.jpg").convert("RGB")
    alpha = cutout(session, rgb)
    alpha = np.clip((alpha - 0.04) / 0.96, 0, 1)
    palm = decontaminate(rgb, alpha)
    save_webp(palm, out / "media" / "scenes" / "hero-palm.webp", 86)
    report.append(f"scenes/hero-palm.webp {palm.width}x{palm.height}")
    small = palm.resize((720, round(palm.height * 720 / palm.width)), Image.LANCZOS)
    save_webp(small, out / "media" / "scenes" / "hero-palm-sm.webp", 84)
    report.append(f"scenes/hero-palm-sm.webp {small.width}x{small.height}")


def build_brand(src: Path, out: Path, report: list[str]) -> None:
    brand = out / "brand"
    brand.mkdir(parents=True, exist_ok=True)
    full = Image.open(src / "brand" / "agricoop-logo-fullres.png").convert("RGBA")
    light = Image.open(src / "brand" / "agricoop-logo-light.png").convert("RGBA")
    for width in (320, 640):
        v = fit_width(full, width)
        save_webp(v, brand / f"emblem-{width}.webp", 90)
        report.append(f"brand/emblem-{width}.webp {v.width}x{v.height}")
        l = fit_width(light, width)
        save_webp(l, brand / f"emblem-light-{width}.webp", 90)
        report.append(f"brand/emblem-light-{width}.webp {l.width}x{l.height}")
    fit_width(full, 1200).save(brand / "emblem.png", optimize=True)

    # Favicons: emblem on parchment so the mark reads in browser chrome.
    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "icon-512.png")):
        canvas = Image.new("RGBA", (size, size), (243, 238, 227, 255))
        mark = full.copy()
        mark.thumbnail((int(size * 0.86), int(size * 0.86)), Image.LANCZOS)
        canvas.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
        canvas.convert("RGB").save(out / name, optimize=True)
        report.append(f"{name} {size}x{size}")


def build_grain(out: Path, report: list[str]) -> None:
    rng = np.random.default_rng(2011)
    size = 220
    noise = rng.normal(0.5, 0.18, (size, size))
    noise = np.clip(noise, 0, 1)
    gray = (noise * 255).astype(np.uint8)
    alpha = np.full((size, size), 255, dtype=np.uint8)
    im = Image.fromarray(np.dstack([gray, gray, gray, alpha]), "RGBA")
    im.save(out / "media" / "grain.png", optimize=True)
    report.append("media/grain.png 220x220")


def build_og(out: Path, report: list[str]) -> None:
    hero = Image.open(out / "media" / "scenes" / "hero-palms.webp").convert("RGB")
    w, h = 1200, 630
    scale = max(w / hero.width, h / hero.height)
    hero = hero.resize((round(hero.width * scale), round(hero.height * scale)), Image.LANCZOS)
    left = (hero.width - w) // 2
    top = (hero.height - h) // 2
    card = hero.crop((left, top, left + w, top + h)).convert("RGBA")
    shade = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(shade)
    for y in range(h):
        a = int(150 * (y / h) ** 1.4)
        draw.line([(0, y), (w, y)], fill=(8, 20, 12, a))
    card.alpha_composite(shade)
    light = Image.open(out / "brand" / "emblem-light-640.webp").convert("RGBA")
    light.thumbnail((180, 180), Image.LANCZOS)
    card.alpha_composite(light, (60, h - light.height - 60))
    card.convert("RGB").save(out / "og-card.jpg", quality=86, optimize=True, progressive=True)
    report.append("og-card.jpg 1200x630")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--src", required=True, type=Path)
    parser.add_argument("--out", default=Path("public"), type=Path)
    parser.add_argument("--skip-packs", action="store_true")
    args = parser.parse_args()
    report: list[str] = []
    if not args.skip_packs:
        build_packs(args.src, args.out, report)
        build_hero_palm(args.src, args.out, report)
    build_scenes(args.src, args.out, report)
    build_brand(args.src, args.out, report)
    build_grain(args.out, report)
    build_og(args.out, report)
    print("\n".join(report))


if __name__ == "__main__":
    main()
