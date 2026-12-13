"""
Abraxis-driven ingestion — runs on Abraxis's weekly/monthly schedule.

Differs from the app's coordinator.py in that:
- Uses Claude for full classification (not just uncertain heuristic fallbacks)
- POSTs results to the Fly app via /api/admin/events (no SSH required)
- Handles enrichment: identity_focus, accessibility, tradition refinement

Usage (from /workspace/group/sangha-calendar/):
  source /workspace/group/.venv/bin/activate
  SANGHA_APP_URL=https://sangha-calendar.fly.dev \\
  INGEST_TOKEN=<token> \\
  python -m ingestion.abraxis_ingest

For local dev, set SANGHA_APP_URL=http://localhost:8080
"""

import hashlib
import json
import logging
import os
import re
import time
from datetime import datetime, timezone

import anthropic
import httpx

from ingestion.feeds.ical_feed import fetch_feed
from ingestion.scrapers.eventbrite import fetch_eventbrite_organizer
from ingestion.scrapers.squarespace import fetch_squarespace_calendar
from ingestion.scrapers.static_html import fetch_static_html_calendar
from ingestion.scrapers.wild_apricot_rss import fetch_wild_apricot_rss
from ingestion.sources.east_bay import CENTERS, EVENTBRITE_FEEDS, ICAL_FEEDS, STATIC_HTML_FEEDS
from ingestion.sources import nyc as nyc_sources
from ingestion.sources.nyc import fetch_shambhala_nyc, fetch_zenstudies_nyc
from ingestion.sources import la as la_sources
from ingestion.sources.la import fetch_insightla
from ingestion.sources import boston as boston_sources
from ingestion.sources.dc import fetch_imcw
from ingestion.sources import chicago as chicago_sources
from ingestion.sources.chicago import fetch_tockify_chicago
from ingestion.sources.seattle import fetch_nalandabodhi_seattle, run_seattle_ical
from ingestion.sources import denver as denver_sources
from ingestion.sources import portland as portland_sources
from ingestion.sources import austin as austin_sources
from ingestion.sources.minneapolis import fetch_common_ground
from ingestion.sources import houston as houston_sources
from ingestion.sources import albuquerque as albuquerque_sources
from ingestion.sources import miami as miami_sources
from ingestion.sources import san_diego as san_diego_sources
from ingestion.sources import atlanta as atlanta_sources
from ingestion.sources import sacramento as sacramento_sources
from ingestion.sources import ann_arbor as ann_arbor_sources
from ingestion.sources import st_louis as st_louis_sources
from ingestion.sources import cincinnati as cincinnati_sources
from ingestion.sources import kansas_city as kansas_city_sources
from ingestion.sources import richmond as richmond_sources
from ingestion.sources import columbus as columbus_sources
from ingestion.sources import raleigh as raleigh_sources  # noqa: F401 (no live feeds)
from ingestion.sources import salt_lake_city as slc_sources  # noqa: F401 (no live feeds)
from ingestion.sources import new_orleans as new_orleans_sources
from ingestion.sources import tampa as tampa_sources
from ingestion.sources import charlotte as charlotte_sources  # noqa: F401 (no live feeds)
from ingestion.sources import tucson as tucson_sources  # noqa: F401 (no live feeds)
from ingestion.sources import honolulu as honolulu_sources  # noqa: F401 (no live feeds)
from ingestion.sources import rochester as rochester_sources  # noqa: F401 (no live feeds)
from ingestion.sources import louisville as louisville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import providence as providence_sources
from ingestion.sources import indianapolis as indianapolis_sources  # noqa: F401 (no live feeds)
from ingestion.sources import oklahoma_city as oklahoma_city_sources  # noqa: F401 (no live feeds)
from ingestion.sources import bloomington as bloomington_sources  # noqa: F401 (no live feeds)
from ingestion.sources import cleveland as cleveland_sources  # noqa: F401 (no live feeds)
from ingestion.sources import madison as madison_sources
from ingestion.sources import connecticut as connecticut_sources  # noqa: F401 (no live feeds)
from ingestion.sources import omaha as omaha_sources  # noqa: F401 (no live feeds)
from ingestion.sources import boise as boise_sources  # noqa: F401 (no live feeds)
from ingestion.sources import spokane as spokane_sources
from ingestion.sources import fresno as fresno_sources  # noqa: F401 (no live feeds)
from ingestion.sources import asheville as asheville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import burlington as burlington_sources
from ingestion.sources import eugene as eugene_sources  # noqa: F401 (no live feeds)
from ingestion.sources import santa_cruz as santa_cruz_sources
from ingestion.sources import wichita as wichita_sources  # noqa: F401 (no live feeds)
from ingestion.sources import missoula as missoula_sources  # noqa: F401 (no live feeds)
from ingestion.sources import bozeman as bozeman_sources
from ingestion.sources import lehigh_valley as lehigh_valley_sources  # noqa: F401 (no live feeds)
from ingestion.sources import knoxville as knoxville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import chattanooga as chattanooga_sources  # noqa: F401 (no live feeds)
from ingestion.sources import colorado_springs as colorado_springs_sources  # noqa: F401 (no live feeds)
from ingestion.sources import fort_collins as fort_collins_sources
from ingestion.sources import bend as bend_sources  # noqa: F401 (no live feeds)
from ingestion.sources import anchorage as anchorage_sources  # noqa: F401 (no live feeds)
from ingestion.sources import birmingham as birmingham_sources  # noqa: F401 (no live feeds)
from ingestion.sources import huntsville as huntsville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import flagstaff as flagstaff_sources  # noqa: F401 (no live feeds)
from ingestion.sources import gainesville as gainesville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import des_moines as des_moines_sources  # noqa: F401 (no live feeds)
from ingestion.sources import lexington_ky as lexington_ky_sources
from ingestion.sources import memphis as memphis_sources
from ingestion.sources import charlottesville as charlottesville_sources  # noqa: F401 (no live feeds)
from ingestion.sources import tallahassee as tallahassee_sources
from ingestion.sources import dallas as dallas_sources  # noqa: F401 (no live feeds)
from ingestion.sources import milwaukee as milwaukee_sources
from ingestion.sources import tacoma as tacoma_sources  # noqa: F401 (no live feeds)
from ingestion.sources import santa_barbara as santa_barbara_sources
from ingestion.sources import buffalo as buffalo_sources  # noqa: F401 (no live feeds)
from ingestion.sources import albany as albany_sources
from ingestion.sources import reno as reno_sources  # noqa: F401 (no live feeds)
from ingestion.sources import greenville as greenville_sources
from ingestion.sources import columbia as columbia_sources  # noqa: F401 (no live feeds)
from ingestion.sources import baton_rouge as baton_rouge_sources
from ingestion.sources import savannah as savannah_sources  # noqa: F401 (no live feeds)
from ingestion.sources import corpus_christi as corpus_christi_sources  # noqa: F401 (no live feeds)
from ingestion.sources import jackson_ms as jackson_ms_sources  # noqa: F401 (no live feeds)
from ingestion.sources import grand_rapids as grand_rapids_sources  # noqa: F401 (no live feeds)
from ingestion.sources import kalamazoo as kalamazoo_sources  # noqa: F401 (no live feeds)
from ingestion.sources import springfield_mo as springfield_mo_sources
from ingestion.sources import fort_wayne as fort_wayne_sources  # noqa: F401 (no live feeds)
from ingestion.sources import dayton as dayton_sources
from ingestion.sources import akron as akron_sources  # noqa: F401 (no live feeds)
from ingestion.sources import worcester as worcester_sources  # noqa: F401 (no live feeds)
from ingestion.sources import tulsa as tulsa_sources  # noqa: F401 (no live feeds)
from ingestion.sources import syracuse as syracuse_sources
from ingestion.sources import jersey_city as jersey_city_sources  # noqa: F401 (no live feeds)
from ingestion.sources import princeton as princeton_sources
from ingestion.sources import western_mass as western_mass_sources
from ingestion.sources import iowa_city as iowa_city_sources  # noqa: F401 (no live feeds)
from ingestion.sources import sioux_falls as sioux_falls_sources  # noqa: F401 (no live feeds)
from ingestion.sources import rapid_city as rapid_city_sources  # noqa: F401 (no live feeds)
from ingestion.sources import new_hampshire as new_hampshire_sources  # noqa: F401 (no live feeds)
from ingestion.sources import wyoming as wyoming_sources
from ingestion.sources import west_virginia as west_virginia_sources

