import json
import unittest
from build_jobs import ROOT, ROWS, normalize


class PostingTests(unittest.TestCase):
    def test_source_scopes_id_and_latest_title_wins(self):
        jobs = normalize(ROWS)
        self.assertEqual(len(jobs), 6)
        self.assertEqual(jobs[0]["role"], "Demand Planning Analyst")
        self.assertEqual(jobs[1]["role"], "Data Engineer")

    def test_missing_id(self):
        with self.assertRaises(ValueError):
            normalize([("Lever", " ", "Analyst", "Cedar", "Remote")])

    def test_browser_data_matches_source(self):
        payload = (ROOT / "docs/jobs.js").read_text(encoding="utf-8")
        self.assertEqual(payload, "const postings = " + json.dumps(normalize(ROWS), indent=2) + ";\n")
