#!/usr/bin/env python3
"""Verify the canonical official affidavit PDF remains byte-identical and 87 pages."""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "artifacts/official-affidavit-evidence-dossier-87-pages.pdf"
MANIFEST = ROOT / "artifacts/official-affidavit-evidence-dossier-87-pages.manifest.json"


def fail(message: str) -> int:
    print(f"ERROR: {message}", file=sys.stderr)
    return 1


def main() -> int:
    if not PDF.is_file():
        return fail(f"missing official PDF: {PDF}")
    if not MANIFEST.is_file():
        return fail(f"missing PDF manifest: {MANIFEST}")
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    digest = hashlib.sha256(PDF.read_bytes()).hexdigest()
    if digest != manifest.get("sha256"):
        return fail(f"SHA-256 mismatch: expected {manifest.get('sha256')}, got {digest}")
    size = PDF.stat().st_size
    if size != manifest.get("bytes"):
        return fail(f"byte-size mismatch: expected {manifest.get('bytes')}, got {size}")
    try:
        raw = subprocess.check_output(["pdfinfo", str(PDF)], text=True, stderr=subprocess.STDOUT)
    except (OSError, subprocess.CalledProcessError) as exc:
        return fail(f"pdfinfo failed: {exc}")
    pages = next((int(line.split(":", 1)[1].strip()) for line in raw.splitlines() if line.startswith("Pages:")), None)
    if pages != manifest.get("pages") or pages != 87:
        return fail(f"page-count mismatch: expected 87, got {pages}")
    print(json.dumps({"pdf": str(PDF.relative_to(ROOT)), "pages": pages, "bytes": size, "sha256": digest}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