log = logging.getLogger(__name__)

APP_URL     = os.environ["SANGHA_APP_URL"].rstrip("/")
INGEST_TOKEN = os.environ["INGEST_TOKEN"]
ANTHROPIC_KEY = os.environ.get("ANTHROPIC_API_KEY")


def enrich_event(event: dict, client: anthropic.Anthropic) -> dict:
    """
    Ask Claude to enrich a single event dict with:
    - location_type (verify/override heuristic)
    - identity_focus (BIPOC, LGBTQ+, etc.)
    - tradition refinement
    - is_sit confirmation
    """
    prompt = f"""You are classifying a meditation event for a public calendar. Return JSON only.

org: {event.get('org_name')}
title: {event.get('title')}
location field: {event.get('address', '')} {event.get('city', '')}
event url: {event.get('event_url') or '(none)'}
notes/description: {(event.get('notes') or '')[:500]}

Return exactly this JSON (no markdown):
{{
  "location_type": "in-person" | "online" | "hybrid",
  "is_sit": true | false,
  "identity_focus": "<group if event targets a specific identity, e.g. BIPOC, LGBTQ+, women, disabled> | null",
  "tradition": "theravada" | "zen" | "tibetan" | "secular" | "pluralist" | "other" | "unknown"
}}

Rules:
- location_type "online" if primary attendance is via video, even if a venue is listed
- is_sit true only if sitting meditation is the PRIMARY activity
- identity_focus: extract from title/description if present, otherwise null
- tradition: best match given org name and context"""

    try:
        msg = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=150,
            messages=[{"role": "user", "content": prompt}],
        )
        raw = msg.content[0].text.strip()
        raw = re.sub(r'^```(?:json)?\s*', '', raw, flags=re.MULTILINE)
        raw = re.sub(r'\s*```$', '', raw, flags=re.MULTILINE)
        result = json.loads(raw)
        event.update({
            "location_type":  result.get("location_type", event.get("location_type")),
            "is_sit":         result.get("is_sit", event.get("is_sit", True)),
            "identity_focus": result.get("identity_focus"),
            "tradition":      result.get("tradition", event.get("tradition")),
        })
    except Exception as e:
        log.warning(f"Enrichment failed for '{event.get('title')}': {e}")
    return event


