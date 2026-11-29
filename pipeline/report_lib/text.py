"""Display rules for the text the generator writes (DECISIONS.md D70).

Captions, alt text, notes and limitations are prose a reader sees, so they follow the
report's house style: ISO dates are written out ("July 16, 2026"), and NO2 and CO2
print with subscripts. The keyed values, the CSV cells and the stored dates keep their
ISO and ASCII forms, because they are data. `site/src/lib/report-text.ts` applies the
same rules on the site, so a date reads the same in a caption as in the sentence
beside it.
"""

from __future__ import annotations

import re

MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]

# A standalone ISO date, optionally followed by a time. A date inside a filename or a
# path (2026-08-07_data_center..., freeze-2026/2026-08-07_...) is left alone.
_ISO = re.compile(
    r"(?<![\w/.-])(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}(?::\d{2})?))?(?![\w-])"
)


def named_date(year: str, month: str, day: str) -> str:
    return f"{MONTHS[int(month) - 1]} {int(day)}, {year}"


def chem(text: str) -> str:
    text = re.sub(r"\bNO2\b", "NO₂", text)
    text = re.sub(r"\bCO2\b", "CO₂", text)
    return re.sub(r"µg/m3\b", "µg/m³", text)


def cell_date(iso: str) -> str:
    """Compact form for a table cell or a figure label: "2026-03-10" to "03/10/2026"."""
    y, m, d = iso[:10].split("-")
    return f"{m}/{d}/{y}{iso[10:]}"


def prose_text(text: str) -> str:
    """Prose form: dates written out, formulas subscripted."""

    def repl(m: re.Match) -> str:
        written = named_date(m.group(1), m.group(2), m.group(3))
        return f"{written}, {m.group(4)}" if m.group(4) else written

    return chem(_ISO.sub(repl, text))
