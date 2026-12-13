"""Normalize fictional source records, keeping the last revision of each posting."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
ROWS = [
    ("Greenhouse", "100", "Planning Analyst", "Cedar Textiles", "Remote"),
    ("Workday", "100", "Data Engineer", "Harbor Freightworks", "Seattle"),
    ("Lever", "103", "Analytics Engineer", "Cascadia Mills", "Remote"),
    ("Workday", "104", "Inventory Planner", "Alder Kitchens", "Remote"),
    ("Greenhouse", "105", "Supply Chain Analyst", "Pinecone Works", "Tacoma"),
    ("Lever", "106", "Data Analyst", "Cedar Textiles", "Remote"),
    ("Greenhouse", "100", "Demand Planning Analyst", "Cedar Textiles", "Remote"),
]


def normalize(rows):
    postings = {}
    for source, ref, role, company, location in rows:
        source, ref, role, company, location = (
            field.strip() for field in (source, ref, role, company, location)
        )
        if not all([source, ref, role, company, location]):
            raise ValueError("Missing required field")
        postings[source, ref] = dict(role=role, company=company, source=source, location=location)
    return list(postings.values())


if __name__ == "__main__":
    payload = json.dumps(normalize(ROWS), indent=2)
    (ROOT / "docs/jobs.js").write_text(f"const postings = {payload};\n", encoding="utf-8")
