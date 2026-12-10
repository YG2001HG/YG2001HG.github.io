#!/usr/bin/env python3
"""Sync and optimize user-dropped portfolio photos into assets/photos/.

Usage:
  python3 scripts/sync_photos.py [source_dir]
  Default source_dir: ~/Desktop/portfolio-photos
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

SLOTS = [
    "field-kmac-onsite",
    "field-travel-setup",
    "field-volunteer-youth",
    "field-jimff-ops",
    "field-hr-academy",
    "field-gpbl-irvine",
]
EXTS = {".jpg", ".jpeg", ".png", ".heic", ".webp"}

def main():
    repo_root = Path(__file__).resolve().parent.parent
    src_dir = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else Path.home() / "Desktop" / "portfolio-photos"
    dst_dir = repo_root / "assets" / "photos"
    dst_dir.mkdir(parents=True, exist_ok=True)

    if not src_dir.exists():
        print(f"Source directory not found: {src_dir}")
        print("Create it and drop any of these files:")
        for s in SLOTS:
            print(f"  - {s}.jpg (or .png / .heic)")
        return

    matched = 0
    for f in sorted(src_dir.iterdir()):
        if not f.is_file() or f.suffix.lower() not in EXTS:
            continue
        stem = f.stem.lower()
        if stem not in SLOTS:
            print(f"[SKIP] {f.name} (rename to one of: {', '.join(SLOTS)})")
            continue
        out_path = dst_dir / f"{stem}.jpg"
        # Use macOS sips for zero-dependency HEIC/PNG/JPG conversion + max 1600px resize
        subprocess.run(
            ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "84", "-Z", "1600", str(f), "--out", str(out_path)],
            check=True,
            stdout=subprocess.DEVNULL,
        )
        print(f"[OK] {f.name} -> {out_path.relative_to(repo_root)} ({out_path.stat().st_size // 1024} KB)")
        matched += 1

    print(f"\nSynced {matched} photo(s). Open the site locally to verify visual crop & privacy.")

if __name__ == "__main__":
    main()