def post_events(events: list[dict], batch_size: int = 500) -> int:
    """POST events in batches — the app runs gunicorn sync workers with a 60s
    timeout, so a single 16k-event request gets killed mid-upsert (502)."""
    upserted = 0
    for i in range(0, len(events), batch_size):
        batch = events[i:i + batch_size]
        for attempt in range(1, 4):
            try:
                resp = httpx.post(
                    f"{APP_URL}/api/admin/events",
                    headers={"Authorization": f"Bearer {INGEST_TOKEN}", "Content-Type": "application/json"},
                    json={"events": batch},
                    timeout=60,
                )
                resp.raise_for_status()
                break
            except httpx.HTTPError as e:
                log.warning(f"  batch {i // batch_size + 1} attempt {attempt} failed: {e}")
                if attempt == 3:
                    raise
                time.sleep(5 * attempt)
        upserted += resp.json().get("upserted", 0)
    return upserted


def main():
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--collect-only",
        action="store_true",
        help="Collect events and print as JSON to stdout; skip enrichment and posting.",
    )
    args, _ = parser.parse_known_args()

    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

    client = anthropic.Anthropic(api_key=ANTHROPIC_KEY) if ANTHROPIC_KEY and not args.collect_only else None
    if not client and not args.collect_only:
        log.warning("No ANTHROPIC_API_KEY — skipping enrichment, using heuristics only")

    all_events = []
    for org_id, feed_cfg in ICAL_FEEDS.items():
        center = CENTERS[org_id]
        log.info(f"Fetching {center.name}...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits from heuristics")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Feed failed: {e}")

    for org_id, feed_cfg in EVENTBRITE_FEEDS.items():
        center = CENTERS[org_id]
        log.info(f"Fetching {center.name} (Eventbrite)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Eventbrite feed failed: {e}")

    for org_id, feed_cfg in STATIC_HTML_FEEDS.items():
        center = CENTERS[org_id]
        log.info(f"Fetching {center.name} (static HTML)...")
        try:
            events = fetch_static_html_calendar(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Static HTML feed failed: {e}")

    # NYC Phase 3a — direct iCal feeds
    for org_id, feed_cfg in nyc_sources.ICAL_FEEDS.items():
        center = nyc_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (NYC)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ NYC feed failed: {e}")

    # NYC Phase 3b — Shambhala NYC scraper + Tibet House Eventbrite
    try:
        shambhala_events = fetch_shambhala_nyc()
        log.info(f"  Shambhala NYC → {len(shambhala_events)} events")
        all_events.extend(shambhala_events)
    except Exception as e:
        log.error(f"  ✗ Shambhala NYC failed: {e}")

    for org_id, feed_cfg in nyc_sources.EVENTBRITE_FEEDS.items():
        center = nyc_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Eventbrite NYC)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Eventbrite NYC feed failed: {e}")

    # NYC Phase 3c — Zen Studies Society iCal + ZCNYC static HTML
    try:
        zenstudies_events = fetch_zenstudies_nyc()
        log.info(f"  NY Zendo Shobo-Ji → {len(zenstudies_events)} events")
        all_events.extend(zenstudies_events)
    except Exception as e:
        log.error(f"  ✗ NY Zendo Shobo-Ji failed: {e}")

    for org_id, feed_cfg in nyc_sources.STATIC_HTML_FEEDS.items():
        center = nyc_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (NYC static HTML)...")
        try:
            events = fetch_static_html_calendar(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ NYC static HTML feed failed: {e}")

    # LA Phase 3 — InsightLA schema.org scraper
    log.info("--- LA Phase 3: InsightLA ---")
    try:
        insightla_events = fetch_insightla()
        log.info(f"  InsightLA → {len(insightla_events)} events")
        all_events.extend(insightla_events)
    except Exception as e:
        log.error(f"  ✗ InsightLA failed: {e}")

    # LA Phase 3 — Shambhala LA and other iCal feeds
    log.info("--- LA Phase 3: iCal feeds ---")
    for org_id, feed_cfg in la_sources.ICAL_FEEDS.items():
        center = la_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (LA iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ LA iCal feed {org_id} failed: {e}")

    # ZCLA and other LA static HTML targets
    for org_id, feed_cfg in la_sources.STATIC_HTML_FEEDS.items():
        center = la_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (LA static HTML)...")
        try:
            events = fetch_static_html_calendar(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ LA static HTML feed failed: {e}")

    # Boston Phase 3 — Shambhala Boston iCal
    log.info("--- Boston Phase 3: Shambhala Boston iCal ---")
    for org_id, feed_cfg in boston_sources.ICAL_FEEDS.items():
        center = boston_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Boston iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Boston iCal feed {org_id} failed: {e}")

    # DC Phase 3 — IMCW EventAgent scraper
    log.info("--- DC Phase 3: IMCW EventAgent ---")
    try:
        events = fetch_imcw()
        log.info(f"  IMCW → {len(events)} events")
        all_events.extend(events)
    except Exception as e:
        log.error(f"  ✗ IMCW fetch failed: {e}")

    # Chicago Phase 3 — Sit Around Chicago Tockify aggregator
    log.info("--- Chicago Phase 3: Tockify aggregator ---")
    try:
        events = fetch_tockify_chicago()
        log.info(f"  Sit Around Chicago → {len(events)} events")
        all_events.extend(events)
    except Exception as e:
        log.error(f"  ✗ Tockify Chicago fetch failed: {e}")

    # Chicago Phase 3 — Kadampa Chicago Eventbrite
    for org_id, feed_cfg in chicago_sources.EVENTBRITE_FEEDS.items():
        center = chicago_sources.CENTERS_EXTRA[org_id]
        log.info(f"  Fetching {center.name} (Eventbrite Chicago)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"    → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Kadampa Chicago Eventbrite failed: {e}")

    # Seattle Phase 3 — iCal feeds + Nalandabodhi custom scraper
    log.info("--- Seattle Phase 3: iCal feeds + Nalandabodhi ---")
    try:
        seattle_events = run_seattle_ical()
        log.info(f"  Seattle iCal feeds → {len(seattle_events)} events")
        all_events.extend(seattle_events)
    except Exception as e:
        log.error(f"  ✗ Seattle iCal feeds failed: {e}")

    try:
        events = fetch_nalandabodhi_seattle()
        log.info(f"  Nalandabodhi Seattle → {len(events)} events")
        all_events.extend(events)
    except Exception as e:
        log.error(f"  ✗ Nalandabodhi Seattle failed: {e}")

    # Denver/Boulder Phase 3 — iCal feeds (ZCD, Boulder Zen, Orgyen Khandroling)
    log.info("--- Denver/Boulder Phase 3: iCal feeds ---")
    for org_id, feed_cfg in denver_sources.ICAL_FEEDS.items():
        center = denver_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Denver/Boulder iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Denver/Boulder iCal {org_id} failed: {e}")

    # Portland Phase 3 — iCal feeds (Dharma Rain Zen + KCC)
    log.info("--- Portland Phase 3: iCal feeds ---")
    for org_id, feed_cfg in portland_sources.ICAL_FEEDS.items():
        center = portland_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Portland iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Portland iCal {org_id} failed: {e}")

    # Austin Phase 3 — iCal feeds (Kadampa Austin)
    log.info("--- Austin Phase 3: iCal feeds ---")
    for org_id, feed_cfg in austin_sources.ICAL_FEEDS.items():
        center = austin_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Austin iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Austin iCal {org_id} failed: {e}")

    # Minneapolis Phase 3 — Common Ground via Sanity API
    log.info("--- Minneapolis Phase 3: Common Ground Sanity API ---")
    try:
        events = fetch_common_ground()
        log.info(f"  Common Ground → {len(events)} events")
        all_events.extend(events)
    except Exception as e:
        log.error(f"  ✗ Common Ground Sanity API failed: {e}")

    # Houston Phase 3 — iCal feeds (Chung Tai Zen Center + Dawn Mountain)
    log.info("--- Houston Phase 3: iCal feeds ---")
    for org_id, feed_cfg in houston_sources.ICAL_FEEDS.items():
        center = houston_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Houston iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Houston iCal {org_id} failed: {e}")

    # Houston Phase 3 — Squarespace JSON (Houston Zen Center dharma talks/classes)
    log.info("--- Houston Phase 3: Squarespace JSON ---")
    for org_id, feed_cfg in houston_sources.SQUARESPACE_FEEDS.items():
        center = houston_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Squarespace)...")
        try:
            events = fetch_squarespace_calendar(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", False),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Houston Squarespace {org_id} failed: {e}")

    # New Mexico Phase 3 — ABQ Shambhala + Upaya Zen Center Santa Fe
    log.info("--- New Mexico Phase 3: iCal feeds ---")
    for org_id, feed_cfg in albuquerque_sources.ICAL_FEEDS.items():
        center = albuquerque_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (NM iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ NM iCal {org_id} failed: {e}")

    # Miami / South Florida Phase 3 — KMC Fort Lauderdale Google Calendar iCal feeds
    log.info("--- Miami Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in miami_sources.ICAL_FEEDS.items():
        center = miami_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Miami iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Miami iCal {feed_id} failed: {e}")

    # San Diego Phase 3 — KMC SD (Google Calendar) + SD Shambhala (Cologne iCal)
    log.info("--- San Diego Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in san_diego_sources.ICAL_FEEDS.items():
        center = san_diego_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (San Diego iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ San Diego iCal {feed_id} failed: {e}")

    # Atlanta Phase 3 — Atlanta Shambhala (Cologne iCal center=196)
    log.info("--- Atlanta Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in atlanta_sources.ICAL_FEEDS.items():
        center = atlanta_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Atlanta iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Atlanta iCal {feed_id} failed: {e}")

    # Atlanta Phase 3 — Red Clay Sangha (Wild Apricot RSS)
    log.info("--- Atlanta Phase 3: RSS feeds ---")
    for feed_id, feed_cfg in atlanta_sources.RSS_FEEDS.items():
        center = atlanta_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Wild Apricot RSS: {feed_id})...")
        try:
            events = fetch_wild_apricot_rss(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                title_keywords=feed_cfg["title_keywords"],
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                duration_min=feed_cfg.get("duration_min", 90),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Atlanta RSS {feed_id} failed: {e}")

    # Atlanta Phase 3 — Drepung Loseling (static HTML monthly calendar)
    log.info("--- Atlanta Phase 3: static HTML feeds ---")
    for feed_id, feed_cfg in atlanta_sources.STATIC_HTML_FEEDS.items():
        center = atlanta_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (static HTML: {feed_id})...")
        try:
            events = fetch_static_html_calendar(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Atlanta static HTML {feed_id} failed: {e}")

    # Sacramento Phase 3 — SBMG + VSZS (WordPress iCal) + Lion's Roar (Google Calendar)
    log.info("--- Sacramento Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in sacramento_sources.ICAL_FEEDS.items():
        center = sacramento_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Sacramento iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Sacramento iCal {feed_id} failed: {e}")

    # St. Louis Phase 3 — Confluence Zen Center iCal
    log.info("--- St. Louis Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in st_louis_sources.ICAL_FEEDS.items():
        center = st_louis_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (St. Louis iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ St. Louis iCal {feed_id} failed: {e}")

    # Ann Arbor Phase 3 — Jewel Heart (Google Calendar iCal)
    log.info("--- Ann Arbor Phase 3: iCal feeds ---")
    for feed_id, feed_cfg in ann_arbor_sources.ICAL_FEEDS.items():
        center = ann_arbor_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Ann Arbor iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Ann Arbor iCal {feed_id} failed: {e}")

    # Cincinnati Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Cincinnati Phase 3: no iCal feeds (recurring sits only) ---")

    # Kansas City Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Kansas City Phase 3: no iCal feeds (recurring sits only) ---")

    # Richmond VA Phase 3 — IMCR iCal (special events/retreats)
    log.info("--- Richmond VA Phase 3: IMCR iCal feed ---")
    for feed_id, feed_cfg in richmond_sources.ICAL_FEEDS.items():
        center = richmond_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Richmond iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Richmond iCal {feed_id} failed: {e}")

    # Columbus OH Phase 3 — KTC iCal feed
    log.info("--- Columbus OH Phase 3: Columbus KTC iCal feed ---")
    for feed_id, feed_cfg in columbus_sources.ICAL_FEEDS.items():
        center = columbus_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Columbus iCal: {feed_id})...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Columbus iCal {feed_id} failed: {e}")

    # Salt Lake City Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Salt Lake City Phase 3: no iCal feeds (recurring sits only) ---")

    # New Orleans Phase 3 — Mid City Zen Google Calendar iCal
    log.info("--- New Orleans Phase 3: Mid City Zen iCal ---")
    for org_id, feed_cfg in new_orleans_sources.ICAL_FEEDS.items():
        center = new_orleans_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (New Orleans iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ New Orleans iCal {org_id} failed: {e}")

    # Tampa Bay Phase 3 — FCM Tampa Wild Apricot RSS
    log.info("--- Tampa Bay Phase 3: FCM Tampa Wild Apricot RSS ---")
    for feed_id, feed_cfg in tampa_sources.RSS_FEEDS.items():
        center = tampa_sources.CENTERS[feed_cfg["center_id"]]
        log.info(f"Fetching {center.name} (Wild Apricot RSS: {feed_id})...")
        try:
            events = fetch_wild_apricot_rss(
                url=feed_cfg["url"],
                org_id=center.id,
                org_name=center.name,
                tradition=center.tradition,
                title_keywords=feed_cfg["title_keywords"],
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                duration_min=feed_cfg.get("duration_min", 90),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Tampa RSS {feed_id} failed: {e}")

    # Charlotte Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Charlotte Phase 3: no iCal feeds (recurring sits only) ---")

    # Tucson Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Tucson Phase 3: no iCal feeds (recurring sits only) ---")

    # Providence RI Phase 3 — Providence Zen Center Tockify ICS + recurring-only centers
    log.info("--- Providence RI Phase 3: iCal feeds ---")
    for org_id, feed_cfg in providence_sources.ICAL_FEEDS.items():
        center = providence_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Providence iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Providence iCal {org_id} failed: {e}")

    # Indianapolis Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Indianapolis Phase 3: no iCal feeds (recurring sits only) ---")

    # Oklahoma City Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Oklahoma City Phase 3: no iCal feeds (recurring sits only) ---")

    # Connecticut Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Connecticut Phase 3: no iCal feeds (recurring sits only) ---")

    # Omaha/Lincoln NE Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Omaha/Lincoln NE Phase 3: no iCal feeds (recurring sits only) ---")

    # Madison WI Phase 3 — Shambhala Madison iCal feed + recurring-only centers
    log.info("--- Madison WI Phase 3: Shambhala Madison iCal feed ---")
    for org_id, feed_cfg in madison_sources.ICAL_FEEDS.items():
        center = madison_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Madison iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Madison iCal {org_id} failed: {e}")

    # Spokane WA Phase 3 — Zen Center of Spokane iCal feed + recurring-only centers
    log.info("--- Spokane WA Phase 3: Zen Center iCal feed ---")
    for org_id, feed_cfg in spokane_sources.ICAL_FEEDS.items():
        center = spokane_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Spokane iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Spokane iCal {org_id} failed: {e}")

    # Boise ID Phase 3 — all sits seeded as recurring; no iCal feeds
    log.info("--- Boise ID Phase 3: no iCal feeds (recurring sits only) ---")

    # Burlington VT Phase 3 — Shambhala iCal + Vermont Zen Center Tockify + recurring-only centers
    log.info("--- Burlington VT Phase 3: Shambhala iCal + Vermont Zen Center Tockify ---")
    for org_id, feed_cfg in burlington_sources.ICAL_FEEDS.items():
        center = burlington_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Burlington iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Burlington iCal {org_id} failed: {e}")

    # Burlington Buddhist Sangha + Burlington Dharma Collective — seeded via sangha-seed-recurring.js
    log.info("--- Burlington VT: Burlington Buddhist Sangha + Dharma Collective (recurring sits only) ---")

    # Santa Cruz CA Phase 3 — Ocean Gate Zen Tockify ICS + recurring-only centers
    log.info("--- Santa Cruz CA Phase 3: Ocean Gate Zen Tockify ICS ---")
    for org_id, feed_cfg in santa_cruz_sources.ICAL_FEEDS.items():
        center = santa_cruz_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Santa Cruz iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Santa Cruz iCal {org_id} failed: {e}")

    # SCZC, Insight Santa Cruz, Land of Medicine Buddha — seeded via sangha-seed-recurring.js
    log.info("--- Santa Cruz CA: SCZC + Insight SC + Land of Medicine Buddha (recurring sits only) ---")

    # Wichita KS Phase 3 — all centers seeded via sangha-seed-recurring.js (no live feeds)
    log.info("--- Wichita KS Phase 3: Southwind Sangha + Wichita KTC + DMCK (recurring sits only) ---")

    # Missoula MT Phase 3 — all centers seeded via sangha-seed-recurring.js (no live feeds)
    log.info("--- Missoula MT Phase 3: Open Way Sangha + Osel Shen Phen Ling + Rocky Mtn BC (recurring sits only) ---")

    # Lehigh Valley PA Phase 3 — all centers seeded via sangha-seed-recurring.js (no live feeds)
    log.info("--- Lehigh Valley PA Phase 3: Dharma Moon Sangha + Blue Mountain Zendo + LV Buddhist Group (recurring sits only) ---")

    # Fort Collins CO Phase 3 — Heruka Kadampa iCal feed + recurring-only centers
    log.info("--- Fort Collins CO Phase 3: Heruka Kadampa iCal feed ---")
    for org_id, feed_cfg in fort_collins_sources.ICAL_FEEDS.items():
        center = fort_collins_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Fort Collins iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Fort Collins iCal {org_id} failed: {e}")

    # Bozeman MT Phase 3 — Bozeman Dharma Center WordPress iCal feed
    log.info("--- Bozeman MT Phase 3: Bozeman Dharma Center iCal feed ---")
    for org_id, feed_cfg in bozeman_sources.ICAL_FEEDS.items():
        center = bozeman_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Bozeman iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Bozeman iCal {org_id} failed: {e}")

    # Memphis TN + Batesville MS Phase 3 — Magnolia Grove Monastery Eventbrite
    log.info("--- Memphis TN / Batesville MS Phase 3: Magnolia Grove Monastery Eventbrite ---")
    for org_id, feed_cfg in memphis_sources.EVENTBRITE_FEEDS.items():
        center = memphis_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Memphis Eventbrite)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Memphis Eventbrite {org_id} failed: {e}")

    # Tallahassee FL Phase 3 — Tallahassee Chan Center iCal feed
    log.info("--- Tallahassee FL Phase 3: Tallahassee Chan Center iCal feed ---")
    for org_id, feed_cfg in tallahassee_sources.ICAL_FEEDS.items():
        center = tallahassee_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Tallahassee iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Tallahassee iCal {org_id} failed: {e}")

    # Milwaukee WI Phase 3 — Shambhala Milwaukee iCal feed
    log.info("--- Milwaukee WI Phase 3: Shambhala Milwaukee iCal feed ---")
    for org_id, feed_cfg in milwaukee_sources.ICAL_FEEDS.items():
        center = milwaukee_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Milwaukee iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Milwaukee iCal {org_id} failed: {e}")

    # Albany NY Capital Region Phase 3 — Kingfisher Sangha iCal feed
    log.info("--- Albany NY Phase 3: Kingfisher Sangha iCal feed ---")
    for org_id, feed_cfg in albany_sources.ICAL_FEEDS.items():
        center = albany_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Albany iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Albany iCal {org_id} failed: {e}")

    # Santa Barbara CA Phase 3 — KMC Santa Barbara iCal feed
    log.info("--- Santa Barbara CA Phase 3: KMC Santa Barbara iCal feed ---")
    for org_id, feed_cfg in santa_barbara_sources.ICAL_FEEDS.items():
        center = santa_barbara_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Santa Barbara iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Santa Barbara iCal {org_id} failed: {e}")

    # Greenville SC Phase 3 — Greenville Zen Center iCal feed
    log.info("--- Greenville SC Phase 3: Greenville Zen Center iCal feed ---")
    for org_id, feed_cfg in greenville_sources.ICAL_FEEDS.items():
        center = greenville_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Greenville iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Greenville iCal {org_id} failed: {e}")

    # Baton Rouge LA Phase 3 — Tam Bao Meditation Center Eventbrite
    log.info("--- Baton Rouge LA Phase 3: Tam Bao Meditation Center Eventbrite ---")
    for org_id, feed_cfg in baton_rouge_sources.EVENTBRITE_FEEDS.items():
        center = baton_rouge_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Baton Rouge Eventbrite)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Baton Rouge Eventbrite {org_id} failed: {e}")

    # Springfield MO Phase 3 — Ozarks Dharma Community iCal
    log.info("--- Springfield MO Phase 3: Ozarks Dharma Community iCal ---")
    for org_id, feed_cfg in springfield_mo_sources.ICAL_FEEDS.items():
        center = springfield_mo_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Springfield MO iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Springfield MO iCal {org_id} failed: {e}")

    # Syracuse NY Phase 3 — Thekchen Choling Eventbrite
    log.info("--- Syracuse NY Phase 3: Thekchen Choling Eventbrite ---")
    for org_id, feed_cfg in syracuse_sources.EVENTBRITE_FEEDS.items():
        center = syracuse_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Syracuse Eventbrite)...")
        try:
            events = fetch_eventbrite_organizer(
                organizer_id=feed_cfg["organizer_id"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Syracuse Eventbrite {org_id} failed: {e}")

    # Dayton OH Phase 3 — Gar Drolma iCal
    log.info("--- Dayton OH Phase 3: Gar Drolma iCal ---")
    for org_id, feed_cfg in dayton_sources.ICAL_FEEDS.items():
        center = dayton_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Dayton iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} sits found")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Dayton iCal {org_id} failed: {e}")

    # Western MA Phase 3 — Insight Meditation Western MA iCal
    log.info("--- Western MA Phase 3: Insight Meditation Western MA iCal ---")
    for org_id, feed_cfg in western_mass_sources.ICAL_FEEDS.items():
        center = western_mass_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Western MA iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Western MA iCal feed {org_id} failed: {e}")

    # Wyoming Phase 3 — Heruka KMC Laramie + UU Casper iCal feeds
    log.info("--- Wyoming Phase 3: Heruka KMC Laramie + UU Casper iCal feeds ---")
    for org_id, feed_cfg in wyoming_sources.ICAL_FEEDS.items():
        center = wyoming_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Wyoming iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Wyoming iCal feed {org_id} failed: {e}")

    # West Virginia Phase 3 — Bhavana Society iCal feed
    log.info("--- West Virginia Phase 3: Bhavana Society iCal feed ---")
    for org_id, feed_cfg in west_virginia_sources.ICAL_FEEDS.items():
        center = west_virginia_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (WV iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ WV iCal feed {org_id} failed: {e}")

    # Princeton / Central NJ Phase 3 — PBMG Google Calendar iCal feed
    log.info("--- Princeton / Central NJ Phase 3: PBMG Google Calendar iCal feed ---")
    for org_id, feed_cfg in princeton_sources.ICAL_FEEDS.items():
        center = princeton_sources.CENTERS[org_id]
        log.info(f"Fetching {center.name} (Princeton iCal)...")
        try:
            events = fetch_feed(
                url=feed_cfg["url"],
                org_id=org_id,
                org_name=center.name,
                tradition=center.tradition,
                filter_to_sits=feed_cfg.get("filter_to_sits", True),
                address=center.address,
                city=center.city,
                state=center.state,
                neighborhood=center.neighborhood,
                lat=center.lat,
                lng=center.lng,
            )
            log.info(f"  → {len(events)} events")
            all_events.extend(events)
        except Exception as e:
            log.error(f"  ✗ Princeton iCal feed {org_id} failed: {e}")

    # Convert dataclasses to dicts
    dicts = []
    for e in all_events:
        d = {
            "id": e.id, "org_id": e.org_id, "org_name": e.org_name,
            "title": e.title, "start_time": e.start_time, "end_time": e.end_time,
            "address": e.address, "city": e.city, "state": e.state,
            "neighborhood": e.neighborhood, "lat": e.lat, "lng": e.lng,
            "tradition": e.tradition.value if hasattr(e.tradition, "value") else e.tradition,
            "location_type": e.location_type.value if hasattr(e.location_type, "value") else e.location_type,
            "is_sit": e.is_sit, "accessibility_notes": e.accessibility_notes,
            "identity_focus": e.identity_focus,
            "source": e.source.value if hasattr(e.source, "value") else e.source,
            "source_url": e.source_url, "event_url": e.event_url,
            "last_verified": e.last_verified, "recurrence": e.recurrence, "notes": e.notes,
        }
        if client:
            d = enrich_event(d, client)
        dicts.append(d)

    if args.collect_only:
        import json as _json
        print(_json.dumps(dicts))
        log.info(f"--collect-only: printed {len(dicts)} events as JSON (no enrichment, no posting)")
        return

    log.info(f"Posting {len(dicts)} events to {APP_URL}...")
    n = post_events(dicts)
    print(f"\n✓ {n} events upserted via API")


if __name__ == "__main__":
    main()
