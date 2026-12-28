#!/usr/bin/env python3
"""Create a bounded ZIP of tracked web sources, excluding multimedia and local files."""
from __future__ import annotations
import argparse
import pathlib
import subprocess
import zipfile

SUFFIXES = {".html", ".htm", ".css", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".md"}
JSON_NAMES = {"package.json", "package-lock.json", "manifest.json", "tsconfig.json"}
EXCLUDED_PARTS = {"node_modules", "vendor", "dist", "build", "coverage", "uploads", "media",
                  "multimedia", "audio", "music", "musica", "videos", "images", "img", "fonts",
                  "private", "secrets", "credentials", "backups", "backup", "laboratorio"}
MAX_FILE = 2 * 1024 * 1024
MAX_TOTAL = 12 * 1024 * 1024

def git(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args])

def allowed(name):
    p = pathlib.PurePosixPath(name)
    parts = [s.casefold() for s in p.parts]
    if not parts or p.is_absolute() or any(s.startswith(".") or s in EXCLUDED_PARTS for s in parts):
        return False
    if any(s in p.name.casefold() for s in ("secret", "credential", "token", "password", "private-key", "apikey")):
        return False
    return p.suffix.casefold() in SUFFIXES or p.name.casefold() in JSON_NAMES

def export(repo, output):
    entries = []
    total = 0
    for item in git(repo, "ls-tree", "-rlz", "--full-tree", "HEAD").split(b"\0"):
        if not item:
            continue
        meta, name = item.split(b"\t", 1)
        mode, type_, oid, size = meta.split()
        name = name.decode("utf-8")
        if mode not in {b"100644", b"100755"} or type_ != b"blob" or not allowed(name):
            continue
        size = int(size)
        if size > MAX_FILE or total + size > MAX_TOTAL:
            raise ValueError("El código supera el límite de seguridad de la exportación; divide el proyecto antes de intentarlo.")
        entries.append((name, oid.decode("ascii"), size))
        total += size
    if not entries:
        raise ValueError("No se encontraron fuentes web.")
    # Read committed blobs, not potentially modified local files.
    output = pathlib.Path(output).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(output.suffix + ".tmp")
    try:
        with zipfile.ZipFile(temporary, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
            for name, oid, size in entries:
                content = git(repo, "cat-file", "blob", oid)
                if len(content) != size or b"\0" in content:
                    raise ValueError("Archivo no textual o tamaño inesperado: " + name)
                content.decode("utf-8-sig")
                archive.writestr(name, content)
            revision = git(repo, "rev-parse", "HEAD").decode("ascii").strip()
            archive.writestr("NYS-EXPORT-INFO.txt", f"Commit: {revision}\nArchivos de código: {len(entries)}\nBytes antes de comprimir: {total}\n")
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)
    return len(entries), total

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", default=".")
    parser.add_argument("--output", default="NyS-Atelier-Codigo-Web.zip")
    args = parser.parse_args()
    count, total = export(args.repo, args.output)
    print(f"{count} archivos; {total} bytes sin comprimir. ZIP: {args.output}")
