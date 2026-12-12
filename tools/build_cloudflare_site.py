"""Stage the public website for the nysatelier Cloudflare Pages project."""
import argparse
import shutil
import subprocess
from pathlib import Path

ROOT_FILES = (
    "index.html", "catalogo.html", "condiciones.html", "404.html",
    "cache-service-worker.js", "_headers",
)
STATIC_DIRECTORIES = ("assets", "demos", "images", "inv")
MAX_ASSET_SIZE = 25 * 1024 * 1024


def optimize_png(asset: Path) -> int:
    """Recompress a staged PNG without altering its pixel values or metadata."""
    original_size = asset.stat().st_size
    if original_size < 32 * 1024:
        return 0
    # Preserve animated PNGs in their original container.
    if b"acTL" in asset.read_bytes():
        return 0
    candidate = asset.with_name(asset.name + ".optimized")
    try:
        result = subprocess.run(
            ["optipng", "-quiet", "-o2", "-nb", "-nc", "-np", "-preserve", "-out", str(candidate), str(asset)],
            capture_output=True, text=True, check=False,
        )
        if result.returncode or not candidate.is_file():
            print(f"PNG sin cambios: {asset.name} {result.stderr.strip()}")
            return 0
        saved = original_size - candidate.stat().st_size
        if saved <= 0:
            return 0
        candidate.replace(asset)
        return saved
    finally:
        candidate.unlink(missing_ok=True)


def build(source: Path, output: Path) -> None:
    output.mkdir(parents=True, exist_ok=False)
    for name in ROOT_FILES:
        shutil.copyfile(source / name, output / name)
    for name in STATIC_DIRECTORIES:
        shutil.copytree(source / name, output / name)

    # The GitHub fallback handles invitation tokens. A catch-all rewrite on
    # Cloudflare would also match files such as /inv/visor.js.
    (output / "_redirects").write_text(
        "/demos/jardin-de-seda / 302\n"
        "/demos/jardin-de-seda/ / 302\n"
        "/demos/jardin-de-seda/* / 302\n",
        encoding="utf-8",
    )
    fallback = output / "404.html"
    fallback.write_text(
        fallback.read_text(encoding="utf-8").replace(
            'id="return-home" href="/ns-atelier-web/"', 'id="return-home" href="/"'
        ),
        encoding="utf-8",
    )

    saved = 0
    if shutil.which("optipng"):
        for asset in output.rglob("*"):
            if asset.is_file() and asset.suffix.lower() == ".png":
                saved += optimize_png(asset)
    print(f"Bytes ahorrados sin pérdida en PNG: {saved:,}")

    for asset in output.rglob("*"):
        if asset.is_file() and asset.stat().st_size > MAX_ASSET_SIZE:
            raise SystemExit(f"El archivo {asset.relative_to(output)} supera los 25 MiB de Cloudflare Pages.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--source", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    build(args.source, args.output)
