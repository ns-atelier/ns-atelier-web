"""Stage the public website for the nysatelier Cloudflare Pages project."""
import argparse
import shutil
from pathlib import Path

ROOT_FILES = (
    "index.html", "catalogo.html", "condiciones.html", "404.html",
    "cache-service-worker.js", "_headers",
)
STATIC_DIRECTORIES = ("assets", "demos", "images", "inv")
MAX_ASSET_SIZE = 25 * 1024 * 1024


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

    for asset in output.rglob("*"):
        if asset.is_file() and asset.stat().st_size > MAX_ASSET_SIZE:
            raise SystemExit(f"El archivo {asset.relative_to(output)} supera los 25 MiB de Cloudflare Pages.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--source", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    build(args.source, args.output)
