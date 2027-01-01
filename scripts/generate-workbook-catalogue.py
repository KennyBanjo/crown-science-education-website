#!/usr/bin/env python3
"""Regenerate src/lib/workbooks/catalogue.ts from "Crown Workbook Catalogue.xlsx".

Usage:
    python3 -I scripts/generate-workbook-catalogue.py "path/to/Crown Workbook Catalogue.xlsx"

Reads the "Catalogue" and "Course pages" tabs. Standard library only.
"""
import json
import os
import re
import sys
import zipfile
from xml.etree import ElementTree as ET

NS = {
    "m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "lib", "workbooks", "catalogue.ts")


def col_index(ref):
    n = 0
    for ch in re.match(r"[A-Z]+", ref).group():
        n = n * 26 + ord(ch) - 64
    return n - 1


def read_sheets(path):
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS):
            shared.append("".join(t.text or "" for t in si.iter("{%s}t" % NS["m"])))
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    sheets = {}
    for s in wb.find("m:sheets", NS):
        target = rels[s.get("{%s}id" % NS["r"])].lstrip("/")
        path_in_zip = target if target.startswith("xl/") else "xl/" + target
        rows = []
        for row in ET.fromstring(z.read(path_in_zip)).iter("{%s}row" % NS["m"]):
            vals = {}
            for c in row.findall("m:c", NS):
                v = c.find("m:v", NS)
                kind = c.get("t")
                if kind == "s" and v is not None:
                    val = shared[int(v.text)]
                elif kind == "inlineStr":
                    val = "".join(x.text or "" for x in c.iter("{%s}t" % NS["m"]))
                else:
                    val = v.text if v is not None else ""
                vals[col_index(c.get("r"))] = val
            if vals:
                rows.append([vals.get(i, "") for i in range(max(vals) + 1)])
        sheets[s.get("name")] = rows
    return sheets


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower().replace("(", "").replace(")", "")).strip("-")


def build(sheets):
    rows = [r + [""] * (14 - len(r)) for r in sheets["Catalogue"][1:]]
    pages = [r for r in sheets["Course pages"][1:] if r and r[0] and r[0] != "Total"]
    courses = []
    for page in pages:
        name, tier = page[0], page[3]
        items = [r for r in rows if r[1] == name]
        if not items:
            continue
        first = items[0]
        both_tiers = tier.startswith("Foundation & Higher")
        courses.append({
            "slug": slug(name),
            "name": name,
            "examBoard": first[2],
            "qualification": first[3],
            "specCode": first[5],
            "group": "Maths" if first[4] == "Maths" else "Science",
            "tier": "Foundation & Higher" if both_tiers else tier,
            "higherOnlyFlagged": both_tiers,
            "topics": [{
                "id": f"{slug(name)}--{slug(r[4])}-{slug(r[6])}",
                "number": r[6],
                "name": r[7],
                "subject": r[4],
                "covers": r[10],
                "separateOnly": r[9] == "Separate Science only",
            } for r in items],
        })
    ids = [t["id"] for c in courses for t in c["topics"]]
    if len(ids) != len(set(ids)):
        sys.exit("Duplicate topic ids: check topic numbers in the Catalogue tab.")
    return courses


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    courses = build(read_sheets(sys.argv[1]))
    header = (
        "/**\n"
        " * Crown workbook catalogue. Generated from \"Crown Workbook Catalogue.xlsx\"\n"
        " * (Catalogue and Course pages tabs) by scripts/generate-workbook-catalogue.py.\n"
        " * Edit the spreadsheet and regenerate rather than hand-editing topic rows.\n"
        " */\n"
        'import type { WorkbookCourse } from "./types";\n\n'
        "export const workbookCourses: WorkbookCourse[] = "
    )
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write(header + json.dumps(courses, ensure_ascii=False, indent=2) + ";\n")
    print(f"Wrote {len(courses)} courses, {sum(len(c['topics']) for c in courses)} topics to {os.path.relpath(OUT)}")


if __name__ == "__main__":
    main()
