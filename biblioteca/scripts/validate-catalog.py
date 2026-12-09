#!/usr/bin/env python3
"""Validador de integridad editorial y técnica del catálogo de Hojear."""
from __future__ import annotations

import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LIBROS = ROOT / "biblioteca" / "libros"


def load_catalog() -> list[dict]:
    out = subprocess.check_output(
        [
            "node",
            "-e",
            "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);"
            "vm.runInContext(fs.readFileSync('biblioteca/catalog.js','utf8')+'\\nthis.b=books;',c);"
            "console.log(JSON.stringify(c.b));",
        ],
        cwd=ROOT,
        text=True,
    )
    return json.loads(out)


def main() -> int:
    books = load_catalog()
    visible = [b for b in books if not b.get("hidden")]
    hidden = [b for b in books if b.get("hidden")]
    hidden_ids = {b["id"] for b in hidden}
    errors: list[str] = []

    ids = [b["id"] for b in books]
    if len(ids) != len(set(ids)):
        errors.append("IDs duplicados en catalog.js")

    disk_txts = {p.stem for p in LIBROS.glob("*.txt") if not p.name.startswith("_")}
    cat_ids = set(ids)
    if disk_txts != cat_ids:
        errors.append(f"Desfase catalog.js vs libros/*.txt: faltan={cat_ids - disk_txts}, sobran={disk_txts - cat_ids}")

    pg_head_re = re.compile(r"(?:START OF (?:THIS|THE) PROJECT GUTENBERG|Produced by|E-text prepared by|Distributed Proofreading|Proofreading Team)", re.I)
    pg_tail_re = re.compile(r"(?:End of (?:the )?Project Gutenberg|END OF (?:THIS|THE) PROJECT GUTENBERG|START: FULL LICENSE|Updated editions will replace)", re.I)

    for b in visible:
        bid = b["id"]
        p = LIBROS / f"{bid}.txt"
        try:
            txt = p.read_text(encoding="utf-8")
        except Exception as e:
            errors.append(f"{bid}.txt error UTF-8: {e}")
            continue
        if "\ufffd" in txt:
            errors.append(f"{bid}.txt contiene U+FFFD")
        is_oer = str(b.get("license", "")).startswith("CC")
        if not is_oer and len(txt) < 8000:
            errors.append(f"{bid}.txt demasiado corto ({len(txt)} chars)")
        first_para = txt.lstrip().split("\n\n")[0]
        if pg_head_re.search(first_para):
            errors.append(f"{bid}.txt conserva cabecera PG: {first_para[:80]!r}")
        if pg_tail_re.search(txt[-4000:]):
            errors.append(f"{bid}.txt conserva cierre PG")
        if re.search(r"<i>.*?</i>", txt, re.I | re.S):
            errors.append(f"{bid}.txt conserva etiquetas <i>")
        if re.search(r"\[\[[^\]\n]*\|[^\]\n]*\]\]|Poema anterior:|Poema siguiente:|\[editar\]", txt, re.I):
            errors.append(f"{bid}.txt conserva restos de navegación de Wikisource")
        for img in b.get("imagePages", []):
            img_path = ROOT / img.lstrip("/")
            if not img_path.exists():
                errors.append(f"{bid}: falta imagen {img}")

    # Verificar sitemap.xml sin obras ocultas
    tree = ET.parse(ROOT / "sitemap.xml")
    locs = [el.text or "" for el in tree.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    for u in locs:
        m = re.search(r"[?&]libro=([^&]+)", u)
        if m and m.group(1) in hidden_ids:
            errors.append(f"sitemap.xml incluye obra oculta: {u}")

    # Verificar biblioteca/index.html JSON-LD sin obras ocultas
    bib_html = (ROOT / "biblioteca" / "index.html").read_text(encoding="utf-8")
    for hid in hidden_ids:
        if f"libro={hid}\"" in bib_html or f"libro={hid}&" in bib_html:
            errors.append(f"biblioteca/index.html referencia obra oculta: {hid}")

    # Verificar hojear/index.html enlaces sin obras ocultas
    hoj_html = (ROOT / "hojear" / "index.html").read_text(encoding="utf-8")
    for hid in hidden_ids:
        if f"libro={hid}\"" in hoj_html or f"libro={hid}&" in hoj_html:
            errors.append(f"hojear/index.html enlaza obra oculta: {hid}")

    print(f"Catálogo: {len(books)} totales | {len(visible)} visibles | {len(hidden)} ocultos (reversibles)")
    print(f"Sitemap: {len(locs)} URLs totales")
    if errors:
        print(f"\nERRORES ({len(errors)}):")
        for e in errors:
            print("  -", e)
        return 1
    print("OK: 0 errores de integridad.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
