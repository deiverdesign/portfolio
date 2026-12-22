#!/usr/bin/env python3
"""Exporta src/content/site-copy.json para uma planilha .xlsx (só para leitura/revisão).

A planilha é uma CÓPIA. A fonte oficial dos textos é o JSON: edite lá.
Uso:  npm run export-site-copy -- caminho/da/planilha.xlsx
Requer: pip install openpyxl
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

HEADERS = ["key", "página", "seção", "EN", "PT", "status", "Figma", "nota"]
SOURCE = Path(__file__).resolve().parent.parent / "src" / "content" / "site-copy.json"


def main() -> int:
    if len(sys.argv) != 2:
        print("Uso: npm run export-site-copy -- caminho/da/planilha.xlsx", file=sys.stderr)
        return 1
    try:
        from openpyxl import Workbook
        from openpyxl.styles import Alignment, Font, PatternFill
    except ImportError:
        print("✗ Falta o openpyxl. Instale com: pip install openpyxl", file=sys.stderr)
        return 1

    entries = json.loads(SOURCE.read_text(encoding="utf-8"))["entries"]
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Conteúdo"
    sheet.append(HEADERS)
    for key, entry in entries.items():
        sheet.append([
            key, entry["page"], entry["section"], entry["en"], entry["pt"],
            entry["status"], entry.get("figma"), entry.get("note"),
        ])

    header_fill = PatternFill("solid", fgColor="0E3933")
    for cell in sheet[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = header_fill
    for column, width in zip("ABCDEFGH", (34, 9, 14, 52, 52, 13, 8, 46)):
        sheet.column_dimensions[column].width = width
    for row in sheet.iter_rows(min_row=2):
        for cell in row:
            cell.alignment = Alignment(wrap_text=True, vertical="top")
    sheet.freeze_panes = "A2"
    sheet.auto_filter.ref = f"A1:H{sheet.max_row}"

    notes = workbook.create_sheet("Leia-me")
    notes.append(["ATENÇÃO: esta planilha é só uma cópia para leitura."])
    notes.append(["A fonte oficial dos textos é web/src/content/site-copy.json. Edite lá, nunca aqui."])
    notes.column_dimensions["A"].width = 90

    workbook.save(sys.argv[1])
    print(f"✓ {len(entries)} textos exportados para {sys.argv[1]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
