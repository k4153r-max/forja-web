#!/usr/bin/env python3
"""Actualiza las URLs de Hojear/Biblioteca en sitemap.xml desde catalog.js, audio-index.js y app.js.
No modifica ni toca ninguna URL ajena a Hojear/Biblioteca.
"""
from __future__ import annotations

import json
import re
import subprocess
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITEMAP = ROOT / "sitemap.xml"
TODAY = "2026-12-09"


def load_hojear_data() -> dict:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('biblioteca/catalog.js', 'utf8') + '\nthis._books = books;', ctx);
vm.runInContext(fs.readFileSync('biblioteca/audio-index.js', 'utf8') + '\nthis._audioIds = [...HOJEAR_AUDIO_IDS];', ctx);
const appSrc = fs.readFileSync('biblioteca/app.js', 'utf8');
const gm = appSrc.match(/const guides = \[[\s\S]*?\];/);
vm.runInContext(gm[0] + '\nthis._guides = guides;', ctx);
console.log(JSON.stringify({
  books: ctx._books,
  audioIds: ctx._audioIds,
  guides: ctx._guides.map(g => g[0]),
}));
"""
    out = subprocess.check_output(["node", "-e", node_code], cwd=ROOT, text=True)
    return json.loads(out)


def build_hojear_urls(data: dict) -> list[str]:
    visible = [b for b in data["books"] if not b.get("hidden")]
    visible_ids = {b["id"] for b in visible}
    audio_ids = [i for i in sorted(data["audioIds"]) if i in visible_ids]
    guide_ids = [i for i in data["guides"] if i in visible_ids]

    entries: list[str] = []

    def add(loc: str, freq: str, prio: str) -> None:
        safe = loc.replace("&", "&amp;")
        entries.append(
            f"  <url><loc>{safe}</loc><lastmod>{TODAY}</lastmod>"
            f"<changefreq>{freq}</changefreq><priority>{prio}</priority></url>"
        )

    add("https://etemen.cl/hojear/", "weekly", "0.9")
    add("https://etemen.cl/biblioteca/", "weekly", "0.8")
    add("https://etemen.cl/biblioteca/?vista=catalogo", "weekly", "0.8")
    add("https://etemen.cl/biblioteca/?vista=guias", "monthly", "0.7")
    add("https://etemen.cl/biblioteca/?vista=rutas", "monthly", "0.6")
    add("https://etemen.cl/biblioteca/?vista=recursos", "monthly", "0.5")
    add("https://etemen.cl/biblioteca/?vista=planes", "monthly", "0.5")

    for b in visible:
        if b.get("hasText"):
            prio = "0.7" if b["id"] in guide_ids else "0.6"
            add(f"https://etemen.cl/biblioteca/?vista=leer&libro={b['id']}", "monthly", prio)

    for gid in guide_ids:
        add(f"https://etemen.cl/biblioteca/?vista=guia&libro={gid}", "monthly", "0.6")

    for aid in audio_ids:
        add(f"https://etemen.cl/biblioteca/?vista=escuchar&libro={aid}", "monthly", "0.6")

    return entries


def main() -> None:
    lines = SITEMAP.read_text(encoding="utf-8").splitlines()
    data = load_hojear_data()
    hojear_entries = build_hojear_urls(data)

    new_lines: list[str] = []
    inserted = False
    for line in lines:
        is_hojear = ("https://etemen.cl/hojear/" in line) or ("https://etemen.cl/biblioteca/" in line)
        if is_hojear:
            if not inserted:
                new_lines.extend(hojear_entries)
                inserted = True
            continue
        new_lines.append(line)

    if not inserted:
        raise RuntimeError("No se encontró el bloque de Hojear en sitemap.xml")

    xml_out = "\n".join(new_lines) + "\n"
    # Validar que el XML resultante esté bien formado
    ET.fromstring(xml_out)
    SITEMAP.write_text(xml_out, encoding="utf-8")
    print(f"sitemap.xml actualizado: {len(hojear_entries)} URLs de Hojear/Biblioteca ({len(new_lines) - 3} URLs totales).")


if __name__ == "__main__":
    main()
