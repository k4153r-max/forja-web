#!/usr/bin/env python3
"""Limpieza quirúrgica de restos de Project Gutenberg y etiquetas <i> en biblioteca/libros/*.txt.
Solo toca archivos visibles del catálogo y nunca altera el texto literario de las obras.
"""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LIBROS = ROOT / "biblioteca" / "libros"


def get_visible_ids() -> set[str]:
    out = subprocess.check_output(
        [
            "node",
            "-e",
            "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);"
            "vm.runInContext(fs.readFileSync('biblioteca/catalog.js','utf8')+'\\nthis.b=books;',c);"
            "console.log(JSON.stringify(c.b.filter(x=>!x.hidden).map(x=>x.id)));",
        ],
        cwd=ROOT,
        text=True,
    )
    return set(json.loads(out))


HEAD_PARAGRAPH_PATTERNS = [
    # Cabeceras completas de Project Gutenberg
    re.compile(r"^\*\*\*\s*START OF (?:THIS|THE) PROJECT GUTENBERG EBOOK[\s\S]*?\*\*\*", re.I),
    # Cabeceras PG cortadas a mitad de línea que terminan en ***
    re.compile(r"^[A-ZÁÉÍÓÚÑÜ0-9][A-ZÁÉÍÓÚÑÜ0-9\s,.:;'\-]{1,60}\*\*\*$"),
    # Créditos de transcripción PG / PGDP
    re.compile(r"^(?:Produced by|E-text prepared by|Online Distributed Proofreading Team|Distributed Proofreading Team|Proofreading Team|Gutenberg Online Distributed Proofreading Team)\b", re.I),
    # Notas técnicas de PG sobre versión HTML / escaneos
    re.compile(r"^Note:\s*Project Gutenberg also has an HTML version\b", re.I),
    re.compile(r"^Images of the original pages are available through\s+Internet Archive", re.I),
    re.compile(r"^Scanned by\s+.+OCR\b", re.I),
]

OLD_PG_END = re.compile(r"\*END\*THE SMALL PRINT![^\n]*\n+")

TAIL_CUT_PATTERNS = [
    # Bloque entero de licencia PG moderna (Updated editions...)
    re.compile(r"\n[ \t]*\n[ \t]*Updated editions will replace the previous one[\s\S]*\Z"),
    # Línea final estándar de PG
    re.compile(r"\n+\s*End of (?:the )?Project Gutenberg(?:'s)?[\s\S]{0,600}\Z", re.I),
    re.compile(r"\n+\s*\*\*\*\s*END OF (?:THIS|THE) PROJECT GUTENBERG[\s\S]*\Z", re.I),
]

ITALIC_TAG_RE = re.compile(r"</?i>", re.I)


def clean_text(raw: str, is_cadiz: bool = False) -> tuple[str, list[str]]:
    changes: list[str] = []
    txt = raw.replace("\r\n", "\n").replace("\r", "\n")

    if txt.startswith("\ufeff"):
        txt = txt.lstrip("\ufeff")
        changes.append("bom")

    # Caso especial PG 1997 (scientific-monthly-1915)
    if txt.lstrip().startswith("The Project Gutenberg Etext"):
        m = OLD_PG_END.search(txt[:20000])
        if m:
            txt = txt[m.end() :]
            changes.append("pg1997-head")

    # Limpieza iterativa de párrafos iniciales de boilerplate PG (solo al principio del archivo)
    for _ in range(5):
        stripped = txt.lstrip("\n")
        parts = stripped.split("\n\n", 1)
        first_para = parts[0].strip()
        matched = any(rx.search(first_para) for rx in HEAD_PARAGRAPH_PATTERNS)
        if not matched:
            break
        if len(parts) == 2:
            txt = parts[1].lstrip("\n")
            changes.append("pg-head")
        else:
            break

    # Limpieza de cierres de Project Gutenberg al final del archivo
    for rx in TAIL_CUT_PATTERNS:
        m = rx.search(txt)
        if m and m.start() > len(txt) * 0.65:
            txt = txt[: m.start()].rstrip() + "\n"
            changes.append("pg-tail")

    # Convertir etiquetas <i>...</i> en _..._ (cadiz.txt) para que el lector las muestre en cursiva
    if is_cadiz and ITALIC_TAG_RE.search(txt):
        txt = ITALIC_TAG_RE.sub("_", txt)
        changes.append("html-italics")

    txt = txt.strip() + "\n"
    return txt, sorted(set(changes))


def main() -> None:
    visible = get_visible_ids()
    updated = 0
    total_saved = 0
    for bid in sorted(visible):
        p = LIBROS / f"{bid}.txt"
        if not p.exists():
            continue
        old = p.read_text(encoding="utf-8")
        new, tags = clean_text(old, is_cadiz=(bid == "cadiz"))
        if not tags or new == old:
            continue
        # Seguridad: nunca perder más de 15 KB o más del 15% del archivo
        diff = len(old) - len(new)
        if diff > 15000 or len(new) < len(old) * 0.85:
            print(f"SKIP safety guard: {bid}.txt ({len(old)} -> {len(new)})")
            continue
        p.write_text(new, encoding="utf-8")
        updated += 1
        total_saved += max(0, diff)
        print(f"CLEAN {bid:36} {len(old):8} -> {len(new):8} ({','.join(tags)})")
    print(f"\nArchivos limpiados: {updated} | Bytes removidos: {total_saved}")


if __name__ == "__main__":
    main()
