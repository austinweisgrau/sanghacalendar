#!/usr/bin/env bun
/**
 * Seeds the sangha calendar DB with recurring weekly sits from meditations.html.
 * Generates dated instances for the next 90 days and POSTs to the app.
 */

import crypto from "crypto";

const APP_URL      = process.env.APP_URL || "https://sangha-calendar.fly.dev";
const INGEST_TOKEN = (await Bun.file("/workspace/group/memory/sangha-ingest-token.txt").text()).trim();

// ── Recurring sits (sourced from meditations.html) ────────────────────────────

// sfzc.org NYE event page, posted 12/30–31/2026: "Green Gulch Farm is experiencing a power
// outage that is expected to continue for a few days." Remove once lifted.
const GGF_OUTAGE_2026 = {
  from: "2026-12-31", to: "2027-01-03",
  text: "Power outage at Green Gulch (expected to last a few days, per SFZC 12/31). Bring rain gear and a flashlight for uneven terrain; call 415.383.3134 to confirm before going.",
};

const SITS = [
  // Berkeley Shambhala
  {
    org_id: "shambhala_berkeley", org_name: "Berkeley Shambhala Center",
    title: "Drop-in Sitting Meditation",
    days: ["Tuesday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "2288 Fulton St", city: "Berkeley", state: "CA", neighborhood: "South Campus Berkeley",
    lat: 37.8696, lng: -122.2677, tradition: "tibetan", location_type: "in-person",
    source_url: "https://berkeley.shambhala.org", event_url: "https://berkeley.shambhala.org/",
  },
  {
    org_id: "shambhala_berkeley", org_name: "Berkeley Shambhala Center",
    title: "Drop-in Sitting Meditation",
    days: ["Tuesday"], time: { h: 12, m: 15 }, duration_min: 90,
    address: "2288 Fulton St", city: "Berkeley", state: "CA", neighborhood: "South Campus Berkeley",
    lat: 37.8696, lng: -122.2677, tradition: "tibetan", location_type: "in-person",
    source_url: "https://berkeley.shambhala.org", event_url: "https://berkeley.shambhala.org/",
  },
  // Metta Dharma
  {
    org_id: "metta_dharma", org_name: "Metta Dharma Foundation",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "2837 Claremont Blvd", city: "Berkeley", state: "CA", neighborhood: "Claremont",
    lat: 37.8579, lng: -122.2432, tradition: "theravada", location_type: "hybrid",
    notes: "Teacher: Richard Shankman. Sit followed by brief dharma. Also on Zoom: zoom.us/j/93748448333.",
    source_url: "https://www.mettadharma.org", event_url: "https://www.mettadharma.org/",
  },
  // Bay Zen
  {
    org_id: "bay_zen", org_name: "Bay Zen Center",
    title: "Zazen",
    // From bayzen.org/calendar: winter break (reopens Jan 6 2027), 2027 closures
    closed: [["2026-12-14", "2027-01-05"], ["2027-05-28", "2027-05-31"], ["2027-07-03", "2027-07-05"],
             ["2027-08-08", "2027-09-08"], ["2027-11-22", "2027-11-25"], ["2027-12-18", "2028-01-04"]],
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3824 Grand Ave", city: "Oakland", state: "CA", neighborhood: "Grand Lake",
    lat: 37.8145, lng: -122.2286, tradition: "zen", location_type: "in-person",
    source_url: "https://bayzen.org", event_url: "https://www.bayzen.org/calendar",
  },
  // Berkeley Buddhist Monastery (Chan)
  {
    org_id: "berkeley_buddhist_monastery", org_name: "Berkeley Buddhist Monastery",
    title: "Open Morning Meditation",
    days: ["Thursday", "Friday"], time: { h: 6, m: 15 }, duration_min: 60,
    address: "2304 McKinley Ave", city: "Berkeley", state: "CA", neighborhood: "North Berkeley",
    lat: 37.8758, lng: -122.2637, tradition: "zen", location_type: "in-person",
    source_url: "https://www.berkeleymonastery.org", event_url: "https://www.berkeleymonastery.org/",
  },
  {
    org_id: "berkeley_buddhist_monastery", org_name: "Berkeley Buddhist Monastery",
    title: "Evening Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 17, m: 15 }, duration_min: 60,
    address: "2304 McKinley Ave", city: "Berkeley", state: "CA", neighborhood: "North Berkeley",
    lat: 37.8758, lng: -122.2637, tradition: "zen", location_type: "in-person",
    source_url: "https://www.berkeleymonastery.org", event_url: "https://www.berkeleymonastery.org/",
  },
  // Insight Berkeley (Thursday)
  {
    org_id: "insight_berkeley", org_name: "Insight Meditation Community of Berkeley",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "2304 McKinley Ave", city: "Berkeley", state: "CA", neighborhood: "North Berkeley",
    lat: 37.8758, lng: -122.2637, tradition: "theravada", location_type: "in-person",
    notes: "James Baraz + Eve Decker. Sit-centered with brief dharma sharing.",
    source_url: "https://www.insightberkeley.org", event_url: "https://www.insightberkeley.org/events",
  },
  // Oakland Zen (Kojin-an)
  {
    org_id: "oakland_zen", org_name: "Oakland Zen Center / Kojin-an",
    title: "Morning Zazen",
    days: ["Friday"], time: { h: 6, m: 0 }, duration_min: 60,
    address: "6140 Chabot Rd", city: "Oakland", state: "CA", neighborhood: "Rockridge",
    lat: 37.8397, lng: -122.2278, tradition: "zen", location_type: "in-person",
    notes: "Small family zendo. Email or call before first visit.",
    source_url: "https://oaklandzencenter.org", event_url: "http://oaklandzencenter.org/schedule",
  },
  {
    org_id: "oakland_zen", org_name: "Oakland Zen Center / Kojin-an",
    title: "Zazenkai",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "6140 Chabot Rd", city: "Oakland", state: "CA", neighborhood: "Rockridge",
    lat: 37.8397, lng: -122.2278, tradition: "zen", location_type: "in-person",
    notes: "Intro instruction 8am. Full zazen 9am, chanting, cleaning, tea.",
    source_url: "https://oaklandzencenter.org", event_url: "http://oaklandzencenter.org/kojinan-events/",
  },
  // Berkeley Buddhist Priory
  {
    org_id: "berkeley_priory", org_name: "Berkeley Buddhist Priory",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 60,
    address: "1358 Marin Ave", city: "Albany", state: "CA", neighborhood: "Albany",
    lat: 37.8934, lng: -122.2987, tradition: "zen", location_type: "in-person",
    notes: "Order of Buddhist Contemplatives lineage (British Soto Zen).",
    source_url: "https://berkeleybuddhistpriory.org", event_url: "https://berkeleybuddhistpriory.org/",
  },
  // Empty Gate Zen
  {
    org_id: "empty_gate_zen", org_name: "Empty Gate Zen Center",
    title: "Saturday Sitting",
    days: ["Saturday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "2200 Parker St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8634, lng: -122.2597, tradition: "zen", location_type: "in-person",
    notes: "Korean Zen (Kwan Um). Confirm schedule on website.",
    source_url: "https://emptygatezen.com", event_url: "https://www.emptygatezen.com/schedule",
  },
  {
    org_id: "empty_gate_zen", org_name: "Empty Gate Zen Center",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2200 Parker St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8634, lng: -122.2597, tradition: "zen", location_type: "in-person",
    source_url: "https://emptygatezen.com", event_url: "https://www.emptygatezen.com/schedule",
  },

  // ── SF / Marin ───────────────────────────────────────────────────────────────

  // SF Zen Center — City Center (daily zazen)
  {
    org_id: "sfzc_city_center", org_name: "SF Zen Center — City Center",
    title: "Evening Zazen",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], time: { h: 17, m: 40 }, duration_min: 40,
    address: "300 Page St", city: "San Francisco", state: "CA", neighborhood: "Hayes Valley",
    lat: 37.7730, lng: -122.4248, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Public welcome. Please arrive on time.",
    closed: [["2026-12-25", "2026-12-25"], ["2026-12-30", "2026-12-30"], ["2027-01-01", "2027-01-01"], ["2027-01-18", "2027-01-18"], ["2027-02-15", "2027-02-15"]], // "City Center zendo is closed on federal holidays"; 12/30 "Temple Closed" per sfzc.org/calendar
    source_url: "https://sfzc.org", event_url: "https://sfzc.org/calendar",
  },
  {
    org_id: "sfzc_city_center", org_name: "SF Zen Center — City Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 6, m: 30 }, duration_min: 90,
    address: "300 Page St", city: "San Francisco", state: "CA", neighborhood: "Hayes Valley",
    lat: 37.7730, lng: -122.4248, tradition: "zen", location_type: "in-person",
    notes: "Zazen followed by dharma talk at 10am. All welcome.",
    closed: [["2026-12-25", "2026-12-25"], ["2027-01-01", "2027-01-01"], ["2027-01-18", "2027-01-18"], ["2027-02-15", "2027-02-15"]], // "City Center zendo is closed on federal holidays"
    source_url: "https://sfzc.org", event_url: "https://sfzc.org/calendar",
  },
  {
    org_id: "sfzc_city_center", org_name: "SF Zen Center — City Center",
    title: "Thursday Online Drop-in Practice",
    days: ["Thursday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "300 Page St", city: "San Francisco", state: "CA", neighborhood: "Hayes Valley",
    lat: 37.7730, lng: -122.4248, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom. Check sfzc.org for link.",
    closed: [["2026-12-31", "2026-12-31"]], // "Thursday Drop-in Practice Session, not meeting 12/31"
    source_url: "https://sfzc.org", event_url: "https://sfzc.org/calendar",
  },

  // Hartford Street Zen Center / Issan-ji (Castro — LGBTQ+ community)
  {
    org_id: "hartford_zen", org_name: "Hartford Street Zen Center",
    title: "Morning Zazen",
    days: ["Tuesday","Thursday","Saturday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "57 Hartford St", city: "San Francisco", state: "CA", neighborhood: "Castro",
    lat: 37.7609, lng: -122.4353, tradition: "zen", location_type: "in-person",
    identity_focus: "LGBTQ+",
    notes: "Soto Zen temple for LGBTQ+ community and allies. Morning service follows zazen.",
    closed: [["2026-12-24", "2026-12-27"], ["2027-01-01", "2027-01-02"]], // hszc.org/updates "Holiday Closures" 11/26/2026
    source_url: "https://hszc.org", event_url: "https://hszc.org/schedule",
  },
  {
    org_id: "hartford_zen", org_name: "Hartford Street Zen Center",
    title: "Evening Zazen",
    days: ["Wednesday","Friday"], time: { h: 18, m: 0 }, duration_min: 40,
    address: "57 Hartford St", city: "San Francisco", state: "CA", neighborhood: "Castro",
    lat: 37.7609, lng: -122.4353, tradition: "zen", location_type: "in-person",
    identity_focus: "LGBTQ+",
    notes: "Soto Zen. Evening service follows zazen.",
    closed: [["2026-12-24", "2026-12-27"], ["2027-01-01", "2027-01-02"]], // hszc.org/updates "Holiday Closures" 11/26/2026
    source_url: "https://hszc.org", event_url: "https://hszc.org/schedule",
  },
  {
    org_id: "hartford_zen", org_name: "Hartford Street Zen Center",
    title: "Saturday Sangha",
    days: ["Saturday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "57 Hartford St", city: "San Francisco", state: "CA", neighborhood: "Castro",
    lat: 37.7609, lng: -122.4353, tradition: "zen", location_type: "hybrid",
    identity_focus: "LGBTQ+",
    notes: "Zazen 6:30am, then 9:30am zazen + 10:30am dharma talk. Zoom starts 9am.",
    closed: [["2026-12-24", "2026-12-27"], ["2027-01-01", "2027-01-02"]], // hszc.org/updates "Holiday Closures" 11/26/2026
    source_url: "https://hszc.org", event_url: "https://hszc.org/schedule",
  },

  // Mission Dharma (Tuesday evening)
  {
    org_id: "mission_dharma", org_name: "Mission Dharma",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "Mission District", city: "San Francisco", state: "CA", neighborhood: "Mission District",
    lat: 37.7599, lng: -122.4148, tradition: "theravada", location_type: "online",
    notes: "Howard Cohn + rotating teachers. 40-min sit + Q&A + dharma talk. Zoom + YouTube livestream.",
    source_url: "https://missiondharma.org", event_url: "https://missiondharma.org/tuesday-night-schedule.html",
  },

  // Marin Sangha (Sunday evening)
  {
    org_id: "marin_sangha", org_name: "Marin Sangha",
    title: "Sunday Evening Meditation",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "10 Bayview Dr", city: "San Rafael", state: "CA", neighborhood: "San Rafael",
    lat: 37.9735, lng: -122.5311, tradition: "theravada", location_type: "hybrid",
    notes: "Donald Rothberg + rotating Spirit Rock teachers. Zoom + occasional in-person at St. Luke Church.",
    source_url: "https://marinsangha.org", event_url: "https://www.marinsangha.org",
  },

  // Berkeley Zen Center — daily zazen (not in their iCal feed, which only tracks special events)
  {
    org_id: "berkeley_zen_center", org_name: "Berkeley Zen Center",
    title: "Morning Zazen",
    closed: [["2026-12-13", "2027-01-01"]], // winter interim Dec 14–31 + Jan 1 zendo holiday
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    time: { h: 6, m: 0 }, duration_min: 90,
    address: "1931 Russell St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8582, lng: -122.2705, tradition: "zen", location_type: "hybrid",
    notes: "Daily morning zazen + service. In-person and online. Founded 1967 by Sojun Mel Weitsman and Shunryu Suzuki Roshi.",
    source_url: "https://berkeleyzencenter.org", event_url: "https://berkeleyzencenter.org/weekly-schedule/",
  },
  {
    org_id: "berkeley_zen_center", org_name: "Berkeley Zen Center",
    title: "Evening Zazen",
    closed: [["2026-12-25", "2027-01-01"]], // winter interim Dec 14–31 + Jan 1 zendo holiday
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    time: { h: 17, m: 40 }, duration_min: 50,
    address: "1931 Russell St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8582, lng: -122.2705, tradition: "zen", location_type: "hybrid",
    notes: "Evening zazen + service. In-person and online.",
    source_url: "https://berkeleyzencenter.org", event_url: "https://berkeleyzencenter.org/weekly-schedule/",
  },
  {
    org_id: "berkeley_zen_center", org_name: "Berkeley Zen Center",
    title: "Evening Drop-In Zazen",
    closed: [["2026-12-13", "2027-01-01"]], // winter interim Dec 14–31 + Jan 1 zendo holiday
    days: ["Wednesday"], time: { h: 19, m: 10 }, duration_min: 110,
    address: "1931 Russell St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8582, lng: -122.2705, tradition: "zen", location_type: "in-person",
    notes: "In-person only. Zazen + dharma reading and discussion. Open to all.",
    source_url: "https://berkeleyzencenter.org", event_url: "https://berkeleyzencenter.org/weekly-schedule/",
  },
  {
    org_id: "berkeley_zen_center", org_name: "Berkeley Zen Center",
    title: "New Year's Eve Sitting and Gathering",
    days: ["Thursday"], dates: ["2026-12-31"], time: { h: 20, m: 0 }, duration_min: 240,
    address: "1931 Russell St", city: "Berkeley", state: "CA", neighborhood: "South Berkeley",
    lat: 37.8582, lng: -122.2705, tradition: "zen", location_type: "in-person",
    notes: "BZC's traditional New Year's Eve: an evening of zazen and kinhin, followed by a bonfire and refreshments on the patio. 8pm–midnight.",
    source_url: "https://berkeleyzencenter.org", event_url: "https://berkeleyzencenter.org/",
  },

  // Ewam Choden — weekly Sunday public meditation (Sakya Tibetan, Kensington)
  {
    org_id: "ewam_choden", org_name: "Ewam Choden Tibetan Buddhist Center",
    title: "Sunday Public Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "254 Cambridge Ave", city: "Kensington", state: "CA", neighborhood: "Kensington",
    lat: 37.9024, lng: -122.2694, tradition: "tibetan", location_type: "in-person",
    notes: "Open to all. Compassion meditation practice. Session begins promptly at 10am.",
    source_url: "https://www.ewamchoden.org", event_url: "https://www.ewamchoden.org/",
  },

  // IMC Berkeley — New Monday Evening Sitting Group at Berkeley Finnish Hall (starts May 25, 2026)
  {
    org_id: "imc_berkeley", org_name: "Insight Meditation Center",
    title: "Monday Evening Sitting Group",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1970 Chestnut St", city: "Berkeley", state: "CA", neighborhood: "West Berkeley",
    lat: 37.8778, lng: -122.2890, tradition: "theravada", location_type: "in-person",
    notes: "New Berkeley satellite group of IMC. Lightly guided sit + short Dharma talk + discussion. At Berkeley Finnish Hall. Meets at 7pm; intro talks through May 18, open sitting group from May 25.",
    source_url: "https://www.insightmeditationcenter.org", event_url: "https://www.insightmeditationcenter.org/2026/04/new-berkeley-imc-sitting-group-starting-monday-april-20th/",
  },

  // Mount Diablo Zen Group — weekly Wednesday 7pm, hybrid (in-person odd weeks, Zoom even weeks)
  {
    org_id: "mount_diablo_zen", org_name: "Mount Diablo Zen Group",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "404 Gregory Lane, Room 9", city: "Pleasant Hill", state: "CA", neighborhood: "Pleasant Hill",
    lat: 37.9499, lng: -122.0935, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen (SZBA). In-person 1st/3rd/5th Wednesdays; Zoom 2nd/4th Wednesdays. Drop-in welcome, meditation instruction available. Free.",
    source_url: "https://mtdiablozen.com", event_url: "https://mtdiablozen.com/",
  },

  // Green Gulch Farm Zen Center (SFZC Marin) — daily zazen + Sunday morning program
  // No iCal feed (SFZC uses Drupal 10 with no ical endpoint). Seeded from daily schedule page.
  // "No Zendo schedule on Monday afternoons and Tuesdays."
  {
    org_id: "green_gulch_farm", org_name: "Green Gulch Farm Zen Center",
    title: "Morning Zazen",
    days: ["Monday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 6, m: 0 }, duration_min: 60,
    address: "1601 Shoreline Hwy", city: "Muir Beach", state: "CA", neighborhood: "Muir Beach / West Marin",
    lat: 37.8694, lng: -122.5630, tradition: "zen", location_type: "in-person",
    notes: "Daily morning zazen open to public. Schedule varies — call office at 415.383.3134 to confirm. No Tuesday zazen.",
    advisories: [GGF_OUTAGE_2026],
    source_url: "https://sfzc.org/green-gulch-farm", event_url: "https://sfzc.org/locations/green-gulch-farm/zen-meditation-practice-green-gulch/daily-schedule-green-gulch",
  },
  {
    org_id: "green_gulch_farm", org_name: "Green Gulch Farm Zen Center",
    title: "Evening Zazen",
    days: ["Wednesday","Thursday","Friday","Saturday"],
    time: { h: 19, m: 50 }, duration_min: 60,
    address: "1601 Shoreline Hwy", city: "Muir Beach", state: "CA", neighborhood: "Muir Beach / West Marin",
    lat: 37.8694, lng: -122.5630, tradition: "zen", location_type: "in-person",
    notes: "Evening zazen open to public. Schedule varies — call office at 415.383.3134 to confirm.",
    advisories: [GGF_OUTAGE_2026],
    source_url: "https://sfzc.org/green-gulch-farm", event_url: "https://sfzc.org/locations/green-gulch-farm/zen-meditation-practice-green-gulch/daily-schedule-green-gulch",
  },
  {
    org_id: "green_gulch_farm", org_name: "Green Gulch Farm Zen Center",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 110,
    address: "1601 Shoreline Hwy", city: "Muir Beach", state: "CA", neighborhood: "Muir Beach / West Marin",
    lat: 37.8694, lng: -122.5630, tradition: "zen", location_type: "hybrid",
    notes: "Open to all, no registration required. 8:15am zazen instruction, 9:30am sitting meditation, 10am public Dharma talk (in-person + Online Zendo livestream), 11am discussion, 11:20am tea.",
    advisories: [GGF_OUTAGE_2026],
    source_url: "https://sfzc.org/green-gulch-farm", event_url: "https://sfzc.org/calendar",
  },
  {
    org_id: "green_gulch_farm", org_name: "Green Gulch Farm Zen Center",
    title: "New Year's Eve Celebration",
    days: ["Thursday"], dates: ["2026-12-31"], time: { h: 20, m: 0 }, duration_min: 300,
    address: "1601 Shoreline Hwy", city: "Muir Beach", state: "CA", neighborhood: "Muir Beach / West Marin",
    lat: 37.8694, lng: -122.5630, tradition: "zen", location_type: "in-person",
    notes: "Led by Abbot Jiryu Rutschman-Byler: a night of zazen, a bonfire, noodles and hot cider; at midnight, taking turns ringing the bonsho bell 108 times. 8pm–1am. Registration required, capped ($70 standard / $63 members / $85 benefactor; discounts via rezoffice@sfzc.org).",
    advisories: [GGF_OUTAGE_2026],
    source_url: "https://sfzc.org/green-gulch-farm", event_url: "https://www.sfzc.org/event/new-years-eve-celebration-at-green-gulch-farm-ggf-12-31/",
  },

  // San Francisco Shambhala Center (Glen Park)
  // iCal server (shambhala-koeln.de center=177) is dead — seeding from website schedule
  {
    org_id: "shambhala_sf", org_name: "San Francisco Shambhala Center",
    title: "Beginners Night",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    week_of_month: 2,
    address: "280 Claremont St", city: "San Francisco", state: "CA", neighborhood: "Glen Park",
    lat: 37.7315, lng: -122.4296, tradition: "tibetan", location_type: "in-person",
    notes: "2nd Wednesday each month. Open to all — no experience needed. Shambhala Buddhist tradition.",
    source_url: "https://sf.shambhala.org", event_url: "https://sf.shambhala.org",
  },
  {
    org_id: "shambhala_sf", org_name: "San Francisco Shambhala Center",
    title: "Beginners Night",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    week_of_month: 4,
    address: "280 Claremont St", city: "San Francisco", state: "CA", neighborhood: "Glen Park",
    lat: 37.7315, lng: -122.4296, tradition: "tibetan", location_type: "in-person",
    notes: "4th Wednesday each month. Open to all — no experience needed. Shambhala Buddhist tradition.",
    source_url: "https://sf.shambhala.org", event_url: "https://sf.shambhala.org",
  },
  {
    org_id: "shambhala_sf", org_name: "San Francisco Shambhala Center",
    title: "Saturday Morning Meditation",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 90,
    week_of_month: 3,
    address: "280 Claremont St", city: "San Francisco", state: "CA", neighborhood: "Glen Park",
    lat: 37.7315, lng: -122.4296, tradition: "tibetan", location_type: "in-person",
    notes: "3rd Saturday each month. Open to all — newcomers and experienced practitioners welcome.",
    source_url: "https://sf.shambhala.org", event_url: "https://sf.shambhala.org",
  },
  {
    org_id: "shambhala_sf", org_name: "San Francisco Shambhala Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 135,
    week_of_month: 1,
    address: "280 Claremont St", city: "San Francisco", state: "CA", neighborhood: "Glen Park",
    lat: 37.7315, lng: -122.4296, tradition: "tibetan", location_type: "online",
    notes: "1st Sunday each month. Online only via Zoom. 10am–12:15pm.",
    source_url: "https://sf.shambhala.org", event_url: "https://sf.shambhala.org",
  },
  {
    org_id: "shambhala_sf", org_name: "San Francisco Shambhala Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 135,
    week_of_month: 2,
    address: "280 Claremont St", city: "San Francisco", state: "CA", neighborhood: "Glen Park",
    lat: 37.7315, lng: -122.4296, tradition: "tibetan", location_type: "online",
    notes: "2nd Sunday each month. Online only via Zoom. 10am–12:15pm.",
    source_url: "https://sf.shambhala.org", event_url: "https://sf.shambhala.org",
  },

  // Karuna Buddhist Vihara — East Bay (Berkeley satellite, monthly Saturday sits)
  // Mostly 2nd Saturday but schedule varies — using specific 2026 dates from karunabv.org
  {
    org_id: "karuna_berkeley", org_name: "Karuna Buddhist Vihara — East Bay",
    title: "East Bay Dhamma Sit",
    days: ["Saturday"], time: { h: 15, m: 0 }, duration_min: 120,
    address: "1438 Neilson St", city: "Berkeley", state: "CA", neighborhood: "Westbrae",
    lat: 37.8821, lng: -122.2945, tradition: "theravada", location_type: "hybrid",
    dates: ["2026-05-09", "2026-06-20", "2026-07-11", "2026-08-08", "2026-09-12", "2026-10-10", "2026-11-14", "2026-12-12"],
    notes: "Monthly Saturday sit. Guided meditation + Dhammapada reading/discussion. Berkeley satellite of Karuna BV (Sunnyvale). Zoom available. Check karunabv.org for exact dates.",
    source_url: "https://www.karunabv.org/eastbay-dhamma.html", event_url: "https://www.karunabv.org/eastbay-dhamma.html",
  },

  // ── NYC Phase 3b — NY Zen Center for Contemplative Care (NYZCCC) ─────────────
  // No iCal feed (Webflow site). Stable schedule seeded here for quarterly refresh.
  {
    org_id: "nyzccc", org_name: "NY Zen Center for Contemplative Care",
    title: "Mid-Day Zazen",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    time: { h: 12, m: 30 }, duration_min: 30,
    address: "119 W 23rd St, 4th Floor", city: "Manhattan", state: "NY", neighborhood: "Chelsea",
    lat: 40.7435, lng: -73.9949, tradition: "zen", location_type: "online",
    notes: "Daily online zazen, Monday–Saturday 12:30pm ET via Zoom. Open to all. No registration required.",
    source_url: "https://zencare.org/online-zendo", event_url: "https://zencare.org/online-zendo",
  },
  {
    org_id: "nyzccc", org_name: "NY Zen Center for Contemplative Care",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "119 W 23rd St, 4th Floor", city: "Manhattan", state: "NY", neighborhood: "Chelsea",
    lat: 40.7435, lng: -73.9949, tradition: "zen", location_type: "hybrid",
    notes: "10am zazen (in-person + online), 11:30am dharma talk. Soto Zen service. All welcome.",
    source_url: "https://zencare.org/online-zendo", event_url: "https://zencare.org/online-zendo",
  },
  {
    org_id: "nyzccc", org_name: "NY Zen Center for Contemplative Care",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "119 W 23rd St, 4th Floor", city: "Manhattan", state: "NY", neighborhood: "Chelsea",
    lat: 40.7435, lng: -73.9949, tradition: "zen", location_type: "hybrid",
    notes: "In-person + online. Open sitting. Soto Zen.",
    source_url: "https://zencare.org/online-zendo", event_url: "https://zencare.org/online-zendo",
  },
  {
    org_id: "nyzccc", org_name: "NY Zen Center for Contemplative Care",
    title: "Wednesday Evening Sitting",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "119 W 23rd St, 4th Floor", city: "Manhattan", state: "NY", neighborhood: "Chelsea",
    lat: 40.7435, lng: -73.9949, tradition: "zen", location_type: "hybrid",
    notes: "In-person + online. Open sitting. Soto Zen.",
    source_url: "https://zencare.org/online-zendo", event_url: "https://zencare.org/online-zendo",
  },

  // Tibet House US — Lunchtime Meditation Mon-Fri 1pm ET (online)
  // No iCal feed (WordPress + Elementor). Seeded for quarterly refresh.
  {
    org_id: "tibet_house_us", org_name: "Tibet House US",
    title: "Lunchtime Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    time: { h: 13, m: 0 }, duration_min: 45,
    address: "22 W 15th St", city: "Manhattan", state: "NY", neighborhood: "Chelsea / Flatiron",
    lat: 40.7382, lng: -73.9972, tradition: "tibetan", location_type: "online",
    notes: "Free daily online meditation 1:00–1:45pm ET. Rotating teachers from Buddhist and contemplative traditions. Zoom. Register at thus.org/lunchtime-meditation.",
    source_url: "https://thus.org", event_url: "https://thus.org/lunchtime-meditation",
  },

  // ── NYC Phase 3c — New York Zendo Shobo-Ji (Zen Studies Society) ─────────────
  // iCal feed available (see abraxis_ingest.py) but daily sits seeded here as safety net.
  {
    org_id: "zenstudies_nyc", org_name: "New York Zendo Shobo-Ji",
    title: "Morning Zazen",
    days: ["Monday","Tuesday","Wednesday","Thursday"],
    time: { h: 6, m: 45 }, duration_min: 60,
    address: "223 E 67th St", city: "Manhattan", state: "NY", neighborhood: "Upper East Side",
    lat: 40.7657, lng: -73.9600, tradition: "zen", location_type: "in-person",
    notes: "Rinzai Zen. 6:45–7:45am. Open to the public. Arrive before 6:45am — late arrivals may not be admitted during zazen. No registration required.",
    source_url: "https://zenstudies.org/new-york-zendo/", event_url: "https://zenstudies.org/new-york-zendo/regular-schedule/",
  },
  {
    org_id: "zenstudies_nyc", org_name: "New York Zendo Shobo-Ji",
    title: "Evening Zazen",
    days: ["Monday","Tuesday","Wednesday"],
    time: { h: 19, m: 0 }, duration_min: 120,
    address: "223 E 67th St", city: "Manhattan", state: "NY", neighborhood: "Upper East Side",
    lat: 40.7657, lng: -73.9600, tradition: "zen", location_type: "in-person",
    notes: "Rinzai Zen. 7:00–9:00pm. Evening sitting, chanting, and instruction. Open to the public. Arrive before 7pm — late arrivals may not be admitted during zazen.",
    source_url: "https://zenstudies.org/new-york-zendo/", event_url: "https://zenstudies.org/new-york-zendo/regular-schedule/",
  },
  {
    org_id: "zenstudies_nyc", org_name: "New York Zendo Shobo-Ji",
    title: "Sunday Morning Service and Zazen",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 180,
    address: "223 E 67th St", city: "Manhattan", state: "NY", neighborhood: "Upper East Side",
    lat: 40.7657, lng: -73.9600, tradition: "zen", location_type: "hybrid",
    notes: "10am–1pm. Full Sunday service: zazen, chanting, dharma talk. In-person at the zendo and livestreamed online. All are welcome.",
    source_url: "https://zenstudies.org/new-york-zendo/", event_url: "https://zenstudies.org/new-york-zendo/regular-schedule/",
  },

  // ── NYC Phase 3c — Zen Center of New York City / Fire Lotus Temple (ZCNYC) ────
  // HTML-scraped via abraxis_ingest.py (zcnyc.org/calendar/) but Sunday program seeded here.
  {
    org_id: "zcnyc", org_name: "Zen Center of New York City (Fire Lotus Temple)",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 180,
    address: "500 State St", city: "Brooklyn", state: "NY", neighborhood: "Boerum Hill",
    lat: 40.6824, lng: -73.9887, tradition: "zen", location_type: "in-person",
    notes: "9:30am–12:30pm. Zazen, beginning instruction, dharma talk, liturgy. Soto Zen (Mountains and Rivers Order). All welcome, no prior experience needed.",
    source_url: "https://zcnyc.org", event_url: "https://zcnyc.org/practice/",
  },
  {
    org_id: "zcnyc", org_name: "Zen Center of New York City (Fire Lotus Temple)",
    title: "LGBTQIA+ Sitting Group",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 90,
    week_of_month: 1,
    address: "500 State St", city: "Brooklyn", state: "NY", neighborhood: "Boerum Hill",
    lat: 40.6824, lng: -73.9887, tradition: "zen", location_type: "online",
    identity_focus: "LGBTQ+",
    notes: "1st and 3rd Tuesdays 6pm ET, online via Zoom. Open to LGBTQIA+ practitioners. Soto Zen practice.",
    source_url: "https://zcnyc.org", event_url: "https://zcnyc.org/practice/",
  },
  {
    org_id: "zcnyc", org_name: "Zen Center of New York City (Fire Lotus Temple)",
    title: "LGBTQIA+ Sitting Group",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 90,
    week_of_month: 3,
    address: "500 State St", city: "Brooklyn", state: "NY", neighborhood: "Boerum Hill",
    lat: 40.6824, lng: -73.9887, tradition: "zen", location_type: "online",
    identity_focus: "LGBTQ+",
    notes: "1st and 3rd Tuesdays 6pm ET, online via Zoom. Open to LGBTQIA+ practitioners. Soto Zen practice.",
    source_url: "https://zcnyc.org", event_url: "https://zcnyc.org/practice/",
  },
  // ── Brooklyn Phase 3d — Rock Blossom Sangha + Dharma Punx NYC ───────────
  // Rock Blossom Sangha (Plum Village / Thich Nhat Hanh) — Park Slope
  {
    org_id: "rock_blossom_sangha", org_name: "Rock Blossom Sangha",
    title: "Sunday Evening Sit",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "1012 8th Ave", city: "Brooklyn", state: "NY", neighborhood: "Park Slope",
    lat: 40.6665, lng: -73.9803, tradition: "zen", location_type: "hybrid",
    notes: "In-person at Church of Gethsemane, Park Slope, plus hybrid Zoom. Plum Village tradition (Order of Interbeing). All welcome.",
    source_url: "https://rockblossom.org", event_url: "https://rockblossom.org",
  },
  {
    org_id: "rock_blossom_sangha", org_name: "Rock Blossom Sangha",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "Online (Zoom)", city: "Brooklyn", state: "NY", neighborhood: "Park Slope",
    lat: 40.6665, lng: -73.9803, tradition: "zen", location_type: "online",
    notes: "Weekly Thursday sit via Zoom. Plum Village tradition. Contact rockblossom.org for link.",
    source_url: "https://rockblossom.org", event_url: "https://rockblossom.org",
  },
  // Dharma Punx NYC — Williamsburg (monthly in-person; weekly Zoom)
  {
    org_id: "dharma_punx_nyc", org_name: "Dharma Punx NYC",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    week_of_month: 1,
    address: "105 Grand St", city: "Brooklyn", state: "NY", neighborhood: "Williamsburg",
    lat: 40.7145, lng: -73.9650, tradition: "theravada", location_type: "in-person",
    notes: "1st Tuesday of each month, in-person at Grand Street Healing Project, Williamsburg. Led by Josh Korda and Kathy Cherry. Free (by donation). Other Tuesdays online via Zoom.",
    source_url: "https://www.dharmapunxnyc.com", event_url: "https://www.dharmapunxnyc.com/calendar",
  },

  // ── Boston / Cambridge ────────────────────────────────────────────────────
  // Greater Boston Zen Center (GBZC) — Central Square, Cambridge
  {
    org_id: "gbzc", org_name: "Greater Boston Zen Center",
    title: "Tuesday Evening Program",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "552 Massachusetts Ave, Suite 208", city: "Cambridge", state: "MA", neighborhood: "Central Square",
    lat: 42.3638, lng: -71.1059, tradition: "zen", location_type: "hybrid",
    notes: "Hybrid in-person + Zoom. Zazen, dharma talk, and discussion. Drop-in welcome, dana-based.",
    source_url: "https://bostonzen.org", event_url: "https://bostonzen.org/schedule/",
  },
  {
    org_id: "gbzc", org_name: "Greater Boston Zen Center",
    title: "Saturday Morning Practice",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 50,
    address: "552 Massachusetts Ave, Suite 208", city: "Cambridge", state: "MA", neighborhood: "Central Square",
    lat: 42.3638, lng: -71.1059, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom. Zazen and optional dharma discussion.",
    source_url: "https://bostonzen.org", event_url: "https://bostonzen.org/schedule/",
  },
  // Cambridge Insight Meditation Center (CIMC) — Cambridgeport
  {
    org_id: "cimc", org_name: "Cambridge Insight Meditation Center",
    title: "Monday Sitting & Sangha",
    days: ["Monday"], time: { h: 18, m: 0 }, duration_min: 75,
    address: "331 Broadway", city: "Cambridge", state: "MA", neighborhood: "MIT/Cambridgeport",
    lat: 42.3652, lng: -71.1107, tradition: "theravada", location_type: "in-person",
    notes: "Weekly sit with dharma sharing. Drop-in, free (donations welcome). Part of CIMC's regular schedule.",
    source_url: "https://cambridgeinsight.org", event_url: "https://cambridgeinsight.org/practice-groups/",
  },
  {
    org_id: "cimc", org_name: "Cambridge Insight Meditation Center",
    title: "Evening Sit",
    days: ["Tuesday", "Thursday", "Friday"], time: { h: 18, m: 0 }, duration_min: 45,
    address: "331 Broadway", city: "Cambridge", state: "MA", neighborhood: "MIT/Cambridgeport",
    lat: 42.3652, lng: -71.1107, tradition: "theravada", location_type: "in-person",
    notes: "Drop-in 45-minute sit. No instruction — for practitioners with some meditation experience.",
    source_url: "https://cambridgeinsight.org", event_url: "https://cambridgeinsight.org/practice-groups/",
  },
  // Cambridge Zen Center — Cambridgeport
  {
    org_id: "cambridge_zen", org_name: "Cambridge Zen Center",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 30 }, duration_min: 70,
    address: "199 Auburn St", city: "Cambridge", state: "MA", neighborhood: "Cambridgeport",
    lat: 42.3620, lng: -71.1176, tradition: "zen", location_type: "hybrid",
    notes: "Hybrid in-person + Zoom. Kwan Um School of Zen. Drop-in welcome.",
    source_url: "https://cambridgezen.org", event_url: "https://cambridgezen.org/schedule/",
  },
  {
    org_id: "cambridge_zen", org_name: "Cambridge Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "199 Auburn St", city: "Cambridge", state: "MA", neighborhood: "Cambridgeport",
    lat: 42.3620, lng: -71.1176, tradition: "zen", location_type: "hybrid",
    notes: "Four 30-minute sitting periods with kinhin (walking meditation). Hybrid in-person + Zoom. Drop-in welcome.",
    source_url: "https://cambridgezen.org", event_url: "https://cambridgezen.org/schedule/",
  },
  // Kadampa Meditation Center Boston — North Cambridge
  {
    org_id: "kadampa_boston", org_name: "Kadampa Meditation Center Boston",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "2298 Massachusetts Ave", city: "Cambridge", state: "MA", neighborhood: "North Cambridge",
    lat: 42.3852, lng: -71.1248, tradition: "tibetan", location_type: "in-person",
    notes: "New Kadampa Tradition (NKT). Guided meditation class. Drop-in, beginners welcome.",
    source_url: "https://meditationinboston.org", event_url: "https://meditationinboston.org/wednesdays-in-cambridge",
  },
  {
    org_id: "kadampa_boston", org_name: "Kadampa Meditation Center Boston",
    title: "Sunday Meditation",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "2298 Massachusetts Ave", city: "Cambridge", state: "MA", neighborhood: "North Cambridge",
    lat: 42.3852, lng: -71.1248, tradition: "tibetan", location_type: "in-person",
    notes: "New Kadampa Tradition (NKT). Guided meditation class. Drop-in, beginners welcome.",
    source_url: "https://meditationinboston.org", event_url: "https://meditationinboston.org/sundays-in-cambridge",
  },

  // ── Washington DC Metro ────────────────────────────────────────────────────
  // DC Shambhala Center — first Sunday monthly, 1:30pm at Seekers Church
  {
    org_id: "shambhala_dc", org_name: "Shambhala Meditation Center of Washington DC",
    title: "Open Public Sitting",
    days: ["Sunday"], week_of_month: 1, time: { h: 13, m: 30 }, duration_min: 60,
    address: "276 Carroll St NW", city: "Washington", state: "DC", neighborhood: "Takoma",
    lat: 38.9776, lng: -77.0128, tradition: "tibetan", location_type: "in-person",
    notes: "First Sunday monthly. Free meditation instruction available 1:15–1:30pm. Tea and dharma video/talk follows sitting.",
    source_url: "https://dc.shambhala.org", event_url: "https://dc.shambhala.org/monthly-calendar/",
  },

  // ── Seattle, WA ───────────────────────────────────────────────────────────
  // Shambhala Seattle — iCal blocked by Cloudflare; seeded from website schedule
  {
    org_id: "shambhala_seattle", org_name: "Shambhala Meditation Center of Seattle",
    title: "Thursday Evening Open House",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3107 E Harrison St", city: "Seattle", state: "WA", neighborhood: "Capitol Hill",
    lat: 47.6197, lng: -122.3023, tradition: "tibetan", location_type: "in-person",
    notes: "Open house meditation 7–8:30pm. All welcome, free meditation instruction available.",
    source_url: "https://seattle.shambhala.org", event_url: "https://seattle.shambhala.org/calendar/",
  },
  {
    org_id: "shambhala_seattle", org_name: "Shambhala Meditation Center of Seattle",
    title: "Sunday Morning Open House",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "3107 E Harrison St", city: "Seattle", state: "WA", neighborhood: "Capitol Hill",
    lat: 47.6197, lng: -122.3023, tradition: "tibetan", location_type: "in-person",
    notes: "Open house meditation 10–11:30am. All welcome.",
    source_url: "https://seattle.shambhala.org", event_url: "https://seattle.shambhala.org/calendar/",
  },
  {
    org_id: "shambhala_seattle", org_name: "Shambhala Meditation Center of Seattle",
    title: "Shambhala Practice Night",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "3107 E Harrison St", city: "Seattle", state: "WA", neighborhood: "Capitol Hill",
    lat: 47.6197, lng: -122.3023, tradition: "tibetan", location_type: "online",
    notes: "Online meditation practice night 6:30pm. Zoom link via seattle.shambhala.org.",
    source_url: "https://seattle.shambhala.org", event_url: "https://seattle.shambhala.org/calendar/",
  },
  {
    org_id: "shambhala_seattle", org_name: "Shambhala Meditation Center of Seattle",
    title: "Heart of Recovery",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3107 E Harrison St", city: "Seattle", state: "WA", neighborhood: "Capitol Hill",
    lat: 47.6197, lng: -122.3023, tradition: "tibetan", location_type: "hybrid",
    notes: "Hybrid meditation group for people in recovery. 7pm Wednesdays.",
    source_url: "https://seattle.shambhala.org", event_url: "https://seattle.shambhala.org/calendar/",
  },
  // Seattle Buddhist Center (Triratna) — no iCal
  {
    org_id: "seattle_buddhist_center", org_name: "Seattle Buddhist Center",
    title: "Thursday Night Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "12056 15th Ave NE, Suite C-2", city: "Seattle", state: "WA", neighborhood: "Northgate / Pinehurst",
    lat: 47.7203, lng: -122.3145, tradition: "pluralist", location_type: "in-person",
    notes: "Triratna Buddhist Community. 7–8pm in-person. Drop-in welcome.",
    source_url: "https://seattlebuddhistcenter.org", event_url: "https://seattlebuddhistcenter.org/events/",
  },
  {
    org_id: "seattle_buddhist_center", org_name: "Seattle Buddhist Center",
    title: "Sunday Sangha Night",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "12056 15th Ave NE, Suite C-2", city: "Seattle", state: "WA", neighborhood: "Northgate / Pinehurst",
    lat: 47.7203, lng: -122.3145, tradition: "pluralist", location_type: "in-person",
    notes: "Triratna Buddhist Community. 6–8pm in-person, dharma discussion and meditation. Drop-in welcome.",
    source_url: "https://seattlebuddhistcenter.org", event_url: "https://seattlebuddhistcenter.org/events/",
  },

  // ── Denver / Boulder, CO ──────────────────────────────────────────────────
  // Boulder Shambhala Center — Cologne iCal server down
  {
    org_id: "shambhala_boulder", org_name: "Boulder Shambhala Center",
    title: "Thursday Night Open Class",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 105,
    address: "1345 Spruce St", city: "Boulder", state: "CO", neighborhood: "Central Boulder",
    lat: 40.0150, lng: -105.2705, tradition: "tibetan", location_type: "in-person",
    notes: "7–8:45pm in-person. Shambhala Buddhist tradition. All welcome, free meditation instruction available.",
    source_url: "https://boulder.shambhala.org", event_url: "https://boulder.shambhala.org/calendar/",
  },
  // Denver Shambhala Center — Cologne iCal server down
  {
    org_id: "shambhala_denver", org_name: "Shambhala Meditation Center of Denver",
    title: "Sunday Group Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "2305 S Syracuse Way, Suite 214", city: "Denver", state: "CO", neighborhood: "Hampden South / Tamarac Square",
    lat: 39.6519, lng: -104.8822, tradition: "tibetan", location_type: "in-person",
    notes: "10am Sunday in-person. Shambhala Buddhist tradition. Free meditation instruction available before session.",
    source_url: "https://denver.shambhala.org", event_url: "https://denver.shambhala.org/calendar/",
  },

  // ── Portland, OR ──────────────────────────────────────────────────────────
  // Portland Insight Meditation Community (PIMC) — Wix site, no iCal
  {
    org_id: "portland_insight", org_name: "Portland Insight Meditation Community",
    title: "Sunday Morning Sit & Dharma Talk",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "6536 SE Duke St", city: "Portland", state: "OR", neighborhood: "Brentwood-Darlington",
    lat: 45.4738, lng: -122.6186, tradition: "theravada", location_type: "hybrid",
    notes: "Theravada Vipassana (Ruth Denison lineage). In-person + Zoom. Drop-in welcome.",
    source_url: "https://www.portlandinsight.org", event_url: "https://www.portlandinsight.org/weeklygroups",
  },
  {
    org_id: "portland_insight", org_name: "Portland Insight Meditation Community",
    title: "Monday Morning Sit",
    days: ["Monday"], time: { h: 7, m: 30 }, duration_min: 45,
    address: "6536 SE Duke St", city: "Portland", state: "OR", neighborhood: "Brentwood-Darlington",
    lat: 45.4738, lng: -122.6186, tradition: "theravada", location_type: "hybrid",
    notes: "Morning sit with poem, 45-min meditation, group discussion. Online + some in-person.",
    source_url: "https://www.portlandinsight.org", event_url: "https://www.portlandinsight.org/weeklygroups",
  },
  {
    org_id: "portland_insight", org_name: "Portland Insight Meditation Community",
    title: "Tuesday Evening Sangha",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "6536 SE Duke St", city: "Portland", state: "OR", neighborhood: "Brentwood-Darlington",
    lat: 45.4738, lng: -122.6186, tradition: "theravada", location_type: "in-person",
    notes: "In-person weekly group. 6:30–8pm. Drop-in welcome.",
    source_url: "https://www.portlandinsight.org", event_url: "https://www.portlandinsight.org/weeklygroups",
  },
  {
    org_id: "portland_insight", org_name: "Portland Insight Meditation Community",
    title: "Heart of Freedom Meditation Class",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "6536 SE Duke St", city: "Portland", state: "OR", neighborhood: "Brentwood-Darlington",
    lat: 45.4738, lng: -122.6186, tradition: "theravada", location_type: "hybrid",
    notes: "Guided meditation, compassion and wisdom teachings, Q&A. Hybrid in-person + online.",
    source_url: "https://www.portlandinsight.org", event_url: "https://www.portlandinsight.org/weeklygroups",
  },
  // Portland Shambhala — dynamic FullCalendar, no static iCal feed
  {
    org_id: "shambhala_portland", org_name: "Portland Shambhala Meditation Center",
    title: "Decompress + Connect Evening Meditation",
    days: ["Monday", "Friday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "1404 SE 25th Ave", city: "Portland", state: "OR", neighborhood: "Buckman / Richmond",
    lat: 45.5168, lng: -122.6434, tradition: "tibetan", location_type: "in-person",
    notes: "In-person meditation group at 1404 SE 25th Ave. Shambhala Buddhist tradition. All welcome.",
    source_url: "https://portland.shambhala.org", event_url: "https://portland.shambhala.org/calendar/",
  },
  {
    org_id: "shambhala_portland", org_name: "Portland Shambhala Meditation Center",
    title: "Sunday Community Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "1404 SE 25th Ave", city: "Portland", state: "OR", neighborhood: "Buckman / Richmond",
    lat: 45.5168, lng: -122.6434, tradition: "tibetan", location_type: "online",
    notes: "Online Sunday morning meditation. Zoom link via portland.shambhala.org.",
    source_url: "https://portland.shambhala.org", event_url: "https://portland.shambhala.org/calendar/",
  },

  // ── Austin, TX ────────────────────────────────────────────────────────────
  // Austin Zen Center — site under maintenance 2026-05-08; schedule from archived content
  // Soto Zen, Hyde Park, Central Austin. Full residential + lay schedule.
  {
    org_id: "austin_zen", org_name: "Austin Zen Center",
    title: "Morning Zazen",
    days: ["Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 0 }, duration_min: 90,
    address: "3014 Washington Square", city: "Austin", state: "TX", neighborhood: "Hyde Park / Central Austin",
    lat: 30.3073, lng: -97.7421, tradition: "zen", location_type: "in-person",
    notes: "Morning Program: 6:00am zazen, 6:35am kinhin, 6:45am zazen, 7:20am service. Soto Zen. Drop-in welcome.",
    source_url: "https://austinzencenter.org", event_url: "https://austinzencenter.org/event-calendar/",
  },
  {
    org_id: "austin_zen", org_name: "Austin Zen Center",
    title: "Midday Zazen",
    days: ["Tuesday", "Wednesday", "Thursday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "3014 Washington Square", city: "Austin", state: "TX", neighborhood: "Hyde Park / Central Austin",
    lat: 30.3073, lng: -97.7421, tradition: "zen", location_type: "in-person",
    notes: "Informal zazen 12–1pm. Open to all.",
    source_url: "https://austinzencenter.org", event_url: "https://austinzencenter.org/event-calendar/",
  },
  {
    org_id: "austin_zen", org_name: "Austin Zen Center",
    title: "Evening Zazen",
    days: ["Tuesday", "Wednesday", "Thursday"], time: { h: 17, m: 40 }, duration_min: 45,
    address: "3014 Washington Square", city: "Austin", state: "TX", neighborhood: "Hyde Park / Central Austin",
    lat: 30.3073, lng: -97.7421, tradition: "zen", location_type: "in-person",
    notes: "Evening Program: 5:40pm zazen, 6:15pm service. No evening program on Fridays.",
    source_url: "https://austinzencenter.org", event_url: "https://austinzencenter.org/event-calendar/",
  },
  {
    org_id: "austin_zen", org_name: "Austin Zen Center",
    title: "Saturday Zazen & Dharma Talk",
    days: ["Saturday"], time: { h: 9, m: 15 }, duration_min: 120,
    address: "3014 Washington Square", city: "Austin", state: "TX", neighborhood: "Hyde Park / Central Austin",
    lat: 30.3073, lng: -97.7421, tradition: "zen", location_type: "in-person",
    notes: "Saturday Program: 8am informal zazen + beginner instruction (most Saturdays), 9:15am zazen, 10:15am Dharma talk, 11:15am tea.",
    source_url: "https://austinzencenter.org", event_url: "https://austinzencenter.org/event-calendar/",
  },

  // ── Minneapolis / Saint Paul, MN ──────────────────────────────────────────
  // Minnesota Zen Meditation Center — Squarespace (no iCal)
  // Dainin Katagiri Roshi lineage. 3343 East Bde Maka Ska Pkwy, Minneapolis.
  {
    org_id: "mn_zen", org_name: "Minnesota Zen Meditation Center",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "3343 East Bde Maka Ska Pkwy", city: "Minneapolis", state: "MN", neighborhood: "Lakewood / Bde Maka Ska",
    lat: 44.9434, lng: -93.3173, tradition: "zen", location_type: "in-person",
    notes: "Weekday morning zazen 6:30am. Drop-in welcome.",
    source_url: "https://mnzencenter.org", event_url: "https://mnzencenter.org/calendar/",
  },
  {
    org_id: "mn_zen", org_name: "Minnesota Zen Meditation Center",
    title: "Morning Zazen",
    days: ["Saturday", "Sunday"], time: { h: 7, m: 30 }, duration_min: 60,
    address: "3343 East Bde Maka Ska Pkwy", city: "Minneapolis", state: "MN", neighborhood: "Lakewood / Bde Maka Ska",
    lat: 44.9434, lng: -93.3173, tradition: "zen", location_type: "in-person",
    notes: "Weekend morning zazen 7:30am. Drop-in welcome.",
    source_url: "https://mnzencenter.org", event_url: "https://mnzencenter.org/calendar/",
  },
  {
    org_id: "mn_zen", org_name: "Minnesota Zen Meditation Center",
    title: "Evening Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "3343 East Bde Maka Ska Pkwy", city: "Minneapolis", state: "MN", neighborhood: "Lakewood / Bde Maka Ska",
    lat: 44.9434, lng: -93.3173, tradition: "zen", location_type: "in-person",
    notes: "Weekday evening zazen 5:30pm (Mon–Thu). Drop-in welcome.",
    source_url: "https://mnzencenter.org", event_url: "https://mnzencenter.org/calendar/",
  },
  {
    org_id: "mn_zen", org_name: "Minnesota Zen Meditation Center",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "3343 East Bde Maka Ska Pkwy", city: "Minneapolis", state: "MN", neighborhood: "Lakewood / Bde Maka Ska",
    lat: 44.9434, lng: -93.3173, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Program 9:30am: zazen, kinhin, service, dharma talk. Drop-in welcome.",
    source_url: "https://mnzencenter.org", event_url: "https://mnzencenter.org/calendar/",
  },

  // Clouds in Water Zen Center — Squarespace (no iCal)
  // Soto Zen. 308 Prince St, Lowertown, Saint Paul.
  {
    org_id: "clouds_in_water", org_name: "Clouds in Water Zen Center",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 7, m: 0 }, duration_min: 90,
    address: "308 Prince St", city: "Saint Paul", state: "MN", neighborhood: "Lowertown / Saint Paul",
    lat: 44.9397, lng: -93.0961, tradition: "zen", location_type: "in-person",
    notes: "Morning zazen 7–8:30am, Mon–Fri. Wednesday adds dharma study after zazen. Drop-in welcome.",
    source_url: "https://cloudsinwater.org", event_url: "https://cloudsinwater.org/calendar",
  },
  {
    org_id: "clouds_in_water", org_name: "Clouds in Water Zen Center",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "308 Prince St", city: "Saint Paul", state: "MN", neighborhood: "Lowertown / Saint Paul",
    lat: 44.9397, lng: -93.0961, tradition: "zen", location_type: "in-person",
    notes: "Sunday morning 9:30am zazen + dharma talk. Drop-in welcome.",
    source_url: "https://cloudsinwater.org", event_url: "https://cloudsinwater.org/calendar",
  },

  // Shambhala Meditation Center of Minneapolis — Cloudflare-blocked (no iCal)
  // 1544 Nicollet Ave, Whittier, Minneapolis.
  {
    org_id: "shambhala_minneapolis", org_name: "Shambhala Meditation Center of Minneapolis",
    title: "Community Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1544 Nicollet Ave", city: "Minneapolis", state: "MN", neighborhood: "Whittier",
    lat: 44.9657, lng: -93.2896, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly community meditation. Shambhala tradition (Chögyam Trungpa lineage). All welcome.",
    source_url: "https://minneapolis.shambhala.org", event_url: "https://minneapolis.shambhala.org/calendar/",
  },

  // ── Phoenix, AZ ───────────────────────────────────────────────────────────
  // Kadampa Meditation Center Phoenix — Wix site (no iCal). NKT-IKBU.
  // 614 East Townley Ave, Sunnyslope / North Phoenix. Verified 2026-05-09.
  // Schedule from site nav: Sunday Morning, Monday Evening, Wednesday Evening GPs.
  // Standard NKT General Program times used (7pm weeknight, 11am Sunday).
  {
    org_id: "kadampa_phoenix", org_name: "Kadampa Meditation Center Phoenix",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "614 East Townley Ave", city: "Phoenix", state: "AZ", neighborhood: "Sunnyslope / North Phoenix",
    lat: 33.5731, lng: -112.0539, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome, no experience needed.",
    source_url: "https://www.meditationinarizona.org", event_url: "https://www.meditationinarizona.org/sunday-morning",
  },
  {
    org_id: "kadampa_phoenix", org_name: "Kadampa Meditation Center Phoenix",
    title: "Monday Evening Meditation Class",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "614 East Townley Ave", city: "Phoenix", state: "AZ", neighborhood: "Sunnyslope / North Phoenix",
    lat: 33.5731, lng: -112.0539, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://www.meditationinarizona.org", event_url: "https://www.meditationinarizona.org/monday-evening",
  },
  {
    org_id: "kadampa_phoenix", org_name: "Kadampa Meditation Center Phoenix",
    title: "Wednesday Evening Meditation Class",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "614 East Townley Ave", city: "Phoenix", state: "AZ", neighborhood: "Sunnyslope / North Phoenix",
    lat: 33.5731, lng: -112.0539, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://www.meditationinarizona.org", event_url: "https://www.meditationinarizona.org/wednesday-evening",
  },

  // ── Tucson, AZ ─────────────────────────────────────────────────────────────
  // Kadampa Meditation Center Arizona — Wix site (no iCal). NKT-IKBU.
  // 5326 E. Pima Street, Midtown / East Tucson. Verified 2026-05-18.
  // Schedule from /gp page: Sun 10am, Tue 6:30pm, Sat 10am.
  {
    org_id: "kmc_arizona_tucson", org_name: "Kadampa Meditation Center Arizona",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "5326 East Pima Street", city: "Tucson", state: "AZ", neighborhood: "Midtown / East Tucson",
    lat: 32.2432, lng: -110.8789, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome, no experience needed.",
    source_url: "https://www.meditationintucson.org", event_url: "https://www.meditationintucson.org/sunday-morning",
  },
  {
    org_id: "kmc_arizona_tucson", org_name: "Kadampa Meditation Center Arizona",
    title: "Tuesday Evening Meditation Class",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "5326 East Pima Street", city: "Tucson", state: "AZ", neighborhood: "Midtown / East Tucson",
    lat: 32.2432, lng: -110.8789, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://www.meditationintucson.org", event_url: "https://www.meditationintucson.org/tuesday-evening",
  },
  {
    org_id: "kmc_arizona_tucson", org_name: "Kadampa Meditation Center Arizona",
    title: "Saturday Morning Drop-In Meditation",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 30,
    address: "5326 East Pima Street", city: "Tucson", state: "AZ", neighborhood: "Midtown / East Tucson",
    lat: 32.2432, lng: -110.8789, tradition: "tibetan", location_type: "in-person",
    notes: "Short guided meditation session — drop in any time. Free. Part of NKT 'Simply Meditate' program.",
    source_url: "https://www.meditationintucson.org", event_url: "https://www.meditationintucson.org/simply-meditate",
  },

  // Insight Meditation Tucson — Theravada/Vipassana. Pima Friends Meeting House.
  // 931 N Fifth Ave, Tucson AZ 85705. Verified 2026-05-27.
  // Thu drop-in 6–7:45pm hybrid; 1st Mon 5:30–6:30pm beginner drop-in.
  {
    org_id: "insight_meditation_tucson", org_name: "Insight Meditation Tucson",
    title: "Thursday Evening Drop-In Sit",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 105,
    address: "931 North Fifth Avenue", city: "Tucson", state: "AZ", neighborhood: "Armory Park / Barrio Historico",
    lat: 32.2282, lng: -110.9741, tradition: "theravada", location_type: "hybrid",
    notes: "Weekly drop-in: guided meditation, dharma talk, discussion. In-person + Zoom. All welcome, no experience needed.",
    source_url: "https://www.insightmeditationtucson.org", event_url: "https://www.insightmeditationtucson.org/classes",
  },

  // Tucson Community Meditation Center — non-sectarian Vipassana, founded 1984.
  // 1147 N Howard Blvd, Tucson AZ 85705. Verified 2026-05-27.
  // Mon 6pm, Tue 5pm, Wed 6pm (hybrid). Thu 6pm, 1st Sun 8:30am also offered.
  {
    org_id: "tcmc_tucson", org_name: "Tucson Community Meditation Center",
    title: "Monday Evening Sit — Meditating in Community",
    days: ["Monday"], time: { h: 18, m: 0 }, duration_min: 80,
    address: "1147 North Howard Boulevard", city: "Tucson", state: "AZ", neighborhood: "Midtown Tucson",
    lat: 32.2337, lng: -110.9734, tradition: "theravada", location_type: "hybrid",
    notes: "Hybrid in-person + Zoom. Guided meditation and community sitting. Drop-in, dana-based.",
    source_url: "https://tucsonmeditation.org", event_url: "https://tucsonmeditation.org/classes-sits/classes",
  },
  {
    org_id: "tcmc_tucson", org_name: "Tucson Community Meditation Center",
    title: "Tuesday Silent Sit",
    days: ["Tuesday"], time: { h: 17, m: 0 }, duration_min: 55,
    address: "1147 North Howard Boulevard", city: "Tucson", state: "AZ", neighborhood: "Midtown Tucson",
    lat: 32.2337, lng: -110.9734, tradition: "theravada", location_type: "in-person",
    notes: "Peer-led silent sitting meditation. In-person only. Drop-in, dana-based.",
    source_url: "https://tucsonmeditation.org", event_url: "https://tucsonmeditation.org/classes-sits/classes",
  },
  {
    org_id: "tcmc_tucson", org_name: "Tucson Community Meditation Center",
    title: "Wednesday Evening Sit — Mindfulness and Loving Kindness",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "1147 North Howard Boulevard", city: "Tucson", state: "AZ", neighborhood: "Midtown Tucson",
    lat: 32.2337, lng: -110.9734, tradition: "theravada", location_type: "hybrid",
    notes: "Guided mindfulness and loving kindness meditation. Hybrid in-person + Zoom. Drop-in, dana-based.",
    source_url: "https://tucsonmeditation.org", event_url: "https://tucsonmeditation.org/classes-sits/classes",
  },

  // Zen Desert Sangha — Diamond Sangha (Robert Aitken Roshi) lineage.
  // 3226 N Martin Ave, Tucson AZ 85712. Verified 2026-05-27.
  // Mon/Wed 6:30–8pm; Sat 7:30am–10:30am; Sun 5–6:30pm.
  {
    org_id: "zen_desert_sangha_tucson", org_name: "Zen Desert Sangha",
    title: "Evening Zazen",
    days: ["Monday", "Wednesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "3226 North Martin Avenue", city: "Tucson", state: "AZ", neighborhood: "Richland Heights",
    lat: 32.2591, lng: -110.9232, tradition: "zen", location_type: "in-person",
    notes: "Monday and Wednesday evening zazen: sitting and walking meditation. All welcome; no advance contact needed. Free.",
    source_url: "https://www.zendesertsangha.org", event_url: "https://www.zendesertsangha.org/schedule",
  },
  {
    org_id: "zen_desert_sangha_tucson", org_name: "Zen Desert Sangha",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 7, m: 30 }, duration_min: 180,
    address: "3226 North Martin Avenue", city: "Tucson", state: "AZ", neighborhood: "Richland Heights",
    lat: 32.2591, lng: -110.9232, tradition: "zen", location_type: "hybrid",
    notes: "Tea 7:25am, zazen 7:30–8:30am, samu (work practice) 8:30–9am, chanting 9–9:30am, zazen 9:30–10:30am. Also on Zoom.",
    source_url: "https://www.zendesertsangha.org", event_url: "https://www.zendesertsangha.org/schedule",
  },
  {
    org_id: "zen_desert_sangha_tucson", org_name: "Zen Desert Sangha",
    title: "Sunday Evening Sitting",
    days: ["Sunday"], time: { h: 17, m: 0 }, duration_min: 90,
    address: "3226 North Martin Avenue", city: "Tucson", state: "AZ", neighborhood: "Richland Heights",
    lat: 32.2591, lng: -110.9232, tradition: "zen", location_type: "in-person",
    notes: "Sunday evening sitting, 5–6:30pm. All are welcome.",
    source_url: "https://www.zendesertsangha.org", event_url: "https://www.zendesertsangha.org/schedule",
  },

  // Awam Tibetan Buddhist Institute — Nyingma Dzogchen.
  // 301B N Longfellow Ave, Tucson AZ 85711. Verified 2026-05-27.
  // Sun 9:30am teachings (Zoom+YouTube), Wed 6pm mindfulness.
  {
    org_id: "awam_tbi_tucson", org_name: "Awam Tibetan Buddhist Institute",
    title: "Sunday Morning Teachings",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 60,
    address: "301B North Longfellow Avenue", city: "Tucson", state: "AZ", neighborhood: "Midtown Tucson",
    lat: 32.2362, lng: -110.9042, tradition: "tibetan", location_type: "hybrid",
    notes: "In-depth Dzogchen and Nyingma teachings. In-person + Zoom + YouTube livestream. All welcome.",
    source_url: "https://www.awaminstitute.org", event_url: "https://www.awaminstitute.org/schedule",
  },
  {
    org_id: "awam_tbi_tucson", org_name: "Awam Tibetan Buddhist Institute",
    title: "Wednesday Evening Mindfulness Practice",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 30,
    address: "301B North Longfellow Avenue", city: "Tucson", state: "AZ", neighborhood: "Midtown Tucson",
    lat: 32.2362, lng: -110.9042, tradition: "tibetan", location_type: "in-person",
    notes: "Brief mindfulness and meditation practice session. All welcome.",
    source_url: "https://www.awaminstitute.org", event_url: "https://www.awaminstitute.org/schedule",
  },

  // Desert Rain Zen — Harada-Yasutani Zen. UA campus.
  // Little Chapel of All Nations, 1401 E First St, Tucson AZ 85719. Verified 2026-05-27.
  // Thu 6:30–7:30pm hybrid; Sun 3:30–5pm Zoom.
  {
    org_id: "desert_rain_zen_tucson", org_name: "Desert Rain Zen",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "1401 East First Street", city: "Tucson", state: "AZ", neighborhood: "University of Arizona Campus",
    lat: 32.2253, lng: -110.9459, tradition: "zen", location_type: "hybrid",
    notes: "Guided meditation, hybrid in-person + Zoom. Beginner-friendly. Contact desertrainzen@gmail.com for Zoom link.",
    source_url: "https://www.desertrainzen.org", event_url: "https://www.desertrainzen.org",
  },

  // ── Honolulu, HI ─────────────────────────────────────────────────────────
  // Honolulu Diamond Sangha (Ko Ko An Zendo) — no iCal. Zen (Robert Aitken lineage).
  // 2747 Waiomao Rd, Palolo, Honolulu HI 96816. Verified 2026-05-18.
  // Schedule: Mon–Fri 5:30am early morning zazen, Wed 7pm, Sun 9am.
  // Newcomers attend one-time orientation (1st Sat 9am–noon); then drop-in welcome.
  {
    org_id: "diamond_sangha_honolulu", org_name: "Honolulu Diamond Sangha",
    title: "Early Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 5, m: 30 }, duration_min: 60,
    address: "2747 Waiomao Road", city: "Honolulu", state: "HI", neighborhood: "Palolo",
    lat: 21.3033, lng: -157.8018, tradition: "zen", location_type: "in-person",
    notes: "Early morning formal zazen, Mon–Fri 5:30–6:30am. Robert Aitken Roshi lineage. Newcomers must attend one-time Saturday orientation first.",
    source_url: "https://www.diamondsangha.org", event_url: "https://www.diamondsangha.org/practice/",
  },
  {
    org_id: "diamond_sangha_honolulu", org_name: "Honolulu Diamond Sangha",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "2747 Waiomao Road", city: "Honolulu", state: "HI", neighborhood: "Palolo",
    lat: 21.3033, lng: -157.8018, tradition: "zen", location_type: "in-person",
    notes: "Wednesday evening sitting, 7–9pm. Includes zazen and dharma discussion.",
    source_url: "https://www.diamondsangha.org", event_url: "https://www.diamondsangha.org/practice/",
  },
  {
    org_id: "diamond_sangha_honolulu", org_name: "Honolulu Diamond Sangha",
    title: "Sunday Morning Sitting",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "2747 Waiomao Road", city: "Honolulu", state: "HI", neighborhood: "Palolo",
    lat: 21.3033, lng: -157.8018, tradition: "zen", location_type: "in-person",
    notes: "Sunday morning sitting 9–11am, followed by tea. All forms taught.",
    source_url: "https://www.diamondsangha.org", event_url: "https://www.diamondsangha.org/practice/",
  },
  // Soto Mission of Hawaii / Shoboji — no iCal. Soto Zen.
  // 1708 Nuuanu Ave, Honolulu HI 96817. Verified 2026-05-18.
  // Schedule: Mon/Wed/Fri 6:30am zazen (drop-in, no reservation), Sun 9:30am service.
  {
    org_id: "soto_mission_honolulu", org_name: "Soto Mission of Hawaii",
    title: "Morning Zazen",
    days: ["Monday", "Wednesday", "Friday"], time: { h: 6, m: 30 }, duration_min: 75,
    address: "1708 Nuuanu Avenue", city: "Honolulu", state: "HI", neighborhood: "Nuuanu",
    lat: 21.3219, lng: -157.8431, tradition: "zen", location_type: "in-person",
    notes: "Drop-in zazen Mon/Wed/Fri 6:30–7:45am. No reservation required; arrive 5 min early in comfortable clothes. Free, donations appreciated. Beginner-friendly.",
    source_url: "https://www.sotomission.org", event_url: "https://www.sotomission.org/services",
  },
  {
    org_id: "soto_mission_honolulu", org_name: "Soto Mission of Hawaii",
    title: "Sunday Service",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 60,
    address: "1708 Nuuanu Avenue", city: "Honolulu", state: "HI", neighborhood: "Nuuanu",
    lat: 21.3219, lng: -157.8431, tradition: "zen", location_type: "in-person",
    notes: "Sunday morning service 9:30am. Soto Zen (Shoboji). Open to the public.",
    source_url: "https://www.sotomission.org", event_url: "https://www.sotomission.org/services",
  },
  // Bodhi Tree Dharma Center — no iCal (Meetup-based). Multi-tradition.
  // 654A N. Judd St, Palama, Honolulu HI 96817. Verified 2026-05-18.
  // Schedule: Mon 6:30pm Vipassana, Tue 6:30pm Plum Village, Wed 6pm Stillness, Sat 9am Vipassana.
  {
    org_id: "bodhi_tree_honolulu", org_name: "Bodhi Tree Dharma Center",
    title: "Vipassana Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "654A N. Judd Street", city: "Honolulu", state: "HI", neighborhood: "Palama",
    lat: 21.3179, lng: -157.8443, tradition: "theravada", location_type: "in-person",
    notes: "Monday evening Vipassana Meditation, 6:30–8pm. Donation-based, beginner-friendly.",
    source_url: "https://www.bodhitreehawaii.com", event_url: "https://www.meetup.com/bodhi-tree-meditation-centerhonolulu/",
  },
  {
    org_id: "bodhi_tree_honolulu", org_name: "Bodhi Tree Dharma Center",
    title: "Honolulu Mindfulness Community Sit",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "654A N. Judd Street", city: "Honolulu", state: "HI", neighborhood: "Palama",
    lat: 21.3179, lng: -157.8443, tradition: "zen", location_type: "in-person",
    notes: "Plum Village / Thich Nhat Hanh lineage. 1st/2nd/3rd Tuesdays in-person; 4th Tuesday via Zoom. 6:30–8pm. Drop-in welcome.",
    source_url: "https://www.bodhitreehawaii.com", event_url: "https://www.honolulumindfulness.com/meditation-schedule.html",
  },
  {
    org_id: "bodhi_tree_honolulu", org_name: "Bodhi Tree Dharma Center",
    title: "Stillness and Awakenings Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "654A N. Judd Street", city: "Honolulu", state: "HI", neighborhood: "Palama",
    lat: 21.3179, lng: -157.8443, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday evening Stillness and Awakenings Meditation, 6–7:30pm. Donation-based.",
    source_url: "https://www.bodhitreehawaii.com", event_url: "https://www.meetup.com/bodhi-tree-meditation-centerhonolulu/",
  },
  {
    org_id: "bodhi_tree_honolulu", org_name: "Bodhi Tree Dharma Center",
    title: "Guided Vipassana Meditation",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "654A N. Judd Street", city: "Honolulu", state: "HI", neighborhood: "Palama",
    lat: 21.3179, lng: -157.8443, tradition: "theravada", location_type: "in-person",
    notes: "Saturday morning guided Vipassana, 9–10am. Donation-based, beginner-friendly.",
    source_url: "https://www.bodhitreehawaii.com", event_url: "https://www.meetup.com/bodhi-tree-meditation-centerhonolulu/",
  },
  // Aloha Sangha — no iCal. Theravada / Insight Meditation.
  // 2439 Holomua Place, Palolo Valley, Honolulu HI 96816. Active since 1998.
  // Schedule: Thu 6pm (qigong + 2×25min sits + dharma talk).
  {
    org_id: "aloha_sangha_honolulu", org_name: "Aloha Sangha",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "2439 Holomua Place", city: "Honolulu", state: "HI", neighborhood: "Palolo Valley",
    lat: 21.2989, lng: -157.7997, tradition: "theravada", location_type: "in-person",
    notes: "Standing qigong + two 25-min sitting sessions + short dharma talk + Q&A. Beginner-friendly, donation-based. Operating since 1998. Limited parking — walk from 10th Ave.",
    source_url: "https://www.alohasangha.com", event_url: "https://www.alohasangha.com/meditation-hawaii/",
  },

  // ── Rochester, NY ────────────────────────────────────────────────────────
  // Rochester Zen Center — no iCal (Cloudflare blocks scraping).
  // 7 Arnold Park, Rochester NY 14607. Kapleau lineage, founded 1966.
  // Verified 2026-05-18.
  {
    org_id: "rzc", org_name: "Rochester Zen Center",
    title: "Morning Zazen",
    days: ["Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 0 }, duration_min: 75,
    address: "7 Arnold Park", city: "Rochester", state: "NY", neighborhood: "Park Avenue",
    lat: 43.1596, lng: -77.5825, tradition: "zen", location_type: "in-person",
    notes: "Formal morning zazen (1 hr) + 15 min chanting service, Tue–Fri 6–7:15am. Philip Kapleau Roshi lineage. Newcomers welcome — contact RZC for orientation first.",
    source_url: "https://www.rzc.org", event_url: "https://www.rzc.org/sitting-schedule/",
  },
  {
    org_id: "rzc", org_name: "Rochester Zen Center",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "7 Arnold Park", city: "Rochester", state: "NY", neighborhood: "Park Avenue",
    lat: 43.1596, lng: -77.5825, tradition: "zen", location_type: "in-person",
    notes: "Three 35-min zazen rounds with kinhin; dokusan offered. 7–9pm. Philip Kapleau Roshi lineage.",
    source_url: "https://www.rzc.org", event_url: "https://www.rzc.org/sitting-schedule/",
  },
  {
    org_id: "rzc", org_name: "Rochester Zen Center",
    title: "Thursday Evening Sitting",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "7 Arnold Park", city: "Rochester", state: "NY", neighborhood: "Park Avenue",
    lat: 43.1596, lng: -77.5825, tradition: "zen", location_type: "in-person",
    notes: "Three 35-min zazen rounds with kinhin; dokusan offered. 7–9pm.",
    source_url: "https://www.rzc.org", event_url: "https://www.rzc.org/sitting-schedule/",
  },
  {
    org_id: "rzc", org_name: "Rochester Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "7 Arnold Park", city: "Rochester", state: "NY", neighborhood: "Park Avenue",
    lat: 43.1596, lng: -77.5825, tradition: "zen", location_type: "in-person",
    notes: "Zazen only (no chanting service), 6:30–7:30am. Drop-in welcome after orientation.",
    source_url: "https://www.rzc.org", event_url: "https://www.rzc.org/sitting-schedule/",
  },
  {
    org_id: "rzc", org_name: "Rochester Zen Center",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 120,
    address: "7 Arnold Park", city: "Rochester", state: "NY", neighborhood: "Park Avenue",
    lat: 43.1596, lng: -77.5825, tradition: "zen", location_type: "in-person",
    notes: "50-min zazen + kinhin + chanting + teisho (Dharma talk). 8:30–10:30am. Full formal Sunday program.",
    source_url: "https://www.rzc.org", event_url: "https://www.rzc.org/sitting-schedule/",
  },
  // Endless Path Zendo — no iCal (static HTML). Diamond Sangha / Kapleau lineage.
  // 56 Brighton St, Rochester NY 14607. Roshi Rafe Martin. Verified 2026-05-18.
  {
    org_id: "endless_path_zendo", org_name: "Endless Path Zendo",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "56 Brighton Street", city: "Rochester", state: "NY", neighborhood: "Swillburg",
    lat: 43.1540, lng: -77.5870, tradition: "zen", location_type: "hybrid",
    notes: "Informal Monday evening sitting, one zazen period, 7–8pm. In-person + Zoom. Roshi Rafe Martin (Diamond Sangha / Kapleau lineage).",
    source_url: "https://www.endlesspathzendo.org", event_url: "https://www.endlesspathzendo.org/calendar.html",
  },
  {
    org_id: "endless_path_zendo", org_name: "Endless Path Zendo",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "56 Brighton Street", city: "Rochester", state: "NY", neighborhood: "Swillburg",
    lat: 43.1540, lng: -77.5870, tradition: "zen", location_type: "hybrid",
    notes: "Three 25-min zazen periods, dokusan, kinhin, chanting service. 7–8:30pm. First-timers arrive 6:15pm for orientation.",
    source_url: "https://www.endlesspathzendo.org", event_url: "https://www.endlesspathzendo.org/calendar.html",
  },
  {
    org_id: "endless_path_zendo", org_name: "Endless Path Zendo",
    title: "Wednesday Morning Zazen",
    days: ["Wednesday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "56 Brighton Street", city: "Rochester", state: "NY", neighborhood: "Swillburg",
    lat: 43.1540, lng: -77.5870, tradition: "zen", location_type: "in-person",
    notes: "One hour zazen, dokusan offered. 6:30–7:30am.",
    source_url: "https://www.endlesspathzendo.org", event_url: "https://www.endlesspathzendo.org/calendar.html",
  },
  {
    org_id: "endless_path_zendo", org_name: "Endless Path Zendo",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 150,
    address: "56 Brighton Street", city: "Rochester", state: "NY", neighborhood: "Swillburg",
    lat: 43.1540, lng: -77.5870, tradition: "zen", location_type: "hybrid",
    notes: "Three zazen periods, dokusan, kinhin, teisho, group discussion. 9–11:30am. In-person + Zoom.",
    source_url: "https://www.endlesspathzendo.org", event_url: "https://www.endlesspathzendo.org/calendar.html",
  },
  // Dharma Refuge — no iCal (Weebly). Tibetan-influenced (Anam Thubten / Lojong).
  // 1124 Culver Rd, Rochester NY 14609. Verified 2026-05-18.
  {
    org_id: "dharma_refuge_rochester", org_name: "Dharma Refuge",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "1124 Culver Road", city: "Rochester", state: "NY", neighborhood: "Culver-University",
    lat: 43.1647, lng: -77.5604, tradition: "tibetan", location_type: "hybrid",
    notes: "Rotating format: guided sitting, video teaching (Anam Thubten / Pema Chodron), or book discussion. 7–8:15pm. In-person at Covenant United Methodist Church + Zoom. Donation-based, all welcome.",
    source_url: "https://www.dharmarefuge.com", event_url: "https://www.dharmarefuge.com/schedule.html",
  },
  {
    org_id: "dharma_refuge_rochester", org_name: "Dharma Refuge",
    title: "Saturday Morning Meditation",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "1124 Culver Road", city: "Rochester", state: "NY", neighborhood: "Culver-University",
    lat: 43.1647, lng: -77.5604, tradition: "tibetan", location_type: "hybrid",
    notes: "Saturday morning sit, 10–11:30am. In-person only for regular practice; hybrid when a guest teacher is present. Monthly all-day sit extends to 5pm.",
    source_url: "https://www.dharmarefuge.com", event_url: "https://www.dharmarefuge.com/schedule.html",
  },

  // ── Louisville, KY ────────────────────────────────────────────────────────
  // Louisville Zen Center — Rinzai-Soto (Kapleau lineage). Verified 2026-05-19.
  // 917 Rosemary Dr (Tue) / 1507 Bardstown Rd (Sun), Louisville KY 40205/40205.
  {
    org_id: "louisville_zen_center", org_name: "Louisville Zen Center",
    title: "Tuesday Evening Sitting",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "917 Rosemary Drive", city: "Louisville", state: "KY", neighborhood: "Highlands / Tyler Park",
    lat: 38.2355, lng: -85.7116, tradition: "zen", location_type: "hybrid",
    notes: "Hybrid in-person + Zoom sit, 6:30–8pm. Newcomer orientation at 6pm. Philip Kapleau / Rochester Zen Center lineage.",
    source_url: "https://www.louisvillezen.org", event_url: "https://www.louisvillezen.org/sittings.html",
  },
  {
    org_id: "louisville_zen_center", org_name: "Louisville Zen Center",
    title: "Sunday Evening Sitting",
    days: ["Sunday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "1507 Bardstown Road", city: "Louisville", state: "KY", neighborhood: "Highlands / Bardstown Road",
    lat: 38.2204, lng: -85.7212, tradition: "zen", location_type: "hybrid",
    notes: "Sunday evening hybrid sit at Infinite Bliss Yoga, 6:30–8pm. In-person + Zoom. Kapleau lineage.",
    source_url: "https://www.louisvillezen.org", event_url: "https://www.louisvillezen.org/sittings.html",
  },
  // Open Mind Zen Louisville — White Plum Asanga. Verified 2026-05-19.
  // 1013 Bardstown Rd, Louisville KY 40204. Global OMZ iCal is Melbourne-only.
  {
    org_id: "omz_louisville", org_name: "Open Mind Zen Louisville",
    title: "Saturday Morning Meditation",
    days: ["Saturday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "1013 Bardstown Road", city: "Louisville", state: "KY", neighborhood: "Highlands / Bardstown Road",
    lat: 38.2253, lng: -85.7212, tradition: "zen", location_type: "hybrid",
    notes: "Zazen + Dharma talk, 10:30am–noon. In-person at Garner Large art space (orange door, alley entrance) + Zoom. White Plum Asanga lineage. Drop-in, no registration.",
    source_url: "https://www.omzlouisville.com", event_url: "https://openmindzen.com/venue/open-mind-zen-louisville/",
  },
  // Sangha Lou (Louisville Community of Mindful Living) — Plum Village / TNH. Verified 2026-05-19.
  // 115 S Ewing Ave, Louisville KY 40206.
  {
    org_id: "sangha_lou", org_name: "Louisville Community of Mindful Living (Sangha Lou)",
    title: "Sunday Mindfulness Gathering",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "115 S Ewing Avenue", city: "Louisville", state: "KY", neighborhood: "Crescent Hill",
    lat: 38.2322, lng: -85.7069, tradition: "zen", location_type: "hybrid",
    notes: "Plum Village / Thich Nhat Hanh tradition. Sunday 10am–noon: sitting + walking meditation, dharma sharing, discussion. Hybrid in-person + Zoom. All welcome.",
    source_url: "https://www.sanghalou.org", event_url: "https://www.sanghalou.org",
  },
  // Louisville Vipassana Community — Theravada / Insight Meditation. Verified 2026-05-19.
  // Clifton Unitarian Universalist Church, 2231 Payne St, Louisville KY 40206.
  {
    org_id: "louisville_vipassana_community", org_name: "Louisville Vipassana Community",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "2231 Payne Street", city: "Louisville", state: "KY", neighborhood: "Clifton",
    lat: 38.2504, lng: -85.7105, tradition: "theravada", location_type: "hybrid",
    notes: "IMS-style Insight Meditation. At Clifton UU Church — guided sit + walking + dharma talk + discussion. 6:30–8pm, in-person + Zoom. Donation-based, all welcome.",
    source_url: "http://www.louisville-vipassana-community.org", event_url: "http://www.louisville-vipassana-community.org/schedule.html",
  },
  // Drepung Gomang Center for Engaging Compassion (DGCEC) — Tibetan (Gelugpa). Verified 2026-05-19.
  // 411 N Hubbards Lane, Louisville KY 40207. Calendarize iCal is JS-rendered (not scrapable).
  {
    org_id: "drepung_gomang_louisville", org_name: "Drepung Gomang Center for Engaging Compassion",
    title: "Wednesday Noontime Meditation",
    days: ["Wednesday"], time: { h: 12, m: 10 }, duration_min: 30,
    address: "411 N Hubbards Lane", city: "Louisville", state: "KY", neighborhood: "St. Matthews",
    lat: 38.2632, lng: -85.6900, tradition: "tibetan", location_type: "in-person",
    notes: "Brief 30-min noontime meditation, 12:10–12:40pm. In-person. All welcome. Gelugpa / Drepung Gomang lineage.",
    source_url: "https://www.drepunggomangusa.org", event_url: "https://www.drepunggomangusa.org/events-calendar/",
  },
  {
    org_id: "drepung_gomang_louisville", org_name: "Drepung Gomang Center for Engaging Compassion",
    title: "Wednesday Evening Community Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "411 N Hubbards Lane", city: "Louisville", state: "KY", neighborhood: "St. Matthews",
    lat: 38.2632, lng: -85.6900, tradition: "tibetan", location_type: "in-person",
    notes: "Community meditation with chanting and prayers, 7–8pm. In-person. Open to all. Resident Geshe teaching. Drepung Gomang Gelugpa lineage.",
    source_url: "https://www.drepunggomangusa.org", event_url: "https://www.drepunggomangusa.org/events-calendar/",
  },
  // Kentucky Meditation Peace Center (KMPC) — Theravada. Verified 2026-05-19.
  // 4815 Manslick Rd, Louisville KY 40216. Resident monks, Vipassana teaching.
  {
    org_id: "kmpc_louisville", org_name: "Kentucky Meditation Peace Center",
    title: "Monday Evening Group Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "4815 Manslick Road", city: "Louisville", state: "KY", neighborhood: "Pleasure Ridge Park / SW Jefferson",
    lat: 38.1755, lng: -85.8014, tradition: "theravada", location_type: "in-person",
    notes: "Weekly group Vipassana meditation with resident monks, 7–8:30pm. In-person. Beginner-friendly. Also operates as Kentucky Meditation Center and Buddhist Vihara (KMCBV).",
    source_url: "https://kmpc.co", event_url: "https://kmpc.co",
  },
  {
    org_id: "kmpc_louisville", org_name: "Kentucky Meditation Peace Center",
    title: "Wednesday Evening Group Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "4815 Manslick Road", city: "Louisville", state: "KY", neighborhood: "Pleasure Ridge Park / SW Jefferson",
    lat: 38.1755, lng: -85.8014, tradition: "theravada", location_type: "in-person",
    notes: "Weekly group Vipassana meditation with resident monks, 7–8:30pm. In-person. Beginner-friendly.",
    source_url: "https://kmpc.co", event_url: "https://kmpc.co",
  },

  // ── Providence, RI ────────────────────────────────────────────────────────
  // Providence Zen Center — live events via Tockify ICS (no recurring seeds needed).
  // pzc: Sunday Dharma Program + Wednesday sit handled by coordinator iCal fetch.

  // Atisha Kadampa Buddhist Center (AKBC) — NKT Tibetan. Verified 2026-05-19.
  // 339 Ives St, Fox Point, Providence RI 02906. meditationinrhodeisland.org
  {
    org_id: "akbc_providence", org_name: "Atisha Kadampa Buddhist Center",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "339 Ives Street", city: "Providence", state: "RI", neighborhood: "Fox Point",
    lat: 41.8198, lng: -71.3955, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Kadampa class: guided meditation + Buddhist teaching, 11am–12:15pm. In-person. Beginners welcome.",
    source_url: "https://meditationinrhodeisland.org", event_url: "https://meditationinrhodeisland.org/akbc-calendar/",
  },
  {
    org_id: "akbc_providence", org_name: "Atisha Kadampa Buddhist Center",
    title: "Monday Lunchtime Meditation",
    days: ["Monday"], time: { h: 12, m: 15 }, duration_min: 30,
    address: "339 Ives Street", city: "Providence", state: "RI", neighborhood: "Fox Point",
    lat: 41.8198, lng: -71.3955, tradition: "tibetan", location_type: "in-person",
    notes: "Brief lunchtime sitting meditation, 12:15–12:45pm. In-person. NKT Kadampa.",
    source_url: "https://meditationinrhodeisland.org", event_url: "https://meditationinrhodeisland.org/akbc-calendar/",
  },
  {
    org_id: "akbc_providence", org_name: "Atisha Kadampa Buddhist Center",
    title: "Wednesday Evening Meditation Class",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "339 Ives Street", city: "Providence", state: "RI", neighborhood: "Fox Point",
    lat: 41.8198, lng: -71.3955, tradition: "tibetan", location_type: "in-person",
    notes: "Evening meditation class, 6–7:30pm. Guided meditation + Buddhist teaching. NKT Kadampa. In-person.",
    source_url: "https://meditationinrhodeisland.org", event_url: "https://meditationinrhodeisland.org/akbc-calendar/",
  },
  {
    org_id: "akbc_providence", org_name: "Atisha Kadampa Buddhist Center",
    title: "Thursday Lunchtime Meditation",
    days: ["Thursday"], time: { h: 12, m: 15 }, duration_min: 30,
    address: "339 Ives Street", city: "Providence", state: "RI", neighborhood: "Fox Point",
    lat: 41.8198, lng: -71.3955, tradition: "tibetan", location_type: "in-person",
    notes: "Brief lunchtime sitting meditation, 12:15–12:45pm. In-person. NKT Kadampa.",
    source_url: "https://meditationinrhodeisland.org", event_url: "https://meditationinrhodeisland.org/akbc-calendar/",
  },
  // Insight Meditation Community of Providence (IMCP) — 1st & 3rd Thursday. Verified 2026-05-19.
  // 354 Broadway, West End, Providence RI 02909. insightprovidence.org
  {
    org_id: "imcp", org_name: "Insight Meditation Community of Providence",
    title: "Thursday Evening Meditation Sit",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90, week_of_month: 1,
    address: "354 Broadway", city: "Providence", state: "RI", neighborhood: "Broadway / West End",
    lat: 41.8220, lng: -71.4272, tradition: "theravada", location_type: "in-person",
    notes: "1st Thursday of each month. 40-min silent sit + Dharma reading + discussion. Vipassana/Insight Meditation. Drop-in, donation-based.",
    source_url: "https://www.insightprovidence.org", event_url: "https://www.insightprovidence.org",
  },
  {
    org_id: "imcp", org_name: "Insight Meditation Community of Providence",
    title: "Thursday Evening Meditation Sit",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90, week_of_month: 3,
    address: "354 Broadway", city: "Providence", state: "RI", neighborhood: "Broadway / West End",
    lat: 41.8220, lng: -71.4272, tradition: "theravada", location_type: "in-person",
    notes: "3rd Thursday of each month. 40-min silent sit + Dharma reading + discussion. Vipassana/Insight Meditation. Drop-in, donation-based.",
    source_url: "https://www.insightprovidence.org", event_url: "https://www.insightprovidence.org",
  },
  // Insight Meditation Sangha Providence — Wednesday evenings. Verified 2026-05-19.
  // 27 Sims Ave, West End, Providence RI 02909. insightpvd.com
  {
    org_id: "insight_pvd", org_name: "Insight Meditation Sangha Providence",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "27 Sims Avenue", city: "Providence", state: "RI", neighborhood: "West End",
    lat: 41.8164, lng: -71.4256, tradition: "theravada", location_type: "in-person",
    notes: "Weekly Vipassana/Insight meditation sit, Wednesday evenings. Drop-in, donation-based.",
    source_url: "https://www.insightpvd.com", event_url: "https://www.insightpvd.com",
  },
  // RI Community of Mindfulness — Radiant Bell Sangha (Plum Village). Verified 2026-05-19.
  // Bell Street Chapel, 5 Bell St, Providence RI 02909. mindfulnessri.org
  {
    org_id: "ricm_radiant_bell", org_name: "RI Community of Mindfulness – Radiant Bell Sangha",
    title: "Saturday Morning Mindfulness Gathering",
    days: ["Saturday"], time: { h: 8, m: 0 }, duration_min: 90,
    address: "5 Bell Street", city: "Providence", state: "RI", neighborhood: "College Hill / Wayland Square",
    lat: 41.8248, lng: -71.4290, tradition: "zen", location_type: "in-person",
    notes: "Plum Village / Thich Nhat Hanh lineage. Sitting meditation, walking meditation, Dharma talk/reading. At Bell Street Chapel. 8–9:30am. Free, all welcome.",
    source_url: "https://www.mindfulnessri.org", event_url: "https://www.mindfulnessri.org/sanghas/",
  },

  // ── Indianapolis, IN ──────────────────────────────────────────────────────
  // KMC Indianapolis (Dromtonpa Kadampa) — NKT Tibetan. Verified 2026-05-19.
  // 4010 W 86th St Ste C, NW Indianapolis IN 46268. meditation-indianapolis.org
  {
    org_id: "kmc_indianapolis", org_name: "Kadampa Meditation Center Indianapolis",
    title: "Sunday General Program",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "4010 W 86th Street, Suite C", city: "Indianapolis", state: "IN", neighborhood: "NW Indianapolis / North Willow",
    lat: 39.9080, lng: -86.2012, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Kadampa class: guided meditation + Buddhist teaching. 11am–12:15pm. In-person. Beginners welcome; suggested donation ~$12.",
    source_url: "https://www.meditation-indianapolis.org", event_url: "https://www.meditation-indianapolis.org/calendar",
  },
  {
    org_id: "kmc_indianapolis", org_name: "Kadampa Meditation Center Indianapolis",
    title: "Thursday Evening Meditation Class",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "4010 W 86th Street, Suite C", city: "Indianapolis", state: "IN", neighborhood: "NW Indianapolis / North Willow",
    lat: 39.9080, lng: -86.2012, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Kadampa evening class: guided meditation + Buddhist teaching. 6–7pm. In-person. Drop-in welcome.",
    source_url: "https://www.meditation-indianapolis.org", event_url: "https://www.meditation-indianapolis.org/calendar",
  },
  {
    org_id: "kmc_indianapolis", org_name: "Kadampa Meditation Center Indianapolis",
    title: "Friday Morning Meditation Class",
    days: ["Friday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "4010 W 86th Street, Suite C", city: "Indianapolis", state: "IN", neighborhood: "NW Indianapolis / North Willow",
    lat: 39.9080, lng: -86.2012, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Kadampa morning class: guided meditation + Buddhist teaching. 10–11:15am. In-person. Drop-in welcome.",
    source_url: "https://www.meditation-indianapolis.org", event_url: "https://www.meditation-indianapolis.org/calendar",
  },
  // Indianapolis Zen Center — Kwan Um Korean Zen (Seung Sahn lineage). Verified 2026-05-19.
  // 3703 N. Washington Blvd, Meridian-Kessler, Indianapolis IN 46205. indyzen.org
  {
    org_id: "indianapolis_zen_center", org_name: "Indianapolis Zen Center",
    title: "Monday Evening Sit",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3703 N. Washington Boulevard", city: "Indianapolis", state: "IN", neighborhood: "Meridian-Kessler",
    lat: 39.8373, lng: -86.1569, tradition: "zen", location_type: "hybrid",
    notes: "Two 25-min sitting periods + walking meditation. Doors open 6:30pm. Hybrid in-person + Zoom (bit.ly/IndyZen). Drop-in, no charge. Kwan Um School of Zen.",
    source_url: "https://www.indyzen.org", event_url: "https://www.indyzen.org/practice",
  },
  {
    org_id: "indianapolis_zen_center", org_name: "Indianapolis Zen Center",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3703 N. Washington Boulevard", city: "Indianapolis", state: "IN", neighborhood: "Meridian-Kessler",
    lat: 39.8373, lng: -86.1569, tradition: "zen", location_type: "hybrid",
    notes: "Two 25-min sitting periods + walking meditation. Doors open 6:30pm. Hybrid in-person + Zoom (bit.ly/IndyZen). Drop-in, no charge. Kwan Um School of Zen.",
    source_url: "https://www.indyzen.org", event_url: "https://www.indyzen.org/practice",
  },
  {
    org_id: "indianapolis_zen_center", org_name: "Indianapolis Zen Center",
    title: "Morning Practice",
    days: ["Monday", "Wednesday", "Friday"], time: { h: 6, m: 45 }, duration_min: 30,
    address: "3703 N. Washington Boulevard", city: "Indianapolis", state: "IN", neighborhood: "Meridian-Kessler",
    lat: 39.8373, lng: -86.1569, tradition: "zen", location_type: "hybrid",
    notes: "25–30 min meditation + reading and discussion. 6:45–7:15am. Hybrid in-person + Zoom (bit.ly/IndyZen). Drop-in, no charge.",
    source_url: "https://www.indyzen.org", event_url: "https://www.indyzen.org/practice",
  },
  {
    org_id: "indianapolis_zen_center", org_name: "Indianapolis Zen Center",
    title: "Saturday Morning Practice",
    days: ["Saturday"], time: { h: 9, m: 30 }, duration_min: 60,
    address: "3703 N. Washington Boulevard", city: "Indianapolis", state: "IN", neighborhood: "Meridian-Kessler",
    lat: 39.8373, lng: -86.1569, tradition: "zen", location_type: "hybrid",
    notes: "Chanting + sitting or walking meditation. 9:30–10:30am. Hybrid in-person + Zoom (bit.ly/IndyZen). Drop-in, no charge. Monthly retreat 2nd Saturday.",
    source_url: "https://www.indyzen.org", event_url: "https://www.indyzen.org/practice",
  },

  // ── Houston, TX ────────────────────────────────────────────────────────────
  {
    org_id: "insight_meditation_houston", org_name: "Insight Meditation Houston",
    title: "Monday Evening Meditation & Dharma Talk",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "4949 Caroline St", city: "Houston", state: "TX", neighborhood: "Museum District / Midtown",
    lat: 29.7268, lng: -95.3836, tradition: "theravada", location_type: "hybrid",
    notes: "Vipassana / Insight Meditation sit + dharma talk. At Covenant Church, Building B (Huff Fellowship Hall). Also via Zoom (ID: 848 4819 9460). Free; donations welcome. Held most Mondays except federal holidays.",
    source_url: "https://insighthouston.org", event_url: "https://insighthouston.org/events",
  },
  {
    org_id: "diamond_way_houston", org_name: "Diamond Way Buddhist Center Houston",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 30,
    address: "5102 Center St", city: "Houston", state: "TX", neighborhood: "Heights / Washington Corridor",
    lat: 29.7653, lng: -95.3987, tradition: "tibetan", location_type: "in-person",
    notes: "Short Buddhist teaching + guided Guru Yoga meditation (~30 min). Karma Kagyu lineage (Diamond Way, Lama Ole Nydahl). Free; donations welcome. All are welcome.",
    source_url: "https://diamondway.org/houston/", event_url: "https://diamondway.org/houston/events/",
  },
  // Houston Zen Center — daily zazen (The Heights neighborhood, 1605 Heights Blvd)
  // Schedule: houstonzen.org/schedule-of-meditation
  {
    org_id: "houston_zen", org_name: "Houston Zen Center",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 5, m: 50 }, duration_min: 85,
    address: "1605 Heights Blvd", city: "Houston", state: "TX", neighborhood: "The Heights",
    lat: 29.8004, lng: -95.3984, tradition: "zen", location_type: "hybrid",
    notes: "Morning zazen at Houston Zen Center. Two periods: 5:50–6:30am (zazen), 6:30am kinhin, 6:40–7:10am (zazen). Chanting 7:10–7:15am. Virtual participation via Zoom Zendo. In-person and online. Free; all welcome.",
    source_url: "https://houstonzen.org", event_url: "https://houstonzen.org/schedule-of-meditation",
  },
  {
    org_id: "houston_zen", org_name: "Houston Zen Center",
    title: "Evening Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 17, m: 30 }, duration_min: 40,
    address: "1605 Heights Blvd", city: "Houston", state: "TX", neighborhood: "The Heights",
    lat: 29.8004, lng: -95.3984, tradition: "zen", location_type: "hybrid",
    notes: "Evening zazen period at Houston Zen Center, 5:30–6:10pm. In-person and via Zoom Zendo. Free; all welcome.",
    source_url: "https://houstonzen.org", event_url: "https://houstonzen.org/schedule-of-meditation",
  },
  {
    org_id: "houston_zen", org_name: "Houston Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 8, m: 20 }, duration_min: 40,
    address: "1605 Heights Blvd", city: "Houston", state: "TX", neighborhood: "The Heights",
    lat: 29.8004, lng: -95.3984, tradition: "zen", location_type: "hybrid",
    notes: "Saturday morning zazen, 8:20–9:00am. In-person and via Zoom Zendo. Free; all welcome.",
    source_url: "https://houstonzen.org", event_url: "https://houstonzen.org/schedule-of-meditation",
  },
  {
    org_id: "houston_zen", org_name: "Houston Zen Center",
    title: "Sunday Zazen",
    days: ["Sunday"], time: { h: 8, m: 50 }, duration_min: 30,
    address: "1605 Heights Blvd", city: "Houston", state: "TX", neighborhood: "The Heights",
    lat: 29.8004, lng: -95.3984, tradition: "zen", location_type: "hybrid",
    notes: "Sunday zazen, part of the full Sunday Program (8:20am–noon). Preceded by chanting at 8:20am; followed by newcomer orientation at 9:20am and dharma talk at 9:45am. In-person and Zoom. Free; all welcome.",
    source_url: "https://houstonzen.org", event_url: "https://houstonzen.org/sunday-program",
  },
  // ── Drepung Loseling Institute of Texas (Westbury, SW Houston) ─────────────
  // Gelugpa Tibetan Buddhist center affiliated with Drepung Loseling Monastery.
  // Schedule from drepungloselinginstitute.org (Wix site, no iCal — seeded as recurring)
  {
    org_id: "drepung_loseling_texas", org_name: "Drepung Loseling Institute of Texas",
    title: "Thursday Morning Practice",
    days: ["Thursday"], time: { h: 7, m: 0 }, duration_min: 120,
    address: "11510 S Garden St", city: "Houston", state: "TX", neighborhood: "Westbury / Southwest Houston",
    lat: 29.6620, lng: -95.4908, tradition: "tibetan", location_type: "in_person",
    notes: "Weekly Thursday morning Tibetan Buddhist practice session, 7–9am. Gelugpa lineage (Drepung Loseling Monastery / His Holiness the 14th Dalai Lama). Includes meditation, prayers, and practice instruction. All are welcome; no experience necessary.",
    source_url: "https://www.drepungloselinginstitute.org", event_url: "https://www.drepungloselinginstitute.org/schedule",
  },
  {
    org_id: "drepung_loseling_texas", org_name: "Drepung Loseling Institute of Texas",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "11510 S Garden St", city: "Houston", state: "TX", neighborhood: "Westbury / Southwest Houston",
    lat: 29.6620, lng: -95.4908, tradition: "tibetan", location_type: "in_person",
    notes: "Sunday morning Tibetan Buddhist program, 10am–noon. Gelugpa lineage (Drepung Loseling Monastery). Meditation, teachings, and traditional practice. All welcome.",
    source_url: "https://www.drepungloselinginstitute.org", event_url: "https://www.drepungloselinginstitute.org/schedule",
  },
  {
    org_id: "drepung_loseling_texas", org_name: "Drepung Loseling Institute of Texas",
    title: "Sunday Afternoon Program",
    days: ["Sunday"], time: { h: 15, m: 0 }, duration_min: 240,
    address: "11510 S Garden St", city: "Houston", state: "TX", neighborhood: "Westbury / Southwest Houston",
    lat: 29.6620, lng: -95.4908, tradition: "tibetan", location_type: "in_person",
    notes: "Sunday afternoon Tibetan Buddhist program, 3–7pm. Gelugpa lineage (Drepung Loseling Monastery). Extended session with meditation, dharma teachings, and ritual practice. All welcome.",
    source_url: "https://www.drepungloselinginstitute.org", event_url: "https://www.drepungloselinginstitute.org/schedule",
  },

  // ── San Diego, CA ────────────────────────────────────────────────────────────
  // KMC San Diego — 3502 Adams Ave, Normal Heights. No iCal; schedule from meditateinsandiego.org.
  {
    org_id: "kmc_san_diego", org_name: "Kadampa Meditation Center San Diego",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 75,
    address: "3502 Adams Ave", city: "San Diego", state: "CA", neighborhood: "Normal Heights / North Park",
    lat: 32.7437, lng: -117.1381, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome, no experience needed.",
    source_url: "https://meditateinsandiego.org", event_url: "https://meditateinsandiego.org/events/",
  },
  {
    org_id: "kmc_san_diego", org_name: "Kadampa Meditation Center San Diego",
    title: "Monday Evening Meditation Class",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "3502 Adams Ave", city: "San Diego", state: "CA", neighborhood: "Normal Heights / North Park",
    lat: 32.7437, lng: -117.1381, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://meditateinsandiego.org", event_url: "https://meditateinsandiego.org/events/",
  },
  {
    org_id: "kmc_san_diego", org_name: "Kadampa Meditation Center San Diego",
    title: "Thursday Evening Meditation Class",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "3502 Adams Ave", city: "San Diego", state: "CA", neighborhood: "Normal Heights / North Park",
    lat: 32.7437, lng: -117.1381, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://meditateinsandiego.org", event_url: "https://meditateinsandiego.org/events/",
  },

  // ── Miami / South Florida, FL ───────────────────────────────────────────────
  // KMC Miami — Coral Gables (316 Miracle Mile). No iCal; schedule from meditationinmiami.org.
  {
    org_id: "kmc_miami", org_name: "Kadampa Meditation Center Miami",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "316 Miracle Mile", city: "Coral Gables", state: "FL", neighborhood: "Coral Gables / Downtown Miami",
    lat: 25.7474, lng: -80.2575, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome, no experience needed.",
    source_url: "https://meditationinmiami.org", event_url: "https://meditationinmiami.org/calendar/",
  },
  {
    org_id: "kmc_miami", org_name: "Kadampa Meditation Center Miami",
    title: "Monday Evening Meditation Class",
    days: ["Monday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "316 Miracle Mile", city: "Coral Gables", state: "FL", neighborhood: "Coral Gables / Downtown Miami",
    lat: 25.7474, lng: -80.2575, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://meditationinmiami.org", event_url: "https://meditationinmiami.org/calendar/",
  },
  {
    org_id: "kmc_miami", org_name: "Kadampa Meditation Center Miami",
    title: "Clase de Meditación del Martes (Español)",
    days: ["Tuesday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "316 Miracle Mile", city: "Coral Gables", state: "FL", neighborhood: "Coral Gables / Downtown Miami",
    lat: 25.7474, lng: -80.2575, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class taught entirely in Spanish. Meditación guiada + enseñanza del dharma. Todos son bienvenidos.",
    source_url: "https://meditationinmiami.org", event_url: "https://meditationinmiami.org/calendar/",
  },
  {
    org_id: "kmc_miami", org_name: "Kadampa Meditation Center Miami",
    title: "Thursday Evening Meditation Class",
    days: ["Thursday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "316 Miracle Mile", city: "Coral Gables", state: "FL", neighborhood: "Coral Gables / Downtown Miami",
    lat: 25.7474, lng: -80.2575, tradition: "tibetan", location_type: "in-person",
    notes: "NKT General Program class. Guided meditation + dharma teaching. All welcome.",
    source_url: "https://meditationinmiami.org", event_url: "https://meditationinmiami.org/calendar/",
  },
  {
    org_id: "kmc_miami", org_name: "Kadampa Meditation Center Miami",
    title: "Friday Lunchtime Meditation",
    days: ["Friday"], time: { h: 12, m: 15 }, duration_min: 30,
    address: "316 Miracle Mile", city: "Coral Gables", state: "FL", neighborhood: "Coral Gables / Downtown Miami",
    lat: 25.7474, lng: -80.2575, tradition: "tibetan", location_type: "in-person",
    notes: "Short lunchtime meditation session, 12:15–12:45pm. Free drop-in; no experience needed.",
    source_url: "https://meditationinmiami.org", event_url: "https://meditationinmiami.org/calendar/",
  },

  // ── Atlanta Soto Zen Center (ASZC) — 1167 Zonolite Pl NE, Suite C, Atlanta GA 30306
  // Squarespace site (no iCal). Schedule from aszc.org.
  {
    org_id: "aszc", org_name: "Atlanta Soto Zen Center",
    title: "Sunrise Sangha",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 6, m: 0 }, duration_min: 50,
    address: "1167 Zonolite Pl NE, Suite C", city: "Atlanta", state: "GA", neighborhood: "Morningside / Lenox",
    lat: 33.8060, lng: -84.3420, tradition: "zen", location_type: "hybrid",
    notes: "Daily morning zazen at 6am, hybrid in-person + Zoom. All experience levels welcome.",
    source_url: "https://www.aszc.org", event_url: "https://www.aszc.org/schedule",
  },
  {
    org_id: "aszc", org_name: "Atlanta Soto Zen Center",
    title: "Introduction to Zen Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1167 Zonolite Pl NE, Suite C", city: "Atlanta", state: "GA", neighborhood: "Morningside / Lenox",
    lat: 33.8060, lng: -84.3420, tradition: "zen", location_type: "in-person",
    notes: "Drop-in friendly evening zazen with instruction. 7–8:30pm in-person. No experience needed.",
    source_url: "https://www.aszc.org", event_url: "https://www.aszc.org/schedule",
  },
  {
    org_id: "aszc", org_name: "Atlanta Soto Zen Center",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 180,
    address: "1167 Zonolite Pl NE, Suite C", city: "Atlanta", state: "GA", neighborhood: "Morningside / Lenox",
    lat: 33.8060, lng: -84.3420, tradition: "zen", location_type: "hybrid",
    notes: "Sunday program 9am–noon: silent meditation (9–10:30am), chanting, and dharma talk. Hybrid.",
    source_url: "https://www.aszc.org", event_url: "https://www.aszc.org/schedule",
  },

  // ── Kadampa Meditation Center Georgia (KMC Georgia) — 741 Edgewood Ave NE, Atlanta GA 30307
  // Squarespace site (no iCal). Schedule from meditationingeorgia.org.
  {
    org_id: "kmc_georgia", org_name: "Kadampa Meditation Center Georgia",
    title: "Advice for a Happy Life",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 75,
    address: "741 Edgewood Ave NE", city: "Atlanta", state: "GA", neighborhood: "Inman Park / Old Fourth Ward",
    lat: 33.7565, lng: -84.3560, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + Buddhist wisdom on lasting happiness. Drop-in $15.",
    source_url: "https://www.meditationingeorgia.org", event_url: "https://www.meditationingeorgia.org/calendar",
  },
  {
    org_id: "kmc_georgia", org_name: "Kadampa Meditation Center Georgia",
    title: "Meditation for Beginners",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "741 Edgewood Ave NE", city: "Atlanta", state: "GA", neighborhood: "Inman Park / Old Fourth Ward",
    lat: 33.7565, lng: -84.3560, tradition: "tibetan", location_type: "in-person",
    notes: "Beginner-friendly drop-in meditation class. 7–8pm in-person. Drop-in $10.",
    source_url: "https://www.meditationingeorgia.org", event_url: "https://www.meditationingeorgia.org/calendar",
  },
  {
    org_id: "kmc_georgia", org_name: "Kadampa Meditation Center Georgia",
    title: "Modern Buddhism and Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "741 Edgewood Ave NE", city: "Atlanta", state: "GA", neighborhood: "Inman Park / Old Fourth Ward",
    lat: 33.7565, lng: -84.3560, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + dharma teaching on modern Buddhist topics. Drop-in $15.",
    source_url: "https://www.meditationingeorgia.org", event_url: "https://www.meditationingeorgia.org/calendar",
  },

  // ── Drepung Loseling Institute — 1781 Dresden Dr NE, Brookhaven, Atlanta GA 30319
  // Major Gelugpa Tibetan institution, partner of Emory CBCT. Resident monks.
  // Public sits: Sunday 11am Open Meditation (in-person + livestream).
  // Tuesday 7pm Public Talk series handled by static HTML scraper.
  {
    org_id: "drepung_loseling_atlanta", org_name: "Drepung Loseling Institute",
    title: "Sunday Meditation",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "1781 Dresden Dr NE", city: "Atlanta", state: "GA", neighborhood: "Brookhaven / Lynwood Hills",
    lat: 33.8505, lng: -84.3247, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly open meditation led by resident teacher. In-person at 1781 Dresden Dr NE + livestream. All welcome, no experience needed.",
    source_url: "https://www.drepung.org", event_url: "https://www.drepung.org/changing/calendar/current.htm",
  },

  // ── Philadelphia ────────────────────────────────────────────────────────────────────────
  // Phase 3 Philadelphia — added 2026-05-12.
  // Shambhala iCal (center=210) is down (522); seeding recurring sits instead.

  // ── Shambhala Meditation Center of Philadelphia — 2030 Sansom St, Center City, PA 19103
  // shambhala-koeln.de/ical.php?center=210 — returning 522 as of 2026-05-12. Monitor.
  // Schedule from philadelphia.shambhala.org: Sun 10am drop-in sit, Thu 6pm drop-in sit.
  {
    org_id: "shambhala_philadelphia", org_name: "Shambhala Meditation Center of Philadelphia",
    title: "Sunday Sitting Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "2030 Sansom St", city: "Philadelphia", state: "PA", neighborhood: "Center City West / Rittenhouse Square",
    lat: 39.9518, lng: -75.1748, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly drop-in sitting meditation. In-person. First Sunday of each month is extended: 9:30am–noon.",
    source_url: "https://philadelphia.shambhala.org", event_url: "https://philadelphia.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "shambhala_philadelphia", org_name: "Shambhala Meditation Center of Philadelphia",
    title: "Thursday Sitting Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "2030 Sansom St", city: "Philadelphia", state: "PA", neighborhood: "Center City West / Rittenhouse Square",
    lat: 39.9518, lng: -75.1748, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly drop-in sitting meditation. In-person.",
    source_url: "https://philadelphia.shambhala.org", event_url: "https://philadelphia.shambhala.org/monthly-calendar/",
  },

  // ── Kadampa Meditation Center Philadelphia — 47-49 N 2nd St, Old City, PA 19106
  // Wix site (meditationinphiladelphia.org) — no iCal. Schedule from website.
  // Very active daily program; seeding Mon/Wed/Thu evenings and Sunday morning.
  {
    org_id: "kadampa_philadelphia", org_name: "Kadampa Meditation Center Philadelphia",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 120,
    address: "47-49 N 2nd St", city: "Philadelphia", state: "PA", neighborhood: "Old City",
    lat: 39.9504, lng: -75.1431, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + Buddhist teachings. Drop-in welcome.",
    source_url: "https://www.meditationinphiladelphia.org", event_url: "https://www.meditationinphiladelphia.org/calendar",
  },
  {
    org_id: "kadampa_philadelphia", org_name: "Kadampa Meditation Center Philadelphia",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 120,
    address: "47-49 N 2nd St", city: "Philadelphia", state: "PA", neighborhood: "Old City",
    lat: 39.9504, lng: -75.1431, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + Buddhist teachings. Drop-in welcome.",
    source_url: "https://www.meditationinphiladelphia.org", event_url: "https://www.meditationinphiladelphia.org/calendar",
  },
  {
    org_id: "kadampa_philadelphia", org_name: "Kadampa Meditation Center Philadelphia",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 120,
    address: "47-49 N 2nd St", city: "Philadelphia", state: "PA", neighborhood: "Old City",
    lat: 39.9504, lng: -75.1431, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + Buddhist teachings. Drop-in welcome.",
    source_url: "https://www.meditationinphiladelphia.org", event_url: "https://www.meditationinphiladelphia.org/calendar",
  },
  {
    org_id: "kadampa_philadelphia", org_name: "Kadampa Meditation Center Philadelphia",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "47-49 N 2nd St", city: "Philadelphia", state: "PA", neighborhood: "Old City",
    lat: 39.9504, lng: -75.1431, tradition: "tibetan", location_type: "in-person",
    notes: "General Program class. Guided meditation + Buddhist teachings. Drop-in welcome.",
    source_url: "https://www.meditationinphiladelphia.org", event_url: "https://www.meditationinphiladelphia.org/calendar",
  },

  // ── Zen Center of Philadelphia — 4904 Cedar Ave, West Philadelphia, PA 19143
  // Ordinary Mind Zen School (Charlotte Joko Beck lineage). No public iCal.
  // Google Calendar embedded via Simple Calendar WP plugin; calendar ID not extractable.
  // Schedule from zencenterphiladelphia.net: Sun 10am (hybrid), Wed 7pm (hybrid).
  {
    org_id: "zen_center_philadelphia", org_name: "Zen Center of Philadelphia",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "4904 Cedar Ave", city: "Philadelphia", state: "PA", neighborhood: "Cedar Park / West Philadelphia",
    lat: 39.9476, lng: -75.2277, tradition: "zen", location_type: "hybrid",
    notes: "Weekly zazen and dharma talk. Hybrid in-person + Zoom. Drop-in welcome; sliding scale/donation.",
    source_url: "https://www.zencenterphiladelphia.net", event_url: "https://www.zencenterphiladelphia.net/zcp-calendar/",
  },
  {
    org_id: "zen_center_philadelphia", org_name: "Zen Center of Philadelphia",
    title: "Wednesday Evening Sitting",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "4904 Cedar Ave", city: "Philadelphia", state: "PA", neighborhood: "Cedar Park / West Philadelphia",
    lat: 39.9476, lng: -75.2277, tradition: "zen", location_type: "hybrid",
    notes: "Weekly zazen. Hybrid in-person + Zoom. Drop-in welcome; donation-based.",
    source_url: "https://www.zencenterphiladelphia.net", event_url: "https://www.zencenterphiladelphia.net/zcp-calendar/",
  },

  // ── Chenrezig Tibetan Buddhist Center — 954 N Marshall St, Northern Liberties, PA 19123
  // Founded 1989 by Lama Losang Samten (Namgyal Monastery lineage). Non-sectarian Tibetan.
  // Wix site (tibetanbuddhist.org) — no iCal. Schedule from website.
  {
    org_id: "chenrezig_philadelphia", org_name: "Chenrezig Tibetan Buddhist Center",
    title: "Sunday Sangha",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "954 N Marshall St", city: "Philadelphia", state: "PA", neighborhood: "Northern Liberties / Callowhill",
    lat: 39.9633, lng: -75.1504, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly gathering: guided meditation, teachings, and community. Hybrid in-person + Zoom. Center opens 9am for self-guided practice. Drop-in welcome.",
    source_url: "https://www.tibetanbuddhist.org", event_url: "https://www.tibetanbuddhist.org/calendar",
  },
  {
    org_id: "chenrezig_philadelphia", org_name: "Chenrezig Tibetan Buddhist Center",
    title: "Thursday Green Tara Puja",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "954 N Marshall St", city: "Philadelphia", state: "PA", neighborhood: "Northern Liberties / Callowhill",
    lat: 39.9633, lng: -75.1504, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Tibetan Buddhist puja ceremony. In-person. Lama Losang Samten lineage. Drop-in welcome.",
    source_url: "https://www.tibetanbuddhist.org", event_url: "https://www.tibetanbuddhist.org/calendar",
  },

  // ── Chaiya Meditation Monastery — 7925 Virtue Ct, Las Vegas, NV 89113
  // Theravada (Burmese lineage). Daily public meditation, free, drop-in. Also on Zoom.
  // 4 daily sessions: 9am, 11am, 2pm, 5pm. Seeding 3 most accessible.
  {
    org_id: "chaiya_las_vegas", org_name: "Chaiya Meditation Monastery",
    title: "Morning Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 9, m: 0 }, duration_min: 60,
    address: "7925 Virtue Ct", city: "Las Vegas", state: "NV", neighborhood: "Enterprise / Southwest Las Vegas",
    lat: 36.0602, lng: -115.2246, tradition: "theravada", location_type: "in-person",
    notes: "Daily morning meditation. Free, drop-in. Also on Zoom (ID: 568 279 3041, passcode: Cmm45678).",
    source_url: "https://chaiyacmm.org", event_url: "https://chaiyacmm.org/events",
  },
  {
    org_id: "chaiya_las_vegas", org_name: "Chaiya Meditation Monastery",
    title: "Afternoon Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 14, m: 0 }, duration_min: 60,
    address: "7925 Virtue Ct", city: "Las Vegas", state: "NV", neighborhood: "Enterprise / Southwest Las Vegas",
    lat: 36.0602, lng: -115.2246, tradition: "theravada", location_type: "in-person",
    notes: "Daily afternoon meditation. Free, drop-in. Also on Zoom (ID: 568 279 3041, passcode: Cmm45678).",
    source_url: "https://chaiyacmm.org", event_url: "https://chaiyacmm.org/events",
  },
  {
    org_id: "chaiya_las_vegas", org_name: "Chaiya Meditation Monastery",
    title: "Evening Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    time: { h: 17, m: 0 }, duration_min: 75,
    address: "7925 Virtue Ct", city: "Las Vegas", state: "NV", neighborhood: "Enterprise / Southwest Las Vegas",
    lat: 36.0602, lng: -115.2246, tradition: "theravada", location_type: "in-person",
    notes: "Daily evening meditation. Free, drop-in. Also on Zoom (ID: 568 279 3041, passcode: Cmm45678).",
    source_url: "https://chaiyacmm.org", event_url: "https://chaiyacmm.org/events",
  },

  // ── Zen Center of Las Vegas — 7925 Virtue Ct, Las Vegas, NV 89113
  // Kwan Um School of Zen (Seung Sahn lineage). Teacher: Zen Master Ji Haeng.
  // Same campus as Chaiya Meditation Monastery.
  {
    org_id: "zen_center_las_vegas", org_name: "Zen Center of Las Vegas",
    title: "Sunday Zen Sitting",
    days: ["Sunday"], time: { h: 13, m: 0 }, duration_min: 90,
    address: "7925 Virtue Ct", city: "Las Vegas", state: "NV", neighborhood: "Enterprise / Southwest Las Vegas",
    lat: 36.0602, lng: -115.2246, tradition: "zen", location_type: "in-person",
    notes: "Weekly public Zen sitting. All levels welcome. Donation-based. Teacher: Zen Master Ji Haeng.",
    source_url: "https://zenlasvegas.com", event_url: "https://zenlasvegas.com/practice-schedule/",
  },
  {
    org_id: "zen_center_las_vegas", org_name: "Zen Center of Las Vegas",
    title: "Beginners Introduction to Zen",
    days: ["Sunday"], time: { h: 12, m: 0 }, duration_min: 60,
    week_of_month: 1,
    address: "7925 Virtue Ct", city: "Las Vegas", state: "NV", neighborhood: "Enterprise / Southwest Las Vegas",
    lat: 36.0602, lng: -115.2246, tradition: "zen", location_type: "in-person",
    notes: "First Sunday of each month. Free introduction to Zen practice. No experience needed.",
    source_url: "https://zenlasvegas.com", event_url: "https://zenlasvegas.com/practice-schedule/",
  },

  // ── Diamond Way Buddhist Center Las Vegas — 3743 N Rosecrest Circle, Las Vegas, NV 89121
  // Karma Kagyu Tibetan Buddhism (Lama Ole Nydahl). East Las Vegas.
  {
    org_id: "diamond_way_las_vegas", org_name: "Diamond Way Buddhist Center Las Vegas",
    title: "Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3743 N Rosecrest Circle", city: "Las Vegas", state: "NV", neighborhood: "East Las Vegas",
    lat: 36.1448, lng: -115.0803, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Karma Kagyu meditation. Drop-in welcome. No experience needed. First Tuesday: Open House + Buddhism intro.",
    source_url: "https://diamondway.org/lasvegas/", event_url: "https://diamondway.org/lasvegas/",
  },

  // ── Nevada Buddhist Temple — 2040 Abels Lane, North Las Vegas, NV 89115
  // Sri Lankan Theravada. Resident monk: Bhante Deepananda. Free, all welcome.
  {
    org_id: "nevada_buddhist_temple", org_name: "Nevada Buddhist Temple",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2040 Abels Lane", city: "North Las Vegas", state: "NV", neighborhood: "North Las Vegas",
    lat: 36.2103, lng: -115.1214, tradition: "theravada", location_type: "in-person",
    notes: "Weekly in-person meditation with Bhante Deepananda. Free, open to all.",
    source_url: "https://www.nevadabuddhisttemple.org", event_url: "https://www.nevadabuddhisttemple.org",
  },
  {
    org_id: "nevada_buddhist_temple", org_name: "Nevada Buddhist Temple",
    title: "Online Evening Meditation & Chanting",
    days: ["Monday","Tuesday","Thursday","Saturday","Sunday"],
    time: { h: 19, m: 30 }, duration_min: 60,
    address: "2040 Abels Lane", city: "North Las Vegas", state: "NV", neighborhood: "North Las Vegas",
    lat: 36.2103, lng: -115.1214, tradition: "theravada", location_type: "online",
    notes: "Daily online meditation and chanting via Zoom (except Wednesday and Friday). Free, open to all.",
    source_url: "https://www.nevadabuddhisttemple.org", event_url: "https://www.nevadabuddhisttemple.org",
  },

  // ── Nashville, TN — Phase 3 (heartbeat 27)

  // ── One Dharma Nashville — 530 26th Ave N, Nashville, TN 37209
  // Insight Meditation / Vipassana. Teacher: Lisa Ernst. Germantown/Midtown.
  {
    org_id: "one_dharma_nashville", org_name: "One Dharma Nashville",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "530 26th Ave N", city: "Nashville", state: "TN", neighborhood: "Germantown / Midtown",
    lat: 36.1650, lng: -86.8149, tradition: "theravada", location_type: "hybrid",
    notes: "Guided meditation, dharma talk, discussion. In-person + Zoom. All levels welcome. Suggested donation $10-$15.",
    source_url: "https://onedharmanashville.com", event_url: "https://onedharmanashville.com/events/",
  },

  // ── Wild Heart Meditation Center — 3123 Gallatin Pike, Nashville, TN 37216
  // Secular / multi-tradition. East Nashville, co-located with Nashville Zen Center.
  // Dharma Punx / Against the Stream lineage. Drop-in, by donation.
  {
    org_id: "wild_heart_meditation", org_name: "Wild Heart Meditation Center",
    title: "Wednesday Dharma & Discussion",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3123 Gallatin Pike", city: "Nashville", state: "TN", neighborhood: "East Nashville",
    lat: 36.2038, lng: -86.7178, tradition: "theravada", location_type: "in-person",
    notes: "Dharma talk and group discussion following meditation. Drop-in, by donation.",
    source_url: "https://www.wildheartmeditationcenter.org", event_url: "https://www.wildheartmeditationcenter.org/weeklyprogramming",
  },
  {
    org_id: "wild_heart_meditation", org_name: "Wild Heart Meditation Center",
    title: "Friday Dharma & Discussion",
    days: ["Friday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3123 Gallatin Pike", city: "Nashville", state: "TN", neighborhood: "East Nashville",
    lat: 36.2038, lng: -86.7178, tradition: "theravada", location_type: "in-person",
    notes: "Dharma talk and group discussion following meditation. Drop-in, by donation.",
    source_url: "https://www.wildheartmeditationcenter.org", event_url: "https://www.wildheartmeditationcenter.org/weeklyprogramming",
  },
  {
    org_id: "wild_heart_meditation", org_name: "Wild Heart Meditation Center",
    title: "Sunday Dharma & Discussion",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "3123 Gallatin Pike", city: "Nashville", state: "TN", neighborhood: "East Nashville",
    lat: 36.2038, lng: -86.7178, tradition: "theravada", location_type: "in-person",
    notes: "Morning dharma talk and discussion. Rotating format by Sunday of month. Drop-in, by donation.",
    source_url: "https://www.wildheartmeditationcenter.org", event_url: "https://www.wildheartmeditationcenter.org/weeklyprogramming",
  },

  // ── Nashville Zen Center — 3123 Gallatin Pike, Nashville, TN 37216
  // Soto Zen (Silent Thunder Order, lineage of Zengaku Soyu Matsuoka).
  // Co-located with Wild Heart Meditation Center.
  {
    org_id: "nashville_zen_center", org_name: "Nashville Zen Center",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3123 Gallatin Pike", city: "Nashville", state: "TN", neighborhood: "East Nashville",
    lat: 36.2038, lng: -86.7178, tradition: "zen", location_type: "in-person",
    notes: "Zazen + instruction. Newcomers arrive at 6:30pm for orientation. Open to all.",
    source_url: "https://nashvillezencenter.org", event_url: "https://nashvillezencenter.org",
  },
  {
    org_id: "nashville_zen_center", org_name: "Nashville Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "3123 Gallatin Pike", city: "Nashville", state: "TN", neighborhood: "East Nashville",
    lat: 36.2038, lng: -86.7178, tradition: "zen", location_type: "in-person",
    notes: "Early morning zazen. Open to all, drop-in welcome.",
    source_url: "https://nashvillezencenter.org", event_url: "https://nashvillezencenter.org",
  },

  // ── Padmasambhava Buddhist Center of Tennessee — 419 East Iris Drive, Nashville, TN 37204
  // Tibetan (Nyingma/Dzogchen). PBC network, founded 1990. 12South neighborhood.
  {
    org_id: "pbc_tennessee", org_name: "Padmasambhava Buddhist Center of Tennessee",
    title: "Sunday Calm Abiding Meditation",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "419 East Iris Drive", city: "Nashville", state: "TN", neighborhood: "12South / Waverly-Belmont",
    lat: 36.1388, lng: -86.7903, tradition: "tibetan", location_type: "in-person",
    notes: "Shamatha / calm abiding meditation open to all. No Buddhist background required. Free.",
    source_url: "https://www.pbc-tn.org", event_url: "https://www.pbc-tn.org/schedule-1",
  },

  // ── Detroit / SE Michigan ────────────────────────────────────────────────

  // ── Detroit Zen Center — 3030 Casmere St, Hamtramck, MI 48212
  // Korean Zen (Chogye Order / Sudeok-sa lineage). Founded 1990 by Abbot Hwalson Sunim.
  {
    org_id: "detroit_zen_center", org_name: "Detroit Zen Center",
    title: "Sunday Zen Workshop",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "3030 Casmere St", city: "Hamtramck", state: "MI", neighborhood: "Hamtramck (Detroit metro)",
    lat: 42.3936, lng: -83.0566, tradition: "zen", location_type: "in-person",
    notes: "Guided meditation, dharma talk, and tea. Drop-in welcome, all levels. By donation. First Sunday is Beginners Workshop & Brunch (9am–12pm).",
    source_url: "https://www.detroitzencenter.org", event_url: "https://www.detroitzencenter.org/events-registration",
  },

  // ── Still Point Zen Buddhist Temple — 4345 Trumbull Ave, Detroit, MI 48208
  // Korean Zen (Samu Sunim lineage). Founded by P'arang Geri Larkin; teacher Koho Vince Anila.
  {
    org_id: "still_point_zen_detroit", org_name: "Still Point Zen Buddhist Temple",
    title: "Sunday Service",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 180,
    address: "4345 Trumbull Ave", city: "Detroit", state: "MI", neighborhood: "Corktown / Woodbridge",
    lat: 42.3527, lng: -83.0731, tradition: "zen", location_type: "in-person",
    notes: "Zazen, chanting, and dharma talk. In-person and livestreamed. Free, open to all.",
    source_url: "https://www.stillpointzenbuddhisttemple.org", event_url: "https://www.stillpointzenbuddhisttemple.org",
  },
  {
    org_id: "still_point_zen_detroit", org_name: "Still Point Zen Buddhist Temple",
    title: "Saturday Service",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "4345 Trumbull Ave", city: "Detroit", state: "MI", neighborhood: "Corktown / Woodbridge",
    lat: 42.3527, lng: -83.0731, tradition: "zen", location_type: "in-person",
    notes: "Weekly Saturday service. In-person with livestream. Free, open to all.",
    source_url: "https://www.stillpointzenbuddhisttemple.org", event_url: "https://www.stillpointzenbuddhisttemple.org",
  },

  // ── Field Temple — 5333 Elmwood Ave, Detroit, MI 48211
  // Zen (Korean tradition). Outdoor garden sittings.
  {
    org_id: "field_temple_detroit", org_name: "Field Temple",
    title: "Sunday Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "5333 Elmwood Ave", city: "Detroit", state: "MI", neighborhood: "Poletown East",
    lat: 42.3699, lng: -83.0431, tradition: "zen", location_type: "in-person",
    notes: "Two 20-min zazen periods, three-refuges chanting, dharma talk, and tea. Held in the garden or under trees. Free.",
    source_url: "https://fieldtemple.org", event_url: "https://fieldtemple.org",
  },

  // ── Dharma Gate Zen Center — 360 East Maple Suite K, Troy, MI 48083
  // Soto Zen. Troy is a Detroit northern suburb.
  {
    org_id: "dharma_gate_zen_troy", org_name: "Dharma Gate Zen Center",
    title: "Sunday Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "360 East Maple Suite K", city: "Troy", state: "MI", neighborhood: "Troy (Detroit suburb)",
    lat: 42.5798, lng: -83.1446, tradition: "zen", location_type: "in-person",
    notes: "20-minute zazen and dharma talk. Beginners welcome; visitor guide available on website. Free.",
    source_url: "https://dharmagatezen.org", event_url: "https://dharmagatezen.org/calendar/",
  },

  // ── Baltimore, MD ────────────────────────────────────────────────────────

  // ── Baltimore Shambhala Centre — 33 W 33rd St (YMCA), Baltimore, MD 21218
  // Shambhala / Tibetan. Biweekly in-person + Zoom. Shambhala iCal server down.
  {
    org_id: "baltimore_shambhala", org_name: "Baltimore Shambhala Centre",
    title: "Meditation@33rd",
    days: ["Saturday"], week_of_month: 2,
    time: { h: 9, m: 0 }, duration_min: 60,
    address: "33 W 33rd St", city: "Baltimore", state: "MD", neighborhood: "Charles Village (33rd Street YMCA)",
    lat: 39.3277, lng: -76.6093, tradition: "tibetan", location_type: "hybrid",
    notes: "In-person and Zoom. Open to all levels, no experience needed. Free. 2nd Saturday of the month.",
    source_url: "https://baltimore.shambhala.org", event_url: "https://baltimore.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "baltimore_shambhala", org_name: "Baltimore Shambhala Centre",
    title: "Meditation@33rd",
    days: ["Saturday"], week_of_month: 4,
    time: { h: 9, m: 0 }, duration_min: 60,
    address: "33 W 33rd St", city: "Baltimore", state: "MD", neighborhood: "Charles Village (33rd Street YMCA)",
    lat: 39.3277, lng: -76.6093, tradition: "tibetan", location_type: "hybrid",
    notes: "In-person and Zoom. Open to all levels, no experience needed. Free. 4th Saturday of the month.",
    source_url: "https://baltimore.shambhala.org", event_url: "https://baltimore.shambhala.org/ongoing-offerings/",
  },

  // ── KMC Maryland — 901 Dartmouth Road, Baltimore, MD 21212 (Roland Park)
  // New Kadampa Tradition (Tibetan/Gelug). Squarespace site, no iCal.
  {
    org_id: "kmc_maryland", org_name: "Kadampa Meditation Center Maryland",
    title: "Meditations for Modern Life",
    days: ["Wednesday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "901 Dartmouth Road", city: "Baltimore", state: "MD", neighborhood: "Roland Park",
    lat: 39.3562, lng: -76.6383, tradition: "tibetan", location_type: "in-person",
    notes: "Drop-in class: guided meditation with Buddhist teaching. No experience needed. First class free, $12 thereafter.",
    source_url: "https://www.meditationmd.org", event_url: "https://www.meditationmd.org/events-calendar",
  },
  {
    org_id: "kmc_maryland", org_name: "Kadampa Meditation Center Maryland",
    title: "Meditations for World Peace",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "901 Dartmouth Road", city: "Baltimore", state: "MD", neighborhood: "Roland Park",
    lat: 39.3562, lng: -76.6383, tradition: "tibetan", location_type: "in-person",
    notes: "Evening guided meditation class focused on developing peace of mind and compassion. First class free, $12 thereafter.",
    source_url: "https://www.meditationmd.org", event_url: "https://www.meditationmd.org/events-calendar",
  },
  {
    org_id: "kmc_maryland", org_name: "Kadampa Meditation Center Maryland",
    title: "Meditations for Modern Life",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "901 Dartmouth Road", city: "Baltimore", state: "MD", neighborhood: "Roland Park",
    lat: 39.3562, lng: -76.6383, tradition: "tibetan", location_type: "in-person",
    notes: "Drop-in class: guided meditation with Buddhist teaching. No experience needed. First class free, $12 thereafter.",
    source_url: "https://www.meditationmd.org", event_url: "https://www.meditationmd.org/events-calendar",
  },
  {
    org_id: "kmc_maryland", org_name: "Kadampa Meditation Center Maryland",
    title: "Meditations for Modern Life",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 75,
    address: "901 Dartmouth Road", city: "Baltimore", state: "MD", neighborhood: "Roland Park",
    lat: 39.3562, lng: -76.6383, tradition: "tibetan", location_type: "in-person",
    notes: "Drop-in class: guided meditation with Buddhist teaching. No experience needed. First class free, $12 thereafter.",
    source_url: "https://www.meditationmd.org", event_url: "https://www.meditationmd.org/events-calendar",
  },

  // ── KMC Maryland Canton — 1025 S Potomac St, Baltimore, MD 21224
  {
    org_id: "kmc_maryland_canton", org_name: "Kadampa Meditation Center Maryland — Canton",
    title: "Meditations for Modern Life",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1025 S Potomac St", city: "Baltimore", state: "MD", neighborhood: "Canton",
    lat: 39.2848, lng: -76.5758, tradition: "tibetan", location_type: "in-person",
    notes: "Drop-in meditation class at the Canton branch (Church on the Square). No experience needed. First class free, $12 thereafter.",
    source_url: "https://www.meditationmd.org", event_url: "https://www.meditationmd.org/events-calendar",
  },

  // ── Baltimore Dharma Group — 3107 N Charles St (Homewood Friends Meeting), Baltimore MD 21218
  // Lay Soto Zen, shikantaza style. Wix site, no iCal.
  {
    org_id: "baltimore_dharma_group", org_name: "Baltimore Dharma Group",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 90,
    address: "3107 N Charles St", city: "Baltimore", state: "MD", neighborhood: "Guilford / Charles Village (Homewood Friends Meeting)",
    lat: 39.3262, lng: -76.6202, tradition: "zen", location_type: "in-person",
    notes: "Two 30-minute zazen periods with kinhin (walking meditation). Arrive by 7:55am. All levels welcome; free.",
    source_url: "https://www.baltimoredharmagroup.org", event_url: "https://www.baltimoredharmagroup.org/schedule",
  },
  {
    org_id: "baltimore_dharma_group", org_name: "Baltimore Dharma Group",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3107 N Charles St", city: "Baltimore", state: "MD", neighborhood: "Guilford / Charles Village (Homewood Friends Meeting)",
    lat: 39.3262, lng: -76.6202, tradition: "zen", location_type: "in-person",
    notes: "Alternates between open zazen (two 30-min periods + kinhin) and dharma class (30-min sit + dharma discussion). All levels welcome; free.",
    source_url: "https://www.baltimoredharmagroup.org", event_url: "https://www.baltimoredharmagroup.org/schedule",
  },

  // ── Sacramento, CA ────────────────────────────────────────────────────────

  // ── Sacramento Insight Meditation (SIM) — 3111 Wissemann Dr, Sacramento CA 95826
  // Theravada/Vipassana. iCal blocked by Incapsula; seeded as recurring.
  {
    org_id: "sacramento_insight_meditation", org_name: "Sacramento Insight Meditation",
    title: "Meditation and Dharma Talk",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3111 Wissemann Drive", city: "Sacramento", state: "CA", neighborhood: "South Sacramento (Sacramento Dharma Center)",
    lat: 38.5516, lng: -121.3810, tradition: "theravada", location_type: "hybrid",
    notes: "Weekly Thursday evening sit: guided meditation, dharma talk, and discussion. Drop-in, all levels welcome. Dana-based.",
    source_url: "https://sactoinsight.org", event_url: "https://sactoinsight.org/activities/practice-opportunities/sitting-groups/",
  },
  {
    org_id: "sacramento_insight_meditation", org_name: "Sacramento Insight Meditation",
    title: "Dharma Recovery Sangha",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "3111 Wissemann Drive", city: "Sacramento", state: "CA", neighborhood: "South Sacramento (Sacramento Dharma Center)",
    lat: 38.5516, lng: -121.3810, tradition: "theravada", location_type: "in-person",
    identity_focus: "recovery",
    notes: "Meditation and community for people seeking recovery from addiction. Open to all. In-person only. Dana-based.",
    source_url: "https://sactoinsight.org", event_url: "https://sactoinsight.org/activities/practice-opportunities/sitting-groups/",
  },

  // ── Pittsburgh, PA ────────────────────────────────────────────────────────

  // ── Stillpoint Zen — 137 41st St, Lawrenceville, Pittsburgh, PA 15201
  // Lay Zen community. WordPress site, no iCal. Drop-in, free.
  {
    org_id: "stillpoint_zen_pittsburgh", org_name: "Stillpoint — A Pittsburgh Zen Community",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 70,
    address: "137 41st St", city: "Pittsburgh", state: "PA", neighborhood: "Lawrenceville",
    lat: 40.4646, lng: -79.9644, tradition: "zen", location_type: "in-person",
    notes: "Drop-in zazen. Newcomers welcome; private intro to zazen available on request. No experience needed. Free, donation welcome.",
    source_url: "https://www.stillpointzen.org", event_url: "https://www.stillpointzen.org",
  },
  {
    org_id: "stillpoint_zen_pittsburgh", org_name: "Stillpoint — A Pittsburgh Zen Community",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "137 41st St", city: "Pittsburgh", state: "PA", neighborhood: "Lawrenceville",
    lat: 40.4646, lng: -79.9644, tradition: "zen", location_type: "in-person",
    notes: "Drop-in zazen. Newcomers welcome; private intro to zazen available on request. No experience needed. Free, donation welcome.",
    source_url: "https://www.stillpointzen.org", event_url: "https://www.stillpointzen.org",
  },

  // ── Pittsburgh Buddhist Center — 58 QSI Lane, Allison Park, PA 15101
  // Theravada; resident Burmese monks. No iCal. Free.
  {
    org_id: "pittsburgh_buddhist_center", org_name: "Pittsburgh Buddhist Center",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 150,
    address: "58 QSI Lane", city: "Allison Park", state: "PA", neighborhood: "Allison Park (Hampton Township)",
    lat: 40.5760, lng: -79.9576, tradition: "theravada", location_type: "in-person",
    notes: "Led by resident Burmese monks. Beginners arrive 6:30pm for private instruction. Monks available for dharma conversation after sit. Free.",
    source_url: "https://www.pittsburghbuddhistcenter.org", event_url: "https://www.pittsburghbuddhistcenter.org/weekly-meditation-programs/",
  },

  // ── Pittsburgh Buddhist Center Oakmont — 700 Allegheny River Blvd, Oakmont, PA 15139
  {
    org_id: "pittsburgh_buddhist_center_oakmont", org_name: "Pittsburgh Buddhist Center — Oakmont",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "700 Allegheny River Blvd", city: "Oakmont", state: "PA", neighborhood: "Oakmont Carnegie Library",
    lat: 40.5209, lng: -79.8362, tradition: "theravada", location_type: "in-person",
    notes: "Outreach sit at Oakmont Carnegie Library. Led by resident monks from Pittsburgh Buddhist Center. Free and open to all.",
    source_url: "https://www.pittsburghbuddhistcenter.org", event_url: "https://www.pittsburghbuddhistcenter.org/weekly-meditation-programs/",
  },

  // ── Olmo Ling Bon Center — 1101 Greenfield Ave, Pittsburgh, PA 15217
  // Tibetan Bon (pre-Buddhist). Dzogchen Practice Group: 1st & 3rd Sundays, in-person + Zoom.
  {
    org_id: "olmo_ling_pittsburgh", org_name: "Olmo Ling Bon Center and Institute",
    title: "Dzogchen Practice Group",
    days: ["Sunday"], week_of_month: 1,
    time: { h: 16, m: 0 }, duration_min: 120,
    address: "1101 Greenfield Ave", city: "Pittsburgh", state: "PA", neighborhood: "Greenfield",
    lat: 40.4180, lng: -79.9449, tradition: "tibetan", location_type: "hybrid",
    notes: "Guided Dzogchen meditation practice. In-person + Zoom. Free and open to all. 1st Sunday of the month. Tibetan Bon tradition.",
    source_url: "https://www.olmoling.org", event_url: "https://www.olmoling.org/events/",
  },
  {
    org_id: "olmo_ling_pittsburgh", org_name: "Olmo Ling Bon Center and Institute",
    title: "Dzogchen Practice Group",
    days: ["Sunday"], week_of_month: 3,
    time: { h: 16, m: 0 }, duration_min: 120,
    address: "1101 Greenfield Ave", city: "Pittsburgh", state: "PA", neighborhood: "Greenfield",
    lat: 40.4180, lng: -79.9449, tradition: "tibetan", location_type: "hybrid",
    notes: "Guided Dzogchen meditation practice. In-person + Zoom. Free and open to all. 3rd Sunday of the month. Tibetan Bon tradition.",
    source_url: "https://www.olmoling.org", event_url: "https://www.olmoling.org/events/",
  },

  // ── Three Rivers Tibetan Cultural Center — 1660 Lincoln Way, White Oak, PA 15131
  // Drikung Kagyu. Resident teachers. ~12 miles SE of Pittsburgh. Hybrid in-person + Zoom.
  {
    org_id: "three_rivers_tibetan_pittsburgh", org_name: "Three Rivers Tibetan Cultural Center",
    title: "Wednesday Evening Practice",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1660 Lincoln Way", city: "White Oak", state: "PA", neighborhood: "White Oak (SE Pittsburgh metro)",
    lat: 40.3407, lng: -79.8289, tradition: "tibetan", location_type: "hybrid",
    notes: "Rotating practices: Chenrezig, Manjushri, Medicine Buddha, and Green Tara (schedule distributed via email). Hybrid in-person + Zoom. All levels welcome; free.",
    source_url: "https://www.threeriverstibetancc.org", event_url: "https://www.threeriverstibetancc.org/schedule/",
  },
  {
    org_id: "three_rivers_tibetan_pittsburgh", org_name: "Three Rivers Tibetan Cultural Center",
    title: "Sunday Vajrasattva Practice",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "1660 Lincoln Way", city: "White Oak", state: "PA", neighborhood: "White Oak (SE Pittsburgh metro)",
    lat: 40.3407, lng: -79.8289, tradition: "tibetan", location_type: "hybrid",
    notes: "Vajrasattva purification practice. Hybrid in-person + Zoom. All levels welcome; free. Drikung Kagyu lineage.",
    source_url: "https://www.threeriverstibetancc.org", event_url: "https://www.threeriverstibetancc.org/schedule/",
  },

  // ── Ann Arbor, MI ───────────────────────────────────────────────────────

  // ── Insight Meditation Ann Arbor — 180 Little Lake Dr #1, Ann Arbor, MI 48103
  // Theravada/Insight. No iCal. Sun in-person + Sat/weekday Zoom sits.
  {
    org_id: "insight_meditation_ann_arbor", org_name: "Insight Meditation Ann Arbor",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "180 Little Lake Drive, Suite 1", city: "Ann Arbor", state: "MI", neighborhood: "West Ann Arbor (near Westgate)",
    lat: 42.2810, lng: -83.7912, tradition: "theravada", location_type: "in-person",
    notes: "45-minute sit followed by dharma talk. Drop-in welcome; no experience required. Free and donation-based.",
    source_url: "https://insightmeditationannarbor.org", event_url: "https://insightmeditationannarbor.org/regular-sittings/",
  },
  {
    org_id: "insight_meditation_ann_arbor", org_name: "Insight Meditation Ann Arbor",
    title: "Saturday Morning Meditation (Online)",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "", city: "Ann Arbor", state: "MI", neighborhood: "Online (Zoom)",
    lat: 42.2810, lng: -83.7912, tradition: "theravada", location_type: "online",
    notes: "Weekly online sit via Zoom. No experience required. Free.",
    source_url: "https://insightmeditationannarbor.org", event_url: "https://insightmeditationannarbor.org/regular-sittings/",
  },

  // ── Zen Buddhist Temple Ann Arbor — 1214 Packard St, Ann Arbor, MI 48104
  // Korean Zen (Son Buddhism). Sunday service in-person + livestreamed.
  {
    org_id: "zen_buddhist_temple_ann_arbor", org_name: "Zen Buddhist Temple — Ann Arbor",
    title: "Sunday Public Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "1214 Packard Street", city: "Ann Arbor", state: "MI", neighborhood: "Burns Park (near UMich campus)",
    lat: 42.2631, lng: -83.7423, tradition: "zen", location_type: "in-person",
    notes: "Korean Zen (Son Buddhism) Sunday service: meditation, dharma talk, ceremonies. In-person + livestreamed. Drop-in welcome. Free.",
    source_url: "https://www.zenbuddhisttemple.org/annarbor", event_url: "https://www.zenbuddhisttemple.org/annarbor",
  },

  // ── Jewel Heart — 1129 Oak Valley Drive, Ann Arbor, MI 48108
  // Tibetan Buddhist (Gelugpa). Free weekly community meditation Tuesdays.
  // Special events via Google Calendar iCal (wired into coordinator + abraxis).
  {
    org_id: "jewel_heart_ann_arbor", org_name: "Jewel Heart",
    title: "Community Meditation",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 45,
    address: "1129 Oak Valley Drive", city: "Ann Arbor", state: "MI", neighborhood: "Southeast Ann Arbor",
    lat: 42.2209, lng: -83.6972, tradition: "tibetan", location_type: "in-person",
    notes: "Free weekly community meditation open to all. Tibetan Buddhist (Gelugpa/Mahayana). No experience required.",
    source_url: "https://www.jewelheart.org", event_url: "https://www.jewelheart.org/jewel-heart-calendar/",
  },

  // ── St. Louis, MO ───────────────────────────────────────────────────────

  // ── Sunday Sangha St. Louis — Brentwood, MO
  // Theravada/Insight. No iCal. Sunday hybrid sit.
  // Confluence Zen Center zazen sits come from iCal feed (coordinator + abraxis).
  {
    org_id: "sunday_sangha_stl", org_name: "Sunday Sangha St. Louis",
    title: "Sunday Meditation",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "", city: "Brentwood", state: "MO", neighborhood: "Brentwood (St. Louis suburb)",
    lat: 38.6107, lng: -90.3494, tradition: "theravada", location_type: "hybrid",
    notes: "Insight Meditation community. ~40 min silent sit, brief instruction, dharma sharing, open discussion. All backgrounds welcome. Free (cash donations for space rental). Location + Zoom link provided via email list at sundaysangha-stl.org.",
    source_url: "https://sundaysangha-stl.org", event_url: "https://sundaysangha-stl.org",
  },

  // ── Center for Pragmatic Buddhism STL — 5007 Waterman Blvd, St. Louis, MO 63108
  // Chan/Zen/Pragmatist. Weekly Thursday sit at First Unitarian Church.
  {
    org_id: "center_pragmatic_buddhism_stl", org_name: "Center for Pragmatic Buddhism — St. Louis",
    title: "Weekly Practice",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "5007 Waterman Boulevard", city: "St. Louis", state: "MO", neighborhood: "Central West End (at First Unitarian Church)",
    lat: 38.6428, lng: -90.2724, tradition: "zen", location_type: "in-person",
    notes: "Zazen, dharma talk, and group discussion. Enter through north/back garden walkway. Free, open to all.",
    source_url: "https://www.pragmaticbuddhism.org/stlouis", event_url: "https://www.pragmaticbuddhism.org/stlouis",
  },

  // ── Cincinnati, OH ───────────────────────────────────────────────────────

  // ── Cincinnati Zen Center — 6015 Vine St, Cincinnati, OH 45216
  // Korean/Soto Zen. 4 in-person days + Saturday Zoom. Furnace Mountain Sangha lineage.
  {
    org_id: "cincinnati_zen_center", org_name: "Cincinnati Zen Center",
    title: "Sunday Morning Zen",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "6015 Vine Street", city: "Cincinnati", state: "OH", neighborhood: "Hartwell (North Cincinnati)",
    lat: 39.1851, lng: -84.5036, tradition: "zen", location_type: "in-person",
    notes: "In-person drop-in zazen. Arrive 10–15 min early for first visit. Doors lock at sit time. Free.",
    source_url: "https://www.cincinnatizencenter.org", event_url: "https://www.cincinnatizencenter.org",
  },
  {
    org_id: "cincinnati_zen_center", org_name: "Cincinnati Zen Center",
    title: "Monday Evening Zen",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "6015 Vine Street", city: "Cincinnati", state: "OH", neighborhood: "Hartwell (North Cincinnati)",
    lat: 39.1851, lng: -84.5036, tradition: "zen", location_type: "in-person",
    notes: "In-person drop-in zazen. Beginner-friendly; orientation offered. Arrive early for first visit. Free.",
    source_url: "https://www.cincinnatizencenter.org", event_url: "https://www.cincinnatizencenter.org",
  },
  {
    org_id: "cincinnati_zen_center", org_name: "Cincinnati Zen Center",
    title: "Wednesday Evening Zen",
    days: ["Wednesday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "6015 Vine Street", city: "Cincinnati", state: "OH", neighborhood: "Hartwell (North Cincinnati)",
    lat: 39.1851, lng: -84.5036, tradition: "zen", location_type: "in-person",
    notes: "In-person drop-in zazen. Arrive 10–15 min early for first visit. Free.",
    source_url: "https://www.cincinnatizencenter.org", event_url: "https://www.cincinnatizencenter.org",
  },
  {
    org_id: "cincinnati_zen_center", org_name: "Cincinnati Zen Center",
    title: "Thursday Evening Zen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "6015 Vine Street", city: "Cincinnati", state: "OH", neighborhood: "Hartwell (North Cincinnati)",
    lat: 39.1851, lng: -84.5036, tradition: "zen", location_type: "in-person",
    notes: "In-person drop-in zazen. Arrive 10–15 min early for first visit. Free.",
    source_url: "https://www.cincinnatizencenter.org", event_url: "https://www.cincinnatizencenter.org",
  },
  {
    org_id: "cincinnati_zen_center", org_name: "Cincinnati Zen Center",
    title: "Saturday Morning Zen (Online)",
    days: ["Saturday"], time: { h: 8, m: 30 }, duration_min: 60,
    address: "6015 Vine Street", city: "Cincinnati", state: "OH", neighborhood: "Hartwell (North Cincinnati)",
    lat: 39.1851, lng: -84.5036, tradition: "zen", location_type: "online",
    notes: "Virtual Zoom sit — Saturday morning only (not in-person). Link via website. Free.",
    source_url: "https://www.cincinnatizencenter.org", event_url: "https://www.cincinnatizencenter.org",
  },

  // ── Buddhist Dharma Center of Cincinnati — 15 Moline Court, Northside, Cincinnati OH 45223
  // Ecumenical/pluralist Theravada-leaning. Daily Zoom + weekly in-person and hybrid sits.
  {
    org_id: "buddhist_dharma_center_cincinnati", org_name: "Buddhist Dharma Center of Cincinnati",
    title: "Daily Morning Meditation (Online)",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    time: { h: 7, m: 0 }, duration_min: 60,
    address: "15 Moline Court", city: "Cincinnati", state: "OH", neighborhood: "Northside",
    lat: 39.1716, lng: -84.5222, tradition: "pluralist", location_type: "online",
    notes: "Daily Zoom silent meditation, 7 days a week. Drop-in; no registration required. Free.",
    source_url: "https://www.cincinnatidharma.org", event_url: "https://www.cincinnatidharma.org",
  },
  {
    org_id: "buddhist_dharma_center_cincinnati", org_name: "Buddhist Dharma Center of Cincinnati",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "15 Moline Court", city: "Cincinnati", state: "OH", neighborhood: "Northside",
    lat: 39.1716, lng: -84.5222, tradition: "pluralist", location_type: "hybrid",
    notes: "In-person + Zoom hybrid. Ritual opening, two sitting periods with walking meditation. All traditions welcome. Free.",
    source_url: "https://www.cincinnatidharma.org", event_url: "https://www.cincinnatidharma.org",
  },
  {
    org_id: "buddhist_dharma_center_cincinnati", org_name: "Buddhist Dharma Center of Cincinnati",
    title: "Tuesday Evening Sitting",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 45,
    address: "15 Moline Court", city: "Cincinnati", state: "OH", neighborhood: "Northside",
    lat: 39.1716, lng: -84.5222, tradition: "pluralist", location_type: "in-person",
    notes: "In-person only silent sitting. Drop-in. Free.",
    source_url: "https://www.cincinnatidharma.org", event_url: "https://www.cincinnatidharma.org",
  },
  {
    org_id: "buddhist_dharma_center_cincinnati", org_name: "Buddhist Dharma Center of Cincinnati",
    title: "Wednesday Evening Practice",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "15 Moline Court", city: "Cincinnati", state: "OH", neighborhood: "Northside",
    lat: 39.1716, lng: -84.5222, tradition: "pluralist", location_type: "hybrid",
    notes: "In-person + Zoom hybrid. Meditation instruction and dharma discussion. Free.",
    source_url: "https://www.cincinnatidharma.org", event_url: "https://www.cincinnatidharma.org",
  },

  // ── Gaden Samdrupling Buddhist Monastery — 3046 Pavlova Dr, Colerain Township, OH 45251
  // Gelugpa Tibetan. Wednesday Open Meditation is specifically public drop-in.
  {
    org_id: "gaden_samdrupling_monastery", org_name: "Gaden Samdrupling Buddhist Monastery",
    title: "Open Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3046 Pavlova Drive", city: "Cincinnati", state: "OH", neighborhood: "Colerain Township (West Side)",
    lat: 39.2147, lng: -84.6198, tradition: "tibetan", location_type: "in-person",
    notes: "Public drop-in silent meditation. Prayer books provided. Gelugpa Tibetan monastery. Free.",
    source_url: "https://www.gslmonastery.org", event_url: "https://www.gslmonastery.org",
  },

  // ── Rime Buddhist Center — 2939 Wayne Ave, Kansas City MO 64109
  // Non-sectarian Rimé pluralist. 30+ year old center; Mon-Fri noon sits + evening sits + Sunday.
  {
    org_id: "rime_buddhist_center", org_name: "Rime Buddhist Center",
    title: "Daily Lunchtime Meditation",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    time: { h: 12, m: 0 }, duration_min: 30,
    address: "2939 Wayne Avenue", city: "Kansas City", state: "MO", neighborhood: "Waldo/Brookside",
    lat: 39.0278, lng: -94.5594, tradition: "pluralist", location_type: "in-person",
    notes: "Daily 12–12:30pm group meditation, Mon–Fri. Drop-in; all traditions welcome. Free.",
    source_url: "https://www.rimecenter.org", event_url: "https://www.rimecenter.org",
  },
  {
    org_id: "rime_buddhist_center", org_name: "Rime Buddhist Center",
    title: "Monday Evening Zen Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2939 Wayne Avenue", city: "Kansas City", state: "MO", neighborhood: "Waldo/Brookside",
    lat: 39.0278, lng: -94.5594, tradition: "zen", location_type: "in-person",
    notes: "Weekly Monday evening Zen meditation, 7–8pm. Drop-in. Free.",
    source_url: "https://www.rimecenter.org", event_url: "https://www.rimecenter.org",
  },
  {
    org_id: "rime_buddhist_center", org_name: "Rime Buddhist Center",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 30,
    address: "2939 Wayne Avenue", city: "Kansas City", state: "MO", neighborhood: "Waldo/Brookside",
    lat: 39.0278, lng: -94.5594, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Wednesday 6pm free meditation instruction + 7–7:30pm group meditation. Drop-in. Free.",
    source_url: "https://www.rimecenter.org", event_url: "https://www.rimecenter.org",
  },
  {
    org_id: "rime_buddhist_center", org_name: "Rime Buddhist Center",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 30,
    address: "2939 Wayne Avenue", city: "Kansas City", state: "MO", neighborhood: "Waldo/Brookside",
    lat: 39.0278, lng: -94.5594, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Thursday 6–6:45pm group meditation + 7–7:30pm Medicine Buddha Sadhana. Drop-in. Free.",
    source_url: "https://www.rimecenter.org", event_url: "https://www.rimecenter.org",
  },
  {
    org_id: "rime_buddhist_center", org_name: "Rime Buddhist Center",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 60,
    address: "2939 Wayne Avenue", city: "Kansas City", state: "MO", neighborhood: "Waldo/Brookside",
    lat: 39.0278, lng: -94.5594, tradition: "pluralist", location_type: "in-person",
    notes: "Sunday 10:30am Service/Practice. Childcare available. Drop-in. Free.",
    source_url: "https://www.rimecenter.org", event_url: "https://www.rimecenter.org",
  },

  // ── Kansas Zen Center — Kansas City branch — Unity Temple on the Plaza, 707 W 47th St, KC MO 64112
  // Kwan Um School of Zen. KC branch: Thursday 7pm in-person only.
  {
    org_id: "kansas_zen_center_kc", org_name: "Kansas Zen Center — Kansas City",
    title: "Thursday Evening Zen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "707 West 47th Street", city: "Kansas City", state: "MO", neighborhood: "Country Club Plaza (at Unity Temple)",
    lat: 39.0462, lng: -94.5905, tradition: "zen", location_type: "in-person",
    notes: "Kwan Um School of Zen, in-person. 1st Thursday: Q&A with Zen Master Bon Hae. 4th Thursday: kong-an interviews. Drop-in welcome. Free.",
    source_url: "https://www.kansaszencenter.org", event_url: "https://www.kansaszencenter.org",
  },

  // ── Richmond, VA — all groups meet at Ekoji Buddhist Sangha, 3411 Grove Ave (Fan District) ──

  // IMCR — Theravada/Insight — Tue 7pm + Fri 5:45pm weekly sits (iCal captures retreats; these cover regular sits)
  {
    org_id: "imcr", org_name: "Insight Meditation Community of Richmond",
    title: "Tuesday Evening Sit",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "theravada", location_type: "hybrid",
    notes: "Sit, walking meditation, dharma talk + discussion. In-person at Ekoji + Zoom. Free; dana welcome.",
    source_url: "https://imcrva.org", event_url: "https://imcrva.org/weekly-events/",
  },
  {
    org_id: "imcr", org_name: "Insight Meditation Community of Richmond",
    title: "Friday Evening Sit",
    days: ["Friday"], time: { h: 17, m: 45 }, duration_min: 105,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "theravada", location_type: "hybrid",
    notes: "Sit, walking meditation, book reading + discussion. In-person at Ekoji + Zoom. Free; dana welcome.",
    source_url: "https://imcrva.org", event_url: "https://imcrva.org/weekly-events/",
  },

  // Richmond Zen — Soto Zen (Branching Streams / Shunryu Suzuki lineage)
  {
    org_id: "richmond_zen", org_name: "Richmond Zen",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 150,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen, Branching Streams lineage. In-person. Newcomer orientations offered regularly. Drop-in welcome. Free.",
    source_url: "https://www.richmondzen.org", event_url: "https://www.richmondzen.org",
  },
  {
    org_id: "richmond_zen", org_name: "Richmond Zen",
    title: "Tuesday Morning Zazen",
    days: ["Tuesday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "zen", location_type: "in-person",
    notes: "Early morning zazen. In-person at Ekoji. Drop-in welcome. Free.",
    source_url: "https://www.richmondzen.org", event_url: "https://www.richmondzen.org",
  },
  {
    org_id: "richmond_zen", org_name: "Richmond Zen",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. In-person at Ekoji. Drop-in welcome. Free.",
    source_url: "https://www.richmondzen.org", event_url: "https://www.richmondzen.org",
  },
  {
    org_id: "richmond_zen", org_name: "Richmond Zen",
    title: "Friday Morning Zazen",
    days: ["Friday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "zen", location_type: "in-person",
    notes: "Early morning zazen. In-person at Ekoji. Drop-in welcome. Free.",
    source_url: "https://www.richmondzen.org", event_url: "https://www.richmondzen.org",
  },

  // Nyama Sangha — Shambhala lineage — Sat 10:30am
  {
    org_id: "nyama_sangha", org_name: "Nyama Sangha",
    title: "Saturday Morning Sit",
    days: ["Saturday"], time: { h: 10, m: 30 }, duration_min: 60,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "tibetan", location_type: "hybrid",
    notes: "Shambhala-lineage community sit. In-person at Ekoji + Zoom. No experience needed. Free; donations appreciated.",
    source_url: "https://ekojirichmond.org/richmond-shambhala/", event_url: "https://ekojirichmond.org/richmond-shambhala/",
  },

  // Palpung Shenpen Tharchin — Tibetan Kagyu — Thu 7pm
  {
    org_id: "palpung_richmond", org_name: "Palpung Shenpen Tharchin",
    title: "Thursday Evening Practice",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3411 Grove Avenue", city: "Richmond", state: "VA", neighborhood: "Fan District (at Ekoji)",
    lat: 37.5532, lng: -77.4774, tradition: "tibetan", location_type: "hybrid",
    notes: "Tibetan Kagyu (Palpung lineage), teacher Lama Linda. Rotating practices by week-of-month: Chenrezig, Green Tara, Medicine Buddha. In-person at Ekoji + Zoom. All welcome; newcomers welcome. Free.",
    source_url: "https://palpungrichmond.org", event_url: "https://palpungrichmond.org",
  },

  // ── Columbus, OH ──────────────────────────────────────────────────────────────
  // Columbus KTC — Karma Kagyu Tibetan — Sunday hybrid sits (iCal also feeds these)
  {
    org_id: "columbus_ktc", org_name: "Columbus Karma Thegsum Choling",
    title: "Introduction to Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "645 W. Rich Street", city: "Columbus", state: "OH", neighborhood: "Franklinton",
    lat: 39.9553, lng: -83.0057, tradition: "tibetan", location_type: "hybrid",
    notes: "Karma Kagyu lineage (affiliated with KTD monastery, Woodstock NY). Founded 1977. Guided meditation introduction open to all levels. In-person + virtual. Free.",
    source_url: "https://columbusktc.org", event_url: "https://columbusktc.org/schedule/",
  },

  // Mud Lotus Sangha — Soto Zen (White Plum lineage) — 3 weekly sits at ILLIO Studios
  {
    org_id: "mud_lotus_sangha", org_name: "Mud Lotus Sangha",
    title: "Morning Meditation",
    days: ["Tuesday"], time: { h: 7, m: 30 }, duration_min: 30,
    address: "17 E. Tulane Road", city: "Columbus", state: "OH", neighborhood: "Clintonville (at ILLIO Studios)",
    lat: 40.0135, lng: -82.9975, tradition: "zen", location_type: "in_person",
    notes: "Soto Zen, White Plum lineage. Early morning sit at ILLIO Studios. Drop-in; free.",
    source_url: "https://www.mudlotussangha.org", event_url: "https://www.mudlotussangha.org/weekly-meditation",
  },
  {
    org_id: "mud_lotus_sangha", org_name: "Mud Lotus Sangha",
    title: "Evening Zen Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "17 E. Tulane Road", city: "Columbus", state: "OH", neighborhood: "Clintonville (at ILLIO Studios)",
    lat: 40.0135, lng: -82.9975, tradition: "zen", location_type: "in_person",
    notes: "Soto Zen, White Plum lineage. Zazen + dharma discussion at ILLIO Studios. Drop-in; free.",
    source_url: "https://www.mudlotussangha.org", event_url: "https://www.mudlotussangha.org/weekly-meditation",
  },
  {
    org_id: "mud_lotus_sangha", org_name: "Mud Lotus Sangha",
    title: "Morning Meditation",
    days: ["Thursday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "17 E. Tulane Road", city: "Columbus", state: "OH", neighborhood: "Clintonville (at ILLIO Studios)",
    lat: 40.0135, lng: -82.9975, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen, White Plum lineage. Morning sit at ILLIO Studios + Zoom hybrid. Drop-in; free.",
    source_url: "https://www.mudlotussangha.org", event_url: "https://www.mudlotussangha.org/weekly-meditation",
  },

  // Zen Columbus Sangha — independent Soto Zen — Tue + Sat at First UU Church
  {
    org_id: "zen_columbus", org_name: "Zen Columbus Sangha",
    title: "Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "93 W. Weisheimer Road", city: "Columbus", state: "OH", neighborhood: "Clintonville (at First UU Church)",
    lat: 40.0569, lng: -83.0201, tradition: "zen", location_type: "hybrid",
    notes: "Independent Soto Zen. Two 25-min zazen periods + kinhin + brief service. In-person + Zoom. Drop-in; free.",
    source_url: "http://zencolumbus.org", event_url: "http://zencolumbus.org/schedule.html",
  },
  {
    org_id: "zen_columbus", org_name: "Zen Columbus Sangha",
    title: "Zazen",
    days: ["Saturday"], time: { h: 8, m: 30 }, duration_min: 75,
    address: "93 W. Weisheimer Road", city: "Columbus", state: "OH", neighborhood: "Clintonville (at First UU Church)",
    lat: 40.0569, lng: -83.0201, tradition: "zen", location_type: "hybrid",
    notes: "Independent Soto Zen. Two 25-min zazen periods + kinhin + brief service. In-person + Zoom. Drop-in; free.",
    source_url: "http://zencolumbus.org", event_url: "http://zencolumbus.org/schedule.html",
  },

  // COCPB — Pragmatic Buddhism (Zen/Nikayan/Chan) — Sunday zazen at private zendo
  {
    org_id: "cocpb_columbus", org_name: "Central Ohio Center for Pragmatic Buddhism",
    title: "Sunday Zazen",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 150,
    address: "77 N. Brinker Avenue", city: "Columbus", state: "OH", neighborhood: "West Side",
    lat: 39.9706, lng: -83.0453, tradition: "zen", location_type: "in_person",
    notes: "Pragmatic Buddhism: synthesis of Nikayan, Chan, Zen, and Pragmatist philosophy. Zazen + dharma talk. Private zendo (2nd floor, enter via back). All welcome; donations appreciated.",
    source_url: "https://www.cocpb.com", event_url: "https://www.cocpb.com",
  },

  // Bliss Run Sangha — Plum Village / Thich Nhat Hanh — Thu evenings at Unity Church
  {
    org_id: "bliss_run_sangha", org_name: "Bliss Run Sangha",
    title: "Thursday Evening Practice",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "4211 Maize Road", city: "Columbus", state: "OH", neighborhood: "North Linden (at Unity Church)",
    lat: 40.0762, lng: -82.9981, tradition: "other", location_type: "in_person",
    notes: "Plum Village (Thich Nhat Hanh / Order of Interbeing). Walking meditation, sitting meditation, dharma discussion. Newcomer orientation 6:45pm. Drop-in; free.",
    source_url: "https://www.blissrun.org", event_url: "https://www.blissrun.org/home/meetings",
  },

  // ─── Research Triangle, NC (Raleigh-Durham-Chapel Hill) ────────────────────

  // Durham Shambhala Meditation Center — 733 Rutherford St, Durham NC
  {
    org_id: "durham_shambhala", org_name: "Durham Shambhala Meditation Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 180,
    address: "733 Rutherford Street", city: "Durham", state: "NC", neighborhood: "Duke Park",
    lat: 36.0018, lng: -78.9281, tradition: "tibetan", location_type: "in-person",
    notes: "Shambhala tradition. Group meditation open to all. In-person at Durham Shambhala Center. All welcome; no experience required. Free.",
    source_url: "https://durham.shambhala.org", event_url: "https://durham.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "durham_shambhala", org_name: "Durham Shambhala Meditation Center",
    title: "Thursday Night Open House",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "733 Rutherford Street", city: "Durham", state: "NC", neighborhood: "Duke Park",
    lat: 36.0018, lng: -78.9281, tradition: "tibetan", location_type: "in-person",
    notes: "Shambhala tradition. Free meditation instruction at 7pm, group sitting + walking meditation until 8pm, then refreshments. Great introduction for newcomers. In-person.",
    source_url: "https://durham.shambhala.org", event_url: "https://durham.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "durham_shambhala", org_name: "Durham Shambhala Meditation Center",
    title: "Saturday Dharma Discussions",
    days: ["Saturday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "733 Rutherford Street", city: "Durham", state: "NC", neighborhood: "Duke Park",
    lat: 36.0018, lng: -78.9281, tradition: "tibetan", location_type: "online",
    notes: "Shambhala tradition. Weekly Zoom gathering for meditations, contemplations, and group discussion. Online only.",
    source_url: "https://durham.shambhala.org", event_url: "https://durham.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "durham_shambhala", org_name: "Durham Shambhala Meditation Center",
    title: "Heart of Recovery",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "733 Rutherford Street", city: "Durham", state: "NC", neighborhood: "Duke Park",
    lat: 36.0018, lng: -78.9281, tradition: "tibetan", location_type: "in-person",
    notes: "Shambhala Heart of Recovery support group — meditation and community for those in recovery. In-person. All welcome.",
    source_url: "https://durham.shambhala.org", event_url: "https://durham.shambhala.org/monthly-calendar/",
  },

  // Chapel Hill Zen Center — 5322 NC Hwy 86, Chapel Hill NC (SFZC Soto lineage)
  {
    org_id: "chapel_hill_zen", org_name: "Chapel Hill Zen Center",
    title: "Morning Zazen",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], time: { h: 6, m: 0 }, duration_min: 55,
    address: "5322 NC Highway 86", city: "Chapel Hill", state: "NC", neighborhood: "North Chapel Hill",
    lat: 35.9763, lng: -79.0485, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen (Shunryu Suzuki-roshi / SFZC lineage). Two periods of zazen: 6am and 6:50am. In-person and Zoom. All welcome; arrive on time.",
    source_url: "https://www.chzc.org", event_url: "https://www.chzc.org",
  },
  {
    org_id: "chapel_hill_zen", org_name: "Chapel Hill Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 55,
    address: "5322 NC Highway 86", city: "Chapel Hill", state: "NC", neighborhood: "North Chapel Hill",
    lat: 35.9763, lng: -79.0485, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Two periods of zazen: 9am and 9:50am. Instruction available for newcomers. In-person only.",
    source_url: "https://www.chzc.org", event_url: "https://www.chzc.org",
  },
  {
    org_id: "chapel_hill_zen", org_name: "Chapel Hill Zen Center",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 55,
    address: "5322 NC Highway 86", city: "Chapel Hill", state: "NC", neighborhood: "North Chapel Hill",
    lat: 35.9763, lng: -79.0485, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Two periods of zazen: 7pm and 7:50pm. Instruction available for newcomers. In-person only.",
    source_url: "https://www.chzc.org", event_url: "https://www.chzc.org",
  },

  // North Carolina Zen Center — 390 Ironwood Rd, Pittsboro NC (Teshin Roshi)
  {
    org_id: "nc_zen_center", org_name: "North Carolina Zen Center",
    title: "Sunday Practice",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "390 Ironwood Road", city: "Pittsboro", state: "NC", neighborhood: "Rural Chatham County",
    lat: 35.7268, lng: -79.1823, tradition: "zen", location_type: "in-person",
    notes: "Two periods of zazen, chanting service, and dharma talk (Teisho). Community work period and brunch follow. All welcome. In-person.",
    source_url: "https://nczencenter.org", event_url: "https://nczencenter.org/practice-meetings/",
  },
  {
    org_id: "nc_zen_center", org_name: "North Carolina Zen Center",
    title: "Morning Zazen",
    days: ["Monday"], time: { h: 7, m: 0 }, duration_min: 50,
    address: "390 Ironwood Road", city: "Pittsboro", state: "NC", neighborhood: "Rural Chatham County",
    lat: 35.7268, lng: -79.1823, tradition: "zen", location_type: "online",
    notes: "Monday morning zazen, Zoom only.",
    source_url: "https://nczencenter.org", event_url: "https://nczencenter.org/practice-meetings/",
  },
  {
    org_id: "nc_zen_center", org_name: "North Carolina Zen Center",
    title: "Dharma Study and Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "390 Ironwood Road", city: "Pittsboro", state: "NC", neighborhood: "Rural Chatham County",
    lat: 35.7268, lng: -79.1823, tradition: "zen", location_type: "in-person",
    notes: "One period of zazen and dharma discussion. In-person.",
    source_url: "https://nczencenter.org", event_url: "https://nczencenter.org/practice-meetings/",
  },
  {
    org_id: "nc_zen_center", org_name: "North Carolina Zen Center",
    title: "Morning Zazen",
    days: ["Wednesday","Friday"], time: { h: 7, m: 0 }, duration_min: 50,
    address: "390 Ironwood Road", city: "Pittsboro", state: "NC", neighborhood: "Rural Chatham County",
    lat: 35.7268, lng: -79.1823, tradition: "zen", location_type: "hybrid",
    notes: "Morning zazen in-person and on Zoom.",
    source_url: "https://nczencenter.org", event_url: "https://nczencenter.org/practice-meetings/",
  },
  {
    org_id: "nc_zen_center", org_name: "North Carolina Zen Center",
    title: "Zazen and Chanting Service",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "390 Ironwood Road", city: "Pittsboro", state: "NC", neighborhood: "Rural Chatham County",
    lat: 35.7268, lng: -79.1823, tradition: "zen", location_type: "in-person",
    notes: "Chanting service and two periods of zazen. Dokusan (private teacher interview) available. In-person.",
    source_url: "https://nczencenter.org", event_url: "https://nczencenter.org/practice-meetings/",
  },

  // ─── Salt Lake City, UT ──────────────────────────────────────────────────

  // Two Arrows Zen — 21 G Street, Salt Lake City UT (White Plum Asanga / Soto Zen)
  {
    org_id: "two_arrows_zen", org_name: "Two Arrows Zen",
    title: "Morning Zazen",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], time: { h: 7, m: 0 }, duration_min: 75,
    address: "21 G Street", city: "Salt Lake City", state: "UT", neighborhood: "The Avenues",
    lat: 40.7729, lng: -111.8844, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen (White Plum Asanga lineage). Two periods of zazen (7:00am and 7:40am) with kinhin. In-person at the zendo. Drop-in welcome; arrive before the bell. Free.",
    source_url: "https://twoarrowszen.org", event_url: "https://twoarrowszen.org/events/",
  },
  {
    org_id: "two_arrows_zen", org_name: "Two Arrows Zen",
    title: "Evening Zen Service",
    days: ["Thursday"], time: { h: 17, m: 30 }, duration_min: 150,
    address: "21 G Street", city: "Salt Lake City", state: "UT", neighborhood: "The Avenues",
    lat: 40.7729, lng: -111.8844, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Thursday evening program (5:30–8pm): zazen, kinhin, dharma talk, and dokusan (private teacher interview). Beginners welcome. In-person.",
    source_url: "https://twoarrowszen.org", event_url: "https://twoarrowszen.org/events/",
  },

  // Urgyen Samten Ling Gonpa — 740 S 300 West, Salt Lake City UT (Nyingma Tibetan)
  {
    org_id: "urgyen_samten_ling", org_name: "Urgyen Samten Ling Gonpa",
    title: "Chenrezig Practice",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "740 South 300 West", city: "Salt Lake City", state: "UT", neighborhood: "Downtown Salt Lake City",
    lat: 40.7520, lng: -111.9006, tradition: "tibetan", location_type: "online",
    notes: "Nyingma Tibetan tradition. Weekly Chenrezig (Avalokiteshvara) practice via Zoom. Open to the public; no prior experience required. Register at urgyensamtenling.org.",
    source_url: "https://www.urgyensamtenling.org", event_url: "https://www.urgyensamtenling.org/classes",
  },

  // ─── New Orleans, LA ─────────────────────────────────────────────────────

  // New Orleans Zen Temple — 8338 Oak St 2nd Fl, New Orleans LA (Soto Zen / AZI)
  {
    org_id: "nozt", org_name: "New Orleans Zen Temple",
    title: "Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "8338 Oak Street, 2nd Floor", city: "New Orleans", state: "LA", neighborhood: "Riverbend / Carrollton",
    lat: 29.9370, lng: -90.1195, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen (Taisen Deshimaru / Association Zen Internationale lineage). Tuesday evening zazen, in-person and Zoom. New practitioners register via noztinfo@gmail.com. Donation-based.",
    source_url: "https://www.neworleanszentemple.org", event_url: "https://www.neworleanszentemple.org",
  },
  {
    org_id: "nozt", org_name: "New Orleans Zen Temple",
    title: "Morning Zazen",
    days: ["Thursday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "8338 Oak Street, 2nd Floor", city: "New Orleans", state: "LA", neighborhood: "Riverbend / Carrollton",
    lat: 29.9370, lng: -90.1195, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Thursday early morning zazen, in-person only. New practitioners register via noztinfo@gmail.com. Donation-based.",
    source_url: "https://www.neworleanszentemple.org", event_url: "https://www.neworleanszentemple.org",
  },
  {
    org_id: "nozt", org_name: "New Orleans Zen Temple",
    title: "Sunday Zazen",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "8338 Oak Street, 2nd Floor", city: "New Orleans", state: "LA", neighborhood: "Riverbend / Carrollton",
    lat: 29.9370, lng: -90.1195, tradition: "zen", location_type: "in-person",
    notes: "Soto Zen. Sunday morning zazen, in-person. New practitioners register via noztinfo@gmail.com. Donation-based.",
    source_url: "https://www.neworleanszentemple.org", event_url: "https://www.neworleanszentemple.org",
  },

  // Mid City Zen — 3248 Castiglione St, New Orleans LA (Soto Zen / SFZC lineage)
  // Note: special events (dharma talks, retreats, queer zen, etc.) come from Google Calendar iCal
  {
    org_id: "mid_city_zen", org_name: "Mid City Zen",
    title: "Morning Zazen",
    days: ["Monday","Wednesday","Friday"], time: { h: 8, m: 0 }, duration_min: 45,
    address: "3248 Castiglione St", city: "New Orleans", state: "LA", neighborhood: "Mid-City",
    lat: 29.9634, lng: -90.0888, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen (Suzuki Roshi / SFZC lineage). Monday, Wednesday, and Friday morning zazen at 8am, in-person and Zoom. Drop-in welcome; dana basis.",
    source_url: "https://midcityzen.org", event_url: "https://midcityzen.org/schedule/",
  },
  {
    org_id: "mid_city_zen", org_name: "Mid City Zen",
    title: "Sunday Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 75,
    address: "3248 Castiglione St", city: "New Orleans", state: "LA", neighborhood: "Mid-City",
    lat: 29.9634, lng: -90.0888, tradition: "zen", location_type: "hybrid",
    notes: "Soto Zen. Sunday morning program: chanting, zazen, dharma talk or study group. In-person and Zoom. 2nd/4th Sundays: Beginner's Instruction at 8:45am. 1st Sunday: half-day sit.",
    source_url: "https://midcityzen.org", event_url: "https://midcityzen.org/schedule/",
  },

  // -----------------------------------------------------------------------
  // Tampa Bay Phase 3
  // -----------------------------------------------------------------------

  // Kadampa Meditation Center Tampa Bay (Safety Harbor, FL)
  {
    org_id: "kmc_tampa_bay", org_name: "Kadampa Meditation Center Tampa Bay",
    title: "General Program",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "201 6th Ave S", city: "Safety Harbor", state: "FL", neighborhood: "Safety Harbor",
    lat: 27.9869, lng: -82.6932, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Sunday 'Meditations for World Peace' class: guided meditation and Buddhist teachings. Drop-in welcome; fee or by donation.",
    source_url: "https://meditationintampabay.org", event_url: "https://meditationintampabay.org/weekly-meditation-courses/classes-at-the-safety-harbor-center/",
  },
  {
    org_id: "kmc_tampa_bay", org_name: "Kadampa Meditation Center Tampa Bay",
    title: "General Program",
    days: ["Tuesday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "201 6th Ave S", city: "Safety Harbor", state: "FL", neighborhood: "Safety Harbor",
    lat: 27.9869, lng: -82.6932, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Tuesday morning General Program: guided meditation and Buddhist teachings. Drop-in welcome.",
    source_url: "https://meditationintampabay.org", event_url: "https://meditationintampabay.org/weekly-meditation-courses/classes-at-the-safety-harbor-center/",
  },
  {
    org_id: "kmc_tampa_bay", org_name: "Kadampa Meditation Center Tampa Bay",
    title: "General Program",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "201 6th Ave S", city: "Safety Harbor", state: "FL", neighborhood: "Safety Harbor",
    lat: 27.9869, lng: -82.6932, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Thursday evening General Program with Kadam Michelle Gauthier: guided meditation and Buddhist teachings. Drop-in welcome.",
    source_url: "https://meditationintampabay.org", event_url: "https://meditationintampabay.org/weekly-meditation-courses/classes-at-the-safety-harbor-center/",
  },

  // Clear Water Zen Center (Clearwater, FL)
  {
    org_id: "clear_water_zen", org_name: "Clear Water Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "2476 Nursery Rd", city: "Clearwater", state: "FL", neighborhood: "South Clearwater",
    lat: 27.9328, lng: -82.7555, tradition: "zen", location_type: "in-person",
    notes: "Zen. Formal zazen: three 35-min rounds with walking meditation (kinhin) between. First Sunday: meditation and chanting. Other Sundays: zazen with dharma talk. Newcomers arrive by 9am.",
    source_url: "https://www.clearwaterzencenter.org", event_url: "https://www.clearwaterzencenter.org/my-calendar/schedule",
  },
  {
    org_id: "clear_water_zen", org_name: "Clear Water Zen Center",
    title: "Open Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2476 Nursery Rd", city: "Clearwater", state: "FL", neighborhood: "South Clearwater",
    lat: 27.9328, lng: -82.7555, tradition: "zen", location_type: "in-person",
    notes: "Zen. Three 20-min zazen rounds with walking meditation between. Drop-in, all welcome. Free; donations appreciated.",
    source_url: "https://www.clearwaterzencenter.org", event_url: "https://www.clearwaterzencenter.org/my-calendar/schedule",
  },
  {
    org_id: "clear_water_zen", org_name: "Clear Water Zen Center",
    title: "Beginner Meditation Class",
    days: ["Wednesday"], time: { h: 18, m: 45 }, duration_min: 75,
    address: "2476 Nursery Rd", city: "Clearwater", state: "FL", neighborhood: "South Clearwater",
    lat: 27.9328, lng: -82.7555, tradition: "zen", location_type: "in-person",
    notes: "Zen. Beginner's meditation class: instruction at 6:45pm, practice begins promptly at 7pm. Suitable for newcomers and ongoing practitioners.",
    source_url: "https://www.clearwaterzencenter.org", event_url: "https://www.clearwaterzencenter.org/my-calendar/schedule",
  },
  {
    org_id: "clear_water_zen", org_name: "Clear Water Zen Center",
    title: "Open Meditation",
    days: ["Friday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2476 Nursery Rd", city: "Clearwater", state: "FL", neighborhood: "South Clearwater",
    lat: 27.9328, lng: -82.7555, tradition: "zen", location_type: "in-person",
    notes: "Zen. Three 20-min zazen rounds with walking meditation between. Drop-in, all welcome. Free; donations appreciated.",
    source_url: "https://www.clearwaterzencenter.org", event_url: "https://www.clearwaterzencenter.org/my-calendar/schedule",
  },

  // Shambhala Meditation Center of St. Petersburg (St. Petersburg, FL)
  {
    org_id: "shambhala_stpete", org_name: "Shambhala Meditation Center of St. Petersburg",
    title: "Sunday Community Practice",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "5901 Haines Rd N", city: "St. Petersburg", state: "FL", neighborhood: "North St. Petersburg",
    lat: 27.8284, lng: -82.6788, tradition: "tibetan", location_type: "in-person",
    notes: "Shambhala lineage. Extended sitting and walking meditation 10am–noon; participants may come and go. Informal meditation instruction at 11am followed by open discussion. First Sunday monthly: 'Learn to Meditate' intro 9am–noon.",
    source_url: "https://stpetersburg.shambhala.org", event_url: "https://stpetersburg.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "shambhala_stpete", org_name: "Shambhala Meditation Center of St. Petersburg",
    title: "Tuesday Evening Contemplations",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "5901 Haines Rd N", city: "St. Petersburg", state: "FL", neighborhood: "North St. Petersburg",
    lat: 27.8284, lng: -82.6788, tradition: "tibetan", location_type: "online",
    notes: "Shambhala lineage. Zoom-only. Sitting meditation with instruction and contemplation practice. Online.",
    source_url: "https://stpetersburg.shambhala.org", event_url: "https://stpetersburg.shambhala.org/ongoing-offerings/",
  },

  // -----------------------------------------------------------------------
  // Charlotte, NC Phase 3
  // -----------------------------------------------------------------------

  // Charlotte Buddhist Vihara — 3423 Stonehaven Dr, Charlotte NC 28215 (Theravada)
  {
    org_id: "charlotte_vihara", org_name: "Charlotte Buddhist Vihara",
    title: "Evening of Personal Growth",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "3423 Stonehaven Dr", city: "Charlotte", state: "NC", neighborhood: "Northeast Charlotte",
    lat: 35.2379, lng: -80.7626, tradition: "theravada", location_type: "hybrid",
    notes: "Theravada. Tuesday evening: Dhamma talk and guided meditation. Led by Ayya Sudhamma. In-person and Zoom. Drop-in welcome; donations appreciated.",
    source_url: "https://www.charlottebuddhistvihara.org", event_url: "https://www.charlottebuddhistvihara.org/schedule/",
  },
  {
    org_id: "charlotte_vihara", org_name: "Charlotte Buddhist Vihara",
    title: "Morning Meditation",
    days: ["Wednesday"], time: { h: 10, m: 30 }, duration_min: 60,
    address: "3423 Stonehaven Dr", city: "Charlotte", state: "NC", neighborhood: "Northeast Charlotte",
    lat: 35.2379, lng: -80.7626, tradition: "theravada", location_type: "hybrid",
    notes: "Theravada. Wednesday morning meditation. In-person and Zoom. Drop-in welcome.",
    source_url: "https://www.charlottebuddhistvihara.org", event_url: "https://www.charlottebuddhistvihara.org/schedule/",
  },
  {
    org_id: "charlotte_vihara", org_name: "Charlotte Buddhist Vihara",
    title: "Meditation for Awakening",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3423 Stonehaven Dr", city: "Charlotte", state: "NC", neighborhood: "Northeast Charlotte",
    lat: 35.2379, lng: -80.7626, tradition: "theravada", location_type: "hybrid",
    notes: "Theravada. Thursday evening: Dhamma talk and guided meditation. In-person and Zoom. Drop-in welcome; donations appreciated.",
    source_url: "https://www.charlottebuddhistvihara.org", event_url: "https://www.charlottebuddhistvihara.org/schedule/",
  },
  {
    org_id: "charlotte_vihara", org_name: "Charlotte Buddhist Vihara",
    title: "Buddhist Teachings",
    days: ["Saturday"], time: { h: 14, m: 0 }, duration_min: 90,
    address: "3423 Stonehaven Dr", city: "Charlotte", state: "NC", neighborhood: "Northeast Charlotte",
    lat: 35.2379, lng: -80.7626, tradition: "theravada", location_type: "hybrid",
    notes: "Theravada. Saturday afternoon: Dhamma talk and guided meditation. In-person and Zoom. Drop-in welcome; donations appreciated.",
    source_url: "https://www.charlottebuddhistvihara.org", event_url: "https://www.charlottebuddhistvihara.org/schedule/",
  },

  // Insight Meditation Community of Charlotte (IMCC) — 3900 Park Road, Charlotte NC 28209
  {
    org_id: "imcc", org_name: "Insight Meditation Community of Charlotte",
    title: "Dharma Talk and Meditation",
    days: ["Tuesday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "3900 Park Road", city: "Charlotte", state: "NC", neighborhood: "South Charlotte / Park Road",
    lat: 35.1870, lng: -80.8565, tradition: "theravada", location_type: "online",
    notes: "Vipassana / Insight Meditation. Tuesday noon: Dharma teaching followed by 30-min silent meditation. Zoom only. Drop-in welcome; dana basis.",
    source_url: "https://www.imccharlotte.org", event_url: "https://www.imccharlotte.org/schedule/",
  },
  {
    org_id: "imcc", org_name: "Insight Meditation Community of Charlotte",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "3900 Park Road", city: "Charlotte", state: "NC", neighborhood: "South Charlotte / Park Road",
    lat: 35.1870, lng: -80.8565, tradition: "theravada", location_type: "hybrid",
    notes: "Vipassana / Insight Meditation. Wednesday 7pm: newcomer instruction (in-person); 7:30pm: silent meditation and Dharma talk (in-person and Zoom). Drop-in welcome; dana basis.",
    source_url: "https://www.imccharlotte.org", event_url: "https://www.imccharlotte.org/schedule/",
  },

  // Kadampa Meditation Center North Carolina — 528 East Blvd, Charlotte NC 28203 (NKT Tibetan)
  {
    org_id: "kmc_nc", org_name: "Kadampa Meditation Center North Carolina",
    title: "General Program",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "528 East Blvd", city: "Charlotte", state: "NC", neighborhood: "Dilworth",
    lat: 35.2153, lng: -80.8422, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Sunday morning drop-in class with guided meditation and Buddhist teachings. All welcome; no experience required.",
    source_url: "https://www.meditationcharlotte.org", event_url: "https://www.meditationcharlotte.org/calendar",
  },
  {
    org_id: "kmc_nc", org_name: "Kadampa Meditation Center North Carolina",
    title: "General Program",
    days: ["Tuesday"], time: { h: 17, m: 0 }, duration_min: 60,
    address: "528 East Blvd", city: "Charlotte", state: "NC", neighborhood: "Dilworth",
    lat: 35.2153, lng: -80.8422, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Tuesday drop-in class with guided meditation and Buddhist teachings. All welcome.",
    source_url: "https://www.meditationcharlotte.org", event_url: "https://www.meditationcharlotte.org/calendar",
  },
  {
    org_id: "kmc_nc", org_name: "Kadampa Meditation Center North Carolina",
    title: "General Program",
    days: ["Wednesday"], time: { h: 17, m: 0 }, duration_min: 90,
    address: "528 East Blvd", city: "Charlotte", state: "NC", neighborhood: "Dilworth",
    lat: 35.2153, lng: -80.8422, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Wednesday drop-in class with guided meditation and Buddhist teachings. Also Foundation Program on Wednesdays. All welcome.",
    source_url: "https://www.meditationcharlotte.org", event_url: "https://www.meditationcharlotte.org/calendar",
  },
  {
    org_id: "kmc_nc", org_name: "Kadampa Meditation Center North Carolina",
    title: "General Program",
    days: ["Thursday"], time: { h: 17, m: 0 }, duration_min: 90,
    address: "528 East Blvd", city: "Charlotte", state: "NC", neighborhood: "Dilworth",
    lat: 35.2153, lng: -80.8422, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Thursday drop-in class with guided meditation and Buddhist teachings. All welcome.",
    source_url: "https://www.meditationcharlotte.org", event_url: "https://www.meditationcharlotte.org/calendar",
  },
  {
    org_id: "kmc_nc", org_name: "Kadampa Meditation Center North Carolina",
    title: "General Program",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "528 East Blvd", city: "Charlotte", state: "NC", neighborhood: "Dilworth",
    lat: 35.2153, lng: -80.8422, tradition: "tibetan", location_type: "in-person",
    notes: "NKT Tibetan. Saturday morning drop-in class with guided meditation and Buddhist teachings. All welcome; no experience required.",
    source_url: "https://www.meditationcharlotte.org", event_url: "https://www.meditationcharlotte.org/calendar",
  },

  // Charlotte Community of Mindfulness (CCM) — 1931 Selwyn Ave, Charlotte NC 28207 (Plum Village)
  {
    org_id: "ccm_charlotte", org_name: "Charlotte Community of Mindfulness",
    title: "Sunday Morning Sangha",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 90,
    address: "1931 Selwyn Ave", city: "Charlotte", state: "NC", neighborhood: "Myers Park",
    lat: 35.2025, lng: -80.8400, tradition: "zen", location_type: "hybrid",
    notes: "Plum Village (Thich Nhat Hanh lineage). Sunday morning: sitting meditation, walking meditation, Dharma reading, sharing circle. In-person and Zoom. Last Sunday: Recitation ceremony. Free; donations welcomed.",
    source_url: "https://www.charlottemindfulness.org", event_url: "https://www.charlottemindfulness.org/visit/schedule/",
  },

  // ── Oklahoma City, OK ─────────────────────────────────────────────────────
  // Oklahoma Buddhist Vihara — Theravada. Verified 2026-05-20.
  // 4820 N Portland Ave, Oklahoma City OK 73112. okbv.org
  {
    org_id: "okbv", org_name: "Oklahoma Buddhist Vihara",
    title: "Wednesday Silent Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "4820 N Portland Ave", city: "Oklahoma City", state: "OK", neighborhood: "Nichols Hills area / Uptown OKC",
    lat: 35.5005, lng: -97.5263, tradition: "theravada", location_type: "in-person",
    notes: "One-hour silent sitting meditation. In-person at the Vihara. Open to all traditions and backgrounds; no experience required. Free; donations welcome.",
    source_url: "https://okbv.org", event_url: "https://okbv.org/calendar",
  },
  {
    org_id: "okbv", org_name: "Oklahoma Buddhist Vihara",
    title: "Saturday Pali Chanting & Meditation",
    days: ["Saturday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "4820 N Portland Ave", city: "Oklahoma City", state: "OK", neighborhood: "Nichols Hills area / Uptown OKC",
    lat: 35.5005, lng: -97.5263, tradition: "theravada", location_type: "in-person",
    notes: "Pali chanting of the Buddha's teachings followed by silent meditation. In-person at the Vihara. All are welcome. Free; donations welcome.",
    source_url: "https://okbv.org", event_url: "https://okbv.org/calendar",
  },
  {
    org_id: "okbv", org_name: "Oklahoma Buddhist Vihara",
    title: "Sunday Guided Meditation & Discussion",
    days: ["Sunday"], time: { h: 17, m: 0 }, duration_min: 60,
    address: "4820 N Portland Ave", city: "Oklahoma City", state: "OK", neighborhood: "Nichols Hills area / Uptown OKC",
    lat: 35.5005, lng: -97.5263, tradition: "theravada", location_type: "hybrid",
    notes: "30-min guided meditation followed by 30-min Dhamma discussion. Hybrid: in-person + Google Meet. All backgrounds welcome. Free; donations welcome.",
    source_url: "https://okbv.org", event_url: "https://okbv.org/calendar",
  },
  // Buddha Mind Monastery OKC — Chinese Mahayana/Zen. Verified 2026-05-20.
  // 5800 S Anderson Rd, Oklahoma City OK 73150. ctbuddhamind.org
  {
    org_id: "buddha_mind_okc", org_name: "Buddha Mind Monastery",
    title: "Sunday Guided Meditation",
    days: ["Sunday"], time: { h: 15, m: 0 }, duration_min: 60,
    address: "5800 S Anderson Rd", city: "Oklahoma City", state: "OK", neighborhood: "SE Oklahoma City",
    lat: 35.3908, lng: -97.4218, tradition: "zen", location_type: "in-person",
    notes: "One-hour guided meditation open to all. Free. Chinese Mahayana/Zen monastery founded 2004. Monthly half-day retreats and dharma ceremonies also offered. Open daily 2–5pm.",
    source_url: "https://www.ctbuddhamind.org", event_url: "https://www.ctbuddhamind.org/class-event-schedule/?lang=en",
  },

  // ── Bloomington, IN ───────────────────────────────────────────────────────
  // TMBCC (Tibetan Mongolian Buddhist Cultural Center) — Tibetan (Gelug). Verified 2026-05-20.
  // 3655 S Snoddy Rd, Bloomington IN 47401. tmbcc.org. No iCal (?ical=1 → 404).
  {
    org_id: "tmbcc", org_name: "Tibetan Mongolian Buddhist Cultural Center",
    title: "Monday Group Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "3655 S Snoddy Road", city: "Bloomington", state: "IN", neighborhood: "South Bloomington",
    lat: 39.1198, lng: -86.5097, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly group meditation at the TMBCC Kumbum Chamtse Ling campus. Open to all. Free. 108-acre center founded by Thubten Norbu, elder brother of the Dalai Lama.",
    source_url: "https://tmbcc.org", event_url: "https://tmbcc.org/events/",
  },
  {
    org_id: "tmbcc", org_name: "Tibetan Mongolian Buddhist Cultural Center",
    title: "Wednesday Open Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "3655 S Snoddy Road", city: "Bloomington", state: "IN", neighborhood: "South Bloomington",
    lat: 39.1198, lng: -86.5097, tradition: "tibetan", location_type: "in-person",
    notes: "Open meditation session: sit in stillness, prayer, or meditation. Open to anyone regardless of tradition or experience. Free.",
    source_url: "https://tmbcc.org", event_url: "https://tmbcc.org/events/",
  },
  {
    org_id: "tmbcc", org_name: "Tibetan Mongolian Buddhist Cultural Center",
    title: "Sunday Buddhist Philosophy Teachings",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "3655 S Snoddy Road", city: "Bloomington", state: "IN", neighborhood: "South Bloomington",
    lat: 39.1198, lng: -86.5097, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Buddhist philosophy teachings. Open to all. Free. First Sunday of the month includes newcomer orientation at 2pm.",
    source_url: "https://tmbcc.org", event_url: "https://tmbcc.org/events/",
  },
  // KMC Bloomington — NKT Tibetan. Verified 2026-05-20.
  // 234 N. Morton St, Bloomington IN 47404. meditationinbloomington.org. Wix site, no iCal.
  {
    org_id: "kmc_bloomington", org_name: "Kadampa Meditation Center Bloomington",
    title: "Tuesday Evening Meditation Class",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 75,
    address: "234 N. Morton Street", city: "Bloomington", state: "IN", neighborhood: "Downtown Bloomington",
    lat: 39.1662, lng: -86.5340, tradition: "tibetan", location_type: "in-person",
    notes: "Drop-in class combining guided meditation with Buddhist teachings (Kadampa style). No experience needed. Suggested donation. Also available via Zoom for members.",
    source_url: "https://www.meditationinbloomington.org", event_url: "https://www.meditationinbloomington.org/calendar",
  },
  {
    org_id: "kmc_bloomington", org_name: "Kadampa Meditation Center Bloomington",
    title: "Wednesday Lunchtime Meditation",
    days: ["Wednesday"], time: { h: 12, m: 15 }, duration_min: 30,
    address: "234 N. Morton Street", city: "Bloomington", state: "IN", neighborhood: "Downtown Bloomington",
    lat: 39.1662, lng: -86.5340, tradition: "tibetan", location_type: "in-person",
    notes: "30-min lunchtime guided meditation. Drop-in, no experience needed. Suggested donation. Downtown Bloomington near IU campus.",
    source_url: "https://www.meditationinbloomington.org", event_url: "https://www.meditationinbloomington.org/calendar",
  },
  {
    org_id: "kmc_bloomington", org_name: "Kadampa Meditation Center Bloomington",
    title: "Sunday General Program",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "234 N. Morton Street", city: "Bloomington", state: "IN", neighborhood: "Downtown Bloomington",
    lat: 39.1662, lng: -86.5340, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly General Program: guided meditation + Buddhist teachings. Drop-in, all welcome. Suggested donation. Also available via streaming for members.",
    source_url: "https://www.meditationinbloomington.org", event_url: "https://www.meditationinbloomington.org/calendar",
  },
  // Open Mind Zen Indiana — Zen. Verified 2026-05-20.
  // Bloomington Friends Meeting House, 3820 E. Moores Pike, Bloomington IN 47402.
  {
    org_id: "open_mind_zen_indiana", org_name: "Open Mind Zen Indiana",
    title: "Monday Evening Zen Sit",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3820 E. Moores Pike", city: "Bloomington", state: "IN", neighborhood: "East Bloomington / Friends Meeting House",
    lat: 39.1539, lng: -86.4839, tradition: "zen", location_type: "in-person",
    notes: "Weekly Monday evening Zen practice: zazen sitting and walking meditation, koan study, dharma talks. Open to all; no experience required. Free (donations welcomed).",
    source_url: "https://openmindzenbloomington.org", event_url: "https://openmindzenbloomington.org/schedule/",
  },
  // Hoosier Heartland Shambhala Meditation Group — Shambhala. Verified 2026-05-20.
  // Three weekly sits at three Bloomington venues. hhsmg.shambhala.org
  {
    org_id: "hoosier_heartland_shambhala", org_name: "Hoosier Heartland Shambhala Meditation Group",
    title: "Monday Open Sit",
    days: ["Monday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "2120 N Fee Lane", city: "Bloomington", state: "IN", neighborhood: "North Bloomington / UU Church",
    lat: 39.1810, lng: -86.5282, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly open sit at Unitarian Universalist Church. Hybrid: in-person + Zoom. No experience required. Shambhala tradition (Chögyam Trungpa lineage). Free.",
    source_url: "https://hhsmg.shambhala.org", event_url: "https://hhsmg.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "hoosier_heartland_shambhala", org_name: "Hoosier Heartland Shambhala Meditation Group",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "3655 S Snoddy Road", city: "Bloomington", state: "IN", neighborhood: "South Bloomington / TMBCC",
    lat: 39.1198, lng: -86.5097, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly evening sit held at the Tibetan Mongolian Buddhist Cultural Center (TMBCC) campus. No experience required. Shambhala tradition. Free.",
    source_url: "https://hhsmg.shambhala.org", event_url: "https://hhsmg.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "hoosier_heartland_shambhala", org_name: "Hoosier Heartland Shambhala Meditation Group",
    title: "Friday Night Sit",
    days: ["Friday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "2401 N. Walnut Street", city: "Bloomington", state: "IN", neighborhood: "North Bloomington / Center for Wholism",
    lat: 39.1752, lng: -86.5253, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Friday evening sit at Center for Wholism. Instruction 6–6:30pm; group sitting and walking meditation 6:30–7:30pm. No experience required. Shambhala tradition. Free.",
    source_url: "https://hhsmg.shambhala.org", event_url: "https://hhsmg.shambhala.org/ongoing-offerings/",
  },

  // -----------------------------------------------------------------------
  // Cleveland, OH — Phase 3 (heartbeat 51)
  // -----------------------------------------------------------------------

  // Cleveland Shambhala Meditation Center — Lakewood, OH
  // shambhala-koeln.de iCal (center=240) returning 522; seeding recurring sits.
  // cleveland.shambhala.org/ongoing-offerings/
  {
    org_id: "cleveland_shambhala", org_name: "Cleveland Shambhala Meditation Center",
    title: "Sunday Morning Sit",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "17309 Madison Avenue", city: "Cleveland", state: "OH", neighborhood: "Lakewood",
    lat: 41.4815, lng: -81.8025, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Sunday morning open sit. Alternating sitting and walking meditation periods. No experience required; walk-in welcome. Shambhala tradition (Chögyam Trungpa lineage). Free.",
    source_url: "https://cleveland.shambhala.org", event_url: "https://cleveland.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "cleveland_shambhala", org_name: "Cleveland Shambhala Meditation Center",
    title: "Tuesday Evening Sit",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "17309 Madison Avenue", city: "Cleveland", state: "OH", neighborhood: "Lakewood",
    lat: 41.4815, lng: -81.8025, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Tuesday evening open sit. Alternating sitting and walking meditation periods. No experience required; walk-in welcome. Shambhala tradition. Free.",
    source_url: "https://cleveland.shambhala.org", event_url: "https://cleveland.shambhala.org/ongoing-offerings/",
  },
  {
    org_id: "cleveland_shambhala", org_name: "Cleveland Shambhala Meditation Center",
    title: "Wednesday Morning Sit",
    days: ["Wednesday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "17309 Madison Avenue", city: "Cleveland", state: "OH", neighborhood: "Lakewood",
    lat: 41.4815, lng: -81.8025, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Wednesday morning open sit. Alternating sitting and walking meditation periods. No experience required; walk-in welcome. Shambhala tradition. Free.",
    source_url: "https://cleveland.shambhala.org", event_url: "https://cleveland.shambhala.org/ongoing-offerings/",
  },

  // Insight Meditation Cleveland — Shaker Heights sitting group
  // First Unitarian Church of Cleveland, 21600 Shaker Blvd
  // imcleveland.org/groups/
  {
    org_id: "imc_cleveland", org_name: "Insight Meditation Cleveland",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "21600 Shaker Boulevard", city: "Cleveland", state: "OH", neighborhood: "Shaker Heights / First Unitarian Church",
    lat: 41.4726, lng: -81.5575, tradition: "vipassana", location_type: "in-person",
    notes: "Weekly Thursday evening Insight Meditation sitting group at First Unitarian Church of Cleveland. Includes guided sitting, walking meditation, and dharma discussion. Drop-in; no registration; dana-based. All levels welcome.",
    source_url: "https://imcleveland.org", event_url: "https://imcleveland.org/groups/",
  },

  // Crooked River Zen Center — Cleveland Heights, OH
  // Soto Zen; teacher Sensei Dean Williams. Site suspended on Bluehost.
  // szba.org/crooked-river-zen-center confirms schedule.
  {
    org_id: "crooked_river_zen", org_name: "Crooked River Zen Center",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "1813 Wilton Road", city: "Cleveland", state: "OH", neighborhood: "Cleveland Heights",
    lat: 41.5095, lng: -81.5695, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Tuesday evening zazen: two 15-minute sitting periods, kinhin (walking meditation), chanting, and short dharma talk. In-person + Google Meet. Drop-in welcome. Soto Zen; no experience required.",
    source_url: "https://www.crookedriverzen.org", event_url: "https://www.crookedriverzen.org",
  },
  {
    org_id: "crooked_river_zen", org_name: "Crooked River Zen Center",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1813 Wilton Road", city: "Cleveland", state: "OH", neighborhood: "Cleveland Heights",
    lat: 41.5095, lng: -81.5695, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Thursday evening zazen: two 25-minute sitting periods, kinhin, chanting, and dharma talk. In-person + Google Meet. Drop-in welcome. Soto Zen; no experience required.",
    source_url: "https://www.crookedriverzen.org", event_url: "https://www.crookedriverzen.org",
  },
  {
    org_id: "crooked_river_zen", org_name: "Crooked River Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "1813 Wilton Road", city: "Cleveland", state: "OH", neighborhood: "Cleveland Heights",
    lat: 41.5095, lng: -81.5695, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Sunday morning zazen: two 30-minute sitting periods, kinhin, chanting, and dharma talk. In-person + Google Meet. Drop-in welcome. Soto Zen; no experience required.",
    source_url: "https://www.crookedriverzen.org", event_url: "https://www.crookedriverzen.org",
  },

  // Cleveland Zazen Group — Cleveland Heights, OH
  // Kapleau/Rochester Zen lineage. 40+ year continuous practice. zencleveland.com
  {
    org_id: "cleveland_zazen_group", org_name: "Cleveland Zazen Group",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 30 }, duration_min: 75,
    address: "1813 Wilton Road", city: "Cleveland", state: "OH", neighborhood: "Cleveland Heights",
    lat: 41.5097, lng: -81.5697, tradition: "zen", location_type: "in-person",
    notes: "Weekly Tuesday evening zazen: two rounds of sitting and kinhin (walking meditation), occasional chanting. Kapleau/Rochester Zen lineage. Drop-in; no prior experience necessary.",
    source_url: "https://www.zencleveland.com", event_url: "https://www.zencleveland.com/schedule-events",
  },
  {
    org_id: "cleveland_zazen_group", org_name: "Cleveland Zazen Group",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "1813 Wilton Road", city: "Cleveland", state: "OH", neighborhood: "Cleveland Heights",
    lat: 41.5097, lng: -81.5697, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday morning zazen with group instruction, dharma talks, teisho, and work practice. Kapleau/Rochester Zen lineage. Drop-in; no prior experience necessary.",
    source_url: "https://www.zencleveland.com", event_url: "https://www.zencleveland.com/schedule-events",
  },

  // CloudWater Zendo — Parma, OH (southwest Cleveland metro)
  // Chan Buddhist and Pure Land (Dragon Flower Ch'an Temples). cloudwater.org
  {
    org_id: "cloudwater_zendo", org_name: "CloudWater Zendo",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "4388 W Pleasant Valley Road", city: "Cleveland", state: "OH", neighborhood: "Parma",
    lat: 41.3738, lng: -81.7645, tradition: "zen", location_type: "in-person",
    notes: "Weekly Tuesday evening: two periods of seated meditation, walking meditation, chanting, and dharma talk. Chan Buddhist and Pure Land tradition (Dragon Flower Ch'an Temples lineage). All welcome.",
    source_url: "https://cloudwater.org", event_url: "https://cloudwater.org",
  },
  {
    org_id: "cloudwater_zendo", org_name: "CloudWater Zendo",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "4388 W Pleasant Valley Road", city: "Cleveland", state: "OH", neighborhood: "Parma",
    lat: 41.3738, lng: -81.7645, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday morning group Zen meditation. Chan Buddhist and Pure Land tradition (Dragon Flower Ch'an Temples lineage). All welcome; no experience required.",
    source_url: "https://cloudwater.org", event_url: "https://cloudwater.org",
  },

  // ── Madison, WI — Phase 3 (heartbeat 52) ───────────────────────────────────

  // Kadampa Meditation Center Madison — 1825 S. Park St, Madison WI 53713
  // NKT Tibetan. meditationinmadison.org. No iCal (WordPress/MEC broken feed).
  {
    org_id: "kmc_madison", org_name: "Kadampa Meditation Center Madison",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "1825 S. Park Street", city: "Madison", state: "WI", neighborhood: "South Madison",
    lat: 43.0568, lng: -89.4019, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Sunday morning guided meditation class combining Buddhist teachings with meditation practice. NKT-IKBU tradition. Drop-in; suggested $12.",
    source_url: "https://www.meditationinmadison.org", event_url: "https://www.meditationinmadison.org/ongoing-classes/",
  },
  {
    org_id: "kmc_madison", org_name: "Kadampa Meditation Center Madison",
    title: "Meditation at Noon",
    days: ["Wednesday"], time: { h: 12, m: 0 }, duration_min: 30,
    address: "1825 S. Park Street", city: "Madison", state: "WI", neighborhood: "South Madison",
    lat: 43.0568, lng: -89.4019, tradition: "tibetan", location_type: "in-person",
    notes: "Midday drop-in meditation session. In-person only; $5 suggested donation.",
    source_url: "https://www.meditationinmadison.org", event_url: "https://www.meditationinmadison.org/ongoing-classes/",
  },
  {
    org_id: "kmc_madison", org_name: "Kadampa Meditation Center Madison",
    title: "Buddhist Wisdom for Daily Life",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "1825 S. Park Street", city: "Madison", state: "WI", neighborhood: "South Madison",
    lat: 43.0568, lng: -89.4019, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Thursday evening: guided meditation with Buddhist teachings. NKT-IKBU tradition. Drop-in; suggested $12.",
    source_url: "https://www.meditationinmadison.org", event_url: "https://www.meditationinmadison.org/ongoing-classes/",
  },

  // Madison Zen Center — 1820 Jefferson St, Madison WI 53711
  // Kapleau/Rochester lineage (Sensei Rick Smith). madisonzen.org. No iCal.
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 120,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday program: zazen sitting, kinhin (walking meditation), chanting, and dharma talk. Kapleau/Rochester Zen lineage. Drop-in; all levels welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Monday Evening Zazen",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Monday evening: three 25-minute rounds of zazen with kinhin and occasional private instruction. Drop-in welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Tuesday Morning Zazen",
    days: ["Tuesday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Early morning zazen, one 60-minute round. Kapleau/Rochester lineage. Drop-in welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 120,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Wednesday evening: three 35-minute rounds of zazen with kinhin and chanting. Kapleau/Rochester lineage. Drop-in welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Thursday Morning Zazen",
    days: ["Thursday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Early morning zazen, one 60-minute round. Kapleau/Rochester lineage. Drop-in welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },
  {
    org_id: "madison_zen_center", org_name: "Madison Zen Center",
    title: "Friday Morning Zazen",
    days: ["Friday"], time: { h: 6, m: 30 }, duration_min: 70,
    address: "1820 Jefferson Street", city: "Madison", state: "WI", neighborhood: "Regent / UW Campus Area",
    lat: 43.0617, lng: -89.3957, tradition: "zen", location_type: "in-person",
    notes: "Friday morning: zazen (one round) followed by chanting. Kapleau/Rochester lineage. Drop-in welcome.",
    source_url: "https://www.madisonzen.org", event_url: "https://www.madisonzen.org/about/schedule/",
  },

  // Snowflower Sangha — Friends Meetinghouse, 1704 Roberts Court, Madison WI 53711
  // Plum Village / Thich Nhat Hanh. snowflower.org. No iCal.
  {
    org_id: "snowflower_sangha", org_name: "Snowflower Sangha",
    title: "Tuesday Evening Sangha",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1704 Roberts Court", city: "Madison", state: "WI", neighborhood: "Vilas / Friends Meetinghouse",
    lat: 43.0676, lng: -89.3780, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Tuesday evening: sitting meditation, walking meditation, Dharma sharing, and chanting in the Plum Village / Thich Nhat Hanh tradition. In-person at Friends Meetinghouse + Zoom. Free; dana welcome.",
    source_url: "https://snowflower.org", event_url: "https://snowflower.org/whenandwhere/",
  },
  {
    org_id: "snowflower_sangha", org_name: "Snowflower Sangha",
    title: "Saturday Morning Sangha",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "1704 Roberts Court", city: "Madison", state: "WI", neighborhood: "Vilas / Friends Meetinghouse",
    lat: 43.0676, lng: -89.3780, tradition: "zen", location_type: "in-person",
    notes: "Weekly Saturday morning: sitting and walking meditation in the Plum Village tradition. In-person at Friends Meetinghouse. Free; dana welcome.",
    source_url: "https://snowflower.org", event_url: "https://snowflower.org/whenandwhere/",
  },

  // Diamond Way Buddhist Center Madison — 104 King St Suite 302, Madison WI 53703
  // Karma Kagyu / Ole Nydahl. diamondway.org/madison. No iCal.
  {
    org_id: "diamond_way_madison", org_name: "Diamond Way Buddhist Center Madison",
    title: "Sunday Evening Meditation",
    days: ["Sunday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "104 King Street, Suite 302", city: "Madison", state: "WI", neighborhood: "Downtown Madison",
    lat: 43.0740, lng: -89.3840, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Sunday evening: short talk followed by guided Diamond Way meditation. Karma Kagyu / Lama Ole Nydahl lineage. Free; no registration required.",
    source_url: "https://diamondway.org/madison/", event_url: "https://diamondway.org/madison/",
  },
  {
    org_id: "diamond_way_madison", org_name: "Diamond Way Buddhist Center Madison",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "104 King Street, Suite 302", city: "Madison", state: "WI", neighborhood: "Downtown Madison",
    lat: 43.0740, lng: -89.3840, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Wednesday evening: short talk followed by guided Diamond Way meditation. Karma Kagyu / Lama Ole Nydahl lineage. Free; no registration required.",
    source_url: "https://diamondway.org/madison/", event_url: "https://diamondway.org/madison/",
  },

  // ============================================================
  // Connecticut — Hartford / New Haven Phase 3 (heartbeat 53)
  // ============================================================

  // New Haven Zen Center — Kwan Um School of Zen. newhavenzen.org
  {
    org_id: "new_haven_zen", org_name: "New Haven Zen Center",
    title: "Wednesday Evening Sitting",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "193 Mansfield Street", city: "New Haven", state: "CT", neighborhood: "East Rock",
    lat: 41.3117, lng: -72.9278, tradition: "zen", location_type: "in-person",
    notes: "Weekly Wednesday evening zazen at the New Haven Zen Center (Kwan Um School of Zen). Schedule: 7pm chanting, 7:30pm sitting, walking, sitting. Newcomer orientation 2nd and 4th Wednesdays at 6:30pm. Drop-in welcome; free; dana appreciated.",
    source_url: "https://www.newhavenzen.org", event_url: "https://www.newhavenzen.org/schedule",
  },
  {
    org_id: "new_haven_zen", org_name: "New Haven Zen Center",
    title: "Sunday Morning Sitting",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 110,
    address: "193 Mansfield Street", city: "New Haven", state: "CT", neighborhood: "East Rock",
    lat: 41.3117, lng: -72.9278, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday morning program at the New Haven Zen Center (Kwan Um School of Zen). Sitting, walking, and chanting (9am–~10:50am) with dharma talk. Drop-in welcome; free; dana appreciated.",
    source_url: "https://www.newhavenzen.org", event_url: "https://www.newhavenzen.org/schedule",
  },

  // Shambhala Meditation Center of New Haven — Tibetan/Shambhala. newhaven.shambhala.org
  {
    org_id: "shambhala_new_haven", org_name: "Shambhala Meditation Center of New Haven",
    title: "Sunday Morning Open Meditation",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "493 Whitney Avenue, 2nd Floor", city: "New Haven", state: "CT", neighborhood: "East Rock / Whitney Avenue",
    lat: 41.3238, lng: -72.9303, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Sunday open meditation at Shambhala Meditation Center of New Haven (9:30–11:30am). Alternating sitting and walking periods with instruction available; dharma talk on the first Sunday of each month. Located at East Rock Health & Wellness. Drop-in welcome; suggested donation.",
    source_url: "https://newhaven.shambhala.org", event_url: "https://newhaven.shambhala.org/programs/monthly-calendar/",
  },

  // Odiyana Kadampa Meditation Center (NKT) — Glastonbury CT. meditationinconnecticut.org
  {
    org_id: "odiyana_kadampa", org_name: "Odiyana Kadampa Meditation Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "450 New London Turnpike", city: "Glastonbury", state: "CT", neighborhood: "Glastonbury (Hartford suburb)",
    lat: 41.7084, lng: -72.5950, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Sunday 'Meditation Made Easy' class at Odiyana Kadampa Meditation Center (NKT), Glastonbury CT (11am–12:15pm). Guided meditation with Buddhist philosophy in the Kadampa style. Open to all levels; drop-in welcome. Suggested $8–12; free for members.",
    source_url: "https://www.meditationinconnecticut.org", event_url: "https://www.meditationinconnecticut.org/calendar/",
  },
  {
    org_id: "odiyana_kadampa", org_name: "Odiyana Kadampa Meditation Center",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "450 New London Turnpike", city: "Glastonbury", state: "CT", neighborhood: "Glastonbury (Hartford suburb)",
    lat: 41.7084, lng: -72.5950, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Thursday evening meditation class at Odiyana Kadampa Meditation Center (NKT), Glastonbury CT (7–8:15pm). Guided meditation with Buddhist philosophy. Open to all levels; drop-in welcome. Suggested $8–12; free for members.",
    source_url: "https://www.meditationinconnecticut.org", event_url: "https://www.meditationinconnecticut.org/calendar/",
  },

  // Nalandabodhi Connecticut — Tibetan Kagyu/Nyingma. ct.nalandabodhi.org
  {
    org_id: "nalandabodhi_ct", org_name: "Nalandabodhi Connecticut",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 50,
    address: "3 Barnard Lane, Suite 305", city: "Bloomfield", state: "CT", neighborhood: "Bloomfield (Hartford suburb)",
    lat: 41.8438, lng: -72.7197, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Sunday morning meditation at Nalandabodhi Connecticut (10–10:50am), followed by dharma discussion (11–11:30am). Kagyu/Nyingma lineage of Dzogchen Ponlop Rinpoche. Hybrid in-person (Bloomfield) and Zoom. Free; open to all.",
    source_url: "https://ct.nalandabodhi.org", event_url: "https://ct.nalandabodhi.org/events/",
  },

  // Hartford Karma Thegsum Choling — Tibetan Karma Kagyu. ktchartford.org
  {
    org_id: "hartford_ktc", org_name: "Hartford Karma Thegsum Choling",
    title: "Tuesday Evening Practice",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "157 Elizabeth Street", city: "Hartford", state: "CT", neighborhood: "West End, Hartford",
    lat: 41.7627, lng: -72.6990, tradition: "tibetan", location_type: "in-person",
    notes: "Weekly Tuesday evening practice and study group at Hartford Karma Thegsum Choling (KTC), affiliated with Karma Triyana Dharmachakra (KTD Monastery), Woodstock NY — Karma Kagyu lineage of the Gyalwang Karmapa. Open to all; call (860) 232-8366 to confirm current schedule.",
    source_url: "https://ktchartford.org", event_url: "https://ktchartford.org",
  },

  // ============================================================
  // Omaha / Lincoln, NE Phase 3 (heartbeat 54)
  // ============================================================

  // Nebraska Zen Center / Heartland Temple — Soto Zen. nebraskazencenter.org
  {
    org_id: "nebraska_zen_center", org_name: "Nebraska Zen Center / Heartland Temple",
    title: "Sunday Open Zen",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "3625 Lafayette Avenue", city: "Omaha", state: "NE", neighborhood: "Bemis Park / Midtown Omaha",
    lat: 41.2613, lng: -96.0013, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday Open Zen at Nebraska Zen Center (10am–noon): zazen, kinhin, dharma talk, and tea. Newcomers arrive 9:15am for orientation. Founded 1975 in the lineage of Dainin Katagiri Roshi; one of the oldest Zen centers in the Midwest. Drop-in welcome; by donation.",
    source_url: "https://nebraskazencenter.org", event_url: "https://nebraskazencenter.org/programs/sunday-open-zen/",
  },
  {
    org_id: "nebraska_zen_center", org_name: "Nebraska Zen Center / Heartland Temple",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "3625 Lafayette Avenue", city: "Omaha", state: "NE", neighborhood: "Bemis Park / Midtown Omaha",
    lat: 41.2613, lng: -96.0013, tradition: "zen", location_type: "in-person",
    notes: "Weekly Wednesday evening zazen at Nebraska Zen Center (7pm): two 30-minute zazen periods with kinhin, Fukanzazengi recitation, and dharma discussion. Drop-in welcome; by donation.",
    source_url: "https://nebraskazencenter.org", event_url: "https://nebraskazencenter.org/schedule/",
  },
  {
    org_id: "nebraska_zen_center", org_name: "Nebraska Zen Center / Heartland Temple",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 0 }, duration_min: 90,
    address: "3625 Lafayette Avenue", city: "Omaha", state: "NE", neighborhood: "Bemis Park / Midtown Omaha",
    lat: 41.2613, lng: -96.0013, tradition: "zen", location_type: "hybrid",
    notes: "Weekday morning zazen at Nebraska Zen Center (6–7:30am), in-person and Zoom. Open to all practitioners; no experience required. By donation.",
    source_url: "https://nebraskazencenter.org", event_url: "https://nebraskazencenter.org/schedule/",
  },

  // Flatwater Collective — Pluralist / non-sectarian Buddhist. flatwatercollective.org
  {
    org_id: "flatwater_collective", org_name: "Flatwater Collective",
    title: "Meditation Practice and Reflection",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1219 Leavenworth Street", city: "Omaha", state: "NE", neighborhood: "Downtown Omaha",
    lat: 41.2571, lng: -95.9350, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Thursday evening program at Flatwater Collective (7–8pm): dharma talk and sitting meditation. Beginner-friendly, freely offered. Non-sectarian Buddhist community in downtown Omaha. Drop-in welcome; dana appreciated.",
    source_url: "https://www.flatwatercollective.org", event_url: "https://www.flatwatercollective.org/calendar",
  },
  {
    org_id: "flatwater_collective", org_name: "Flatwater Collective",
    title: "Sunday Practice",
    days: ["Sunday"], time: { h: 16, m: 0 }, duration_min: 60,
    address: "1219 Leavenworth Street", city: "Omaha", state: "NE", neighborhood: "Downtown Omaha",
    lat: 41.2571, lng: -95.9350, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Sunday Practice at Flatwater Collective (4–5pm): guided and silent meditation with a different teacher each week. Non-sectarian Buddhist community. Drop-in welcome; dana appreciated.",
    source_url: "https://www.flatwatercollective.org", event_url: "https://www.flatwatercollective.org/calendar",
  },

  // Honey Locust Sangha — Plum Village / Thich Nhat Hanh. honeylocustsangha.org
  {
    org_id: "honey_locust_sangha", org_name: "Honey Locust Sangha",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 120,
    address: "7641 Pacific Street", city: "Omaha", state: "NE", neighborhood: "Midtown / Pacific Street",
    lat: 41.2376, lng: -96.0484, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Monday evening at Honey Locust Sangha (6:30–8:30pm) at The Yoga Path: sitting meditation, walking meditation, and dharma discussion in the Plum Village tradition of Thich Nhat Hanh. Zoom also available. Free; open to all.",
    source_url: "https://honeylocustsangha.org", event_url: "https://honeylocustsangha.org",
  },
  {
    org_id: "honey_locust_sangha", org_name: "Honey Locust Sangha",
    title: "Friday Evening Sitting",
    days: ["Friday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "7641 Pacific Street", city: "Omaha", state: "NE", neighborhood: "Midtown / Pacific Street",
    lat: 41.2376, lng: -96.0484, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Friday evening at Honey Locust Sangha (6–7pm) at The Yoga Path: sitting and walking meditation in noble silence. Plum Village tradition of Thich Nhat Hanh. Zoom also available. Free; open to all.",
    source_url: "https://honeylocustsangha.org", event_url: "https://honeylocustsangha.org",
  },

  // Lincoln Zen Center — Soto Zen. lincolnzencenter.org
  {
    org_id: "lincoln_zen_center", org_name: "Lincoln Zen Center",
    title: "Sunday Morning Sitting",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "3701 O Street, Suite 204", city: "Lincoln", state: "NE", neighborhood: "Near South Lincoln",
    lat: 40.8057, lng: -96.6720, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday morning program at Lincoln Zen Center (10:30am–noon): sitting meditation followed by dharma talk and discussion. Soto Zen. Drop-in welcome; no experience required.",
    source_url: "https://www.lincolnzencenter.org", event_url: "https://www.lincolnzencenter.org/calendar",
  },
  {
    org_id: "lincoln_zen_center", org_name: "Lincoln Zen Center",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 17, m: 30 }, duration_min: 75,
    address: "3701 O Street, Suite 204", city: "Lincoln", state: "NE", neighborhood: "Near South Lincoln",
    lat: 40.8057, lng: -96.6720, tradition: "zen", location_type: "in-person",
    notes: "Weekly Monday evening sitting at Lincoln Zen Center (5:30–6:45pm). Beginner instruction available. Soto Zen. Drop-in welcome; no experience required.",
    source_url: "https://www.lincolnzencenter.org", event_url: "https://www.lincolnzencenter.org/calendar",
  },
  {
    org_id: "lincoln_zen_center", org_name: "Lincoln Zen Center",
    title: "Wednesday Morning Sitting",
    days: ["Wednesday"], time: { h: 10, m: 30 }, duration_min: 75,
    address: "3701 O Street, Suite 204", city: "Lincoln", state: "NE", neighborhood: "Near South Lincoln",
    lat: 40.8057, lng: -96.6720, tradition: "zen", location_type: "in-person",
    notes: "Weekly Wednesday morning sitting at Lincoln Zen Center (10:30–11:45am). Soto Zen. Drop-in welcome; no experience required.",
    source_url: "https://www.lincolnzencenter.org", event_url: "https://www.lincolnzencenter.org/calendar",
  },

  // ============================================================
  // Boise, ID — Phase 3 (heartbeat 55)
  // ============================================================

  // Boise Zen Center — Soto Zen (SZBA). boisezencenter.org
  {
    org_id: "boise_zen_center", org_name: "Boise Zen Center",
    title: "Wednesday Morning Zazen",
    days: ["Wednesday"], time: { h: 7, m: 0 }, duration_min: 90,
    address: "1524 W. Hays Street, Suite 101a", city: "Boise", state: "ID", neighborhood: "Downtown Boise",
    lat: 43.6194, lng: -116.2052, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Wednesday morning zazen at Boise Zen Center (7–8:30am): zazen and kinhin, in-person and Zoom. Soto Zen (SZBA member), teacher Jisen Coghlan. Drop-in welcome; donation-based.",
    source_url: "https://www.boisezencenter.org", event_url: "https://www.boisezencenter.org/schedule.html",
  },
  {
    org_id: "boise_zen_center", org_name: "Boise Zen Center",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 70,
    address: "1524 W. Hays Street, Suite 101a", city: "Boise", state: "ID", neighborhood: "Downtown Boise",
    lat: 43.6194, lng: -116.2052, tradition: "zen", location_type: "in-person",
    notes: "Weekly Thursday evening zazen at Boise Zen Center (6–7:10pm): two sitting periods with kinhin, in-person. Soto Zen. Drop-in welcome; donation-based.",
    source_url: "https://www.boisezencenter.org", event_url: "https://www.boisezencenter.org/schedule.html",
  },
  {
    org_id: "boise_zen_center", org_name: "Boise Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 8, m: 0 }, duration_min: 90,
    address: "1524 W. Hays Street, Suite 101a", city: "Boise", state: "ID", neighborhood: "Downtown Boise",
    lat: 43.6194, lng: -116.2052, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Saturday morning zazen at Boise Zen Center (8–9:30am): zazen and kinhin, in-person and Zoom. First Saturday monthly includes Introduction to Meditation. Soto Zen. Drop-in welcome; donation-based.",
    source_url: "https://www.boisezencenter.org", event_url: "https://www.boisezencenter.org/schedule.html",
  },

  // Empty Gate Zen Center Boise — Kwan Um School of Zen. bibscenter.org
  {
    org_id: "empty_gate_zen_boise", org_name: "Empty Gate Zen Center Boise",
    title: "Morning Sitting",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "901 N. 15th Street", city: "Boise", state: "ID", neighborhood: "North End Boise",
    lat: 43.6218, lng: -116.2118, tradition: "zen", location_type: "hybrid",
    notes: "Weekday morning sitting at Empty Gate Zen Center Boise (6:30–7:30am) at BIBS: sitting and kinhin, in-person and Zoom. Kwan Um School of Zen (Korean Zen), teacher Jeff Kitzes (Zen Master Bon Soeng). Drop-in welcome.",
    source_url: "https://bibscenter.org", event_url: "https://bibscenter.org/class-calendar/",
  },
  {
    org_id: "empty_gate_zen_boise", org_name: "Empty Gate Zen Center Boise",
    title: "Thursday Evening Sitting",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "901 N. 15th Street", city: "Boise", state: "ID", neighborhood: "North End Boise",
    lat: 43.6218, lng: -116.2118, tradition: "zen", location_type: "hybrid",
    notes: "Weekly Thursday evening sitting at Empty Gate Zen Center Boise (7pm) at BIBS, in-person and Zoom. Kwan Um School of Zen. Drop-in welcome.",
    source_url: "https://bibscenter.org", event_url: "https://bibscenter.org/class-calendar/",
  },

  // Boise Insight Sangha — Insight Meditation. boiseinsightsangha.wordpress.com
  {
    org_id: "boise_insight_sangha", org_name: "Boise Insight Sangha",
    title: "Tuesday Evening Sitting",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "901 N. 15th Street", city: "Boise", state: "ID", neighborhood: "North End Boise",
    lat: 43.6218, lng: -116.2118, tradition: "theravada", location_type: "in-person",
    notes: "Weekly Tuesday evening at Boise Insight Sangha (6–7:30pm) at BIBS: sitting meditation and dharma discussion. Insight Meditation tradition. Drop-in welcome; open to all levels.",
    source_url: "https://boiseinsightsangha.wordpress.com", event_url: "https://boiseinsightsangha.wordpress.com",
  },

  // Beginner's Mind Sangha — Plum Village / Thich Nhat Hanh. beginnersmindsangha.org
  {
    org_id: "beginners_mind_sangha_boise", org_name: "Beginner's Mind Sangha",
    title: "Wednesday Evening Practice",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "901 N. 15th Street", city: "Boise", state: "ID", neighborhood: "North End Boise",
    lat: 43.6218, lng: -116.2118, tradition: "pluralist", location_type: "in-person",
    notes: "Weekly Wednesday evening at Beginner's Mind Sangha (7–8:15pm) at BIBS: sitting meditation, walking meditation, and dharma sharing. Plum Village tradition (Order of Interbeing, Thich Nhat Hanh lineage). Free; open to all.",
    source_url: "https://www.beginnersmindsangha.org", event_url: "https://www.beginnersmindsangha.org",
  },
  {
    org_id: "beginners_mind_sangha_boise", org_name: "Beginner's Mind Sangha",
    title: "Sunday Morning Sangha",
    days: ["Sunday"], time: { h: 10, m: 15 }, duration_min: 90,
    address: "901 N. 15th Street", city: "Boise", state: "ID", neighborhood: "North End Boise",
    lat: 43.6218, lng: -116.2118, tradition: "pluralist", location_type: "hybrid",
    notes: "Weekly Sunday morning at Beginner's Mind Sangha (10:15–11:45am) at BIBS: sitting meditation and dharma discussion, in-person and Zoom. Third Sunday includes Three Jewels ceremony; fifth Sunday is a Day of Mindfulness. Plum Village tradition. Free; open to all.",
    source_url: "https://www.beginnersmindsangha.org", event_url: "https://www.beginnersmindsangha.org",
  },

  // Heart of the Dharma — Nyingma Tibetan Buddhism. heartofdharma.org
  {
    org_id: "heart_of_the_dharma_boise", org_name: "Heart of the Dharma",
    title: "Sunday Practice",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "1627 S. Orchard Street, Suite 200", city: "Boise", state: "ID", neighborhood: "South Boise",
    lat: 43.5935, lng: -116.2210, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Sunday practice at Heart of the Dharma (11am–12:15pm): in-person and livestream. Nyingma Tibetan Buddhism, teacher Dana Marsh (ordained by Anam Thubten Rinpoche). Dana-based; open to all.",
    source_url: "https://heartofdharma.org", event_url: "https://heartofdharma.org/calendar",
  },
  {
    org_id: "heart_of_the_dharma_boise", org_name: "Heart of the Dharma",
    title: "Tuesday Evening Practice",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1627 S. Orchard Street, Suite 200", city: "Boise", state: "ID", neighborhood: "South Boise",
    lat: 43.5935, lng: -116.2210, tradition: "tibetan", location_type: "online",
    notes: "Weekly Tuesday evening practice at Heart of the Dharma (7pm): online/livestream only. Nyingma Tibetan Buddhism. Dana-based; open to all.",
    source_url: "https://heartofdharma.org", event_url: "https://heartofdharma.org/calendar",
  },

  // ============================================================
  // Spokane, WA — Phase 3 (heartbeat 56)
  // ============================================================
  // Note: Zen Center of Spokane has a live iCal feed — events seeded via abraxis_ingest.py
  // Recurring sits seeded here: Buddhist Institute of Universal Compassion (BIUC)

  // Buddhist Institute of Universal Compassion — Gelug Tibetan. universalcompassion.org
  {
    org_id: "biuc_spokane", org_name: "Buddhist Institute of Universal Compassion",
    title: "Saturday Morning Meditation and Teachings",
    days: ["Saturday"], time: { h: 9, m: 30 }, duration_min: 150,
    address: "728 E Rich Ave", city: "Spokane", state: "WA", neighborhood: "East Spokane",
    lat: 47.6608, lng: -117.3812, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Saturday morning at Buddhist Institute of Universal Compassion (9:30am–12pm): meditation and teachings. Gelug Tibetan Buddhism, led by Venerable Geshe Thupten Phelgye. In-person at 728 E Rich Ave + Zoom (ID: 890 7744 2439). Open to all; dana-based.",
    source_url: "https://www.universalcompassion.org", event_url: "https://www.universalcompassion.org/schedule",
  },
  {
    org_id: "biuc_spokane", org_name: "Buddhist Institute of Universal Compassion",
    title: "Sunday Morning Meditation and Teachings",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "728 E Rich Ave", city: "Spokane", state: "WA", neighborhood: "East Spokane",
    lat: 47.6608, lng: -117.3812, tradition: "tibetan", location_type: "hybrid",
    notes: "Weekly Sunday morning at Buddhist Institute of Universal Compassion (10am–12pm): meditation and teachings. Gelug Tibetan Buddhism, led by Venerable Geshe Thupten Phelgye. In-person at 728 E Rich Ave + Zoom (ID: 890 7744 2439). Open to all; dana-based.",
    source_url: "https://www.universalcompassion.org", event_url: "https://www.universalcompassion.org/schedule",
  },

  // ============================================================
  // Fresno, CA — Phase 3 (heartbeat 57)
  // ============================================================

  // Zen Center of Fresno — Soto Zen (Central Valley Zen Foundation). zenfresno.org
  {
    org_id: "zen_center_fresno", org_name: "Zen Center of Fresno",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "371 E. Bullard Ave., Suite 102", city: "Fresno", state: "CA", neighborhood: "Central Fresno",
    lat: 36.8240, lng: -119.7965, tradition: "zen", location_type: "in_person",
    notes: "Weekly Saturday morning at Zen Center of Fresno (9am–11am): two 25-min zazen periods with kinhin (walking meditation), dharma talk at 10am, and closing vows. Soto Zen (Central Valley Zen Foundation). Drop-in welcome; free.",
    source_url: "https://zenfresno.org", event_url: "https://zenfresno.org/schedule",
  },

  // Fresno Buddhist Temple — Jodo Shinshu (BCA). fresnobuddhisttemple.org
  {
    org_id: "fresno_buddhist_temple", org_name: "Fresno Buddhist Temple",
    title: "Sunday Meditation Class",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 45,
    address: "2690 E. Alluvial Ave.", city: "Fresno", state: "CA", neighborhood: "Northeast Fresno",
    lat: 36.8776, lng: -119.7590, tradition: "other", location_type: "in_person",
    notes: "Weekly Sunday Meditation Class at Fresno Buddhist Temple (8:30–9:15am): sitting and walking meditation in the Hondo. Jodo Shinshu / Buddhist Churches of America. Open to all; donations welcome.",
    source_url: "https://fresnobuddhisttemple.org", event_url: "https://fresnobuddhisttemple.org/buddhist-retreat-sundays-mindful-meditation-dharma-discussion/",
  },
  {
    org_id: "fresno_buddhist_temple", org_name: "Fresno Buddhist Temple",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 45,
    address: "2690 E. Alluvial Ave.", city: "Fresno", state: "CA", neighborhood: "Northeast Fresno",
    lat: 36.8776, lng: -119.7590, tradition: "other", location_type: "hybrid",
    notes: "Weekly Thursday Evening Meditation with Rev. Kaz at Fresno Buddhist Temple (7–7:45pm): hybrid in-person + Zoom. Email the temple for the Zoom link. Jodo Shinshu / Buddhist Churches of America. Free; donations welcome.",
    source_url: "https://fresnobuddhisttemple.org", event_url: "https://fresnobuddhisttemple.org",
  },

  // Asheville, NC — Phase 3 (heartbeat 58)
  // -------------------------------------------------------------------------

  // Zen Center of Asheville — Soto Zen. zcasheville.org
  // Morning zazen: Mon/Wed/Fri 6–6:50am
  {
    org_id: "zen_center_asheville", org_name: "Zen Center of Asheville",
    title: "Morning Zazen",
    days: ["Monday", "Wednesday", "Friday"], time: { h: 6, m: 0 }, duration_min: 50,
    address: "227 Edgewood Rd", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.6182, lng: -82.5564, tradition: "zen", location_type: "in_person",
    notes: "Monday/Wednesday/Friday morning zazen at Zen Center of Asheville (6–6:50am): 40 minutes of seated meditation. Soto Zen. Drop-in welcome; free (dana accepted).",
    source_url: "https://zcasheville.org", event_url: "https://zcasheville.org/schedule.htm",
  },
  // Saturday extended morning
  {
    org_id: "zen_center_asheville", org_name: "Zen Center of Asheville",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 6, m: 0 }, duration_min: 100,
    address: "227 Edgewood Rd", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.6182, lng: -82.5564, tradition: "zen", location_type: "in_person",
    notes: "Saturday extended zazen at Zen Center of Asheville (6–7:40am): two 40-min zazen periods with kinhin (walking meditation) and closing Heart Sutra chant. Soto Zen. Drop-in welcome; free.",
    source_url: "https://zcasheville.org", event_url: "https://zcasheville.org/schedule.htm",
  },
  // Tuesday evening zazen + talk
  {
    org_id: "zen_center_asheville", org_name: "Zen Center of Asheville",
    title: "Evening Zazen & Dharma Talk",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "227 Edgewood Rd", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.6182, lng: -82.5564, tradition: "zen", location_type: "in_person",
    notes: "Tuesday evening at Zen Center of Asheville (7–8:30pm): 30-min zazen, then 7:30–8:30pm dharma talk and discussion. Dana $10 requested. See dharma-study page for current speaker schedule.",
    source_url: "https://zcasheville.org", event_url: "https://zcasheville.org/schedule.htm",
  },

  // Mountain Mindfulness Sangha of Asheville — Plum Village / TNH. mountainmindfulness.org
  {
    org_id: "mountain_mindfulness_asheville", org_name: "Mountain Mindfulness Sangha of Asheville",
    title: "Thursday Evening Sangha",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "227 Edgewood Road", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.6182, lng: -82.5564, tradition: "other", location_type: "in_person",
    notes: "Weekly Thursday evening at Mountain Mindfulness Sangha (7–8:30pm) at Asheville Friends Meeting, 227 Edgewood Rd. Four rotating formats: 1st Thu: Heart Sutra chanting; 2nd Thu: Plum Village book reading; 3rd Thu: silent sitting and walking; 4th Thu: Five Mindfulness Trainings recitation. Plum Village / Thich Nhat Hanh tradition. Drop-in; free.",
    source_url: "https://www.mountainmindfulness.org", event_url: "https://www.mountainmindfulness.org/weekly-meditation-schedule.html",
  },

  // Asheville Insight Meditation — Vipassana/Theravada. ashevillemeditation.com
  {
    org_id: "asheville_insight_meditation", org_name: "Asheville Insight Meditation",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "85 Weaverville Road, Unit 5", city: "Woodfin", state: "NC", neighborhood: "Woodfin (North Asheville metro)",
    lat: 35.6481, lng: -82.5802, tradition: "theravada", location_type: "hybrid",
    notes: "Thursday Evening Meditation at Asheville Insight Meditation (7–8:30pm): 30-min guided meditation, 30-min dharma talk, 30-min Q&A/discussion. In-person at 85 Weaverville Road, Unit 5, Woodfin, plus Zoom. Vipassana / Insight tradition. Drop-in; free.",
    source_url: "https://www.ashevillemeditation.com", event_url: "https://www.ashevillemeditation.com/weekly-schedule/",
  },

  // Anattasati Magga — Soto Zen lay sangha. anattasatimagga.org
  {
    org_id: "anattasati_magga", org_name: "Anattasati Magga",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "32 Mineral Dust Drive", city: "Asheville", state: "NC", neighborhood: "West Asheville",
    lat: 35.5668, lng: -82.6224, tradition: "zen", location_type: "hybrid",
    notes: "Sunday morning at Anattasati Magga (10am–12pm): 30-min sitting meditation, chants and recitations, and a dharma class. In-person at 32 Mineral Dust Drive (7 quiet acres, West Asheville) or Zoom. Soto Zen lay sangha. 2nd Sunday includes new-student orientation. Free; donations welcome.",
    source_url: "https://anattasatimagga.org", event_url: "https://anattasatimagga.org/practice/meditation/",
  },

  // ── Asheville Shambhala Meditation Center — Tibetan/Shambhala. asheville.shambhala.org
  // 60 N Merrimon Ave, Suite 113 (Shops at Reynolds Village), Asheville NC 28804.
  // Cloudflare blocks iCal; seeded recurring.
  {
    org_id: "asheville_shambhala", org_name: "Asheville Shambhala Meditation Center",
    title: "Thursday Evening Sitting Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "60 N Merrimon Ave, Suite 113", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.5952, lng: -82.5551, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday Evening Sitting Meditation (6–7pm) at Asheville Shambhala Meditation Center, 60 N Merrimon Ave Suite 113, Asheville NC 28804. Drop-in; free instruction available. Shambhala Buddhist tradition (Chogyam Trungpa lineage). asheville.shambhala.org.",
    source_url: "https://asheville.shambhala.org", event_url: "https://asheville.shambhala.org/programs/regular-programs/",
  },
  {
    org_id: "asheville_shambhala", org_name: "Asheville Shambhala Meditation Center",
    title: "Sunday Morning Sitting Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "60 N Merrimon Ave, Suite 113", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.5952, lng: -82.5551, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Sitting Meditation (10am–12pm) at Asheville Shambhala Meditation Center, 60 N Merrimon Ave Suite 113, Asheville NC 28804. Sitting meditation with chants; drop-in welcome; free instruction available. Shambhala Buddhist tradition. asheville.shambhala.org.",
    source_url: "https://asheville.shambhala.org", event_url: "https://asheville.shambhala.org/programs/regular-programs/",
  },

  // ── Kalyāṇa-Mitta Meditation Center — Thai Forest Theravada. mittameditation.com
  // 122 Arlington St, Unit B, Asheville NC 28801. Resident monk Ajahn Kumāro Bhikkhu (Ajahn Chah lineage).
  {
    org_id: "kalyana_mitta_asheville", org_name: "Kalyāṇa-Mitta Meditation Center",
    title: "Morning Meditation",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "122 Arlington St, Unit B", city: "Asheville", state: "NC", neighborhood: "Downtown Asheville",
    lat: 35.5750, lng: -82.5565, tradition: "theravada", location_type: "in-person",
    notes: "Weekday Morning Meditation (6:30–7:30am, Mon–Fri) at Kalyāṇa-Mitta Meditation Center, 122 Arlington St Unit B, Asheville NC 28801. Thai Forest Theravada (Ajahn Chah lineage), led by resident monk Ajahn Kumāro Bhikkhu. Open to all; free. mittameditation.com.",
    source_url: "https://www.mittameditation.com", event_url: "https://www.mittameditation.com/group-meditation/",
  },
  {
    org_id: "kalyana_mitta_asheville", org_name: "Kalyāṇa-Mitta Meditation Center",
    title: "Weekend Morning Meditation",
    days: ["Saturday", "Sunday"], time: { h: 6, m: 30 }, duration_min: 120,
    address: "122 Arlington St, Unit B", city: "Asheville", state: "NC", neighborhood: "Downtown Asheville",
    lat: 35.5750, lng: -82.5565, tradition: "theravada", location_type: "in-person",
    notes: "Weekend Morning Meditation (6:30–8:30am, Sat–Sun) at Kalyāṇa-Mitta Meditation Center, 122 Arlington St Unit B, Asheville NC 28801. Extended morning sit; Thai Forest Theravada. Open to all; free. mittameditation.com.",
    source_url: "https://www.mittameditation.com", event_url: "https://www.mittameditation.com/group-meditation/",
  },
  {
    org_id: "kalyana_mitta_asheville", org_name: "Kalyāṇa-Mitta Meditation Center",
    title: "Evening Meditation",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "122 Arlington St, Unit B", city: "Asheville", state: "NC", neighborhood: "Downtown Asheville",
    lat: 35.5750, lng: -82.5565, tradition: "theravada", location_type: "in-person",
    notes: "Evening Meditation (5:30–6:30pm, daily) at Kalyāṇa-Mitta Meditation Center, 122 Arlington St Unit B, Asheville NC 28801. Thai Forest Theravada (Ajahn Chah lineage), led by resident monk Ajahn Kumāro Bhikkhu. Open to all; free. mittameditation.com.",
    source_url: "https://www.mittameditation.com", event_url: "https://www.mittameditation.com/group-meditation/",
  },

  // ── Urban Dharma — Drikung Kagyu Tibetan. udharmanc.com
  // 697 C Haywood Rd, West Asheville NC 28806. Teacher: Hun Lye (vajra master, Drikung Kagyu).
  {
    org_id: "urban_dharma_asheville", org_name: "Urban Dharma",
    title: "Open Sangha",
    days: ["Thursday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "697 C Haywood Rd", city: "Asheville", state: "NC", neighborhood: "West Asheville",
    lat: 35.5775, lng: -82.5820, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday Open Sangha (7:30–9pm) at Urban Dharma, 697 C Haywood Rd, West Asheville NC 28806. Guided meditation followed by dharma discussion; open to all, drop-in welcome. Drikung Kagyu Tibetan Buddhist tradition, led by Hun Lye (vajra master). Free or by donation. udharmanc.com.",
    source_url: "https://www.udharmanc.com", event_url: "https://www.udharmanc.com/programs",
  },
  {
    org_id: "urban_dharma_asheville", org_name: "Urban Dharma",
    title: "Calm Abiding (Shamatha) Meditation",
    days: ["Tuesday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "697 C Haywood Rd", city: "Asheville", state: "NC", neighborhood: "West Asheville",
    lat: 35.5775, lng: -82.5820, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Calm Abiding / Shamatha (7:30–8:30pm) at Urban Dharma, 697 C Haywood Rd, West Asheville NC 28806. Structured shamatha meditation practice; suitable for beginners and experienced. Drikung Kagyu Tibetan tradition. Free or by donation. udharmanc.com.",
    source_url: "https://www.udharmanc.com", event_url: "https://www.udharmanc.com/programs",
  },

  // ── Integrated Dharma — Southern Dharma Retreat Center weekly sit. southerndharma.org
  // 227 Edgewood Rd (Asheville Friends Meeting), Asheville NC 28804. Teacher: David McKay.
  {
    org_id: "integrated_dharma_asheville", org_name: "Integrated Dharma",
    title: "Sunday Evening Community Sit",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "227 Edgewood Rd", city: "Asheville", state: "NC", neighborhood: "North Asheville",
    lat: 35.6182, lng: -82.5564, tradition: "zen", location_type: "in-person",
    notes: "Sunday Evening Community Sit (6–7:30pm) at Asheville Friends Meeting, 227 Edgewood Rd, Asheville NC 28804. Led by David McKay (18 years Zen monastery training), sponsored by Southern Dharma Retreat Center. Tea, guided/silent meditation, dharma talk, and discussion. Nonsectarian approach. Drop-in; free. southerndharma.org.",
    source_url: "https://southerndharma.org/programs-in-asheville-and-online/", event_url: "https://southerndharma.org/programs-in-asheville-and-online/",
  },

  // Burlington Buddhist Sangha — Insight/Theravada. burlingtonbuddhist.org
  // 1st, 2nd, 3rd Sundays in-person; 4th Sunday Zoom-only (not seeded)
  {
    org_id: "burlington_buddhist_sangha", org_name: "Burlington Buddhist Sangha",
    title: "Sunday Sit & Dharma Talk",
    days: ["Sunday"], week_of_month: 1, time: { h: 9, m: 30 }, duration_min: 120,
    address: "187 S Winooski Ave", city: "Burlington", state: "VT", neighborhood: "Downtown Burlington",
    lat: 44.4710, lng: -73.2135, tradition: "theravada", location_type: "in-person",
    notes: "Burlington Buddhist Sangha 1st Sunday (9:30–11:30am): sitting meditation, dharma talk, and discussion at the Burlington Shambhala Center (187 S Winooski Ave). Peer-led Insight Meditation community. Drop-in for experienced practitioners; dana-based, free.",
    source_url: "https://burlingtonbuddhist.org", event_url: "https://burlingtonbuddhist.org",
  },
  {
    org_id: "burlington_buddhist_sangha", org_name: "Burlington Buddhist Sangha",
    title: "Sunday Sit & Dharma Talk",
    days: ["Sunday"], week_of_month: 2, time: { h: 9, m: 30 }, duration_min: 120,
    address: "187 S Winooski Ave", city: "Burlington", state: "VT", neighborhood: "Downtown Burlington",
    lat: 44.4710, lng: -73.2135, tradition: "theravada", location_type: "in-person",
    notes: "Burlington Buddhist Sangha 2nd Sunday (9:30–11:30am): sitting meditation, dharma talk, and discussion at the Burlington Shambhala Center (187 S Winooski Ave). Peer-led Insight Meditation community. Drop-in for experienced practitioners; dana-based, free.",
    source_url: "https://burlingtonbuddhist.org", event_url: "https://burlingtonbuddhist.org",
  },
  {
    org_id: "burlington_buddhist_sangha", org_name: "Burlington Buddhist Sangha",
    title: "Sunday Sit & Dharma Talk",
    days: ["Sunday"], week_of_month: 3, time: { h: 9, m: 30 }, duration_min: 120,
    address: "187 S Winooski Ave", city: "Burlington", state: "VT", neighborhood: "Downtown Burlington",
    lat: 44.4710, lng: -73.2135, tradition: "theravada", location_type: "in-person",
    notes: "Burlington Buddhist Sangha 3rd Sunday (9:30–11:30am): sitting meditation, dharma talk, and discussion at the Burlington Shambhala Center (187 S Winooski Ave). Peer-led Insight Meditation community. Drop-in for experienced practitioners; dana-based, free.",
    source_url: "https://burlingtonbuddhist.org", event_url: "https://burlingtonbuddhist.org",
  },

  // Burlington Dharma Collective — Vajrayana (Lama Rod Owens / Bhumisparsha). burlingtondharmacollective.com
  {
    org_id: "burlington_dharma_collective", org_name: "Burlington Dharma Collective",
    title: "Weekly Meditation",
    days: ["Friday"], time: { h: 8, m: 0 }, duration_min: 45,
    address: "241 N Winooski Ave", city: "Burlington", state: "VT", neighborhood: "Old North End Burlington",
    lat: 44.4777, lng: -73.2126, tradition: "tibetan", location_type: "in-person",
    notes: "Burlington Dharma Collective weekly meditation (Friday 8–8:45am) at Outright VT (241 N Winooski Ave, side door from driveway). Vajrayana community led by Zac Ispa-Landa (student of Lama Rod Owens, Bhumisparsha lineage). Fully open drop-in; donations welcome.",
    source_url: "https://www.burlingtondharmacollective.com", event_url: "https://www.burlingtondharmacollective.com",
  },
  {
    org_id: "burlington_dharma_collective", org_name: "Burlington Dharma Collective",
    title: "Monday Night Dharma",
    days: ["Monday"], week_of_month: 2, time: { h: 19, m: 0 }, duration_min: 90,
    address: "241 N Winooski Ave", city: "Burlington", state: "VT", neighborhood: "Old North End Burlington",
    lat: 44.4777, lng: -73.2126, tradition: "tibetan", location_type: "in-person",
    notes: "Burlington Dharma Collective Monday Night Dharma (2nd Monday monthly, 7–8:30pm) at Outright VT (241 N Winooski Ave). Vajrayana dharma discussion and practice. Led by Zac Ispa-Landa (Bhumisparsha / Lama Rod Owens lineage). Open to all; donations welcome.",
    source_url: "https://www.burlingtondharmacollective.com", event_url: "https://www.burlingtondharmacollective.com",
  },

  // -------------------------------------------------------------------------
  // Eugene, OR — Phase 3 (heartbeat 60)
  // -------------------------------------------------------------------------

  // Buddha Eye Temple — Soto Zen (Japanese). buddhaeye.org
  // Sunday public program: Intro to Meditation 8:45am, Zazen 9am, Assembly 10am
  {
    org_id: "buddha_eye_temple", org_name: "Buddha Eye Temple",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 8, m: 45 }, duration_min: 105,
    address: "2190 Garfield St", city: "Eugene", state: "OR", neighborhood: "South Eugene",
    lat: 44.0268, lng: -123.0978, tradition: "zen", location_type: "in-person",
    notes: "Buddha Eye Temple Sunday Morning Program (8:45am–~10:30am): Introduction to Meditation 8:45–9:50am (open to all levels), Zazen 9:00am, Assembly/ceremony 10:00am. Soto Zen (registered Soto Zen School). Drop-in welcome; no registration needed.",
    source_url: "https://www.buddhaeye.org", event_url: "https://www.buddhaeye.org/schedule/",
  },

  // Blue Cliff Zen Center — Western Zen (Soto/Rinzai). bluecliffzen.org
  // Tuesday 7–8am in-person + online
  {
    org_id: "blue_cliff_zen_eugene", org_name: "Blue Cliff Zen Center",
    title: "Morning Zazen",
    days: ["Tuesday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "352 W 12th Ave", city: "Eugene", state: "OR", neighborhood: "West University / Downtown Eugene",
    lat: 44.0477, lng: -123.0888, tradition: "zen", location_type: "hybrid",
    notes: "Blue Cliff Zen Center Tuesday morning zazen (7–8am) at Everyday People Yoga studio (352 W 12th Ave). In-person + online hybrid. Teacher: Matt Shinkai Kane. Drop-in welcome; dana-based.",
    source_url: "https://www.bluecliffzen.org", event_url: "https://www.bluecliffzen.org",
  },
  // Thursday 7–8am in-person + online
  {
    org_id: "blue_cliff_zen_eugene", org_name: "Blue Cliff Zen Center",
    title: "Morning Zazen",
    days: ["Thursday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "352 W 12th Ave", city: "Eugene", state: "OR", neighborhood: "West University / Downtown Eugene",
    lat: 44.0477, lng: -123.0888, tradition: "zen", location_type: "hybrid",
    notes: "Blue Cliff Zen Center Thursday morning zazen (7–8am) at Everyday People Yoga studio (352 W 12th Ave). In-person + online hybrid. Teacher: Matt Shinkai Kane. Drop-in welcome; dana-based.",
    source_url: "https://www.bluecliffzen.org", event_url: "https://www.bluecliffzen.org",
  },
  // Sunday 4:30–6pm in-person + online
  {
    org_id: "blue_cliff_zen_eugene", org_name: "Blue Cliff Zen Center",
    title: "Sunday Evening Sitting",
    days: ["Sunday"], time: { h: 16, m: 30 }, duration_min: 90,
    address: "352 W 12th Ave", city: "Eugene", state: "OR", neighborhood: "West University / Downtown Eugene",
    lat: 44.0477, lng: -123.0888, tradition: "zen", location_type: "hybrid",
    notes: "Blue Cliff Zen Center Sunday evening sitting (4:30–6pm) at Everyday People Yoga studio (352 W 12th Ave). Zazen + dharma discussion. In-person + online hybrid. Teacher: Matt Shinkai Kane. Drop-in welcome; dana-based.",
    source_url: "https://www.bluecliffzen.org", event_url: "https://www.bluecliffzen.org",
  },

  // Zen West Eugene — Soto Zen (Dharma Rain affiliate). zenwesteugene.org
  // Thursday evening 7–8:45pm at UUCE
  {
    org_id: "zen_west_eugene", org_name: "Zen West Eugene",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 105,
    address: "1685 W 13th Ave", city: "Eugene", state: "OR", neighborhood: "Jefferson Westside / West Eugene",
    lat: 44.0456, lng: -123.1172, tradition: "zen", location_type: "in-person",
    notes: "Zen West Eugene Thursday evening program (7:00–8:45pm) at UUCE (1685 W 13th Ave). Zazen, kinhin (walking meditation), zazen, chanting/recitation, dharma talk/discussion. Soto Zen; Dharma Rain affiliate, led by Debra Seido Martin. Drop-in welcome.",
    source_url: "https://www.zenwesteugene.org", event_url: "https://www.zenwesteugene.org/calendar",
  },

  // River Wisdom Insight Meditation Community — Theravada/Insight. riverwisdominsight.com
  // 1st Saturday 10:30am–12pm at UUCE
  {
    org_id: "river_wisdom_insight", org_name: "River Wisdom Insight Meditation Community",
    title: "Insight Meditation Sit & Dharma Talk",
    days: ["Saturday"], week_of_month: 1, time: { h: 10, m: 30 }, duration_min: 90,
    address: "1685 W 13th Ave", city: "Eugene", state: "OR", neighborhood: "Jefferson Westside / West Eugene",
    lat: 44.0456, lng: -123.1172, tradition: "theravada", location_type: "in-person",
    notes: "River Wisdom Insight Meditation Community 1st Saturday (10:30am–12pm) at UUCE (1685 W 13th Ave). Sitting meditation, dharma talk, and discussion. Led by Linda Rose (Spirit Rock / Howie Cohn lineage). Drop-in welcome; dana-based.",
    source_url: "https://riverwisdominsight.com", event_url: "https://riverwisdominsight.com/programs/",
  },
  // 3rd Saturday 10:30–11:30am at Buddha Eye Temple
  {
    org_id: "river_wisdom_insight", org_name: "River Wisdom Insight Meditation Community",
    title: "Insight Meditation Sit",
    days: ["Saturday"], week_of_month: 3, time: { h: 10, m: 30 }, duration_min: 60,
    address: "2190 Garfield St", city: "Eugene", state: "OR", neighborhood: "South Eugene",
    lat: 44.0268, lng: -123.0978, tradition: "theravada", location_type: "in-person",
    notes: "River Wisdom Insight Meditation Community 3rd Saturday (10:30–11:30am) at Buddha Eye Temple (2190 Garfield St, Eugene). Sitting meditation. Led by Linda Rose (Spirit Rock / Howie Cohn lineage). Drop-in welcome; dana-based.",
    source_url: "https://riverwisdominsight.com", event_url: "https://riverwisdominsight.com/programs/",
  },

  // ============================================================
  // Santa Cruz, CA — Phase 3 (heartbeat 61)
  // ============================================================

  // Santa Cruz Zen Center (SCZC) — Soto Zen (SZBA). sczc.org
  // Mon–Fri 6am morning zazen (hybrid)
  {
    org_id: "sczc", org_name: "Santa Cruz Zen Center",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 0 }, duration_min: 40,
    address: "113 School St", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9783, lng: -122.0278, tradition: "zen", location_type: "hybrid",
    notes: "Santa Cruz Zen Center weekday morning zazen (6:00–6:40am) at 113 School St, Santa Cruz. Zazen followed by morning service at 6:40am. In-person + Zoom hybrid. Founded 1970, Soto Zen (SZBA). Drop-in welcome.",
    source_url: "https://sczc.org", event_url: "https://sczc.org/zazen-schedule",
  },
  // Wednesday evening dharma program (hybrid)
  {
    org_id: "sczc", org_name: "Santa Cruz Zen Center",
    title: "Wednesday Evening Dharma Program",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "113 School St", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9783, lng: -122.0278, tradition: "zen", location_type: "hybrid",
    notes: "Santa Cruz Zen Center Wednesday evening program (6:30–7:30pm): kinhin (walking meditation) at 6:30pm, dharma lecture and discussion at 6:40pm. In-person + Zoom hybrid. Drop-in welcome.",
    source_url: "https://sczc.org", event_url: "https://sczc.org/zazen-schedule",
  },
  // Saturday 8:30am zazen (hybrid)
  {
    org_id: "sczc", org_name: "Santa Cruz Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 8, m: 30 }, duration_min: 40,
    address: "113 School St", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9783, lng: -122.0278, tradition: "zen", location_type: "hybrid",
    notes: "Santa Cruz Zen Center Saturday morning zazen (8:30–9:10am) at 113 School St, Santa Cruz. In-person + Zoom hybrid. Drop-in welcome; no registration needed.",
    source_url: "https://sczc.org", event_url: "https://sczc.org/zazen-schedule",
  },
  // Sunday 6pm zazen (hybrid)
  {
    org_id: "sczc", org_name: "Santa Cruz Zen Center",
    title: "Sunday Evening Zazen",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 40,
    address: "113 School St", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9783, lng: -122.0278, tradition: "zen", location_type: "hybrid",
    notes: "Santa Cruz Zen Center Sunday evening zazen (6:00–6:40pm) at 113 School St, Santa Cruz. In-person + Zoom hybrid. No service follows. Drop-in welcome.",
    source_url: "https://sczc.org", event_url: "https://sczc.org/zazen-schedule",
  },

  // Insight Santa Cruz — Insight/Vipassana. insightsantacruz.org
  // Sunday 9am volunteer-led sit (hybrid)
  {
    org_id: "insight_santa_cruz", org_name: "Insight Santa Cruz",
    title: "Sunday Morning Sit",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 45,
    address: "740 Front Street, Suite 240", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9742, lng: -122.0308, tradition: "theravada", location_type: "hybrid",
    notes: "Insight Santa Cruz Sunday 9:00–9:45am volunteer-led sitting meditation with short reading. In-center (740 Front St, Suite 240) + online hybrid. Drop-in welcome; dana-based.",
    source_url: "https://www.insightsantacruz.org", event_url: "https://www.insightsantacruz.org/practice/",
  },
  // Tuesday 12pm All-Community Sit with teacher (hybrid)
  {
    org_id: "insight_santa_cruz", org_name: "Insight Santa Cruz",
    title: "Tuesday Community Sit",
    days: ["Tuesday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "740 Front Street, Suite 240", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9742, lng: -122.0308, tradition: "theravada", location_type: "hybrid",
    notes: "Insight Santa Cruz Tuesday 12:00–1:00pm All-Community Sit with teacher (in-center + online hybrid). Vipassana/Insight Meditation; drop-in welcome; dana-based.",
    source_url: "https://www.insightsantacruz.org", event_url: "https://www.insightsantacruz.org/practice/",
  },
  // Wednesday 6pm All-Community Sit (hybrid)
  {
    org_id: "insight_santa_cruz", org_name: "Insight Santa Cruz",
    title: "Wednesday Evening Community Sit",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 75,
    address: "740 Front Street, Suite 240", city: "Santa Cruz", state: "CA", neighborhood: "Downtown Santa Cruz",
    lat: 36.9742, lng: -122.0308, tradition: "theravada", location_type: "hybrid",
    notes: "Insight Santa Cruz Wednesday 6:00–7:15pm All-Community Sit (in-center + online hybrid). Vipassana/Insight Meditation; drop-in welcome; dana-based.",
    source_url: "https://www.insightsantacruz.org", event_url: "https://www.insightsantacruz.org/practice/",
  },

  // Land of Medicine Buddha — FPMT/Gelug Tibetan. landofmedicinebuddha.org
  // Sunday 9am Drop-In Meditation (in-person at Gompa)
  {
    org_id: "land_of_medicine_buddha", org_name: "Land of Medicine Buddha",
    title: "Sunday Drop-In Meditation",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "5800 Prescott Rd", city: "Soquel", state: "CA", neighborhood: "Santa Cruz Mountains / Soquel Hills",
    lat: 37.0061, lng: -121.9497, tradition: "tibetan", location_type: "in-person",
    notes: "Land of Medicine Buddha Sunday Drop-In Meditation (9:00–10:00am) at the Gompa, 5800 Prescott Rd, Soquel. Led by Ven. Yangchen. Sitting and walking meditation; suitable for all levels. No registration required. FPMT/Gelug Tibetan Buddhist center.",
    source_url: "https://www.landofmedicinebuddha.org", event_url: "https://www.landofmedicinebuddha.org/programs/",
  },

  // -------------------------------------------------------------------------
  // Wichita, KS — Phase 3 (heartbeat 62)
  // -------------------------------------------------------------------------

  // Southwind Sangha — Soto Zen (SZBA). southwindsangha.org
  // Meets at Pine Valley Christian Church, 5620 E 21st St N, Wichita KS 67208
  // Sunday 9–10:30am (zazen, kinhin, Heart Sutra)
  {
    org_id: "southwind_sangha", org_name: "Southwind Sangha",
    title: "Sunday Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "5620 E 21st St N", city: "Wichita", state: "KS", neighborhood: "Northeast Wichita",
    lat: 37.7220, lng: -97.2520, tradition: "zen", location_type: "hybrid",
    notes: "Southwind Sangha Sunday service (9:00–10:30am) at Pine Valley Christian Church, 5620 E 21st St N, Wichita KS. Two rounds of seated zazen separated by kinhin (walking meditation), Heart Sutra chanting. In-person + Zoom hybrid. SZBA member. Drop-in welcome; contact harold.sanki@gmail.com or Facebook for Zoom link.",
    source_url: "https://southwindsangha.org", event_url: "https://southwindsangha.org",
  },
  // Wednesday 7–8pm sit
  {
    org_id: "southwind_sangha", org_name: "Southwind Sangha",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "5620 E 21st St N", city: "Wichita", state: "KS", neighborhood: "Northeast Wichita",
    lat: 37.7220, lng: -97.2520, tradition: "zen", location_type: "hybrid",
    notes: "Southwind Sangha Wednesday evening sit (7:00–8:00pm) at Pine Valley Christian Church, Wichita KS. First Wednesday = Introduction to Zen & Zazen. Third Wednesday = single 30-min sit + dharma discussion. In-person + Zoom hybrid. Drop-in welcome.",
    source_url: "https://southwindsangha.org", event_url: "https://southwindsangha.org",
  },

  // Wichita KTC — Karma Kagyu Tibetan. wichitaktc.org
  // 425 S Yale Ave, Wichita KS 67218
  // Every Sunday 10am (1st/3rd = Chenrezik Sadhana; 2nd/4th = Sitting Meditation)
  {
    org_id: "wichita_ktc", org_name: "Wichita KTC",
    title: "Sunday Program",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 105,
    address: "425 S Yale Ave", city: "Wichita", state: "KS", neighborhood: "East Wichita",
    lat: 37.6810, lng: -97.2680, tradition: "tibetan", location_type: "in-person",
    notes: "Wichita KTC Sunday program (10:00am–11:45am) at 425 S Yale Ave, Wichita KS. Karma Kagyu lineage. 1st and 3rd Sundays: Chenrezik Sadhana (compassion practice, mantra, sitting meditation) followed by dharma talk. 2nd and 4th Sundays: Sitting Meditation (10:00am) + discussion/book study (10:40–11:45am). All welcome. Contact ktcwichita@yahoo.com.",
    source_url: "https://wichitaktc.org", event_url: "https://wichitaktc.org",
  },

  // Dhammakaya Meditation Center Kansas — Thai Theravada. meditationkansas.org
  // 1650 S Water St, Wichita KS 67213
  // Saturday 3:30–5pm (most weeks; first Sat of month off)
  {
    org_id: "dmck", org_name: "Dhammakaya Meditation Center Kansas",
    title: "Saturday Meditation Class",
    days: ["Saturday"], time: { h: 15, m: 30 }, duration_min: 90,
    address: "1650 S Water St", city: "Wichita", state: "KS", neighborhood: "South Wichita",
    lat: 37.6635, lng: -97.3305, tradition: "theravada", location_type: "in-person",
    notes: "Dhammakaya Meditation Center Kansas Saturday public meditation class (3:30–5:00pm) at 1650 S Water St, Wichita KS. Thai Theravada (Dhammakaya tradition). No experience necessary; open to all. First Saturday of each month and special holidays may be off — check meditationkansas.org for updates.",
    source_url: "https://www.meditationkansas.org", event_url: "https://www.meditationkansas.org",
  },

  // ---------------------------------------------------------------------------
  // Missoula, MT — Phase 3 (heartbeat 63)
  // ---------------------------------------------------------------------------

  // Open Way Sangha — Plum Village / Vietnamese Zen (Thich Nhat Hanh lineage). openway.org
  {
    org_id: "open_way_sangha", org_name: "Open Way Sangha",
    title: "Tuesday Evening Sit",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "702 Brooks St", city: "Missoula", state: "MT", neighborhood: "South Missoula",
    lat: 46.8533, lng: -114.0078, tradition: "zen", location_type: "in-person",
    notes: "Open Way Sangha Tuesday evening sit (7:00–9:00pm) at 702 Brooks St, Missoula MT. Plum Village / Thich Nhat Hanh lineage. Rotating monthly format: dharma talk + sharing; meditation + sutra service + sharing; Mindfulness Trainings recitation + sharing; tea ceremony + sharing; special programs. All are welcome. Free (dana). Contact openwaysangha@gmail.com.",
    source_url: "https://www.openway.org", event_url: "https://www.openway.org/calendar",
  },
  {
    org_id: "open_way_sangha", org_name: "Open Way Sangha",
    title: "Saturday Morning Sit",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "702 Brooks St", city: "Missoula", state: "MT", neighborhood: "South Missoula",
    lat: 46.8533, lng: -114.0078, tradition: "zen", location_type: "in-person",
    notes: "Open Way Sangha Saturday morning sit (10:00am–noon) at 702 Brooks St, Missoula MT. Plum Village / Thich Nhat Hanh lineage. Rotating monthly format: dharma talk + sharing; meditation + sutra service + sharing; Mindfulness Trainings recitation + sharing; tea ceremony + sharing; special programs. All are welcome. Free (dana). Contact openwaysangha@gmail.com.",
    source_url: "https://www.openway.org", event_url: "https://www.openway.org/calendar",
  },

  // Osel Shen Phen Ling — FPMT Gelug Tibetan. fpmtosel.wordpress.com
  {
    org_id: "osel_shen_phen_ling", org_name: "Osel Shen Phen Ling",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "500 N Higgins Ave, Suite 208A", city: "Missoula", state: "MT", neighborhood: "Downtown Missoula",
    lat: 46.8723, lng: -113.9940, tradition: "tibetan", location_type: "in-person",
    notes: "Osel Shen Phen Ling Monday evening guided meditation (7:00pm, ~1 hour) at 500 N Higgins Ave Suite 208A, Missoula MT. FPMT Gelug Tibetan Buddhist center established 1986. Shamatha stabilizing meditation + brief prayers. No experience necessary; drop-in welcome. Free. Contact oselshenphenling@gmail.com or 406-327-1204.",
    source_url: "https://fpmtosel.wordpress.com", event_url: "https://fpmtosel.wordpress.com",
  },

  // Rocky Mountain Buddhist Center — Triratna (FWBO). rockymountainbuddhistcenter.org
  {
    org_id: "rocky_mountain_bc", org_name: "Rocky Mountain Buddhist Center",
    title: "Sangha Night",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "540 South 2nd West", city: "Missoula", state: "MT", neighborhood: "University District",
    lat: 46.8645, lng: -114.0120, tradition: "other", location_type: "in-person",
    notes: "Rocky Mountain Buddhist Center Wednesday Sangha Night (7:00–9:00pm) at 540 South 2nd West, Missoula MT. Triratna Buddhist Community (formerly FWBO). Teaches Mindfulness of Breathing and Metta Bhavana. Open to those who have completed the 5-week Intro to Meditation and Buddhism course. Located near University of Montana campus. Contact fwbomissoula@gmail.com.",
    source_url: "http://rockymountainbuddhistcenter.org", event_url: "http://rockymountainbuddhistcenter.org",
  },

  // -------------------------------------------------------------------------
  // Knoxville, TN — Phase 3 (heartbeat 66)
  // -------------------------------------------------------------------------

  // Mountain Solid, Water Reflecting Sangha — Plum Village / TNH lineage. knoxmindful.org
  // West Knoxville Friends Meeting House, 1517 Meeting House Rd, Knoxville TN 37909.
  // Active since 1998. Weekly Sunday 4–5:30pm, hybrid (in-person + Zoom).
  {
    org_id: "mountain_solid_water_reflecting", org_name: "Mountain Solid, Water Reflecting Sangha",
    title: "Sunday Sangha Sitting",
    days: ["Sunday"], time: { h: 16, m: 0 }, duration_min: 90,
    address: "1517 Meeting House Rd", city: "Knoxville", state: "TN", neighborhood: "West Knoxville",
    lat: 35.9388, lng: -84.0801, tradition: "zen", location_type: "hybrid",
    notes: "Mountain Solid, Water Reflecting Sangha Sunday sit (4:00–5:30pm) at West Knoxville Friends Meeting House, 1517 Meeting House Rd. Plum Village / Order of Interbeing in the tradition of Thich Nhat Hanh. 1st Sundays: book discussion. 2nd Sundays: Mindfulness Trainings recitation + potluck. All welcome; no experience needed. In-person + Zoom (passcode 800925 — see knoxmindful.org).",
    source_url: "https://www.knoxmindful.org", event_url: "https://www.knoxmindful.org/events",
  },

  // Knoxville Community of Mindfulness — multi-tradition Vipassana/Zen/Dzogchen. knoxcomind.org
  // Meaningful Life Center, 116 Carr St, Knoxville TN. 1st & 3rd Thursdays in-person 6:30–8pm.
  {
    org_id: "knoxville_community_mindfulness", org_name: "Knoxville Community of Mindfulness",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 90,
    week_of_month: 1,
    address: "116 Carr St", city: "Knoxville", state: "TN", neighborhood: "Old North Knoxville",
    lat: 35.9837, lng: -83.9424, tradition: "other", location_type: "hybrid",
    notes: "Knoxville Community of Mindfulness 1st Thursday evening sit (6:30–8:00pm) at the Meaningful Life Center, 116 Carr St, Knoxville TN. Led by John Blackburn (50+ years practice in Vipassana, Zen, and Dzogchen). In-person + Zoom. All traditions welcome; no charge. knoxcomind.org.",
    source_url: "https://www.knoxcomind.org", event_url: "https://www.knoxcomind.org",
  },
  {
    org_id: "knoxville_community_mindfulness", org_name: "Knoxville Community of Mindfulness",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 90,
    week_of_month: 3,
    address: "116 Carr St", city: "Knoxville", state: "TN", neighborhood: "Old North Knoxville",
    lat: 35.9837, lng: -83.9424, tradition: "other", location_type: "hybrid",
    notes: "Knoxville Community of Mindfulness 3rd Thursday evening sit (6:30–8:00pm) at the Meaningful Life Center, 116 Carr St, Knoxville TN. Led by John Blackburn (50+ years practice in Vipassana, Zen, and Dzogchen). In-person + Zoom. All traditions welcome; no charge. knoxcomind.org.",
    source_url: "https://www.knoxcomind.org", event_url: "https://www.knoxcomind.org",
  },

  // Je Tsongkhapa Kadampa Buddhist Center – Knoxville (NKT outreach from KMC Asheville).
  // OASIS Institute, 4918 Homberg Dr, Knoxville TN. Weekly Tuesday 7:15–8:30pm.
  {
    org_id: "je_tsongkhapa_knoxville", org_name: "Je Tsongkhapa Kadampa Buddhist Center – Knoxville",
    title: "Tuesday Drop-In Meditation Class",
    days: ["Tuesday"], time: { h: 19, m: 15 }, duration_min: 75,
    address: "4918 Homberg Dr", city: "Knoxville", state: "TN", neighborhood: "Bearden",
    lat: 35.9488, lng: -84.0165, tradition: "tibetan", location_type: "in-person",
    notes: "Je Tsongkhapa Kadampa Buddhist Center Tuesday drop-in meditation class (7:15–8:30pm) at the OASIS Institute, 4918 Homberg Dr, Bearden, Knoxville TN. NKT outreach program of KMC Asheville (NC). Teachings from Kadampa Buddhist philosophy; no background or reservation needed. Part of 1,300+ center NKT-IKBU network. Info: meditationinasheville.org.",
    source_url: "https://www.meditationinasheville.org/tuesday-evening-drop-in-meditation-class-knoxville-tn/",
    event_url: "https://www.meditationinasheville.org/tuesday-evening-drop-in-meditation-class-knoxville-tn/",
  },

  // Lotus Light Contemplative Community Center — multi-tradition hub. lotuslightcenter.org
  // 501 Arthur St, Knoxville TN 37921 (Mechanicsville, ~1 mi west of UT). Two primary sits:
  //   Insight Meditation: Monday 7:00–8:30pm
  //   Zazen: Sunday 4:00–5:00pm
  {
    org_id: "lotus_light_knoxville", org_name: "Lotus Light Contemplative Community Center",
    title: "Insight Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "501 Arthur St", city: "Knoxville", state: "TN", neighborhood: "Mechanicsville",
    lat: 35.9764, lng: -83.9567, tradition: "other", location_type: "hybrid",
    notes: "Lotus Light Contemplative Community Center Insight Meditation (7:00–8:30pm every Monday) at 501 Arthur St, Mechanicsville, Knoxville TN. Vipassana-style sitting in a welcoming multi-tradition setting. Zoom also available (PW: lotus — link at lotuslightcenter.org). Free, all welcome.",
    source_url: "https://lotuslightcenter.org", event_url: "https://lotuslightcenter.org/calendar/",
  },
  {
    org_id: "lotus_light_knoxville", org_name: "Lotus Light Contemplative Community Center",
    title: "Zazen",
    days: ["Sunday"], time: { h: 16, m: 0 }, duration_min: 60,
    address: "501 Arthur St", city: "Knoxville", state: "TN", neighborhood: "Mechanicsville",
    lat: 35.9764, lng: -83.9567, tradition: "zen", location_type: "hybrid",
    notes: "Lotus Light Contemplative Community Center Zazen (4:00–5:00pm every Sunday) at 501 Arthur St, Mechanicsville, Knoxville TN. Zen sitting meditation in a community hub home to Losel Shedrup Ling (Tibetan Buddhist) and other groups. Zoom available (PW: lotus — link at lotuslightcenter.org). Free, all welcome.",
    source_url: "https://lotuslightcenter.org", event_url: "https://lotuslightcenter.org/calendar/",
  },

  // -------------------------------------------------------------------------
  // Lehigh Valley, PA — Phase 3 (heartbeat 65)
  // -------------------------------------------------------------------------

  // Dharma Moon Sangha — Plum Village / Order of Interbeing. dharmamoonsangha.com
  // Living Room Yoga, 1328 Chestnut St, Emmaus PA 18049. Active since 2009.
  {
    org_id: "dharma_moon_sangha", org_name: "Dharma Moon Sangha",
    title: "Tuesday Evening Sit",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1328 Chestnut St", city: "Emmaus", state: "PA", neighborhood: "Emmaus",
    lat: 40.5380, lng: -75.4998, tradition: "zen", location_type: "hybrid",
    notes: "Dharma Moon Sangha Tuesday sit (7:00–8:30pm) at Living Room Yoga, 1328 Chestnut St, Emmaus PA. Plum Village / Order of Interbeing. 20-min zazen, kinhin (walking meditation), more seated meditation, dharma sharing. In-person + simultaneous Zoom. Free, drop-in welcome. Contact emmaussangha@gmail.com for Zoom link.",
    source_url: "https://dharmamoonsangha.com", event_url: "https://dharmamoonsangha.com",
  },

  // Blue Mountain Zendo — Rinzai Zen. bluemountainzendo.org
  // Bethlehem PA 18017 (private address; call 484-735-0636). Rev. Ryuun Joriki Baker.
  {
    org_id: "blue_mountain_zendo", org_name: "Blue Mountain Zendo",
    title: "Sunday Zen Service",
    days: ["Sunday"], time: { h: 17, m: 0 }, duration_min: 120,
    address: "Bethlehem, PA", city: "Bethlehem", state: "PA", neighborhood: "Bethlehem",
    lat: 40.6259, lng: -75.3705, tradition: "zen", location_type: "in-person",
    notes: "Blue Mountain Zendo (Koryu-ji) Sunday Zen service (5:00–7:00pm) in Bethlehem, PA. Rinzai Zen; led by Rev. Ryuun Joriki Baker. Full service: chanting, zazen, kinhin (walking meditation), formal eating (oryoki), dharma talk, tea fellowship. Newcomers welcome — arrive 15 min early. Private home; call 484-735-0636 or visit bluemountainzendo.org for directions.",
    source_url: "https://www.bluemountainzendo.org", event_url: "https://www.bluemountainzendo.org",
  },

  // Lehigh Valley Buddhist Group — non-sectarian ecumenical. lvbuddhistgroup.org
  // Unity of Lehigh Valley, 26 N 3rd St, Emmaus PA 18049. Monthly Sundays.
  // 2026 upcoming dates: Jun 21, Jul 12, Aug 16 (3rd Sun), Sep 20 (3rd Sun), Oct 18 (3rd Sun)
  {
    org_id: "lv_buddhist_group", org_name: "Lehigh Valley Buddhist Group",
    title: "Monthly Sunday Gathering",
    days: ["Sunday"], time: { h: 16, m: 0 }, duration_min: 90,
    dates: ["2026-06-21", "2026-07-12", "2026-08-16", "2026-09-20", "2026-10-18"],
    address: "26 N 3rd St", city: "Emmaus", state: "PA", neighborhood: "Emmaus",
    lat: 40.5378, lng: -75.4965, tradition: "other", location_type: "in-person",
    notes: "Lehigh Valley Buddhist Group monthly Sunday gathering (4:00–5:30pm) at Unity of Lehigh Valley church, 26 N 3rd St, Emmaus PA. Non-sectarian; guest teachers from Theravada, Tibetan, Zen, and other traditions lead meditation and dharma talks. Open to all. Free. Info@lvbuddhistgroup.org.",
    source_url: "https://www.lvbuddhistgroup.org", event_url: "https://www.lvbuddhistgroup.org/events-2-1",
  },

  // -------------------------------------------------------------------------
  // Lehigh Valley additions — heartbeat 113
  // -------------------------------------------------------------------------

  // Christmas City Sangha — Plum Village / TNH Zen. kevinsiddons@yahoo.com
  // Cathedral Church of the Nativity, 321 Wyandotte St, Bethlehem PA 18015.
  // Weekly Wednesday 7–8:30pm. PA Community of Mindful Living affiliate.
  {
    org_id: "christmas_city_sangha", org_name: "Christmas City Sangha",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "321 Wyandotte St", city: "Bethlehem", state: "PA", neighborhood: "Bethlehem",
    lat: 40.6192, lng: -75.3736, tradition: "zen", location_type: "in-person",
    notes: "Christmas City Sangha Wednesday evening sit (7:00–8:30pm, doors 6:30pm) at Cathedral Church of the Nativity, 321 Wyandotte St, Bethlehem PA. Plum Village / Thich Nhat Hanh tradition, affiliated with PA Community of Mindful Living. Practice: 20-min guided meditation, walking meditation, silent sitting. Free, all welcome. Contact Kevin Siddons, kevinsiddons@yahoo.com.",
    source_url: "https://www.pa-community-of-mindful-living.org/christmas-city-sangha.html", event_url: "https://www.pa-community-of-mindful-living.org/christmas-city-sangha.html",
  },

  // Mountain Lotus Sangha — Plum Village / TNH Zen. mountainlotussangha.weebly.com
  // Jim Thorpe Yoga, 434 Center St, Jim Thorpe PA 18229. (~35 mi NW of Allentown)
  // Weekly Sunday 10am–noon. PA Community of Mindful Living affiliate.
  {
    org_id: "mountain_lotus_sangha", org_name: "Mountain Lotus Sangha",
    title: "Sunday Morning Sit",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "434 Center St", city: "Jim Thorpe", state: "PA", neighborhood: "Jim Thorpe",
    lat: 40.8768, lng: -75.7355, tradition: "zen", location_type: "in-person",
    notes: "Mountain Lotus Sangha Sunday morning sit (10:00am–noon) at Jim Thorpe Yoga, 434 Center St, Jim Thorpe PA. Plum Village / Thich Nhat Hanh tradition, affiliated with PA Community of Mindful Living. Jim Thorpe is a scenic Pocono foothills town ~35 miles northwest of Allentown. Free, all welcome.",
    source_url: "http://mountainlotussangha.weebly.com", event_url: "http://mountainlotussangha.weebly.com",
  },

  // -------------------------------------------------------------------------
  // Chattanooga, TN — Phase 3 (heartbeat 67)
  // -------------------------------------------------------------------------

  // Chattanooga Insight Group — Vipassana/Insight tradition. chattanoogainsight.com
  // Center for Mindful Living, 400 E Main St Ste 150, Chattanooga TN 37408.
  // Continues community after CIMC closed Dec 2025. Weekly Thursday 6:30–7:45pm.
  {
    org_id: "chattanooga_insight_group", org_name: "Chattanooga Insight Group",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "400 E Main St Ste 150", city: "Chattanooga", state: "TN", neighborhood: "Downtown Chattanooga",
    lat: 35.0484, lng: -85.3087, tradition: "theravada", location_type: "in-person",
    notes: "Chattanooga Insight Group Thursday evening sit (6:30–7:45pm) at Center for Mindful Living, 400 E Main St Ste 150, downtown Chattanooga TN. Insight/Vipassana tradition. Begins with 30 min silent meditation, followed by dharma talk or sharing and Q&A. Continues the community of the former CIMC (closed Dec 2025). Free, all welcome. chattanoogainsight.com.",
    source_url: "https://chattanoogainsight.com", event_url: "https://breathingbody.net/events/chattanooga-insight-group/",
  },

  // Zen Group of Chattanooga — Soto Zen, Silent Thunder Order (Matsuoka lineage).
  // 335 Crestway Drive, Chattanooga TN 37411. Weekly Sunday 7:30–9:00am.
  // Format: 3x20–25 min zazen + 2x5 min kinhin. Contact: tlrieth@comcast.net.
  {
    org_id: "zen_group_chattanooga", org_name: "Zen Group of Chattanooga",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 7, m: 30 }, duration_min: 90,
    address: "335 Crestway Drive", city: "Chattanooga", state: "TN", neighborhood: "Eastdale",
    lat: 35.0203, lng: -85.2395, tradition: "zen", location_type: "in-person",
    notes: "Zen Group of Chattanooga Sunday morning zazen (7:30–9:00am) at 335 Crestway Drive, Chattanooga TN. Soto Zen, Silent Thunder Order (Soyu Matsuoka Roshi lineage). Three 20–25 min zazen periods alternating with kinhin (walking meditation). Newcomers welcome; instruction available. Free, donations appreciated. Contact: tlrieth@comcast.net.",
    source_url: "https://storder.org/portfolio/chattanooga-zen-group/", event_url: "https://storder.org/portfolio/chattanooga-zen-group/",
  },

  // Paramita Center Southeast — Tibetan Gelug, Paramita lineage (Quebec/India).
  // St Andrews Center, 1918 Union Ave, Chattanooga TN 37405.
  // Regular "Happy Hour" meditation: Tuesday 5:30–6:30pm. All traditions welcome.
  {
    org_id: "paramita_center_southeast", org_name: "Paramita Center Southeast",
    title: "Tuesday Happy Hour Meditation",
    days: ["Tuesday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "1918 Union Ave", city: "Chattanooga", state: "TN", neighborhood: "North Chattanooga",
    lat: 35.0713, lng: -85.3128, tradition: "tibetan", location_type: "in-person",
    notes: "Paramita Center Southeast Tuesday 'Happy Hour' meditation (5:30–6:30pm) at St Andrews Center, 1918 Union Ave, North Chattanooga TN. Tibetan Gelug tradition (Paramita Centres lineage); senior teacher Tenzin Gawa (Jason Simard). Brief intro teaching, group practice, and discussion. All traditions and levels welcome. Free. buddhismsoutheast.org.",
    source_url: "https://buddhismsoutheast.org", event_url: "https://buddhismsoutheast.org/calendar/",
  },

  // -----------------------------------------------------------------------
  // Colorado Springs, CO — Phase 3 (heartbeat 68)
  // -----------------------------------------------------------------------

  // Springs Mountain Sangha — Pacific Zen School / Sanbo Kyodan lineage.
  // Shove Chapel, Colorado College, Colorado Springs CO 80903.
  // Mon 6–8pm (dharma talk), Wed 6:30–7:30am, Sat 6:30–8:30am. Drop-in, free.
  {
    org_id: "springs_mountain_sangha", org_name: "Springs Mountain Sangha",
    title: "Monday Evening Zen Sitting",
    days: ["Monday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "1010 N Nevada Ave", city: "Colorado Springs", state: "CO", neighborhood: "Colorado College",
    lat: 38.8433, lng: -104.8225, tradition: "zen", location_type: "in-person",
    notes: "Springs Mountain Sangha Monday Evening Zen Sitting (6:00–8:00pm) at Shove Chapel, Colorado College, Colorado Springs CO. Pacific Zen School / Open Source Zen / Sanbo Kyodan lineage. Two sitting periods + dharma talk. Also available via Zoom. Drop-in, free. smszen.org.",
    source_url: "https://www.smszen.org", event_url: "https://www.smszen.org/sangha-event-calendar/",
  },
  {
    org_id: "springs_mountain_sangha", org_name: "Springs Mountain Sangha",
    title: "Wednesday Morning Zen Sitting",
    days: ["Wednesday"], time: { h: 6, m: 30 }, duration_min: 60,
    address: "1010 N Nevada Ave", city: "Colorado Springs", state: "CO", neighborhood: "Colorado College",
    lat: 38.8433, lng: -104.8225, tradition: "zen", location_type: "in-person",
    notes: "Springs Mountain Sangha Wednesday Morning Zen Sitting (6:30–7:30am) at Shove Chapel, Colorado College, Colorado Springs CO. Two sitting periods with walking meditation. Drop-in, free. smszen.org.",
    source_url: "https://www.smszen.org", event_url: "https://www.smszen.org/sangha-event-calendar/",
  },
  {
    org_id: "springs_mountain_sangha", org_name: "Springs Mountain Sangha",
    title: "Saturday Morning Zen Sitting",
    days: ["Saturday"], time: { h: 6, m: 30 }, duration_min: 120,
    address: "1010 N Nevada Ave", city: "Colorado Springs", state: "CO", neighborhood: "Colorado College",
    lat: 38.8433, lng: -104.8225, tradition: "zen", location_type: "in-person",
    notes: "Springs Mountain Sangha Saturday Morning Zen Sitting (6:30–8:30am) at Shove Chapel, Colorado College, Colorado Springs CO. Four sitting periods with walking meditation. Drop-in, free. smszen.org.",
    source_url: "https://www.smszen.org", event_url: "https://www.smszen.org/sangha-event-calendar/",
  },

  // Rocky Mountain Insight — Vipassana/Insight Meditation (Theravada).
  // 2525 W Pikes Peak Ave Suite A, Colorado Springs CO 80904 (Old Colorado City).
  // Sun 9–10am, Wed 6–7pm. Drop-in, free, in-person + Zoom.
  {
    org_id: "rocky_mountain_insight_cs", org_name: "Rocky Mountain Insight",
    title: "Sunday Morning Vipassana Sit",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "2525 W Pikes Peak Ave Suite A", city: "Colorado Springs", state: "CO", neighborhood: "Old Colorado City",
    lat: 38.8673, lng: -104.8806, tradition: "theravada", location_type: "in-person",
    notes: "Rocky Mountain Insight Sunday Morning Vipassana Sit (9:00–10:00am) at 2525 W. Pikes Peak Ave. Suite A, Old Colorado City, Colorado Springs CO. Sitting practice and dharma reading. Drop-in, in-person + Zoom. Free; donations welcome. rockymountaininsight.org.",
    source_url: "https://rockymountaininsight.org", event_url: "https://rockymountaininsight.org/classes/",
  },
  {
    org_id: "rocky_mountain_insight_cs", org_name: "Rocky Mountain Insight",
    title: "Wednesday Sangha Night",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "2525 W Pikes Peak Ave Suite A", city: "Colorado Springs", state: "CO", neighborhood: "Old Colorado City",
    lat: 38.8673, lng: -104.8806, tradition: "theravada", location_type: "in-person",
    notes: "Rocky Mountain Insight Wednesday Sangha Night (6:00–7:00pm) at 2525 W. Pikes Peak Ave. Suite A, Old Colorado City, Colorado Springs CO. Walking meditation, sitting, dharma talk, and community. Open to all. In-person + Zoom. Free; donations welcome. rockymountaininsight.org.",
    source_url: "https://rockymountaininsight.org", event_url: "https://rockymountaininsight.org/classes/",
  },

  // BodhiMind Center — Nonsectarian Buddhist, rooted in Tibetan tradition.
  // 2955 Professional Place Suite 101, Colorado Springs CO 80904.
  // Tue & Thu 6–8pm. Drop-in, free, in-person + Zoom.
  {
    org_id: "bodhimind_center_cs", org_name: "BodhiMind Center",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "2955 Professional Place Suite 101", city: "Colorado Springs", state: "CO", neighborhood: "Old Colorado City",
    lat: 38.8670, lng: -104.8731, tradition: "tibetan", location_type: "in-person",
    notes: "BodhiMind Center Tuesday Evening Meditation (6:00–8:00pm) at 2955 Professional Place Suite 101, Colorado Springs CO. Nonsectarian Buddhist center rooted in Tibetan tradition (founded with support of Khen Rinpoche Lobzang Tsetan). Two 20-min sitting periods + teaching + discussion. Drop-in, free, in-person + Zoom. bodhimindcenter.org.",
    source_url: "https://bodhimindcenter.org", event_url: "https://bodhimindcenter.org/event-calendar/",
  },
  {
    org_id: "bodhimind_center_cs", org_name: "BodhiMind Center",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "2955 Professional Place Suite 101", city: "Colorado Springs", state: "CO", neighborhood: "Old Colorado City",
    lat: 38.8670, lng: -104.8731, tradition: "tibetan", location_type: "in-person",
    notes: "BodhiMind Center Thursday Evening Meditation (6:00–8:00pm) at 2955 Professional Place Suite 101, Colorado Springs CO. Two 20-min sitting periods + teaching + discussion. Drop-in, free, in-person + Zoom. bodhimindcenter.org.",
    source_url: "https://bodhimindcenter.org", event_url: "https://bodhimindcenter.org/event-calendar/",
  },

  // Kadampa Meditation Center — Colorado Springs. New Kadampa Tradition (NKT/Gelug).
  // Edenology Holistic Wellness, 2611 W Colorado Ave Studio B, Colorado Springs CO 80904.
  // Mon 6:30–7:45pm. Drop-in, $15/class.
  {
    org_id: "kadampa_cs", org_name: "Kadampa Meditation Center — Colorado Springs",
    title: "Monday Evening Meditation Class",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "2611 W Colorado Ave Studio B", city: "Colorado Springs", state: "CO", neighborhood: "Old Colorado City",
    lat: 38.8590, lng: -104.8780, tradition: "tibetan", location_type: "in-person",
    notes: "Kadampa Meditation Center — Colorado Springs Monday Evening Meditation Class (6:30–7:45pm) at Edenology Holistic Wellness, 2611 W. Colorado Ave. Studio B, Colorado Springs CO. New Kadampa Tradition (Gelug lineage, Geshe Kelsang Gyatso). Drop-in, no registration. $15/class; low-income accommodations available. meditationincolorado.org/colorado-springs/.",
    source_url: "https://meditationincolorado.org/colorado-springs/", event_url: "https://meditationincolorado.org/colorado-springs/",
  },

  // Tibetan Meditation Center Colorado — Tibetan Buddhism (Gelug).
  // 3560 Hartsock Lane, Colorado Springs CO 80917.
  // Sun 10–11am. Drop-in, free.
  {
    org_id: "tibetan_meditation_center_cs", org_name: "Tibetan Meditation Center Colorado",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "3560 Hartsock Lane", city: "Colorado Springs", state: "CO", neighborhood: "Northeast Colorado Springs",
    lat: 38.9017, lng: -104.7558, tradition: "tibetan", location_type: "in-person",
    notes: "Tibetan Meditation Center Colorado Sunday Morning Meditation (10:00–11:00am) at 3560 Hartsock Lane, Colorado Springs CO 80917. Led by Geshe Wangden Tashi (trained 20+ years at Sera Je Monastery, Gelug lineage). Includes compassion teaching, silent meditation, mantra recitation, and group discussion. Drop-in, all welcome, free. tibetanmeditationcentercolorado.com.",
    source_url: "https://www.tibetanmeditationcentercolorado.com", event_url: "https://www.tibetanmeditationcentercolorado.com",
  },

  // -----------------------------------------------------------------------
  // Fort Collins, CO — Phase 3 (heartbeat 69)
  // -----------------------------------------------------------------------

  // Prairie Mountain Zen Center — Fort Collins group. Soto Zen (Katagiri lineage).
  // Plymouth Congregational Church, 916 W Prospect Rd, Fort Collins CO 80526.
  // Thu 6:30–8:00pm. Drop-in, free.
  {
    org_id: "prairie_mountain_zen_fc", org_name: "Prairie Mountain Zen Center — Fort Collins",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "916 W Prospect Rd", city: "Fort Collins", state: "CO", neighborhood: "CSU Area",
    lat: 40.5684, lng: -105.0969, tradition: "zen", location_type: "in-person",
    notes: "Prairie Mountain Zen Center — Fort Collins Thursday Evening Zazen (6:30–8:00pm) at Plymouth Congregational Church, 916 W Prospect Rd, Fort Collins CO 80526 (enter from north parking lot door, follow signs to choir room). 30 minutes sitting + 10 minutes walking + tea and dharma discussion. Teacher trained under Dainin Katagiri Roshi at Minnesota Zen Center 1977–1989; listed with Soto Zen Buddhist Association (SZBA). Drop-in welcome, no fee. Contact: cliff@prairiemountain.org. prairiemountain.org/fort-collins.html.",
    source_url: "https://www.prairiemountain.org/fort-collins.html", event_url: "https://www.prairiemountain.org/fort-collins.html",
  },

  // Zen Meditation with Cathy Wright — Iyengar Yoga of Fort Collins.
  // Harada-Yasutani Zen (Dharma transmission 2023, Zen Center of Denver lineage).
  // Mon 5:30–6:30pm. Drop-in, free. Note: resumed June 1, 2026.
  {
    org_id: "zen_fc_wright", org_name: "Zen Meditation with Cathy Wright — Fort Collins",
    title: "Monday Evening Zen Sitting",
    days: ["Monday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "Fort Collins", city: "Fort Collins", state: "CO", neighborhood: "Fort Collins",
    lat: 40.5853, lng: -105.0844, tradition: "zen", location_type: "in-person",
    notes: "Monday Evening Zen Sitting (5:30–6:30pm) at Iyengar Yoga of Fort Collins (Sunrise Room), Fort Collins CO. Led by Cathy 'Seizan' Wright, who received Dharma transmission in 2023 from Peggy Metta Roshi at the Zen Center of Denver (Harada-Yasutani lineage, Soto and Rinzai styles). One hour silent sitting. Drop-in welcome; free, donations accepted for space rental. Resumed June 2026. cwrightyoga.com/zen-meditation/.",
    source_url: "https://www.cwrightyoga.com/zen-meditation/", event_url: "https://www.cwrightyoga.com/zen-meditation/",
  },

  // -----------------------------------------------------------------------
  // Bend / Central Oregon — Phase 3 (heartbeat 71)
  // -----------------------------------------------------------------------

  // Bend Zen — lay-led Zen group since 2003. Mon 7–8pm at Trinity Episcopal.
  {
    org_id: "bend_zen", org_name: "Bend Zen",
    title: "Monday Evening Zen Sitting",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "469 NW Wall St", city: "Bend", state: "OR", neighborhood: "Downtown Bend",
    lat: 44.0578, lng: -121.3155, tradition: "zen", location_type: "in-person",
    notes: "Monday Evening Zen Sitting (7:00–8:00pm) at Brooks Hall, Trinity Episcopal Church (469 NW Wall St, east entrance), Bend OR 97703. Social tea starts 6:40pm; dharma discussion group follows 8:00–8:30pm. Lay-led Zen group practicing since 2003, welcoming all traditions. Drop-in welcome; no fee. bendzen.net.",
    source_url: "https://www.bendzen.net", event_url: "https://www.bendzen.net",
  },

  // Natural Mind Dharma Center — Nyingma Tibetan (Dudjom Tersar), Bend OR.
  // Sun 8–9am (open to all) + Wed 7–8pm (Vajrayana experience preferred).
  {
    org_id: "natural_mind_bend", org_name: "Natural Mind Dharma Center",
    title: "Sunday Morning Vajrayana Practice",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "345 SW Century Dr, Suite 2", city: "Bend", state: "OR", neighborhood: "Southwest Bend",
    lat: 44.0422, lng: -121.3358, tradition: "tibetan", location_type: "hybrid",
    notes: "Sunday Morning Vajrayana Buddhist Practices and Dharma Talk (8:00–9:00am) at Natural Mind Dharma Center, 345 SW Century Dr #2, Bend OR 97702. Open to everyone. In-person and online (link via newsletter). Nyingma Tibetan tradition, Dudjom Tersar lineage. Teacher: Michael Scott Stevens (Pema Kunsang). Founded 1996. naturalminddharma.org.",
    source_url: "https://naturalminddharma.org/our-schedule/", event_url: "https://naturalminddharma.org/our-schedule/",
  },
  {
    org_id: "natural_mind_bend", org_name: "Natural Mind Dharma Center",
    title: "Wednesday Evening Practice and Teachings",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "345 SW Century Dr, Suite 2", city: "Bend", state: "OR", neighborhood: "Southwest Bend",
    lat: 44.0422, lng: -121.3358, tradition: "tibetan", location_type: "hybrid",
    notes: "Wednesday Evening Practice and Focused Teachings (7:00–8:00pm) at Natural Mind Dharma Center, 345 SW Century Dr #2, Bend OR 97702. Best for those with some experience in the Vajrayana tradition. In-person and online (link via newsletter). Nyingma Tibetan tradition, Dudjom Tersar lineage. naturalminddharma.org.",
    source_url: "https://naturalminddharma.org/our-schedule/", event_url: "https://naturalminddharma.org/our-schedule/",
  },

  // IIMC Redmond — non-sectarian Theravada/Vipassana, Redmond OR (~15 mi N of Bend).
  // Sun 1pm community practice (walking + sitting + metta). In-person.
  {
    org_id: "iimc_redmond", org_name: "International Insight Meditation Center of Oregon",
    title: "Sunday Community Practice",
    days: ["Sunday"], time: { h: 13, m: 0 }, duration_min: 120,
    address: "805 NW 95th St", city: "Redmond", state: "OR", neighborhood: "Redmond",
    lat: 44.2780, lng: -121.1519, tradition: "theravada", location_type: "in-person",
    notes: "Sunday Community Practice (1:00–3:00pm) at International Insight Meditation Center of Oregon (IIMC), 805 NW 95th St, Redmond OR 97756 (~15 miles north of Bend). Includes walking meditation, sitting meditation, and metta (loving-kindness). Non-sectarian Buddhist center founded 2015, dedicated to the Buddha's teachings as found in the Suttas. Monthly Peace Weekends on the third weekend. iimc-redmond.org.",
    source_url: "https://www.iimc-redmond.org/", event_url: "https://www.iimc-redmond.org/",
  },

  // -----------------------------------------------------------------------
  // Birmingham, Alabama — Phase 3 (heartbeat 73)
  // -----------------------------------------------------------------------

  // Birmingham Shambhala — Monday Evening Sitting (hybrid)
  {
    org_id: "birmingham_shambhala", org_name: "Birmingham Shambhala Meditation Center",
    title: "Monday Evening Sitting",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "tibetan", location_type: "hybrid",
    notes: "Monday Evening Sitting (7:00–8:00pm) at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). In-person and Zoom. Newcomers receive abbreviated instruction at the start. Shambhala Buddhist tradition; all are welcome. Free. birmingham.shambhala.org. (205) 515-1756.",
    source_url: "https://birmingham.shambhala.org", event_url: "https://birmingham.shambhala.org",
  },

  // Birmingham Shambhala — Tuesday Evening Sitting (hybrid)
  {
    org_id: "birmingham_shambhala", org_name: "Birmingham Shambhala Meditation Center",
    title: "Tuesday Evening Sitting",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "tibetan", location_type: "hybrid",
    notes: "Tuesday Evening Sitting (7:00–8:00pm) at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). In-person and Zoom. Newcomers welcome; abbreviated instruction provided. Free. birmingham.shambhala.org.",
    source_url: "https://birmingham.shambhala.org", event_url: "https://birmingham.shambhala.org",
  },

  // Birmingham Shambhala — Wednesday Morning Sitting (in-person)
  {
    org_id: "birmingham_shambhala", org_name: "Birmingham Shambhala Meditation Center",
    title: "Wednesday Morning Sitting",
    days: ["Wednesday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Morning Sitting (7:00–8:00am) at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). In-person only. Shambhala Buddhist meditation. Free and open to all. birmingham.shambhala.org.",
    source_url: "https://birmingham.shambhala.org", event_url: "https://birmingham.shambhala.org",
  },

  // Birmingham Shambhala — Friday Morning Sitting (hybrid)
  {
    org_id: "birmingham_shambhala", org_name: "Birmingham Shambhala Meditation Center",
    title: "Friday Morning Sitting",
    days: ["Friday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "tibetan", location_type: "hybrid",
    notes: "Friday Morning Sitting (7:00–8:00am) at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). In-person and Zoom. Shambhala Buddhist meditation. Free and open to all. birmingham.shambhala.org.",
    source_url: "https://birmingham.shambhala.org", event_url: "https://birmingham.shambhala.org",
  },

  // Birmingham Shambhala — First Sunday Community Sit (hybrid, monthly)
  {
    org_id: "birmingham_shambhala", org_name: "Birmingham Shambhala Meditation Center",
    title: "First Sunday Community Sit",
    days: ["Sunday"], week_of_month: 1, time: { h: 10, m: 0 }, duration_min: 120,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "tibetan", location_type: "hybrid",
    notes: "First Sunday Community Sit (10:00am–noon) at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). First Sunday of each month. In-person and Zoom. Longer community gathering including meditation, dharma discussion, and community time. Free and open to all. birmingham.shambhala.org.",
    source_url: "https://birmingham.shambhala.org", event_url: "https://birmingham.shambhala.org",
  },

  // Burning Rock Soto Zen — Sunday Zazen (in-person, at Shambhala)
  {
    org_id: "burning_rock_soto_zen", org_name: "Burning Rock Soto Zen",
    title: "Sunday Zazen",
    days: ["Sunday"], time: { h: 13, m: 15 }, duration_min: 45,
    address: "714 37th Street South", city: "Birmingham", state: "AL", neighborhood: "Avondale",
    lat: 33.5132, lng: -86.7684, tradition: "zen", location_type: "in-person",
    notes: "Sunday Zazen (1:15–2:00pm) at Burning Rock Soto Zen, meeting at Birmingham Shambhala Meditation Center, 714 37th Street South, Birmingham AL 35222 (Avondale). Beginner orientation 1:15–1:30pm, zazen 1:30–2:00pm. Soto Zen tradition, affiliated with the Silent Thunder Order and Atlanta Soto Zen Center. Teacher: Andrew Keitt. Free; drop-in welcome. alabamameditationnetwork.com/burning-rock-soto-zen/.",
    source_url: "https://alabamameditationnetwork.com/burning-rock-soto-zen/", event_url: "https://alabamameditationnetwork.com/burning-rock-soto-zen/",
  },

  // Cahaba River Sangha — Thursday Evening Sit (hybrid, Plum Village)
  {
    org_id: "cahaba_river_sangha", org_name: "Cahaba River Sangha",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "2803 Highland Ave", city: "Birmingham", state: "AL", neighborhood: "Southside",
    lat: 33.5011, lng: -86.7975, tradition: "zen", location_type: "hybrid",
    notes: "Thursday Evening Sit (7:00–8:30pm) at Cahaba River Sangha, Unity Church of Birmingham, 2803 Highland Ave, Birmingham AL 35205 (Southside). In-person and Zoom. Plum Village / Thich Nhat Hanh tradition. Includes sitting meditation, walking meditation, and dharma talk/discussion. All are welcome; free. cahabariversangha.com.",
    source_url: "https://cahabariversangha.com", event_url: "https://cahabariversangha.com",
  },

  // Losel Maitri Tibetan Buddhist Center — Tuesday Evening Worship
  {
    org_id: "losel_maitri", org_name: "Losel Maitri Tibetan Buddhist Center",
    title: "Tuesday Evening Worship",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3224 Green Valley Rd", city: "Vestavia Hills", state: "AL", neighborhood: "Cahaba Heights",
    lat: 33.4728, lng: -86.7332, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Worship Service (7:00–8:00pm) at Losel Maitri Tibetan Buddhist Center, 3224 Green Valley Rd, Cahaba Heights (Vestavia Hills), AL 35243. Open to all. Affiliated with Namgyal Monastery (Ithaca, NY), the personal North American monastery of His Holiness the Dalai Lama. Resident teacher: Ven. Tenzin Deshek. Introduction to Buddhism class at 5:50pm. (205) 470-6940.",
    source_url: "https://www.facebook.com/LoselMaitriBuddhist/", event_url: "https://www.facebook.com/LoselMaitriBuddhist/",
  },

  // -----------------------------------------------------------------------
  // Anchorage, Alaska — Phase 3 (heartbeat 72)
  // -----------------------------------------------------------------------

  // Anchorage Zen Community — Soto Zen, ordained teacher Genmyo Zeedyk.
  // Sun 8:30–9:55am hybrid (zazen + kinhin; dharma talk 10am). Drop-in welcome.
  {
    org_id: "anchorage_zen", org_name: "Anchorage Zen Community",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 85,
    address: "711 Barrow St", city: "Anchorage", state: "AK", neighborhood: "Downtown Anchorage",
    lat: 61.2143, lng: -149.9003, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Zazen (8:30–9:55am) at Anchorage Zen Community (AZC), 711 Barrow St, Anchorage AK 99501 (between 7th and 8th Ave, downtown). In-person and Zoom. Multiple zazen periods with kinhin (walking meditation); Dharma talk and discussion at 10:00am. Beginner instruction available before the 9am session. Drop-in welcome; no cost. Led by Genmyo Zeedyk (ordained 2009, Dharma transmission 2013). anchoragezen.com.",
    source_url: "http://www.anchoragezen.com", event_url: "http://www.anchoragezen.com",
  },

  // Upright Noble Zen — Soto Zen, White Plum Asanga (Chozen/Hogen Bays lineage).
  // Sun 5–6:30pm hybrid at Pioneer Schoolhouse + Mon–Thu 6:30am Zoom.
  {
    org_id: "upright_noble_zen", org_name: "Upright Noble Zen",
    title: "Sunday Evening Zazen",
    days: ["Sunday"], time: { h: 17, m: 0 }, duration_min: 90,
    address: "437 E 3rd Ave", city: "Anchorage", state: "AK", neighborhood: "Downtown Anchorage",
    lat: 61.2163, lng: -149.8775, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Evening Zazen (5:00–6:30pm) at Upright Noble Zen, Pioneer Schoolhouse, 437 E 3rd Avenue, Anchorage AK 99501. In-person and Zoom (ID 898-544-2353, password: zazen). Includes two 25-minute zazen periods, Dharma Talk, brief check-in, and chanting. Arrive by 4:55pm. Teacher: Dana Kojun Lederhos-Hull (Dharma Successor of Chozen and Hogen Bays, White Plum Asanga). Everyone welcome; drop-in. uprightnoble.wordpress.com.",
    source_url: "https://uprightnoble.wordpress.com", event_url: "https://uprightnoble.wordpress.com",
  },
  {
    org_id: "upright_noble_zen", org_name: "Upright Noble Zen",
    title: "Weekday Morning Zazen (Zoom)",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 6, m: 30 }, duration_min: 30,
    address: "Zoom", city: "Anchorage", state: "AK", neighborhood: "Online",
    lat: 61.2163, lng: -149.8775, tradition: "zen", location_type: "online",
    notes: "Weekday Morning Zazen (6:30–7:00am) via Zoom only. Upright Noble Zen, Anchorage AK. 25-minute sitting period followed by Heart Sutra chanting. Zoom ID 898-544-2353, password: zazen. Monday through Thursday. Drop-in welcome. uprightnoble.wordpress.com.",
    source_url: "https://uprightnoble.wordpress.com", event_url: "https://uprightnoble.wordpress.com",
  },

  // Katog Sangyey Ling — Nyingma Tibetan (Katog Choling lineage).
  // Tue 6:30–7:30pm hybrid. Alternates Tonglen, Shamatha, Heart Sutra monthly.
  {
    org_id: "katog_sangyey_ling", org_name: "Katog Sangyey Ling",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "4105 E Turnagain Blvd, Suite C3", city: "Anchorage", state: "AK", neighborhood: "Turnagain",
    lat: 61.2061, lng: -149.9448, tradition: "tibetan", location_type: "hybrid",
    notes: "Tuesday Evening Meditation (6:30–7:30pm) at Katog Sangyey Ling, 4105 E Turnagain Blvd, Suite C3, Anchorage AK 99517 (Turnagain neighborhood). In-person and Zoom (email katogsangyeyling@gmail.com for Zoom link). Nyingma Tibetan Buddhist tradition, Katog Choling lineage under Khentrul Lodrö Thayé Rinpoche. Sessions alternate monthly between Tonglen (loving-kindness), Shamatha (calm-abiding), and Heart Sutra. No prior experience necessary; everyone welcome. (907) 947-8881. katogsangyeyling.org.",
    source_url: "https://www.katogsangyeyling.org", event_url: "https://www.katogsangyeyling.org",
  },

  // Green Mountain Zen Center — Korean/Rinzai Zen (Single Flower Sangha / Kwan Um lineage).
  // Sun 6–7:30pm hybrid at private zendo, 12035 Mountcrest Rd SE, Huntsville AL 35803.
  // Founded 1993. Guiding teacher: Zen Master George Bowman (BoMun); local teachers Gary Beard + Jim Gordon.
  {
    org_id: "green_mountain_zen", org_name: "Green Mountain Zen Center",
    title: "Sunday Evening Meditation",
    days: ["Sunday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "12035 Mountcrest Rd SE", city: "Huntsville", state: "AL", neighborhood: "Green Mountain",
    lat: 34.6279, lng: -86.5183, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Evening Meditation (6:00–7:30pm) at Green Mountain Zen Center, 12035 Mountcrest Rd SE, Huntsville AL 35803 (Green Mountain neighborhood). In-person and Zoom. Brief chanting period followed by two zazen periods with kinhin (walking meditation). Newcomers welcome; optional social gathering at a local deli after the service. Email greenmountainzenhsv@gmail.com or call (256) 426-3344 before first visit. Kwan Um School of Zen / Single Flower Sangha lineage. gmzc.us.",
    source_url: "https://www.gmzc.us", event_url: "https://www.gmzc.us/weekly-practice/",
  },

  // -----------------------------------------------------------------------
  // Flagstaff, Arizona — Phase 3 (heartbeat 75)
  // -----------------------------------------------------------------------

  // Flagstaff Insight Meditation Community (FIMC) — Theravada/Vipassana.
  // Mon 6:30–8:00pm hybrid at Beacon UU (510 N Leroux St, downtown Flagstaff).
  // Confirmed at flagstaffinsight.org ("at 6:30PM (MST)" per live site JS).
  {
    org_id: "fimc_flagstaff", org_name: "Flagstaff Insight Meditation Community",
    title: "Monday Evening Meditation & Dharma Talk",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "510 N Leroux St", city: "Flagstaff", state: "AZ", neighborhood: "Downtown Flagstaff",
    lat: 35.2004, lng: -111.6519, tradition: "theravada", location_type: "hybrid",
    notes: "Monday Evening Meditation (6:30–8:00pm) at Flagstaff Insight Meditation Community (FIMC), Beacon Unitarian Universalist Congregation, 510 N Leroux St, Flagstaff AZ 86001 (downtown). In-person and Zoom. Sitting meditation followed by a dharma talk and optional discussion. Free, dana-based; all are welcome. flagstaffinsight.org.",
    source_url: "https://flagstaffinsight.org", event_url: "https://flagstaffinsight.org/calendar/",
  },

  // Flagstaff Zen Sangha — Diamond Sangha lineage (Robert Aitken Roshi).
  // Sun 8:30am in-person at Human Nature Studio, 2 S Beaver St Suite 150.
  {
    org_id: "flagstaff_zen_sangha", org_name: "Flagstaff Zen Sangha",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 90,
    address: "2 S Beaver St, Suite 150", city: "Flagstaff", state: "AZ", neighborhood: "Downtown Flagstaff",
    lat: 35.1988, lng: -111.6510, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (8:30am) at Flagstaff Zen Sangha, Human Nature Studio, 2 South Beaver St Suite 150, Flagstaff AZ 86001 (downtown). Sutra service, kinhin (walking meditation), and two 25-minute zazen periods. First-time visitors welcome at 8:00am for brief orientation. Diamond Sangha lineage (Robert Aitken Roshi). In-person only; drop-in welcome. Free. (928) 699-6651.",
    source_url: "https://flagstaff365.com/organization/flagstaff-zen-sangha/", event_url: "https://flagstaff365.com/organization/flagstaff-zen-sangha/",
  },

  // IKRC Grand Canyon — Flagstaff outreach class. NKT/Kadampa.
  // Tue 6:30–7:45pm at Beacon UU (510 N Leroux St), $10/$5 students.
  {
    org_id: "ikrc_flagstaff", org_name: "Kadampa Meditation — Flagstaff Class",
    title: "Tuesday Evening Meditation Class",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "510 N Leroux St", city: "Flagstaff", state: "AZ", neighborhood: "Downtown Flagstaff",
    lat: 35.2004, lng: -111.6519, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation Class (6:30–7:45pm) at Beacon Unitarian Universalist Congregation, 510 N Leroux St, Flagstaff AZ 86001 (downtown). Outreach class from the International Kadampa Retreat Center Grand Canyon (Williams, AZ). Beginner-friendly guided meditation and Buddhist teaching; no experience needed. Cost: $10 / $5 students and seniors / free for monthly members. New Kadampa Tradition (NKT). meditationinnorthernarizona.org/flagstaff/.",
    source_url: "https://meditationinnorthernarizona.org/flagstaff/", event_url: "https://meditationinnorthernarizona.org/flagstaff/",
  },

  // -----------------------------------------------------------------------
  // Gainesville, Florida — Phase 3 (heartbeat 76)
  // -----------------------------------------------------------------------

  // Gainesville KTC — Karma Kagyu Tibetan. Sun 9:30am in-person.
  // 1216 NW 9th Ave (Duckpond neighborhood). Teacher: Lama Losang.
  {
    org_id: "ktc_gainesville", org_name: "Gainesville Karma Thegsum Choling",
    title: "Sunday Morning Meditation & Teachings",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 150,
    address: "1216 NW 9th Ave", city: "Gainesville", state: "FL", neighborhood: "Duckpond",
    lat: 29.6592, lng: -82.3378, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Program (9:00am–noon) at Gainesville Karma Thegsum Choling (KTC), 1216 NW 9th Ave, Gainesville FL 32601. Nejang & Qi Gong at 9:00am, sitting meditation at 9:30am, Buddhist teachings at 10:00am. Open to the public; drop-in welcome. Karma Kagyu / Tibetan Buddhist. Teacher: Lama Losang (Dr. David Bole). (352) 335-1975. ktcgainesville.org.",
    source_url: "https://www.ktcgainesville.org", event_url: "https://www.ktcgainesville.org",
  },

  // Shambhala Gainesville — Tuesday evening in-person sit.
  // 1899 NE 23rd Ave. Drop-in; rotating formats.
  {
    org_id: "shambhala_gainesville", org_name: "Shambhala Gainesville",
    title: "Tuesday Evening Sitting Meditation",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "1899 NE 23rd Ave", city: "Gainesville", state: "FL", neighborhood: "Northeast Gainesville",
    lat: 29.6768, lng: -82.3028, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Sitting Meditation (6:00–7:00pm) at Shambhala Gainesville, 1899 NE 23rd Ave, Gainesville FL 32609. Rotating formats: meditation instruction, compassion practice, or group chants. Drop-in welcome; all levels. (352) 448-5870. gainesville.shambhala.org.",
    source_url: "https://gainesville.shambhala.org", event_url: "https://gainesville.shambhala.org/ongoing-offerings/",
  },

  // Shambhala Gainesville — Sunday morning in-person sit + discussion.
  {
    org_id: "shambhala_gainesville", org_name: "Shambhala Gainesville",
    title: "Sunday Morning Meditation & Discussion",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "1899 NE 23rd Ave", city: "Gainesville", state: "FL", neighborhood: "Northeast Gainesville",
    lat: 29.6768, lng: -82.3028, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Program (10:00am–12:00pm) at Shambhala Gainesville, 1899 NE 23rd Ave, Gainesville FL 32609. Sitting meditation, walking meditation, and book discussion. Beginner instruction at 9:30am for newcomers. Drop-in welcome; all levels. (352) 448-5870. gainesville.shambhala.org.",
    source_url: "https://gainesville.shambhala.org", event_url: "https://gainesville.shambhala.org/ongoing-offerings/",
  },

  // Vipassana Karuna Sangha — Theravada. Thu 6pm in-person at Karuna Cottage.
  // Private residence, NW Gainesville. Teacher: Nancy Lasseter.
  {
    org_id: "vipassana_karuna_gainesville", org_name: "Vipassana Karuna Sangha",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "Karuna Cottage", city: "Gainesville", state: "FL", neighborhood: "Northwest Gainesville",
    lat: 29.6950, lng: -82.3500, tradition: "theravada", location_type: "in-person",
    notes: "Thursday Evening Meditation (6:00–7:30pm) at Vipassana Karuna Sangha, Karuna Cottage, Gainesville FL (private residence in NW Gainesville; location shared with registered participants). 30-min guided meditation, 10-min walking meditation, 20-min silent sit, teaching, and community sharing. Arrive by 5:50pm. All welcome; free, donations appreciated. Teacher: Nancy Lasseter. nancylasseter@gmail.com. nancylasseter.com/vipassana-karuna-sangha/.",
    source_url: "https://nancylasseter.com/vipassana-karuna-sangha/", event_url: "https://nancylasseter.com/vipassana-karuna-sangha/",
  },

  // Florida Sanbo Zen — Zen (Sanbo lineage). Wed 6pm in-person + online at Karuna Cottage.
  {
    org_id: "florida_sanbo_zen", org_name: "Florida Sanbo Zen",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 105,
    address: "Karuna Cottage", city: "Gainesville", state: "FL", neighborhood: "Northwest Gainesville",
    lat: 29.6950, lng: -82.3500, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Zazen (6:00–7:45pm) at Florida Sanbo Zen, Karuna Cottage, Gainesville FL (private residence; location shared on registration). Zazen, kinhin (walking meditation), and tea. In-person with online option available. All levels and traditions welcome; drop-in. Suggested donation $5–$20. Sanbo Zen lineage; teachers Shana Smith, Debi and Bob Kolb. floridasanbozen@gmail.com. nancylasseter.com/fl-sanbo-zen/.",
    source_url: "https://nancylasseter.com/fl-sanbo-zen/", event_url: "https://nancylasseter.com/fl-sanbo-zen/",
  },

  // -----------------------------------------------------------------------
  // Des Moines, Iowa — Phase 3 (heartbeat 77)
  // -----------------------------------------------------------------------

  // Des Moines Zen Center — Soto Zen. Sun 7:10am in-person.
  // 6901 SW 14th St, SW Des Moines. Open to all; drop-in.
  {
    org_id: "des_moines_zen", org_name: "Des Moines Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 7, m: 10 }, duration_min: 100,
    address: "6901 SW 14th St", city: "Des Moines", state: "IA", neighborhood: "Southwest Des Moines",
    lat: 41.5558, lng: -93.6480, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Program (7:10–8:50am) at Des Moines Zen Center (Deep River Temple / Shinsenji), 6901 SW 14th St, Des Moines IA 50315. Zazen instruction at 7:40am, zazen 7:10–8:40am, kinhin (walking meditation), morning service, and dharma talk from 8:50am. Open to all; drop-in welcome. Soto Zen. dsmzencenter.org.",
    source_url: "https://www.dsmzencenter.org", event_url: "https://www.dsmzencenter.org/practice/",
  },

  // Des Moines Zen Center — Wednesday evening zazen. 6pm in-person.
  {
    org_id: "des_moines_zen", org_name: "Des Moines Zen Center",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 40,
    address: "6901 SW 14th St", city: "Des Moines", state: "IA", neighborhood: "Southwest Des Moines",
    lat: 41.5558, lng: -93.6480, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Zazen (6:00–6:40pm) at Des Moines Zen Center (Deep River Temple / Shinsenji), 6901 SW 14th St, Des Moines IA 50315. Zazen instruction offered at 5:40pm for newcomers; zazen 6:00–6:40pm. Zen Study Group follows on 2nd, 3rd, and 4th Wednesdays (6:50–8:00pm). Open to all; drop-in welcome. dsmzencenter.org.",
    source_url: "https://www.dsmzencenter.org", event_url: "https://www.dsmzencenter.org/practice/",
  },

  // Pure Land of Iowa — Theravada. Wed 6:30pm in-person at Clive temple.
  // Teacher: Bhante Dhammapala. 8364 Hickman Rd, Clive IA (western DSM suburb).
  {
    org_id: "pure_land_iowa", org_name: "Pure Land of Iowa",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 105,
    address: "8364 Hickman Rd", city: "Clive", state: "IA", neighborhood: "Clive",
    lat: 41.5985, lng: -93.7729, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Meditation (6:30–8:15pm) at Pure Land of Iowa, 8364 Hickman Rd, Clive IA 50325 (western Des Moines suburb). Guided meditation, group discussion, and silent sitting in the Theravada tradition. Teacher: Bhante Dhammapala. Beginner-friendly; drop-in welcome. (515) 331-4144. purelandofiowa.org.",
    source_url: "https://www.purelandofiowa.org", event_url: "https://www.purelandofiowa.org",
  },

  // Pure Land of Iowa — Zen. Thu 7pm in-person at Clive temple.
  // Teacher: Daishin Eric McCabe.
  {
    org_id: "pure_land_iowa", org_name: "Pure Land of Iowa",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "8364 Hickman Rd", city: "Clive", state: "IA", neighborhood: "Clive",
    lat: 41.5985, lng: -93.7729, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Meditation (7:00–8:00pm) at Pure Land of Iowa, 8364 Hickman Rd, Clive IA 50325 (western Des Moines suburb). Guided meditation in the Zen tradition. Teacher: Daishin Eric McCabe. Beginner-friendly; drop-in welcome. (515) 331-4144. purelandofiowa.org.",
    source_url: "https://www.purelandofiowa.org", event_url: "https://www.purelandofiowa.org",
  },

  // ── Lexington, KY — Phase 3 (heartbeat 78) ───────────────────────────────
  // Lexington Zen Center — Chogye/Dae Gak lineage. First Sunday monthly, 2pm.
  // 649 Price Ave (Quaker Meetinghouse), Lexington KY 40508. Email before visiting.
  {
    org_id: "lexington_zen", org_name: "Lexington Zen Center",
    title: "Sunday Sitting Meditation",
    days: ["Sunday"], week_of_month: 1, time: { h: 14, m: 0 }, duration_min: 90,
    address: "649 Price Avenue", city: "Lexington", state: "KY", neighborhood: "Downtown / Northside",
    lat: 38.0530, lng: -84.5000, tradition: "zen", location_type: "in-person",
    notes: "First Sunday of each month, 2pm in-person at the Friends (Quaker) Meetinghouse, 649 Price Ave, Lexington KY 40508. Two 25-minute periods of zazen separated by walking meditation. Chogye Korean Zen lineage — student community of Zen Master Dae Gak (Furnace Mountain). Email before visiting (occasional cancellations). All other Sundays via Zoom only. lexingtonzencenter.org.",
    source_url: "https://lexingtonzencenter.org", event_url: "https://lexingtonzencenter.org/about/events/",
  },

  // Bluegrass Zen — Chan / Pacific Zen Institute. Thu 6:30pm at UUCL.
  // 3564 Clays Mill Rd, Lexington KY 40503. Teacher: Rev. David Parks, Roshi.
  {
    org_id: "bluegrass_zen_lexington", org_name: "Bluegrass Zen",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "3564 Clays Mill Road", city: "Lexington", state: "KY", neighborhood: "Southwest Lexington",
    lat: 38.0132, lng: -84.5472, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Meditation (6:30–7:30pm) at Bluegrass Zen, meeting in the Purple Room at the Unitarian Universalist Church of Lexington (UUCL), 3564 Clays Mill Rd, Lexington KY 40503. Chan (Chinese Zen) lineage affiliated with Pacific Zen Institute, led by Rev. David Parks, Roshi. Open to all — no experience required. bluegrasszen.org.",
    source_url: "https://bluegrasszen.org", event_url: "https://bluegrasszen.org/locations/",
  },

  // UUCL Sunday Sangha — TNH/Plum Village-influenced interfaith. Sun 9am hybrid.
  // 3564 Clays Mill Rd, Lexington KY 40503. Contact: sangha@uucl.org.
  {
    org_id: "uucl_sunday_sangha", org_name: "UUCL Sunday Sangha",
    title: "Sunday Morning Sitting",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 105,
    address: "3564 Clays Mill Road", city: "Lexington", state: "KY", neighborhood: "Southwest Lexington",
    lat: 38.0132, lng: -84.5472, tradition: "other", location_type: "hybrid",
    notes: "Sunday Morning Sitting (9–10:45am) at UUCL Sunday Sangha, Unitarian Universalist Church of Lexington, 3564 Clays Mill Rd, Lexington KY 40503. Interfaith mindfulness community influenced by Thich Nhat Hanh / Plum Village tradition. Silent sitting 9–9:30am (in-person only), then hybrid group dharma discussion 9:45–10:45am (in-person + Google Meet). Open to all backgrounds. Contact: sangha@uucl.org.",
    source_url: "https://sites.google.com/uucl.org/sundaysangha", event_url: "https://sites.google.com/uucl.org/sundaysangha/info",
  },

  // ── Memphis, TN — Phase 3 (heartbeat 79) ──────────────────────────────────

  // ── Memphis Zen Community — 3387 Walnut Grove Rd, Memphis, TN 38111
  // Soto Zen (founded 1998). Website unreachable as of 2026-06; schedule via directory.
  {
    org_id: "memphis_zen", org_name: "Memphis Zen Community",
    title: "Sunday Zen Sitting",
    days: ["Sunday"], time: { h: 17, m: 0 }, duration_min: 90,
    address: "3387 Walnut Grove Rd", city: "Memphis", state: "TN", neighborhood: "Midtown Memphis",
    lat: 35.1249, lng: -90.0073, tradition: "zen", location_type: "in-person",
    notes: "Weekly Sunday sitting meditation (5:00–6:30pm) at Memphis Zen Community, 3387 Walnut Grove Rd, Midtown Memphis. Soto lineage, founded 1998. Open to all, no experience required. Drop-in welcome. memphiszen.org.",
    source_url: "https://memphiszen.org", event_url: "https://memphiszen.org/calendar/",
  },

  // ── Pema Karpo Meditation Center — 3921 Frayser Raleigh Rd, Memphis, TN 38128
  // Nyingma Tibetan Buddhism. Online-primary. 11-acre campus in Frayser.
  {
    org_id: "pema_karpo_memphis", org_name: "Pema Karpo Meditation Center",
    title: "Sunday Online Service",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "3921 Frayser Raleigh Rd", city: "Memphis", state: "TN", neighborhood: "Frayser",
    lat: 35.2175, lng: -90.0183, tradition: "tibetan", location_type: "online",
    notes: "Sunday online service (11am–12:30pm CT) via Zoom. Nyingma Tibetan Buddhism. All welcome. Join via Zoom link at pemakarpo.org. In-person events announced via email list.",
    source_url: "https://pemakarpo.org", event_url: "https://pemakarpo.org",
  },
  {
    org_id: "pema_karpo_memphis", org_name: "Pema Karpo Meditation Center",
    title: "Wednesday Sadhana of Shakyamuni Buddha",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "3921 Frayser Raleigh Rd", city: "Memphis", state: "TN", neighborhood: "Frayser",
    lat: 35.2175, lng: -90.0183, tradition: "tibetan", location_type: "online",
    notes: "Weekly Wednesday Sadhana of Shakyamuni Buddha with Q&A (7–8pm CT) via Shambhala Online. Nyingma Tibetan Buddhist practice. Open to all. pemakarpo.org.",
    source_url: "https://pemakarpo.org", event_url: "https://pemakarpo.org",
  },

  // ── Charlottesville, VA — Phase 3 (heartbeat 80) ──────────────────────────

  // ── Insight Meditation Community of Charlottesville — 717 Rugby Rd, Charlottesville VA 22903
  {
    org_id: "insight_meditation_charlottesville", org_name: "Insight Meditation Community of Charlottesville",
    title: "Tuesday Evening Sit & Dharma Talk",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "717 Rugby Road", city: "Charlottesville", state: "VA", neighborhood: "Rugby Road / UVA",
    lat: 38.0517, lng: -78.4968, tradition: "theravada", location_type: "hybrid",
    notes: "Weekly Tuesday evening sit (7:00–8:30pm ET) at Unitarian Universalist Church of Charlottesville, 717 Rugby Road. Guided meditation (~35 min) followed by dharma talk. In-person + Zoom. ~50–60 attendees. Founded 1996. All welcome, free. imeditation.org.",
    source_url: "https://www.imeditation.org", event_url: "https://www.imeditation.org/tuesdayeveningmeetings",
  },

  // ── Clear Spring Zen — 717 Rugby Rd (UU Church), Charlottesville VA 22903
  {
    org_id: "clear_spring_zen_charlottesville", org_name: "Clear Spring Zen",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "717 Rugby Road", city: "Charlottesville", state: "VA", neighborhood: "Rugby Road / UVA",
    lat: 38.0517, lng: -78.4968, tradition: "zen", location_type: "in_person",
    notes: "Weekly Wednesday evening zazen (7–8pm ET) at UU Church of Charlottesville, 717 Rugby Road. Diamond Sangha Zen lineage; teacher Marian Morgan. Open to all, free. clearspringzen.org.",
    source_url: "https://clearspringzen.org", event_url: "https://clearspringzen.org",
  },
  {
    org_id: "clear_spring_zen_charlottesville", org_name: "Clear Spring Zen",
    title: "Sunday Morning Zazen (Zoom)",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "717 Rugby Road", city: "Charlottesville", state: "VA", neighborhood: "Rugby Road / UVA",
    lat: 38.0517, lng: -78.4968, tradition: "zen", location_type: "online",
    notes: "Weekly Sunday morning zazen (9–10:30am ET) via Zoom. Diamond Sangha Zen lineage; teacher Marian Morgan. Open to all, free. Contact clearspringzen.org for Zoom link. clearspringzen.org.",
    source_url: "https://clearspringzen.org", event_url: "https://clearspringzen.org",
  },

  // ── Blue Ridge Zen Group — 4425 Advance Mills Rd, Earlysville VA 22936
  {
    org_id: "blue_ridge_zen", org_name: "Blue Ridge Zen Group",
    title: "Tuesday Zazen",
    days: ["Tuesday"], time: { h: 17, m: 30 }, duration_min: 30,
    address: "4425 Advance Mills Road", city: "Earlysville", state: "VA", neighborhood: "Earlysville (Albemarle County)",
    lat: 38.1547, lng: -78.4697, tradition: "zen", location_type: "in_person",
    notes: "Weekly Tuesday zazen (5:30–6pm ET) at private Rinzai Zen zendo in Earlysville, Albemarle County (~10 miles north of Charlottesville). Contact brzen.org for exact address before visiting. Myoshin-ji lineage, teacher Teido (Bill) Stephens. Founded 1975. brzen.org.",
    source_url: "https://www.brzen.org", event_url: "https://www.brzen.org/Schedule.html",
  },
  {
    org_id: "blue_ridge_zen", org_name: "Blue Ridge Zen Group",
    title: "Sunday Morning Sitting",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 75,
    address: "4425 Advance Mills Road", city: "Earlysville", state: "VA", neighborhood: "Earlysville (Albemarle County)",
    lat: 38.1547, lng: -78.4697, tradition: "zen", location_type: "in_person",
    notes: "Weekly Sunday morning sitting (9–10:15am ET) at private Rinzai Zen zendo in Earlysville (~10 miles north of Charlottesville). Contact brzen.org for exact address. Myoshin-ji lineage, teacher Teido (Bill) Stephens. Founded 1975. brzen.org.",
    source_url: "https://www.brzen.org", event_url: "https://www.brzen.org/Schedule.html",
  },

  // -----------------------------------------------------------------------
  // Tallahassee, Florida — Phase 3 (heartbeat 81)
  // -----------------------------------------------------------------------

  // Cypress Tree Zen Group — Kwan Um Zen. Sun 8:30am–11am in-person.
  // 1819 Doric Dr (NW Tallahassee). Bows, chanting, zazen, dharma discussion.
  {
    org_id: "cypress_tree_zen_tallahassee", org_name: "Cypress Tree Zen Group",
    title: "Sunday Morning Zen Practice",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 150,
    address: "1819 Doric Dr", city: "Tallahassee", state: "FL", neighborhood: "Northwest Tallahassee",
    lat: 30.4777, lng: -84.3015, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zen Practice (8:30–11am ET) at Cypress Tree Zen Group, 1819 Doric Dr, Tallahassee FL 32303. Program includes bows, chanting, seated meditation, walking meditation, and dharma discussion. Kwan Um School of Zen (Korean Chogye Zen, founded by Seung Sahn). Drop-in welcome; free. webdharma.com/ctzg/.",
    source_url: "https://webdharma.com/ctzg/", event_url: "https://webdharma.com/ctzg/",
  },

  // Tallahassee Shambhala — Tuesday evening meditation & chanting. 7–8pm in-person.
  // 2700 Apalachee Pkwy Suite A. Contact: (850) 219-1223.
  {
    org_id: "shambhala_tallahassee", org_name: "Tallahassee Shambhala Meditation Group",
    title: "Tuesday Evening Meditation & Chanting",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2700 Apalachee Pkwy Suite A", city: "Tallahassee", state: "FL", neighborhood: "Apalachee Parkway",
    lat: 30.4248, lng: -84.2565, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation & Chanting (7:00–8:00pm ET) at Tallahassee Shambhala Meditation Group, 2700 Apalachee Pkwy Suite A, Tallahassee FL 32301. Part of the global Shambhala community. Drop-in welcome. (850) 219-1223. tallahassee.shambhala.org.",
    source_url: "https://tallahassee.shambhala.org", event_url: "https://tallahassee.shambhala.org",
  },

  // -----------------------------------------------------------------------
  // Dallas / Fort Worth, Texas — Phase 3 (heartbeat 82)
  // -----------------------------------------------------------------------

  // KMC Texas — NKT Tibetan. Sun 11am, Tue 7pm, Thu 7pm in-person.
  // 1875 Laws St (West End, near Dallas Aquarium). Drop-in, all levels.
  {
    org_id: "kmc_texas", org_name: "Kadampa Meditation Center Texas",
    title: "Sunday Meditation Class",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 75,
    address: "1875 Laws St", city: "Dallas", state: "TX", neighborhood: "West End",
    lat: 32.7820, lng: -96.8093, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Meditation Class (11am–12:15pm CT) at Kadampa Meditation Center Texas, 1875 Laws St, Dallas TX 75207 (West End). Drop-in guided meditation and Buddhist teachings. Taught in English and Spanish. New Kadampa Tradition (NKT). All levels welcome. meditationintexas.org.",
    source_url: "https://www.meditationintexas.org", event_url: "https://www.meditationintexas.org/meditation-classes",
  },
  {
    org_id: "kmc_texas", org_name: "Kadampa Meditation Center Texas",
    title: "Tuesday Evening Meditation Class",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "1875 Laws St", city: "Dallas", state: "TX", neighborhood: "West End",
    lat: 32.7820, lng: -96.8093, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation Class (7–8:15pm CT) at Kadampa Meditation Center Texas, 1875 Laws St, Dallas TX 75207. Drop-in guided meditation and Buddhist teachings. New Kadampa Tradition (NKT). All levels welcome. meditationintexas.org.",
    source_url: "https://www.meditationintexas.org", event_url: "https://www.meditationintexas.org/meditation-classes",
  },
  {
    org_id: "kmc_texas", org_name: "Kadampa Meditation Center Texas",
    title: "Thursday Evening Meditation Class",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "1875 Laws St", city: "Dallas", state: "TX", neighborhood: "West End",
    lat: 32.7820, lng: -96.8093, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday Evening Meditation Class (7–8:15pm CT) at Kadampa Meditation Center Texas, 1875 Laws St, Dallas TX 75207. Drop-in guided meditation and Buddhist teachings. New Kadampa Tradition (NKT). All levels welcome. meditationintexas.org.",
    source_url: "https://www.meditationintexas.org", event_url: "https://www.meditationintexas.org/meditation-classes",
  },

  // Maria Kannon Zen Center — Soto Zen. Mon 12pm + Mon 7:30pm + Wed 7:30pm + Sat 10:30am hybrid.
  // 1450 Old Gate Lane (White Rock UMC, 2nd floor), Dallas TX 75218.
  {
    org_id: "maria_kannon_zen_dallas", org_name: "Maria Kannon Zen Center",
    title: "Monday Noon Zazen",
    days: ["Monday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "1450 Old Gate Lane", city: "Dallas", state: "TX", neighborhood: "White Rock",
    lat: 32.8333, lng: -96.7108, tradition: "zen", location_type: "in-person",
    notes: "Monday Noon Zazen (12–1pm CT) at Maria Kannon Zen Center, 1450 Old Gate Lane Rooms 200–201 (White Rock UMC, 2nd floor), Dallas TX 75218. Soto Zen. In-person. Drop-in welcome. 214-388-1122. mkzc.org.",
    source_url: "https://www.mkzc.org", event_url: "https://www.mkzc.org",
  },
  {
    org_id: "maria_kannon_zen_dallas", org_name: "Maria Kannon Zen Center",
    title: "Monday Evening Zazen",
    days: ["Monday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "1450 Old Gate Lane", city: "Dallas", state: "TX", neighborhood: "White Rock",
    lat: 32.8333, lng: -96.7108, tradition: "zen", location_type: "hybrid",
    notes: "Monday Evening Zazen (7:30–9pm CT) at Maria Kannon Zen Center, 1450 Old Gate Lane Rooms 200–201 (White Rock UMC, 2nd floor), Dallas TX 75218. Soto Zen. Hybrid (Zendo + Zoom). Drop-in welcome. 214-388-1122. mkzc.org.",
    source_url: "https://www.mkzc.org", event_url: "https://www.mkzc.org",
  },
  {
    org_id: "maria_kannon_zen_dallas", org_name: "Maria Kannon Zen Center",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "1450 Old Gate Lane", city: "Dallas", state: "TX", neighborhood: "White Rock",
    lat: 32.8333, lng: -96.7108, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Zazen (7:30–9pm CT) at Maria Kannon Zen Center, 1450 Old Gate Lane Rooms 200–201 (White Rock UMC, 2nd floor), Dallas TX 75218. Soto Zen. Hybrid (Zendo + Zoom). Drop-in welcome. 214-388-1122. mkzc.org.",
    source_url: "https://www.mkzc.org", event_url: "https://www.mkzc.org",
  },
  {
    org_id: "maria_kannon_zen_dallas", org_name: "Maria Kannon Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "1450 Old Gate Lane", city: "Dallas", state: "TX", neighborhood: "White Rock",
    lat: 32.8333, lng: -96.7108, tradition: "zen", location_type: "hybrid",
    notes: "Saturday Morning Zazen (10:30am–noon CT) at Maria Kannon Zen Center, 1450 Old Gate Lane Rooms 200–201 (White Rock UMC, 2nd floor), Dallas TX 75218. Soto Zen. Hybrid (Zendo + Zoom). Drop-in welcome. 214-388-1122. mkzc.org.",
    source_url: "https://www.mkzc.org", event_url: "https://www.mkzc.org",
  },

  // Dallas Shambhala — Sun morning + Tue evening in-person.
  // 13140 Coit Rd Suite 117, Dallas TX 75240 (Far North Dallas).
  {
    org_id: "shambhala_dallas", org_name: "Dallas Shambhala Meditation Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "13140 Coit Rd Suite 117", city: "Dallas", state: "TX", neighborhood: "Far North Dallas",
    lat: 32.9344, lng: -96.7818, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation (10am–11:30am CT) at Dallas Shambhala Meditation Center, 13140 Coit Rd Suite 117, Dallas TX 75240. Seated meditation followed by dharma talk. Free meditation instruction available. Shambhala tradition (Chögyam Trungpa Rinpoche lineage). Drop-in welcome. dallas.shambhala.org.",
    source_url: "https://dallas.shambhala.org", event_url: "https://dallas.shambhala.org",
  },
  {
    org_id: "shambhala_dallas", org_name: "Dallas Shambhala Meditation Center",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "13140 Coit Rd Suite 117", city: "Dallas", state: "TX", neighborhood: "Far North Dallas",
    lat: 32.9344, lng: -96.7818, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation (7–8:30pm CT) at Dallas Shambhala Meditation Center, 13140 Coit Rd Suite 117, Dallas TX 75240. Seated meditation and dharma study. Free meditation instruction available. Shambhala tradition (Chögyam Trungpa lineage). Drop-in welcome. dallas.shambhala.org.",
    source_url: "https://dallas.shambhala.org", event_url: "https://dallas.shambhala.org",
  },

  // KTC Dallas — Karma Kagyu Tibetan. Sun 9:30am–1pm in-person.
  // 1000 Armeda Ave, Irving TX 75061. Free intro meditation 9:30–10:30am.
  {
    org_id: "ktc_dallas", org_name: "KTC Dallas — Karma Thegsum Choling",
    title: "Sunday Meditation & Dharma",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 210,
    address: "1000 Armeda Ave", city: "Irving", state: "TX", neighborhood: "Irving",
    lat: 32.8187, lng: -96.9625, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Meditation & Dharma (9:30am–1pm CT) at KTC Dallas — Karma Thegsum Choling, 1000 Armeda Ave, Irving TX 75061. Free introduction to Buddhism and meditation class (9:30–10:30am) taught by Lama Dudjom Dorjee, followed by dharma teachings. Kagyu Tibetan Buddhism. Founded 1984 by Khenpo Karthar Rinpoche. Drop-in welcome; free. ktcdallas.org.",
    source_url: "https://www.ktcdallas.org", event_url: "https://www.ktcdallas.org",
  },

  // Dallas Meditation Center — Plum Village. Mon–Thu 12pm in-person (45 min).
  // 810 W. Arapaho Rd Suite 98, Richardson TX 75080.
  {
    org_id: "dallas_meditation_center", org_name: "Dallas Meditation Center",
    title: "Zen-to-Go: Weekday Noon Sit",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"], time: { h: 12, m: 0 }, duration_min: 45,
    address: "810 W Arapaho Rd Suite 98", city: "Richardson", state: "TX", neighborhood: "Richardson",
    lat: 32.9777, lng: -96.7303, tradition: "zen", location_type: "in-person",
    notes: "Zen-to-Go: Weekday Noon Sit (12:00–12:45pm CT, Mon–Thu) at Dallas Meditation Center, 810 W. Arapaho Rd Suite 98, Richardson TX 75080. A gentle midday pause — sitting meditation in the Thich Nhat Hanh / Plum Village tradition. Open to all levels. Pay-what-you-can. dallasmeditationcenter.com.",
    source_url: "https://dallasmeditationcenter.com", event_url: "https://dallasmeditationcenter.com",
  },

  // ============================================================
  // Milwaukee WI — Phase 3 (heartbeat 83)
  // Milwaukee Zen Center — Soto Zen. 2825 N. Stowell Ave, Milwaukee WI 53211.
  // Schedule: Wed 6:30pm, Sat 7:30am, Sun 9:30am (key public sits).
  // Also weekday mornings M-F 6:15am — seeded separately.
  // ============================================================

  // Milwaukee Zen Center — Wednesday evening zazen (drop-in, beginner instruction first 10 min)
  {
    org_id: "milwaukee_zen_center", org_name: "Milwaukee Zen Center",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "2825 N. Stowell Avenue", city: "Milwaukee", state: "WI", neighborhood: "East Side",
    lat: 43.0748, lng: -87.8935, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Zazen (6:30–8pm CT) at Milwaukee Zen Center, 2825 N. Stowell Avenue, Milwaukee WI 53211. Soto Zen shikantaza. Beginner instruction offered in a separate room for the first 10 minutes. Periods of zazen and kinhin (walking meditation). No registration required; no charge (donations welcome). milwaukeezencenter.org.",
    source_url: "https://www.milwaukeezencenter.org", event_url: "https://www.milwaukeezencenter.org/practice/weekly.html",
  },

  // Milwaukee Zen Center — Saturday morning zazen
  {
    org_id: "milwaukee_zen_center", org_name: "Milwaukee Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 7, m: 30 }, duration_min: 165,
    address: "2825 N. Stowell Avenue", city: "Milwaukee", state: "WI", neighborhood: "East Side",
    lat: 43.0748, lng: -87.8935, tradition: "zen", location_type: "in-person",
    notes: "Saturday Morning Zazen (7:30am–10:15am CT) at Milwaukee Zen Center, 2825 N. Stowell Avenue, Milwaukee WI 53211. Soto Zen shikantaza. Schedule: 7:30am zazen, 8am kinhin, 8:10am zazen, 8:40am service, 8:50am soji (work period), 9:15am reading group through 10:15am. Dharma text reading and discussion — no preparation required. No charge (donations welcome). milwaukeezencenter.org.",
    source_url: "https://www.milwaukeezencenter.org", event_url: "https://www.milwaukeezencenter.org/practice/weekly.html",
  },

  // Milwaukee Zen Center — Sunday morning zazen + dharma talk
  {
    org_id: "milwaukee_zen_center", org_name: "Milwaukee Zen Center",
    title: "Sunday Morning Zazen & Dharma Talk",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "2825 N. Stowell Avenue", city: "Milwaukee", state: "WI", neighborhood: "East Side",
    lat: 43.0748, lng: -87.8935, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen & Dharma Talk (9:30–11am CT) at Milwaukee Zen Center, 2825 N. Stowell Avenue, Milwaukee WI 53211. Soto Zen. 9:30am zazen, 10:10am kinhin, 10:20am dharma talk by practice director or guest, 11am tea and social time. Free Intro to Zazen offered separately at 8:20am. No registration required; no charge (donations welcome). milwaukeezencenter.org.",
    source_url: "https://www.milwaukeezencenter.org", event_url: "https://www.milwaukeezencenter.org/practice/weekly.html",
  },

  // Milwaukee Zen Center — Weekday morning zazen (M-F)
  {
    org_id: "milwaukee_zen_center", org_name: "Milwaukee Zen Center",
    title: "Weekday Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 6, m: 15 }, duration_min: 75,
    address: "2825 N. Stowell Avenue", city: "Milwaukee", state: "WI", neighborhood: "East Side",
    lat: 43.0748, lng: -87.8935, tradition: "zen", location_type: "in-person",
    notes: "Weekday Morning Zazen (6:15–7:30am CT, Mon–Fri) at Milwaukee Zen Center, 2825 N. Stowell Avenue, Milwaukee WI 53211. Soto Zen shikantaza. Two periods of zazen with kinhin (walking meditation) between; followed by chanting service. No registration required; no charge (donations welcome). milwaukeezencenter.org.",
    source_url: "https://www.milwaukeezencenter.org", event_url: "https://www.milwaukeezencenter.org/practice/weekly.html",
  },

  // ============================================================
  // Los Angeles CA — Dharma Vijaya expansion (heartbeat 83)
  // Dharma Vijaya Buddhist Vihara — Sri Lankan Theravada.
  // 1847 Crenshaw Blvd, Los Angeles CA 90019 (Crenshaw / Mid-City).
  // ============================================================

  // Dharma Vijaya — Tuesday evening meditation + Dhamma talk
  {
    org_id: "dharma_vijaya", org_name: "Dharma Vijaya Buddhist Vihara",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1847 Crenshaw Blvd", city: "Los Angeles", state: "CA", neighborhood: "Crenshaw / Mid-City",
    lat: 34.0330, lng: -118.3375, tradition: "theravada", location_type: "in-person",
    notes: "Tuesday Evening Meditation (7–8pm PT) at Dharma Vijaya Buddhist Vihara, 1847 Crenshaw Blvd, Los Angeles CA 90019. Guided meditation and Dhamma talk in the Theravada tradition. All levels welcome; no registration required. One of the oldest Theravada Buddhist temples in Southern California, founded 1980. dharmavijaya.org.",
    source_url: "https://dharmavijaya.org", event_url: "https://dharmavijaya.org",
  },

  // Dharma Vijaya — Friday evening meditation + Dhamma talk
  {
    org_id: "dharma_vijaya", org_name: "Dharma Vijaya Buddhist Vihara",
    title: "Friday Evening Meditation",
    days: ["Friday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1847 Crenshaw Blvd", city: "Los Angeles", state: "CA", neighborhood: "Crenshaw / Mid-City",
    lat: 34.0330, lng: -118.3375, tradition: "theravada", location_type: "in-person",
    notes: "Friday Evening Meditation (7–8pm PT) at Dharma Vijaya Buddhist Vihara, 1847 Crenshaw Blvd, Los Angeles CA 90019. Guided meditation and Dhamma talk in the Theravada tradition. All levels welcome; no registration required. dharmavijaya.org.",
    source_url: "https://dharmavijaya.org", event_url: "https://dharmavijaya.org",
  },

  // ============================================================
  // Tacoma / South Sound WA — Phase 3 (heartbeat 84)
  // 5 centers: Trikaya Zen, Tacoma Buddhist Center, Tacoma Shambhala,
  // Tushita Kadampa (Olympia), Nalanda Institute (Olympia).
  // No iCal feeds found — all seeded as recurring sits.
  // ============================================================

  // Trikaya Zen Center — Saturday morning zazen + dharma talk
  {
    org_id: "trikaya_zen", org_name: "Trikaya Zen Center",
    title: "Saturday Morning Zazen & Dharma Talk",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "2710 N. Madison St", city: "Tacoma", state: "WA", neighborhood: "North End",
    lat: 47.2668, lng: -122.4695, tradition: "zen", location_type: "in-person",
    notes: "Saturday Morning Zazen & Dharma Talk (10–11:30am PT) at Trikaya Zen Center, 2710 N. Madison St, Tacoma WA 98406. Soto Zen (White Plum Asanga lineage, Maezumi Roshi). Zazen followed by dharma talk and Q&A. Teacher: Sensei Rich Taido Christofferson. Drop-in welcome. trikayazencenter.org.",
    source_url: "https://trikayazencenter.org", event_url: "https://trikayazencenter.org",
  },

  // Trikaya Zen Center — Sunday morning zazen + daisan (teacher interviews)
  {
    org_id: "trikaya_zen", org_name: "Trikaya Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "2710 N. Madison St", city: "Tacoma", state: "WA", neighborhood: "North End",
    lat: 47.2668, lng: -122.4695, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (10am PT) at Trikaya Zen Center, 2710 N. Madison St, Tacoma WA 98406. Soto Zen (White Plum Asanga). Zazen and private teacher interviews (daisan) with Sensei Rich Taido Christofferson. Both koan practice and shikantaza. Drop-in welcome. trikayazencenter.org.",
    source_url: "https://trikayazencenter.org", event_url: "https://trikayazencenter.org",
  },

  // Tacoma Buddhist Center — Wednesday evening meditation + dharma discussion
  {
    org_id: "tacoma_buddhist_center", org_name: "Tacoma Buddhist Center",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 105,
    address: "3410 N 18th St", city: "Tacoma", state: "WA", neighborhood: "North End / UPS Campus",
    lat: 47.2683, lng: -122.4572, tradition: "pluralist", location_type: "in-person",
    notes: "Wednesday Evening Meditation (7:30–9:15pm PT) at Tacoma Buddhist Center, Kliworth Chapel basement, University of Puget Sound, 3410 N 18th St, Tacoma WA 98416. Guided meditation and Buddhist dharma discussion. Triratna Buddhist Community (formerly FWBO), drawing on Theravada, Mahayana, and Vajrayana. All welcome; no experience needed. Suggested donation $10. tacomabuddhistcenter.org.",
    source_url: "https://tacomabuddhistcenter.org", event_url: "https://tacomabuddhistcenter.org/classes.html",
  },

  // Tacoma Shambhala Meditation Group — Tuesday evening sit
  {
    org_id: "tacoma_shambhala", org_name: "Tacoma Shambhala Meditation Group",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 45 }, duration_min: 120,
    address: "711 St Helens Ave #103", city: "Tacoma", state: "WA", neighborhood: "Downtown Tacoma",
    lat: 47.2534, lng: -122.4433, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation (6:45–8:45pm PT) at Good Karma Center for Joy, 711 St Helens Ave #103, Tacoma WA 98402. Tacoma Shambhala Meditation Group — satellite group of Shambhala Meditation Center of Seattle. Shambhala Buddhist tradition (Chögyam Trungpa Rinpoche lineage). All welcome; free introductory meditation instruction available. seattle.shambhala.org.",
    source_url: "https://seattle.shambhala.org", event_url: "https://seattle.shambhala.org",
  },

  // Tushita Kadampa Buddhist Center (Olympia) — Sunday drop-in class
  {
    org_id: "tushita_kadampa", org_name: "Tushita Kadampa Buddhist Center",
    title: "Sunday Meditation Class",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "211 Legion Way SW", city: "Olympia", state: "WA", neighborhood: "Downtown Olympia",
    lat: 47.0436, lng: -122.9012, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Meditation Class (10–11:15am PT) at Tushita Kadampa Buddhist Center, 211 Legion Way SW, Olympia WA 98501. 'The Happiness Formula' — drop-in meditation class in the New Kadampa Tradition (NKT-IKBU). Tibetan Buddhist methods taught by Geshe Kelsang Gyatso's lineage. All levels welcome; no experience required. meditateinolympia.org.",
    source_url: "https://meditateinolympia.org", event_url: "https://meditateinolympia.org/calendar/",
  },

  // Tushita Kadampa Buddhist Center (Olympia) — Wednesday drop-in class
  {
    org_id: "tushita_kadampa", org_name: "Tushita Kadampa Buddhist Center",
    title: "Wednesday Meditation Class",
    days: ["Wednesday"], time: { h: 12, m: 0 }, duration_min: 60,
    address: "211 Legion Way SW", city: "Olympia", state: "WA", neighborhood: "Downtown Olympia",
    lat: 47.0436, lng: -122.9012, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Meditation Class (noon–1pm PT) at Tushita Kadampa Buddhist Center, 211 Legion Way SW, Olympia WA 98501. 'Clear, Calm, Compassionate' — drop-in lunchtime meditation class in the New Kadampa Tradition (NKT-IKBU). All levels welcome. meditateinolympia.org.",
    source_url: "https://meditateinolympia.org", event_url: "https://meditateinolympia.org/calendar/",
  },

  // Nalanda Institute (Olympia) — Lunchtime Mindfulness Meditation (Mon/Wed/Fri)
  {
    org_id: "nalanda_olympia", org_name: "Nalanda Institute for Buddhist Studies and Meditation",
    title: "Lunchtime Mindfulness Meditation",
    days: ["Monday", "Wednesday", "Friday"], time: { h: 12, m: 15 }, duration_min: 35,
    address: "1620 4th Ave E", city: "Olympia", state: "WA", neighborhood: "East Olympia",
    lat: 47.0560, lng: -122.8801, tradition: "tibetan", location_type: "in-person",
    notes: "Lunchtime Mindfulness Meditation (12:15–12:50pm PT, Mon/Wed/Fri) at Nalanda Institute for Buddhist Studies and Meditation, 1620 4th Ave E, Olympia WA 98506. In-person guided meditation, non-sectarian. Led by Bob Harris and Kim Abbey. All welcome. nalandaolywa.org.",
    source_url: "https://nalandaolywa.org", event_url: "https://nalandaolywa.org/practice.php",
  },

  // Nalanda Institute (Olympia) — Thursday Dharma Talk & Meditation
  {
    org_id: "nalanda_olympia", org_name: "Nalanda Institute for Buddhist Studies and Meditation",
    title: "Thursday Dharma Talk & Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1620 4th Ave E", city: "Olympia", state: "WA", neighborhood: "East Olympia",
    lat: 47.0560, lng: -122.8801, tradition: "tibetan", location_type: "hybrid",
    notes: "Thursday Dharma Talk & Meditation (7–8:30pm PT) at Nalanda Institute for Buddhist Studies and Meditation, 1620 4th Ave E, Olympia WA 98506. In-person and Zoom (Meeting ID 459433559, password: Nalanda). Buddhist study and practice. Teacher: Lama Lungrik. All welcome. nalandaolywa.org.",
    source_url: "https://nalandaolywa.org", event_url: "https://nalandaolywa.org/practice.php",
  },

  // Nalanda Institute (Olympia) — Saturday Chenrezig Meditation
  {
    org_id: "nalanda_olympia", org_name: "Nalanda Institute for Buddhist Studies and Meditation",
    title: "Saturday Chenrezig Meditation",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "1620 4th Ave E", city: "Olympia", state: "WA", neighborhood: "East Olympia",
    lat: 47.0560, lng: -122.8801, tradition: "tibetan", location_type: "in-person",
    notes: "Saturday Chenrezig Meditation (10–11:30am PT, most Saturdays) at Nalanda Institute for Buddhist Studies and Meditation, 1620 4th Ave E, Olympia WA 98506. Tibetan Buddhist Chenrezig (Avalokiteshvara) meditation practice led by Lama Lungrik. On Saturdays nearest the full moon: Green Tara Meditation instead. All welcome. nalandaolywa.org.",
    source_url: "https://nalandaolywa.org", event_url: "https://nalandaolywa.org/practice.php",
  },

  // ============================================================
  // Santa Barbara CA — Phase 3 (heartbeat 85)
  // 4 centers: KMC (live iCal via abraxis_ingest), Open Door Sangha,
  // Santa Barbara Zen Center, Bodhi Path Santa Barbara.
  // ============================================================

  // Open Door Sangha — Monday Evening Sitting Group
  {
    org_id: "open_door_sangha_sb", org_name: "Open Door Sangha",
    title: "Monday Evening Sitting Group",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "227 East Arrellaga Street", city: "Santa Barbara", state: "CA", neighborhood: "Downtown Santa Barbara",
    lat: 34.4218, lng: -119.6912, tradition: "theravada", location_type: "in-person",
    notes: "Monday Evening Sitting Group (7–8pm PT) at Open Door Sangha, Unity Church, 227 East Arrellaga Street, Santa Barbara CA 93101. Theravada / Vipassana / Insight Meditation. Silent sitting followed by brief discussion. All levels welcome; drop-in; free. insightmeditationsb.org.",
    source_url: "https://www.insightmeditationsb.org", event_url: "https://www.insightmeditationsb.org/programs",
  },

  // Open Door Sangha — Wednesday Evening Sit & Discussion
  {
    org_id: "open_door_sangha_sb", org_name: "Open Door Sangha",
    title: "Wednesday Evening Sit & Discussion",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "227 East Arrellaga Street", city: "Santa Barbara", state: "CA", neighborhood: "Downtown Santa Barbara",
    lat: 34.4218, lng: -119.6912, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Sit & Discussion (7–8pm PT) at Open Door Sangha, Unity Church, 227 East Arrellaga Street, Santa Barbara CA 93101. Theravada / Vipassana / Insight Meditation. Sitting followed by dharma discussion. All levels welcome; drop-in; free. insightmeditationsb.org.",
    source_url: "https://www.insightmeditationsb.org", event_url: "https://www.insightmeditationsb.org/programs",
  },

  // Open Door Sangha — Thursday Evening Sitting Group (hybrid)
  {
    org_id: "open_door_sangha_sb", org_name: "Open Door Sangha",
    title: "Thursday Evening Sitting Group",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "227 East Arrellaga Street", city: "Santa Barbara", state: "CA", neighborhood: "Downtown Santa Barbara",
    lat: 34.4218, lng: -119.6912, tradition: "theravada", location_type: "hybrid",
    notes: "Thursday Evening Sitting Group (7–8:30pm PT) at Open Door Sangha, Unity Church, 227 East Arrellaga Street, Santa Barbara CA 93101. Theravada / Vipassana / Insight Meditation. Hybrid: in-person and Zoom. Silent sitting followed by discussion. All levels welcome; drop-in; free. insightmeditationsb.org.",
    source_url: "https://www.insightmeditationsb.org", event_url: "https://www.insightmeditationsb.org/programs",
  },

  // Santa Barbara Zen Center — 2nd Sunday morning sitting (in-person + Zoom)
  {
    org_id: "santa_barbara_zen_center", org_name: "Santa Barbara Zen Center",
    title: "Sunday Morning Zen Sitting",
    days: ["Sunday"], week_of_month: 2, time: { h: 9, m: 45 }, duration_min: 90,
    address: "2050 Alameda Padre Serra Unit 100", city: "Santa Barbara", state: "CA", neighborhood: "Riviera / Mission Canyon",
    lat: 34.4313, lng: -119.6844, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Zen Sitting (9:45am PT, 2nd Sunday) at Santa Barbara Zen Center, 2050 Alameda Padre Serra Unit 100, Santa Barbara CA 93103. Soto Zen. In-person and Zoom. All are welcome. santabarbarazencenter.org.",
    source_url: "https://www.santabarbarazencenter.org", event_url: "https://www.santabarbarazencenter.org/events",
  },

  // Santa Barbara Zen Center — 4th Sunday morning sitting (in-person + Zoom)
  {
    org_id: "santa_barbara_zen_center", org_name: "Santa Barbara Zen Center",
    title: "Sunday Morning Zen Sitting",
    days: ["Sunday"], week_of_month: 4, time: { h: 9, m: 45 }, duration_min: 90,
    address: "2050 Alameda Padre Serra Unit 100", city: "Santa Barbara", state: "CA", neighborhood: "Riviera / Mission Canyon",
    lat: 34.4313, lng: -119.6844, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Zen Sitting (9:45am PT, 4th Sunday) at Santa Barbara Zen Center, 2050 Alameda Padre Serra Unit 100, Santa Barbara CA 93103. Soto Zen. In-person and Zoom. All are welcome. santabarbarazencenter.org.",
    source_url: "https://www.santabarbarazencenter.org", event_url: "https://www.santabarbarazencenter.org/events",
  },

  // Bodhi Path Santa Barbara — Tuesday Evening Meditation
  {
    org_id: "bodhi_path_sb", org_name: "Bodhi Path Buddhist Center of Santa Barbara",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "3815 State Street Suite G129", city: "Santa Barbara", state: "CA", neighborhood: "Upper State",
    lat: 34.4452, lng: -119.7404, tradition: "tibetan", location_type: "hybrid",
    notes: "Tuesday Evening Meditation (6–7pm PT) at Bodhi Path Buddhist Center of Santa Barbara, 3815 State Street Suite G129, Santa Barbara CA 93101. Karma Kagyu Tibetan Buddhist meditation. In-person and Zoom. All are welcome; no experience needed. bodhipath.org/centers/sb/.",
    source_url: "https://bodhipath.org/centers/sb/", event_url: "https://bodhipath.org/centers/sb/",
  },

  // Bodhi Path Santa Barbara — Thursday Evening Dharma Teaching
  {
    org_id: "bodhi_path_sb", org_name: "Bodhi Path Buddhist Center of Santa Barbara",
    title: "Thursday Evening Dharma Teaching",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3815 State Street Suite G129", city: "Santa Barbara", state: "CA", neighborhood: "Upper State",
    lat: 34.4452, lng: -119.7404, tradition: "tibetan", location_type: "hybrid",
    notes: "Thursday Evening Dharma Teaching (7–9pm PT) at Bodhi Path Buddhist Center of Santa Barbara, 3815 State Street Suite G129, Santa Barbara CA 93101. Karma Kagyu Tibetan Buddhist teachings including study and meditation. In-person and Zoom. All are welcome. bodhipath.org/centers/sb/.",
    source_url: "https://bodhipath.org/centers/sb/", event_url: "https://bodhipath.org/centers/sb/",
  },

  // ── Buffalo, NY — Phase 3 (heartbeat 86) ────────────────────────────────

  // ── Buffalo Zen Dharma Community — 724 Delaware Ave, Buffalo NY 14209
  // Mountains and Rivers Order (Shugen Arnold Roshi / Zen Mountain Monastery lineage).
  // Westminster Presbyterian Church. Drop-in Tuesday evenings; first Tuesday = newcomer intro.
  {
    org_id: "bzdc", org_name: "Buffalo Zen Dharma Community",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "724 Delaware Avenue", city: "Buffalo", state: "NY", neighborhood: "Allentown",
    lat: 42.9130, lng: -78.8828, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Evening Zazen at Buffalo Zen Dharma Community (BZDC), Westminster Presbyterian Church, 724 Delaware Avenue, Buffalo NY 14209. Mountains and Rivers Order, affiliated with Zen Mountain Monastery. Zazen, dharma study, and community. First Tuesday is newcomer orientation (arrive early). Drop-in welcome; free. buffalozen.org.",
    source_url: "https://www.buffalozen.org", event_url: "https://www.buffalozen.org/upcoming-events.html",
  },

  // ── Shambhala Meditation Group of Buffalo — 408 Franklin St, Buffalo NY 14202
  // Tibetan Vajrayana (Shambhala / Chögyam Trungpa lineage). C.G. Jung Center, Allentown.
  // Thu 7–9pm weekly; 2nd Sunday monthly Nyinthun.
  {
    org_id: "shambhala_buffalo", org_name: "Shambhala Meditation Group of Buffalo",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "408 Franklin Street", city: "Buffalo", state: "NY", neighborhood: "Allentown",
    lat: 42.8962, lng: -78.8777, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday Evening Meditation (7–9pm ET) at Shambhala Meditation Group of Buffalo, C.G. Jung Center, 408 Franklin Street, Buffalo NY 14202. One hour sitting + walking meditation, short reading, tea. Free instruction available at 6:45pm for newcomers. Open to all; donations welcome. buffaloshambhala@gmail.com.",
    source_url: "https://buffalo.shambhala.org", event_url: "https://buffalo.shambhala.org",
  },
  {
    org_id: "shambhala_buffalo", org_name: "Shambhala Meditation Group of Buffalo",
    title: "Nyinthun — Extended Sitting",
    days: ["Sunday"], week_of_month: 2, time: { h: 10, m: 0 }, duration_min: 180,
    address: "408 Franklin Street", city: "Buffalo", state: "NY", neighborhood: "Allentown",
    lat: 42.8962, lng: -78.8777, tradition: "tibetan", location_type: "in-person",
    notes: "2nd Sunday Nyinthun (extended sitting, 2–3 hours) at Shambhala Meditation Group of Buffalo, C.G. Jung Center, 408 Franklin Street, Buffalo NY 14202. Longer group sitting in the Shambhala tradition. Open to all; donations welcome. buffaloshambhala@gmail.com.",
    source_url: "https://buffalo.shambhala.org", event_url: "https://buffalo.shambhala.org",
  },

  // ── Wat Prodketusa — 2660 Bedell Rd, Grand Island NY 14072
  // Thai Theravada. Public Wednesday evening meditation (6–7:30pm ET).
  {
    org_id: "wat_prodketusa", org_name: "Wat Prodketusa — Niagara Falls Buddhist Meditation Center of NY",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "2660 Bedell Road", city: "Grand Island", state: "NY", neighborhood: "Grand Island (Buffalo metro)",
    lat: 43.0187, lng: -78.9627, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Meditation (6–7:30pm ET) at Wat Prodketusa (Niagara Falls Buddhist Meditation Center of NY), 2660 Bedell Road, Grand Island NY 14072. Thai Theravada. Public sitting meditation session open to all. (716) 775-5446. watprodketusa.org.",
    source_url: "https://watprodketusa.org", event_url: "https://watprodketusa.org",
  },

  // ── Peaceful Heart Sangha — 695 Elmwood Ave, Buffalo NY 14222 (Zoom)
  // Plum Village / Thich Nhat Hanh lineage. Weekly Saturday 11am Zoom sit.
  {
    org_id: "peaceful_heart_buffalo", org_name: "Peaceful Heart Sangha",
    title: "Saturday Morning Mindfulness Sitting",
    days: ["Saturday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "695 Elmwood Avenue", city: "Buffalo", state: "NY", neighborhood: "Elmwood Village",
    lat: 42.9202, lng: -78.8792, tradition: "zen", location_type: "online",
    notes: "Saturday Morning Mindfulness Sitting (11am–12pm ET) at Peaceful Heart Sangha, Buffalo. Plum Village / Thich Nhat Hanh lineage (Order of Interbeing). Guided sitting and walking meditation, dharma sharing via Zoom. In-person at UU Church of Buffalo (695 Elmwood Ave) when scheduled. All welcome; free. buffalomindfulness.org.",
    source_url: "https://buffalomindfulness.org", event_url: "https://buffalomindfulness.org",
  },

  // ── Albany, NY Capital Region — Phase 3 (heartbeat 87) ──────────────────
  // Shambhala Cologne iCal server (shambhala-koeln.de) timing out; seeding recurring.

  // ── Kingfisher Sangha — Plum Village / Thich Nhat Hanh, Capital Region NY (heartbeat 138)
  // Old WordPress iCal (kingfishersangha.com/events/?ical=1) 404s since the site moved to
  // Squarespace (~Dec 2026). Schedule from www.kingfishersangha.com/sits-1, verified 2027-01-01.
  {
    org_id: "kingfisher_sangha_schenectady", org_name: "Kingfisher Sangha",
    title: "Kingfisher South — Sunday Sit",
    days: ["Sunday"], time: { h: 16, m: 30 }, duration_min: 90,
    address: "1221 Wendell Ave", city: "Schenectady", state: "NY", neighborhood: "Woodlawn",
    lat: 42.8168, lng: -73.9219, tradition: "zen", location_type: "hybrid",
    notes: "Weekly hybrid sit (4:30–6pm ET) in the Fireplace Room, Unitarian Universalist Society of Schenectady, 1221 Wendell Ave; also on Zoom. Sitting and walking meditation, a reading from Thich Nhat Hanh, sharing, dedication. Handicap accessible; all welcome, no experience needed. If arriving after 4:45, go around the building to the right for the direct Fireplace Room entrance. Contact Tamara: tcgeveci@gmail.com. Zoom link is sent in Kingfisher's bi-monthly email newsletter (sign up at kingfishersangha.com).",
    source_url: "https://www.kingfishersangha.com", event_url: "https://www.kingfishersangha.com/sits-1",
  },
  {
    org_id: "kingfisher_sangha_schenectady", org_name: "Kingfisher Sangha",
    title: "Weekday Morning Meditation",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 7, m: 30 }, duration_min: 30,
    address: "1221 Wendell Ave", city: "Schenectady", state: "NY", neighborhood: "Woodlawn",
    lat: 42.8168, lng: -73.9219, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom (7:30–8am ET): 15 minutes guided + 15 minutes silent meditation. Come as often as you wish. Contact Linda: revlin23@gmail.com. Zoom link is sent in Kingfisher's bi-monthly email newsletter (sign up at kingfishersangha.com).",
    source_url: "https://www.kingfishersangha.com", event_url: "https://www.kingfishersangha.com/sits-1",
  },
  {
    org_id: "kingfisher_sangha_schenectady", org_name: "Kingfisher Sangha",
    title: "Kingfisher North — Tuesday Sit",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1221 Wendell Ave", city: "Schenectady", state: "NY", neighborhood: "Woodlawn",
    lat: 42.8168, lng: -73.9219, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom, weekly (7–8pm ET). Plum Village-style sit: meditation, reading, sharing. Contact Shannon: shanoid129@yahoo.com. Zoom link is sent in Kingfisher's bi-monthly email newsletter (sign up at kingfishersangha.com).",
    source_url: "https://www.kingfishersangha.com", event_url: "https://www.kingfishersangha.com/sits-1",
  },
  {
    org_id: "kingfisher_sangha_schenectady", org_name: "Kingfisher Sangha",
    title: "Kingfisher Sun — Thursday Sit",
    days: ["Thursday"], time: { h: 13, m: 30 }, duration_min: 60,
    address: "1221 Wendell Ave", city: "Schenectady", state: "NY", neighborhood: "Woodlawn",
    lat: 42.8168, lng: -73.9219, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom, weekly (1:30–2:30pm ET). Plum Village-style sit: meditation, reading, sharing. Contact Starr: starrregan@aol.com. Zoom link is sent in Kingfisher's bi-monthly email newsletter (sign up at kingfishersangha.com).",
    source_url: "https://www.kingfishersangha.com", event_url: "https://www.kingfishersangha.com/sits-1",
  },
  {
    org_id: "kingfisher_sangha_schenectady", org_name: "Kingfisher Sangha",
    title: "Kingfisher Village — Saturday Sit",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "1221 Wendell Ave", city: "Schenectady", state: "NY", neighborhood: "Woodlawn",
    lat: 42.8168, lng: -73.9219, tradition: "zen", location_type: "online",
    notes: "Online only via Zoom, weekly (10–11am ET). Plum Village-style sit: meditation, reading, sharing. Contact Melissa: med627@gmail.com. Zoom link is sent in Kingfisher's bi-monthly email newsletter (sign up at kingfishersangha.com).",
    source_url: "https://www.kingfishersangha.com", event_url: "https://www.kingfishersangha.com/sits-1",
  },

  // ── Shambhala Meditation Center of Albany — 747 Madison Ave Suite 202, Albany NY 12208
  // Tibetan Vajrayana (Shambhala / Chögyam Trungpa lineage). Pine Hills neighborhood.
  // Monday 5:30–6:30pm open sitting. Free, no experience needed.
  {
    org_id: "shambhala_albany", org_name: "Shambhala Meditation Center of Albany",
    title: "Monday Open Sitting Meditation",
    days: ["Monday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "747 Madison Avenue Suite 202", city: "Albany", state: "NY", neighborhood: "Pine Hills",
    lat: 42.6539, lng: -73.7884, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Open Sitting Meditation (5:30–6:30pm ET) at Shambhala Meditation Center of Albany, 747 Madison Ave Suite 202, Pine Hills, Albany NY 12208. Drop-in meditation in the Shambhala tradition; instruction available. All welcome; free. albany.shambhala.org.",
    source_url: "https://albany.shambhala.org", event_url: "https://albany.shambhala.org/ongoing-offerings/",
  },
  // Wednesday 6:00–7:00pm open sitting
  {
    org_id: "shambhala_albany", org_name: "Shambhala Meditation Center of Albany",
    title: "Wednesday Open Sitting Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "747 Madison Avenue Suite 202", city: "Albany", state: "NY", neighborhood: "Pine Hills",
    lat: 42.6539, lng: -73.7884, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Open Sitting Meditation (6–7pm ET) at Shambhala Meditation Center of Albany, 747 Madison Ave Suite 202, Pine Hills, Albany NY 12208. Drop-in sitting meditation; free instruction available. All welcome. albany.shambhala.org.",
    source_url: "https://albany.shambhala.org", event_url: "https://albany.shambhala.org/ongoing-offerings/",
  },
  // Last Sunday of month 11am–1pm Nyinthun (extended sitting)
  {
    org_id: "shambhala_albany", org_name: "Shambhala Meditation Center of Albany",
    title: "Monthly Nyinthun (Extended Sitting)",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 120,
    dates: ["2026-07-26", "2026-08-30", "2026-09-27", "2026-10-25"],
    address: "747 Madison Avenue Suite 202", city: "Albany", state: "NY", neighborhood: "Pine Hills",
    lat: 42.6539, lng: -73.7884, tradition: "tibetan", location_type: "in-person",
    notes: "Monthly Nyinthun (last Sunday of month, 11am–1pm ET) at Shambhala Meditation Center of Albany, 747 Madison Ave Suite 202, Albany NY 12208. Extended group sitting in the Shambhala tradition. All welcome; donations appreciated. albany.shambhala.org.",
    source_url: "https://albany.shambhala.org", event_url: "https://albany.shambhala.org/ongoing-offerings/",
  },

  // ── Shambhala Meditation Group of Troy — Congress Street, Troy NY 12180
  // Tibetan Vajrayana (Shambhala / Chögyam Trungpa lineage). Downtown Troy.
  // Thursday 6:30–7:30pm weekly sit (hybrid Zoom + in-person). Instruction at 6pm.
  {
    org_id: "shambhala_troy", org_name: "Shambhala Meditation Group of Troy",
    title: "Thursday Evening Sitting Meditation",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "Congress Street", city: "Troy", state: "NY", neighborhood: "Downtown Troy",
    lat: 42.7296, lng: -73.6930, tradition: "tibetan", location_type: "hybrid",
    notes: "Thursday Evening Sitting Meditation (6:30–7:30pm ET) at Shambhala Meditation Group of Troy, Congress Street, Troy NY 12180. Format: sitting meditation, brief teaching, and discussion. Free instruction available at 6pm for newcomers. Hybrid in-person + Zoom. Contact: troy@shambhala.org. troy.shambhala.org.",
    source_url: "https://troy.shambhala.org", event_url: "https://troy.shambhala.org",
  },

  // ── Albany KTC — 199 Washington Ave, Rensselaer NY 12144
  // Kagyu Tibetan Buddhist (KTD affiliate). Across the Hudson from Albany.
  // Sunday 9:30am public meditation.
  {
    org_id: "albany_ktc", org_name: "Albany KTC — Karma Thegsum Choling",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "199 Washington Avenue", city: "Rensselaer", state: "NY", neighborhood: "Rensselaer (Albany metro)",
    lat: 42.6523, lng: -73.7371, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation (9:30am ET) at Albany KTC (Karma Thegsum Choling), 199 Washington Ave, Rensselaer NY 12144. Kagyu Tibetan Buddhist center affiliated with Karma Triyana Dharmachakra (KTD), North American seat of His Holiness the 17th Karmapa. Meditation instruction available. Contact: ktc.director@albanyktc.org / (518) 434-7420. albanyktc.org.",
    source_url: "https://www.albanyktc.org", event_url: "https://www.albanyktc.org",
  },

  // ── Virginia Beach / Hampton Roads, VA — Phase 3 (heartbeat 88) ─────────

  // ── Shakyamuni Buddhist Meditation Monastery — 3285 Dam Neck Rd, Virginia Beach VA 23453
  // Theravada (Sri Lankan lineage). Wednesday 7–8:30pm English public sit.
  {
    org_id: "shakyamuni_vb", org_name: "Shakyamuni Buddhist Meditation Monastery",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3285 Dam Neck Road", city: "Virginia Beach", state: "VA", neighborhood: "Dam Neck",
    lat: 36.7619, lng: -76.0590, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Meditation (7–8:30pm ET) at Shakyamuni Buddhist Meditation Monastery, 3285 Dam Neck Road, Virginia Beach VA 23453. English-language program: chanting, breathing meditation, insight meditation, music meditation, and dharma talk. Open to all; free. info@vbmeditation.org / (301) 691-8899. vbmeditation.org.",
    source_url: "https://www.vbmeditation.org", event_url: "https://www.vbmeditation.org/events.html",
  },

  // ── Mindfulness Community of Hampton Roads — 612 Westover Ave, Norfolk VA 23507
  // Plum Village / Thich Nhat Hanh lineage. 1st & 3rd Sunday 10:30am–12:30pm.
  {
    org_id: "mindfulness_community_hr", org_name: "Mindfulness Community of Hampton Roads",
    title: "Sunday Mindfulness Sitting",
    days: ["Sunday"], week_of_month: 1, time: { h: 10, m: 30 }, duration_min: 120,
    address: "612 Westover Avenue", city: "Norfolk", state: "VA", neighborhood: "Ghent",
    lat: 36.8591, lng: -76.3000, tradition: "zen", location_type: "in-person",
    notes: "Sunday Mindfulness Sitting (10:30am–12:30pm ET) at Mindfulness Community of Hampton Roads, 612 Westover Avenue, Norfolk VA 23507 (enter rear door). 1st Sunday of each month. Plum Village / Thich Nhat Hanh lineage. Sitting meditation, walking meditation, dharma talk video, dharma sharing, and sutra reading. All welcome; free. Contact: Allen Sandler, asandler@odu.edu / (757) 333-1501. mindfulnesscommunityofhamptonroads.com.",
    source_url: "https://mindfulnesscommunityofhamptonroads.com", event_url: "https://mindfulnesscommunityofhamptonroads.com/join-us",
  },
  {
    org_id: "mindfulness_community_hr", org_name: "Mindfulness Community of Hampton Roads",
    title: "Sunday Mindfulness Sitting",
    days: ["Sunday"], week_of_month: 3, time: { h: 10, m: 30 }, duration_min: 120,
    address: "612 Westover Avenue", city: "Norfolk", state: "VA", neighborhood: "Ghent",
    lat: 36.8591, lng: -76.3000, tradition: "zen", location_type: "in-person",
    notes: "Sunday Mindfulness Sitting (10:30am–12:30pm ET) at Mindfulness Community of Hampton Roads, 612 Westover Avenue, Norfolk VA 23507 (enter rear door). 3rd Sunday of each month. Plum Village / Thich Nhat Hanh lineage. Sitting meditation, walking meditation, dharma talk video, dharma sharing, and sutra reading. All welcome; free. Contact: Allen Sandler, asandler@odu.edu / (757) 333-1501. mindfulnesscommunityofhamptonroads.com.",
    source_url: "https://mindfulnesscommunityofhamptonroads.com", event_url: "https://mindfulnesscommunityofhamptonroads.com/join-us",
  },

  // ── Dong Hung Temple / Buddhist Education Center — 423 Davis St, Virginia Beach VA 23462
  // Vietnamese Mahayana. Sunday 7:45am English service + 2nd Saturday 10am Meditation Hour.
  {
    org_id: "dong_hung_vb", org_name: "Dong Hung Temple — Buddhist Education Center of America",
    title: "Sunday Morning Meditation Service",
    days: ["Sunday"], time: { h: 7, m: 45 }, duration_min: 60,
    address: "423 Davis Street", city: "Virginia Beach", state: "VA", neighborhood: "Kemps River",
    lat: 36.8184, lng: -76.1108, tradition: "mahayana", location_type: "in-person",
    notes: "Sunday Morning Meditation Service (7:45–8:45am ET) at Dong Hung Temple (Đông Hưng Temple) / Buddhist Education Center of America, 423 Davis Street, Virginia Beach VA 23462. English-language program in the Buddha Hall: chanting, meditation, teaching, and dharma sharing. Founded 1998 by Ven. Thich Thong Kinh. All welcome; free. Contact English sangha: dhtenglishsangha@gmail.com / (757) 689-3408. buddhistedu.org.",
    source_url: "https://www.buddhistedu.org", event_url: "https://www.buddhistedu.org/monthly-schedule/",
  },
  {
    org_id: "dong_hung_vb", org_name: "Dong Hung Temple — Buddhist Education Center of America",
    title: "Meditation Hour",
    days: ["Saturday"], week_of_month: 2, time: { h: 10, m: 0 }, duration_min: 60,
    address: "423 Davis Street", city: "Virginia Beach", state: "VA", neighborhood: "Kemps River",
    lat: 36.8184, lng: -76.1108, tradition: "mahayana", location_type: "in-person",
    notes: "Meditation Hour (10–11am ET) at Dong Hung Temple / Buddhist Education Center of America, 423 Davis Street, Virginia Beach VA 23462. 2nd Saturday of each month. Guided meditation session open to all. Contact English sangha: dhtenglishsangha@gmail.com / (757) 689-3408. buddhistedu.org.",
    source_url: "https://www.buddhistedu.org", event_url: "https://www.buddhistedu.org/monthly-schedule/",
  },

  // ── Reno / Northern Nevada — Phase 3 (heartbeat 89) ──────────────────────

  // ── Dharma Zephyr Insight Meditation Community — Reno group
  // Vipassana. Meets Monday 6:30–8:15pm at St. John's Episcopal Church, 1070 West Plumb Lane, Reno NV 89509.
  {
    org_id: "dharma_zephyr_reno", org_name: "Dharma Zephyr Insight Meditation Community",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 105,
    address: "1070 West Plumb Lane", city: "Reno", state: "NV", neighborhood: "Southwest Reno",
    lat: 39.5074, lng: -119.8273, tradition: "theravada", location_type: "in-person",
    notes: "Monday Evening Meditation (6:30–8:15pm PT) at Dharma Zephyr Insight Meditation Community, hosted at St. John's Episcopal Church, 1070 West Plumb Lane, Reno NV 89509. Vipassana (Insight Meditation) coalition of Northern Nevada sitting groups. Silent sitting, walking meditation, and dharma discussion. Dana-based; all welcome. Contact: Dionne, 775-771-3435. dharmazephyr.org.",
    source_url: "https://dharmazephyr.org", event_url: "https://dharmazephyr.org/sitting-groups/",
  },

  // ── Reno Buddhist Center — 820 Plumas Street, Reno NV 89509
  // Non-sectarian / Jodo Shinshu. Thursday 6–7pm Golden Light Meditation.
  {
    org_id: "reno_buddhist_center", org_name: "Reno Buddhist Center",
    title: "Golden Light Meditation",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "820 Plumas Street", city: "Reno", state: "NV", neighborhood: "Midtown Reno",
    lat: 39.5182, lng: -119.8195, tradition: "other", location_type: "in-person",
    notes: "Golden Light Meditation (Thursday 6–7pm PT) at Reno Buddhist Center, 820 Plumas Street, Reno NV 89509. Traditional techniques of sitting and walking meditation with clear intention. Open to all; free. Non-sectarian center with Jodo Shinshu roots, in operation 29+ years. renobuddhistcenter.org.",
    source_url: "https://www.renobuddhistcenter.org", event_url: "https://www.renobuddhistcenter.org/golden-light-meditation.html",
  },

  // ── Facing the Mountain Zen Group — Reno NV (address on website)
  // Soto Zen / SFZC Branching Streams. Tuesday evenings: zazen + dharma talk.
  {
    org_id: "facing_mountain_zen", org_name: "Facing the Mountain Zen Group",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "Reno", city: "Reno", state: "NV", neighborhood: "Reno",
    lat: 39.5296, lng: -119.8138, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Evening Zazen (Tuesday evenings PT) at Facing the Mountain Zen Group, Reno NV. Soto Zen sangha affiliated with San Francisco Zen Center's Branching Streams network. Led by Rev. Sekibu Alice Tulloch. Program: zazen (sitting meditation) and a dharma talk/lecture. See facingthemountain.org for current meeting address and exact time.",
    source_url: "https://www.facingthemountain.org", event_url: "https://www.facingthemountain.org/sitting",
  },

  // ── Dharmakaya Buddhist Center — 140 Washington St LL30, Reno NV 89503
  // FPMT Tibetan (Gelug). 1st/2nd/4th Sundays 9am.
  {
    org_id: "dharmakaya_reno", org_name: "Dharmakaya Buddhist Center",
    title: "Sunday Morning Meditation & Study",
    days: ["Sunday"], week_of_month: 1, time: { h: 9, m: 0 }, duration_min: 90,
    address: "140 Washington Street, Suite LL30", city: "Reno", state: "NV", neighborhood: "Downtown Reno",
    lat: 39.5247, lng: -119.8142, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation & Study (9am PT) at Dharmakaya Buddhist Center, 140 Washington Street Suite LL30, Reno NV 89503. FPMT (Foundation for the Preservation of the Mahayana Tradition) Tibetan Buddhist study group. Guided meditation, Buddhist philosophy, and Tonglen practice. 1st Sunday of the month. Monthly membership or drop-in. dharmakayacenter.com.",
    source_url: "https://www.dharmakayacenter.com", event_url: "https://www.meetup.com/dharmakaya-buddhist-center-of-reno/",
  },
  {
    org_id: "dharmakaya_reno", org_name: "Dharmakaya Buddhist Center",
    title: "Sunday Morning Meditation & Study",
    days: ["Sunday"], week_of_month: 2, time: { h: 9, m: 0 }, duration_min: 90,
    address: "140 Washington Street, Suite LL30", city: "Reno", state: "NV", neighborhood: "Downtown Reno",
    lat: 39.5247, lng: -119.8142, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation & Study (9am PT) at Dharmakaya Buddhist Center, 140 Washington Street Suite LL30, Reno NV 89503. FPMT (Foundation for the Preservation of the Mahayana Tradition) Tibetan Buddhist study group. Guided meditation, Buddhist philosophy, and Tonglen practice. 2nd Sunday of the month. Monthly membership or drop-in. dharmakayacenter.com.",
    source_url: "https://www.dharmakayacenter.com", event_url: "https://www.meetup.com/dharmakaya-buddhist-center-of-reno/",
  },
  {
    org_id: "dharmakaya_reno", org_name: "Dharmakaya Buddhist Center",
    title: "Sunday Morning Meditation & Study",
    days: ["Sunday"], week_of_month: 4, time: { h: 9, m: 0 }, duration_min: 90,
    address: "140 Washington Street, Suite LL30", city: "Reno", state: "NV", neighborhood: "Downtown Reno",
    lat: 39.5247, lng: -119.8142, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation & Study (9am PT) at Dharmakaya Buddhist Center, 140 Washington Street Suite LL30, Reno NV 89503. FPMT (Foundation for the Preservation of the Mahayana Tradition) Tibetan Buddhist study group. Guided meditation, Buddhist philosophy, and Tonglen practice. 4th Sunday of the month. Monthly membership or drop-in. dharmakayacenter.com.",
    source_url: "https://www.dharmakayacenter.com", event_url: "https://www.meetup.com/dharmakaya-buddhist-center-of-reno/",
  },

  // ── Greenville, South Carolina — Phase 3 (heartbeat 90) ─────────────────

  // ── Carolina Buddhist Vihara — 113 Woodridge Circle, Greenville SC 29607
  // Theravada (Sri Lankan, Bhikkhuni-led). Saturday 9:00–11:30am (meditation + sutta study).
  // carolinabuddhist.org · email RSVP requested but open to public
  {
    org_id: "carolina_buddhist_vihara", org_name: "Carolina Buddhist Vihara",
    title: "Saturday Morning Meditation & Sutta Study",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 150,
    address: "113 Woodridge Circle", city: "Greenville", state: "SC", neighborhood: "Southeast Greenville",
    lat: 34.8342, lng: -82.3571, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Morning Meditation & Sutta Study (9:00am–11:30am ET) at Carolina Buddhist Vihara, 113 Woodridge Circle, Greenville SC 29607. Theravada Buddhist center led by Bhikkhunis in the Sri Lankan lineage. Program: guided meditation 9–10am, short break, Sutta Study 10:15–11:30am. Offered in-person and via Zoom. Email registration requested: greenvillebv@gmail.com. Free (dana-based). (864) 329-9961. carolinabuddhist.org.",
    source_url: "https://carolinabuddhist.org", event_url: "https://carolinabuddhist.org/programs-and-classes/",
  },

  // ── KMC South Carolina — Greenville Branch
  // Kadampa (NKT). Greenville UU Fellowship, 1135 State Park Rd, Greenville SC 29609.
  // Monday 6:30–7:45pm. On summer break Jul–Aug 2026; resumes fall 2026.
  // meditationinsouthcarolina.org/greenville/
  {
    org_id: "kmc_sc_greenville", org_name: "KMC South Carolina — Greenville Branch",
    title: "Monday Evening Meditation Class",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "1135 State Park Road", city: "Greenville", state: "SC", neighborhood: "North Greenville",
    lat: 34.8738, lng: -82.4094, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Evening Meditation Class (6:30–7:45pm ET) at KMC South Carolina Greenville Branch, hosted at Greenville UU Fellowship, 1135 State Park Road, Greenville SC 29609. Kadampa Buddhist (New Kadampa Tradition). Each self-contained class: guided breathing meditation, dharma teaching, and second meditation. Suitable for complete beginners; no prior experience needed. Drop-in $15; series $75; free for members. Taught by Gen Kelsang Tabkay. Summer break Jul–Aug 2026; resumes fall 2026. meditationinsouthcarolina.org/greenville/.",
    source_url: "https://meditationinsouthcarolina.org/greenville/", event_url: "https://www.meetup.com/Greenville-Meditation-and-Buddhism-Group/",
  },

  // ── Columbia, South Carolina — Phase 3 (heartbeat 91) ────────────────────

  // ── KMC South Carolina (main Columbia center) — 2000 Park St Ste 103, Columbia SC 29201
  // Kadampa (NKT). Sunday 10:30–11:45am, Wednesday 6:30–7:45pm. Founded 2002.
  // meditationinsouthcarolina.org
  {
    org_id: "kmc_sc_columbia", org_name: "Kadampa Meditation Center South Carolina",
    title: "Sunday Morning Meditation Class",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 75,
    address: "2000 Park Street, Suite 103", city: "Columbia", state: "SC", neighborhood: "Five Points",
    lat: 34.0019, lng: -81.0347, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation Class (10:30–11:45am ET) at Kadampa Meditation Center South Carolina, 2000 Park Street Suite 103, Columbia SC 29201 (enter and park from Calhoun Street). Tibetan Buddhist (New Kadampa Tradition / NKT-IKBU). Founded 2002. Each self-contained class: guided breathing meditation, dharma teaching, and second meditation — suitable for complete beginners. Drop-in $15; series $75; free for members. Resident Teacher: Kelsang Jangchen. meditationinsouthcarolina.org. (803) 200-2115.",
    source_url: "https://meditationinsouthcarolina.org", event_url: "https://meditationinsouthcarolina.org/weekly/",
  },
  {
    org_id: "kmc_sc_columbia", org_name: "Kadampa Meditation Center South Carolina",
    title: "Wednesday Evening Meditation Class",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "2000 Park Street, Suite 103", city: "Columbia", state: "SC", neighborhood: "Five Points",
    lat: 34.0019, lng: -81.0347, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Evening Meditation Class (6:30–7:45pm ET) at Kadampa Meditation Center South Carolina, 2000 Park Street Suite 103, Columbia SC 29201 (enter and park from Calhoun Street). Tibetan Buddhist (New Kadampa Tradition / NKT-IKBU). Each self-contained class: guided breathing meditation, dharma teaching, and second meditation — suitable for complete beginners. Drop-in $15; series $75; free for members. meditationinsouthcarolina.org. (803) 200-2115.",
    source_url: "https://meditationinsouthcarolina.org", event_url: "https://meditationinsouthcarolina.org/weekly/",
  },

  // ── Columbia Zen Buddhist Priory — 426 Arrowwood Rd, Columbia SC 29210
  // Soto Zen (OBC/Shasta Abbey lineage). Sunday 9:30–11:30am, Wednesday 6:30–8:15pm.
  // Newcomers must call ahead and attend Friday 6pm orientation before regular sits.
  // columbiazen.org
  {
    org_id: "columbia_zen_priory", org_name: "Columbia Zen Buddhist Priory",
    title: "Sunday Morning Meditation & Dharma Talk",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 120,
    address: "426 Arrowwood Road", city: "Columbia", state: "SC", neighborhood: "West Columbia",
    lat: 34.0264, lng: -81.0997, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Meditation & Dharma Talk (9:30–11:30am ET) at Columbia Zen Buddhist Priory, 426 Arrowwood Road, Columbia SC 29210. Soto Zen (Order of Buddhist Contemplatives / Shasta Abbey lineage). Program: two periods of sitting meditation separated by walking meditation, morning service, and Dharma talk. Prior: Rev. Rokuzan Kroenke. First-time visitors must call ahead (803) 772-7552 and attend the Friday 6pm newcomer orientation before joining regular sits. columbiazen.org.",
    source_url: "https://columbiazen.org", event_url: "https://columbiazen.org/coming-to-the-priory/schedule/",
  },
  {
    org_id: "columbia_zen_priory", org_name: "Columbia Zen Buddhist Priory",
    title: "Wednesday Evening Meditation & Dharma Talk",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 105,
    address: "426 Arrowwood Road", city: "Columbia", state: "SC", neighborhood: "West Columbia",
    lat: 34.0264, lng: -81.0997, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Meditation & Dharma Talk (6:30–8:15pm ET) at Columbia Zen Buddhist Priory, 426 Arrowwood Road, Columbia SC 29210. Soto Zen (Order of Buddhist Contemplatives / Shasta Abbey lineage). Program: meditation, services, and Dharma talk. Prior: Rev. Rokuzan Kroenke. First-time visitors must call ahead (803) 772-7552 and attend the Friday 6pm newcomer orientation first. columbiazen.org.",
    source_url: "https://columbiazen.org", event_url: "https://columbiazen.org/coming-to-the-priory/schedule/",
  },

  // ── SC Dharma Group — 3003 Columbia Ave, Columbia SC 29201
  // Tibetan Buddhist (Gelug, H.H. Dalai Lama endorsed). Sunday 9:15am in-person sit.
  // scdharma.org
  {
    org_id: "sc_dharma_group", org_name: "SC Dharma Group",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 9, m: 15 }, duration_min: 45,
    address: "3003 Columbia Avenue", city: "Columbia", state: "SC", neighborhood: "Earlewood",
    lat: 34.0145, lng: -81.0478, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation (9:15am ET) at SC Dharma Group, 3003 Columbia Avenue, Columbia SC 29201 (Earlewood neighborhood; meditation room behind main house). Tibetan Buddhist (Gelug tradition, endorsed by H.H. the Dalai Lama). Spiritual director: Geshe Dakpa Topgyal (based in Charleston). In-person sitting meditation at 9:15am, followed by dharma teachings via Zoom/TV at 10:00am. Drop-in, free, open to all. scdharma.org. (803) 467-7759.",
    source_url: "https://www.scdharma.org", event_url: "https://www.scdharma.org/schedule",
  },

  // ── Savannah, Georgia — Phase 3 (heartbeat 93) ─────────────────────────

  // ── Ancient Oaks Zen Community — 4501 Montgomery Street D, Savannah GA 31405
  // Soto Zen (IZGO / Maezumi lineage). Thu 7pm in-person + Sun 9am in-person.
  // ancientoakszen.org
  {
    org_id: "ancient_oaks_zen", org_name: "Ancient Oaks Zen Community",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "4501 Montgomery Street D", city: "Savannah", state: "GA", neighborhood: "Midtown Savannah",
    lat: 32.0850, lng: -81.1061, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Zazen (7:00–8:00pm ET) at Ancient Oaks Zen Community, 4501 Montgomery Street D, Savannah GA 31405. Soto Zen (International Zen Garland Order, Taizan Maezumi Roshi lineage). Zazen with Roshi Monika Genmitsu Kahn. In-person, drop-in. Founded 2012 by Roshi Paul Genki Kahn and Roshi Genmitsu Kahn. ancientoakszen.org.",
    source_url: "https://ancientoakszen.org", event_url: "https://ancientoakszen.org/schedule",
  },
  {
    org_id: "ancient_oaks_zen", org_name: "Ancient Oaks Zen Community",
    title: "Sunday Morning Zen Program",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 150,
    address: "4501 Montgomery Street D", city: "Savannah", state: "GA", neighborhood: "Midtown Savannah",
    lat: 32.0850, lng: -81.1061, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zen Program (9:00–11:30am ET) at Ancient Oaks Zen Community, 4501 Montgomery Street D, Savannah GA 31405. Soto Zen (International Zen Garland Order, Maezumi Roshi lineage). Full morning program: Zen liturgy, zazen, dokusan (individual student/teacher meeting), and Dharma Talk. In-person. ancientoakszen.org.",
    source_url: "https://ancientoakszen.org", event_url: "https://ancientoakszen.org/schedule",
  },

  // ── Flying Cloud Zen — 2132 E Victory Drive, Savannah GA 31404
  // Soto Zen (Silent Thunder Order / SFZC lineage). Thu 8am + Sat 8:30am in-person.
  // flyingcloudzen.org
  {
    org_id: "flying_cloud_zen", org_name: "Flying Cloud Zen",
    title: "Thursday Morning Zazen",
    days: ["Thursday"], time: { h: 8, m: 0 }, duration_min: 30,
    address: "2132 E Victory Drive", city: "Savannah", state: "GA", neighborhood: "Midtown Savannah",
    lat: 32.0567, lng: -81.0627, tradition: "zen", location_type: "in-person",
    notes: "Thursday Morning Zazen (8:00–8:30am ET) at Flying Cloud Zen, 2132 E Victory Drive, Savannah GA 31404. Soto Zen (Silent Thunder Order, SFZC / Shunryu Suzuki Roshi lineage). Teacher: Un Shin Cindy Beach, Sensei. Followed by optional Sutra chant at 8:25am. In-person, drop-in, free. Formerly 'Savannah Zen Center' and 'Floating Cloud Zen.' flyingcloudzen.org.",
    source_url: "https://flyingcloudzen.org", event_url: "https://flyingcloudzen.org/programming",
  },
  {
    org_id: "flying_cloud_zen", org_name: "Flying Cloud Zen",
    title: "Saturday Morning Meditation Community",
    days: ["Saturday"], time: { h: 8, m: 30 }, duration_min: 60,
    address: "2132 E Victory Drive", city: "Savannah", state: "GA", neighborhood: "Midtown Savannah",
    lat: 32.0567, lng: -81.0627, tradition: "zen", location_type: "in-person",
    notes: "Saturday Morning Meditation Community (8:30–9:30am ET) at Flying Cloud Zen, 2132 E Victory Drive, Savannah GA 31404. Soto Zen (Silent Thunder Order). 8:30–8:55am shared silent meditation; 8:55–9:00am Metta Sutra and Heart Sutra; 9:00–9:30am informal practice check-in and Q&A (welcoming to newcomers and beginners). In-person, drop-in, free. flyingcloudzen.org.",
    source_url: "https://flyingcloudzen.org", event_url: "https://flyingcloudzen.org/programming",
  },

  // ── Chua Cat Tuong / Vietnamese Buddhist Association of Savannah — 2619 US Hwy 80 W, Garden City GA 31408
  // Vietnamese Mahayana / Pure Land. Thu 7pm English-language sits.
  // savannahbuddhist.org
  {
    org_id: "chua_cat_tuong_savannah", org_name: "Vietnamese Buddhist Association of Savannah — Chùa Cát Tường",
    title: "Thursday Evening Meditation (English)",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "2619 US Highway 80 W", city: "Garden City", state: "GA", neighborhood: "Garden City",
    lat: 32.0889, lng: -81.1975, tradition: "other", location_type: "in-person",
    notes: "Thursday Evening Meditation and Dhamma Talk in English (7:00–8:00pm ET) at Vietnamese Buddhist Association of Savannah / Chùa Cát Tường, 2619 US Highway 80 W, Garden City GA 31408 (~8 miles west of downtown Savannah). Vietnamese Mahayana / Pure Land tradition. In-person; no appointment needed, drop-in, open to all backgrounds. Free. Phone: 912-657-1876. savannahbuddhist.org.",
    source_url: "https://savannahbuddhist.org", event_url: "https://savannahbuddhist.org/services",
  },

  // ── Northwest Arkansas (Fayetteville) — Phase 3 (heartbeat 95) ──────────

  // ── Morning Star Zen Center — 1599 W Halsell Road, Fayetteville AR 72701
  // Kwan Um School of Zen (Korean Zen, Seung Sahn lineage). Founded 1986.
  // morningstarzencenter.org — free, drop-in
  {
    org_id: "morning_star_zen_fayetteville", org_name: "Morning Star Zen Center",
    title: "Tuesday/Thursday Evening Zazen",
    days: ["Tuesday", "Thursday"], time: { h: 18, m: 0 }, duration_min: 75,
    address: "1599 W Halsell Road", city: "Fayetteville", state: "AR", neighborhood: "West Fayetteville",
    lat: 36.0604, lng: -94.1928, tradition: "zen", location_type: "in-person",
    notes: "Tuesday and Thursday Evening Zazen (6:00–7:15pm CT) at Morning Star Zen Center, 1599 W Halsell Road, Fayetteville AR 72701. Kwan Um School of Zen (Korean Zen, Seung Sahn lineage). Teacher: John Kling, Dharma Teacher. Sitting meditation + walking; Tuesday includes optional study group at 7:15pm. Drop-in welcome; free. Phone: 479-530-1098. morningstarzencenter.org.",
    source_url: "https://www.morningstarzencenter.org", event_url: "https://www.morningstarzencenter.org/schedule",
  },
  {
    org_id: "morning_star_zen_fayetteville", org_name: "Morning Star Zen Center",
    title: "Morning Zazen",
    days: ["Wednesday", "Friday"], time: { h: 7, m: 30 }, duration_min: 60,
    address: "1599 W Halsell Road", city: "Fayetteville", state: "AR", neighborhood: "West Fayetteville",
    lat: 36.0604, lng: -94.1928, tradition: "zen", location_type: "in-person",
    notes: "Wednesday and Friday Morning Zazen (7:30–8:30am CT) at Morning Star Zen Center, 1599 W Halsell Road, Fayetteville AR 72701. Kwan Um School of Zen (Korean Zen). Drop-in welcome; free. morningstarzencenter.org.",
    source_url: "https://www.morningstarzencenter.org", event_url: "https://www.morningstarzencenter.org/schedule",
  },
  {
    org_id: "morning_star_zen_fayetteville", org_name: "Morning Star Zen Center",
    title: "Monthly Sunday Morning Retreat",
    days: ["Sunday"], week_of_month: 1, time: { h: 7, m: 0 }, duration_min: 300,
    address: "1599 W Halsell Road", city: "Fayetteville", state: "AR", neighborhood: "West Fayetteville",
    lat: 36.0604, lng: -94.1928, tradition: "zen", location_type: "in-person",
    notes: "Monthly Sunday Morning Retreat (1st Sunday, 7am–noon CT) at Morning Star Zen Center, 1599 W Halsell Road, Fayetteville AR 72701. Kwan Um School of Zen. Intensive morning of zazen, kinhin, and dharma. Drop-in welcome; free. morningstarzencenter.org.",
    source_url: "https://www.morningstarzencenter.org", event_url: "https://www.morningstarzencenter.org/schedule",
  },

  // ── Tibetan Cultural Institute of Arkansas (TCIA) — 622 Sycamore St, Fayetteville AR 72701
  // Tibetan Buddhist / multi-tradition. Founded 2006, U of Arkansas-affiliated.
  // artibet.org — open to all; free
  {
    org_id: "tcia_fayetteville", org_name: "Tibetan Cultural Institute of Arkansas",
    title: "Sunday Group Meditation",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "622 Sycamore Street", city: "Fayetteville", state: "AR", neighborhood: "University District",
    lat: 36.0720, lng: -94.1620, tradition: "tibetan", location_type: "online",
    notes: "Sunday Group Meditation (11am–12:30pm CT) via Zoom at the Tibetan Cultural Institute of Arkansas (TCIA), Fayetteville AR 72701. Multi-tradition Buddhist meditation (Tibetan, Vipassana, and other lineages). Open to all backgrounds; guided by Geshe Thupten Dorjee and affiliated teachers. Free. Phone: (479) 283-4601. artibet.org.",
    source_url: "https://artibet.org", event_url: "https://artibet.org/programs-outreach/meditation-classes/",
  },

  // ── Little Rock, Arkansas — Phase 3 (heartbeat 94) ──────────────────────

  // ── Ecumenical Buddhist Society of Little Rock (EBS) — 1516 West 3rd St, Little Rock AR 72201
  // Multi-tradition (Theravada, Soto Zen, Kwan Um Zen, Plum Village, Tibetan Nyingma/Sakya, secular).
  // ebslr.org — free and open to all
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Lunchtime Silent Sit",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], time: { h: 11, m: 30 }, duration_min: 30,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "other", location_type: "in-person",
    notes: "Lunchtime Silent Sit (11:30am–12:00pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Multi-tradition center. Short silent sitting meditation, Monday–Friday. Drop-in, free, open to all backgrounds. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Weekend Morning Silent Sit",
    days: ["Saturday", "Sunday"], time: { h: 9, m: 0 }, duration_min: 30,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "other", location_type: "in-person",
    notes: "Weekend Morning Silent Sit (9:00–9:30am CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Short silent sitting meditation Saturday and Sunday mornings. Drop-in, free, open to all backgrounds. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Wednesday Mindfulness Drop-In",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "other", location_type: "in-person",
    notes: "Wednesday Mindfulness Drop-In (7:00–8:00pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Secular mindfulness / Buddhist meditation, drop-in, in-person, free, open to all. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Thursday Evening Mindfulness (Thich Nhat Hanh Tradition)",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "zen", location_type: "hybrid",
    notes: "Thursday Evening Mindfulness in the Tradition of Thich Nhat Hanh (7:00–8:00pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Plum Village / Thich Nhat Hanh lineage. In-person and Zoom, drop-in, free. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Friday Evening Soto Zen Meditation",
    days: ["Friday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "zen", location_type: "in-person",
    notes: "Friday Evening Soto Zen Meditation (6:30–7:30pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Soto Zen tradition. In-person, drop-in, free. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Sunday Theravada Practice",
    days: ["Sunday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "theravada", location_type: "hybrid",
    notes: "Sunday Evening Theravada Practice (7:00–8:00pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Theravada tradition. In-person and Zoom, drop-in, free. ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },
  {
    org_id: "ebs_little_rock", org_name: "Ecumenical Buddhist Society of Little Rock",
    title: "Monthly Half-Day Retreat",
    days: ["Saturday"], week_of_month: 1, time: { h: 13, m: 0 }, duration_min: 240,
    address: "1516 West 3rd Street", city: "Little Rock", state: "AR", neighborhood: "Downtown Little Rock",
    lat: 34.7448, lng: -92.2985, tradition: "other", location_type: "in-person",
    notes: "Monthly Half-Day Retreat (1st Saturday, 1:00–5:00pm CT) at the Ecumenical Buddhist Society of Little Rock, 1516 West 3rd Street, Little Rock AR 72201. Multi-tradition community retreat. In-person, free (dana). ebslr.org.",
    source_url: "https://www.ebslr.org", event_url: "https://www.ebslr.org/schedule",
  },

  // ── Baton Rouge, Louisiana — Phase 3 (heartbeat 92) ────────────────────

  // ── Blue Lotus / Louisiana Buddhist Vihara — 8470 Goodwood Blvd, Baton Rouge LA 70806
  // Theravada (Sri Lankan lineage). Wed 5:30pm + Sat 5pm in-person at Unitarian Church of BR.
  // louisianablbv.org
  {
    org_id: "blue_lotus_br", org_name: "Louisiana Buddhist Vihara — Blue Lotus Meditation Center",
    title: "Wednesday Evening Guided Meditation",
    days: ["Wednesday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "8470 Goodwood Boulevard", city: "Baton Rouge", state: "LA", neighborhood: "Mid City",
    lat: 30.4516, lng: -91.0798, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Guided Meditation (5:30–6:30pm CT) at Louisiana Buddhist Vihara / Blue Lotus Meditation Center, held at the Unitarian Church of Baton Rouge, 8470 Goodwood Boulevard, Baton Rouge LA 70806. Theravada (Sri Lankan lineage; Bhante Dhammadassi). Guided loving-kindness (metta) and mindfulness meditation. Open to all backgrounds; free (dana). louisianablbv.org.",
    source_url: "https://www.louisianablbv.org", event_url: "https://www.louisianablbv.org/meditation",
  },
  {
    org_id: "blue_lotus_br", org_name: "Louisiana Buddhist Vihara — Blue Lotus Meditation Center",
    title: "Saturday Afternoon Guided Meditation",
    days: ["Saturday"], time: { h: 17, m: 0 }, duration_min: 60,
    address: "8470 Goodwood Boulevard", city: "Baton Rouge", state: "LA", neighborhood: "Mid City",
    lat: 30.4516, lng: -91.0798, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Afternoon Guided Meditation (5:00–6:00pm CT) at Louisiana Buddhist Vihara / Blue Lotus Meditation Center, held at the Unitarian Church of Baton Rouge, 8470 Goodwood Boulevard, Baton Rouge LA 70806. Theravada (Sri Lankan lineage; Bhante Dhammadassi). Guided loving-kindness (metta) and mindfulness meditation. Open to all backgrounds; free (dana). louisianablbv.org.",
    source_url: "https://www.louisianablbv.org", event_url: "https://www.louisianablbv.org/meditation",
  },

  // ── Tam Bao Meditation Center — 975 Monterrey Blvd, Baton Rouge LA 70815
  // Vietnamese Mahayana / Order of Interbeing (Thich Nhat Hanh lineage).
  // Friday 7:30pm English-language sits. batonrougebuddha.org
  {
    org_id: "tam_bao_br", org_name: "Tam Bao Meditation Center",
    title: "Friday Evening Meditation (English)",
    days: ["Friday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "975 Monterrey Boulevard", city: "Baton Rouge", state: "LA", neighborhood: "Broadmoor",
    lat: 30.4618, lng: -91.0551, tradition: "zen", location_type: "in-person",
    notes: "Friday Evening Meditation in English (7:30pm CT) at Tam Bao Meditation Center, 975 Monterrey Boulevard, Baton Rouge LA 70815. Vietnamese Buddhist temple founded 1985. Abbot: Thich Dao Quang. Affiliated with the Order of Interbeing (Thich Nhat Hanh lineage). English-language sitting meditation and mindfulness practice open to all. Hall capacity 150. Contact: tambaobr@yahoo.com / (225) 248-8263. batonrougebuddha.org.",
    source_url: "https://www.batonrougebuddha.org", event_url: "https://www.batonrougebuddha.org/schedules",
  },

  // ── Corpus Christi, Texas — Phase 3 (heartbeat 96) ──────────────────────

  // ── Chùa Hương Đàm Buddhist Center — 1305 Farm To Market 43, Corpus Christi TX 78415
  // Vietnamese Mahayana (Pure Land / Zen mix). Described locally as "the only Buddhist
  // temple in the Coastal Bend." English-language sits Fri evenings + Sun 10am.
  // Phone: (361) 851-2680.
  {
    org_id: "chua_huong_dam_corpus_christi", org_name: "Chùa Hương Đàm Buddhist Center",
    title: "Friday Evening Meditation (English)",
    days: ["Friday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "1305 Farm To Market 43", city: "Corpus Christi", state: "TX", neighborhood: "Northwest Corpus Christi",
    lat: 27.7923, lng: -97.4457, tradition: "other", location_type: "in-person",
    notes: "Friday Evening Meditation in English (~7:00–8:15pm CT) at Chùa Hương Đàm Buddhist Center, 1305 Farm To Market 43, Corpus Christi TX 78415. Vietnamese Mahayana temple (Pure Land / Zen mix). English-language session includes chant, silent sitting meditation, and walking meditation. Explicitly open to newcomers and all backgrounds. Free. Phone: (361) 851-2680.",
    source_url: "https://www.facebook.com/profile.php?id=100063487073714", event_url: "https://www.facebook.com/profile.php?id=100063487073714",
  },
  {
    org_id: "chua_huong_dam_corpus_christi", org_name: "Chùa Hương Đàm Buddhist Center",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "1305 Farm To Market 43", city: "Corpus Christi", state: "TX", neighborhood: "Northwest Corpus Christi",
    lat: 27.7923, lng: -97.4457, tradition: "other", location_type: "in-person",
    notes: "Sunday Morning Service (10:00–11:30am CT) at Chùa Hương Đàm Buddhist Center, 1305 Farm To Market 43, Corpus Christi TX 78415. Vietnamese Mahayana (Pure Land / Zen mix). Weekly service open to the public. Free. Phone: (361) 851-2680.",
    source_url: "https://www.facebook.com/profile.php?id=100063487073714", event_url: "https://www.facebook.com/profile.php?id=100063487073714",
  },

  // ── Grand Rapids, Michigan — Phase 3 (heartbeat 98) ────────────────────────
  // Grand Rapids Buddhist Temple & Grand Rapids Zen (Sokukoji affiliate)
  // 451 S Division Ave, Grand Rapids MI 49503 (Heartside neighborhood)

  // ── Grand Rapids Buddhist Temple — Soto Zen primary, multi-tradition
  // zengr.org · Sunday 9:30am in-person + YouTube/Zoom livestream
  {
    org_id: "grand_rapids_buddhist_temple", org_name: "Grand Rapids Buddhist Temple",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 9, m: 30 }, duration_min: 90,
    address: "451 S Division Ave", city: "Grand Rapids", state: "MI", neighborhood: "Heartside",
    lat: 42.9548, lng: -85.6679, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Service (9:30–11am ET) at Grand Rapids Buddhist Temple, 451 S Division Ave, Grand Rapids MI 49503. Soto Zen Mahayana (also Tibetan Gelug and Heartside Mindfulness). Chants and silent meditation 9:30am, full service 10am, social hour 11am. In-person and livestreamed on YouTube/Zoom. Free, open to all. zengr.org.",
    source_url: "https://www.zengr.org", event_url: "https://www.zengr.org/sunday-services",
  },

  // ── Grand Rapids Zen — Sokukoji/Order of Immediate Light affiliate
  // meetup.com/grandrapidszen · Tuesdays 6–8pm
  {
    org_id: "grand_rapids_zen", org_name: "Grand Rapids Zen (Sokukoji Affiliate)",
    title: "Tuesday Evening Zen Sit",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "451 S Division Ave", city: "Grand Rapids", state: "MI", neighborhood: "Heartside",
    lat: 42.9548, lng: -85.6679, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Evening Zen Sit (6–8pm ET) at Grand Rapids Buddhist Temple, 451 S Division Ave (rear entrance off Logan St), Grand Rapids MI 49503. Soto Zen — affiliated with SokukoJi Monastery, Battle Creek, and the Order of Immediate Light. Sitting meditation + dharma book study. Abbot Sokuzan gives occasional talks on the 1st Tuesday. Free, open to all. meetup.com/grandrapidszen.",
    source_url: "https://www.meetup.com/grandrapidszen/", event_url: "https://www.meetup.com/grandrapidszen/",
  },

  // ── Kalamazoo / Battle Creek, Michigan — Phase 3 (heartbeat 99) ─────────────
  // SokukoJi Buddhist Temple Monastery (Battle Creek) + Jewel Heart West Michigan (Kalamazoo)

  // ── SokukoJi — Soto Zen monastery, Battle Creek MI
  // sokukoji.org · Daily sits open to all, drop-in welcome

  // Sunday Morning Service — most public-facing session, hybrid in-person + Zoom
  {
    org_id: "sokukoji", org_name: "SokukoJi Buddhist Temple Monastery",
    title: "Sunday Morning Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "33 Anderson Ct", city: "Battle Creek", state: "MI",
    lat: 42.3170, lng: -85.1813, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Service (10:00–11:00am ET) at SokukoJi Buddhist Temple Monastery, 33 Anderson Ct, Battle Creek MI 49017. Soto Zen / Order of Immediate Light (Soto + Kagyu blend), led by Abbot Kyoun Sokuzan. Zazen, chanting, dharma. In-person (drop-in welcome; chairs available; dark clothing encouraged) and on Zoom. Free; donations welcome. sokukoji.org.",
    source_url: "https://www.sokukoji.org/meditate-with-us", event_url: "https://www.sokukoji.org/meditate-with-us",
  },

  // Wednesday Evening Service — accessible weeknight session
  {
    org_id: "sokukoji", org_name: "SokukoJi Buddhist Temple Monastery",
    title: "Wednesday Evening Service",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "33 Anderson Ct", city: "Battle Creek", state: "MI",
    lat: 42.3170, lng: -85.1813, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Service (7:00–8:00pm ET) at SokukoJi Buddhist Temple Monastery, 33 Anderson Ct, Battle Creek MI 49017. Zazen and chanting (Zazen 7:20pm), in-person and online (Zoom). Drop-in welcome. Free; donations welcome. sokukoji.org.",
    source_url: "https://www.sokukoji.org/meditate-with-us", event_url: "https://www.sokukoji.org/meditate-with-us",
  },

  // Afternoon Meditation — Mon/Tue/Wed/Fri (core daily monastery practice)
  {
    org_id: "sokukoji", org_name: "SokukoJi Buddhist Temple Monastery",
    title: "Afternoon Meditation",
    days: ["Monday", "Tuesday", "Wednesday", "Friday"], time: { h: 14, m: 30 }, duration_min: 120,
    address: "33 Anderson Ct", city: "Battle Creek", state: "MI",
    lat: 42.3170, lng: -85.1813, tradition: "zen", location_type: "in-person",
    notes: "Afternoon Meditation (2:30–4:30pm ET), Mon/Tue/Wed/Fri at SokukoJi Buddhist Temple Monastery, 33 Anderson Ct, Battle Creek MI 49017. Zazen, Maitri Bhavana (loving-kindness), and chanting. Open to all; drop-in welcome; chairs available; dark clothing encouraged. Free; donations welcome. sokukoji.org.",
    source_url: "https://www.sokukoji.org/meditate-with-us", event_url: "https://www.sokukoji.org/meditate-with-us",
  },

  // Morning Service — Tue/Wed/Fri (for morning practitioners)
  {
    org_id: "sokukoji", org_name: "SokukoJi Buddhist Temple Monastery",
    title: "Morning Service",
    days: ["Tuesday", "Wednesday", "Friday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "33 Anderson Ct", city: "Battle Creek", state: "MI",
    lat: 42.3170, lng: -85.1813, tradition: "zen", location_type: "in-person",
    notes: "Morning Service (8:00–9:00am ET), Tue/Wed/Fri at SokukoJi Buddhist Temple Monastery, 33 Anderson Ct, Battle Creek MI 49017. Zazen and chanting to start the day. Open to all; drop-in welcome. Free; donations welcome. sokukoji.org.",
    source_url: "https://www.sokukoji.org/meditate-with-us", event_url: "https://www.sokukoji.org/meditate-with-us",
  },

  // ── Jewel Heart West Michigan — Tibetan Vajrayana, Kalamazoo MI
  // jewelheart.org · Tuesday 7–8:30pm at People's Church of Kalamazoo
  {
    org_id: "jewel_heart_west_michigan", org_name: "Jewel Heart West Michigan",
    title: "Tuesday Evening Dharma & Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1758 N 10th St", city: "Kalamazoo", state: "MI",
    lat: 42.3091, lng: -85.5697, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Dharma & Meditation (7:00–8:30pm ET) at People's Church of Kalamazoo, 1758 N 10th St N, Kalamazoo MI 49009. Jewel Heart West Michigan — Tibetan Vajrayana, affiliated with Jewel Heart International (founded by Kyabje Gelek Rimpoche; also Demo Rinpoche). Course-based dharma study with sitting meditation. All are welcome; donations appreciated; no registration required. jewelheart.org/chapters/west-michigan.",
    source_url: "https://www.jewelheart.org/chapters/west-michigan/", event_url: "https://www.jewelheart.org/chapters/west-michigan/west-michigan-programs/",
  },

  // ── Jackson, Mississippi — Phase 3 (heartbeat 97) ─────────────────────────
  // Both groups meet at Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, Jackson MS 39211
  // (North Jackson, near I-55 and Northside Drive). Contact: Bebe Wolfe (601) 201-4228.

  // ── Jackson Zen Group — Shorinji Zen Association (Soto-influenced)
  // zeninmississippi.org · One-time orientation required before first sit.
  {
    org_id: "jackson_zen_group", org_name: "Jackson Zen Group",
    title: "Wednesday Morning Zazen",
    days: ["Wednesday"], time: { h: 7, m: 0 }, duration_min: 30,
    address: "4308 Old Canton Rd", city: "Jackson", state: "MS", neighborhood: "North Jackson",
    lat: 32.3780, lng: -90.1270, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Morning Zazen (7:00–7:30am CT) at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, Jackson MS 39211. Shorinji Zen Association (Soto-influenced). One-time orientation required before first sit — contact jacksonzengroup@gmail.com. Open to all after orientation. Free. zeninmississippi.org.",
    source_url: "https://zeninmississippi.org", event_url: "https://zeninmississippi.org/schedule/schedule.php",
  },
  {
    org_id: "jackson_zen_group", org_name: "Jackson Zen Group",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 75,
    address: "4308 Old Canton Rd", city: "Jackson", state: "MS", neighborhood: "North Jackson",
    lat: 32.3780, lng: -90.1270, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (8:30–9:45am CT) at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, Jackson MS 39211. Shorinji Zen Association (Soto-influenced). Two 30-min sitting periods with kinhin (walking meditation) and closing ceremony. One-time orientation required before first sit — contact jacksonzengroup@gmail.com. Open to all after orientation. Free. zeninmississippi.org.",
    source_url: "https://zeninmississippi.org", event_url: "https://zeninmississippi.org/schedule/schedule.php",
  },

  // ── Jackson Insight Meditation Group — Theravada / Vipassana
  // dharmainmississippi.com · Drop-in welcome. Free for all, regardless of financial ability.
  {
    org_id: "jackson_insight", org_name: "Jackson Insight Meditation Group",
    title: "Monday Evening Metta Sit",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "4308 Old Canton Rd", city: "Jackson", state: "MS", neighborhood: "North Jackson",
    lat: 32.3780, lng: -90.1270, tradition: "theravada", location_type: "in-person",
    notes: "Monday Evening Metta (Loving-Kindness) Sit (~7:00–8:00pm CT) at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, Jackson MS 39211. Jackson Insight Meditation Group (Theravada / Vipassana). Guided loving-kindness practice, beginner-friendly. Drop-in welcome, no registration needed. Free. Contact: bebewolfe@gmail.com or (601) 201-4228. dharmainmississippi.com.",
    source_url: "https://dharmainmississippi.com/opportunities-to-practice/jackson-insight-meditation-group", event_url: "https://dharmainmississippi.com/opportunities-to-practice/jackson-insight-meditation-group",
  },
  {
    org_id: "jackson_insight", org_name: "Jackson Insight Meditation Group",
    title: "Saturday Morning Sit & Dharma Study",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 75,
    address: "4308 Old Canton Rd", city: "Jackson", state: "MS", neighborhood: "North Jackson",
    lat: 32.3780, lng: -90.1270, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Morning Sit & Dharma Study (~9:00–10:15am CT) at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, Jackson MS 39211. Jackson Insight Meditation Group (Theravada / Vipassana). 30-min silent sitting followed by discussion of a recorded dharma talk or book study. Drop-in welcome, no registration. Free for all. Contact: bebewolfe@gmail.com or (601) 201-4228. dharmainmississippi.com.",
    source_url: "https://dharmainmississippi.com/opportunities-to-practice/jackson-insight-meditation-group", event_url: "https://dharmainmississippi.com/opportunities-to-practice/jackson-insight-meditation-group",
  },

  // ── Springfield, Missouri — Phase 3 (heartbeat 100) ──────────────────────
  // Dinh Quang Buddhist Temple — Vietnamese Zen (Lâm Tế/Linji) + Pure Land
  // 2901 W High St, Springfield MO 65803 · dinhquangtemple.com
  // English-language services open to all. No machine-readable calendar.
  // Ozarks Dharma Community (ozarks_dharma) is wired as a live iCal feed.

  // ── Dinh Quang Buddhist Temple — Sunday English meditation
  {
    org_id: "dinh_quang", org_name: "Dinh Quang Buddhist Temple",
    title: "Sunday Morning English Meditation",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 70,
    address: "2901 W High St", city: "Springfield", state: "MO",
    lat: 37.2177, lng: -93.3213, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning English Meditation (9:00–10:10am CT) at Dinh Quang Buddhist Temple, 2901 W High St, Springfield MO 65803. Vietnamese Lâm Tế (Linji) Zen + Pure Land tradition. English-language chanting and silent meditation open to all backgrounds. Followed by Dharma class 10:10am. Teacher: Giac Vien. Free. Also available via Zoom and Facebook Live. Phone: 417-866-1095. dinhquangtemple.com.",
    source_url: "https://dinhquangtemple.com/index.php/practice/", event_url: "https://dinhquangtemple.com/index.php/practice/",
  },

  // ── Dinh Quang Buddhist Temple — Wednesday English meditation
  {
    org_id: "dinh_quang", org_name: "Dinh Quang Buddhist Temple",
    title: "Wednesday Evening English Meditation",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 70,
    address: "2901 W High St", city: "Springfield", state: "MO",
    lat: 37.2177, lng: -93.3213, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening English Meditation (6:00–7:10pm CT) at Dinh Quang Buddhist Temple, 2901 W High St, Springfield MO 65803. Vietnamese Lâm Tế (Linji) Zen + Pure Land tradition. English-language chanting and silent meditation open to all backgrounds. Followed by Dharma class 7:10pm. Teacher: Giac Vien. Free. Also available via Zoom. Phone: 417-866-1095. dinhquangtemple.com.",
    source_url: "https://dinhquangtemple.com/index.php/practice/", event_url: "https://dinhquangtemple.com/index.php/practice/",
  },

  // ── Fort Wayne, Indiana — Phase 3 (heartbeat 101) ────────────────────────
  // Two centers offering regular English-language public meditation.

  // ── Insight Meditation Fort Wayne (IMFW) — Theravada/Vipassana, lay sangha
  // imfw.org · Squarespace site, no iCal · Affiliated with Mid America Dharma
  // 2332 Sandpoint Rd, Fort Wayne IN 46809 (SW Fort Wayne — "Sangha House")
  {
    org_id: "imfw", org_name: "Insight Meditation Fort Wayne",
    title: "Tuesday Evening Sit",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "2332 Sandpoint Road", city: "Fort Wayne", state: "IN",
    lat: 41.0485, lng: -85.2167, tradition: "theravada", location_type: "hybrid",
    notes: "Tuesday Evening Sit (6:00–7:00pm ET) at the IMFW Sangha House, 2332 Sandpoint Rd, Fort Wayne IN 46809. Insight Meditation Fort Wayne (Theravada/Vipassana). 30 minutes of guided meditation followed by a dharma talk. Hybrid — in-person and Zoom (Zoom link via mailing list). Second Tuesday of each month includes a Refuge Ceremony. Drop-in welcome; no experience required; free. imfw.org.",
    source_url: "https://www.imfw.org/tuesday", event_url: "https://www.imfw.org/tuesday",
  },
  {
    org_id: "imfw", org_name: "Insight Meditation Fort Wayne",
    title: "Sunday Morning Sit",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "2332 Sandpoint Road", city: "Fort Wayne", state: "IN",
    lat: 41.0485, lng: -85.2167, tradition: "theravada", location_type: "in-person",
    notes: "Sunday Morning Sit (10:00–11:00am ET) at the IMFW Sangha House, 2332 Sandpoint Rd, Fort Wayne IN 46809. Insight Meditation Fort Wayne (Theravada/Vipassana). 40 minutes of silent sitting meditation; walking meditation optional. In-person only. Drop-in welcome; no experience required; free. imfw.org.",
    source_url: "https://www.imfw.org/sunday", event_url: "https://www.imfw.org/sunday",
  },

  // ── Indiana Buddhist Temple (Indiana Buddhist Vihara) — Theravada (Sri Lankan)
  // indianabuddhistvihara.org · Static HTML · Hoagland IN (~15 mi SE of Fort Wayne)
  // 7528 Thompson Rd, Hoagland IN 46745 · Abbot: Bhante Devananda · Founded 2003
  {
    org_id: "indiana_buddhist_vihara", org_name: "Indiana Buddhist Temple",
    title: "Monday Metta Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "7528 Thompson Road", city: "Hoagland", state: "IN",
    lat: 40.9892, lng: -84.9969, tradition: "theravada", location_type: "in-person",
    notes: "Monday Loving-Kindness Meditation (Metta Bhavana, 6:30–7:30pm ET) at Indiana Buddhist Temple (Indiana Buddhist Vihara), 7528 Thompson Rd, Hoagland IN 46745 (~15 miles SE of Fort Wayne). Sri Lankan Theravada, Abbot Bhante Devananda. English-language, open to all backgrounds. Also livestreamed on Facebook and YouTube. Free. 260-447-5269. indianabuddhistvihara.org.",
    source_url: "https://www.indianabuddhistvihara.org", event_url: "https://www.indianabuddhistvihara.org/events.html",
  },
  {
    org_id: "indiana_buddhist_vihara", org_name: "Indiana Buddhist Temple",
    title: "Thursday Anapanasati Meditation",
    days: ["Thursday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "7528 Thompson Road", city: "Hoagland", state: "IN",
    lat: 40.9892, lng: -84.9969, tradition: "theravada", location_type: "in-person",
    notes: "Thursday Mindfulness of Breathing (Anapanasati Bhavana, 6:30–7:30pm ET) at Indiana Buddhist Temple (Indiana Buddhist Vihara), 7528 Thompson Rd, Hoagland IN 46745 (~15 miles SE of Fort Wayne). Sri Lankan Theravada, Abbot Bhante Devananda. English-language, open to all backgrounds. Also livestreamed on Facebook and YouTube. Free. 260-447-5269. indianabuddhistvihara.org.",
    source_url: "https://www.indianabuddhistvihara.org", event_url: "https://www.indianabuddhistvihara.org/events.html",
  },
  {
    org_id: "indiana_buddhist_vihara", org_name: "Indiana Buddhist Temple",
    title: "Saturday Sutta Study & Meditation",
    days: ["Saturday"], time: { h: 14, m: 0 }, duration_min: 90,
    address: "7528 Thompson Road", city: "Hoagland", state: "IN",
    lat: 40.9892, lng: -84.9969, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Sutta Discussion & Meditation (2:00–3:30pm ET) at Indiana Buddhist Temple (Indiana Buddhist Vihara), 7528 Thompson Rd, Hoagland IN 46745 (~15 miles SE of Fort Wayne). Sri Lankan Theravada, Abbot Bhante Devananda. Book study (Middle-length Discourses / Majjhima Nikaya) + silent sitting meditation. English-language, open to all backgrounds. Free. 260-447-5269. indianabuddhistvihara.org.",
    source_url: "https://www.indianabuddhistvihara.org", event_url: "https://www.indianabuddhistvihara.org/events.html",
  },

  // ── Lansing MI Phase 3 ────────────────────────────────────────────────────
  // lamc.info · Plum Village / TNH lineage · hybrid in-person + Zoom
  {
    org_id: "lamc", org_name: "Lansing Area Mindfulness Community",
    title: "Wednesday Evening Meditation & Dharma Discussion",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3015 S. Martin Luther King Jr. Blvd", city: "Lansing", state: "MI",
    lat: 42.7025, lng: -84.5486, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Practice (7:00–9:00pm ET) at Van Hanh Temple (Chua Van Hanh), 3015 S. Martin Luther King Jr. Blvd, Lansing MI 48910. Lansing Area Mindfulness Community — Plum Village / Thich Nhat Hanh lineage. 15 minutes walking meditation, 30 minutes sitting, followed by dharma discussion. Hybrid in-person and Zoom. Beginner-friendly, drop-in welcome, no experience needed. Free. info@lamc.info. lamc.info.",
    source_url: "https://lamc.info/weeklypractice/", event_url: "https://lamc.info/weeklypractice/",
  },
  // michiganzencenter.com · Japanese Zen · Okemos (East Lansing metro)
  {
    org_id: "michigan_zen_center", org_name: "Michigan Zen Center",
    title: "Sunday Morning Zen Service",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "2254 Hamilton Road", city: "Okemos", state: "MI", neighborhood: "Okemos (East Lansing metro)",
    lat: 42.7083, lng: -84.4044, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Service (9:00 AM) at Michigan Zen Center, 2254 Hamilton Road, Okemos MI 48864. Japanese-lineage Zen community led by ordained Zen priest Ryunen Don Davis (since 2002). Zazen, liturgy, dharma talk. Drop-in welcome. contact@michiganzencenter.com. michiganzencenter.com.",
    source_url: "https://michiganzencenter.com", event_url: "https://michiganzencenter.com",
  },
  // dhammasala.org · Thai Forest Theravada (Dhammayut) · Perry MI ~20 mi NE of Lansing
  {
    org_id: "dhammasala_forest_monastery", org_name: "Dhammasala Forest Monastery",
    title: "Saturday Dhamma Class",
    days: ["Saturday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "14780 Beardslee Road", city: "Perry", state: "MI", neighborhood: "Perry (Lansing metro, ~20 mi NE)",
    lat: 42.8190, lng: -84.3530, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Dhamma Class (5:30–6:30pm ET) at Dhammasala Forest Monastery (Wat Dhammasala), 14780 Beardslee Rd, Perry MI 48872. Thai Forest Theravada / Dhammayut order on 28 acres of forest, ~20 miles northeast of Lansing. Guided meditation, Dhamma teaching, informal discussion. Open to all; drop-in welcome; free. Phone: (517) 675-1010. dhammasala.org.",
    source_url: "https://dhammasala.org/visiting/", event_url: "https://dhammasala.org/visiting/",
  },

  // ── Lubbock Phase 3 ──────────────────────────────────────────────────────
  // meditationinlubbock.org · NKT Tibetan · SW Lubbock TX
  {
    org_id: "bodhichitta_kadampa_lubbock", org_name: "Bodhichitta Kadampa Buddhist Center",
    title: "Monday Morning Meditation",
    days: ["Monday"], time: { h: 7, m: 20 }, duration_min: 80,
    address: "6701 Aberdeen Avenue, Suite 3", city: "Lubbock", state: "TX", neighborhood: "SW Lubbock",
    lat: 33.5410, lng: -101.9095, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Morning Meditation with Heart Jewel Prayers (7:20–8:40am CT) at Bodhichitta Kadampa Buddhist Center, 6701 Aberdeen Ave Suite 3, Lubbock TX 79424. New Kadampa Tradition (NKT) Tibetan Buddhist center open to all. Drop-in welcome. Typical class fee ~$15; members free. meditationinlubbock.org.",
    source_url: "https://meditationinlubbock.org", event_url: "https://meditationinlubbock.org/calendar/",
  },
  {
    org_id: "bodhichitta_kadampa_lubbock", org_name: "Bodhichitta Kadampa Buddhist Center",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "6701 Aberdeen Avenue, Suite 3", city: "Lubbock", state: "TX", neighborhood: "SW Lubbock",
    lat: 33.5410, lng: -101.9095, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Evening General Program (6:30–7:45pm CT) at Bodhichitta Kadampa Buddhist Center, 6701 Aberdeen Ave Suite 3, Lubbock TX 79424. NKT Tibetan Buddhist center. Weekly drop-in meditation and dharma class open to all — no experience necessary. Typical class fee ~$15; members free. meditationinlubbock.org.",
    source_url: "https://meditationinlubbock.org", event_url: "https://meditationinlubbock.org/monday-evenings/",
  },
  {
    org_id: "bodhichitta_kadampa_lubbock", org_name: "Bodhichitta Kadampa Buddhist Center",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 75,
    address: "6701 Aberdeen Avenue, Suite 3", city: "Lubbock", state: "TX", neighborhood: "SW Lubbock",
    lat: 33.5410, lng: -101.9095, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation (6:30–7:45pm CT) at Bodhichitta Kadampa Buddhist Center, 6701 Aberdeen Ave Suite 3, Lubbock TX 79424. NKT Tibetan Buddhist center. Drop-in meditation class open to all backgrounds. Typical class fee ~$15; members free. meditationinlubbock.org.",
    source_url: "https://meditationinlubbock.org", event_url: "https://meditationinlubbock.org/tuesday-evenings/",
  },
  {
    org_id: "bodhichitta_kadampa_lubbock", org_name: "Bodhichitta Kadampa Buddhist Center",
    title: "Wednesday Morning Meditation",
    days: ["Wednesday"], time: { h: 7, m: 20 }, duration_min: 80,
    address: "6701 Aberdeen Avenue, Suite 3", city: "Lubbock", state: "TX", neighborhood: "SW Lubbock",
    lat: 33.5410, lng: -101.9095, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Morning Meditation with Heart Jewel Prayers (7:20–8:40am CT) at Bodhichitta Kadampa Buddhist Center, 6701 Aberdeen Ave Suite 3, Lubbock TX 79424. NKT Tibetan Buddhist center open to all. Drop-in welcome. Typical class fee ~$15; members free. meditationinlubbock.org.",
    source_url: "https://meditationinlubbock.org", event_url: "https://meditationinlubbock.org/calendar/",
  },
  {
    org_id: "bodhichitta_kadampa_lubbock", org_name: "Bodhichitta Kadampa Buddhist Center",
    title: "Friday Morning Meditation",
    days: ["Friday"], time: { h: 7, m: 20 }, duration_min: 80,
    address: "6701 Aberdeen Avenue, Suite 3", city: "Lubbock", state: "TX", neighborhood: "SW Lubbock",
    lat: 33.5410, lng: -101.9095, tradition: "tibetan", location_type: "in-person",
    notes: "Friday Morning Meditation with Heart Jewel Prayers (7:20–8:40am CT) at Bodhichitta Kadampa Buddhist Center, 6701 Aberdeen Ave Suite 3, Lubbock TX 79424. NKT Tibetan Buddhist center open to all. Drop-in welcome. Typical class fee ~$15; members free. meditationinlubbock.org.",
    source_url: "https://meditationinlubbock.org", event_url: "https://meditationinlubbock.org/calendar/",
  },

  // ── Fargo-Moorhead Phase 3 ────────────────────────────────────────────────
  // openlandsangha.org · Soto Zen (lay) · Downtown Moorhead MN / Fargo metro
  {
    org_id: "open_land_sangha", org_name: "Open Land Sangha",
    title: "Monday Evening Zazen",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "Downtown Moorhead", city: "Moorhead", state: "MN", neighborhood: "Downtown Moorhead (Fargo-Moorhead metro)",
    lat: 46.8738, lng: -96.7678, tradition: "zen", location_type: "online",
    notes: "Monday Evening Zazen (7:00–8:30pm CT) via Zoom. Open Land Sangha — lay Soto Zen in the Fargo-Moorhead metro, founded 2018 by Nancy Nanshin White (Mt. Equity Sangha / Dai-En Bennage Roshi lineage). One 30-minute period of shikantaza followed by shared reading and discussion. Contact via openlandsangha.org to schedule a brief intro session before your first sit. Free. openlandsangha.org.",
    source_url: "https://www.openlandsangha.org", event_url: "https://www.openlandsangha.org/upcoming-events",
  },
  {
    org_id: "open_land_sangha", org_name: "Open Land Sangha",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "Downtown Moorhead", city: "Moorhead", state: "MN", neighborhood: "Downtown Moorhead (Fargo-Moorhead metro)",
    lat: 46.8738, lng: -96.7678, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Zazen (7:00–8:30pm CT) — hybrid in-person Downtown Moorhead and Zoom. Open Land Sangha, lay Soto Zen, shikantaza. Formats vary by week: 1st Wed one 30-min zazen + reading/discussion; 2nd Wed two 20-min periods + kinhin + service; 3rd Wed one 30-min zazen + dharma talk; 4th Wed two 30-min periods + kinhin + precepts recitation. Contact via website to schedule a short intro session before joining. Free. openlandsangha.org.",
    source_url: "https://www.openlandsangha.org", event_url: "https://www.openlandsangha.org/upcoming-events",
  },

  // ── Dayton OH Phase 3 ─────────────────────────────────────────────────────
  // zenfellowshipdayton.com · Kwan Um Zen · 61-B S Main St, Centerville OH
  {
    org_id: "zen_fellowship_dayton", org_name: "Zen Fellowship of Dayton",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "61-B South Main Street", city: "Centerville", state: "OH", neighborhood: "Centerville",
    lat: 39.6292, lng: -84.1313, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Evening Zazen (7:00–8:00pm ET) at Zen Fellowship of Dayton, 61-B South Main St, Centerville OH 45458. Korean Zen (Kwan Um School), affiliated with Cincinnati Zen Center and Furnace Mountain. Abbot Hae Cho (Connie Klayko). Drop-in welcome, free. zenfellowshipdayton.com.",
    source_url: "https://www.zenfellowshipdayton.com", event_url: "https://www.zenfellowshipdayton.com/calendar",
  },
  {
    org_id: "zen_fellowship_dayton", org_name: "Zen Fellowship of Dayton",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "61-B South Main Street", city: "Centerville", state: "OH", neighborhood: "Centerville",
    lat: 39.6292, lng: -84.1313, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (8:00–9:00am ET) at Zen Fellowship of Dayton, 61-B South Main St, Centerville OH 45458. Korean Zen (Kwan Um School), affiliated with Cincinnati Zen Center and Furnace Mountain. Drop-in welcome, free. zenfellowshipdayton.com.",
    source_url: "https://www.zenfellowshipdayton.com", event_url: "https://www.zenfellowshipdayton.com/calendar",
  },

  // ysdharma.org · non-sectarian (Vipassana + Zen + Vajrayana) · Yellow Springs OH
  {
    org_id: "yellow_springs_dharma", org_name: "Yellow Springs Dharma Center",
    title: "Weekday Morning Open Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], time: { h: 8, m: 0 }, duration_min: 40,
    address: "502 Livermore Street", city: "Yellow Springs", state: "OH", neighborhood: "Yellow Springs",
    lat: 39.8014, lng: -83.8911, tradition: "pluralist", location_type: "in-person",
    notes: "Weekday Morning Open Meditation (8:00–8:40am ET) Mon–Fri at Yellow Springs Dharma Center, 502 Livermore St, Yellow Springs OH 45387. Non-sectarian; open to all traditions. Drop-in, free. Phone: (937) 767-9919. ysdharma.org.",
    source_url: "https://www.ysdharma.org", event_url: "https://www.ysdharma.org/calendar-and-events/",
  },
  {
    org_id: "yellow_springs_dharma", org_name: "Yellow Springs Dharma Center",
    title: "Weekday Evening Open Meditation",
    days: ["Monday","Tuesday","Wednesday","Thursday"], time: { h: 19, m: 0 }, duration_min: 30,
    address: "502 Livermore Street", city: "Yellow Springs", state: "OH", neighborhood: "Yellow Springs",
    lat: 39.8014, lng: -83.8911, tradition: "pluralist", location_type: "in-person",
    notes: "Weekday Evening Open Meditation (7:00–7:30pm ET) Mon–Thu at Yellow Springs Dharma Center, 502 Livermore St, Yellow Springs OH 45387. Non-sectarian; open to all. Drop-in, free. ysdharma.org.",
    source_url: "https://www.ysdharma.org", event_url: "https://www.ysdharma.org/calendar-and-events/",
  },
  {
    org_id: "yellow_springs_dharma", org_name: "Yellow Springs Dharma Center",
    title: "Saturday Zen Practice",
    days: ["Saturday"], time: { h: 7, m: 30 }, duration_min: 120,
    address: "502 Livermore Street", city: "Yellow Springs", state: "OH", neighborhood: "Yellow Springs",
    lat: 39.8014, lng: -83.8911, tradition: "zen", location_type: "hybrid",
    notes: "Saturday Zen Practice (7:30–9:30am ET) at Yellow Springs Dharma Center, 502 Livermore St, Yellow Springs OH 45387. Hybrid in-person and Zoom. Drop-in, free. ysdharma.org.",
    source_url: "https://www.ysdharma.org", event_url: "https://www.ysdharma.org/calendar-and-events/",
  },
  {
    org_id: "yellow_springs_dharma", org_name: "Yellow Springs Dharma Center",
    title: "Sunday Vipassana Practice",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 120,
    address: "502 Livermore Street", city: "Yellow Springs", state: "OH", neighborhood: "Yellow Springs",
    lat: 39.8014, lng: -83.8911, tradition: "theravada", location_type: "in-person",
    notes: "Sunday Vipassana Practice (8:00–10:00am ET) at Yellow Springs Dharma Center, 502 Livermore St, Yellow Springs OH 45387. Insight/Theravada tradition. Drop-in, free. ysdharma.org.",
    source_url: "https://www.ysdharma.org", event_url: "https://www.ysdharma.org/calendar-and-events/",
  },
  {
    org_id: "yellow_springs_dharma", org_name: "Yellow Springs Dharma Center",
    title: "Sunday Vajrayana Practice",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 60,
    weeks: [2, 3, 4],
    address: "502 Livermore Street", city: "Yellow Springs", state: "OH", neighborhood: "Yellow Springs",
    lat: 39.8014, lng: -83.8911, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Vajrayana Practice (11:00am–noon ET) 2nd, 3rd, and 4th Sundays at Yellow Springs Dharma Center, 502 Livermore St, Yellow Springs OH 45387. Tibetan tradition. Drop-in, free. ysdharma.org.",
    source_url: "https://www.ysdharma.org", event_url: "https://www.ysdharma.org/calendar-and-events/",
  },

  // ---------------------------------------------------------------------------
  // Akron / NE Ohio
  // clevelandbuddhistvihara.org · Theravada · 1695 Vernon Odom Blvd, Akron OH
  // ---------------------------------------------------------------------------
  {
    org_id: "cleveland_buddhist_vihara_akron", org_name: "Cleveland Buddhist Vihara and Meditation Center",
    title: "Sunday English Guided Meditation",
    days: ["Sunday"], time: { h: 16, m: 0 }, duration_min: 60,
    address: "1695 Vernon Odom Blvd", city: "Akron", state: "OH", neighborhood: "West Akron",
    lat: 41.0730, lng: -81.5562, tradition: "theravada", location_type: "in-person",
    notes: "Sunday English Guided Meditation (4:00–5:00pm ET) at Cleveland Buddhist Vihara and Meditation Center, 1695 Vernon Odom Blvd, Akron OH 44320. Sri Lankan Theravada. Resident monastics, open to all backgrounds. Free. clevelandbuddhistvihara.org.",
    source_url: "https://clevelandbuddhistvihara.org", event_url: "https://clevelandbuddhistvihara.org/events/",
  },

  // akron.shambhala.org · Shambhala/Vajrayana · 1707 Front St, Cuyahoga Falls OH
  {
    org_id: "akron_canton_shambhala", org_name: "Akron/Canton Shambhala Meditation Center",
    title: "Tuesday Evening Open Meditation",
    days: ["Tuesday"], time: { h: 18, m: 45 }, duration_min: 60,
    address: "1707 Front Street", city: "Cuyahoga Falls", state: "OH", neighborhood: "Cuyahoga Falls",
    lat: 41.1339, lng: -81.4826, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Open Meditation (6:45pm ET) at Akron/Canton Shambhala Meditation Center, 1707 Front St, Cuyahoga Falls OH 44221. Shambhala International (Tibetan Kagyu/Nyingma). Meditation instructor available for beginners. All welcome; no experience necessary. akron.shambhala.org.",
    source_url: "https://akron.shambhala.org", event_url: "https://akron.shambhala.org/programs/",
  },
  {
    org_id: "akron_canton_shambhala", org_name: "Akron/Canton Shambhala Meditation Center",
    title: "Wednesday Evening Open Meditation",
    days: ["Wednesday"], time: { h: 18, m: 45 }, duration_min: 60,
    address: "1707 Front Street", city: "Cuyahoga Falls", state: "OH", neighborhood: "Cuyahoga Falls",
    lat: 41.1339, lng: -81.4826, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Evening Open Meditation (6:45pm ET) at Akron/Canton Shambhala Meditation Center, 1707 Front St, Cuyahoga Falls OH 44221. Shambhala International (Tibetan Kagyu/Nyingma). Meditation instructor available for beginners. All welcome. akron.shambhala.org.",
    source_url: "https://akron.shambhala.org", event_url: "https://akron.shambhala.org/programs/",
  },

  // kentzendo.org · Soto Zen (SZBA) · 555 Franklin Ave, Kent OH
  {
    org_id: "kent_zendo", org_name: "Kent Zendo",
    title: "Evening Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], time: { h: 18, m: 0 }, duration_min: 45,
    address: "555 Franklin Avenue", city: "Kent", state: "OH", neighborhood: "Kent",
    lat: 41.1531, lng: -81.3576, tradition: "zen", location_type: "in-person",
    notes: "Evening Zazen (6:00pm ET) Monday–Saturday at Kent Zendo, 555 Franklin Ave, Kent OH 44240. Soto Zen, SZBA member. Drop-in welcome, free. kentzendo.org.",
    source_url: "http://kentzendo.org", event_url: "http://kentzendo.org/schedule",
  },
  {
    org_id: "kent_zendo", org_name: "Kent Zendo",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "555 Franklin Avenue", city: "Kent", state: "OH", neighborhood: "Kent",
    lat: 41.1531, lng: -81.3576, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen with instruction (11:00am ET) at Kent Zendo, 555 Franklin Ave, Kent OH 44240. Soto Zen, SZBA member. Sitting instruction available for newcomers. Drop-in, free. kentzendo.org.",
    source_url: "http://kentzendo.org", event_url: "http://kentzendo.org/schedule",
  },
  {
    org_id: "kent_zendo", org_name: "Kent Zendo",
    title: "Zazenkai (Half-Day Retreat)",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 360,
    weeks: [5],
    address: "555 Franklin Avenue", city: "Kent", state: "OH", neighborhood: "Kent",
    lat: 41.1531, lng: -81.3576, tradition: "zen", location_type: "in-person",
    notes: "Zazenkai half-day retreat (9:00am–3:00pm ET) on the last Sunday of the month at Kent Zendo, 555 Franklin Ave, Kent OH 44240. Soto Zen, SZBA member. kentzendo.org.",
    source_url: "http://kentzendo.org", event_url: "http://kentzendo.org/schedule",
  },

  // uuakron.org · Lay Zen (Steve Berg) · 3300 Morewood Rd, Fairlawn OH
  {
    org_id: "uu_akron_zen", org_name: "Zen Meditation Group at UU Akron",
    title: "Tuesday Zen Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "3300 Morewood Road", city: "Fairlawn", state: "OH", neighborhood: "Fairlawn",
    lat: 41.1126, lng: -81.6352, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Zen Meditation (7:00–8:30pm ET) at UU Church of Akron, McKeeman Room, 3300 Morewood Rd, Fairlawn OH 44333. Led by Steve Berg, a Zen teacher with 15+ years of experience. No experience necessary, drop-in, free. uuakron.org.",
    source_url: "https://uuakron.org/connection/zen-meditation/", event_url: "https://uuakron.org/events/zen-meditation-group-9/",
  },

  // -----------------------------------------------------------------------
  // Worcester MA Phase 3
  // -----------------------------------------------------------------------

  // boundlessway.org · Soto/Rinzai Zen · 1030 Pleasant St, Worcester MA
  {
    org_id: "boundless_way_worcester", org_name: "Boundless Way Zen Temple",
    title: "Monday Evening Practice",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1030 Pleasant Street", city: "Worcester", state: "MA", neighborhood: "South Worcester",
    lat: 42.2568, lng: -71.8012, tradition: "zen", location_type: "hybrid",
    notes: "Monday Evening Practice (7:00–8:30pm ET) at Boundless Way Zen Temple (Mugendo-ji), 1030 Pleasant St, Worcester MA 01602. Soto/Rinzai Zen fusion — Guiding Teachers Melissa Myozen Blacker Roshi and David Dae An Rynick Roshi. Zazen, kinhin, dharma talk. Hybrid in-person + Zoom. SZBA/AZTA member. All welcome, no experience required. boundlessway.org.",
    source_url: "https://boundlessway.org", event_url: "https://boundlessway.org/calendar/",
  },
  {
    org_id: "boundless_way_worcester", org_name: "Boundless Way Zen Temple",
    title: "Wednesday Evening Practice",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1030 Pleasant Street", city: "Worcester", state: "MA", neighborhood: "South Worcester",
    lat: 42.2568, lng: -71.8012, tradition: "zen", location_type: "hybrid",
    notes: "Wednesday Evening Practice (7:00–8:00pm ET) at Boundless Way Zen Temple (Mugendo-ji), 1030 Pleasant St, Worcester MA 01602. Zazen, kinhin, dharma talk or dokusan (individual teacher meetings). Hybrid in-person + Zoom. All welcome. boundlessway.org.",
    source_url: "https://boundlessway.org", event_url: "https://boundlessway.org/calendar/",
  },
  {
    org_id: "boundless_way_worcester", org_name: "Boundless Way Zen Temple",
    title: "Sunday Evening Practice",
    days: ["Sunday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "1030 Pleasant Street", city: "Worcester", state: "MA", neighborhood: "South Worcester",
    lat: 42.2568, lng: -71.8012, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Evening Practice (7:00–8:30pm ET) at Boundless Way Zen Temple (Mugendo-ji), 1030 Pleasant St, Worcester MA 01602. Zazen, kinhin, dharma talk. Hybrid in-person + Zoom. All welcome, drop-in, free. boundlessway.org.",
    source_url: "https://boundlessway.org", event_url: "https://boundlessway.org/calendar/",
  },

  // nebvmc.org · Sri Lankan Theravada · 162 Old Upton Rd, Grafton MA
  {
    org_id: "new_england_buddhist_vihara", org_name: "New England Buddhist Vihara",
    title: "Wednesday Evening Meditation & Dharma Talk",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "162 Old Upton Road", city: "Grafton", state: "MA", neighborhood: "Grafton (Worcester metro)",
    lat: 42.1993, lng: -71.6748, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Guided Meditation and Dharma Talk (7:00–8:30pm ET) at New England Buddhist Vihara and Meditation Center (Boston Buddhist Vihara), 162 Old Upton Rd, Grafton MA 01519. Sri Lankan Theravada, led by Ven. Aluthgama Dhammajothi Thero. English-language. Open to all, free. (508) 839-5038. nebvmc.org.",
    source_url: "https://www.nebvmc.org", event_url: "https://www.nebvmc.org/calendar/",
  },

  // elpasozen.org · Soto Zen · 2718 N Campbell St, El Paso TX — cross-border sangha, El Paso + Juarez
  {
    org_id: "el_paso_zen_center", org_name: "El Paso Zen Center",
    title: "Sunday Morning Zazen & Dharma Talk",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "2718 N Campbell St", city: "El Paso", state: "TX", neighborhood: "Central El Paso",
    lat: 31.7797, lng: -106.4777, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Service (10:00–11:30am MT) at El Paso Zen Center (Both Sides / No Sides Sangha), 2718 N Campbell St, El Paso TX 79902. Soto Zen, Order of Clear Mind Zen lineage. Hybrid in-person + Zoom. Includes liturgy, two 25-minute zazen periods, kinhin (walking meditation), and dharma talk with tea. Doors open 9:30am. Free, all welcome. elpasozen.org.",
    source_url: "https://www.elpasozen.org", event_url: "https://www.elpasozen.org",
  },
  {
    org_id: "el_paso_zen_center", org_name: "El Paso Zen Center",
    title: "Wednesday Evening Just Sitting Zazen",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "2718 N Campbell St", city: "El Paso", state: "TX", neighborhood: "Central El Paso",
    lat: 31.7797, lng: -106.4777, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Just Sitting (6:00–7:00pm MT) at El Paso Zen Center, 2718 N Campbell St, El Paso TX 79902. Silent shikantaza zazen. In-person. Free, all welcome. elpasozen.org.",
    source_url: "https://www.elpasozen.org", event_url: "https://www.elpasozen.org",
  },

  // ctbcc.org · Tibetan/Gelug · 2117 E Yandell Dr, El Paso TX — founded 1989, Dalai Lama tradition
  {
    org_id: "ctbcc_el_paso", org_name: "Chenrezig Tibetan Buddhist Cultural Center",
    title: "Saturday Morning Sangha",
    days: ["Saturday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "2117 E Yandell Dr", city: "El Paso", state: "TX", neighborhood: "Central El Paso",
    lat: 31.7609, lng: -106.4687, tradition: "tibetan", location_type: "in-person",
    notes: "Saturday Morning Sangha (10:00–11:30am MT) at Chenrezig Tibetan Buddhist Cultural Center (CTBCC), 2117 E Yandell Dr, El Paso TX 79903. Rotating facilitators, non-sectarian. In-person. Free, donations welcome. (915) 209-2228. ctbcc.org.",
    source_url: "https://ctbcc.org", event_url: "https://ctbcc.org/weekly-schedule",
  },
  {
    org_id: "ctbcc_el_paso", org_name: "Chenrezig Tibetan Buddhist Cultural Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 45,
    address: "2117 E Yandell Dr", city: "El Paso", state: "TX", neighborhood: "Central El Paso",
    lat: 31.7609, lng: -106.4687, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Morning Meditation (10:00–10:45am MT) at Chenrezig Tibetan Buddhist Cultural Center (CTBCC), 2117 E Yandell Dr, El Paso TX 79903. Facilitated by Molly Butler. In-person. Free, donations welcome. ctbcc.org.",
    source_url: "https://ctbcc.org", event_url: "https://ctbcc.org/weekly-schedule",
  },

  // tulsazencenter.com · Soto/Rinzai Zen · 5001 S Fulton Ave, Tulsa OK (All Souls UU Church)
  {
    org_id: "tulsa_zen_center", org_name: "Tulsa Zen Center",
    title: "Sunday Morning Sit",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 90,
    address: "5001 S Fulton Ave", city: "Tulsa", state: "OK", neighborhood: "South Tulsa (All Souls Unitarian Church)",
    lat: 36.0900, lng: -95.9350, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Sit (8:30–10:00am CT) at Tulsa Zen Center, 5001 S Fulton Ave, Tulsa OK 74135 (All Souls Unitarian Church). Soto/Rinzai Zen, lay-led by Patti Mitchell and Michael Mason. Includes sitting meditation, kinhin, and dharma discussion. Newcomers arrive 8:15am for orientation. Free; donations welcome. tulsazencenter.com.",
    source_url: "https://tulsazencenter.com", event_url: "https://tulsazencenter.com",
  },

  // tulsa.shambhala.org · Shambhala/Tibetan · 5001 S Fulton Ave, Tulsa OK (All Souls UU Church)
  {
    org_id: "tulsa_shambhala", org_name: "Tulsa Shambhala Meditation Group",
    title: "Tuesday Open Meditation",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "5001 S Fulton Ave", city: "Tulsa", state: "OK", neighborhood: "South Tulsa (All Souls Unitarian Church)",
    lat: 36.0900, lng: -95.9350, tradition: "tibetan", location_type: "hybrid",
    notes: "Tuesday Open Meditation (6:30–7:30pm CT) at Tulsa Shambhala Meditation Group, 5001 S Fulton Ave, Tulsa OK 74135. In-person; Zoom also available with 1-hour advance request. Shambhala International lineage (Chogyam Trungpa Rinpoche). All backgrounds welcome. (918) 694-9233. tulsa.shambhala.org.",
    source_url: "https://tulsa.shambhala.org", event_url: "https://tulsa.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "tulsa_shambhala", org_name: "Tulsa Shambhala Meditation Group",
    title: "Open House — Meditation & Community",
    days: ["Sunday"], week_of_month: 1, time: { h: 10, m: 0 }, duration_min: 120,
    address: "5001 S Fulton Ave", city: "Tulsa", state: "OK", neighborhood: "South Tulsa (All Souls Unitarian Church)",
    lat: 36.0900, lng: -95.9350, tradition: "tibetan", location_type: "in-person",
    notes: "1st Sunday monthly Open House (10:00am–noon CT) at Tulsa Shambhala Meditation Group, 5001 S Fulton Ave, Tulsa OK 74135. Includes sitting meditation, meditation instruction, and community tea. Free; all welcome. tulsa.shambhala.org.",
    source_url: "https://tulsa.shambhala.org", event_url: "https://tulsa.shambhala.org/monthly-calendar/",
  },
  {
    org_id: "tulsa_shambhala", org_name: "Tulsa Shambhala Meditation Group",
    title: "Nyinthun — Half-Day Group Practice",
    days: ["Saturday"], week_of_month: 2, time: { h: 9, m: 0 }, duration_min: 240,
    address: "5001 S Fulton Ave", city: "Tulsa", state: "OK", neighborhood: "South Tulsa (All Souls Unitarian Church)",
    lat: 36.0900, lng: -95.9350, tradition: "tibetan", location_type: "in-person",
    notes: "2nd Saturday monthly Nyinthun half-day group practice (9:00am–1:00pm CT) at Tulsa Shambhala Meditation Group, 5001 S Fulton Ave, Tulsa OK 74135. Extended group sitting meditation. Shambhala International lineage. All welcome. tulsa.shambhala.org.",
    source_url: "https://tulsa.shambhala.org", event_url: "https://tulsa.shambhala.org/monthly-calendar/",
  },

  // tulsazensangha.wordpress.com · Rinzai/Soto Zen · Osage Forest of Peace, Sand Springs OK
  {
    org_id: "tulsa_zen_sangha", org_name: "Tulsa Zen Sangha",
    title: "Monthly Zazenkai — All-Day Retreat",
    days: ["Saturday"], week_of_month: 3, time: { h: 6, m: 30 }, duration_min: 540,
    address: "18275 W Hwy 51", city: "Sand Springs", state: "OK", neighborhood: "Osage Forest of Peace, Sand Springs (west of Tulsa)",
    lat: 36.1396, lng: -96.1096, tradition: "zen", location_type: "in-person",
    notes: "3rd Saturday monthly all-day Zazenkai (6:30am–3:30pm CT) with Tulsa Zen Sangha at Osage Forest of Peace, Sand Springs OK (about 10 miles west of downtown Tulsa). Rinzai/Soto Zen; guiding teacher Helen Cortes (Maria Kannon Zen Center lineage). Registration $30. tulsazensangha.wordpress.com.",
    source_url: "https://tulsazensangha.wordpress.com", event_url: "https://tulsazensangha.wordpress.com/meetings/",
  },
  {
    org_id: "tulsa_zen_sangha", org_name: "Tulsa Zen Sangha",
    title: "Afternoon Forest Sit",
    days: ["Sunday"], week_of_month: 2, time: { h: 14, m: 30 }, duration_min: 90,
    address: "18275 W Hwy 51", city: "Sand Springs", state: "OK", neighborhood: "Osage Forest of Peace, Sand Springs (west of Tulsa)",
    lat: 36.1396, lng: -96.1096, tradition: "zen", location_type: "in-person",
    notes: "2nd Sunday monthly Afternoon Forest Sit (2:30–4:00pm CT) with Tulsa Zen Sangha at Osage Forest of Peace, Sand Springs OK. Rinzai/Soto Zen; beginner instruction available. Free. tulsazensangha.wordpress.com.",
    source_url: "https://tulsazensangha.wordpress.com", event_url: "https://tulsazensangha.wordpress.com/meetings/",
  },

  // -------------------------------------------------------------------------
  // Syracuse NY Phase 3 (heartbeat 110)
  // -------------------------------------------------------------------------

  // zencenterofsyracuse.org · Rinzai Zen · 266 W Seneca Turnpike, Syracuse NY
  // Shinge Roko Sherry Chayat Roshi — one of oldest Rinzai centers in the US
  {
    org_id: "zen_center_syracuse", org_name: "Zen Center of Syracuse",
    title: "Just Sitting — Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "266 W Seneca Turnpike", city: "Syracuse", state: "NY", neighborhood: "South Valley, Syracuse",
    lat: 43.0182, lng: -76.1502, tradition: "zen", location_type: "hybrid",
    notes: "Tuesday evening 'Just Sitting' (6:00–7:00pm ET) at Zen Center of Syracuse (Hoen-ji), 266 W Seneca Turnpike, Syracuse NY 13207. Two periods of zazen plus kinhin (walking meditation). Rinzai Zen; Shinge Roko Sherry Chayat Roshi. Newcomers welcome. Also available via Zoom. Free. zencenterofsyracuse.org. (315) 492-9773.",
    source_url: "https://www.zencenterofsyracuse.org", event_url: "https://www.zencenterofsyracuse.org/zen-meditation-schedule/",
  },
  {
    org_id: "zen_center_syracuse", org_name: "Zen Center of Syracuse",
    title: "Thursday Evening Zazen & Instruction",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 120,
    address: "266 W Seneca Turnpike", city: "Syracuse", state: "NY", neighborhood: "South Valley, Syracuse",
    lat: 43.0182, lng: -76.1502, tradition: "zen", location_type: "hybrid",
    notes: "Thursday evening zazen and meditation instruction (6:00–8:00pm ET) at Zen Center of Syracuse (Hoen-ji), 266 W Seneca Turnpike, Syracuse NY 13207. Includes sitting meditation and instruction in Zen techniques and zendo etiquette. Third Thursdays include dokusan (one-on-one interview) with Shinge Roshi. Newcomers especially welcome — no experience required. Also via Zoom. Free. zencenterofsyracuse.org.",
    source_url: "https://www.zencenterofsyracuse.org", event_url: "https://www.zencenterofsyracuse.org/zen-meditation-schedule/",
  },
  {
    org_id: "zen_center_syracuse", org_name: "Zen Center of Syracuse",
    title: "Sunday Morning Program",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 180,
    address: "266 W Seneca Turnpike", city: "Syracuse", state: "NY", neighborhood: "South Valley, Syracuse",
    lat: 43.0182, lng: -76.1502, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Program (9:00am–noon ET) at Zen Center of Syracuse (Hoen-ji), 266 W Seneca Turnpike, Syracuse NY 13207. Full program includes chanting (Choka), kinhin, two periods of zazen. First Sunday includes Teisho/Dharma talk (10:45–11:30am); second Sunday includes dokusan for students and Dharma interviews for newcomers. All welcome. Also via Zoom. Free. zencenterofsyracuse.org.",
    source_url: "https://www.zencenterofsyracuse.org", event_url: "https://www.zencenterofsyracuse.org/zen-meditation-schedule/",
  },

  // thekchencholing.us · Vajrayana Tibetan · 109 East Ave, Minoa NY (east Syracuse metro)
  // Singha Namdrol Rinpoche; Tuesday beginner meditation + special events
  {
    org_id: "thekchen_choling_syracuse", org_name: "Thekchen Choling USA — Syracuse Temple",
    title: "Meditation for Beginners",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "109 East Avenue", city: "Minoa", state: "NY", neighborhood: "Village of Minoa (east of Syracuse)",
    lat: 43.0748, lng: -76.0066, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Meditation for Beginners (7:00–8:00pm ET) at Thekchen Choling USA Syracuse Temple, 109 East Avenue, Minoa NY 13116. Vajrayana Tibetan Buddhist; guided meditation suitable for all levels. Spiritual director: Singha Namdrol Rinpoche. All welcome. Free. thekchencholing.us. tccl.syracuse@gmail.com.",
    source_url: "https://thekchencholing.us", event_url: "https://thekchencholing.us/syr/program.html",
  },

  // -------------------------------------------------------------------------
  // Jacksonville FL Phase 3 (heartbeat 111)
  // -------------------------------------------------------------------------

  // meditationinjacksonville.org · NKT Kadampa · 8400 Baymeadows Way Suite 7, Jacksonville FL
  // Kadam Carol Lutker; drop-in classes Sun + Wed (library) + Thu
  {
    org_id: "maitreya_kadampa_jax", org_name: "Maitreya Kadampa Buddhist Center",
    title: "Meditations for World Peace",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "8400 Baymeadows Way Suite 7", city: "Jacksonville", state: "FL", neighborhood: "Baymeadows",
    lat: 30.2089, lng: -81.5839, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Meditations for World Peace (10:00–11:15am ET) at Maitreya Kadampa Buddhist Center, 8400 Baymeadows Way Suite 7, Jacksonville FL 32256. Guided meditation and Buddhist teachings with Kadam Carol Lutker. NKT/Modern Buddhism tradition. No experience needed; all welcome. Donations welcome. meditationinjacksonville.org. (904) 648-9994.",
    source_url: "https://meditationinjacksonville.org", event_url: "https://meditationinjacksonville.org/classes/",
  },
  {
    org_id: "maitreya_kadampa_jax", org_name: "Maitreya Kadampa Buddhist Center",
    title: "General Program — Guided Meditation & Teachings",
    days: ["Wednesday"], time: { h: 17, m: 0 }, duration_min: 40,
    address: "San Marco Library, 1513 LaSalle St", city: "Jacksonville", state: "FL", neighborhood: "San Marco",
    lat: 30.2933, lng: -81.6556, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday General Program (5:00–5:40pm ET) at San Marco Branch Library, 1513 LaSalle St, Jacksonville FL 32207. Guided meditation and Buddhist teachings led by Misa Simmons. Maitreya Kadampa Buddhist Center / NKT tradition. Drop-in; free. meditationinjacksonville.org.",
    source_url: "https://meditationinjacksonville.org", event_url: "https://meditationinjacksonville.org/classes/",
  },
  {
    org_id: "maitreya_kadampa_jax", org_name: "Maitreya Kadampa Buddhist Center",
    title: "General Program — Guided Meditation & Teachings",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 75,
    address: "8400 Baymeadows Way Suite 7", city: "Jacksonville", state: "FL", neighborhood: "Baymeadows",
    lat: 30.2089, lng: -81.5839, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday General Program (6:00–7:15pm ET) at Maitreya Kadampa Buddhist Center, 8400 Baymeadows Way Suite 7, Jacksonville FL 32256. Guided meditation and Buddhist teachings with teacher John Jones. NKT/Modern Buddhism tradition. Drop-in; all welcome. Donations welcome. meditationinjacksonville.org.",
    source_url: "https://meditationinjacksonville.org", event_url: "https://meditationinjacksonville.org/classes/",
  },

  // storder.org · Soto Zen / Silent Thunder Order · UU Church, 7405 Arlington Expressway, Jacksonville FL
  // Sensei Ungan Bill Mayhew; Mon evening + Sat open sitting, hybrid
  {
    org_id: "great_cloud_sangha_jax", org_name: "Jacksonville Great Cloud Sangha",
    title: "Monday Evening Zazen",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "7405 Arlington Expressway", city: "Jacksonville", state: "FL", neighborhood: "Arlington (UU Church)",
    lat: 30.3292, lng: -81.6076, tradition: "zen", location_type: "hybrid",
    notes: "Monday Evening Zazen (7:00–8:30pm ET) at Jacksonville Great Cloud Sangha, Unitarian Universalist Church of Jacksonville, 7405 Arlington Expressway, Jacksonville FL 32211. Two 25-minute zazen periods, kinhin, Heart Sutra, and dharma discussion. Soto Zen / Silent Thunder Order; Sensei Ungan Bill Mayhew. Newcomers: arrive by 6pm for orientation. Also on Zoom. Free. (904) 725-8133. storder.org.",
    source_url: "https://storder.org/portfolio/jacksonsville-soto-zen-group/", event_url: "https://storder.org/events/jacksonville-great-cloud-sangha/",
  },
  {
    org_id: "great_cloud_sangha_jax", org_name: "Jacksonville Great Cloud Sangha",
    title: "Saturday Open Sitting",
    days: ["Saturday"], time: { h: 13, m: 30 }, duration_min: 90,
    address: "7405 Arlington Expressway", city: "Jacksonville", state: "FL", neighborhood: "Arlington (UU Church)",
    lat: 30.3292, lng: -81.6076, tradition: "zen", location_type: "hybrid",
    notes: "Saturday Open Sitting (1:30–3:00pm ET) at Jacksonville Great Cloud Sangha, Unitarian Universalist Church of Jacksonville, 7405 Arlington Expressway, Jacksonville FL 32211. Open zazen and kinhin. Soto Zen / Silent Thunder Order; Sensei Ungan Bill Mayhew. Newcomers: arrive by 12:30pm for orientation. Also on Zoom. Free. (904) 725-8133. storder.org.",
    source_url: "https://storder.org/portfolio/jacksonsville-soto-zen-group/", event_url: "https://storder.org/events/jacksonville-great-cloud-sangha/",
  },

  // ktcjax.org · Karma Kagyu Tibetan · 4168 Herschel St, Jacksonville FL
  // KTD affiliate; Sat 9am silent meditation + Tue 6pm Medicine Buddha
  {
    org_id: "ktc_jacksonville", org_name: "Karma Thegsum Choling Jacksonville",
    title: "Silent Sitting Meditation",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "4168 Herschel St", city: "Jacksonville", state: "FL", neighborhood: "Murray Hill / Avondale",
    lat: 30.3098, lng: -81.6853, tradition: "tibetan", location_type: "hybrid",
    notes: "Saturday Silent Sitting Meditation (9:00–10:00am ET) at Karma Thegsum Choling Jacksonville, 4168 Herschel St, Jacksonville FL 32210. Tibetan Buddhism / Karma Kagyu lineage (KTD affiliate). Intro for newcomers available. In-person and Zoom. Followed by Book Study (10–10:30am) and Chenrezig sadhana (10:30am). All welcome; drop-in. ktcjax.org.",
    source_url: "https://ktcjax.org", event_url: "https://ktcjax.org/new-weekly-schedule-starting-april-2nd",
  },
  {
    org_id: "ktc_jacksonville", org_name: "Karma Thegsum Choling Jacksonville",
    title: "Medicine Buddha Practice",
    days: ["Tuesday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "4168 Herschel St", city: "Jacksonville", state: "FL", neighborhood: "Murray Hill / Avondale",
    lat: 30.3098, lng: -81.6853, tradition: "tibetan", location_type: "hybrid",
    notes: "Tuesday Medicine Buddha Practice (6:00–7:00pm ET) at Karma Thegsum Choling Jacksonville, 4168 Herschel St, Jacksonville FL 32210. Tibetan Buddhist / Karma Kagyu lineage. In-person and Zoom. Followed by Buddhism Basics Study Group (7–8pm; 2nd Tuesday: teachings with Lama Losang via Zoom). All welcome. ktcjax.org.",
    source_url: "https://ktcjax.org", event_url: "https://ktcjax.org/new-weekly-schedule-starting-april-2nd",
  },

  // Jersey City, NJ Phase 3 (heartbeat 112)

  // meditationinnewyork.org · NKT Tibetan · Barrow Mansion, 83 Wayne St, Jersey City NJ
  {
    org_id: "kadampa_jersey_city", org_name: "Kadampa Meditation Center NYC — Jersey City",
    title: "Sunday General Program",
    days: ["Sunday"], time: { h: 11, m: 30 }, duration_min: 90,
    address: "83 Wayne St", city: "Jersey City", state: "NJ", neighborhood: "Van Vorst Park / Downtown Jersey City (Barrow Mansion)",
    lat: 40.7183, lng: -74.0450, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday General Program (11:30am–1:00pm ET) at Kadampa Meditation Center NYC — Jersey City, Barrow Mansion, 83 Wayne St, Jersey City NJ 07302. Guided meditation and Buddhist teachings in the New Kadampa Tradition (NKT). Teacher: Jessica Rispoli and rotating NKT teachers; topic follows seasonal series. Drop-in; all welcome. $10/class; free for NKT supporting members. Steps from Grove St PATH station. meditationinnewyork.org/jersey-city-meditation-and-buddhism/.",
    source_url: "https://meditationinnewyork.org/jersey-city-meditation-and-buddhism/", event_url: "https://meditationinnewyork.org/jersey-city-meditation-and-buddhism/",
  },

  // sunofawareness.wordpress.com · Plum Village · 275 Grove St, Jersey City NJ
  {
    org_id: "sun_of_awareness_jc", org_name: "Sun of Awareness Sangha",
    title: "Sunday Sitting",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "275 Grove St, 3rd Floor", city: "Jersey City", state: "NJ", neighborhood: "Downtown Jersey City (Yoga Shunya)",
    lat: 40.7185, lng: -74.0462, tradition: "zen", location_type: "in-person",
    notes: "Sunday Sitting (9:00–10:30am ET) at Sun of Awareness Sangha, Yoga Shunya, 275 Grove St 3rd floor, Jersey City NJ 07302 (enter double doors left of Bar Majestic, then upstairs). Plum Village / Thich Nhat Hanh tradition. Includes silent or guided sitting meditation, walking meditation, dharma reading, and sharing. Founded 2009; affiliated with Community of Mindfulness NY Metro and Blue Cliff Monastery. All welcome; beginners-friendly. Free ($5–10 donation to Yoga Shunya welcome). Contact: Robb Kushner, 201-349-4481, robbkushner@gmail.com. sunofawareness.wordpress.com.",
    source_url: "https://sunofawareness.wordpress.com/", event_url: "https://sunofawareness.wordpress.com/",
  },

  // -----------------------------------------------------------------------
  // Western Massachusetts / Pioneer Valley Phase 3 (heartbeat 114)
  // -----------------------------------------------------------------------

  // pioneervalley.shambhala.org · Shambhala/Tibetan · 191 Main St 3rd Floor, Northampton MA
  {
    org_id: "pioneer_valley_shambhala", org_name: "Pioneer Valley Shambhala Meditation Center",
    title: "Monday Evening Open Sitting",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "191 Main Street, 3rd Floor", city: "Northampton", state: "MA", neighborhood: "Downtown Northampton",
    lat: 42.3229, lng: -72.6414, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Evening Open Sitting (6:30–8:00pm ET) at Pioneer Valley Shambhala Meditation Center, 191 Main Street 3rd Floor, Northampton MA 01060 (elevator available). Drop-in sitting meditation; instruction available. Shambhala International / Chogyam Trungpa Rinpoche lineage. All welcome. (413) 585-9848. pioneervalley.shambhala.org.",
    source_url: "https://pioneervalley.shambhala.org", event_url: "https://pioneervalley.shambhala.org/programs/",
  },
  {
    org_id: "pioneer_valley_shambhala", org_name: "Pioneer Valley Shambhala Meditation Center",
    title: "Thursday Evening Open Sitting",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "191 Main Street, 3rd Floor", city: "Northampton", state: "MA", neighborhood: "Downtown Northampton",
    lat: 42.3229, lng: -72.6414, tradition: "tibetan", location_type: "in-person",
    notes: "Thursday Evening Open Sitting (7:00–8:30pm ET) at Pioneer Valley Shambhala Meditation Center, 191 Main Street 3rd Floor, Northampton MA 01060 (elevator available). Drop-in sitting meditation; instruction available. Shambhala International / Chogyam Trungpa Rinpoche lineage. All welcome. (413) 585-9848. pioneervalley.shambhala.org.",
    source_url: "https://pioneervalley.shambhala.org", event_url: "https://pioneervalley.shambhala.org/programs/",
  },

  // oxbowzen.org · Village Zendo Zen · First Churches, 129 Main St (Center St entrance), Northampton MA
  {
    org_id: "oxbow_zen", org_name: "Oxbow Zen",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 90,
    address: "129 Main Street (enter from Center Street)", city: "Northampton", state: "MA", neighborhood: "Downtown Northampton (First Churches)",
    lat: 42.3257, lng: -72.6397, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (8:00–9:30am ET) at Oxbow Zen, upstairs at First Churches of Northampton — enter from Center Street behind the garden; be seated by 7:55am. Two 30-minute rounds of zazen, kinhin (walking meditation), and chanting service. 3rd Sunday includes dharma study group. Village Zendo lineage (Roshi Enkyo O'Hara). All levels welcome; online option available. Zazenkai (all-day sits) offered seasonally. oxbowzen.org.",
    source_url: "https://oxbowzen.org", event_url: "https://oxbowzen.org/category/events/weekly-sit/",
  },
  {
    org_id: "oxbow_zen", org_name: "Oxbow Zen",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 17, m: 30 }, duration_min: 70,
    address: "129 Main Street (enter from Center Street)", city: "Northampton", state: "MA", neighborhood: "Downtown Northampton (First Churches)",
    lat: 42.3257, lng: -72.6397, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Zazen (5:30–6:40pm ET) at Oxbow Zen, upstairs at First Churches of Northampton — enter from Center Street; be seated by 5:25pm. Two rounds of zazen and kinhin. Village Zendo lineage (Roshi Enkyo O'Hara). All levels welcome; online option available. oxbowzen.org.",
    source_url: "https://oxbowzen.org", event_url: "https://oxbowzen.org/category/events/weekly-sit/",
  },

  // boundlessway.org · Boundless Way Zen · 220 Main St, Northampton MA (Unitarian Society)
  {
    org_id: "boundless_way_northampton", org_name: "Boundless Way Zen — Northampton",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 30 }, duration_min: 60,
    address: "220 Main Street", city: "Northampton", state: "MA", neighborhood: "Downtown Northampton (Unitarian Society)",
    lat: 42.3234, lng: -72.6362, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Zazen (7:30–8:30pm ET) at Boundless Way Zen — Northampton, in the Parlor of the Unitarian Society of Northampton & Florence, 220 Main Street (enter via the side door near the back, up a half-flight of stairs). Brief chanting, two 25-minute zazen periods, and walking meditation. 1st and 3rd Wednesdays include a dharma talk. James Ishmael Ford Roshi lineage (Soto/Rinzai blend). No experience required. Free. northamptonzen.org / boundlessway.org.",
    source_url: "https://boundlessway.org", event_url: "https://boundlessway.org/timetable/",
  },

  // windingpathtemple.org · Tendai Buddhist · 36 Marengo Park, Springfield MA
  {
    org_id: "winding_path_temple", org_name: "Winding Path Temple",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 18, m: 0 }, duration_min: 105,
    address: "36 Marengo Park", city: "Springfield", state: "MA", neighborhood: "East Forest Park, Springfield",
    lat: 42.094, lng: -72.550, tradition: "other", location_type: "hybrid",
    notes: "Monday Evening Meditation (6:00–7:45pm ET) at Winding Path Temple, 36 Marengo Park, Springfield MA 01108 (off Belmont Ave, East Forest Park). Hybrid in-person + Zoom. Format: 30-min dharma talk or discussion + Tendai Daily Service + two periods of sitting meditation. Topics rotate weekly (Lotus Sutra Study / Buddhism in Daily Life / Sangha Community Night / History of Buddhism). 1st and 3rd Mondays: newcomer orientation 6:00–6:30pm. Tendai Buddhism (Japanese Mahayana), affiliated with Tendai Buddhist Institute, East Chatham NY. All welcome. windingpathtemple.org.",
    source_url: "https://windingpathtemple.org", event_url: "https://windingpathtemple.org/schedule/",
  },

  // hoppingtreesangha.com · Plum Village / Thich Nhat Hanh · Yoga Center above Rao's Cafe, Kellogg Ave, Amherst MA
  {
    org_id: "hopping_tree_sangha", org_name: "Hopping Tree Sangha",
    title: "Wednesday Morning Sit",
    days: ["Wednesday"], time: { h: 7, m: 0 }, duration_min: 60,
    address: "Kellogg Avenue (Yoga Center above Rao's Cafe)", city: "Amherst", state: "MA", neighborhood: "Downtown Amherst",
    lat: 42.374, lng: -72.520, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Morning Sit (7:00–8:00am ET) at Hopping Tree Sangha, Yoga Center above Rao's Cafe, Kellogg Avenue, Amherst MA 01002. In-person sitting + walking meditation in the Plum Village / Thich Nhat Hanh tradition. 1st Wednesday includes the 5 Mindfulness Trainings recitation. Drop-in welcome. Suggested donation $5/week. Contact: (413) 256-4516. hoppingtreesangha.com.",
    source_url: "https://hoppingtreesangha.com", event_url: "https://hoppingtreesangha.com/schedule/",
  },

  // greenriverzen.org · Soto Zen · Windhorse Hill Retreat Center, 595B River Rd, South Deerfield MA
  {
    org_id: "green_river_zen", org_name: "Green River Zen Center",
    title: "Saturday Morning Zazen",
    days: ["Saturday"], time: { h: 8, m: 30 }, duration_min: 90,
    address: "595B River Road (Windhorse Hill Retreat Center)", city: "South Deerfield", state: "MA", neighborhood: "Windhorse Hill, South Deerfield",
    lat: 42.4774, lng: -72.5996, tradition: "zen", location_type: "hybrid",
    notes: "Saturday Morning Zazen (8:30–10:00am ET) at Green River Zen Center, Windhorse Hill Retreat Center, 595B River Road, South Deerfield MA 01373. Hybrid in-person + Zoom. Format: sitting meditation at 8:30am, service (chanting) at 9:40am. Special programs (council, precepts reflection) on designated Saturdays. Masks optional for in-person. Teachers: Roshi Eve Myonen Marko (founding), Sensei Tom Daijo Redden, Sensei Suzanne Shunryo Webber, and others. Free and open to the public. greenriverzen.org.",
    source_url: "https://www.greenriverzen.org", event_url: "http://www.greenriverzen.org/regular-schedule.html",
  },

  // portland.shambhala.org · Shambhala/Tibetan · 81 Oak St, Portland ME
  {
    org_id: "portland_shambhala_me", org_name: "Portland Shambhala Meditation Center",
    title: "Tuesday Evening Meditation",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "81 Oak Street", city: "Portland", state: "ME", neighborhood: "West End, Portland",
    lat: 43.6570, lng: -70.2578, tradition: "tibetan", location_type: "in-person",
    notes: "Tuesday Evening Meditation (7:00–8:30pm ET) at Portland Shambhala Meditation Center, 81 Oak Street, Portland ME 04101. Weekly open sitting with instructor — Shambhala International (Chögyam Trungpa Rinpoche lineage). All levels welcome; no experience required. portland.shambhala.org.",
    source_url: "https://portland.shambhala.org", event_url: "https://portland.shambhala.org/events/",
  },
  {
    org_id: "portland_shambhala_me", org_name: "Portland Shambhala Meditation Center",
    title: "Sunday Community Meditation",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "81 Oak Street", city: "Portland", state: "ME", neighborhood: "West End, Portland",
    lat: 43.6570, lng: -70.2578, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Community Meditation (9:00–10:00am ET) at Portland Shambhala Meditation Center, 81 Oak Street, Portland ME 04101. Weekly morning open sitting — Shambhala (Trungpa lineage). Drop-in, all levels welcome. portland.shambhala.org.",
    source_url: "https://portland.shambhala.org", event_url: "https://portland.shambhala.org/events/",
  },
  {
    org_id: "portland_shambhala_me", org_name: "Portland Shambhala Meditation Center",
    title: "Open Community Meditation",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 150,
    address: "81 Oak Street", city: "Portland", state: "ME", neighborhood: "West End, Portland",
    lat: 43.6570, lng: -70.2578, tradition: "tibetan", location_type: "in-person",
    week_of_month: [3],
    notes: "Open Community Meditation — 3rd Saturday of the month (9:00–11:30am ET) at Portland Shambhala Meditation Center, 81 Oak Street, Portland ME 04101. Extended monthly sitting with community programming — Shambhala (Trungpa lineage). Drop-in, all levels welcome. portland.shambhala.org.",
    source_url: "https://portland.shambhala.org", event_url: "https://portland.shambhala.org/events/",
  },

  // nagalokabuddhistcenter.org · Triratna Buddhist Community · 1 Forest Ave 2F, Portland ME
  {
    org_id: "nagaloka_portland", org_name: "Nagaloka Buddhist Center",
    title: "Sunday Morning Meditation",
    days: ["Sunday"], time: { h: 8, m: 30 }, duration_min: 90,
    address: "1 Forest Avenue, 2nd Floor", city: "Portland", state: "ME", neighborhood: "Downtown Portland",
    lat: 43.6573, lng: -70.2603, tradition: "other", location_type: "in-person",
    notes: "Sunday Morning Meditation (8:30–10:00am ET) at Nagaloka Buddhist Center, 1 Forest Avenue (2nd floor), Portland ME 04101. In-person guided meditation, dharma talk, and community tea. Triratna Buddhist Community (formerly Friends of the Western Buddhist Order), founded 2002. All backgrounds welcome, no experience needed. (207) 774-1545. nagalokabuddhistcenter.org.",
    source_url: "https://www.nagalokabuddhistcenter.org", event_url: "https://www.nagalokabuddhistcenter.org/events",
  },
  {
    org_id: "nagaloka_portland", org_name: "Nagaloka Buddhist Center",
    title: "Monday Night Meditation",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "1 Forest Avenue, 2nd Floor", city: "Portland", state: "ME", neighborhood: "Downtown Portland",
    lat: 43.6573, lng: -70.2603, tradition: "other", location_type: "in-person",
    notes: "Monday Night Meditation (6:30–8:00pm ET) at Nagaloka Buddhist Center, 1 Forest Avenue (2nd floor), Portland ME 04101. In-person sitting meditation, study, and discussion. Triratna Buddhist Community. All welcome. (207) 774-1545. nagalokabuddhistcenter.org.",
    source_url: "https://www.nagalokabuddhistcenter.org", event_url: "https://www.nagalokabuddhistcenter.org/events",
  },

  // opendoorportland.org · Insight Meditation · 160 Presumpscot St Unit 2D, Portland ME
  {
    org_id: "open_door_portland", org_name: "Open Door Meditation Community",
    title: "Sunday Community Sit",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "160 Presumpscot Street, Unit 2D", city: "Portland", state: "ME", neighborhood: "East Deering, Portland",
    lat: 43.6770, lng: -70.2495, tradition: "theravada", location_type: "in-person",
    notes: "Sunday Community Sit (9:00–10:00am ET) at Open Door Meditation Community, 160 Presumpscot Street Unit 2D, Portland ME 04103. In-person Insight / Vipassana sitting. Southern Maine's welcoming Theravada community — all experience levels welcome, sliding-scale dana. Dharma teachers include Amy Bird, Susa Talan, Lynn Teo, Adam Pepi. Also Tue 6:30pm Zoom + daily 6am Zoom. opendoorportland.org.",
    source_url: "https://www.opendoorportland.org", event_url: "https://www.opendoorportland.org/weekly-meetings",
  },
  {
    org_id: "open_door_portland", org_name: "Open Door Meditation Community",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 17, m: 30 }, duration_min: 75,
    address: "160 Presumpscot Street, Unit 2D", city: "Portland", state: "ME", neighborhood: "East Deering, Portland",
    lat: 43.6770, lng: -70.2495, tradition: "theravada", location_type: "in-person",
    notes: "Wednesday Evening Meditation (5:30–6:45pm ET) at Open Door Meditation Community, 160 Presumpscot Street Unit 2D, Portland ME 04103. In-person Insight / Vipassana sitting. Southern Maine's welcoming Theravada community — all experience levels welcome, sliding-scale dana. opendoorportland.org.",
    source_url: "https://www.opendoorportland.org", event_url: "https://www.opendoorportland.org/weekly-meetings",
  },

  // portlandmainebuddhism.org · Tibetan Karma Kagyu · 159 State St, Portland ME
  {
    org_id: "vajra_vidya_portland", org_name: "Vajra Vidya Portland",
    title: "Sunday Open Meditation",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "159 State Street", city: "Portland", state: "ME", neighborhood: "West End, Portland",
    lat: 43.6631, lng: -70.2640, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Open Meditation (9:00–10:00am ET) at Vajra Vidya Portland, 159 State Street, Portland ME 04101. Open to everyone — the best introduction to the community. Sitting meditation with a stretch break, prayers in English, and tea afterward. Karma Kagyu lineage (Khenchen Thrangu Rinpoche). portlandmainebuddhism.org.",
    source_url: "https://portlandmainebuddhism.org", event_url: "https://portlandmainebuddhism.org/practice-and-study/",
  },

  // peacefulharborsangha.org · Plum Village / Thich Nhat Hanh · 160 Presumpscot St, Portland ME
  {
    org_id: "peaceful_harbor_sangha_me", org_name: "Peaceful Harbor Sangha",
    title: "Sunday Evening Sit",
    days: ["Sunday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "160 Presumpscot Street", city: "Portland", state: "ME", neighborhood: "East Deering, Portland",
    lat: 43.6770, lng: -70.2495, tradition: "zen", location_type: "in-person",
    notes: "Sunday Evening Sit (6:30–8:00pm ET) at Peaceful Harbor Sangha, 160 Presumpscot Street, Portland ME 04103. In-person sitting and walking meditation in the Plum Village / Thich Nhat Hanh tradition. Lay-led community emphasizing understanding and loving-kindness. All backgrounds welcome. Contact: Peter Eglinton, peglinton@protonmail.com. peacefulharborsangha.org.",
    source_url: "https://www.peacefulharborsangha.org", event_url: "https://www.peacefulharborsangha.org/schedule",
  },

  // ── Iowa City, IA — Phase 3 (heartbeat 117) ──────────────────────────────
  // Iowa City Zen Center — Soto Zen · Rev. Daiken Nelson Roshi · 1025 E Fairchild St
  // Hybrid in-person + Zoom · iowacityzencenter.org
  {
    org_id: "iowa_city_zen", org_name: "Iowa City Zen Center",
    title: "Morning Zazen",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    time: { h: 7, m: 0 }, duration_min: 60,
    address: "1025 E Fairchild St", city: "Iowa City", state: "IA", neighborhood: "Near East Side",
    lat: 41.6674, lng: -91.5240, tradition: "zen", location_type: "hybrid",
    notes: "Weekday Morning Zazen (7:00–8:00am CT) at Iowa City Zen Center, 1025 E Fairchild St, Iowa City IA 52245. In-person + Zoom hybrid. Soto Zen; teacher Rev. Daiken Nelson Roshi. Open to all; drop-in welcome. iowacityzencenter.org.",
    source_url: "https://www.iowacityzencenter.org", event_url: "https://iowacityzencenter.org/schedule/",
  },

  // Iowa City Zen Center — Tuesday evening zazen. 7pm hybrid.
  {
    org_id: "iowa_city_zen", org_name: "Iowa City Zen Center",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "1025 E Fairchild St", city: "Iowa City", state: "IA", neighborhood: "Near East Side",
    lat: 41.6674, lng: -91.5240, tradition: "zen", location_type: "hybrid",
    notes: "Tuesday Evening Zazen (7:00–8:00pm CT) at Iowa City Zen Center, 1025 E Fairchild St, Iowa City IA 52245. Beginning meditation instruction offered at 6:30pm. In-person + Zoom hybrid. Soto Zen. Open to all; drop-in welcome. iowacityzencenter.org.",
    source_url: "https://www.iowacityzencenter.org", event_url: "https://iowacityzencenter.org/schedule/",
  },

  // Iowa City Zen Center — Sunday morning zazen. 9am hybrid.
  {
    org_id: "iowa_city_zen", org_name: "Iowa City Zen Center",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "1025 E Fairchild St", city: "Iowa City", state: "IA", neighborhood: "Near East Side",
    lat: 41.6674, lng: -91.5240, tradition: "zen", location_type: "hybrid",
    notes: "Sunday Morning Zazen (9:00–10:00am CT) at Iowa City Zen Center, 1025 E Fairchild St, Iowa City IA 52245. Beginning instruction at 8:30am. Dharma talk at 10am on 2nd and 4th Sundays. In-person + Zoom hybrid. Soto Zen; teacher Rev. Daiken Nelson Roshi. Open to all; drop-in welcome. iowacityzencenter.org.",
    source_url: "https://www.iowacityzencenter.org", event_url: "https://iowacityzencenter.org/schedule/",
  },

  // Garchen Mila Buddhist Center — Drikung Kagyu / Garchen Rinpoche lineage
  // 209 E Washington St Suite 200 (The Paul Helen Building), Iowa City IA 52240
  // Sun 10–11:15am in-person · milarepaiowa.org
  {
    org_id: "garchen_mila_iowa_city", org_name: "Garchen Mila Buddhist Center",
    title: "Sunday Dharma Practice",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 75,
    address: "209 E Washington St Suite 200", city: "Iowa City", state: "IA", neighborhood: "Downtown Iowa City",
    lat: 41.6601, lng: -91.5351, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Dharma Practice (10:00–11:15am CT) at Garchen Mila Buddhist Center, The Paul Helen Building, 209 E Washington St Suite 200, Iowa City IA 52240. Tibetan Vajrayana in the Drikung Kagyu lineage of Garchen Rinpoche. Practice includes dharma reading (rotating: Shantideva's Way of the Bodhisattva, 37 Practices of a Bodhisattva, Kuntuzangpo prayer), silent contemplation, and guided compassion meditation with 'Om Ah Hung' mantra. Drop-in; freely offered. sangha@milarepaiowa.org. milarepaiowa.org.",
    source_url: "https://milarepaiowa.org", event_url: "https://milarepaiowa.org/events2/",
  },

  // ── Sioux Falls, SD — Phase 3 (heartbeat 118) ─────────────────────────────
  // Chua Ky Vien — Vietnamese Mahayana · 2601 S Marion Rd, Sioux Falls SD 57106
  // Sunday 10:00am–1:00pm service (meditation, chanting, dharma talk)
  {
    org_id: "chua_ky_vien", org_name: "Chua Ky Vien",
    title: "Sunday Service",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 90,
    address: "2601 S Marion Rd", city: "Sioux Falls", state: "SD", neighborhood: "South Sioux Falls",
    lat: 43.5003, lng: -96.7654, tradition: "other", location_type: "in-person",
    notes: "Sunday Service (10:00am–1:00pm CT) at Chua Ky Vien (Wonderful Garden Buddhist Meditation Center), 2601 S Marion Rd, Sioux Falls SD 57106. Vietnamese Mahayana / Pure Land tradition. Includes chanting, prayers, seated and walking meditation, and dharma talks in English. Abbot: Venerable Thich Minh Tong. Open to all; dana-based. thichminhdieu@gmail.com.",
    source_url: "https://chuakyvien.wordpress.com", event_url: "https://chuakyvien.wordpress.com/53-2/",
  },

  // ── Rapid City, SD — Phase 3 (heartbeat 118) ──────────────────────────────
  // Laughing Teabowl Zendo — Soto Zen · 3326 Harmony Lane, Rapid City SD 57702
  // Tue 7–9pm + Sun 9–10:30am · contact (605) 341-6378
  {
    org_id: "laughing_teabowl_zendo", org_name: "Laughing Teabowl Zendo",
    title: "Tuesday Evening Zazen",
    days: ["Tuesday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "3326 Harmony Lane", city: "Rapid City", state: "SD", neighborhood: "Rapid City",
    lat: 44.0720, lng: -103.2590, tradition: "zen", location_type: "in-person",
    notes: "Tuesday Evening Zazen (7:00–9:00pm MT) at Laughing Teabowl Zendo, 3326 Harmony Lane, Rapid City SD 57702. Soto Zen; includes zazen and dharma discussion. Lay-led community in the Black Hills region. Open to all; drop-in welcome. (605) 341-6378.",
    source_url: null, event_url: null,
  },
  {
    org_id: "laughing_teabowl_zendo", org_name: "Laughing Teabowl Zendo",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "3326 Harmony Lane", city: "Rapid City", state: "SD", neighborhood: "Rapid City",
    lat: 44.0720, lng: -103.2590, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Zazen (9:00–10:30am MT) at Laughing Teabowl Zendo, 3326 Harmony Lane, Rapid City SD 57702. Soto Zen; includes zazen and dokusan. Lay-led community in the Black Hills region. Open to all; drop-in welcome. (605) 341-6378.",
    source_url: null, event_url: null,
  },

  // ── New Hampshire — Phase 3 (heartbeat 119) ────────────────────────────────
  // Aryaloka Buddhist Center — Triratna · 14 Heartwood Circle, Newmarket NH 03857
  // Tue 6:45–8:45pm weekly Friends' Evening · aryaloka.org
  {
    org_id: "aryaloka", org_name: "Aryaloka Buddhist Center",
    title: "Tuesday Friends' Evening",
    days: ["Tuesday"], time: { h: 18, m: 45 }, duration_min: 120,
    address: "14 Heartwood Circle", city: "Newmarket", state: "NH", neighborhood: "Newmarket, NH Seacoast",
    lat: 43.0794, lng: -70.9431, tradition: "other", location_type: "in-person",
    notes: "Tuesday Friends' Evening (6:45–8:45pm ET) at Aryaloka Buddhist Center, 14 Heartwood Circle, Newmarket NH 03857. Triratna Buddhist Community (formerly Friends of the Western Buddhist Order). Doors open 6:45pm; sit begins 7:00pm. Includes guided meditation, dharma discussion, and community tea. Open to all; no experience needed. Flagship Triratna center for New England. (603) 659-5456. aryaloka.org.",
    source_url: "https://www.aryaloka.org", event_url: "https://aryaloka.org/ongoing-events",
  },

  // Portsmouth Buddhist Center — Triratna · 875 Islington St, Portsmouth NH 03801
  // Sun 10:00–11:45am Sunday Gathering · portsmouthbuddhistcenter.com
  {
    org_id: "portsmouth_buddhist_center", org_name: "Portsmouth Buddhist Center",
    title: "Sunday Gathering",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 105,
    address: "875 Islington Street", city: "Portsmouth", state: "NH", neighborhood: "Portsmouth Seacoast",
    lat: 43.0717, lng: -70.7861, tradition: "other", location_type: "hybrid",
    notes: "Sunday Gathering (10:00–11:45am ET) at Portsmouth Buddhist Center, 875 Islington Street (Gateway Taiji Studio), Portsmouth NH 03801. Triratna Buddhist Community. Guided meditation, dharma talk or reading, open discussion. Hybrid: in-person + Zoom option. All backgrounds welcome; drop-in. Sister center to Aryaloka Buddhist Center (Newmarket). (603) 617-2285. portsmouthbuddhistcenter.com.",
    source_url: "https://www.portsmouthbuddhistcenter.com", event_url: "https://www.portsmouthbuddhistcenter.com",
  },

  // Monadnock Mindfulness Practice Center — Keene NH 03431
  // Mon 6:30pm + Wed 6pm + Thu 8am + Fri 5:30pm · mindfulnesskeene.org
  {
    org_id: "monadnock_mindfulness", org_name: "Monadnock Mindfulness Practice Center",
    title: "Monday Evening Sit",
    days: ["Monday"], time: { h: 18, m: 30 }, duration_min: 60,
    address: "103 Roxbury Street, Suite 301", city: "Keene", state: "NH", neighborhood: "Downtown Keene",
    lat: 42.9367, lng: -72.2787, tradition: "other", location_type: "hybrid",
    notes: "Monday Evening Sit (6:30–7:30pm ET) at Monadnock Mindfulness Practice Center, 103 Roxbury Street Suite 301, Keene NH 03431. Guided meditation and discussion; hybrid in-person + Zoom. Founded 2002; by donation. (603) 876-9318. mindfulnesskeene.org.",
    source_url: "https://mindfulnesskeene.org", event_url: "https://mindfulnesskeene.org",
  },
  {
    org_id: "monadnock_mindfulness", org_name: "Monadnock Mindfulness Practice Center",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "103 Roxbury Street, Suite 301", city: "Keene", state: "NH", neighborhood: "Downtown Keene",
    lat: 42.9367, lng: -72.2787, tradition: "other", location_type: "in-person",
    notes: "Wednesday Evening Sit (6:00–7:30pm ET) at Monadnock Mindfulness Practice Center, 103 Roxbury Street Suite 301, Keene NH 03431. Plum Village / Thich Nhat Hanh tradition: walking meditation, sitting, dharma sharing. In-person. Founded 2002; by donation. (603) 876-9318. mindfulnesskeene.org.",
    source_url: "https://mindfulnesskeene.org", event_url: "https://mindfulnesskeene.org",
  },
  {
    org_id: "monadnock_mindfulness", org_name: "Monadnock Mindfulness Practice Center",
    title: "Thursday Morning Sit",
    days: ["Thursday"], time: { h: 8, m: 0 }, duration_min: 60,
    address: "103 Roxbury Street, Suite 301", city: "Keene", state: "NH", neighborhood: "Downtown Keene",
    lat: 42.9367, lng: -72.2787, tradition: "other", location_type: "in-person",
    notes: "Thursday Morning Sit (8:00–9:00am ET) at Monadnock Mindfulness Practice Center, 103 Roxbury Street Suite 301, Keene NH 03431. Silent and guided sitting meditation. In-person. Founded 2002; by donation. (603) 876-9318. mindfulnesskeene.org.",
    source_url: "https://mindfulnesskeene.org", event_url: "https://mindfulnesskeene.org",
  },
  {
    org_id: "monadnock_mindfulness", org_name: "Monadnock Mindfulness Practice Center",
    title: "Friday Evening Meditation & Movement",
    days: ["Friday"], time: { h: 17, m: 30 }, duration_min: 60,
    address: "103 Roxbury Street, Suite 301", city: "Keene", state: "NH", neighborhood: "Downtown Keene",
    lat: 42.9367, lng: -72.2787, tradition: "other", location_type: "hybrid",
    notes: "Friday Evening Meditation & Movement (5:30–6:30pm ET) at Monadnock Mindfulness Practice Center, 103 Roxbury Street Suite 301, Keene NH 03431. Gentle movement and sitting practice. Hybrid in-person + Zoom. Founded 2002; by donation. (603) 876-9318. mindfulnesskeene.org.",
    source_url: "https://mindfulnesskeene.org", event_url: "https://mindfulnesskeene.org",
  },

  // Valley Insight Meditation Society — Theravada · 14 Green St, Lebanon NH 03766
  // Thu 11:00am–12:30pm in-person · valleyinsight.org
  {
    org_id: "valley_insight_nh", org_name: "Valley Insight Meditation Society",
    title: "Thursday Insight Sit",
    days: ["Thursday"], time: { h: 11, m: 0 }, duration_min: 90,
    address: "14 Green Street", city: "Lebanon", state: "NH", neighborhood: "Lebanon, Upper Valley NH",
    lat: 43.6424, lng: -72.2524, tradition: "theravada", location_type: "hybrid",
    notes: "Thursday Insight Sit (11:00am–12:30pm ET) at Valley Insight Meditation Society, 14 Green Street, Lebanon NH 03766. Theravada / Vipassana tradition; teacher-led. Guided meditation, dharma talk, small-group discussion. Hybrid: in-person at Lebanon NH + Zoom. Aligned with IMS and Spirit Rock. Open to all experience levels; dana-based. (802) 649-7085. greetingsfromvalleyinsight@gmail.com. valleyinsight.org.",
    source_url: "https://valleyinsight.org", event_url: "https://valleyinsight.org",
  },

  // Oxbow Zen Sangha — Vermont Zen Center affiliate · 11 Oxbow Pond Rd, Canterbury NH 03224
  // Sun 8:00–9:30am + Thu 5:30–6:40pm · oxbowzen.org
  {
    org_id: "oxbow_zen_nh", org_name: "Oxbow Zen Sangha",
    title: "Sunday Morning Practice",
    days: ["Sunday"], time: { h: 8, m: 0 }, duration_min: 90,
    address: "11 Oxbow Pond Road", city: "Canterbury", state: "NH", neighborhood: "Canterbury, NH (north of Concord)",
    lat: 43.3647, lng: -71.5656, tradition: "zen", location_type: "in-person",
    notes: "Sunday Morning Practice (8:00–9:30am ET) at Oxbow Zen Sangha, 11 Oxbow Pond Road, Canterbury NH 03224. Vermont Zen Center affiliate (Kapleau / Kjolhede lineage). Zazen, kinhin, liturgy, and dharma discussion. All levels welcome; drop-in. oxbowzensangha@gmail.com. oxbowzen.org.",
    source_url: "https://oxbowzen.org", event_url: "https://oxbowzen.org/schedule/",
  },
  {
    org_id: "oxbow_zen_nh", org_name: "Oxbow Zen Sangha",
    title: "Thursday Evening Zazen",
    days: ["Thursday"], time: { h: 17, m: 30 }, duration_min: 70,
    address: "11 Oxbow Pond Road", city: "Canterbury", state: "NH", neighborhood: "Canterbury, NH (north of Concord)",
    lat: 43.3647, lng: -71.5656, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Zazen (5:30–6:40pm ET) at Oxbow Zen Sangha, 11 Oxbow Pond Road, Canterbury NH 03224. Vermont Zen Center affiliate. Zazen and kinhin. Drop-in welcome. oxbowzensangha@gmail.com. oxbowzen.org.",
    source_url: "https://oxbowzen.org", event_url: "https://oxbowzen.org/schedule/",
  },
  // Wed 7–8pm weekly · Nashua Buddhist Meditation Group (Shambhala) · UU Church Nashua
  {
    org_id: "nashua_buddhist_meditation", org_name: "Nashua Buddhist Meditation Group",
    title: "Wednesday Evening Meditation",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "58 Lowell Street", city: "Nashua", state: "NH", neighborhood: "Downtown Nashua",
    lat: 42.7609, lng: -71.4673, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesday Evening Meditation (7:00–8:00pm ET) at the UU Church of Nashua, 58 Lowell Street, Nashua NH 03061. Nashua Buddhist Meditation Group — Shambhala lineage, shamatha practice. Alternates weekly between a full hour of silent sitting and a session with talk + meditation. All silent meditation traditions welcome; free instruction available. meditatenashua@gmail.com. nashuameditator.org.",
    source_url: "https://nashuameditator.org", event_url: "https://nashuameditator.org",
  },
  // Wed 6–7:30pm in-person · Wonderwell Mountain Refuge (Kagyu/NDF)
  {
    org_id: "wonderwell_mountain_refuge", org_name: "Wonderwell Mountain Refuge",
    title: "Wednesdays @ Wonderwell",
    days: ["Wednesday"], time: { h: 18, m: 0 }, duration_min: 90,
    address: "253 Philbrick Hill Road", city: "Springfield", state: "NH", neighborhood: "Springfield, NH (Lake Sunapee region)",
    lat: 43.4747, lng: -72.0043, tradition: "tibetan", location_type: "in-person",
    notes: "Wednesdays @ Wonderwell (6:00–7:30pm ET) at Wonderwell Mountain Refuge, 253 Philbrick Hill Road, Springfield NH 03284. Natural Dharma Fellowship — Kagyu Tibetan Buddhist lineage (Lama Willa Blythe Baker). Weekly in-person guided meditation and teachings, alternating between NDF teachers and peer-led sessions. All levels welcome. (603) 763-0204. naturaldharma.org.",
    source_url: "https://naturaldharma.org", event_url: "https://naturaldharma.org/weekly-practice/",
  },
  // Sun 10am–noon hybrid · Wonderwell Mountain Refuge Dharma Sundays
  {
    org_id: "wonderwell_mountain_refuge", org_name: "Wonderwell Mountain Refuge",
    title: "Dharma Sundays",
    days: ["Sunday"], time: { h: 10, m: 0 }, duration_min: 120,
    address: "253 Philbrick Hill Road", city: "Springfield", state: "NH", neighborhood: "Springfield, NH (Lake Sunapee region)",
    lat: 43.4747, lng: -72.0043, tradition: "tibetan", location_type: "hybrid",
    notes: "Dharma Sundays (10:00am–noon ET) at Wonderwell Mountain Refuge, 253 Philbrick Hill Road, Springfield NH 03284. Natural Dharma Fellowship — Kagyu Tibetan Buddhist lineage. Hybrid in-person + online. Guided meditation, dharma teaching, and practice. All levels welcome. (603) 763-0204. naturaldharma.org.",
    source_url: "https://naturaldharma.org", event_url: "https://naturaldharma.org/weekly-practice/",
  },
  // Sun 9–10am Zoom · Granite State Sangha (Nyingma/Kagyu, Concord area)
  {
    org_id: "granite_state_sangha", org_name: "Granite State Sangha",
    title: "Sunday Morning Practice",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 60,
    address: "Concord, NH", city: "Concord", state: "NH", neighborhood: "Concord, NH",
    lat: 43.2081, lng: -71.5376, tradition: "tibetan", location_type: "online",
    notes: "Sunday Morning Practice (9:00–10:00am ET) via Zoom with Granite State Sangha, Concord NH. Tibetan Buddhist practice group in the Nyingma and Kagyu traditions. Lama Rod Owens joins monthly to lead meditation and teachings. Open to all levels. facebook.com/GraniteStateSangha.",
    source_url: "https://www.granitestatesangha.com", event_url: "https://www.facebook.com/GraniteStateSangha",
  },
  // Wyoming Phase 3 — Teton Sangha (Jackson) + Snowflake Sangha (Jackson)
  {
    org_id: "teton_sangha", org_name: "Teton Sangha",
    title: "Monday Evening Sit",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "150 E Hansen Ave", city: "Jackson", state: "WY", neighborhood: "Jackson (Jackson Hole)",
    lat: 43.4799, lng: -110.7626, tradition: "theravada", location_type: "in-person",
    notes: "Monday Evening Sit (7:00–8:00pm MT) at HOME YOGA (150 E Hansen Ave), Jackson WY. Vipassana / Spirit Rock lineage. 1st and 3rd Mondays: 30-min sit followed by dharma talk and discussion. Other Mondays: 30-min silent sitting. Free / dana. Drop-in welcome. tetonsangha.org.",
    source_url: "https://www.tetonsangha.org", event_url: "https://www.tetonsangha.org/calendar/",
  },
  {
    org_id: "snowflake_sangha_jackson", org_name: "Snowflake Sangha",
    title: "Thursday Evening Sit",
    days: ["Thursday"], time: { h: 18, m: 0 }, duration_min: 60,
    address: "170 N Glenwood St", city: "Jackson", state: "WY", neighborhood: "Jackson (Jackson Hole)",
    lat: 43.4789, lng: -110.7638, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Sit (6:00–7:00pm MT) at Hansen Hall, St. John's Episcopal Church (170 N Glenwood St), Jackson WY. Plum Village / Thich Nhat Hanh lineage. Sitting and walking meditation plus reading and discussion. Free, open to all. snowflakesangha.org.",
    source_url: "https://www.snowflakesangha.org", event_url: "https://www.snowflakesangha.org",
  },
  // West Virginia Phase 3 — Morgantown Buddhist Meditation Group (3 sits) + The Mindfulness Tree Charleston (1 sit)
  {
    org_id: "morgantown_buddhist_meditation", org_name: "Morgantown Buddhist Meditation Group",
    title: "Wednesday Evening Practice",
    days: ["Wednesday"], time: { h: 17, m: 45 }, duration_min: 60,
    address: "429 Warrick St", city: "Morgantown", state: "WV", neighborhood: "WVU Area",
    lat: 39.6355, lng: -79.9557, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Practice (5:45–6:45pm ET) at UU Fellowship, 429 Warrick St, Morgantown WV. Korean Zen + Kagyu/Nyingma Tibetan. Teachers: Pahok Jon Reed (Korean Zen, Kwan Um lineage) + Bhaddaka Rodger Dotson (Tibetan, Traleg Rinpoche lineage). Drop-in welcome; free. morgantownbuddhism.wixsite.com/morgantownmeditation.",
    source_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation", event_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation",
  },
  {
    org_id: "morgantown_buddhist_meditation", org_name: "Morgantown Buddhist Meditation Group",
    title: "Thursday Study Group",
    days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "648 E Brockway Ave", city: "Morgantown", state: "WV", neighborhood: "WVU Area",
    lat: 39.6355, lng: -79.9557, tradition: "zen", location_type: "in-person",
    notes: "Thursday Study Group (7:00–8:30pm ET) at Friends Meeting House, 648 E. Brockway Ave, Morgantown WV. Korean Zen + Kagyu/Nyingma Tibetan. Dharma study and sitting meditation. Drop-in welcome; free. morgantownbuddhism.wixsite.com/morgantownmeditation.",
    source_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation", event_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation",
  },
  {
    org_id: "morgantown_buddhist_meditation", org_name: "Morgantown Buddhist Meditation Group",
    title: "3rd Saturday Half-Day Retreat",
    week_of_month: 3, days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 180,
    address: "429 Warrick St", city: "Morgantown", state: "WV", neighborhood: "WVU Area",
    lat: 39.6355, lng: -79.9557, tradition: "zen", location_type: "in-person",
    notes: "3rd Saturday Half-Day Retreat (9:00am–noon ET) at UU Fellowship, 429 Warrick St, Morgantown WV. Korean Zen + Kagyu/Nyingma Tibetan. Alternates sitting practice, outdoor walking practice, and tea breaks. Drop-in welcome; free. morgantownbuddhism.wixsite.com/morgantownmeditation.",
    source_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation", event_url: "https://morgantownbuddhism.wixsite.com/morgantownmeditation",
  },
  {
    org_id: "mindfulness_tree_charleston", org_name: "The Mindfulness Tree",
    title: "Tuesday Morning Sit",
    days: ["Tuesday"], time: { h: 10, m: 0 }, duration_min: 60,
    address: "1600 Kanawha Blvd E", city: "Charleston", state: "WV", neighborhood: "Kanawha City",
    lat: 38.3493, lng: -81.6224, tradition: "zen", location_type: "hybrid",
    notes: "Tuesday Morning Sit (10:00–11:00am ET) at Trinity Evangelical Lutheran Church, 1600 Kanawha Blvd E, Charleston WV. In-person + Zoom. Plum Village / Thich Nhat Hanh tradition. Format: inviting the bell, seated meditation, walking meditation, dharma talk, dharma sharing. Free, open to all. themindfulnesstree.life.",
    source_url: "https://themindfulnesstree.life", event_url: "https://themindfulnesstree.life",
  },
  // ---- Delaware (Phase 3, heartbeat 123) ----
  {
    org_id: "dvzc", org_name: "Delaware Valley Zen Center",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 18, m: 30 }, duration_min: 90,
    address: "300 E Main St", city: "Newark", state: "DE", neighborhood: "Downtown Newark",
    lat: 39.6837, lng: -75.7497, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Sit (6:30–8:00pm ET) at New Ark United Church of Christ, 300 E Main St, Newark DE. Kwan Um School of Zen. Format: chanting, two 25-min sitting periods, 10-min walking meditation. 3rd Wednesday includes kong-an interviews via Zoom; 4th Wednesday offers newcomer instruction at 5:30pm. Free, drop-in welcome. dvzc.com.",
    source_url: "https://dvzc.com", event_url: "https://dvzc.com",
  },
  {
    org_id: "imc_lewes", org_name: "Insight Meditation Community of Lewes",
    title: "Monday Meditation Sit",
    week_of_month: [2, 4], days: ["Monday"], time: { h: 16, m: 0 }, duration_min: 90,
    address: "211 Mulberry St", city: "Lewes", state: "DE", neighborhood: "Lewes (Sussex County)",
    lat: 38.7748, lng: -75.1397, tradition: "theravada", location_type: "hybrid",
    notes: "Monday Meditation Sit (4:00–5:30pm ET) at St. Peter's Community Hall, 211 Mulberry St, Lewes DE. 2nd and 4th Mondays. In-person + Zoom. Insight Meditation / Vipassana tradition. Silent sitting + guided meditation + discussion. Free, open to all levels. info@imc-lewes.org. imc-lewes.org.",
    source_url: "https://imc-lewes.org", event_url: "https://imc-lewes.org",
  },
  {
    org_id: "imc_lewes", org_name: "Insight Meditation Community of Lewes",
    title: "Dharma Study Group",
    week_of_month: [1, 3], days: ["Monday"], time: { h: 17, m: 0 }, duration_min: 60,
    address: "211 Mulberry St", city: "Lewes", state: "DE", neighborhood: "Lewes (Sussex County)",
    lat: 38.7748, lng: -75.1397, tradition: "theravada", location_type: "hybrid",
    notes: "Dharma Study Group (5:00–6:00pm ET) at St. Peter's Community Hall, 211 Mulberry St, Lewes DE. 1st and 3rd Mondays. In-person + Zoom. Insight Meditation tradition. Reading and discussion of dharma texts. Free, open to all. info@imc-lewes.org. imc-lewes.org.",
    source_url: "https://imc-lewes.org", event_url: "https://imc-lewes.org",
  },
  {
    org_id: "open_heart_zen_wilmington", org_name: "Open Heart Zen Sangha",
    title: "Wednesday Evening Zazen",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "730 Halstead Rd", city: "Wilmington", state: "DE", neighborhood: "Sharpley / North Wilmington",
    lat: 39.7447, lng: -75.5597, tradition: "zen", location_type: "online",
    notes: "Wednesday Evening Zazen (7:00–8:30pm ET) via Zoom. Open Heart Zen Sangha, Wilmington DE area. Format: zazen (sitting) + dharma talk + discussion. Last Wednesday is an open discussion. Contact openheartzen@gmail.com for Zoom link. Free, open to all. openheartzen.org.",
    source_url: "https://www.openheartzen.org", event_url: "https://www.openheartzen.org",
  },
  // ---- Connecticut expansion (Phase 3, heartbeat 124) ----
  {
    org_id: "white_lotus_haven_zen", org_name: "White Lotus Haven Zen",
    title: "Sunday Zen Practice Service",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 120,
    address: "50 Depot Street", city: "Collinsville", state: "CT", neighborhood: "Collinsville (Canton, Hartford County)",
    lat: 41.8138, lng: -72.9208, tradition: "zen", location_type: "in-person",
    notes: "Sunday Zen Practice Service (9:00–11:00am ET) at White Lotus Haven Zen, Historic Axe Factory, 50 Depot St, Collinsville CT. Korean Seon Buddhism, Abbot Venerable Shim Bo. Forms include chanting, bowing, sitting, and walking meditation. Newcomers arrive 8:30am for introduction. Donation basis; open to all. wlhz.org.",
    source_url: "https://wlhz.org", event_url: "https://wlhz.org",
  },
  {
    org_id: "diamond_way_naugatuck", org_name: "Diamond Way Buddhist Center Connecticut",
    title: "Saturday Evening Meditation",
    days: ["Saturday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "69 Village Circle", city: "Naugatuck", state: "CT", neighborhood: "Naugatuck (New Haven County)",
    lat: 41.4895, lng: -73.0529, tradition: "tibetan", location_type: "in-person",
    notes: "Saturday Evening Meditation, Dharma Study & Discussion at Diamond Way Buddhist Center CT, 69 Village Circle, Naugatuck CT. Karma Kagyu lineage, Lama Ole Nydahl. Open to beginners and experienced practitioners. Contact (203) 729-5779 for current start time. diamondway.org/connecticut/.",
    source_url: "https://www.diamondway.org/connecticut/", event_url: "https://www.diamondway.org/connecticut/",
  },
  {
    org_id: "harmony_sangha_easton", org_name: "Harmony Sangha",
    title: "Third Thursday In-Person Sit",
    week_of_month: [3], days: ["Thursday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "59 Church Road", city: "Easton", state: "CT", neighborhood: "Easton (Fairfield County)",
    lat: 41.2545, lng: -73.3022, tradition: "zen", location_type: "in-person",
    notes: "Third Thursday In-Person Sit (7:00–8:30pm ET) at Christ Church (Episcopal), 59 Church Rd, Easton CT. Harmony Sangha, Connecticut Community of Mindful Living in the Plum Village / Thich Nhat Hanh tradition. Free, open to all. Bruce Nichols (203) 242-6713. harmonysangha.org.",
    source_url: "https://harmonysangha.org", event_url: "https://harmonysangha.org",
  },
  // ---- Connecticut expansion (Phase 3, heartbeat 126) ----
  {
    org_id: "moon_on_water", org_name: "Moon On Water Meditation Group",
    title: "Monday Evening Meditation",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "14 Bostwick Street", city: "Lakeville", state: "CT", neighborhood: "Lakeville (Litchfield County)",
    lat: 41.9507, lng: -73.4303, tradition: "tibetan", location_type: "in-person",
    notes: "Monday Evening Meditation at 14 Bostwick Street, Lakeville CT. Moon On Water Meditation Group: Tibetan Dzogchen practice, affiliated with Rangrig Yeshe, Shyalpa Rinpoche. RSVP required before first visit: (860) 307-3666 or dancingmoon1@gmail.com. No fee; donations welcome. moononwater.org.",
    source_url: "http://www.moononwater.org", event_url: "http://www.moononwater.org",
  },
  // ---- Connecticut expansion (Phase 3, heartbeat 125) ----
  {
    org_id: "woodbury_sangha", org_name: "Woodbury Sangha",
    title: "Wednesday Evening Sit",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "122 South Pomperaug Avenue", city: "Woodbury", state: "CT", neighborhood: "Woodbury (Litchfield County)",
    lat: 41.5490, lng: -73.2096, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Evening Sit (7:00–8:30pm ET) at MUUS (Mattatuck Unitarian Universalist Society), 122 South Pomperaug Avenue, Woodbury CT. Woodbury Sangha, Order of Interbeing / Plum Village / Thich Nhat Hanh tradition. Format: 30 min sitting, sutra reading, recorded dharma talk, dharma discussion. First Wednesday includes Five Mindfulness Trainings recitation. Drop-in welcome; free. Contact: Charles Batchelder (203) 405-2576. woodburysangha.org.",
    source_url: "https://www.woodburysangha.org", event_url: "https://www.woodburysangha.org",
  },
  {
    org_id: "dharma_flower_ct", org_name: "Dharma Flower Sangha",
    title: "Thursday Evening Meditation",
    days: ["Thursday"], time: { h: 19, m: 30 }, duration_min: 90,
    address: "85 Prospect Street", city: "Vernon", state: "CT", neighborhood: "Vernon-Rockville (Tolland County)",
    lat: 41.8291, lng: -72.4647, tradition: "zen", location_type: "in-person",
    notes: "Thursday Evening Meditation (7:30–9:00pm ET) at Phap Hoa Buddhist Temple, 85 Prospect Street, Vernon CT. Dharma Flower Sangha: sitting and walking meditation in the Plum Village / Thich Nhat Hanh tradition. Drop-in welcome; no experience required; free (donations appreciated). Cushions and chairs provided. @dharmaflowerct on Instagram. dharmaflowerct.com.",
    source_url: "https://dharmaflowerct.com", event_url: "https://dharmaflowerct.com",
  },
  // ---- Connecticut — New Haven additions (heartbeat 129) ----
  {
    org_id: "elm_community_insight", org_name: "Elm Community Insight",
    title: "Saturday Morning Sit",
    days: ["Saturday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "133 Elm Street", city: "New Haven", state: "CT", neighborhood: "Downtown New Haven",
    lat: 41.3077, lng: -72.9312, tradition: "theravada", location_type: "in-person",
    notes: "Saturday Morning Sit (10:30 AM–12:00 PM) at New Haven Free Public Library, 133 Elm Street (Ives Main Branch, Phillip Marrett Room). Elm Community Insight (ECI): guided sitting meditation and discussion in the Theravada / Insight Meditation tradition. Open to adults 19+; drop-in welcome; no experience required; free. elmcommunityinsight.org.",
    source_url: "https://www.elmcommunityinsight.org", event_url: "https://www.elmcommunityinsight.org",
  },
  {
    org_id: "elm_city_zen", org_name: "Elm City Zen",
    title: "Wednesday Morning Zazen",
    days: ["Wednesday"], time: { h: 7, m: 30 }, duration_min: 60,
    address: "305 St. Ronan Street", city: "New Haven", state: "CT", neighborhood: "East Rock, New Haven",
    lat: 41.3230, lng: -72.9245, tradition: "zen", location_type: "in-person",
    notes: "Wednesday Morning Zazen (7:30–8:30 AM) at Bethesda Lutheran Church, 305 St. Ronan Street, New Haven CT (East Rock). Elm City Zen: seated Zen meditation (zazen) and kinhin (walking meditation). Non-dogmatic, non-sectarian Zen. Walk-ins welcome; no experience required; free. elmcityzen.com.",
    source_url: "https://elmcityzen.com", event_url: "https://elmcityzen.com",
  },
  // ---- Princeton / Central NJ expansion (Phase 3, heartbeat 127) ----
  {
    org_id: "princeton_insight_meditation", org_name: "Princeton Insight Meditation",
    title: "Monday Sitting Group",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "291 Witherspoon Street", city: "Princeton", state: "NJ", neighborhood: "Princeton (Fellowship in Prayer)",
    lat: 40.3604, lng: -74.6560, tradition: "vipassana", location_type: "hybrid",
    notes: "Monday Sitting Group (7:00–9:00pm ET) at Fellowship in Prayer, 291 Witherspoon St, Princeton NJ. Princeton Insight Meditation: 30-min guided meditation, 30-min sit, dharma discussion. Drop-ins welcome; no registration required. Vipassana / Insight Meditation lineage. Free (dana). princetoninsightmeditation.org.",
    source_url: "https://princetoninsightmeditation.org", event_url: "https://princetoninsightmeditation.org",
  },
  {
    org_id: "princeton_insight_meditation", org_name: "Princeton Insight Meditation",
    title: "Sunday Dharma Study Group",
    days: ["Sunday"], time: { h: 15, m: 0 }, duration_min: 120,
    address: "291 Witherspoon Street", city: "Princeton", state: "NJ", neighborhood: "Princeton (Fellowship in Prayer)",
    lat: 40.3604, lng: -74.6560, tradition: "vipassana", location_type: "hybrid",
    notes: "Sunday Dharma Study Group (3:00–5:00pm ET) at Fellowship in Prayer, 291 Witherspoon St, Princeton NJ. Princeton Insight Meditation: sitting meditation + dharma readings and discussion. Hybrid in-person + Zoom. All levels welcome; drop-in. Free (dana). princetoninsightmeditation.org.",
    source_url: "https://princetoninsightmeditation.org", event_url: "https://princetoninsightmeditation.org",
  },
  {
    org_id: "princeton_zen_group", org_name: "Princeton Area Zen Group",
    title: "Sunday Evening Zazen",
    days: ["Sunday"], time: { h: 19, m: 0 }, duration_min: 120,
    address: "291 Witherspoon Street", city: "Princeton", state: "NJ", neighborhood: "Princeton (Fellowship in Prayer)",
    lat: 40.3604, lng: -74.6560, tradition: "zen", location_type: "in-person",
    notes: "Sunday Evening Zazen (7:00–9:00pm ET) at Fellowship in Prayer, 291 Witherspoon St, Princeton NJ. Princeton Area Zen Group: Grassroots Zen, unaffiliated, founded 1991 by Manfred Steger and Perle Besserman. Newcomers arrive 6:30pm for introduction to forms (chanting, sitting, walking). Open to all; free. princetonzengroup.org.",
    source_url: "http://www.princetonzengroup.org", event_url: "http://www.princetonzengroup.org",
  },
  {
    org_id: "cold_mountain_zen", org_name: "Cold Mountain Zen",
    title: "Friday Evening Sit",
    days: ["Friday"], time: { h: 19, m: 0 }, duration_min: 90,
    address: "510 George Street, Murray Hall Rm 302", city: "New Brunswick", state: "NJ", neighborhood: "Rutgers University campus",
    lat: 40.4998, lng: -74.4463, tradition: "zen", location_type: "hybrid",
    notes: "Friday Evening Sit (7:00–8:30pm ET) in Murray Hall Room 302, 510 George St, New Brunswick NJ (Rutgers campus). Cold Mountain Zen: Rinzai Zen, directed by Kankan Roshi Kurt Spellmeyer. In-person + Zoom; tea and conversation afterward. All levels welcome; beginners welcome. Free. coldmountainzen.org.",
    source_url: "https://www.coldmountainzen.org", event_url: "https://www.coldmountainzen.org",
  },
  // ---- Northern NJ + Lambertville (Phase 3, heartbeat 131) ----
  {
    org_id: "empty_bowl_zendo", org_name: "Empty Bowl Zendo",
    title: "Sunday Morning Zazen",
    days: ["Sunday"], time: { h: 9, m: 0 }, duration_min: 90,
    address: "36 South Street", city: "Morristown", state: "NJ", neighborhood: "Morristown (Church of the Redeemer)",
    lat: 40.7956, lng: -74.4795, tradition: "zen", location_type: "hybrid",
    closed: [["2026-12-20", "2027-01-02"]],
    notes: "Sunday Morning Zazen (9:00–10:30am ET). Empty Bowl Zendo, Parish House of the Church of the Redeemer, 36 South St, Morristown NJ. White Plum / Maezumi lineage lay Zen. In-person + online. No parking on church lot. Free; donations welcome. emptybowlzendo.org.",
    source_url: "https://www.emptybowlzendo.org", event_url: "https://www.emptybowlzendo.org",
  },
  {
    org_id: "empty_bowl_zendo", org_name: "Empty Bowl Zendo",
    title: "Tuesday Evening Zazen & Dharma Talk",
    days: ["Tuesday"], time: { h: 18, m: 30 }, duration_min: 100,
    address: "36 South Street", city: "Morristown", state: "NJ", neighborhood: "Morristown (Church of the Redeemer)",
    lat: 40.7956, lng: -74.4795, tradition: "zen", location_type: "hybrid",
    closed: [["2026-12-20", "2027-01-02"]],
    notes: "Tuesday Evening Zazen with dharma talk (6:30–8:10pm ET). New-student orientation usually 1st Tuesday 6:15pm. Empty Bowl Zendo, Parish House of the Church of the Redeemer, 36 South St, Morristown NJ. White Plum / Maezumi lineage lay Zen. In-person + online. No parking on church lot. Free; donations welcome. emptybowlzendo.org.",
    source_url: "https://www.emptybowlzendo.org", event_url: "https://www.emptybowlzendo.org",
  },
  {
    org_id: "dharmachakra_kadampa_nj", org_name: "Dharmachakra Kadampa Buddhist Center",
    title: "Sunday Meditation & Talk",
    days: ["Sunday"], time: { h: 11, m: 0 }, duration_min: 60,
    address: "150 Main Street, 2nd Floor", city: "Millburn", state: "NJ", neighborhood: "Millburn / Short Hills",
    lat: 40.72, lng: -74.3071, tradition: "tibetan", location_type: "in-person",
    notes: "Sunday Meditation & Talk with Gen Kelsang Chogyop (11am–12pm ET). Dharmachakra Kadampa Buddhist Center, 150 Main St 2nd Floor, Millburn NJ. New Kadampa Tradition (NKT-IKBU). Drop-in; everyone welcome; class fee or membership. meditatenj.org.",
    source_url: "https://www.meditatenj.org", event_url: "https://www.meditatenj.org/calendar",
  },
  {
    org_id: "dharmachakra_kadampa_nj", org_name: "Dharmachakra Kadampa Buddhist Center",
    title: "Meditation & Talk",
    days: ["Monday", "Thursday"], time: { h: 19, m: 0 }, duration_min: 75,
    address: "150 Main Street, 2nd Floor", city: "Millburn", state: "NJ", neighborhood: "Millburn / Short Hills",
    lat: 40.72, lng: -74.3071, tradition: "tibetan", location_type: "in-person",
    notes: "Evening Meditation & Talk (7:00–8:15pm ET). Dharmachakra Kadampa Buddhist Center, 150 Main St 2nd Floor, Millburn NJ. New Kadampa Tradition (NKT-IKBU). Drop-in; everyone welcome; class fee or membership. meditatenj.org.",
    source_url: "https://www.meditatenj.org", event_url: "https://www.meditatenj.org/calendar",
  },
  {
    org_id: "dharmachakra_kadampa_nj", org_name: "Dharmachakra Kadampa Buddhist Center",
    title: "Simply Meditate",
    days: ["Wednesday"], time: { h: 11, m: 30 }, duration_min: 30,
    address: "150 Main Street, 2nd Floor", city: "Millburn", state: "NJ", neighborhood: "Millburn / Short Hills",
    lat: 40.72, lng: -74.3071, tradition: "tibetan", location_type: "in-person",
    notes: "Simply Meditate (11:30am–12pm ET), 30-min guided meditation. Dharmachakra Kadampa Buddhist Center, 150 Main St 2nd Floor, Millburn NJ. New Kadampa Tradition (NKT-IKBU). Drop-in; everyone welcome; class fee or membership. meditatenj.org.",
    source_url: "https://www.meditatenj.org", event_url: "https://www.meditatenj.org/calendar",
  },
  {
    org_id: "dharmachakra_kadampa_nj", org_name: "Dharmachakra Kadampa Buddhist Center",
    title: "Simply Meditate",
    days: ["Saturday"], time: { h: 9, m: 0 }, duration_min: 30,
    address: "150 Main Street, 2nd Floor", city: "Millburn", state: "NJ", neighborhood: "Millburn / Short Hills",
    lat: 40.72, lng: -74.3071, tradition: "tibetan", location_type: "in-person",
    notes: "Simply Meditate (9:00–9:30am ET), 30-min guided meditation. Dharmachakra Kadampa Buddhist Center, 150 Main St 2nd Floor, Millburn NJ. New Kadampa Tradition (NKT-IKBU). Drop-in; everyone welcome; class fee or membership. meditatenj.org.",
    source_url: "https://www.meditatenj.org", event_url: "https://www.meditatenj.org/calendar",
  },
  {
    org_id: "menlha_kadampa", org_name: "Menlha Kadampa Meditation Center",
    title: "Eight Meditations for Happiness",
    days: ["Sunday"], time: { h: 10, m: 30 }, duration_min: 90,
    address: "11 Music Mountain Blvd", city: "Lambertville", state: "NJ", neighborhood: "Lambertville (Music Mountain)",
    lat: 40.3795, lng: -74.9304, tradition: "tibetan", location_type: "in-person",
    closed: [["2026-12-24", "2026-12-30"]],
    notes: "Sunday class (10:30am–12pm ET): meditation, chanted prayers, short talk, discussion. Suggested donation $15. Menlha Kadampa Meditation Center, 11 Music Mountain Blvd, Lambertville NJ (on-site parking). New Kadampa Tradition (NKT-IKBU). Drop-in, no registration; no one turned away for lack of funds. meditationinnewjersey.org.",
    source_url: "https://www.meditationinnewjersey.org", event_url: "https://www.meditationinnewjersey.org/classes",
  },
  {
    org_id: "menlha_kadampa", org_name: "Menlha Kadampa Meditation Center",
    title: "Meditations for Relaxation, a Clear Mind and a Kind Heart",
    days: ["Monday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "11 Music Mountain Blvd", city: "Lambertville", state: "NJ", neighborhood: "Lambertville (Music Mountain)",
    lat: 40.3795, lng: -74.9304, tradition: "tibetan", location_type: "in-person",
    closed: [["2026-12-24", "2026-12-30"]],
    notes: "Monday guided meditations (7–8pm ET) with Gen Kelsang Chogyop. $12 or free with membership. Menlha Kadampa Meditation Center, 11 Music Mountain Blvd, Lambertville NJ (on-site parking). New Kadampa Tradition (NKT-IKBU). Drop-in, no registration; no one turned away for lack of funds. meditationinnewjersey.org.",
    source_url: "https://www.meditationinnewjersey.org", event_url: "https://www.meditationinnewjersey.org/classes",
  },
  {
    org_id: "menlha_kadampa", org_name: "Menlha Kadampa Meditation Center",
    title: "Talk & Meditation (Tuesday Morning)",
    days: ["Tuesday"], time: { h: 9, m: 15 }, duration_min: 75,
    address: "11 Music Mountain Blvd", city: "Lambertville", state: "NJ", neighborhood: "Lambertville (Music Mountain)",
    lat: 40.3795, lng: -74.9304, tradition: "tibetan", location_type: "in-person",
    closed: [["2026-12-24", "2026-12-30"]],
    notes: "Tuesday morning talk & meditation (9:15–10:30am ET) with Gen Kelsang Chogyop. $15 or free with membership. Menlha Kadampa Meditation Center, 11 Music Mountain Blvd, Lambertville NJ (on-site parking). New Kadampa Tradition (NKT-IKBU). Drop-in, no registration; no one turned away for lack of funds. meditationinnewjersey.org.",
    source_url: "https://www.meditationinnewjersey.org", event_url: "https://www.meditationinnewjersey.org/classes",
  },
  {
    org_id: "menlha_kadampa", org_name: "Menlha Kadampa Meditation Center",
    title: "Wednesday Evening Meditation Class",
    days: ["Wednesday"], time: { h: 19, m: 0 }, duration_min: 60,
    address: "11 Music Mountain Blvd", city: "Lambertville", state: "NJ", neighborhood: "Lambertville (Music Mountain)",
    lat: 40.3795, lng: -74.9304, tradition: "tibetan", location_type: "in-person",
    closed: [["2026-12-24", "2026-12-30"]],
    notes: "Wednesday evening teaching + guided meditation (7–8pm ET). $12 or free with membership. Menlha Kadampa Meditation Center, 11 Music Mountain Blvd, Lambertville NJ (on-site parking). New Kadampa Tradition (NKT-IKBU). Drop-in, no registration; no one turned away for lack of funds. meditationinnewjersey.org.",
    source_url: "https://www.meditationinnewjersey.org", event_url: "https://www.meditationinnewjersey.org/classes",
  },
  {
    org_id: "menlha_kadampa", org_name: "Menlha Kadampa Meditation Center",
    title: "Lunchtime Meditation",
    days: ["Monday", "Wednesday", "Friday"], time: { h: 12, m: 0 }, duration_min: 30,
    address: "11 Music Mountain Blvd", city: "Lambertville", state: "NJ", neighborhood: "Lambertville (Music Mountain)",
    lat: 40.3795, lng: -74.9304, tradition: "tibetan", location_type: "in-person",
    closed: [["2026-12-24", "2026-12-30"]],
    notes: "Lunchtime Meditation (12–12:30pm ET). $5 or free with membership. Menlha Kadampa Meditation Center, 11 Music Mountain Blvd, Lambertville NJ (on-site parking). New Kadampa Tradition (NKT-IKBU). Drop-in, no registration; no one turned away for lack of funds. meditationinnewjersey.org.",
    source_url: "https://www.meditationinnewjersey.org", event_url: "https://www.meditationinnewjersey.org/classes",
  },
];

const DAY_MAP = { Sunday:0, Monday:1, Tuesday:2, Wednesday:3, Thursday:4, Friday:5, Saturday:6 };

function eventId(orgId, title, start) {
  return crypto.createHash("sha256").update(`${orgId}:${title}:${start}`).digest("hex").slice(0, 16);
}

function pad(n) { return String(n).padStart(2, "0"); }

function generateInstances(sit, days_ahead = 90) {
  const events = [];
  const today = new Date();
  today.setHours(0,0,0,0);

  for (let d = 0; d <= days_ahead; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const dow = date.getDay();

    if (!sit.days.some(day => DAY_MAP[day] === dow)) continue;

    // If specific dates provided, only generate on those dates
    if (sit.dates) {
      const dateStr = `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
      if (!sit.dates.includes(dateStr)) continue;
    }

    // Skip holiday closures: closed = [["YYYY-MM-DD", "YYYY-MM-DD"], ...] (inclusive)
    if (sit.closed) {
      const dateStr = `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
      if (sit.closed.some(([from, to]) => dateStr >= from && dateStr <= to)) {
        // Instance may already be in the DB from an earlier seed run (closure
        // announced later) — record its id so we can retract it.
        const start = new Date(date);
        start.setHours(sit.time.h, sit.time.m, 0, 0);
        const startStr = `${dateStr}T${pad(start.getHours())}:${pad(start.getMinutes())}:00`;
        CLOSED_IDS.push(eventId(sit.org_id, sit.title, startStr));
        continue;
      }
    }

    // If week_of_month provided, only generate on nth occurrence of weekday in month
    if (sit.week_of_month) {
      const occurrenceInMonth = Math.ceil(date.getDate() / 7);
      if (occurrenceInMonth !== sit.week_of_month) continue;
    }

    const start = new Date(date);
    start.setHours(sit.time.h, sit.time.m, 0, 0);

    const end = new Date(start);
    end.setMinutes(end.getMinutes() + (sit.duration_min || 60));

    const startStr = `${start.getFullYear()}-${pad(start.getMonth()+1)}-${pad(start.getDate())}T${pad(start.getHours())}:${pad(start.getMinutes())}:00`;
    const endStr   = `${end.getFullYear()}-${pad(end.getMonth()+1)}-${pad(end.getDate())}T${pad(end.getHours())}:${pad(end.getMinutes())}:00`;

    events.push({
      id:                 eventId(sit.org_id, sit.title, startStr),
      org_id:             sit.org_id,
      org_name:           sit.org_name,
      title:              sit.title,
      start_time:         startStr,
      end_time:           endStr,
      address:            sit.address,
      city:               sit.city,
      state:              sit.state,
      neighborhood:       sit.neighborhood,
      lat:                sit.lat,
      lng:                sit.lng,
      tradition:          sit.tradition,
      location_type:      sit.location_type,
      is_sit:             1,
      accessibility_notes: null,
      identity_focus:     sit.identity_focus || null,
      source:             "manual",
      source_url:         sit.source_url,
      event_url:          sit.event_url,
      last_verified:      new Date().toISOString().slice(0, 10),
      recurrence:         (sit.dates || sit.week_of_month) ? "monthly" : "weekly",
      notes:              advisoryNotes(sit, startStr.slice(0, 10)),
    });
  }
  return events;
}

// Date-scoped notices: advisories = [{ from, to, text }] (inclusive YYYY-MM-DD).
// Prepended to notes for instances in range, e.g. a temporary power outage.
function advisoryNotes(sit, dateStr) {
  const active = (sit.advisories || [])
    .filter(a => dateStr >= a.from && dateStr <= a.to)
    .map(a => `⚠️ ${a.text}`);
  const parts = [...active, sit.notes].filter(Boolean);
  return parts.length ? parts.join(" ") : null;
}

// Generate all instances (also fills CLOSED_IDS)
const CLOSED_IDS = [];
const allEvents = SITS.flatMap(s => generateInstances(s, 90));
console.log(`Generated ${allEvents.length} event instances from ${SITS.length} recurring sits`);

// POST to app in batches — gunicorn sync workers time out at 60s, so one
// 11k-event request gets killed (502). 500 events/request stays well under.
const BATCH = 500;
let upserted = 0;
for (let i = 0; i < allEvents.length; i += BATCH) {
  const batch = allEvents.slice(i, i + BATCH);
  let resp;
  for (let attempt = 1; attempt <= 3; attempt++) {
    resp = await fetch(`${APP_URL}/api/admin/events`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${INGEST_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ events: batch }),
    });
    if (resp.ok) break;
    console.error(`  batch ${i / BATCH + 1} attempt ${attempt}: ${resp.status}`);
    await Bun.sleep(5000 * attempt);
  }
  if (!resp.ok) {
    console.error(`POST failed: ${resp.status} ${await resp.text()}`);
    process.exit(1);
  }
  upserted += (await resp.json()).upserted || 0;
}
console.log(`✓ ${upserted} events upserted`);

// Retract previously-seeded instances that fall on announced closures.
if (CLOSED_IDS.length) {
  const resp = await fetch(`${APP_URL}/api/admin/events/delete`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${INGEST_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ids: CLOSED_IDS }),
  });
  if (resp.ok) console.log(`✓ ${(await resp.json()).deleted} closed-date instances retracted (${CLOSED_IDS.length} checked)`);
  else console.error(`Closure retraction failed: ${resp.status} ${await resp.text()}`);
}
