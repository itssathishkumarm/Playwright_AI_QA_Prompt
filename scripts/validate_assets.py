#!/usr/bin/env python3
"""Validate JSON and CSV examples in the QA prompt portfolio.

Uses only the Python standard library. This checks file syntax and basic
structural consistency; it does not validate vendor-specific import behavior.
"""
from __future__ import annotations

import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXCLUDED_DIRS = {".git", ".venv", "node_modules", "__pycache__"}


def files_with_suffix(suffix: str) -> list[Path]:
    return sorted(
        path
        for path in ROOT.rglob(f"*{suffix}")
        if not any(part in EXCLUDED_DIRS for part in path.relative_to(ROOT).parts)
    )


def validate_json() -> list[str]:
    errors: list[str] = []
    paths = files_with_suffix(".json")
    for path in paths:
        try:
            with path.open("r", encoding="utf-8") as stream:
                json.load(stream)
        except (OSError, UnicodeError, json.JSONDecodeError) as exc:
            errors.append(f"{path.relative_to(ROOT)}: invalid JSON ({exc})")
    print(f"JSON: checked {len(paths)} file(s)")
    return errors


def validate_csv() -> list[str]:
    errors: list[str] = []
    paths = files_with_suffix(".csv")
    for path in paths:
        try:
            with path.open("r", encoding="utf-8-sig", newline="") as stream:
                rows = list(csv.reader(stream))
            if not rows:
                errors.append(f"{path.relative_to(ROOT)}: file is empty")
                continue
            expected_width = len(rows[0])
            if expected_width == 0:
                errors.append(f"{path.relative_to(ROOT)}: header row is empty")
                continue
            for row_number, row in enumerate(rows[1:], start=2):
                if len(row) != expected_width:
                    errors.append(
                        f"{path.relative_to(ROOT)}: row {row_number} has "
                        f"{len(row)} columns; expected {expected_width}"
                    )
        except (OSError, UnicodeError, csv.Error) as exc:
            errors.append(f"{path.relative_to(ROOT)}: invalid CSV ({exc})")
    print(f"CSV: checked {len(paths)} file(s)")
    return errors


def main() -> int:
    errors = validate_json() + validate_csv()
    if errors:
        print("\nValidation failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("All JSON and CSV asset checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
