"""
Northern New Jersey — Phase 3 expansion (heartbeat 131).

Morris and Essex counties, ~30 miles west of Manhattan. Complements the
Jersey City (Hudson County) and Princeton / Central NJ registries.

Centers included:
  - Empty Bowl Zendo (empty_bowl_zendo) — Zen (White Plum / Maezumi lineage)
    36 South Street (Parish House, Church of the Redeemer), Morristown NJ 07960
    emptybowlzendo.org
    Sun 9:00–10:30am (in-person + online), Tue 6:30–8:10pm (in-person + online,
    dharma talk). Mon 7:30am is online-only (not seeded). New-student
    orientation 1st Tuesday 6:15pm. Closed Dec 20, 2026 – Jan 2, 2027.
    Squarespace site; calendar has no public JSON/iCal → recurring seeded.

  - Dharmachakra Kadampa Buddhist Center (dharmachakra_kadampa_nj)
    — Kadampa (NKT-IKBU)
    150 Main Street, 2nd Floor, Millburn (Short Hills) NJ 07041
    meditatenj.org (Cloudflare-challenged; zxy133.squarespace.com mirror readable)
    Sun 11am–12pm, Mon 7–8:15pm, Wed 11:30am–12pm, Thu 7–8:15pm, Sat 9–9:30am.
    Recurring seeded.

Research notes (2026-12-13):
  - Insight Meditation Community of NJ (imcnj.org, Morristown): now Zoom-only
    Mon/Thu 4pm + roughly-monthly in-person Saturday retreats at Morristown
    Unitarian Fellowship. Not added (no weekly in-person sit).
  - Menlha Kadampa (Lambertville) is registered in princeton.py (Central NJ).
"""

from data.schemas.event import Center, Tradition

CENTERS = {
    "empty_bowl_zendo": Center(
        id="empty_bowl_zendo",
        name="Empty Bowl Zendo",
        url="https://www.emptybowlzendo.org",
        address="36 South Street",
        city="Morristown",
        state="NJ",
        zip_code="07960",
        lat=40.7956,
        lng=-74.4795,
        neighborhood="Morristown (Church of the Redeemer)",
        tradition=Tradition.ZEN,
        notes=(
            "Empty Bowl Zendo is a lay Zen community in the White Plum / Maezumi "
            "lineage, meeting in the Parish House of the Church of the Redeemer, "
            "36 South St, Morristown NJ. Sunday zazen 9:00–10:30am and Tuesday "
            "evening zazen with dharma talk 6:30–8:10pm (in-person + online); "
            "Monday 7:30am online-only. New-student orientation 1st Tuesday 6:15pm. "
            "No parking on church lot. Free; donations welcome. emptybowlzendo.org."
        ),
    ),
    "dharmachakra_kadampa_nj": Center(
        id="dharmachakra_kadampa_nj",
        name="Dharmachakra Kadampa Buddhist Center",
        url="https://www.meditatenj.org",
        address="150 Main Street, 2nd Floor",
        city="Millburn",
        state="NJ",
        zip_code="07041",
        lat=40.7200,
        lng=-74.3071,
        neighborhood="Millburn / Short Hills",
        tradition=Tradition.TIBETAN,
        notes=(
            "Dharmachakra Kadampa Buddhist Center is a New Kadampa Tradition (NKT-IKBU) "
            "center at 150 Main St, Millburn NJ, serving Short Hills, Millburn and "
            "Maplewood for 25+ years. Weekly General Program: Sun 11am–12pm, Mon "
            "7–8:15pm and Thu 7–8:15pm meditation & talk; Wed 11:30am and Sat 9am "
            "'Simply Meditate' 30-min sessions. Drop-in; class fee or membership. "
            "meditatenj.org."
        ),
    ),
}

ICAL_FEEDS: dict = {}
EVENTBRITE_FEEDS: dict = {}
