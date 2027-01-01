"""
Center registry — static metadata for all known centers.
Keyed by org_id. Serves as the source of truth for center bio pages.
"""

CENTERS = {
    "imc_berkeley": {
        "id": "imc_berkeley",
        "name": "Insight Meditation Center",
        "tradition": "theravada",
        "url": "https://www.insightmeditationcenter.org",
        "address": "1205 Hopkins St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94702",
        "neighborhood": "West Berkeley",
        "lat": 37.8789,
        "lng": -122.2865,
        "description": (
            "IMC Berkeley is a Theravada-based community offering daily sits, "
            "dharma talks, and retreats. Founded by Gil Fronsdal, the center draws "
            "from the Vipassana tradition and is known for accessible, psychologically "
            "sophisticated teachings. Drop-in sits welcome."
        ),
    },
    "ebmc": {
        "id": "ebmc",
        "name": "East Bay Meditation Center",
        "tradition": "pluralist",
        "url": "https://eastbaymeditation.org",
        "address": "285 17th St",
        "city": "Oakland",
        "state": "CA",
        "zip": "94612",
        "neighborhood": "Uptown Oakland",
        "lat": 37.8076,
        "lng": -122.2697,
        "description": (
            "EBMC is a justice-oriented, radically inclusive meditation center in "
            "downtown Oakland. Known for its many identity-centered affinity sanghas — "
            "BIPOC, LGBTQ+, trans and gender-expansive, disabled, and more — alongside "
            "general community sits. Practice is rooted in the Theravada tradition "
            "with a strong commitment to intersectionality and accessibility."
        ),
    },
    "shambhala_berkeley": {
        "id": "shambhala_berkeley",
        "name": "Berkeley Shambhala Center",
        "tradition": "tibetan",
        "url": "https://berkeley.shambhala.org",
        "address": "2288 Fulton St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94704",
        "neighborhood": "South Campus Berkeley",
        "lat": 37.8696,
        "lng": -122.2677,
        "description": (
            "Berkeley Shambhala offers sitting meditation practice in the Shambhala "
            "Buddhist tradition, which draws from Tibetan Buddhism and emphasizes "
            "meditation as a path to basic goodness. Drop-in sits and longer programs "
            "available. No prior experience required."
        ),
    },
    "empty_gate_zen": {
        "id": "empty_gate_zen",
        "name": "Empty Gate Zen Center",
        "tradition": "zen",
        "url": "https://emptygatezen.com",
        "address": "2200 Parker St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94704",
        "neighborhood": "South Berkeley",
        "lat": 37.8634,
        "lng": -122.2597,
        "description": (
            "Empty Gate Zen Center is a Korean Zen (Kwan Um School) practice community "
            "with a dense daily schedule of zazen and chanting. Known for rigorous, "
            "traditional practice. Contact the center before your first visit."
        ),
    },
    "oakland_zen": {
        "id": "oakland_zen",
        "name": "Oakland Zen Center / Kojin-an",
        "tradition": "zen",
        "url": "https://oaklandzencenter.org",
        "address": "6140 Chabot Rd",
        "city": "Oakland",
        "state": "CA",
        "zip": "94618",
        "neighborhood": "Rockridge",
        "lat": 37.8397,
        "lng": -122.2278,
        "description": (
            "Kojin-an is a small, intimate Soto Zen zendo in the Rockridge hills. "
            "Family-run and welcoming, with morning and evening zazen, Sunday zazenkai, "
            "and regular sesshins. First-timers should contact ahead of visiting."
        ),
    },
    "bay_zen": {
        "id": "bay_zen",
        "name": "Bay Zen Center",
        "tradition": "zen",
        "url": "https://bayzen.org",
        "address": "3824 Grand Ave",
        "city": "Oakland",
        "state": "CA",
        "zip": "94610",
        "neighborhood": "Grand Lake",
        "lat": 37.8145,
        "lng": -122.2286,
        "description": (
            "Bay Zen Center offers Soto Zen practice in the heart of Grand Lake, Oakland. "
            "Weekly evening zazen, dharma talks, and periodic sesshins."
        ),
    },
    "spirit_rock": {
        "id": "spirit_rock",
        "name": "Spirit Rock Meditation Center",
        "tradition": "theravada",
        "url": "https://www.spiritrock.org",
        "address": "5000 Sir Francis Drake Blvd",
        "city": "Woodacre",
        "state": "CA",
        "zip": "94973",
        "neighborhood": "West Marin",
        "lat": 37.9878,
        "lng": -122.6318,
        "description": (
            "Spirit Rock is a major Insight Meditation retreat center in West Marin, "
            "about an hour from the East Bay. Best known for residential retreats, "
            "it also offers weekly drop-in meditation groups and daylong programs. "
            "A pilgrimage-worthy destination for serious practitioners."
        ),
    },
    "berkeley_buddhist_monastery": {
        "id": "berkeley_buddhist_monastery",
        "name": "Berkeley Buddhist Monastery",
        "tradition": "zen",
        "url": "https://www.berkeleymonastery.org",
        "address": "2304 McKinley Ave",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94703",
        "neighborhood": "North Berkeley",
        "lat": 37.8758,
        "lng": -122.2637,
        "description": (
            "Berkeley Buddhist Monastery is a Chan (Chinese Zen) monastery offering "
            "daily sitting meditation open to the public — early morning sits Thu/Fri "
            "and evening sits every day of the week. The practice is traditional and "
            "austere, rooted in the City of Ten Thousand Buddhas lineage. Free of charge."
        ),
    },
    "insight_berkeley": {
        "id": "insight_berkeley",
        "name": "Insight Meditation Community of Berkeley",
        "tradition": "theravada",
        "url": "https://www.insightberkeley.org",
        "address": "2304 McKinley Ave",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94703",
        "neighborhood": "North Berkeley",
        "lat": 37.8758,
        "lng": -122.2637,
        "description": (
            "Insight Meditation Community of Berkeley meets Thursday evenings at "
            "Berkeley Buddhist Monastery. Led by James Baraz and Eve Decker, the "
            "community is grounded in Vipassana practice with an emphasis on joy, "
            "lovingkindness, and awakening. Dana-based, drop-in welcome."
        ),
    },
    "berkeley_priory": {
        "id": "berkeley_priory",
        "name": "Berkeley Buddhist Priory",
        "tradition": "zen",
        "url": "https://berkeleybuddhistpriory.org",
        "address": "1358 Marin Ave",
        "city": "Albany",
        "state": "CA",
        "zip": "94706",
        "neighborhood": "Albany",
        "lat": 37.8934,
        "lng": -122.2987,
        "description": (
            "Berkeley Buddhist Priory is a small residential monastery in the Order "
            "of Buddhist Contemplatives lineage — a British Soto Zen tradition founded "
            "by Jiyu-Kennett Roshi. Sunday morning meditation is open to all. The "
            "practice emphasizes stillness, ceremony, and lay-monastic integration."
        ),
    },
    "metta_dharma": {
        "id": "metta_dharma",
        "name": "Metta Dharma Foundation",
        "tradition": "theravada",
        "url": "https://www.mettadharma.org",
        "address": "2837 Claremont Blvd",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94705",
        "neighborhood": "Claremont",
        "lat": 37.8579,
        "lng": -122.2432,
        "description": (
            "Metta Dharma Foundation hosts intimate Wednesday evening sits in the "
            "Claremont neighborhood of Berkeley, led by teacher Richard Shankman. "
            "Sit followed by brief dharma sharing. Dana-based."
        ),
    },
    "berkeley_alembic": {
        "id": "berkeley_alembic",
        "name": "Berkeley Alembic",
        "tradition": "secular",
        "url": "https://www.berkeleyalembic.com",
        "address": "2820 7th St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94710",
        "neighborhood": "West Berkeley",
        "lat": 37.8604,
        "lng": -122.2988,
        "description": (
            "Berkeley Alembic is a secular meditation and contemplative arts center "
            "in West Berkeley, associated with teacher Michael Taft (Deconstructing "
            "Yourself). Offers meditation sits, workshops, and events drawing from "
            "secular mindfulness, neuroscience, and non-dual inquiry. No religious "
            "affiliation required."
        ),
    },
    "sfzc_city_center": {
        "id": "sfzc_city_center",
        "name": "SF Zen Center — City Center",
        "tradition": "zen",
        "url": "https://www.sfzc.org/city-center",
        "address": "300 Page St",
        "city": "San Francisco",
        "state": "CA",
        "zip": "94102",
        "neighborhood": "Hayes Valley",
        "lat": 37.7726,
        "lng": -122.4243,
        "description": (
            "SF Zen Center's City Center (also called Beginner's Mind Temple) is the "
            "urban home of one of the largest Soto Zen communities outside Japan. "
            "Founded by Shunryu Suzuki Roshi in 1969, it offers daily zazen open to "
            "all, as well as dharma talks, classes, and residential practice. "
            "Drop-in welcome."
        ),
    },
    "hartford_zen": {
        "id": "hartford_zen",
        "name": "Hartford Street Zen Center",
        "tradition": "zen",
        "url": "https://www.hszc.org",
        "address": "57 Hartford St",
        "city": "San Francisco",
        "state": "CA",
        "zip": "94114",
        "neighborhood": "Castro",
        "lat": 37.7588,
        "lng": -122.4353,
        "description": (
            "Hartford Street Zen Center (Issan-ji) is a Soto Zen temple in the Castro, "
            "founded by Issan Dorsey in 1984. It has deep roots in the LGBTQ+ community "
            "and became known during the AIDS crisis for its compassionate care work. "
            "Daily zazen and weekly dharma talks, open to all."
        ),
    },
    "mission_dharma": {
        "id": "mission_dharma",
        "name": "Mission Dharma",
        "tradition": "theravada",
        "url": "https://www.missiondharma.org",
        "address": "Mission District",
        "city": "San Francisco",
        "state": "CA",
        "zip": "94110",
        "neighborhood": "Mission District",
        "lat": 37.7599,
        "lng": -122.4148,
        "description": (
            "Mission Dharma is a Theravada-based meditation community in San Francisco's "
            "Mission District. Offers weekly sits and dharma talks in the Insight "
            "Meditation tradition. Accessible, community-focused, dana-based."
        ),
    },
    "marin_sangha": {
        "id": "marin_sangha",
        "name": "Marin Sangha",
        "tradition": "theravada",
        "url": "https://www.marinsangha.org",
        "address": "10 Bayview Dr",
        "city": "San Rafael",
        "state": "CA",
        "zip": "94901",
        "neighborhood": "San Rafael",
        "lat": 37.9735,
        "lng": -122.5311,
        "description": (
            "Marin Sangha is an Insight Meditation community in San Rafael offering "
            "weekly sitting meditation and dharma study in the Theravada/Vipassana "
            "tradition. Dana-based, drop-in welcome."
        ),
    },
    "berkeley_zen_center": {
        "id": "berkeley_zen_center",
        "name": "Berkeley Zen Center",
        "tradition": "zen",
        "url": "https://berkeleyzencenter.org",
        "address": "1931 Russell St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94703",
        "neighborhood": "South Berkeley",
        "lat": 37.8582,
        "lng": -122.2705,
        "description": (
            "Berkeley Zen Center is a Soto Zen community founded in 1967, one of the "
            "oldest and most historically significant American Zen centers. Resident "
            "practice includes daily zazen (Mon–Sat 6am, Mon–Fri 5:40pm, Wed 7:10pm "
            "drop-in). Sesshins and dharma talks offered throughout the year."
        ),
    },
    "dharmata_foundation": {
        "id": "dharmata_foundation",
        "name": "Dharmata Foundation",
        "tradition": "tibetan",
        "url": "https://dharmata.org",
        "address": "235 Washington Ave",
        "city": "Richmond",
        "state": "CA",
        "zip": "94801",
        "neighborhood": "Richmond",
        "lat": 37.9045,
        "lng": -122.3795,
        "description": (
            "Dharmata Foundation is a Tibetan Buddhist center led by Anam Thubten "
            "Rinpoche, a recognized teacher in the Nyingma tradition. Offers monthly "
            "in-person teachings (also available via Zoom) and occasional retreats. "
            "Practice emphasizes direct experience and non-conceptual awareness."
        ),
    },
    "everyday_zen": {
        "id": "everyday_zen",
        "name": "Everyday Zen Foundation",
        "tradition": "zen",
        "url": "https://everydayzen.org",
        "address": "145 Rock Hill Rd",
        "city": "Tiburon",
        "state": "CA",
        "zip": "94920",
        "neighborhood": "Tiburon",
        "lat": 37.8816,
        "lng": -122.4577,
        "description": (
            "Everyday Zen Foundation was founded by Norman Fischer, a poet and Soto Zen "
            "priest trained at San Francisco Zen Center. The community emphasizes an "
            "open, pluralistic approach to Zen practice and meets at Community "
            "Congregational Church in Tiburon. Hybrid in-person and online."
        ),
    },
    "ewam_choden": {
        "id": "ewam_choden",
        "name": "Ewam Choden Tibetan Buddhist Center",
        "tradition": "tibetan",
        "url": "https://www.ewamchoden.org",
        "address": "254 Cambridge Ave",
        "city": "Kensington",
        "state": "CA",
        "zip": "94708",
        "neighborhood": "Kensington",
        "lat": 37.9024,
        "lng": -122.2694,
        "description": (
            "Ewam Choden, founded in 1971, is the oldest Tibetan Buddhist center in "
            "the Western hemisphere. A Sakya tradition center in the hills above "
            "Berkeley, it offers weekly Sunday 10am sitting meditation, teachings, "
            "and periodic retreats. Drop-in welcome."
        ),
    },
    "karuna_berkeley": {
        "id": "karuna_berkeley",
        "name": "Karuna Buddhist Vihara — East Bay",
        "tradition": "theravada",
        "url": "https://karunabv.org",
        "address": "1438 Neilson St",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94702",
        "neighborhood": "Westbrae",
        "lat": 37.8821,
        "lng": -122.2945,
        "description": (
            "Karuna Buddhist Vihara East Bay offers monthly Saturday afternoon sits "
            "(mostly 2nd Saturday, 3–5pm) in the Theravada tradition, including guided "
            "meditation and Dhammapada reading and discussion. Hybrid in-person and "
            "Zoom. Located in the Westbrae neighborhood of Berkeley."
        ),
    },
    "mount_diablo_zen": {
        "id": "mount_diablo_zen",
        "name": "Mount Diablo Zen Group",
        "tradition": "zen",
        "url": "https://mountdiablozencenter.org",
        "address": "404 Gregory Lane, Room 9",
        "city": "Pleasant Hill",
        "state": "CA",
        "zip": "94523",
        "neighborhood": "Pleasant Hill",
        "lat": 37.9499,
        "lng": -122.0935,
        "description": (
            "Mount Diablo Zen Group is a Soto Zen community (SZBA member) in Pleasant "
            "Hill offering weekly Wednesday 7pm zazen. In-person 1st, 3rd, and 5th "
            "Wednesdays; Zoom 2nd and 4th Wednesdays. Drop-in, free, no experience "
            "required. Serving the Contra Costa County area."
        ),
    },
    "nyingma_institute": {
        "id": "nyingma_institute",
        "name": "Nyingma Institute",
        "tradition": "tibetan",
        "url": "https://www.nyingmainstitute.com",
        "address": "1815 Highland Pl",
        "city": "Berkeley",
        "state": "CA",
        "zip": "94709",
        "neighborhood": "North Berkeley",
        "lat": 37.8781,
        "lng": -122.2607,
        "description": (
            "Nyingma Institute, founded by Tarthang Tulku Rinpoche in 1972, is a "
            "Tibetan Buddhist study and practice center in North Berkeley. Offers "
            "courses in Tibetan language, philosophy, and meditation, alongside "
            "public sits, Kum Nye yoga, and periodic retreats."
        ),
    },
    "orgyen_dorje_den": {
        "id": "orgyen_dorje_den",
        "name": "Orgyen Dorje Den",
        "tradition": "tibetan",
        "url": "https://www.orgyen.org",
        "address": "2244 Santa Clara Ave",
        "city": "Alameda",
        "state": "CA",
        "zip": "94501",
        "neighborhood": "Alameda",
        "lat": 37.7648,
        "lng": -122.2476,
        "description": (
            "Orgyen Dorje Den is a Tibetan Vajrayana Buddhist center in Alameda "
            "affiliated with the Dudjom Tersar lineage. Offers tsog practice days, "
            "dharma teachings, and Zoom-accessible programs. Practice emphasizes "
            "Dzogchen and Vajrayana ritual within the Nyingma tradition."
        ),
    },
    "green_gulch_farm": {
        "id": "green_gulch_farm",
        "name": "Green Gulch Farm Zen Center",
        "tradition": "zen",
        "url": "https://sfzc.org/green-gulch-farm",
        "address": "1601 Shoreline Hwy",
        "city": "Muir Beach",
        "state": "CA",
        "zip": "94965",
        "neighborhood": "Muir Beach / West Marin",
        "lat": 37.8694,
        "lng": -122.5630,
        "description": (
            "Green Gulch Farm Zen Center is the Marin satellite of San Francisco Zen Center, "
            "set in a coastal valley near Muir Beach. A working farm and residential practice "
            "community in the Soto Zen tradition. The landmark Sunday Morning Program — "
            "open to all, no registration required — includes zazen instruction at 8:15am, "
            "sitting meditation at 9:30am, and a public Dharma talk at 10am (in-person and "
            "livestreamed via Online Zendo). Daily zazen at 6am and 7:50pm most days "
            "(no Tuesday schedule). One of the most beautiful and accessible Zen centers "
            "in the Bay Area."
        ),
    },
    "shambhala_sf": {
        "id": "shambhala_sf",
        "name": "San Francisco Shambhala Center",
        "tradition": "tibetan",
        "url": "https://sf.shambhala.org",
        "address": "280 Claremont St",
        "city": "San Francisco",
        "state": "CA",
        "zip": "94127",
        "neighborhood": "Glen Park",
        "lat": 37.7315,
        "lng": -122.4296,
        "description": (
            "San Francisco Shambhala Center offers meditation programs rooted in "
            "the Shambhala Buddhist tradition (Tibetan Vajrayana lineage of Chögyam "
            "Trungpa Rinpoche). Located in the Glen Park neighborhood. Open to all "
            "— no experience necessary. Regular programs include biweekly Beginners "
            "Night (2nd & 4th Wednesdays), monthly Saturday Morning Meditation "
            "(3rd Saturday), and online Sunday Morning Meditation (1st & 2nd Sundays)."
        ),
    },
    "sf_buddhist_center": {
        "id": "sf_buddhist_center",
        "name": "San Francisco Buddhist Center",
        "tradition": "pluralist",
        "url": "https://www.sfbuddhistcenter.org",
        "address": "37 Belcher St",
        "city": "San Francisco",
        "state": "CA",
        "zip": "94114",
        "neighborhood": "Castro / Duboce Triangle",
        "lat": 37.7649,
        "lng": -122.4327,
        "description": (
            "San Francisco Buddhist Center is part of the Triratna Buddhist Community "
            "(formerly FWBO), an international network emphasizing meditation, "
            "friendship, and ethical engagement. Located in the Castro / Duboce "
            "Triangle neighborhood. Offers weekly sits, courses, and community events "
            "open to all regardless of experience."
        ),
    },
    # ---- NYC Phase 3a centers ----
    "nyimc": {
        "id": "nyimc",
        "name": "New York Insight Meditation Center",
        "tradition": "theravada",
        "url": "https://www.nyimc.org",
        "address": "115 West 29th Street, 12th Floor",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10001",
        "neighborhood": "Midtown South",
        "lat": 40.7473,
        "lng": -73.9932,
        "description": (
            "New York Insight Meditation Center (NYIMC) offers meditation in the Theravada "
            "and secular mindfulness traditions. Founded in 1997, NYIMC provides a space "
            "for regular sitting groups, teacher-led retreats, and MBSR courses in Midtown "
            "Manhattan. Weekly programs include the Thursday Community Sit (co-presented "
            "with Tibet House US) and the Wednesday Community Meditation Gathering. "
            "Open to practitioners of all levels."
        ),
    },
    "brooklyn_zen_center": {
        "id": "brooklyn_zen_center",
        "name": "Brooklyn Zen Center",
        "tradition": "zen",
        "url": "https://brooklynzen.org",
        "address": "326 Clinton St",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11231",
        "neighborhood": "Carroll Gardens",
        "lat": 40.6820,
        "lng": -73.9984,
        "description": (
            "Brooklyn Zen Center practices Soto Zen with a commitment to social engagement "
            "and accessibility. Their Boundless Mind Temple in Carroll Gardens hosts weekly "
            "Wednesday Dharma Shares and Saturday Morning Programs. Daily online morning "
            "meditation (Mon–Fri 7:30am ET) is open to all. The center emphasizes "
            "progressive values and welcomes practitioners from all backgrounds."
        ),
    },
    "kadampa_nyc": {
        "id": "kadampa_nyc",
        "name": "Kadampa Meditation Center New York",
        "tradition": "tibetan",
        "url": "https://meditationinnewyork.org",
        "address": "127 W 24th St",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10011",
        "neighborhood": "Chelsea",
        "lat": 40.7455,
        "lng": -73.9960,
        "description": (
            "Kadampa Meditation Center New York (Chelsea location) offers over 30 drop-in "
            "meditation classes per week in the New Kadampa Tradition (NKT-IKBU), a "
            "contemporary Tibetan Buddhist tradition emphasizing practical application of "
            "Buddha's teachings in daily life. Classes include guided meditation, "
            "breathing meditation, and Dharma teachings. All levels welcome."
        ),
    },
    # ---- NYC Phase 3b centers ----
    "shambhala_nyc": {
        "id": "shambhala_nyc",
        "name": "Shambhala Meditation Center of New York",
        "tradition": "tibetan",
        "url": "https://ny.shambhala.org",
        "address": "151 W 30th St, 3rd Floor",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10001",
        "neighborhood": "Midtown South",
        "lat": 40.7476,
        "lng": -73.9935,
        "description": (
            "Shambhala Meditation Center of New York is one of the primary centers of the "
            "Shambhala Buddhist tradition, founded by Chögyam Trungpa Rinpoche. Located in "
            "Midtown South, the center offers in-person Tuesday evening meditation (1st and 3rd "
            "Tuesdays 7:15pm), Sunday Dharma Gatherings (2nd Sunday monthly), a Virtual Healing "
            "Circle (last Saturday monthly), and online Learn to Meditate classes. The Shambhala "
            "tradition emphasizes basic goodness, the path of the bodhisattva warrior, and the "
            "integration of meditation into everyday life."
        ),
    },
    "nyzccc": {
        "id": "nyzccc",
        "name": "NY Zen Center for Contemplative Care",
        "tradition": "zen",
        "url": "https://zencare.org",
        "address": "119 W 23rd St, 4th Floor",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10011",
        "neighborhood": "Chelsea",
        "lat": 40.7435,
        "lng": -73.9949,
        "description": (
            "The NY Zen Center for Contemplative Care (NYZCCC) is a Soto Zen center "
            "dedicated to integrating Buddhist practice with compassionate care in healthcare "
            "settings. NYZCCC trains chaplains, hospice workers, and caregivers in "
            "contemplative approaches. Their practice schedule includes Mid-Day Zazen "
            "Mon–Sat 12:30pm (online), Sunday services with zazen at 10am and dharma talk "
            "at 11:30am (in-person + online), and Monday and Wednesday evening sits at 6pm. "
            "Open to practitioners of all levels."
        ),
    },
    "tibet_house_us": {
        "id": "tibet_house_us",
        "name": "Tibet House US",
        "tradition": "tibetan",
        "url": "https://thus.org",
        "address": "22 W 15th St",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10011",
        "neighborhood": "Chelsea / Flatiron",
        "lat": 40.7382,
        "lng": -73.9972,
        "description": (
            "Tibet House US is the cultural center of His Holiness the Dalai Lama in America, "
            "dedicated to preserving Tibetan civilization and making its wisdom accessible to "
            "the world. In addition to cultural exhibitions and lectures, Tibet House offers "
            "a free Lunchtime Meditation series Mon–Fri 1:00–1:45pm ET (online), led by "
            "rotating teachers from Buddhist and contemplative traditions. Ticketed special "
            "events include teachings, film screenings, and public programs."
        ),
    },
    # ---- NYC Phase 3c centers ----
    "zenstudies_nyc": {
        "id": "zenstudies_nyc",
        "name": "New York Zendo Shobo-Ji",
        "tradition": "zen",
        "url": "https://zenstudies.org/new-york-zendo/",
        "address": "223 E 67th St",
        "city": "Manhattan",
        "state": "NY",
        "zip": "10065",
        "neighborhood": "Upper East Side",
        "lat": 40.7657,
        "lng": -73.9600,
        "description": (
            "New York Zendo Shobo-Ji is one of the oldest Rinzai Zen centers in the Western "
            "hemisphere, founded by Eido Roshi in 1968 and part of the Zen Studies Society. "
            "The zendo on the Upper East Side offers daily Morning Zazen (Mon–Thu 6:45–7:45am), "
            "Evening Zazen (Mon/Tue/Wed 7:00–9:00pm), and Sunday Morning Service with zazen at 10am. "
            "Monthly sesshins (intensive retreat periods), Introduction to Zen Meditation classes "
            "on Thursdays, and online programs are also available. The Zen Studies Society also "
            "operates Dai Bosatsu Zendo Kongo-ji, a mountain monastery in the Catskills."
        ),
    },
    "zcnyc": {
        "id": "zcnyc",
        "name": "Zen Center of New York City (Fire Lotus Temple)",
        "tradition": "zen",
        "url": "https://zcnyc.org",
        "address": "500 State St",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11217",
        "neighborhood": "Boerum Hill",
        "lat": 40.6824,
        "lng": -73.9887,
        "description": (
            "The Zen Center of New York City, also known as Fire Lotus Temple, is a Soto Zen "
            "training center in Boerum Hill, Brooklyn, part of the Mountains and Rivers Order "
            "founded by John Daido Loori Roshi. Practice includes a Sunday Morning Program "
            "(9:30am–12:30pm with zazen, dharma talk, and beginning instruction), daily zazen, "
            "and monthly half-day sits. ZCNYC is committed to inclusive practice and offers "
            "dedicated programs including an LGBTQIA+ Sitting Group (1st and 3rd Tuesdays 6pm, "
            "Zoom) and a TGNC Practice Night (2nd Thursdays 6:30pm, in-person)."
        ),
    },
    "kadampa_brooklyn": {
        "id": "kadampa_brooklyn",
        "name": "Kadampa Meditation Center Brooklyn",
        "tradition": "tibetan",
        "url": "https://www.brooklynmeditation.org",
        "address": "444 Atlantic Ave",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11217",
        "neighborhood": "Boerum Hill",
        "lat": 40.6847,
        "lng": -73.9892,
        "description": (
            "Kadampa Meditation Center Brooklyn (formerly Vajradhara Meditation Center, est. 2005) "
            "is a New Kadampa Tradition (NKT-IKBU) Tibetan Buddhist center with the main location "
            "at 444 Atlantic Ave in Boerum Hill plus branches in Williamsburg, Bay Ridge, and "
            "Bed-Stuy. Drop-in classes run most days of the week, including Monday and Wednesday "
            "evenings, Thursday lunchtime, and Sunday mornings. Summer outdoor meditation in "
            "Prospect Park. All are welcome, no prior experience needed."
        ),
    },
    "shantideva_brooklyn": {
        "id": "shantideva_brooklyn",
        "name": "Shantideva Center",
        "tradition": "tibetan",
        "url": "https://shantidevanyc.org",
        "address": "432 6th Ave",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11215",
        "neighborhood": "Park Slope",
        "lat": 40.6742,
        "lng": -73.9780,
        "description": (
            "Shantideva Center is an FPMT (Foundation for the Preservation of the Mahayana "
            "Tradition) Tibetan Buddhist center in Park Slope, Brooklyn, in the Gelug lineage "
            "of Lama Yeshe and Lama Zopa Rinpoche. Named for the 8th-century Indian master "
            "Shantideva. Offers a rich weekly schedule including Monday evening Meditation 101, "
            "Thursday lunchtime meditation, Saturday in-depth training, and various online "
            "offerings. Both visiting teachers and resident programs. Open to practitioners "
            "of all experience levels."
        ),
    },
    "rock_blossom_sangha": {
        "id": "rock_blossom_sangha",
        "name": "Rock Blossom Sangha",
        "tradition": "zen",
        "url": "https://rockblossom.org",
        "address": "1012 8th Ave",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11215",
        "neighborhood": "Park Slope",
        "lat": 40.6665,
        "lng": -73.9803,
        "description": (
            "Rock Blossom Sangha is a Plum Village community (Thich Nhat Hanh / Order of "
            "Interbeing) based in Park Slope, Brooklyn. They meet Sundays at 6pm in-person "
            "at Church of Gethsemane (with Zoom option) and Thursdays at 6:30pm online. "
            "Practice emphasizes mindfulness, loving-kindness, and engaged Buddhism in the "
            "tradition of Thich Nhat Hanh. Part of Community of Mindfulness NY Metro. "
            "Welcoming and inclusive — all are welcome."
        ),
    },
    "dharma_punx_nyc": {
        "id": "dharma_punx_nyc",
        "name": "Dharma Punx NYC",
        "tradition": "theravada",
        "url": "https://www.dharmapunxnyc.com",
        "address": "105 Grand St",
        "city": "Brooklyn",
        "state": "NY",
        "zip": "11249",
        "neighborhood": "Williamsburg",
        "lat": 40.7145,
        "lng": -73.9650,
        "description": (
            "Dharma Punx NYC is a secular/Theravada meditation community led by teachers "
            "Josh Korda and Kathy Cherry. Known for accessible, psychologically grounded "
            "teachings rooted in the early Buddhist tradition. Monthly in-person sits on "
            "the 1st Tuesday of each month at 105 Grand St in Williamsburg; weekly Zoom "
            "sits every Tuesday at 7pm. All events are by donation. Also hosts retreats "
            "at Garrison Institute and Omega. A beloved NYC dharma institution."
        ),
    },
    "norcal_sangha": {
        "id": "norcal_sangha",
        "name": "NorCal Sangha Community",
        "tradition": "pluralist",
        "url": "https://norcalsangha.org",
        "address": "Bay Area (multiple venues)",
        "city": "Oakland",
        "state": "CA",
        "zip": "94612",
        "neighborhood": "Bay Area",
        "lat": 37.8076,
        "lng": -122.2697,
        "description": (
            "NorCal Sangha Community is the Northern California regional hub for "
            "Plum Village sanghas in the tradition of Thich Nhat Hanh and the Order "
            "of Interbeing. They organize monthly Days of Mindfulness — full-day "
            "retreats in mindfulness practice — and special events at venues across "
            "the Bay Area, frequently co-hosted with East Bay Meditation Center "
            "(EBMC) and Shantideva Monastery in Castro Valley. They also maintain "
            "a directory of local weekly Plum Village sitting groups throughout "
            "Northern California."
        ),
    },
    # -----------------------------------------------------------------------
    # Los Angeles — Phase 3
    # -----------------------------------------------------------------------
    "insightla": {
        "id": "insightla",
        "name": "InsightLA",
        "tradition": "theravada",
        "url": "https://insightla.org",
        "address": "1430 Olympic Blvd",
        "city": "Santa Monica",
        "state": "CA",
        "zip": "90404",
        "neighborhood": "Mid-City Santa Monica",
        "lat": 34.0230,
        "lng": -118.4807,
        "description": (
            "InsightLA is a leading Insight Meditation center in Los Angeles, "
            "founded by Trudy Goodman. Rooted in the Theravada Vipassana tradition "
            "and affiliated with IMS and Spirit Rock, InsightLA offers weekly community "
            "sits, dharma nights, MBSR and Mindful Self-Compassion programs, and "
            "residential retreats. Classes welcome beginners and experienced practitioners "
            "alike, in person at the Santa Monica center and online via Zoom."
        ),
    },
    "zcla": {
        "id": "zcla",
        "name": "Zen Center of Los Angeles",
        "tradition": "zen",
        "url": "https://zcla.org",
        "address": "923 S. Mariposa Ave",
        "city": "Los Angeles",
        "state": "CA",
        "zip": "90006",
        "neighborhood": "Koreatown",
        "lat": 34.0546,
        "lng": -118.3012,
        "description": (
            "ZCLA is one of the oldest and most established Zen centers in North America, "
            "founded by Taizan Maezumi Roshi in 1967. Part of the White Plum Asanga lineage "
            "(Soto/Rinzai fusion), ZCLA offers daily zazen, sesshins, dharma study groups, "
            "and Intro to Zen classes in its Koreatown residential zendo. A landmark in "
            "American Zen — many of today's prominent Zen teachers trained here."
        ),
    },
    "shambhala_la": {
        "id": "shambhala_la",
        "name": "Shambhala Meditation Center of Los Angeles",
        "tradition": "tibetan",
        "url": "https://la.shambhala.org",
        "address": "3580 W 1st St",
        "city": "Los Angeles",
        "state": "CA",
        "zip": "90004",
        "neighborhood": "Koreatown / Westlake",
        "lat": 34.0693,
        "lng": -118.2979,
        "description": (
            "Shambhala Meditation Center of Los Angeles offers sitting meditation and "
            "programs in the Shambhala Buddhist tradition (Tibetan Vajrayana lineage of "
            "Chögyam Trungpa Rinpoche). Located in Koreatown/Westlake. Drop-in sitting "
            "meditation, Shambhala Training weekends, and dharma talks open to all "
            "— no experience required."
        ),
    },
    # ── Boston / Cambridge ────────────────────────────────────────────────────
    "shambhala_boston": {
        "id": "shambhala_boston",
        "name": "Boston Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://boston.shambhala.org",
        "address": "646 Brookline Ave",
        "city": "Brookline",
        "state": "MA",
        "zip": "02445",
        "neighborhood": "Brookline Village",
        "lat": 42.3435,
        "lng": -71.1286,
        "description": (
            "Boston Shambhala Meditation Center offers a welcoming home for Shambhala Buddhist "
            "practice (Chögyam Trungpa lineage) in the Greater Boston area. Regular offerings include "
            "Nyinthün Sunday morning meditation 9am–12pm, Wednesday Open Dharma Gathering 7–8:30pm, "
            "Heart of Recovery (Mondays), and LGBTQ+ Meditation Group 1st/3rd Tuesdays. "
            "The center also hosts Shambhala Training weekends, family practice days, and "
            "monthly Sangha Sundays. Beginners always welcome, first visit free."
        ),
    },
    "gbzc": {
        "id": "gbzc",
        "name": "Greater Boston Zen Center",
        "tradition": "zen",
        "url": "https://bostonzen.org",
        "address": "552 Massachusetts Ave, Suite 208",
        "city": "Cambridge",
        "state": "MA",
        "zip": "02139",
        "neighborhood": "Central Square",
        "lat": 42.3638,
        "lng": -71.1059,
        "description": (
            "Greater Boston Zen Center (GBZC) is a non-residential urban Zen community in Cambridge's "
            "Central Square, serving the Boston metro area since the 1990s. Teachers include Josh Bartok, "
            "Kate Hartland, and others trained in multiple Zen lineages. Weekly offerings include "
            "Tuesday Evening Program 7–9pm (hybrid in-person + Zoom) and Saturday Morning Program "
            "9–9:50am (online). Monthly all-day zazenkai sits for deepening practice. Dana-based."
        ),
    },
    "cimc": {
        "id": "cimc",
        "name": "Cambridge Insight Meditation Center",
        "tradition": "theravada",
        "url": "https://cambridgeinsight.org",
        "address": "331 Broadway",
        "city": "Cambridge",
        "state": "MA",
        "zip": "02139",
        "neighborhood": "MIT/Cambridgeport",
        "lat": 42.3652,
        "lng": -71.1107,
        "description": (
            "Cambridge Insight Meditation Center (CIMC) is one of the most respected urban Vipassana "
            "centers in North America. Founded by Larry Rosenberg, CIMC is rooted in the Theravada "
            "tradition and closely affiliated with the Insight Meditation Society (IMS) in Barre and "
            "Spirit Rock in Marin. Regular drop-in sits run Mon/Tue/Thu/Fri evenings at 6pm, with "
            "Monday Sitting & Sangha 6–7:15pm, Wednesday Evening Dharma 6:30–8:45pm, and Thursday "
            "Morning Retreat 9am–1pm. All events by donation. Deep practice in the heart of Cambridge."
        ),
    },
    "cambridge_zen": {
        "id": "cambridge_zen",
        "name": "Cambridge Zen Center",
        "tradition": "zen",
        "url": "https://cambridgezen.org",
        "address": "199 Auburn St",
        "city": "Cambridge",
        "state": "MA",
        "zip": "02139",
        "neighborhood": "Cambridgeport",
        "lat": 42.3620,
        "lng": -71.1176,
        "description": (
            "Cambridge Zen Center is a residential Zen community practicing in the Kwan Um School "
            "of Zen lineage, founded by Korean Zen Master Seungsahn. One of the oldest Zen centers "
            "in New England, CZC offers a full residential practice schedule and welcomes drop-in "
            "visitors. Regular public sits include Tuesday Evening Zazen 7:30–8:40pm (hybrid), "
            "Thursday Evening 6:45pm instruction + 7:30pm Zoom, and Sunday Morning Zazen 9am "
            "(four 30-min periods, hybrid). Monthly weekend retreats."
        ),
    },
    "kadampa_boston": {
        "id": "kadampa_boston",
        "name": "Kadampa Meditation Center Boston",
        "tradition": "tibetan",
        "url": "https://meditationinboston.org",
        "address": "2298 Massachusetts Ave",
        "city": "Cambridge",
        "state": "MA",
        "zip": "02140",
        "neighborhood": "North Cambridge",
        "lat": 42.3852,
        "lng": -71.1248,
        "description": (
            "Kadampa Meditation Center Boston (KMCB) is part of the New Kadampa Tradition (NKT-IKBU), "
            "an international network of over 1,200 Tibetan Buddhist centers. Located in North "
            "Cambridge, KMCB offers weekly meditation classes (Wednesdays and Sundays), study "
            "programs in the Lamrim and Lojong traditions, and occasional outdoor meditation sessions "
            "at Boston Public Garden. Resident Teacher: Gen Kelsang Khedrub. Drop-in welcome, "
            "beginners especially encouraged."
        ),
    },
    # ── Washington DC Metro ────────────────────────────────────────────────────
    "imcw": {
        "id": "imcw",
        "name": "Insight Meditation Community of Washington",
        "tradition": "theravada",
        "url": "https://imcw.org",
        "address": "276 Carroll St NW",
        "city": "Washington",
        "state": "DC",
        "zip": "20012",
        "neighborhood": "Takoma",
        "lat": 38.9776,
        "lng": -77.0128,
        "description": (
            "IMCW is the largest Insight/Vipassana meditation community in the Washington DC metro area, "
            "co-founded by Tara Brach and Jonathan Foust. Offers drop-in meditation classes at 10+ venues "
            "across DC, Maryland, and Northern Virginia — including Seekers Church (Takoma DC), Iona "
            "(Tenleytown DC), Unity of Washington DC (Logan Circle), River Road UU Church (Bethesda MD), "
            "and Body Grace (Vienna VA). Each class includes 30 minutes of guided meditation, a dharma "
            "talk, and community discussion. Hybrid in-person and Zoom. All welcome, free of charge."
        ),
    },
    "shambhala_dc": {
        "id": "shambhala_dc",
        "name": "Shambhala Meditation Center of Washington DC",
        "tradition": "tibetan",
        "url": "https://dc.shambhala.org",
        "address": "278 Carroll St NW",
        "city": "Washington",
        "state": "DC",
        "zip": "20012",
        "neighborhood": "Takoma",
        "lat": 38.9779,
        "lng": -77.0127,
        "description": (
            "DC Shambhala Center offers Shambhala Buddhist meditation practice "
            "(Chögyam Trungpa lineage), one block from Takoma Metro. Monthly Open Public Sitting "
            "is held the first Sunday of each month, 1:30–2:30pm at Seekers Church (276 Carroll St NW). "
            "Free meditation instruction available before the sit. The center also hosts Shambhala "
            "Training weekends, study groups, and community programs throughout the year."
        ),
    },
    # -----------------------------------------------------------------------
    # Chicago / Illinois — Phase 3
    # -----------------------------------------------------------------------
    "ancient_dragon_chicago": {
        "id": "ancient_dragon_chicago",
        "name": "Ancient Dragon Zen Gate",
        "tradition": "zen",
        "url": "https://www.ancientdragon.org",
        "address": "2255 W Giddings St",
        "city": "Chicago",
        "state": "IL",
        "zip": "60625",
        "neighborhood": "Ravenswood",
        "lat": 41.9680,
        "lng": -87.6840,
        "description": (
            "Soto Zen center in Chicago's Ravenswood neighborhood, affiliated with "
            "San Francisco Zen Center in the lineage of Shunryu Suzuki Roshi. "
            "Sunday morning zazen at 9:30am, Monday evening zazen at The Cenacle "
            "Retreat Center in Lincoln Park. Daily online zazen sessions via Zoom "
            "most weekday mornings. Dharma talks, study groups, and sesshin retreats. "
            "Drop-in welcome. Free of charge."
        ),
    },
    "daiyuzenji_chicago": {
        "id": "daiyuzenji_chicago",
        "name": "Daiyuzenji Rinzai Zen Temple",
        "tradition": "zen",
        "url": "https://daiyuzenji.org",
        "address": "3717 N Ravenswood Ave #112",
        "city": "Chicago",
        "state": "IL",
        "zip": "60613",
        "neighborhood": "Ravenswood",
        "lat": 41.9457,
        "lng": -87.6776,
        "description": (
            "Rinzai Zen temple in Chicago's Ravenswood neighborhood offering traditional "
            "Rinzai practice including zazen, kinhin, and koan work. Hybrid public sittings: "
            "Tuesday and Thursday evenings 7–9pm (two zazen periods), Friday mornings "
            "5:30–6:15am (in-person), Sunday mornings 8:30–10:30am (hybrid, RSVP for Zoom). "
            "Daylong sittings (zazenkai) and week-long sesshins throughout the year."
        ),
    },
    "zbtc_evanston": {
        "id": "zbtc_evanston",
        "name": "Zen Buddhist Temple of Chicago",
        "tradition": "zen",
        "url": "https://www.zbtc.org",
        "address": "608 Dempster St",
        "city": "Evanston",
        "state": "IL",
        "zip": "60202",
        "neighborhood": "Evanston",
        "lat": 42.0451,
        "lng": -87.6905,
        "description": (
            "The oldest continuously operating Zen center in the greater Chicago area, "
            "founded in 1949 by Soyu Matsuoka Roshi — one of the first Japanese Soto Zen "
            "teachers to settle permanently in the United States. Weekly services on Sundays "
            "10am–12pm and 2–4pm, and Wednesdays 7–9pm. In-person at 608 Dempster St in "
            "Evanston, with online attendance available via Zoom."
        ),
    },
    "shambhala_chicago": {
        "id": "shambhala_chicago",
        "name": "Shambhala Meditation Center of Chicago",
        "tradition": "tibetan",
        "url": "https://chicago.shambhala.org",
        "address": "37 N Carpenter St",
        "city": "Chicago",
        "state": "IL",
        "zip": "60607",
        "neighborhood": "West Loop",
        "lat": 41.8826,
        "lng": -87.6524,
        "description": (
            "Shambhala Buddhist meditation center (Chögyam Trungpa lineage) in Chicago's "
            "West Loop. Regular public sittings: Sunday mornings 9:30–11am (sitting, walking, "
            "and dharma discussion), Tuesday evenings 7–8:30pm, and Sunday evenings 5:30–7:30pm "
            "Queer Dharma group. Also online noon meditation on weekdays. Free introductory "
            "meditation instruction available. Shambhala Training weekends and community programs."
        ),
    },
    "cbmg_chicago": {
        "id": "cbmg_chicago",
        "name": "Chicago Buddhist Meditation Group",
        "tradition": "pluralist",
        "url": "https://chicagomeditation.org",
        "address": "4512 N Lincoln Ave",
        "city": "Chicago",
        "state": "IL",
        "zip": "60625",
        "neighborhood": "Ravenswood",
        "lat": 41.9629,
        "lng": -87.6822,
        "description": (
            "Non-sectarian Buddhist meditation community meeting every Sunday at 3:30pm CT "
            "in a hybrid format at 4512 N Lincoln Ave in Ravenswood. Sessions include guided "
            "meditation, dharma talks, and group sharing in an open, ecumenical spirit. "
            "Beginners welcome. Free of charge. Zoom link provided weekly via newsletter."
        ),
    },
    "zen_chicago": {
        "id": "zen_chicago",
        "name": "Chicago Zen Meditation Community",
        "tradition": "zen",
        "url": "https://zenchicago.org",
        "address": "1460 W Chicago Ave",
        "city": "Chicago",
        "state": "IL",
        "zip": "60642",
        "neighborhood": "West Town",
        "lat": 41.8962,
        "lng": -87.6686,
        "description": (
            "Soto Zen meditation center in West Town with one of Chicago's most active "
            "hybrid schedules — approximately 8 sessions per week. Weekday morning zazen "
            "Mon–Sat 8:30am (30 min), Monday afternoon study group 1:15pm, Monday evening "
            "7pm and Wednesday evening zazen, Saturday morning zazen and last-Saturday "
            "zazenkai. Most sessions available via Zoom. Teacher: Myoshi Thomson. Drop-in."
        ),
    },
    "insight_chicago": {
        "id": "insight_chicago",
        "name": "Insight Chicago Meditation Community",
        "tradition": "theravada",
        "url": "https://www.insightchicago.org",
        "address": "",
        "city": "Chicago",
        "state": "IL",
        "zip": "",
        "neighborhood": "Various locations",
        "lat": 41.8781,
        "lng": -87.6298,
        "description": (
            "Insight / Vipassana meditation community with multiple sanghas across the "
            "Chicago metro area, in the IMS / Spirit Rock tradition. Groups include the "
            "Sunday Night Meditation Sangha (in-person/hybrid), Northside Meditation Sangha "
            "(Wednesdays, first week hybrid), Evanston Sangha (Monday and Thursday online), "
            "and the Circle of Stillness (Lake Forest, in-person + Zoom). Regular daylong "
            "retreats with visiting teachers."
        ),
    },
    "kadampa_chicago": {
        "id": "kadampa_chicago",
        "name": "Kadampa Meditation Center Chicago",
        "tradition": "tibetan",
        "url": "https://meditateinchicago.org",
        "address": "1507 E 53rd St",
        "city": "Chicago",
        "state": "IL",
        "zip": "60615",
        "neighborhood": "Hyde Park",
        "lat": 41.7993,
        "lng": -87.5912,
        "description": (
            "Kadampa Meditation Center Chicago (New Kadampa Tradition) in Hyde Park. Offers weekly "
            "drop-in meditation classes, guided meditations, workshops, and retreats based on Geshe "
            "Kelsang Gyatso's modern presentation of Buddhist teachings. Programs for beginners "
            "and experienced practitioners, including the Foundation Program. Events listed on Eventbrite."
        ),
    },
    # ── Seattle / Washington — Phase 3 ────────────────────────────────────────
    "seattle_insight": {
        "id": "seattle_insight",
        "name": "Seattle Insight Meditation Society",
        "tradition": "theravada",
        "url": "https://seattleinsight.org",
        "address": "4001 9th Ave NE",
        "city": "Seattle",
        "state": "WA",
        "zip": "98105",
        "neighborhood": "University District",
        "lat": 47.6568,
        "lng": -122.3142,
        "description": (
            "Seattle Insight Meditation Society (SIMS) is the primary Vipassana / Insight "
            "center in Seattle, offering meditation in the Theravada tradition (IMS / Spirit "
            "Rock lineage). Weekly drop-in programs include Monday Evening Meditation & Dharma, "
            "Stillpoint Sit, Thursday Guided Meditation and Thursday Night Sangha (in-person), "
            "and Sunday Morning Sit & Dharma Talk (hybrid). Identity-centered affinity sanghas "
            "including LGBTQIA+ Sangha. Located in the University District. By donation."
        ),
    },
    "kmc_washington": {
        "id": "kmc_washington",
        "name": "Kadampa Meditation Center Washington",
        "tradition": "tibetan",
        "url": "https://meditateinseattle.org",
        "address": "6556 24th Ave NW",
        "city": "Seattle",
        "state": "WA",
        "zip": "98117",
        "neighborhood": "Crown Hill",
        "lat": 47.6830,
        "lng": -122.3871,
        "description": (
            "Kadampa Meditation Center Washington (KMC Washington) teaches Tibetan Buddhist "
            "meditation in the New Kadampa Tradition (NKT-IKBU) founded by Geshe Kelsang Gyatso. "
            "Located in the Crown Hill neighborhood. Drop-in public classes: Thursday Evening "
            "Meditation 7–8pm, Sunday Morning classes 10–11:15am, Monday Evening classes 7–8:30pm, "
            "and daily morning prostrations. Spanish-language Sunday class also offered. "
            "Beginners especially welcome."
        ),
    },
    "nalandabodhi_seattle": {
        "id": "nalandabodhi_seattle",
        "name": "Nalandabodhi Seattle (Nalanda West)",
        "tradition": "tibetan",
        "url": "https://nalandabodhi.org",
        "address": "3902 Woodland Park Ave N",
        "city": "Seattle",
        "state": "WA",
        "zip": "98103",
        "neighborhood": "Fremont",
        "lat": 47.6574,
        "lng": -122.3363,
        "description": (
            "Nalandabodhi Seattle is based at Nalanda West in Seattle's Fremont neighborhood, "
            "the North American headquarters of Dzogchen Ponlop Rinpoche's international "
            "Nalandabodhi organization. Kagyu/Nyingma Dzogchen lineage. Open public programs "
            "include Thursday Evening Open Meditation 6–7:30pm and Sunday Open Meditation "
            "10–11:30am (both in-person at Nalanda West). Kum Nye (Tibetan Yoga) offered "
            "Tuesdays 5pm. All programs free and open to newcomers."
        ),
    },
    "shambhala_seattle": {
        "id": "shambhala_seattle",
        "name": "Shambhala Meditation Center of Seattle",
        "tradition": "tibetan",
        "url": "https://seattle.shambhala.org",
        "address": "3107 E Harrison St",
        "city": "Seattle",
        "state": "WA",
        "zip": "98112",
        "neighborhood": "Capitol Hill",
        "lat": 47.6197,
        "lng": -122.3023,
        "description": (
            "Shambhala Meditation Center of Seattle offers practice in the Shambhala Buddhist "
            "tradition (Chögyam Trungpa lineage) from their Capitol Hill location. Regular "
            "public programs: Thursday Evening Open House 7–8:30pm (in-person), Sunday Morning "
            "Open House 10–11:30am (in-person), Monday Shambhala Practice Night 6:30pm (online), "
            "and Wednesday Heart of Recovery 7pm (hybrid). Monthly Queer Dharma group. "
            "Free introductory meditation instruction available. All are welcome."
        ),
    },
    "seattle_buddhist_center": {
        "id": "seattle_buddhist_center",
        "name": "Seattle Buddhist Center",
        "tradition": "pluralist",
        "url": "https://seattlebuddhistcenter.org",
        "address": "12056 15th Ave NE, Suite C-2",
        "city": "Seattle",
        "state": "WA",
        "zip": "98125",
        "neighborhood": "Northgate / Pinehurst",
        "lat": 47.7203,
        "lng": -122.3145,
        "description": (
            "Seattle Buddhist Center is part of the Triratna Buddhist Community (formerly FWBO), "
            "an international network that emphasizes meditation, spiritual friendship (kalyana "
            "mitrata), and ethical engagement. Located in the Northgate / Pinehurst area. "
            "Weekly drop-in programs: Thursday Night Meditation 7–8pm (in-person) and Sunday "
            "Sangha Night 6–8pm (in-person). A Buddhist Approach to Recovery meets Fridays 7pm. "
            "Welcoming to all, including beginners and those with no prior Buddhist background."
        ),
    },
    # ── Denver / Boulder — Phase 3 ──────────────────────────────────────────────
    "zen_center_denver": {
        "id": "zen_center_denver",
        "name": "Zen Center of Denver",
        "tradition": "zen",
        "url": "https://zencenterofdenver.org",
        "address": "1856 S Columbine St",
        "city": "Denver",
        "state": "CO",
        "zip": "80210",
        "neighborhood": "Washington Park East",
        "lat": 39.6956,
        "lng": -104.9614,
        "description": (
            "Zen Center of Denver is one of the most active Zen communities in the Rocky Mountain "
            "region, led by resident teacher Peggy Metta Roshi (White Plum Asanga / Soto lineage). "
            "Weekly public sittings: Tuesday morning zazen 6:30am & Tuesday evening 7pm, Thursday "
            "morning zazen 6:30am & Thursday evening 7pm, and Zoom Zen (online zazen daily 6am). "
            "Queer Dharma Meditation monthly, Zen of Recovery, Cha Dao (tea ceremony), Kannon "
            "Ceremony, and Mindfulness Drop-in. Sessions livestreamed on Zoom. Dana-based."
        ),
    },
    "boulder_zen": {
        "id": "boulder_zen",
        "name": "Boulder Zen Center",
        "tradition": "zen",
        "url": "https://www.boulderzen.org",
        "address": "2151 Arapahoe Ave",
        "city": "Boulder",
        "state": "CO",
        "zip": "80302",
        "neighborhood": "Central Boulder",
        "lat": 40.0106,
        "lng": -105.2541,
        "description": (
            "Boulder Zen Center is a Soto Zen practice community in central Boulder near the Pearl "
            "Street Mall, led by Zenki Roshi (White Plum Asanga lineage). Regular public sittings "
            "include weekly zazen, dharma talks, half-day sits, and sesshin intensives. Individual "
            "dokusan (interviews) with the teacher available. Located at 2151 Arapahoe Ave, "
            "walkable from downtown Boulder."
        ),
    },
    "orgyen_khandroling": {
        "id": "orgyen_khandroling",
        "name": "Orgyen Khandroling",
        "tradition": "tibetan",
        "url": "https://orgyenkhandroling.org",
        "address": "3300 Josephine St",
        "city": "Denver",
        "state": "CO",
        "zip": "80205",
        "neighborhood": "Cole / Northeast Denver",
        "lat": 39.7629,
        "lng": -104.9600,
        "description": (
            "Orgyen Khandroling is a Longchen Nyingthig / Dzogchen center in Northeast Denver and "
            "the North American seat of Anyen Rinpoche's international Dharma organization. "
            "The lineage transmits Nyingma Dzogchen teachings from Khenchen Tsewang Rigdzin and "
            "Dilgo Khyentse Rinpoche. Open programs include Wednesday evening and Sunday morning "
            "Open Meditation, Tara Recitation, and Tsok practice on auspicious lunar days. "
            "No prior Buddhist knowledge required. Located in the Cole neighborhood."
        ),
    },
    "shambhala_boulder": {
        "id": "shambhala_boulder",
        "name": "Boulder Shambhala Center",
        "tradition": "tibetan",
        "url": "https://boulder.shambhala.org",
        "address": "1345 Spruce St",
        "city": "Boulder",
        "state": "CO",
        "zip": "80302",
        "neighborhood": "Central Boulder",
        "lat": 40.0150,
        "lng": -105.2705,
        "description": (
            "Boulder Shambhala Center teaches meditation in the Shambhala Buddhist tradition "
            "(Chögyam Trungpa lineage) from their central Boulder location near Pearl Street. "
            "Regular public program: Thursday Night Open Class 7–8:45pm (in-person, all welcome). "
            "Free introductory meditation instruction available at any Open Class. Generosity "
            "policy applies — no one turned away for lack of funds."
        ),
    },
    "shambhala_denver": {
        "id": "shambhala_denver",
        "name": "Shambhala Meditation Center of Denver",
        "tradition": "tibetan",
        "url": "https://denver.shambhala.org",
        "address": "2305 S Syracuse Way, Suite 214",
        "city": "Denver",
        "state": "CO",
        "zip": "80231",
        "neighborhood": "Hampden South / Tamarac Square",
        "lat": 39.6519,
        "lng": -104.8822,
        "description": (
            "Shambhala Meditation Center of Denver teaches in the Shambhala Buddhist tradition "
            "(Chögyam Trungpa lineage) from their southeast Denver location. Weekly drop-in: "
            "Sunday morning group meditation at 10:00 AM (in-person). Open House and Meditation "
            "Instruction monthly — typically the 4th Sunday at 10am, free of charge, followed "
            "by CommuniTea at noon. Additional programs: Heart of Recovery sangha, "
            "Death and Dying study group."
        ),
    },
    "dharma_rain": {
        "id": "dharma_rain",
        "name": "Dharma Rain Zen Center",
        "tradition": "zen",
        "url": "https://dharma-rain.org",
        "address": "8500 NE Siskiyou St",
        "city": "Portland",
        "state": "OR",
        "zip": "97220",
        "neighborhood": "Roseway / Northeast Portland",
        "lat": 45.5508,
        "lng": -122.5946,
        "description": (
            "Dharma Rain Zen Center is the oldest and largest Soto Zen temple in Oregon, founded "
            "in 1975. Located in the Roseway neighborhood of Northeast Portland, the center has "
            "two buildings (Sodo and Uji) and offers a full monastic and lay practice schedule. "
            "Regular public programs include Wednesday Evening Meditation 7–9pm (zazen, chanting, "
            "open Buddhism class; free, donations welcome) and Sunday Morning Program 8:30–11:30am "
            "(two zazen periods, chanting service, Dharma talk). Early morning zazen Wed–Sat "
            "6:30am. Sesshin, zazenkai, dokusan, and MBSR also offered. Drop-in welcome."
        ),
    },
    "kagyu_changchub_chuling": {
        "id": "kagyu_changchub_chuling",
        "name": "Kagyu Changchub Chuling",
        "tradition": "tibetan",
        "url": "https://kcc.org",
        "address": "4936 NE Skidmore St",
        "city": "Portland",
        "state": "OR",
        "zip": "97218",
        "neighborhood": "Beaumont-Wilshire / Northeast Portland",
        "lat": 45.5579,
        "lng": -122.6134,
        "description": (
            "Kagyu Changchub Chuling (KCC) is one of the oldest Tibetan Buddhist centers in the "
            "Pacific Northwest, a Karma Kagyu center in Northeast Portland led by Lama Eric "
            "Yankovitch. Regular public programs: Sunday Shamatha Meditation 9–11am (in-person) "
            "and 6:30–8pm (hybrid), Wednesday Chenrezi Practice 7–8pm (hybrid), Thursday Silent "
            "Sit 11am–12pm (in-person), and Daily Morning Meditation 7–7:45am (online). "
            "Tibetan language classes, Dharma study, and retreat programs also offered. "
            "Located in the Beaumont-Wilshire neighborhood of Northeast Portland."
        ),
    },
    "portland_insight": {
        "id": "portland_insight",
        "name": "Portland Insight Meditation Community",
        "tradition": "theravada",
        "url": "https://www.portlandinsight.org",
        "address": "6536 SE Duke St",
        "city": "Portland",
        "state": "OR",
        "zip": "97206",
        "neighborhood": "Brentwood-Darlington / Southeast Portland",
        "lat": 45.4738,
        "lng": -122.6186,
        "description": (
            "Portland Insight Meditation Community (PIMC) teaches Vipassana meditation in the "
            "Theravada tradition, in the lineage of Ruth Denison. Weekly programs include Sunday "
            "morning meditation and Dharma talk (in-person + Zoom), Monday morning sit with poem "
            "and group discussion, Tuesday Evening Sangha 6:30–8pm (in-person), and Wednesday "
            "evening Heart of Freedom class (guided meditation, compassion and wisdom teachings, "
            "Q&A). Open to all levels; drop-in welcome. Located in Brentwood-Darlington, "
            "Southeast Portland."
        ),
    },
    "shambhala_portland": {
        "id": "shambhala_portland",
        "name": "Portland Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://portland.shambhala.org",
        "address": "1404 SE 25th Ave",
        "city": "Portland",
        "state": "OR",
        "zip": "97214",
        "neighborhood": "Buckman / Richmond, Southeast Portland",
        "lat": 45.5168,
        "lng": -122.6434,
        "description": (
            "Portland Shambhala Meditation Center offers meditation in the Shambhala Buddhist "
            "tradition (Chögyam Trungpa lineage) from their Southeast Portland location near "
            "the Hawthorne district. Regular in-person programs: Monday and Friday evening "
            "'Decompress + Connect' meditation group at 1404 SE 25th Ave (shared space with "
            "Portland Friends of the Dhamma). Online programs: Monday morning meditation, "
            "Tuesday evening open house, Friday morning meditation, Sunday community meditation. "
            "Monthly Laurelhurst Park sit — 3rd Sunday 10–11:30am (outdoor, weather permitting). "
            "Free introductory meditation instruction available."
        ),
    },

    # ── Austin, TX ────────────────────────────────────────────────────────────
    "kadampa_austin": {
        "id": "kadampa_austin",
        "name": "Kadampa Meditation Center Austin",
        "tradition": "tibetan",
        "url": "https://meditationinaustin.org",
        "address": "7101 Easy Wind Drive, Unit 3108",
        "city": "Austin",
        "state": "TX",
        "zip": "78752",
        "neighborhood": "North Austin / Rundberg",
        "lat": 30.3785,
        "lng": -97.7115,
        "description": (
            "Kadampa Meditation Center Austin (KMC Austin) is a Tibetan Buddhist center in "
            "the New Kadampa Tradition (NKT-IKBU), offering classes and programs rooted in "
            "Je Tsongkhapa's teachings as presented by Venerable Geshe Kelsang Gyatso. "
            "Located at Vessel Offsite in North Austin, with a satellite branch at Georgetown "
            "Public Library (402 W 8th St, Georgetown, TX 78626). Regular programs include "
            "Heart Jewel, Wishfulfilling Jewel with Tsog, Foundation Program, and Sunday "
            "General Program. Weekend empowerments and day courses offered throughout the year. "
            "All are welcome; no prior experience necessary."
        ),
    },
    "austin_zen": {
        "id": "austin_zen",
        "name": "Austin Zen Center",
        "tradition": "zen",
        "url": "https://austinzencenter.org",
        "address": "3014 Washington Square",
        "city": "Austin",
        "state": "TX",
        "zip": "78705",
        "neighborhood": "Hyde Park / Central Austin",
        "lat": 30.3073,
        "lng": -97.7421,
        "description": (
            "Austin Zen Center (AZC) is a Soto Zen Buddhist temple in the lineage of Shunryu "
            "Suzuki Roshi and the San Francisco Zen Center, located in Hyde Park, Central Austin. "
            "Offers a full monastic and lay practice schedule: Morning Program (6am zazen + kinhin "
            "+ service, Tue–Fri), Midday Sit (12pm informal zazen, Tue–Thu), Evening Program "
            "(5:40pm zazen + service, Tue–Thu), and Saturday Program (8am beginner instruction + "
            "informal zazen, 9:15am zazen, 10:15am Dharma talk). Drop-in welcome; online "
            "participation available for many programs. 'Our intention is to help all beings "
            "realize their true nature.'"
        ),
    },
    # ── Minneapolis / Saint Paul — Phase 3 ───────────────────────────────────
    "common_ground": {
        "id": "common_ground",
        "name": "Common Ground Meditation Center",
        "tradition": "theravada",
        "url": "https://commongroundmeditation.org",
        "address": "2700 East 26th Street",
        "city": "Minneapolis",
        "state": "MN",
        "zip": "55406",
        "neighborhood": "Seward / Longfellow",
        "lat": 44.9620,
        "lng": -93.2305,
        "description": (
            "Common Ground Meditation Center is Minneapolis's home of Insight / Vipassana "
            "meditation in the IMS / Spirit Rock tradition. Located at 2700 East 26th Street in "
            "the Seward neighborhood. Senior teachers Mark Nunberg and Shelly Graf lead a rich "
            "calendar: daily Open Meditation (7am, various teachers), weekly sitting groups, "
            "community groups (BIPOC, LGBTQ+, recovery, young adults), half-day and residential "
            "retreats, and beginner courses. Free and by-donation options available. "
            "Welcoming practice home for all."
        ),
    },
    "mn_zen": {
        "id": "mn_zen",
        "name": "Minnesota Zen Meditation Center",
        "tradition": "zen",
        "url": "https://mnzencenter.org",
        "address": "3343 East Bde Maka Ska Pkwy",
        "city": "Minneapolis",
        "state": "MN",
        "zip": "55408",
        "neighborhood": "Lakewood / Bde Maka Ska",
        "lat": 44.9419,
        "lng": -93.3032,
        "description": (
            "Minnesota Zen Meditation Center (MZMC) is a Soto Zen center founded in 1972 in "
            "the Dainin Katagiri Roshi lineage, on the east shore of Bde Maka Ska (Lake Calhoun). "
            "One of the oldest and most established Zen centers in the Midwest. Resident teacher: "
            "Myo Denis Lahey. Daily zazen: Mon–Fri 6:30am, Sat–Sun 7:30am; evening zazen "
            "Mon–Thu 5:30pm, Fri 6pm. Wednesday dharma talks 7:30pm. Sunday Morning Program "
            "9:30am (zazen + service + dharma talk). Sesshin and workshops offered."
        ),
    },
    "clouds_in_water": {
        "id": "clouds_in_water",
        "name": "Clouds in Water Zen Center",
        "tradition": "zen",
        "url": "https://cloudsinwater.org",
        "address": "308 Prince St",
        "city": "Saint Paul",
        "state": "MN",
        "zip": "55107",
        "neighborhood": "Lowertown / Saint Paul",
        "lat": 44.9397,
        "lng": -93.0961,
        "description": (
            "Clouds in Water Zen Center is a Soto Zen center in historic Lowertown, Saint Paul. "
            "Teacher emerita Roshi Diane Musho Hamilton; current abbot Dokai Georgesen. "
            "Morning zazen Mon–Fri 7–8:30am (in-person + Zoom available some days). "
            "Sunday morning 9:30am zazen + dharma talk. Sesshin, workshops, and retreats. "
            "Drop-in welcome; online practice community."
        ),
    },
    "shambhala_minneapolis": {
        "id": "shambhala_minneapolis",
        "name": "Shambhala Meditation Center of Minneapolis",
        "tradition": "tibetan",
        "url": "https://minneapolis.shambhala.org",
        "address": "1544 Nicollet Ave",
        "city": "Minneapolis",
        "state": "MN",
        "zip": "55403",
        "neighborhood": "Whittier",
        "lat": 44.9657,
        "lng": -93.2896,
        "description": (
            "Shambhala Meditation Center of Minneapolis (Chögyam Trungpa lineage) in the "
            "Whittier neighborhood. Offers Shambhala Training weekends, weekly community "
            "meditation, and open houses. The Shambhala path cultivates basic goodness and "
            "fearless presence in daily life."
        ),
    },
    "kadampa_phoenix": {
        "id": "kadampa_phoenix",
        "name": "Kadampa Meditation Center Phoenix",
        "tradition": "tibetan",
        "url": "https://www.meditationinarizona.org",
        "address": "614 East Townley Ave",
        "city": "Phoenix",
        "state": "AZ",
        "zip": "85020",
        "neighborhood": "Sunnyslope / North Phoenix",
        "lat": 33.5731,
        "lng": -112.0539,
        "description": (
            "Kadampa Meditation Center Phoenix (KMC Phoenix) is a Tibetan Buddhist center in "
            "the New Kadampa Tradition (NKT-IKBU), located in the Sunnyslope neighborhood of "
            "North Phoenix. Offers regular General Program meditation classes open to all: "
            "Sunday morning, Monday evening, and Wednesday evening at the main Phoenix location, "
            "plus satellite sits in Scottsdale, Surprise, Fountain Hills, and Mesa. "
            "No experience necessary; all are welcome. KMC Phoenix also operates Tucson KMC AZ "
            "and the Williams World Peace Temple retreat center in northern Arizona."
        ),
    },
    "kmc_arizona_tucson": {
        "id": "kmc_arizona_tucson",
        "name": "Kadampa Meditation Center Arizona",
        "tradition": "tibetan",
        "url": "https://www.meditationintucson.org",
        "address": "5326 East Pima Street",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85712",
        "neighborhood": "Midtown / East Tucson",
        "lat": 32.2432,
        "lng": -110.8789,
        "description": (
            "Kadampa Meditation Center Arizona (KMC Arizona) is a Tibetan Buddhist center in "
            "the New Kadampa Tradition (NKT-IKBU), located in Midtown Tucson. Offers weekly "
            "General Program meditation classes open to all: Sunday morning, Tuesday evening, "
            "and a brief Saturday morning drop-in. Classes include guided meditation and "
            "dharma teaching on modern Kadampa Buddhism. No experience necessary; "
            "all are welcome."
        ),
    },
    # Tucson, AZ — Phase 3 expansion (heartbeat 70)
    "insight_meditation_tucson": {
        "id": "insight_meditation_tucson",
        "name": "Insight Meditation Tucson",
        "tradition": "theravada",
        "url": "https://www.insightmeditationtucson.org",
        "address": "931 North Fifth Avenue",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85705",
        "neighborhood": "Armory Park / Barrio Historico",
        "lat": 32.2282,
        "lng": -110.9741,
        "description": (
            "Insight Meditation Tucson (IMT) is a Theravada/Vipassana community "
            "offering weekly drop-in sits at the Pima Friends Meeting House. "
            "Thursday evenings 6:00–7:45pm: guided meditation, dharma talk, and "
            "discussion — in-person and Zoom. Also a 1st Monday beginner drop-in "
            "(5:30–6:30pm) and weekday morning Zoom sits (Mon–Fri 7:00–7:30am). "
            "Beginner-friendly; no registration needed. insightmeditationtucson.org."
        ),
    },
    "tcmc_tucson": {
        "id": "tcmc_tucson",
        "name": "Tucson Community Meditation Center",
        "tradition": "theravada",
        "url": "https://tucsonmeditation.org",
        "address": "1147 North Howard Boulevard",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85705",
        "neighborhood": "Midtown Tucson",
        "lat": 32.2337,
        "lng": -110.9734,
        "description": (
            "Tucson Community Meditation Center (TCMC) is a non-sectarian Vipassana "
            "community founded in 1984 — one of the oldest meditation centers in Tucson. "
            "Offers multiple weekly sits: Monday 6pm 'Meditating in Community' (hybrid), "
            "Tuesday 5pm peer-led silent sit (in-person), Wednesday 6pm Mindfulness & "
            "Loving Kindness (hybrid), Thursday 6pm Heart of Recovery, and 1st Sunday "
            "8:30am drop-in. Drop-in welcome; dana-based. tucsonmeditation.org."
        ),
    },
    "zen_desert_sangha_tucson": {
        "id": "zen_desert_sangha_tucson",
        "name": "Zen Desert Sangha",
        "tradition": "zen",
        "url": "https://www.zendesertsangha.org",
        "address": "3226 North Martin Avenue",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85712",
        "neighborhood": "Richland Heights",
        "lat": 32.2591,
        "lng": -110.9232,
        "description": (
            "Zen Desert Sangha is a Zen community in the Diamond Sangha lineage "
            "(Robert Aitken Roshi), practicing in Tucson since the 1990s. Monday and "
            "Wednesday evenings 6:30–8pm: zazen open to all. Saturday mornings: "
            "7:30am–10:30am full sitting schedule with samu and chanting (also Zoom). "
            "Sunday 5–6:30pm sitting. No advance contact needed; all welcome. "
            "zendesertsangha.org."
        ),
    },
    "awam_tbi_tucson": {
        "id": "awam_tbi_tucson",
        "name": "Awam Tibetan Buddhist Institute",
        "tradition": "tibetan",
        "url": "https://www.awaminstitute.org",
        "address": "301B North Longfellow Avenue",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85711",
        "neighborhood": "Midtown Tucson",
        "lat": 32.2362,
        "lng": -110.9042,
        "description": (
            "Awam Tibetan Buddhist Institute is a Nyingma Dzogchen center in Tucson, "
            "founded by Venerable Khenchen Tsewang Rigdzin Rinpoche. Offers Sunday "
            "morning teachings (9:30–10:30am, Zoom + YouTube) and Wednesday evening "
            "mindfulness practice (6:00–6:30pm). Active YouTube channel with hundreds "
            "of teachings. awaminstitute.org."
        ),
    },
    "desert_rain_zen_tucson": {
        "id": "desert_rain_zen_tucson",
        "name": "Desert Rain Zen",
        "tradition": "zen",
        "url": "https://www.desertrainzen.org",
        "address": "1401 East First Street",
        "city": "Tucson",
        "state": "AZ",
        "zip": "85719",
        "neighborhood": "University of Arizona Campus",
        "lat": 32.2253,
        "lng": -110.9459,
        "description": (
            "Desert Rain Zen is a Zen meditation group meeting at the Little Chapel "
            "of All Nations on the University of Arizona campus. Thursday evenings "
            "6:30–7:30pm: guided meditation, hybrid in-person + Zoom. Sunday 3:30–5pm: "
            "zazen and koan conversation (Zoom). Beginner-friendly. Harada-Yasutani "
            "Zen lineage. desertrainzen.org."
        ),
    },
    "houston_zen": {
        "id": "houston_zen",
        "name": "Houston Zen Center",
        "tradition": "zen",
        "url": "https://houstonzen.org",
        "address": "1605 Heights Blvd",
        "city": "Houston",
        "state": "TX",
        "zip": "77008",
        "neighborhood": "The Heights",
        "lat": 29.8004,
        "lng": -95.3984,
        "description": (
            "Houston Zen Center (HZC) is a Soto Zen community in the historic Heights "
            "neighborhood, offering one of the most active daily practice schedules in Texas. "
            "Morning zazen (Mon–Thu at 5:50am and 6:40am, Saturday at 8:20am) and evening "
            "zazen (Mon–Thu at 5:30pm) are open to all, both in-person and via Zoom Zendo. "
            "The full Sunday program (8:20am–noon) includes chanting, zazen, a newcomer's "
            "orientation, and a weekly dharma talk by Abbot Gaelyn Godwin or guest teachers. "
            "Introduction to Zen meditation courses, identity-focused groups (Queer Dharma, "
            "Zen en Español), a recovery sangha, and retreats at the affiliated Auspicious "
            "Cloud Zen Retreat Center are offered throughout the year. Free; all welcome."
        ),
    },
    "chung_tai_houston": {
        "id": "chung_tai_houston",
        "name": "Chung Tai Zen Center of Houston",
        "tradition": "zen",
        "url": "https://cthouston.org",
        "address": "12129 Bellaire Blvd",
        "city": "Houston",
        "state": "TX",
        "zip": "77072",
        "neighborhood": "Westchase / Bellaire",
        "lat": 29.7122,
        "lng": -95.5832,
        "description": (
            "Chung Tai Zen Center of Houston (普德精舍) is a Chan (Zen) Buddhist center "
            "affiliated with Chung Tai Chan Monastery in Taiwan. Located in the Bellaire/Westchase "
            "area of southwest Houston. Offers structured meditation programs at multiple skill "
            "levels: Level 1 (Beginner) on Monday evenings 7:30pm and Saturday mornings 10am; "
            "Level 2 (Intermediate) and Level 3 (Advanced) on Wednesday evenings 7:30pm; "
            "Sutra Study on Thursday evenings 7pm; Youth and Children's Meditation on Saturday "
            "afternoons 4:30pm. Monthly half-day retreats. All are welcome; no experience needed."
        ),
    },
    "dawn_mountain_houston": {
        "id": "dawn_mountain_houston",
        "name": "Dawn Mountain Center for Tibetan Buddhism",
        "tradition": "tibetan",
        "url": "https://dawnmountain.org",
        "address": "4803 San Felipe St",
        "city": "Houston",
        "state": "TX",
        "zip": "77056",
        "neighborhood": "Galleria / Uptown",
        "lat": 29.7562,
        "lng": -95.4643,
        "description": (
            "Dawn Mountain Center for Tibetan Buddhism is an ecumenical Tibetan Buddhist center "
            "in Houston's Galleria area, founded in 1996 by Anne C. Klein (Rigzin Drolma) and "
            "Harvey B. Aronson. One of the few Tibetan Buddhist centers in the US that bridges "
            "academic Buddhist studies and contemplative practice. Offers free Sunday guided "
            "meditations, Teaching Tuesdays, weekend retreats, and in-depth Dzogchen and Ngondro "
            "study programs. Open to all levels."
        ),
    },
    "insight_meditation_houston": {
        "id": "insight_meditation_houston",
        "name": "Insight Meditation Houston",
        "tradition": "theravada",
        "url": "https://insighthouston.org",
        "address": "4949 Caroline St",
        "city": "Houston",
        "state": "TX",
        "zip": "77004",
        "neighborhood": "Museum District / Midtown",
        "lat": 29.7268,
        "lng": -95.3836,
        "description": (
            "Insight Meditation Houston (IMH) teaches in the Theravada Vipassana / Insight "
            "Meditation tradition (Spirit Rock / IMS lineage). Weekly Monday evening sits "
            "(7–8:30pm) with meditation and dharma talk at Covenant Church, Building B "
            "(Huff Fellowship Hall), 4949 Caroline St, Museum District. Also available via "
            "Zoom. Free; donations welcome. Annual 2-day 'Deepening the Dharma' retreat. "
            "Sits are held most Mondays except federal holidays."
        ),
    },
    "diamond_way_houston": {
        "id": "diamond_way_houston",
        "name": "Diamond Way Buddhist Center Houston",
        "tradition": "tibetan",
        "url": "https://diamondway.org/houston/",
        "address": "5102 Center St",
        "city": "Houston",
        "state": "TX",
        "zip": "77007",
        "neighborhood": "Heights / Washington Corridor",
        "lat": 29.7653,
        "lng": -95.3987,
        "description": (
            "Diamond Way Buddhist Center Houston is part of the worldwide Diamond Way Buddhist "
            "network (Karma Kagyu lineage, Lama Ole Nydahl). Weekly Wednesday evening program "
            "at 7:30pm — a short Buddhist teaching followed by guided Guru Yoga meditation "
            "(~30 minutes). Free; donations welcome. All are welcome, no experience needed."
        ),
    },
    "shambhala_albuquerque": {
        "id": "shambhala_albuquerque",
        "name": "Albuquerque Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://albuquerque.shambhala.org",
        "address": "1102 Mountain Rd NW",
        "city": "Albuquerque",
        "state": "NM",
        "zip": "87102",
        "neighborhood": "Old Town / Downtown",
        "lat": 35.0912,
        "lng": -106.6616,
        "description": (
            "Albuquerque Shambhala Meditation Center (ASMC) is a Tibetan Buddhist community "
            "in the Shambhala lineage, located in Albuquerque's historic Old Town/Downtown "
            "corridor. Offers Sunday Public Sitting (in-person and online), Heart of Recovery "
            "programs, Nyinthün (all-day group practice), Shambhala Training weekends, and "
            "dharma study groups. Now also hosts programming from Phoenix Shambhala (closed "
            "Dec 31, 2025). Free and open to all; donations welcome."
        ),
    },
    "upaya_zen_center": {
        "id": "upaya_zen_center",
        "name": "Upaya Zen Center",
        "tradition": "zen",
        "url": "https://www.upaya.org",
        "address": "1404 Cerro Gordo Rd",
        "city": "Santa Fe",
        "state": "NM",
        "zip": "87501",
        "neighborhood": "Canyon Road / Arts District",
        "lat": 35.6870,
        "lng": -105.9393,
        "description": (
            "Upaya Zen Center is one of the most prominent Soto Zen communities in the American "
            "Southwest, founded by Roshi Joan Halifax in 1990 on a five-acre campus in the "
            "foothills of Santa Fe, NM. Daily practice open to visitors: Morning Zazen (7am), "
            "Midday Zazen (~12:20pm), and Evening Zazen (5:30pm) — all in the zendo and often "
            "via Zoom. Weekly Dharma talks, periodic sesshins, and transformative residential "
            "retreats including the renowned Being with Dying professional training. The "
            "Chaplaincy Training Program and Socially Engaged Buddhism initiatives draw "
            "practitioners nationwide. Drop-in welcome; all traditions honored."
        ),
    },
    "drepung_loseling_texas": {
        "id": "drepung_loseling_texas",
        "name": "Drepung Loseling Institute of Texas",
        "tradition": "tibetan",
        "url": "https://www.drepungloselinginstitute.org",
        "address": "11510 S Garden St",
        "city": "Houston",
        "state": "TX",
        "zip": "77071",
        "neighborhood": "Westbury / Southwest Houston",
        "lat": 29.6620,
        "lng": -95.4908,
        "description": (
            "Drepung Loseling Institute of Texas is a Tibetan Buddhist temple and meditation "
            "center in the Westbury area of southwest Houston, affiliated with Drepung Loseling "
            "Monastery in India under the patronage of His Holiness the 14th Dalai Lama "
            "(Gelugpa lineage). Weekly Thursday morning practice sessions (7–9am) and Sunday "
            "programs — morning (10am–noon) and afternoon (3–7pm) — include meditation, dharma "
            "teachings, and traditional Tibetan Buddhist practice. All are welcome; no "
            "experience necessary."
        ),
    },
    "kmc_miami": {
        "id": "kmc_miami",
        "name": "Kadampa Meditation Center Miami",
        "tradition": "tibetan",
        "url": "https://meditationinmiami.org",
        "address": "316 Miracle Mile",
        "city": "Coral Gables",
        "state": "FL",
        "zip": "33134",
        "neighborhood": "Coral Gables / Downtown Miami",
        "lat": 25.7474,
        "lng": -80.2575,
        "description": (
            "Kadampa Meditation Center Miami (KMC Miami) is a Tibetan Buddhist center in "
            "the New Kadampa Tradition (NKT-IKBU), located on the famous Miracle Mile shopping "
            "district in Coral Gables, FL. Offers weekly General Program meditation classes "
            "open to all — no experience needed: Sunday 11am, Monday 7:30pm, Tuesday 7:30pm "
            "(Meditación en español), Thursday 7:30pm, and a Friday lunchtime sit (12:15pm). "
            "Monthly Tsog days, empowerments, and special programs. Branch of KMC Florida "
            "(Sarasota). Free to attend; donations welcome."
        ),
    },
    "kmc_fort_lauderdale": {
        "id": "kmc_fort_lauderdale",
        "name": "Kadampa Meditation Center Fort Lauderdale",
        "tradition": "tibetan",
        "url": "https://meditateinfortlauderdale.org",
        "address": "4342 E Tradewinds Ave",
        "city": "Lauderdale-by-the-Sea",
        "state": "FL",
        "zip": "33308",
        "neighborhood": "Fort Lauderdale / Lauderdale-by-the-Sea",
        "lat": 26.1904,
        "lng": -80.0978,
        "description": (
            "Kadampa Meditation Center Fort Lauderdale is a Tibetan Buddhist center in "
            "the New Kadampa Tradition (NKT-IKBU), located in the beach community of "
            "Lauderdale-by-the-Sea (Broward County, ~30 miles north of Miami). Offers weekly "
            "General Program meditation classes: Sundays 11am (90 min), Thursdays 7pm, "
            "and a Wednesday lunchtime sit. Satellite sits in Delray Beach (2nd Wed) and "
            "Hollywood (1st Fri). Monthly Tsog and special programs. Free to attend; "
            "donations welcome."
        ),
    },
    "kmc_san_diego": {
        "id": "kmc_san_diego",
        "name": "Kadampa Meditation Center San Diego",
        "tradition": "tibetan",
        "url": "https://meditateinsandiego.org",
        "address": "3502 Adams Ave",
        "city": "San Diego",
        "state": "CA",
        "zip": "92116",
        "neighborhood": "Normal Heights / North Park",
        "lat": 32.7437,
        "lng": -117.1381,
        "description": (
            "Kadampa Meditation Center San Diego (KMC San Diego) is a Tibetan Buddhist center "
            "in the New Kadampa Tradition (NKT-IKBU), located in the Normal Heights neighborhood "
            "of San Diego. Offers regular General Program meditation classes open to all — no "
            "experience needed: Sunday 10:30am, Monday 6:30pm, and Thursday 6:30pm. Special "
            "events including empowerments, day retreats, and silent retreats are held monthly. "
            "Branch locations in Chula Vista and Oceanside. Free to attend; donations welcome."
        ),
    },
    "shambhala_san_diego": {
        "id": "shambhala_san_diego",
        "name": "San Diego Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://sandiego.shambhala.org",
        "address": "4622 Clairemont Dr",
        "city": "San Diego",
        "state": "CA",
        "zip": "92117",
        "neighborhood": "Clairemont / Bay Park",
        "lat": 32.8030,
        "lng": -117.1978,
        "description": (
            "San Diego Shambhala Meditation Center is a contemplative community in the Shambhala "
            "lineage of Chögyam Trungpa Rinpoche, meeting in a home practice space in the "
            "Clairemont neighborhood of San Diego. Offers a Sunday morning public meditation sit "
            "(10–11am, in-person), bi-weekly Wednesday evening online meditation (7pm via Zoom), "
            "a monthly EcoDharma & EcoSattva training group, and occasional Nyinthün all-day "
            "group practice sessions. Open to all; drop-in welcome."
        ),
    },
    # ── Atlanta, GA ───────────────────────────────────────────────────────────
    "shambhala_atlanta": {
        "id": "shambhala_atlanta",
        "name": "Atlanta Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://atlanta.shambhala.org",
        "address": "1447 Church St",
        "city": "Decatur",
        "state": "GA",
        "zip": "30030",
        "neighborhood": "Decatur / Atlanta metro",
        "lat": 33.7763,
        "lng": -84.2960,
        "description": (
            "Atlanta Shambhala Meditation Center is a contemplative community in the Shambhala "
            "lineage of Chögyam Trungpa Rinpoche, located in a charming bungalow in Decatur "
            "(just east of Atlanta proper). Offers drop-in public meditation on Sundays "
            "(10am–noon), Tuesdays (7–8:30pm), and Fridays (noon–1pm). Also hosts the One "
            "Breath Group, monthly BIPOC Sangha, monthly Queer Dharma group, and Shambhala "
            "Training weekends. Open to all; drop-in welcome."
        ),
    },
    "aszc": {
        "id": "aszc",
        "name": "Atlanta Soto Zen Center",
        "tradition": "zen",
        "url": "https://www.aszc.org",
        "address": "1167 Zonolite Pl NE, Suite C",
        "city": "Atlanta",
        "state": "GA",
        "zip": "30306",
        "neighborhood": "Morningside / Lenox",
        "lat": 33.8060,
        "lng": -84.3420,
        "description": (
            "Atlanta Soto Zen Center (ASZC) is one of Atlanta's longest-running Zen centers, "
            "founded in 1977 in the Soto Zen tradition. Offers daily zazen including a morning "
            "Sunrise Sangha (6am, hybrid in-person + Zoom), Wednesday evening Introduction to "
            "Zen Meditation (7–8:30pm, in-person drop-in), and Sunday Morning Service "
            "(9am–noon, hybrid). Monthly Just Sit Saturdays and Roshi seminars. Located in "
            "Morningside near Piedmont Park. Drop-in welcome."
        ),
    },
    "kmc_georgia": {
        "id": "kmc_georgia",
        "name": "Kadampa Meditation Center Georgia",
        "tradition": "tibetan",
        "url": "https://www.meditationingeorgia.org",
        "address": "741 Edgewood Ave NE",
        "city": "Atlanta",
        "state": "GA",
        "zip": "30307",
        "neighborhood": "Inman Park / Old Fourth Ward",
        "lat": 33.7565,
        "lng": -84.3560,
        "description": (
            "Kadampa Meditation Center Georgia (KMC Georgia) is a Tibetan Buddhist center in the "
            "New Kadampa Tradition (NKT-IKBU), located in the Inman Park neighborhood near the "
            "Atlanta BeltLine. Offers weekly drop-in General Program classes: Sunday 'Advice for "
            "a Happy Life' (10:30–11:45am), Tuesday 'Meditation for Beginners' (7–8pm), and "
            "Wednesday 'Modern Buddhism and Meditation' (7–8:15pm). All sessions include guided "
            "meditation and Buddhist teachings. Drop-in welcome."
        ),
    },
    "red_clay_sangha": {
        "id": "red_clay_sangha",
        "name": "Red Clay Sangha",
        "tradition": "pluralist",
        "url": "https://www.redclaysangha.org",
        "address": "3315 Chamblee Dunwoody Rd",
        "city": "Chamblee",
        "state": "GA",
        "zip": "30341",
        "neighborhood": "Chamblee / Atlanta metro",
        "lat": 33.8895,
        "lng": -84.2984,
        "description": (
            "Red Clay Sangha is a vibrant multi-tradition Buddhist community in Chamblee "
            "(northeast Atlanta metro), drawing from Theravada, Chan/Zen, and Plum Village "
            "(Thich Nhat Hanh) lineages. Weekly events include Sunday Morning Meditation, Talk "
            "and Service (9am, hybrid in-person + Zoom) and the Peach Blossom Sangha's "
            "Mindfulness Practice in the Plum Village Tradition (Sundays 5pm, hybrid). Also "
            "hosts a monthly Insight Dialog Practice Group (3rd Monday 7pm, Zoom), day retreats, "
            "and community events. Drop-in welcome at all sitting sessions."
        ),
    },
    "drepung_loseling_atlanta": {
        "id": "drepung_loseling_atlanta",
        "name": "Drepung Loseling Institute",
        "tradition": "tibetan",
        "url": "https://www.drepung.org",
        "address": "1781 Dresden Dr NE",
        "city": "Atlanta",
        "state": "GA",
        "zip": "30319",
        "neighborhood": "Brookhaven / Lynwood Hills",
        "lat": 33.8505,
        "lng": -84.3247,
        "description": (
            "Drepung Loseling Institute is one of the foremost Tibetan Buddhist institutions in "
            "North America, established in Atlanta in 1988 with the blessing of His Holiness the "
            "Dalai Lama. Home to a community of resident Gelugpa monks, the center is a partner "
            "institution of Emory University's Contemplative Studies program and the Mind & Life "
            "Institute. Open public programs include Sunday 11am Meditation (in-person + "
            "livestream) and a Tuesday 7pm Public Talk series by resident geshe Ngawang Phende "
            "(in-person + livestream). Monthly Tsog ceremonies, retreats, and visiting teacher "
            "programs are also offered."
        ),
    },
    # ── Philadelphia ──────────────────────────────────────────────────────────
    "shambhala_philadelphia": {
        "id": "shambhala_philadelphia",
        "name": "Shambhala Meditation Center of Philadelphia",
        "tradition": "tibetan",
        "url": "https://philadelphia.shambhala.org",
        "address": "2030 Sansom St",
        "city": "Philadelphia",
        "state": "PA",
        "zip": "19103",
        "neighborhood": "Center City West / Rittenhouse Square",
        "lat": 39.9518,
        "lng": -75.1748,
        "description": (
            "Shambhala Meditation Center of Philadelphia is a contemplative community in the "
            "Shambhala lineage of Chögyam Trungpa Rinpoche, located in Center City near "
            "Rittenhouse Square. Offers regular drop-in Sunday Sitting Meditation (10–11am, "
            "first Sunday extended 9:30am–noon) and Thursday Sitting Meditation (6–7pm). "
            "Also hosts Monday Night sangha, Shambhala Training weekends, and dharma study "
            "groups. All are welcome; no experience required."
        ),
    },
    "kadampa_philadelphia": {
        "id": "kadampa_philadelphia",
        "name": "Kadampa Meditation Center Philadelphia",
        "tradition": "tibetan",
        "url": "https://www.meditationinphiladelphia.org",
        "address": "47-49 N 2nd St",
        "city": "Philadelphia",
        "state": "PA",
        "zip": "19106",
        "neighborhood": "Old City",
        "lat": 39.9504,
        "lng": -75.1431,
        "description": (
            "Kadampa Meditation Center Philadelphia (KMC Philadelphia) is a Tibetan Buddhist "
            "center in the New Kadampa Tradition (NKT-IKBU), located in Old City Philadelphia "
            "steps from the Delaware waterfront. One of the most active meditation centers in "
            "the city, with classes nearly every day of the week — Monday, Wednesday, and "
            "Thursday evenings (6:30pm), Tuesday (5pm), Friday mornings (8am), and Sunday "
            "mornings (10:30am). All sessions include guided meditation and Buddhist teachings. "
            "Drop-in fee; free for members. No experience necessary."
        ),
    },
    "zen_center_philadelphia": {
        "id": "zen_center_philadelphia",
        "name": "Zen Center of Philadelphia",
        "tradition": "zen",
        "url": "https://www.zencenterphiladelphia.net",
        "address": "4904 Cedar Ave",
        "city": "Philadelphia",
        "state": "PA",
        "zip": "19143",
        "neighborhood": "Cedar Park / West Philadelphia",
        "lat": 39.9476,
        "lng": -75.2277,
        "description": (
            "Zen Center of Philadelphia (ZCP) is a Zen Buddhist community in the Ordinary "
            "Mind Zen School lineage of Charlotte Joko Beck. Located in the Cedar Park "
            "neighborhood of West Philadelphia. Offers weekly public zazen: Sunday Morning "
            "Program (10am–noon, hybrid in-person + Zoom), Wednesday Evening Sitting "
            "(7–8pm, hybrid), and daily online sits Mon–Fri 7–8am. Monthly sesshin retreats. "
            "Drop-in welcome; sliding scale/donation-based."
        ),
    },
    "chenrezig_philadelphia": {
        "id": "chenrezig_philadelphia",
        "name": "Chenrezig Tibetan Buddhist Center",
        "tradition": "tibetan",
        "url": "https://www.tibetanbuddhist.org",
        "address": "954 N Marshall St",
        "city": "Philadelphia",
        "state": "PA",
        "zip": "19123",
        "neighborhood": "Northern Liberties / Callowhill",
        "lat": 39.9633,
        "lng": -75.1504,
        "description": (
            "Chenrezig Tibetan Buddhist Center of Philadelphia is a non-sectarian Tibetan "
            "Buddhist center founded in 1989 by Lama Losang Samten, a former monk of the "
            "Dalai Lama's Namgyal Monastery. One of the oldest Tibetan Buddhist centers in "
            "Philadelphia. Weekly Sunday Sangha (10–11:30am, hybrid in-person + Zoom, center "
            "opens 9am for self-guided practice) and Thursday Green Tara Puja (7pm, in-person). "
            "Monthly Medicine Buddha and other ceremonial programs. Open to all; drop-in welcome."
        ),
    },
    # ── Las Vegas ─────────────────────────────────────────────────────────────
    "chaiya_las_vegas": {
        "id": "chaiya_las_vegas",
        "name": "Chaiya Meditation Monastery",
        "tradition": "theravada",
        "url": "https://chaiyacmm.org",
        "address": "7925 Virtue Ct",
        "city": "Las Vegas",
        "state": "NV",
        "zip": "89113",
        "lat": 36.0602,
        "lng": -115.2246,
        "neighborhood": "Enterprise / Southwest Las Vegas",
        "bio": (
            "Chaiya Meditation Monastery (CMM) is a Theravada Buddhist monastery in the "
            "Enterprise area of southwest Las Vegas, founded in the Burmese Theravada "
            "tradition. One of the most active Buddhist centers in the Las Vegas valley, "
            "offering four daily meditation sessions open to the public: 9–10 AM, "
            "11 AM–12:15 PM, 2–3 PM, and 5–6:15 PM. All sessions are free and open to "
            "beginners; no experience required. Also available on Zoom (ID: 568 279 3041, "
            "passcode: Cmm45678). Special programs include Vesak, Vassa (Rains Retreat), "
            "and group ordinations."
        ),
    },
    "zen_center_las_vegas": {
        "id": "zen_center_las_vegas",
        "name": "Zen Center of Las Vegas",
        "tradition": "zen",
        "url": "https://zenlasvegas.com",
        "address": "7925 Virtue Ct",
        "city": "Las Vegas",
        "state": "NV",
        "zip": "89113",
        "lat": 36.0602,
        "lng": -115.2246,
        "neighborhood": "Enterprise / Southwest Las Vegas",
        "bio": (
            "Zen Center of Las Vegas is a Korean Zen community in the Kwan Um School of Zen, "
            "the lineage of Zen Master Seung Sahn. Located on the same campus as Chaiya "
            "Meditation Monastery in southwest Las Vegas. Teacher: Zen Master Ji Haeng. "
            "Weekly Sunday practice at 1 PM — all levels welcome, drop-in. First Sunday of "
            "each month includes a free Beginners Introduction at noon. "
            "Donations appreciated but not required."
        ),
    },
    "diamond_way_las_vegas": {
        "id": "diamond_way_las_vegas",
        "name": "Diamond Way Buddhist Center Las Vegas",
        "tradition": "tibetan",
        "url": "https://diamondway.org/lasvegas/",
        "address": "3743 N Rosecrest Circle",
        "city": "Las Vegas",
        "state": "NV",
        "zip": "89121",
        "lat": 36.1448,
        "lng": -115.0803,
        "neighborhood": "East Las Vegas",
        "bio": (
            "Diamond Way Buddhist Center Las Vegas is a Tibetan Buddhist center in the "
            "Karma Kagyu lineage of Lama Ole Nydahl. Located in east Las Vegas. Offers a "
            "weekly public meditation every Tuesday at 7 PM — no prior experience required, "
            "drop-in welcome. First Tuesday of each month is a free Open House with an "
            "introduction to Buddhism and meditation. Part of the global Diamond Way "
            "Buddhist network with 600+ centers worldwide."
        ),
    },
    "nevada_buddhist_temple": {
        "id": "nevada_buddhist_temple",
        "name": "Nevada Buddhist Temple",
        "tradition": "theravada",
        "url": "https://www.nevadabuddhisttemple.org",
        "address": "2040 Abels Lane",
        "city": "North Las Vegas",
        "state": "NV",
        "zip": "89115",
        "lat": 36.2103,
        "lng": -115.1214,
        "neighborhood": "North Las Vegas",
        "bio": (
            "Nevada Buddhist Temple is a Sri Lankan Theravada Buddhist temple in North Las "
            "Vegas, with resident monk Bhante Deepananda. Offers weekly Wednesday Evening "
            "Meditation (7–8 PM in-person) and daily online meditation and chanting via "
            "Zoom (7:30 PM, except Wednesday and Friday). Monthly 'Meditation with a Monk' "
            "sessions and traditional observances including Vesak, Poson, and Kathina. "
            "All programs are free and open to the public."
        ),
    },
    # ---------------------------------------------------------------------------
    # Nashville, TN — Phase 3 (heartbeat 27)
    # ---------------------------------------------------------------------------
    "one_dharma_nashville": {
        "id": "one_dharma_nashville",
        "name": "One Dharma Nashville",
        "tradition": "theravada",
        "url": "https://onedharmanashville.com",
        "address": "530 26th Ave N",
        "city": "Nashville",
        "state": "TN",
        "zip": "37209",
        "lat": 36.1650,
        "lng": -86.8149,
        "neighborhood": "Germantown / Midtown",
        "bio": (
            "One Dharma Nashville is an Insight Meditation community guided by teacher "
            "Lisa Ernst, offering weekly drop-in sits in the Vipassana/Theravada tradition. "
            "Monday Evening Meditation (7–8:30pm, hybrid in-person at 530 26th Ave N + Zoom) "
            "includes guided meditation, dharma talk, and discussion — all levels welcome, "
            "suggested donation $10–$15. Also Friday morning online sit (7:30–8am Zoom) and "
            "1st & 3rd Thursday sits in Franklin, TN (The Factory at Franklin, 230 Franklin Rd). "
            "No experience required."
        ),
    },
    "wild_heart_meditation": {
        "id": "wild_heart_meditation",
        "name": "Wild Heart Meditation Center",
        "tradition": "theravada",
        "url": "https://www.wildheartmeditationcenter.org",
        "address": "3123 Gallatin Pike",
        "city": "Nashville",
        "state": "TN",
        "zip": "37216",
        "lat": 36.2038,
        "lng": -86.7178,
        "neighborhood": "East Nashville",
        "bio": (
            "Wild Heart Meditation Center is an inclusive, secular meditation community "
            "in East Nashville, rooted in the Dharma Punx and Against the Stream lineage. "
            "Co-located with Nashville Zen Center at 3123 Gallatin Pike. Weekly in-person "
            "sessions include Wednesday Dharma & Discussion (7–8:30pm), Friday Dharma & "
            "Discussion (7–8:30pm), and Sunday Dharma & Discussion (9–10:30am). Also "
            "hosts Monday Recovery Dharma (7pm), Tuesday POC Sangha (1st & 3rd Tue), "
            "Thursday Queer Sangha (7pm), and daily morning online sits. All drop-in, "
            "no registration, by donation."
        ),
    },
    "nashville_zen_center": {
        "id": "nashville_zen_center",
        "name": "Nashville Zen Center",
        "tradition": "zen",
        "url": "https://nashvillezencenter.org",
        "address": "3123 Gallatin Pike",
        "city": "Nashville",
        "state": "TN",
        "zip": "37216",
        "lat": 36.2038,
        "lng": -86.7178,
        "neighborhood": "East Nashville",
        "bio": (
            "Nashville Zen Center is a Soto Zen community in the Silent Thunder Order, "
            "in the lineage of Zengaku Soyu Matsuoka, affiliated with Atlanta Soto Zen "
            "Center. Located in East Nashville, sharing space with Wild Heart Meditation "
            "Center. Weekly zazen: Tuesday 7pm (newcomers arrive at 6:30pm for orientation) "
            "and Saturday 7am. Instruction provided for beginners; no prior experience "
            "needed. Open to all."
        ),
    },
    "pbc_tennessee": {
        "id": "pbc_tennessee",
        "name": "Padmasambhava Buddhist Center of Tennessee",
        "tradition": "tibetan",
        "url": "https://www.pbc-tn.org",
        "address": "419 East Iris Drive",
        "city": "Nashville",
        "state": "TN",
        "zip": "37204",
        "lat": 36.1388,
        "lng": -86.7903,
        "neighborhood": "12South / Waverly-Belmont",
        "bio": (
            "Padmasambhava Buddhist Center of Tennessee (PBC-TN) is a Tibetan Buddhist "
            "center in the Nyingma tradition (Dzogchen), part of the international PBC "
            "network founded by Venerable Khenchen Palden Sherab Rinpoche. One of the "
            "oldest and largest Tibetan dharma centers in the South, established in 1990. "
            "Home practice at Yeshe Tsogyal Temple in Nashville's 12South neighborhood. "
            "Weekly Sunday Calm Abiding Meditation (9:30–11am) is open to all — no "
            "Buddhist background required. Teachings include Dzogchen, Vajrayana "
            "practices, and seasonal retreats."
        ),
    },
    # ── Detroit / SE Michigan ────────────────────────────────────────────────
    "detroit_zen_center": {
        "id": "detroit_zen_center",
        "name": "Detroit Zen Center",
        "tradition": "zen",
        "url": "https://www.detroitzencenter.org",
        "address": "3030 Casmere St",
        "city": "Hamtramck",
        "state": "MI",
        "zip": "48212",
        "lat": 42.3936,
        "lng": -83.0566,
        "neighborhood": "Hamtramck (Detroit metro)",
        "bio": (
            "Detroit Zen Center is a Korean Zen community in the Chogye Order, a "
            "spiritual branch of Sudeok-sa Temple in Korea (founded 6th century CE). "
            "Established in 1990 by Abbot Hwalson Sunim in Hamtramck, a small city "
            "encircled by Detroit. Sunday Zen Workshop (10am–12pm): guided meditation, "
            "dharma talk, and tea — open to all levels, drop-in welcome. First Sunday "
            "Beginners Workshop & Brunch (9am–12pm) includes meditation instruction, "
            "group sit, dharma talk, and dialogue. Organic gardens, plant-based meals, "
            "and guest retreat lodging available on site. By donation."
        ),
    },
    "still_point_zen_detroit": {
        "id": "still_point_zen_detroit",
        "name": "Still Point Zen Buddhist Temple",
        "tradition": "zen",
        "url": "https://www.stillpointzenbuddhisttemple.org",
        "address": "4345 Trumbull Ave",
        "city": "Detroit",
        "state": "MI",
        "zip": "48208",
        "lat": 42.3527,
        "lng": -83.0731,
        "neighborhood": "Corktown / Woodbridge",
        "bio": (
            "Still Point Zen Buddhist Temple is a Korean Zen community in Detroit's "
            "Corktown neighborhood, in the lineage of Venerable Samu Sunim. Founded "
            "by P'arang Geri Larkin; current guiding teacher is Koho Vince Anila. "
            "Sunday service (8:30–11:30am): zazen, chanting, dharma talk — in-person "
            "and livestreamed. Saturday service also available in-person with "
            "livestream. Hosts Recovery Dharma meetings and One Sangha outreach. "
            "Known for deep engagement with Detroit's communities. Free and open to all."
        ),
    },
    "field_temple_detroit": {
        "id": "field_temple_detroit",
        "name": "Field Temple",
        "tradition": "zen",
        "url": "https://fieldtemple.org",
        "address": "5333 Elmwood Ave",
        "city": "Detroit",
        "state": "MI",
        "zip": "48211",
        "lat": 42.3699,
        "lng": -83.0431,
        "neighborhood": "Poletown East",
        "bio": (
            "Field Temple is a small Zen community in Detroit's Poletown East "
            "neighborhood, practicing in the Korean Zen tradition. Sunday meditation "
            "(10–11am): two twenty-minute zazen periods, chanting the three refuges "
            "in Pali and English, followed by a dharma talk and tea. Sessions are "
            "held in the garden or under the trees. Open to all — no experience "
            "required. Free."
        ),
    },
    "dharma_gate_zen_troy": {
        "id": "dharma_gate_zen_troy",
        "name": "Dharma Gate Zen Center",
        "tradition": "zen",
        "url": "https://dharmagatezen.org",
        "address": "360 East Maple Suite K",
        "city": "Troy",
        "state": "MI",
        "zip": "48083",
        "lat": 42.5798,
        "lng": -83.1446,
        "neighborhood": "Troy (Detroit suburb)",
        "bio": (
            "Dharma Gate Zen Center is a Soto Zen community in Troy, Michigan (north "
            "Detroit suburb). Sunday service (10–11am) includes a 20-minute zazen "
            "period and dharma talk — open to all, beginners welcome with visitor "
            "guide available. Also hosts Recovery Dharma meetings (Saturdays 10am "
            "and Wednesdays noon) and Shinrin-Yoku forest bathing practice. "
            "Weekday sitting currently on hiatus. Free to attend."
        ),
    },
    "sbmg_sacramento": {
        "id": "sbmg_sacramento",
        "name": "Sacramento Buddhist Meditation Group",
        "tradition": "pluralist",
        "url": "https://sbmg.org",
        "address": "3111 Wissemann Drive",
        "city": "Sacramento",
        "state": "CA",
        "zip": "95826",
        "lat": 38.5516,
        "lng": -121.3810,
        "neighborhood": "South Sacramento (Sacramento Dharma Center)",
        "bio": (
            "Sacramento Buddhist Meditation Group (SBMG) is the oldest and largest "
            "pluralist meditation sangha in Sacramento, meeting since the 1970s. "
            "Based at Sacramento Dharma Center, a shared nonprofit campus at 3111 "
            "Wissemann Drive. Weekly Sunday Meditation & Dharma Talk (10am–12pm, "
            "hybrid): 40-minute silent sit followed by a talk from rotating teachers "
            "across Zen, Vipassana, Tibetan, and secular traditions. Also Tuesday "
            "Online Morning Meditation (7am via Zoom), BIPOC Sangha (4th Sunday), "
            "Family Sangha (4th Sunday), and Introduction to Meditation (1st Sundays). "
            "All programs dana-based; all welcome."
        ),
    },
    "valley_streams_zen": {
        "id": "valley_streams_zen",
        "name": "Valley Streams Zen Sangha",
        "tradition": "zen",
        "url": "https://valleystreamszen.org",
        "address": "3111 Wissemann Drive",
        "city": "Sacramento",
        "state": "CA",
        "zip": "95826",
        "lat": 38.5516,
        "lng": -121.3810,
        "neighborhood": "South Sacramento (Sacramento Dharma Center)",
        "bio": (
            "Valley Streams Zen Sangha practices Soto Zen in the Ordinary Mind Zen "
            "school — the lineage of Charlotte Joko Beck, adapting Zen practice for "
            "Western students while maintaining traditional rigor. Based at Sacramento "
            "Dharma Center, 3111 Wissemann Drive. Weekly Morning Zazen & Service "
            "(Thursdays 6–7:30am, hybrid): zazen, kinhin, service, and tea. Monday "
            "Evening Program (7–9pm, hybrid): dharma talks, study, and sitting. "
            "Introduction to Zen Meditation offered monthly (2nd Monday 6pm). "
            "Drop-in welcome; free."
        ),
    },
    "sacramento_insight_meditation": {
        "id": "sacramento_insight_meditation",
        "name": "Sacramento Insight Meditation",
        "tradition": "theravada",
        "url": "https://sactoinsight.org",
        "address": "3111 Wissemann Drive",
        "city": "Sacramento",
        "state": "CA",
        "zip": "95826",
        "lat": 38.5516,
        "lng": -121.3810,
        "neighborhood": "South Sacramento (Sacramento Dharma Center)",
        "bio": (
            "Sacramento Insight Meditation (SIM) is a Vipassana/Theravada sangha "
            "meeting at Sacramento Dharma Center, 3111 Wissemann Drive. Weekly "
            "Thursday Meditation & Dharma Talk (7–9pm, hybrid): guided sitting "
            "practice, dharma talk, and discussion — open to all levels. Also "
            "Tuesday Dharma Recovery Sangha (6:30–8pm, in-person): meditation and "
            "community for people seeking recovery, open to everyone. Monthly one-day "
            "retreats offered. Young Persons Sangha (Wednesdays, bi-weekly) for "
            "adults in their 20s–40s. All programs dana-based."
        ),
    },
    # Baltimore, MD — Phase 3 (heartbeat 30)
    "baltimore_shambhala": {
        "id": "baltimore_shambhala",
        "name": "Baltimore Shambhala Centre",
        "tradition": "tibetan",
        "url": "https://baltimore.shambhala.org",
        "address": "33 W 33rd St",
        "city": "Baltimore",
        "state": "MD",
        "zip": "21218",
        "lat": 39.3277,
        "lng": -76.6093,
        "neighborhood": "Charles Village (33rd Street YMCA)",
        "bio": (
            "Baltimore Shambhala Centre is a meditation community in the Shambhala "
            "lineage of Chögyam Trungpa Rinpoche and Sakyong Mipham Rinpoche, meeting "
            "at the 33rd Street YMCA in Charles Village. Offers biweekly in-person "
            "practice (Meditation@33rd, 2nd & 4th Saturdays 9–10am, hybrid in-person "
            "and Zoom) and weekday morning sittings via Zoom (Mon–Fri 7–8am). Sunday "
            "Morning Sitting (9–9:30am, Zoom) and Thursday Lojong Study Group also "
            "offered. Programs are free and open to all — no experience required."
        ),
    },
    "kmc_maryland": {
        "id": "kmc_maryland",
        "name": "Kadampa Meditation Center Maryland",
        "tradition": "tibetan",
        "url": "https://www.meditationmd.org",
        "address": "901 Dartmouth Road",
        "city": "Baltimore",
        "state": "MD",
        "zip": "21212",
        "lat": 39.3562,
        "lng": -76.6383,
        "neighborhood": "Roland Park",
        "bio": (
            "Kadampa Meditation Center Maryland (KMC Maryland) is a New Kadampa "
            "Tradition center in Roland Park, north Baltimore, offering multiple weekly "
            "drop-in meditation classes. Schedule: Sunday Meditations for Modern Life "
            "(10:30–11:45am), Wednesday Meditations for Modern Life (11am–noon), "
            "Wednesday World Peace Meditation (6–7pm), Thursday Meditations for Modern "
            "Life (6:30–7:45pm). Also runs a Canton branch (1025 S Potomac St) on "
            "Tuesdays at 7pm. All classes taught in the NKT tradition (Tibetan Gelugpa "
            "lineage). First class free; $12 thereafter. No Buddhist background required."
        ),
    },
    "kmc_maryland_canton": {
        "id": "kmc_maryland_canton",
        "name": "Kadampa Meditation Center Maryland — Canton",
        "tradition": "tibetan",
        "url": "https://www.meditationmd.org",
        "address": "1025 S Potomac St",
        "city": "Baltimore",
        "state": "MD",
        "zip": "21224",
        "lat": 39.2848,
        "lng": -76.5758,
        "neighborhood": "Canton",
        "bio": (
            "Kadampa Meditation Center Maryland's Canton branch meets at Church on "
            "the Square (1025 S Potomac St) in southeast Baltimore's Canton "
            "neighborhood. Weekly Tuesday meditation class (7–8pm): guided practice "
            "in the New Kadampa Tradition (Tibetan Gelugpa lineage). Open to all "
            "levels — no experience required. First class free, $12 thereafter. "
            "For more information visit meditationmd.org."
        ),
    },
    "baltimore_dharma_group": {
        "id": "baltimore_dharma_group",
        "name": "Baltimore Dharma Group",
        "tradition": "zen",
        "url": "https://www.baltimoredharmagroup.org",
        "address": "3107 N Charles St",
        "city": "Baltimore",
        "state": "MD",
        "zip": "21218",
        "lat": 39.3262,
        "lng": -76.6202,
        "neighborhood": "Guilford / Charles Village (Homewood Friends Meeting)",
        "bio": (
            "Baltimore Dharma Group is a lay Soto Zen sangha practicing shikantaza "
            "(just sitting) at Homewood Friends Meeting House in Baltimore's Charles "
            "Village / Guilford area. Sunday morning zazen (8–9:30am): two "
            "thirty-minute sitting periods with kinhin walking meditation, arrive by "
            "7:55am. Thursday evenings alternate between open zazen (two 30-min "
            "periods + kinhin) and dharma class (30-min sit + discussion). Free "
            "and open to all — no prior meditation experience needed."
        ),
    },
    "lions_roar_dharma_center": {
        "id": "lions_roar_dharma_center",
        "name": "Lion's Roar Dharma Center",
        "tradition": "tibetan",
        "url": "https://lionsroardharmacenter.org",
        "address": "3240 B Street",
        "city": "Sacramento",
        "state": "CA",
        "zip": "95816",
        "lat": 38.5768,
        "lng": -121.4545,
        "neighborhood": "Midtown Sacramento",
        "bio": (
            "Lion's Roar Dharma Center (LRDC) is a Tibetan Buddhist center in "
            "Midtown Sacramento at the Do Nga Dargey Temple (3240 B Street, between "
            "32nd and 33rd). Teacher: Lama Yeshe Jinpa. Offers monthly in-person "
            "Vajrayana practices on the moon phases (waxing, full, waning, new), "
            "Sunday services including Shambhala Journey, visiting teacher programs, "
            "and the Sustainable Service Program (quarterly half-day retreats). "
            "All programs are hybrid (in-person and online). Dana-based; all welcome."
        ),
    },

    # ── Ann Arbor, MI ───────────────────────────────────────────────────────

    "jewel_heart_ann_arbor": {
        "id": "jewel_heart_ann_arbor",
        "name": "Jewel Heart",
        "tradition": "tibetan",
        "url": "https://www.jewelheart.org",
        "address": "1129 Oak Valley Drive",
        "city": "Ann Arbor",
        "state": "MI",
        "zip": "48108",
        "lat": 42.2209,
        "lng": -83.6972,
        "neighborhood": "Southeast Ann Arbor",
        "bio": (
            "Jewel Heart is a Tibetan Buddhist (Gelugpa/Mahayana) center founded by "
            "Kyabje Gelek Rimpoche and now led by resident director Demo Rinpoche. "
            "International headquarters at 1129 Oak Valley Drive, Ann Arbor — Gelek "
            "Rimpoche taught here from 1988, and the 14th Dalai Lama offered teachings "
            "here in 2008. Regular public offerings include a free weekly Community "
            "Meditation (Tuesdays 6–6:45pm, in-person), Sunday programs (White Tara "
            "Guided Meditation 9:30–10:30am, onsite + online), and periodic Wednesday "
            "courses. All levels welcome; weekly sit is free."
        ),
    },
    "insight_meditation_ann_arbor": {
        "id": "insight_meditation_ann_arbor",
        "name": "Insight Meditation Ann Arbor",
        "tradition": "theravada",
        "url": "https://insightmeditationannarbor.org",
        "address": "180 Little Lake Drive, Suite 1",
        "city": "Ann Arbor",
        "state": "MI",
        "zip": "48103",
        "lat": 42.2810,
        "lng": -83.7912,
        "neighborhood": "West Ann Arbor (near Westgate)",
        "bio": (
            "Insight Meditation Ann Arbor (IMAA) offers Theravada / Insight Meditation "
            "sits for all experience levels. Regular schedule: Sunday in-person meditation "
            "(10–11:15am: 45-minute sit + dharma talk, at 180 Little Lake Drive Suite 1); "
            "Saturday online meditation via Zoom (10–11:30am); weekday morning sits "
            "Mon–Fri via Zoom (7:30–8:00am, optional continuation to 8:30am). Courses "
            "in MBSR and other contemplative programs also offered. No experience required; "
            "free and donation-based."
        ),
    },
    "zen_buddhist_temple_ann_arbor": {
        "id": "zen_buddhist_temple_ann_arbor",
        "name": "Zen Buddhist Temple — Ann Arbor",
        "tradition": "zen",
        "url": "https://www.zenbuddhisttemple.org/annarbor",
        "address": "1214 Packard Street",
        "city": "Ann Arbor",
        "state": "MI",
        "zip": "48104",
        "lat": 42.2631,
        "lng": -83.7423,
        "neighborhood": "Burns Park (near UMich campus)",
        "bio": (
            "Zen Buddhist Temple Ann Arbor is a Korean Zen (Son Buddhism) temple in "
            "the Burns Park neighborhood, part of the Buddhist Society of Compassionate "
            "Wisdom (founded by Samu Sunim). Resident priests: Haju Sunim and Maum. "
            "Sunday Public Service (10am, in-person + livestreamed): meditation, dharma "
            "talk, and ceremonies. Recovery Dharma (Sundays noon, online) and periodic "
            "5-week Meditation Courses (Thursdays 6:30–8:30pm) also offered. Drop-in "
            "welcome for Sunday services. Free."
        ),
    },

    # ── Pittsburgh, PA ──────────────────────────────────────────────────────

    "stillpoint_zen_pittsburgh": {
        "id": "stillpoint_zen_pittsburgh",
        "name": "Stillpoint — A Pittsburgh Zen Community",
        "tradition": "zen",
        "url": "https://www.stillpointzen.org",
        "address": "137 41st St",
        "city": "Pittsburgh",
        "state": "PA",
        "zip": "15201",
        "lat": 40.4646,
        "lng": -79.9644,
        "neighborhood": "Lawrenceville",
        "bio": (
            "Stillpoint is a lay Zen community in the Lawrenceville neighborhood of "
            "Pittsburgh, offering drop-in zazen twice a week: Sunday morning "
            "(9:30–10:40am) and Wednesday evening (7–8pm), plus a monthly all-day "
            "zazenkai (fourth Saturday). Newcomers are warmly welcomed; a private "
            "introduction to zazen is offered to those new to the practice. "
            "No experience or membership required. Free, donation welcome. "
            "Contact: sit@stillpointzen.org."
        ),
    },
    "pittsburgh_buddhist_center": {
        "id": "pittsburgh_buddhist_center",
        "name": "Pittsburgh Buddhist Center",
        "tradition": "theravada",
        "url": "https://www.pittsburghbuddhistcenter.org",
        "address": "58 QSI Lane",
        "city": "Allison Park",
        "state": "PA",
        "zip": "15101",
        "lat": 40.5760,
        "lng": -79.9576,
        "neighborhood": "Allison Park (Hampton Township)",
        "bio": (
            "Pittsburgh Buddhist Center is a Theravada community with resident Burmese "
            "monks offering free public weekly sits. Main center: Wednesday evenings "
            "(7–9:30pm, 58 QSI Lane, Allison Park; beginners arrive 6:30pm for private "
            "instruction from monks). Outreach sits at Oakmont Carnegie Library "
            "(Tuesday 6pm) and East Liberty Carnegie Library (Monday 6pm). Monks "
            "available for dharma conversation after each sit. All programs free and "
            "open to the public. Livestream: youtube.com/pbclive."
        ),
    },
    "pittsburgh_buddhist_center_oakmont": {
        "id": "pittsburgh_buddhist_center_oakmont",
        "name": "Pittsburgh Buddhist Center — Oakmont",
        "tradition": "theravada",
        "url": "https://www.pittsburghbuddhistcenter.org",
        "address": "700 Allegheny River Blvd",
        "city": "Oakmont",
        "state": "PA",
        "zip": "15139",
        "lat": 40.5209,
        "lng": -79.8362,
        "neighborhood": "Oakmont Carnegie Library",
        "bio": (
            "Pittsburgh Buddhist Center outreach sit at Oakmont Carnegie Library. "
            "Weekly Tuesday evenings, 6pm. Led by resident Burmese monks from the "
            "main Pittsburgh Buddhist Center in Allison Park. Free and open to the "
            "public; all experience levels welcome. Monks available for dharma Q&A "
            "after sits."
        ),
    },
    "olmo_ling_pittsburgh": {
        "id": "olmo_ling_pittsburgh",
        "name": "Olmo Ling Bon Center and Institute",
        "tradition": "tibetan",
        "url": "https://www.olmoling.org",
        "address": "1101 Greenfield Ave",
        "city": "Pittsburgh",
        "state": "PA",
        "zip": "15217",
        "lat": 40.4180,
        "lng": -79.9449,
        "neighborhood": "Greenfield",
        "bio": (
            "Olmo Ling Bon Center is a center for Tibetan Bon Buddhism — the indigenous "
            "pre-Buddhist spiritual tradition of Tibet, closely related to but distinct "
            "from Vajrayana Buddhism. Located in the Greenfield neighborhood of "
            "Pittsburgh. The Sunday Dzogchen Practice Group (4–6pm) meets on 1st and "
            "3rd Sundays in-person with Zoom option: meditation practice on 1st/3rd "
            "Sundays, reading and discussion on 2nd/4th Sundays. Free and open to all. "
            "Founded in the lineage of Geshe Tenzin Wangyal Rinpoche. "
            "Contact: bon@olmoling.org."
        ),
    },
    # ── St. Louis, MO ────────────────────────────────────────────────────────

    "confluence_zen_stl": {
        "id": "confluence_zen_stl",
        "name": "Confluence Zen Center STL",
        "tradition": "zen",
        "url": "https://www.confluencezen.org",
        "address": "3544 Oxford Avenue",
        "city": "Maplewood",
        "state": "MO",
        "zip": "63143",
        "lat": 38.5981,
        "lng": -90.3287,
        "neighborhood": "Maplewood (St. Louis suburb)",
        "bio": (
            "Confluence Zen Center STL is a Soto Zen lay community in Maplewood, MO, "
            "led by Daigaku Rumme (SZBA-authorized teacher). Regular schedule: Morning "
            "Zazen Mon/Tue/Thu 6:20–7:15am; Evening Zazen Monday 7–8pm; Sunday Zazen "
            "9–11am (2nd, 3rd, 4th, and 5th Sundays); Beginner's Night first Tuesday "
            "monthly 6:30pm. Periodic one-day sittings, sesshins (including Rohatsu in "
            "December), and dharma study groups. Drop-in welcome for zazen; beginners "
            "encouraged to attend Beginner's Night first. Free, dana-based."
        ),
    },
    "sunday_sangha_stl": {
        "id": "sunday_sangha_stl",
        "name": "Sunday Sangha St. Louis",
        "tradition": "theravada",
        "url": "https://sundaysangha-stl.org",
        "address": "",
        "city": "Brentwood",
        "state": "MO",
        "zip": "63144",
        "lat": 38.6107,
        "lng": -90.3494,
        "neighborhood": "Brentwood (St. Louis suburb)",
        "bio": (
            "Sunday Sangha St. Louis is a Theravada/Insight Meditation community "
            "meeting every Sunday 11am–12:30pm in Brentwood, MO (hybrid: in-person "
            "and Zoom). Sessions begin with ~40 minutes of silent meditation, followed "
            "by brief instruction in the Insight tradition, facilitator sharing, and "
            "open discussion. All spiritual backgrounds welcome. Free (donations "
            "cover the $35/week space rental — cash only). Meeting location and Zoom "
            "link shared with email list subscribers at sundaysangha-stl.org."
        ),
    },
    "center_pragmatic_buddhism_stl": {
        "id": "center_pragmatic_buddhism_stl",
        "name": "Center for Pragmatic Buddhism — St. Louis",
        "tradition": "zen",
        "url": "https://www.pragmaticbuddhism.org/stlouis",
        "address": "5007 Waterman Boulevard",
        "city": "St. Louis",
        "state": "MO",
        "zip": "63108",
        "lat": 38.6428,
        "lng": -90.2724,
        "neighborhood": "Central West End (at First Unitarian Church)",
        "bio": (
            "The Center for Pragmatic Buddhism (CPB) St. Louis chapter holds weekly "
            "Thursday practice 7–8:30pm Central at First Unitarian Church of St. Louis "
            "(5007 Waterman Blvd at Kingshighway, MO 63108). CPB synthesizes early "
            "Indian Buddhist teachings (Nikayan), Chinese Chan and Japanese Zen, and "
            "American Pragmatism. Practice combines zazen, dharma talks, and group "
            "discussion. Enter through the north/back garden walkway to glass doors "
            "on the left. Free and open to all. Weekday online sits also available "
            "nationally via the CPB community."
        ),
    },

    "cincinnati_zen_center": {
        "id": "cincinnati_zen_center",
        "name": "Cincinnati Zen Center",
        "tradition": "zen",
        "url": "https://www.cincinnatizencenter.org",
        "address": "6015 Vine Street",
        "city": "Cincinnati",
        "state": "OH",
        "zip": "45216",
        "lat": 39.1851,
        "lng": -84.5036,
        "neighborhood": "Hartwell (North Cincinnati)",
        "bio": (
            "Cincinnati Zen Center offers weekly in-person and online sits in the Hartwell "
            "neighborhood of North Cincinnati. Founded under Zen Master Dae Gak (Furnace "
            "Mountain Sangha), the center blends Korean Kwan Um and Soto Zen influences. "
            "In-person schedule: Sunday 8am, Monday 7pm, Wednesday 5:30pm, Thursday 7pm — "
            "all drop-in welcome; arrive 10–15 minutes early for your first visit. "
            "Saturday 8:30am is virtual Zoom only. Doors lock at the start of sits. Free."
        ),
    },

    "buddhist_dharma_center_cincinnati": {
        "id": "buddhist_dharma_center_cincinnati",
        "name": "Buddhist Dharma Center of Cincinnati",
        "tradition": "pluralist",
        "url": "https://www.cincinnatidharma.org",
        "address": "15 Moline Court",
        "city": "Cincinnati",
        "state": "OH",
        "zip": "45223",
        "lat": 39.1716,
        "lng": -84.5222,
        "neighborhood": "Northside",
        "bio": (
            "The Buddhist Dharma Center of Cincinnati is a non-sectarian, ecumenical "
            "practice community in the Northside neighborhood. Rooted in the Theravada/"
            "Insight tradition but welcoming all approaches. Offers daily 7am Zoom sits "
            "(seven days a week), Sunday 10am hybrid sits (ritual, two sits, and walking "
            "meditation), Tuesday 7pm silent in-person sitting, and Wednesday 7pm hybrid "
            "instruction and discussion. Periodic day-long retreats. Free; donations welcome."
        ),
    },

    "gaden_samdrupling_monastery": {
        "id": "gaden_samdrupling_monastery",
        "name": "Gaden Samdrupling Buddhist Monastery",
        "tradition": "tibetan",
        "url": "https://www.gslmonastery.org",
        "address": "3046 Pavlova Drive",
        "city": "Cincinnati",
        "state": "OH",
        "zip": "45251",
        "lat": 39.2147,
        "lng": -84.6198,
        "neighborhood": "Colerain Township (West Side)",
        "bio": (
            "Gaden Samdrupling Buddhist Monastery (GSL) is a Tibetan Buddhist monastery "
            "of the Gelug school (Gaden lineage) on Cincinnati's West Side. The Wednesday "
            "7–8pm Open Meditation is open to the public as a drop-in silent sitting — "
            "monastery prayer books provided. Friday evenings offer an Introduction to "
            "Buddhism with Ven. Jamyan Lama. One of the few Tibetan monasteries in the "
            "greater Cincinnati region."
        ),
    },

    "rime_buddhist_center": {
        "id": "rime_buddhist_center",
        "name": "Rime Buddhist Center",
        "tradition": "pluralist",
        "url": "https://www.rimecenter.org",
        "address": "2939 Wayne Avenue",
        "city": "Kansas City",
        "state": "MO",
        "zip": "64109",
        "lat": 39.0278,
        "lng": -94.5594,
        "neighborhood": "Waldo/Brookside",
        "bio": (
            "Rime Buddhist Center is one of the most active non-sectarian Buddhist "
            "centers in the Midwest, with over 30 years in Kansas City's "
            "Waldo/Brookside neighborhood. Founded on Rimé philosophy — drawing from "
            "all four major Tibetan schools plus Zen — the center welcomes all "
            "traditions and experience levels. Regular schedule: Mon–Fri 12–12:30pm "
            "daily group meditation; Monday 7–8pm Zen Meditation; Wednesday 7–7:30pm "
            "Group Meditation; Thursday 7–7:30pm Group Meditation and Medicine Buddha "
            "Sadhana; Sunday 10:30am Service/Practice (childcare available). "
            "Free; donations welcome."
        ),
    },

    "kansas_zen_center_kc": {
        "id": "kansas_zen_center_kc",
        "name": "Kansas Zen Center — Kansas City",
        "tradition": "zen",
        "url": "https://www.kansaszencenter.org",
        "address": "707 West 47th Street",
        "city": "Kansas City",
        "state": "MO",
        "zip": "64112",
        "lat": 39.0462,
        "lng": -94.5905,
        "neighborhood": "Country Club Plaza (at Unity Temple)",
        "bio": (
            "The Kansas City branch of the Kansas Zen Center holds weekly Thursday "
            "evening sits at Unity Temple on the Plaza (47th & Jefferson). Practice "
            "follows the Kwan Um School of Zen (Korean Zen) under Zen Master Bon Hae "
            "(Judy Roitman). The first Thursday includes Q&A with the teacher; the "
            "fourth Thursday features kong-an interviews with Dennis Duermeier JDPSN. "
            "In-person only. Drop-in welcome. Free."
        ),
    },

    "imcr": {
        "id": "imcr",
        "name": "Insight Meditation Community of Richmond",
        "tradition": "theravada",
        "url": "https://imcrva.org",
        "address": "3411 Grove Avenue",
        "city": "Richmond",
        "state": "VA",
        "zip": "23221",
        "lat": 37.5532,
        "lng": -77.4774,
        "neighborhood": "Fan District (at Ekoji)",
        "bio": (
            "Insight Meditation Community of Richmond (IMCR) is Richmond's primary "
            "Vipassana/Insight Meditation community, meeting at Ekoji Buddhist Sangha "
            "in the Fan District. Weekly sits: Tuesdays 7–9pm and Fridays 5:45–7:30pm "
            "— sit, walking meditation, dharma teaching or book discussion — in-person "
            "at Ekoji and via Zoom. Monthly specials include the 1st Sunday 'Unplug' "
            "program, 2nd Saturday Early Sit (starting 5:45am), and Engaged Buddhism "
            "evenings. Also offers daylong retreats and weekend retreats at off-site "
            "locations. Free; dana welcome."
        ),
    },

    "richmond_zen": {
        "id": "richmond_zen",
        "name": "Richmond Zen",
        "tradition": "zen",
        "url": "https://www.richmondzen.org",
        "address": "3411 Grove Avenue",
        "city": "Richmond",
        "state": "VA",
        "zip": "23221",
        "lat": 37.5532,
        "lng": -77.4774,
        "neighborhood": "Fan District (at Ekoji)",
        "bio": (
            "Richmond Zen practices in the Soto Zen lineage of Shunryu Suzuki Roshi, "
            "affiliated with Branching Streams. Guiding teacher: Josho Phelan Roshi "
            "(abbess, Chapel Hill Zen Center); head priest: Eden Kevin Heffernan. "
            "Meets at Ekoji Buddhist Sangha in Richmond's Fan District. Schedule: "
            "Sundays 9–11:30am, Tuesdays 6:30–7:30am, Wednesdays 7–8:30pm, Fridays "
            "6:30–7:30am — all in-person. Newcomer orientations offered regularly. "
            "Drop-in welcome. Free."
        ),
    },

    "nyama_sangha": {
        "id": "nyama_sangha",
        "name": "Nyama Sangha",
        "tradition": "tibetan",
        "url": "https://ekojirichmond.org/richmond-shambhala/",
        "address": "3411 Grove Avenue",
        "city": "Richmond",
        "state": "VA",
        "zip": "23221",
        "lat": 37.5532,
        "lng": -77.4774,
        "neighborhood": "Fan District (at Ekoji)",
        "bio": (
            "Nyama Sangha is Richmond's Shambhala-lineage meditation community, "
            "meeting weekly at Ekoji Buddhist Sangha in the Fan District. Saturday "
            "morning sits at 10:30am in-person and via Zoom. Open to practitioners "
            "of all backgrounds; no experience necessary. Instruction available for "
            "newcomers. Free; donations appreciated."
        ),
    },

    "palpung_richmond": {
        "id": "palpung_richmond",
        "name": "Palpung Shenpen Tharchin",
        "tradition": "tibetan",
        "url": "https://palpungrichmond.org",
        "address": "3411 Grove Avenue",
        "city": "Richmond",
        "state": "VA",
        "zip": "23221",
        "lat": 37.5532,
        "lng": -77.4774,
        "neighborhood": "Fan District (at Ekoji)",
        "bio": (
            "Palpung Shenpen Tharchin is a Tibetan Buddhist community in the Palpung "
            "Kagyu lineage, meeting at Ekoji Buddhist Sangha under the guidance of "
            "Lama Linda. Thursday evenings 7pm in-person at Ekoji and via Zoom. "
            "Practices rotate by week: 1st Thursday — Chenrezig in English; "
            "2nd Thursday — Chenrezig in Tibetan; 3rd Thursday — Green Tara in "
            "English; 4th Thursday — Green Tara in Tibetan; 5th Thursday — Medicine "
            "Buddha. 4th Sunday afternoon teachings with Lama Linda (monthly). "
            "All open to the public; newcomers welcome. Free."
        ),
    },

    "columbus_ktc": {
        "id": "columbus_ktc",
        "name": "Columbus Karma Thegsum Choling",
        "tradition": "tibetan",
        "url": "https://columbusktc.org",
        "address": "645 W. Rich Street",
        "city": "Columbus",
        "state": "OH",
        "zip": "43215",
        "lat": 39.9553,
        "lng": -83.0057,
        "neighborhood": "Franklinton",
        "bio": (
            "Columbus Karma Thegsum Choling (KTC) is a Tibetan Buddhist meditation "
            "center in the Karma Kagyu lineage, affiliated with Karma Triyana Dharmachakra "
            "monastery in Woodstock, NY. Founded in 1977, one of the oldest Tibetan "
            "Buddhist centers in the Midwest. Weekly program: Sunday Introduction to "
            "Meditation (10am, hybrid) and Dharma Talk (11:30am), Tuesday Chenrezig "
            "Puja (7pm, virtual), Wednesday Midday Meditation (12:15pm, virtual). "
            "Free and open to all; no experience required."
        ),
    },

    "mud_lotus_sangha": {
        "id": "mud_lotus_sangha",
        "name": "Mud Lotus Sangha",
        "tradition": "zen",
        "url": "https://www.mudlotussangha.org",
        "address": "17 E. Tulane Road",
        "city": "Columbus",
        "state": "OH",
        "zip": "43202",
        "lat": 40.0135,
        "lng": -82.9975,
        "neighborhood": "Clintonville (at ILLIO Studios)",
        "bio": (
            "Mud Lotus Sangha is Columbus's most active Zen community, practicing "
            "Soto Zen (White Plum lineage) with engaged Buddhism influences, meeting "
            "at ILLIO Studios in Clintonville. Weekly sits: Tuesday 7:30–8am Morning "
            "Meditation (in-person), Wednesday 7–9pm Evening Zen with dharma discussion "
            "(in-person), Thursday 9–10am Morning Meditation (hybrid). Monthly sesshins "
            "and day retreats. Drop-in welcome; free."
        ),
    },

    "zen_columbus": {
        "id": "zen_columbus",
        "name": "Zen Columbus Sangha",
        "tradition": "zen",
        "url": "http://zencolumbus.org",
        "address": "93 W. Weisheimer Road",
        "city": "Columbus",
        "state": "OH",
        "zip": "43214",
        "lat": 40.0569,
        "lng": -83.0201,
        "neighborhood": "Clintonville (at First UU Church)",
        "bio": (
            "Zen Columbus Sangha is an independent Soto Zen community offering weekly "
            "zazen at the First Unitarian Universalist Church. Tuesday evenings 7–8:15pm "
            "and Saturday mornings 8:30–9:45am: two 25-minute zazen periods with kinhin "
            "and brief service. Both sessions are hybrid (in-person + Zoom). Introduction "
            "to Zazen on the 2nd Saturday and 4th Tuesday monthly. All welcome; free."
        ),
    },

    "cocpb_columbus": {
        "id": "cocpb_columbus",
        "name": "Central Ohio Center for Pragmatic Buddhism",
        "tradition": "zen",
        "url": "https://www.cocpb.com",
        "address": "77 N. Brinker Avenue",
        "city": "Columbus",
        "state": "OH",
        "zip": "43204",
        "lat": 39.9706,
        "lng": -83.0453,
        "neighborhood": "West Side",
        "bio": (
            "The Central Ohio Center for Pragmatic Buddhism (COCPB) synthesizes early "
            "Nikayan Buddhism, Chan, Japanese Zen, and American Pragmatist philosophy. "
            "Sensei Manny Shinshim leads weekly Sunday zazen (9:30am–noon) with dharma "
            "talk in an intimate second-floor zendo on Columbus's West Side. In-person. "
            "All welcome; donations appreciated."
        ),
    },

    "bliss_run_sangha": {
        "id": "bliss_run_sangha",
        "name": "Bliss Run Sangha",
        "tradition": "other",
        "url": "https://www.blissrun.org",
        "address": "4211 Maize Road",
        "city": "Columbus",
        "state": "OH",
        "zip": "43224",
        "lat": 40.0762,
        "lng": -82.9981,
        "neighborhood": "North Linden (at Unity Church)",
        "bio": (
            "Bliss Run Sangha is a Plum Village (Thich Nhat Hanh / Order of Interbeing) "
            "practice community at Unity Church in Columbus's North Linden neighborhood. "
            "Thursday evenings: newcomer orientation at 6:45pm, then 7–9pm walking "
            "meditation, sitting meditation, and dharma discussion. In-person. "
            "All welcome; free."
        ),
    },

    "durham_shambhala": {
        "id": "durham_shambhala",
        "name": "Durham Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://durham.shambhala.org",
        "address": "733 Rutherford Street",
        "city": "Durham",
        "state": "NC",
        "zip": "27705",
        "lat": 36.0018,
        "lng": -78.9281,
        "neighborhood": "Duke Park",
        "bio": (
            "Durham Shambhala Meditation Center is part of the international Shambhala "
            "network, offering meditation instruction rooted in the Tibetan and Shambhala "
            "warrior traditions. Weekly schedule: Thursday Night Open House (7–8:30pm, "
            "in-person — free meditation instruction, group sit, and refreshments, great "
            "for newcomers); Sunday Morning Meditation (9am–noon, in-person); Saturday "
            "Dharma Discussions (10:30am–noon, Zoom); Heart of Recovery on Wednesdays "
            "(7pm, in-person). All are welcome; no experience required. Free."
        ),
    },

    "chapel_hill_zen": {
        "id": "chapel_hill_zen",
        "name": "Chapel Hill Zen Center",
        "tradition": "zen",
        "url": "https://www.chzc.org",
        "address": "5322 NC Highway 86",
        "city": "Chapel Hill",
        "state": "NC",
        "zip": "27514",
        "lat": 35.9763,
        "lng": -79.0485,
        "neighborhood": "North Chapel Hill",
        "bio": (
            "The Chapel Hill Zen Center practices Soto Zen in the lineage of Shunryu "
            "Suzuki-roshi (San Francisco Zen Center tradition). Embracing diversity, the "
            "center welcomes everyone to the practice of zazen. Located 2.5 miles north "
            "of I-40 exit 266 on NC-86. Weekly schedule: Monday–Friday morning zazen at "
            "6am and 6:50am (in-person and Zoom); Tuesday evening zazen at 7pm and 7:50pm "
            "(in-person); Sunday morning zazen at 9am and 9:50am (in-person). Instruction "
            "available Tuesday evenings and Sunday mornings — please contact before your "
            "first visit."
        ),
    },

    "nc_zen_center": {
        "id": "nc_zen_center",
        "name": "North Carolina Zen Center",
        "tradition": "zen",
        "url": "https://nczencenter.org",
        "address": "390 Ironwood Road",
        "city": "Pittsboro",
        "state": "NC",
        "zip": "27312",
        "lat": 35.7268,
        "lng": -79.1823,
        "neighborhood": "Rural Chatham County",
        "bio": (
            "The North Carolina Zen Center (NCZC) is a residential Zen Buddhist community "
            "and retreat center on 15 wooded acres south of Chapel Hill, led by Teshin "
            "Roshi. A full week of practice is offered: Sunday morning (10am–noon, two "
            "zazen periods + chanting service + dharma talk); Monday morning Zoom zazen "
            "(7–7:50am); Tuesday evening dharma study + zazen (7–8:30pm, in-person); "
            "Wednesday morning zazen (7–7:50am, hybrid); Thursday evening zazen + chanting "
            "service with dokusan available (7–8:30pm, in-person); Friday morning zazen "
            "(7–7:50am, hybrid). Residential practice and personal retreats available. "
            "All levels welcome."
        ),
    },

    "three_rivers_tibetan_pittsburgh": {
        "id": "three_rivers_tibetan_pittsburgh",
        "name": "Three Rivers Tibetan Cultural Center",
        "tradition": "tibetan",
        "url": "https://www.threeriverstibetancc.org",
        "address": "1660 Lincoln Way",
        "city": "White Oak",
        "state": "PA",
        "zip": "15131",
        "lat": 40.3407,
        "lng": -79.8289,
        "neighborhood": "White Oak (SE Pittsburgh metro)",
        "bio": (
            "Three Rivers Tibetan Cultural Center (TRTCC) is a Drikung Kagyu lineage "
            "Tibetan Buddhist center in White Oak, PA (~12 miles southeast of Pittsburgh), "
            "with resident teachers Ven. Khenpo Choephel and Ven. Lama Kalsang. Weekly "
            "practices include rotating Chenrezig, Manjushri, Medicine Buddha, and Green "
            "Tara pujas on Wednesday evenings (7pm, hybrid in-person + Zoom), Vajrasattva "
            "practice on Sunday mornings (10am, hybrid), and Dharma Discussion on Saturdays "
            "(10–10:30am, hybrid). Tuesday 7pm online Beginner Buddhism class. All levels "
            "welcome; no experience required. Free."
        ),
    },
    # ── Salt Lake City, UT ───────────────────────────────────────────────────
    "two_arrows_zen": {
        "id": "two_arrows_zen",
        "name": "Two Arrows Zen",
        "tradition": "zen",
        "url": "https://twoarrowszen.org",
        "address": "21 G Street",
        "city": "Salt Lake City",
        "state": "UT",
        "zip": "84103",
        "neighborhood": "The Avenues",
        "lat": 40.7729,
        "lng": -111.8844,
        "description": (
            "Two Arrows Zen is a Soto Zen community in Salt Lake City's historic Avenues "
            "neighborhood, practicing in the White Plum Asanga lineage (Maezumi Roshi). "
            "Founded by Genro Gauntt Roshi. The zendo offers weekday morning zazen "
            "(Mon–Fri 7:00am, two periods) and Thursday evening Zen service (5:30pm, "
            "zazen + dharma talk). Seasonal sesshins and weekend intensives throughout "
            "the year. Drop-in welcome; please arrive before the bell. Free."
        ),
    },
    "urgyen_samten_ling": {
        "id": "urgyen_samten_ling",
        "name": "Urgyen Samten Ling Gonpa",
        "tradition": "tibetan",
        "url": "https://www.urgyensamtenling.org",
        "address": "740 South 300 West",
        "city": "Salt Lake City",
        "state": "UT",
        "zip": "84101",
        "neighborhood": "Downtown Salt Lake City",
        "lat": 40.7520,
        "lng": -111.9006,
        "description": (
            "Urgyen Samten Ling Gonpa is a Nyingma Tibetan Buddhist center two blocks "
            "from downtown Salt Lake City, founded by Khenpo Ugyen Tenzin Rinpoche. "
            "Practices in the Ati Yoga / Dzogchen tradition. Public online practices "
            "include Sunday Chenrezig (10am MST, Zoom), Friday Green Tara (10am, Zoom), "
            "and Saturday Ngondro (10am, Zoom). In-person teachings available. "
            "All levels welcome; no prior experience required."
        ),
    },

    # ── New Orleans, LA ──────────────────────────────────────────────────────
    "nozt": {
        "id": "nozt",
        "name": "New Orleans Zen Temple",
        "tradition": "zen",
        "url": "https://www.neworleanszentemple.org",
        "address": "8338 Oak Street, 2nd Floor",
        "city": "New Orleans",
        "state": "LA",
        "zip": "70118",
        "neighborhood": "Riverbend / Carrollton",
        "lat": 29.9370,
        "lng": -90.1195,
        "description": (
            "New Orleans Zen Temple (American Zen Association) is the oldest Zen center "
            "in New Orleans, founded in 1983 by Robert Livingston Roshi in the lineage of "
            "Master Taisen Deshimaru and the Association Zen Internationale. Moved to its "
            "Oak Street location (above Yes, Yoga) in January 2023. Weekly zazen: Tuesday "
            "evenings at 7pm, Thursday mornings at 6:30am, and Sunday mornings at 10am. "
            "New practitioners should contact noztinfo@gmail.com to register for an intro "
            "session before attending. Some sessions also available via Zoom. Donation-based."
        ),
    },
    "mid_city_zen": {
        "id": "mid_city_zen",
        "name": "Mid City Zen",
        "tradition": "zen",
        "url": "https://midcityzen.org",
        "address": "3248 Castiglione St",
        "city": "New Orleans",
        "state": "LA",
        "zip": "70119",
        "neighborhood": "Mid-City",
        "lat": 29.9634,
        "lng": -90.0888,
        "description": (
            "Mid City Zen is a peer-led Soto Zen community in New Orleans's Mid-City "
            "neighborhood, founded in 2011 in the lineage of Shunryu Suzuki Roshi and the "
            "San Francisco Zen Center. At its Castiglione Street location since 2014. "
            "Regular practice: Mon/Wed/Fri morning zazen at 8am (in-person + Zoom); "
            "Sunday Program at 9:30am — chanting, zazen, dharma study; Beginner's "
            "Instruction 2nd/4th Sundays at 8:45am; first-Sunday half-day sits. "
            "Special programs: Queer Zen, Sober Zen, seasonal retreats. Drop-in welcome; "
            "dana basis."
        ),
    },
    "kmc_tampa_bay": {
        "id": "kmc_tampa_bay",
        "name": "Kadampa Meditation Center Tampa Bay",
        "tradition": "tibetan",
        "url": "https://meditationintampabay.org",
        "address": "201 6th Ave S",
        "city": "Safety Harbor",
        "state": "FL",
        "zip": "34695",
        "neighborhood": "Safety Harbor",
        "lat": 27.9869,
        "lng": -82.6932,
        "description": (
            "Kadampa Meditation Center Tampa Bay is a New Kadampa Tradition (NKT-IKBU) "
            "Tibetan Buddhist center in Safety Harbor, serving the greater Tampa Bay metro. "
            "Weekly drop-in classes include Sunday 'Meditations for World Peace' (10–11:15am), "
            "Tuesday General Program (10–11am), and Thursday General Program (7–8:15pm). "
            "All sessions include guided meditation and Buddhist teachings. Branch classes "
            "held throughout Tampa Bay. Free or by donation for new students."
        ),
    },
    "clear_water_zen": {
        "id": "clear_water_zen",
        "name": "Clear Water Zen Center",
        "tradition": "zen",
        "url": "https://www.clearwaterzencenter.org",
        "address": "2476 Nursery Rd",
        "city": "Clearwater",
        "state": "FL",
        "zip": "33764",
        "neighborhood": "South Clearwater",
        "lat": 27.9328,
        "lng": -82.7555,
        "description": (
            "Clear Water Zen Center is a non-sectarian Zen meditation community in Clearwater, "
            "founded in the 1980s by Ken Rosen. Weekly sits open to all: Sunday 9:30am–11:30am "
            "(formal zazen rounds with dharma talk), Monday 7–8pm (open meditation), Wednesday "
            "6:45pm (beginner class with instruction), and Friday 7–8pm (open meditation). "
            "Periodic zazenkai Saturdays and multi-day mini sesshin. Drop-in welcome; "
            "no experience needed. Free; donations appreciated."
        ),
    },
    "fcm_tampa": {
        "id": "fcm_tampa",
        "name": "Florida Community of Mindfulness",
        "tradition": "theravada",
        "url": "https://www.floridamindfulness.org",
        "address": "6501 N Nebraska Ave",
        "city": "Tampa",
        "state": "FL",
        "zip": "33604",
        "neighborhood": "Seminole Heights",
        "lat": 27.9987,
        "lng": -82.4530,
        "description": (
            "The Florida Community of Mindfulness (FCM) is a contemplative community in the "
            "Plum Village tradition of Thich Nhat Hanh, led by teacher Fred Eppsteiner. "
            "Located in the Seminole Heights neighborhood of Tampa. Regular practice: daily "
            "Morning Meditation (7–8am, in-person and online) and Sunday Meditation and Dharma "
            "Talk (9:30–11:30am, in-person and online). Also hosts Mindful Yoga, Qigong, "
            "Meditation in Recovery, Days of Mindfulness, and extended retreats. "
            "Open to all; sliding scale fees for special programs."
        ),
    },
    "shambhala_stpete": {
        "id": "shambhala_stpete",
        "name": "Shambhala Meditation Center of St. Petersburg",
        "tradition": "tibetan",
        "url": "https://stpetersburg.shambhala.org",
        "address": "5901 Haines Rd N",
        "city": "St. Petersburg",
        "state": "FL",
        "zip": "33714",
        "neighborhood": "North St. Petersburg",
        "lat": 27.8284,
        "lng": -82.6788,
        "description": (
            "Shambhala Meditation Center of St. Petersburg is one of five Shambhala Florida "
            "centers, in the Chögyam Trungpa Rinpoche lineage. Regular offerings include "
            "Sunday Community Practice (10am–noon, in-person sitting and walking meditation "
            "with instruction at 11am and discussion) and Tuesday Evening Contemplations "
            "(7–8pm, Zoom only). First Sunday monthly: 'Learn to Meditate' intro class "
            "(9am–noon). Also hosts Heart of Recovery and Shambhala Training weekends. "
            "Drop-in welcome; no experience required."
        ),
    },

    # -----------------------------------------------------------------------
    # Charlotte, NC
    # -----------------------------------------------------------------------

    "charlotte_vihara": {
        "id": "charlotte_vihara",
        "name": "Charlotte Buddhist Vihara",
        "tradition": "theravada",
        "url": "https://www.charlottebuddhistvihara.org",
        "address": "3423 Stonehaven Dr",
        "city": "Charlotte",
        "state": "NC",
        "zip": "28215",
        "neighborhood": "Northeast Charlotte",
        "lat": 35.2379,
        "lng": -80.7626,
        "description": (
            "Charlotte Buddhist Vihara is a Theravada Buddhist center led by Ayya Sudhamma, "
            "one of the first fully ordained Theravada bhikkhunis (nuns) in the West. "
            "Weekly offerings include Tuesday 'Evening of Personal Growth' (6pm, talk and "
            "meditation, hybrid), Wednesday Meditation (10:30am, hybrid), Thursday "
            "'Meditation for Awakening' (7pm, talk and meditation, hybrid), and Saturday "
            "'Buddhist Teachings' (2pm, hybrid). All sessions include guided meditation "
            "and Dhamma discussion. Drop-in welcome; donations appreciated."
        ),
    },
    "imcc": {
        "id": "imcc",
        "name": "Insight Meditation Community of Charlotte",
        "tradition": "theravada",
        "url": "https://www.imccharlotte.org",
        "address": "3900 Park Road",
        "city": "Charlotte",
        "state": "NC",
        "zip": "28209",
        "neighborhood": "South Charlotte / Park Road",
        "lat": 35.1870,
        "lng": -80.8565,
        "description": (
            "The Insight Meditation Community of Charlotte (IMCC) is a Theravada / Vipassana "
            "sangha founded in 2009, meeting at Park Road Baptist Church. Offerings include "
            "Tuesday noon Dharma teaching and silent meditation (Zoom), Wednesday 7pm "
            "newcomer instruction (in-person) and 7:30pm silent meditation with Dharma "
            "talk (hybrid). Drop-in welcome; dana basis."
        ),
    },
    "kmc_nc": {
        "id": "kmc_nc",
        "name": "Kadampa Meditation Center North Carolina",
        "tradition": "tibetan",
        "url": "https://www.meditationcharlotte.org",
        "address": "528 East Blvd",
        "city": "Charlotte",
        "state": "NC",
        "zip": "28203",
        "neighborhood": "Dilworth",
        "lat": 35.2153,
        "lng": -80.8422,
        "description": (
            "Kadampa Meditation Center North Carolina (KMC NC) is a New Kadampa Tradition "
            "(NKT-IKBU) Tibetan Buddhist center in Charlotte's Dilworth neighborhood. "
            "Weekly drop-in classes with guided meditation and Buddhist teachings: Sunday "
            "9:30am, Tuesday 5pm, Wednesday 5pm, Thursday 5pm, Saturday 10am. Also hosts "
            "Foundation Program and special events. All welcome; no experience required."
        ),
    },
    "ccm_charlotte": {
        "id": "ccm_charlotte",
        "name": "Charlotte Community of Mindfulness",
        "tradition": "zen",
        "url": "https://www.charlottemindfulness.org",
        "address": "1931 Selwyn Ave",
        "city": "Charlotte",
        "state": "NC",
        "zip": "28207",
        "neighborhood": "Myers Park",
        "lat": 35.2025,
        "lng": -80.8400,
        "description": (
            "The Charlotte Community of Mindfulness (CCM) is one of the oldest Plum Village "
            "sanghas in the Southeast, founded in 1993 in the tradition of Thich Nhat Hanh. "
            "Meets at Myers Park Baptist Church. Sunday Morning Sangha (8:30–10am) includes "
            "sitting meditation, walking meditation, Dharma reading, and sharing circle "
            "(in-person and Zoom). Last Sunday: Recitation ceremony. Free; donations welcomed."
        ),
    },
    # ── Honolulu, HI ─────────────────────────────────────────────────────────
    "diamond_sangha_honolulu": {
        "id": "diamond_sangha_honolulu",
        "name": "Honolulu Diamond Sangha",
        "tradition": "zen",
        "url": "https://www.diamondsangha.org",
        "address": "2747 Waiomao Road",
        "city": "Honolulu",
        "state": "HI",
        "zip": "96816",
        "neighborhood": "Palolo",
        "lat": 21.3033,
        "lng": -157.8018,
        "description": (
            "Honolulu Diamond Sangha (Ko Ko An Zendo) is one of the most historically "
            "significant Zen communities in Hawaii, founded in the lineage of Robert Aitken "
            "Roshi — a founder of engaged Buddhism in the West and co-founder of the "
            "international Diamond Sangha network. Situated in Palolo Valley, the zendo "
            "offers early morning zazen Mon–Fri, evening sitting on Wednesdays, and Sunday "
            "morning practice. Newcomers attend a one-time orientation (1st Saturday, 9am–noon); "
            "regular students sit freely thereafter."
        ),
    },
    "soto_mission_honolulu": {
        "id": "soto_mission_honolulu",
        "name": "Soto Mission of Hawaii",
        "tradition": "zen",
        "url": "https://www.sotomission.org",
        "address": "1708 Nuuanu Avenue",
        "city": "Honolulu",
        "state": "HI",
        "zip": "96817",
        "neighborhood": "Nuuanu",
        "lat": 21.3219,
        "lng": -157.8431,
        "description": (
            "Soto Mission of Hawaii (Shoboji) is a Soto Zen temple on Nuuanu Avenue in "
            "downtown Honolulu. One of the oldest Japanese-lineage Zen communities in Hawaii. "
            "Morning zazen is explicitly open to the public on Mondays, Wednesdays, and Fridays "
            "at 6:30 AM — no reservation required, just arrive five minutes early in comfortable "
            "clothes. Free (donations appreciated). Sunday service at 9:30 AM. Welcoming to "
            "complete beginners."
        ),
    },
    "bodhi_tree_honolulu": {
        "id": "bodhi_tree_honolulu",
        "name": "Bodhi Tree Dharma Center",
        "tradition": "theravada",
        "url": "https://www.bodhitreehawaii.com",
        "address": "654A N. Judd Street",
        "city": "Honolulu",
        "state": "HI",
        "zip": "96817",
        "neighborhood": "Palama",
        "lat": 21.3179,
        "lng": -157.8443,
        "description": (
            "Bodhi Tree Dharma Center is a multi-tradition meditation hub in Honolulu's "
            "Palama neighborhood, hosting several regular sanghas including Vipassana "
            "meditation, the Honolulu Mindfulness Community (Plum Village / Thich Nhat Hanh "
            "lineage), and a Stillness & Awakenings practice group. Classes run Monday through "
            "Saturday. Donation-based, beginner-friendly."
        ),
    },
    "aloha_sangha_honolulu": {
        "id": "aloha_sangha_honolulu",
        "name": "Aloha Sangha",
        "tradition": "theravada",
        "url": "https://www.alohasangha.com",
        "address": "2439 Holomua Place",
        "city": "Honolulu",
        "state": "HI",
        "zip": "96816",
        "neighborhood": "Palolo Valley",
        "lat": 21.2989,
        "lng": -157.7997,
        "description": (
            "Aloha Sangha is a small, donation-based Theravada / Insight Meditation community "
            "in Palolo Valley, operating since 1998. Thursday evening sits (6–7:30 PM) combine "
            "qigong, two 25-minute seated sessions, a short dharma talk, and Q&A. "
            "Beginner-friendly; no meditation experience required. Located in a residential "
            "setting in upper Palolo Valley."
        ),
    },
    # ── Rochester, NY ─────────────────────────────────────────────────────────
    "rzc": {
        "id": "rzc",
        "name": "Rochester Zen Center",
        "tradition": "zen",
        "url": "https://www.rzc.org",
        "address": "7 Arnold Park",
        "city": "Rochester",
        "state": "NY",
        "zip": "14607",
        "neighborhood": "Park Avenue",
        "lat": 43.1596,
        "lng": -77.5825,
        "description": (
            "The Rochester Zen Center is one of the most historically significant Zen "
            "communities in North America. Founded in 1966 by Philip Kapleau Roshi — "
            "author of The Three Pillars of Zen and one of the first Western teachers "
            "authorized in the Zen tradition — RZC has shaped generations of Western "
            "practitioners and teachers. Sitting practice is rigorous and formal: "
            "zazen, kinhin, chanting, and dokusan (individual teacher meetings). Morning "
            "sits run Tuesday through Friday at 6 AM; evening sits Monday and Thursday "
            "at 7 PM; Saturday at 6:30 AM; Sunday program at 8:30 AM with zazen and a "
            "Dharma talk. Drop-in students are welcome at most sits — newcomers should "
            "contact the center for orientation. RZC also stewards Chapin Mill Retreat "
            "Center, a 135-acre rural property near Batavia, NY."
        ),
    },
    "endless_path_zendo": {
        "id": "endless_path_zendo",
        "name": "Endless Path Zendo",
        "tradition": "zen",
        "url": "https://www.endlesspathzendo.org",
        "address": "56 Brighton Street",
        "city": "Rochester",
        "state": "NY",
        "zip": "14607",
        "neighborhood": "Swillburg",
        "lat": 43.1540,
        "lng": -77.5870,
        "description": (
            "Endless Path Zendo is a small Zen community in Rochester led by Roshi Rafe "
            "Martin — a Dharma heir trained under both Philip Kapleau Roshi (Rochester "
            "Zen Center) and Robert Aitken Roshi (Diamond Sangha). Formal zazen with "
            "dokusan offered Tuesday and Wednesday mornings and evenings, Monday evenings "
            "(informal), and Saturday mornings. First-time visitors join Tuesday evening "
            "at 6:15 PM for orientation. Monthly sesshin, hybrid in-person and Zoom."
        ),
    },
    "dharma_refuge_rochester": {
        "id": "dharma_refuge_rochester",
        "name": "Dharma Refuge",
        "tradition": "tibetan",
        "url": "https://www.dharmarefuge.com",
        "address": "1124 Culver Road",
        "city": "Rochester",
        "state": "NY",
        "zip": "14609",
        "neighborhood": "Culver-University",
        "lat": 43.1647,
        "lng": -77.5604,
        "description": (
            "Dharma Refuge is a Rochester meditation community inspired by the teachings "
            "of Anam Thubten Rinpoche and Pema Chodron's Lojong tradition. Hybrid "
            "in-person (Covenant United Methodist Church) and Zoom. Meetings rotate "
            "between guided sitting, video teachings, and book discussion. Wednesday "
            "evenings 7–8:15 PM; Saturday mornings 10–11:30 AM. Donation-based, "
            "drop-in welcome. All traditions and backgrounds welcome."
        ),
    },
    # ── Louisville, KY — Phase 3 (heartbeat 46) ──────────────────────────────
    "louisville_zen_center": {
        "id": "louisville_zen_center",
        "name": "Louisville Zen Center",
        "tradition": "zen",
        "url": "https://www.louisvillezen.org",
        "address": "917 Rosemary Drive",
        "city": "Louisville",
        "state": "KY",
        "zip": "40205",
        "lat": 38.2355,
        "lng": -85.7116,
        "neighborhood": "Highlands / Tyler Park",
        "bio": (
            "Louisville Zen Center is a Rinzai-Soto Zen community in the lineage of "
            "Rochester Zen Center (Philip Kapleau Roshi). Sits are held at two "
            "Louisville locations: 917 Rosemary Dr (Tuesday evenings) and Infinite "
            "Bliss Yoga at 1507 Bardstown Rd (Sunday evenings). Both sits run "
            "6:30–8pm, hybrid in-person and Zoom. Newcomer orientation offered at "
            "6pm before Tuesday's sit. Drop-in welcome; donation-based."
        ),
    },
    "omz_louisville": {
        "id": "omz_louisville",
        "name": "Open Mind Zen Louisville",
        "tradition": "zen",
        "url": "https://www.omzlouisville.com",
        "address": "1013 Bardstown Road",
        "city": "Louisville",
        "state": "KY",
        "zip": "40204",
        "lat": 38.2253,
        "lng": -85.7212,
        "neighborhood": "Highlands / Bardstown Road",
        "bio": (
            "Open Mind Zen Louisville is a lay Zen community in the White Plum Asanga "
            "lineage, meeting at the Garner Large art space on Bardstown Road. "
            "Saturday Morning Meditation (10:30am–noon): in-person zazen + Dharma "
            "talk, hybrid Zoom available. Daily morning Zoom zazen (7–8am) drop-in. "
            "Part of the Open Mind Zen network. Beginner-friendly, no registration required."
        ),
    },
    "sangha_lou": {
        "id": "sangha_lou",
        "name": "Louisville Community of Mindful Living (Sangha Lou)",
        "tradition": "zen",
        "url": "https://www.sanghalou.org",
        "address": "115 S Ewing Avenue",
        "city": "Louisville",
        "state": "KY",
        "zip": "40206",
        "lat": 38.2322,
        "lng": -85.7069,
        "neighborhood": "Crescent Hill",
        "bio": (
            "Louisville Community of Mindful Living (Sangha Lou) practices in the "
            "tradition of Thich Nhat Hanh and Plum Village. Sunday gatherings "
            "(10am–noon) include guided sitting, walking meditation, dharma sharing, "
            "and discussion — hybrid in-person and Zoom. Open to all regardless of "
            "background. Emphasis on applied mindfulness and engaged Buddhism."
        ),
    },
    "louisville_vipassana_community": {
        "id": "louisville_vipassana_community",
        "name": "Louisville Vipassana Community",
        "tradition": "theravada",
        "url": "http://www.louisville-vipassana-community.org",
        "address": "2231 Payne Street",
        "city": "Louisville",
        "state": "KY",
        "zip": "40206",
        "lat": 38.2504,
        "lng": -85.7105,
        "neighborhood": "Clifton",
        "bio": (
            "Louisville Vipassana Community offers weekly Insight Meditation gatherings "
            "in the IMS / Spirit Rock tradition. Monday Evening Meditation (6:30–8pm) "
            "meets at Clifton Unitarian Universalist Church — guided sitting, walking "
            "meditation, dharma talk, and discussion. Hybrid in-person + Zoom. "
            "Also Tuesday and Wednesday morning Zoom-only sits (7:30–8:05am). "
            "Drop-in welcome; donation-based."
        ),
    },
    "drepung_gomang_louisville": {
        "id": "drepung_gomang_louisville",
        "name": "Drepung Gomang Center for Engaging Compassion",
        "tradition": "tibetan",
        "url": "https://www.drepunggomangusa.org",
        "address": "411 N Hubbards Lane",
        "city": "Louisville",
        "state": "KY",
        "zip": "40207",
        "lat": 38.2632,
        "lng": -85.6900,
        "neighborhood": "St. Matthews",
        "bio": (
            "Drepung Gomang Center for Engaging Compassion (DGCEC) is the Louisville "
            "branch of Drepung Gomang monastery — one of the three great Gelugpa "
            "monasteries of Tibet, re-established in South India after 1959. Resident "
            "Geshe offers Tibetan Buddhist teachings and community practice. Weekly "
            "Wednesday Noontime Meditation (12:10–12:40pm) and Wednesday Evening "
            "Community Meditation with chanting and prayers (7–8pm). All sessions "
            "open to the public; no prior experience needed."
        ),
    },
    "kmpc_louisville": {
        "id": "kmpc_louisville",
        "name": "Kentucky Meditation Peace Center",
        "tradition": "theravada",
        "url": "https://kmpc.co",
        "address": "4815 Manslick Road",
        "city": "Louisville",
        "state": "KY",
        "zip": "40216",
        "lat": 38.1755,
        "lng": -85.8014,
        "neighborhood": "Pleasure Ridge Park / SW Jefferson",
        "bio": (
            "Kentucky Meditation Peace Center and Buddhist Vihara (KMPC) is a "
            "Theravada Buddhist center in southwest Louisville with resident monks "
            "teaching Vipassana insight meditation. Weekly group meditation: Monday "
            "and Wednesday evenings (7–8:30pm), in-person. Guided meditation for all "
            "levels — beginners explicitly welcome. Also operates as Kentucky "
            "Meditation Center and Buddhist Vihara (KMCBV) at the same address."
        ),
    },
    # ── Providence, RI — Phase 3 (heartbeat 47) ───────────────────────────────
    "pzc": {
        "id": "pzc",
        "name": "Providence Zen Center",
        "tradition": "zen",
        "url": "https://providencezen.org",
        "address": "99 Pound Road",
        "city": "Cumberland",
        "state": "RI",
        "zip": "02864",
        "lat": 41.9728,
        "lng": -71.4300,
        "neighborhood": "Cumberland",
        "bio": (
            "Providence Zen Center is the founding temple of the Kwan Um School of Zen "
            "in the West, established in 1972 by Korean master Seung Sahn Sunim. One of "
            "the most active residential Zen centers in North America, PZC offers daily "
            "formal practice (108 bows, chanting, zazen) alongside public programs. The "
            "Sunday Dharma Program (9–11 AM) includes beginner instruction, sitting, "
            "walking, and a Dharma talk — drop-ins welcome. Wednesday evenings feature a "
            "community dinner followed by meditation instruction and chanting. A satellite "
            "West Side Zen Group meets in Providence on Fridays. Intensive retreats "
            "(Kyol Che, YMJJ) offered throughout the year. Located in Cumberland, RI, "
            "about 15 miles north of downtown Providence."
        ),
    },
    "akbc_providence": {
        "id": "akbc_providence",
        "name": "Atisha Kadampa Buddhist Center",
        "tradition": "tibetan",
        "url": "https://meditationinrhodeisland.org",
        "address": "339 Ives Street",
        "city": "Providence",
        "state": "RI",
        "zip": "02906",
        "lat": 41.8198,
        "lng": -71.3955,
        "neighborhood": "Fox Point",
        "bio": (
            "Atisha Kadampa Buddhist Center (AKBC) is Rhode Island's New Kadampa "
            "Tradition (NKT) center in Providence's Fox Point neighborhood. Weekly "
            "programs include a Sunday morning class (11 AM–12:15 PM), lunchtime sits "
            "on Mondays and Thursdays (12:15–12:45 PM), and a Wednesday evening class "
            "(6–7:30 PM). All classes combine guided meditation with Buddhist teachings "
            "in the Kadampa style. Beginners welcome; AKBC also runs a satellite group "
            "in Little Compton, RI."
        ),
    },
    "imcp": {
        "id": "imcp",
        "name": "Insight Meditation Community of Providence",
        "tradition": "theravada",
        "url": "https://www.insightprovidence.org",
        "address": "354 Broadway",
        "city": "Providence",
        "state": "RI",
        "zip": "02909",
        "lat": 41.8220,
        "lng": -71.4272,
        "neighborhood": "Broadway / West End",
        "bio": (
            "The Insight Meditation Community of Providence (IMCP) is a "
            "practitioner-led Vipassana sangha meeting the 1st and 3rd Thursday of "
            "each month. Evenings include 40 minutes of silent sitting, a Dharma "
            "reading, and a discussion circle. Rooted in the Theravada/Insight "
            "tradition, affiliated with the Insight Meditation Society and the Open "
            "Sangha Foundation. Drop-in, donation-based."
        ),
    },
    "insight_pvd": {
        "id": "insight_pvd",
        "name": "Insight Meditation Sangha Providence",
        "tradition": "theravada",
        "url": "https://www.insightpvd.com",
        "address": "27 Sims Avenue",
        "city": "Providence",
        "state": "RI",
        "zip": "02909",
        "lat": 41.8164,
        "lng": -71.4256,
        "neighborhood": "West End",
        "bio": (
            "Insight Meditation Sangha Providence is a Vipassana community in "
            "Providence's West End offering weekly Wednesday evening meditation. "
            "Sitting practice in the Insight/Theravada tradition; dharma study and "
            "community discussion also offered. Drop-in friendly, donation-based. "
            "Periodic retreats and practice groups throughout the year."
        ),
    },
    "ricm_radiant_bell": {
        "id": "ricm_radiant_bell",
        "name": "RI Community of Mindfulness – Radiant Bell Sangha",
        "tradition": "zen",
        "url": "https://www.mindfulnessri.org",
        "address": "5 Bell Street",
        "city": "Providence",
        "state": "RI",
        "zip": "02909",
        "lat": 41.8248,
        "lng": -71.4290,
        "neighborhood": "College Hill / Wayland Square",
        "bio": (
            "The Radiant Bell Sangha is part of the Rhode Island Community of "
            "Mindfulness (RICM), a network of Plum Village–tradition sanghas inspired "
            "by Thich Nhat Hanh. Saturday morning gatherings (8–9:30 AM) at Bell "
            "Street Chapel include sitting meditation, walking meditation, and a "
            "Dharma talk or reading. Free and open to all; beginners welcome."
        ),
    },
    "kmc_indianapolis": {
        "id": "kmc_indianapolis",
        "name": "Kadampa Meditation Center Indianapolis",
        "tradition": "tibetan",
        "url": "https://www.meditation-indianapolis.org",
        "address": "4010 W 86th Street, Suite C",
        "city": "Indianapolis",
        "state": "IN",
        "zip": "46268",
        "lat": 39.9080,
        "lng": -86.2012,
        "neighborhood": "NW Indianapolis / North Willow",
        "bio": (
            "Kadampa Meditation Center Indianapolis (Dromtonpa KMC) is Indiana's "
            "New Kadampa Tradition (NKT) center, founded in 1998 — one of the oldest "
            "KMC centers in the US Midwest. Weekly public classes: Sunday General "
            "Program (11 AM–12:15 PM), Thursday Evening Meditation (6–7 PM), and "
            "Friday Morning Meditation (10–11:15 AM). All classes combine guided "
            "meditation with Buddhist teachings in the Kadampa style. Drop-in "
            "welcome; suggested donation ~$12. Located in northwest Indianapolis."
        ),
    },
    "indianapolis_zen_center": {
        "id": "indianapolis_zen_center",
        "name": "Indianapolis Zen Center",
        "tradition": "zen",
        "url": "https://www.indyzen.org",
        "address": "3703 N. Washington Boulevard",
        "city": "Indianapolis",
        "state": "IN",
        "zip": "46205",
        "lat": 39.8373,
        "lng": -86.1569,
        "neighborhood": "Meridian-Kessler",
        "bio": (
            "The Indianapolis Zen Center has offered Korean Zen practice in central "
            "Indiana since 1991, as a member of the Kwan Um School of Zen (Seung Sahn "
            "lineage). Evening sits Monday and Wednesday (7–8:30 PM) include two "
            "25-minute sitting periods with walking meditation. Morning practice "
            "Monday, Wednesday, and Friday (6:45–7:15 AM) combines sitting with a "
            "brief reading and discussion. Saturday mornings (9:30–10:30 AM) include "
            "chanting and sitting/walking. All sessions hybrid in-person + Zoom. "
            "Monthly retreat 2nd Saturday. Drop-in, no charge."
        ),
    },
    "okbv": {
        "id": "okbv",
        "name": "Oklahoma Buddhist Vihara",
        "tradition": "theravada",
        "url": "https://okbv.org",
        "address": "4820 N Portland Ave",
        "city": "Oklahoma City",
        "state": "OK",
        "zip": "73112",
        "lat": 35.5005,
        "lng": -97.5263,
        "neighborhood": "Nichols Hills area / Uptown OKC",
        "bio": (
            "The Oklahoma Buddhist Vihara (OKBV) is a Theravada monastery in central "
            "Oklahoma City, guided by resident monastics trained in the Theravada "
            "tradition but welcoming practitioners of all backgrounds. Three weekly "
            "public sits: Wednesday Silent Meditation (6–7 PM, in-person), Saturday "
            "Pali Chanting and Meditation (6–7 PM, in-person), and Sunday Guided "
            "Meditation and Discussion (5–6 PM, hybrid in-person + Google Meet — "
            "30 min guided sit + 30 min dharma discussion). Free; donations welcome."
        ),
    },
    "buddha_mind_okc": {
        "id": "buddha_mind_okc",
        "name": "Buddha Mind Monastery",
        "tradition": "zen",
        "url": "https://www.ctbuddhamind.org",
        "address": "5800 S Anderson Rd",
        "city": "Oklahoma City",
        "state": "OK",
        "zip": "73150",
        "lat": 35.3908,
        "lng": -97.4218,
        "neighborhood": "SE Oklahoma City",
        "bio": (
            "Buddha Mind Monastery (佛心禪寺) is a Chinese Mahayana Zen monastery "
            "in southeast Oklahoma City, founded in 2004. It offers free one-hour "
            "guided meditation every Sunday from 3–4 PM, open to all regardless of "
            "background or experience. The monastery also hosts monthly dharma "
            "ceremonies and half-day meditation retreats. Situated on eleven acres; "
            "open daily 2–5 PM for visits."
        ),
    },
    "tmbcc": {
        "id": "tmbcc",
        "name": "Tibetan Mongolian Buddhist Cultural Center",
        "tradition": "tibetan",
        "url": "https://tmbcc.org",
        "address": "3655 S Snoddy Road",
        "city": "Bloomington",
        "state": "IN",
        "zip": "47401",
        "lat": 39.1198,
        "lng": -86.5097,
        "neighborhood": "South Bloomington",
        "bio": (
            "The Tibetan Mongolian Buddhist Cultural Center (TMBCC) is one of the "
            "most significant Tibetan Buddhist institutions in North America. Founded "
            "by Thubten Norbu — elder brother of His Holiness the 14th Dalai Lama — "
            "on 108 acres in southern Bloomington, the campus includes the Kumbum "
            "Chamtse Ling temple and Kumbum West monastery. Three weekly public "
            "meditation programs: Monday Group Meditation (6:30–7:30 PM), Wednesday "
            "Open Meditation (6–7 PM, open to anyone wishing to sit in stillness, "
            "prayer, or practice), and Sunday Buddhist Philosophy Teachings "
            "(10:30 AM–noon). Free and open to all."
        ),
    },
    "kmc_bloomington": {
        "id": "kmc_bloomington",
        "name": "Kadampa Meditation Center Bloomington",
        "tradition": "tibetan",
        "url": "https://www.meditationinbloomington.org",
        "address": "234 N. Morton Street",
        "city": "Bloomington",
        "state": "IN",
        "zip": "47404",
        "lat": 39.1662,
        "lng": -86.5340,
        "neighborhood": "Downtown Bloomington",
        "bio": (
            "Kadampa Meditation Center Bloomington (KMC Bloomington) is a New "
            "Kadampa Tradition (NKT) center offering modern Tibetan Buddhist "
            "teachings and guided meditation in downtown Bloomington, steps from "
            "Indiana University. Three weekly drop-in public classes: Tuesday "
            "Evening (6–7:15 PM), Wednesday Lunchtime (12:15–12:45 PM), and "
            "Sunday General Program (11 AM–12:15 PM). Classes combine guided "
            "meditation with Buddhist teachings. Drop-in welcome; suggested donation."
        ),
    },
    "open_mind_zen_indiana": {
        "id": "open_mind_zen_indiana",
        "name": "Open Mind Zen Indiana",
        "tradition": "zen",
        "url": "https://openmindzenbloomington.org",
        "address": "3820 E. Moores Pike",
        "city": "Bloomington",
        "state": "IN",
        "zip": "47402",
        "lat": 39.1539,
        "lng": -86.4839,
        "neighborhood": "East Bloomington / Friends Meeting House",
        "bio": (
            "Open Mind Zen Indiana (OMZI) is a contemporary Zen sangha meeting "
            "weekly at the Bloomington Friends Meeting House. Practice includes "
            "zazen sitting and walking meditation, koan study, dharma talks, "
            "workshops, and retreats. Monday evening sits (7–9 PM) are open to "
            "all; no experience required. OMZI is a 501(c)(3) nonprofit affiliated "
            "with the Open Mind Zen tradition."
        ),
    },
    "hoosier_heartland_shambhala": {
        "id": "hoosier_heartland_shambhala",
        "name": "Hoosier Heartland Shambhala Meditation Group",
        "tradition": "tibetan",
        "url": "https://hhsmg.shambhala.org",
        "address": "2120 N Fee Lane",
        "city": "Bloomington",
        "state": "IN",
        "zip": "47408",
        "lat": 39.1810,
        "lng": -86.5282,
        "neighborhood": "North Bloomington / UU Church",
        "bio": (
            "The Hoosier Heartland Shambhala Meditation Group (HHSMG) offers three "
            "weekly open sits in Bloomington, requiring no prior experience. Monday "
            "Open Sit (noon–1 PM) at the Unitarian Universalist Church, 2120 N Fee "
            "Ln — hybrid in-person + Zoom. Thursday Evening Sit (6–7:30 PM) at the "
            "Tibetan Mongolian Buddhist Cultural Center (TMBCC). Friday Night Sit "
            "(6–7:30 PM, instruction 6–6:30 PM) at the Center for Wholism, 2401 N. "
            "Walnut St. All sits are free and open to the public. Part of the "
            "international Shambhala Buddhist community (Chögyam Trungpa lineage)."
        ),
    },
    "cleveland_shambhala": {
        "id": "cleveland_shambhala",
        "name": "Cleveland Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://cleveland.shambhala.org",
        "address": "17309 Madison Avenue",
        "city": "Cleveland",
        "state": "OH",
        "zip": "44107",
        "lat": 41.4815,
        "lng": -81.8025,
        "neighborhood": "Lakewood",
        "bio": (
            "The Cleveland Shambhala Meditation Center offers authentic meditation "
            "instruction rooted in the Tibetan Buddhist tradition brought to the West "
            "by Chögyam Trungpa Rinpoche. Located in the Lakewood neighborhood west of "
            "Cleveland, the center hosts three weekly open sits: Sunday Morning Sit "
            "(10–11 AM), Tuesday Evening Sit (7–8 PM), and Wednesday Morning Sit "
            "(10–11 AM). All sessions include alternating sitting and walking meditation "
            "periods. No experience required; walk-in welcome. Part of the "
            "international Shambhala community."
        ),
    },
    "imc_cleveland": {
        "id": "imc_cleveland",
        "name": "Insight Meditation Cleveland",
        "tradition": "vipassana",
        "url": "https://imcleveland.org",
        "address": "21600 Shaker Boulevard",
        "city": "Cleveland",
        "state": "OH",
        "zip": "44122",
        "lat": 41.4726,
        "lng": -81.5575,
        "neighborhood": "Shaker Heights / First Unitarian Church",
        "bio": (
            "Insight Meditation Cleveland (IMC) offers a network of drop-in sitting "
            "groups throughout Northeast Ohio, rooted in the Theravada/Vipassana "
            "tradition. The flagship Shaker Heights group meets weekly at the First "
            "Unitarian Church of Cleveland (21600 Shaker Blvd) every Thursday "
            "7–8:30 PM. Sessions include guided sitting meditation, walking "
            "meditation, and dharma discussion. No registration required; dana "
            "(donation) based. All levels welcome."
        ),
    },
    "crooked_river_zen": {
        "id": "crooked_river_zen",
        "name": "Crooked River Zen Center",
        "tradition": "zen",
        "url": "https://www.crookedriverzen.org",
        "address": "1813 Wilton Road",
        "city": "Cleveland",
        "state": "OH",
        "zip": "44118",
        "lat": 41.5095,
        "lng": -81.5695,
        "neighborhood": "Cleveland Heights",
        "bio": (
            "Crooked River Zen Center is a Soto Zen community in Cleveland Heights, "
            "affiliated with the Soto Zen Buddhist Association. Teacher Sensei Dean "
            "Williams leads three weekly sits open to all: Tuesday Evening (6–7 PM, "
            "two 15-minute periods with kinhin and chanting), Thursday Evening "
            "(7–8:30 PM, two 25-minute periods with kinhin, chanting, and dharma "
            "talk), and Sunday Morning (9:30–11 AM, two 30-minute periods with "
            "kinhin, chanting, and dharma talk). All sessions available in-person "
            "and via Google Meet. No experience required; drop-in welcome."
        ),
    },
    "cleveland_zazen_group": {
        "id": "cleveland_zazen_group",
        "name": "Cleveland Zazen Group",
        "tradition": "zen",
        "url": "https://www.zencleveland.com",
        "address": "1813 Wilton Road",
        "city": "Cleveland",
        "state": "OH",
        "zip": "44118",
        "lat": 41.5097,
        "lng": -81.5697,
        "neighborhood": "Cleveland Heights",
        "bio": (
            "The Cleveland Zazen Group is one of Northeast Ohio's longest-standing "
            "Zen communities, with over 40 years of continuous practice. Rooted in "
            "the Rinzai–Soto lineage of Philip Kapleau and the Rochester Zen Center, "
            "the group meets twice weekly in Cleveland Heights: Tuesday Evening "
            "(7:30–8:45 PM, two rounds of zazen and kinhin) and Sunday Morning "
            "(9 AM–11 AM or longer, with group instruction, dharma talks, and work "
            "practice). The group shares its space at 1813 Wilton Road with Crooked "
            "River Zen Center. Drop-in welcome; no prior experience necessary."
        ),
    },
    "cloudwater_zendo": {
        "id": "cloudwater_zendo",
        "name": "CloudWater Zendo",
        "tradition": "zen",
        "url": "https://cloudwater.org",
        "address": "4388 W Pleasant Valley Road",
        "city": "Cleveland",
        "state": "OH",
        "zip": "44134",
        "lat": 41.3738,
        "lng": -81.7645,
        "neighborhood": "Parma",
        "bio": (
            "CloudWater Zendo is a Chan Buddhist and Pure Land community affiliated "
            "with the Dragon Flower Ch'an Temples lineage. The zendo hosts weekly "
            "practice sessions open to all: Tuesday Evening (7 PM, two periods of "
            "seated meditation, walking meditation, chanting, and dharma talk) and "
            "Sunday Morning (9:30 AM, group Zen meditation). An introductory class "
            "is offered on the 1st and 3rd Saturday at 11 AM. All are welcome; "
            "no experience required."
        ),
    },
    # ── Madison, WI ────────────────────────────────────────────────────────────
    "shambhala_madison": {
        "id": "shambhala_madison",
        "name": "Shambhala Meditation Center of Madison",
        "tradition": "tibetan",
        "url": "https://madison.shambhala.org",
        "address": "408 S. Baldwin Street",
        "city": "Madison",
        "state": "WI",
        "zip": "53703",
        "lat": 43.0706,
        "lng": -89.3887,
        "neighborhood": "Isthmus / Downtown Madison",
        "bio": (
            "The Shambhala Meditation Center of Madison offers weekly open sits "
            "rooted in the Tibetan Buddhist tradition brought to the West by "
            "Chögyam Trungpa Rinpoche. Located on the Madison Isthmus near the "
            "Capitol, the center hosts Sunday Morning Public Meditation (10 AM–noon) "
            "and Thursday Evening Public Meditation (7–8:30 PM). Both sessions "
            "include alternating sitting and walking meditation periods with "
            "instruction available. No experience required; drop-in welcome. "
            "Part of the international Shambhala community."
        ),
    },
    "kmc_madison": {
        "id": "kmc_madison",
        "name": "Kadampa Meditation Center Madison",
        "tradition": "tibetan",
        "url": "https://www.meditationinmadison.org",
        "address": "1825 S. Park Street",
        "city": "Madison",
        "state": "WI",
        "zip": "53713",
        "lat": 43.0568,
        "lng": -89.4019,
        "neighborhood": "South Madison",
        "bio": (
            "Kadampa Meditation Center Madison (KMC Madison) is Wisconsin's "
            "New Kadampa Tradition (NKT-IKBU) center, offering modern Tibetan "
            "Buddhist teachings and guided meditation at 1825 S. Park Street "
            "in South Madison. Three weekly drop-in public classes: Sunday "
            "Morning Meditation (10–11:15 AM), Wednesday Meditation at Noon "
            "(noon–12:30 PM, $5), and Thursday Buddhist Wisdom for Daily Life "
            "(6:30–7:30 PM). Classes combine guided meditation with Buddhist "
            "philosophy in the Kadampa style. Drop-in welcome; suggested $12/class."
        ),
    },
    "madison_zen_center": {
        "id": "madison_zen_center",
        "name": "Madison Zen Center",
        "tradition": "zen",
        "url": "https://www.madisonzen.org",
        "address": "1820 Jefferson Street",
        "city": "Madison",
        "state": "WI",
        "zip": "53711",
        "lat": 43.0617,
        "lng": -89.3957,
        "neighborhood": "Regent / UW Campus Area",
        "bio": (
            "The Madison Zen Center (MZC) is a lay Zen community affiliated with "
            "the Rochester Zen Center, practicing in the combined Rinzai–Soto "
            "lineage of Philip Kapleau Roshi. Under teacher Sensei Rick Smith, "
            "MZC offers an extensive daily schedule: early morning zazen "
            "Tuesday–Friday (6:30 AM), Monday Evening (7–8:30 PM, three 25-minute "
            "rounds with kinhin and instruction), Wednesday Evening (6:30–8:30 PM), "
            "and the main Sunday Program (8:30–10:30 AM with sitting, chanting, "
            "and dharma talk). Drop-in welcome; all levels. Online via Zoom "
            "available by contacting mzc@madisonzen.org."
        ),
    },
    "snowflower_sangha": {
        "id": "snowflower_sangha",
        "name": "Snowflower Sangha",
        "tradition": "zen",
        "url": "https://snowflower.org",
        "address": "1704 Roberts Court",
        "city": "Madison",
        "state": "WI",
        "zip": "53711",
        "lat": 43.0676,
        "lng": -89.3780,
        "neighborhood": "Vilas / Friends Meetinghouse",
        "bio": (
            "Snowflower Sangha is Madison's Plum Village community, practicing "
            "in the tradition of Thich Nhat Hanh. The sangha meets multiple "
            "times weekly across Madison. Tuesday Evening (7–8:30 PM) is held "
            "hybrid at the Friends Meetinghouse (1704 Roberts Court) + Zoom. "
            "Saturday Morning (10–11:30 AM) meets in-person at the Friends "
            "Meetinghouse. Practice includes sitting meditation, walking "
            "meditation, Dharma sharing, and chanting. Open to all; no "
            "experience required. Free; dana welcome."
        ),
    },
    "diamond_way_madison": {
        "id": "diamond_way_madison",
        "name": "Diamond Way Buddhist Center Madison",
        "tradition": "tibetan",
        "url": "https://diamondway.org/madison/",
        "address": "104 King Street, Suite 302",
        "city": "Madison",
        "state": "WI",
        "zip": "53703",
        "lat": 43.0740,
        "lng": -89.3840,
        "neighborhood": "Downtown Madison",
        "bio": (
            "Diamond Way Buddhist Center Madison is a lay Karma Kagyu Tibetan "
            "Buddhist center in downtown Madison, affiliated with Lama Ole "
            "Nydahl's Diamond Way Buddhist Union and the 17th Karmapa Trinley "
            "Thaye Dorje. Two weekly public meditation sessions open to all: "
            "Sunday Evening (7:30 PM) and Wednesday Evening (7:30 PM) — each "
            "featuring a short talk followed by a guided meditation. Located "
            "on the third floor at 104 King Street, near the Capitol Square. "
            "Free; no experience required; no registration needed."
        ),
    },
    # -----------------------------------------------------------------------
    # Connecticut — Hartford / New Haven Phase 3 (heartbeat 53)
    # -----------------------------------------------------------------------
    "new_haven_zen": {
        "id": "new_haven_zen",
        "name": "New Haven Zen Center",
        "tradition": "zen",
        "url": "https://www.newhavenzen.org",
        "address": "193 Mansfield Street",
        "city": "New Haven",
        "state": "CT",
        "zip": "06511",
        "lat": 41.3117,
        "lng": -72.9278,
        "neighborhood": "East Rock",
        "bio": (
            "The New Haven Zen Center (NHZC) is a Kwan Um School of Zen community "
            "founded in 1977, practicing Korean Zen in the lineage of Zen Master "
            "Seungsahn. Located in New Haven's East Rock neighborhood, NHZC offers "
            "two weekly public sitting programs open to all: Wednesday Evening "
            "(7:30 PM — sitting, walking, and chanting; newcomer orientation 2nd "
            "and 4th Wednesdays at 6:30 PM) and Sunday Morning (9 AM — sitting, "
            "walking, and chanting through ~10:50 AM with dharma talk). One of "
            "the oldest and most established Zen centers in New England. Drop-in "
            "welcome; no experience required. Free; dana appreciated."
        ),
    },
    "shambhala_new_haven": {
        "id": "shambhala_new_haven",
        "name": "Shambhala Meditation Center of New Haven",
        "tradition": "tibetan",
        "url": "https://newhaven.shambhala.org",
        "address": "493 Whitney Avenue, 2nd Floor",
        "city": "New Haven",
        "state": "CT",
        "zip": "06511",
        "lat": 41.3238,
        "lng": -72.9303,
        "neighborhood": "East Rock / Whitney Avenue",
        "bio": (
            "The Shambhala Meditation Center of New Haven is part of the international "
            "Shambhala community, rooted in the Tibetan Buddhist teachings of Chögyam "
            "Trungpa Rinpoche and Sakyong Mipham Rinpoche. Located on the second floor "
            "of East Rock Health & Wellness at 493 Whitney Avenue, the center offers "
            "Sunday Morning Open Meditation (9:30–11:30 AM) — alternating sitting and "
            "walking periods with instruction available for newcomers and a dharma talk "
            "on the first Sunday of each month. Open to all; no experience required; "
            "drop-in welcome. Suggested donation."
        ),
    },
    "odiyana_kadampa": {
        "id": "odiyana_kadampa",
        "name": "Odiyana Kadampa Meditation Center",
        "tradition": "tibetan",
        "url": "https://www.meditationinconnecticut.org",
        "address": "450 New London Turnpike",
        "city": "Glastonbury",
        "state": "CT",
        "zip": "06033",
        "lat": 41.7084,
        "lng": -72.5950,
        "neighborhood": "Glastonbury (Hartford suburb)",
        "bio": (
            "Odiyana Kadampa Meditation Center is Connecticut's New Kadampa Tradition "
            "(NKT-IKBU) center, offering modern Tibetan Buddhist teachings and guided "
            "meditation at 450 New London Turnpike in Glastonbury, a suburb of Hartford. "
            "Two weekly drop-in public classes: Sunday Morning (11 AM–12:15 PM, "
            "'Meditation Made Easy') and Thursday Evening (7–8:15 PM). Classes combine "
            "guided meditation with Buddhist philosophy in the Kadampa style and are "
            "open to all levels. Suggested donation $8–12; free for members."
        ),
    },
    "nalandabodhi_ct": {
        "id": "nalandabodhi_ct",
        "name": "Nalandabodhi Connecticut",
        "tradition": "tibetan",
        "url": "https://ct.nalandabodhi.org",
        "address": "3 Barnard Lane, Suite 305",
        "city": "Bloomfield",
        "state": "CT",
        "zip": "06002",
        "lat": 41.8438,
        "lng": -72.7197,
        "neighborhood": "Bloomfield (Hartford suburb)",
        "bio": (
            "Nalandabodhi Connecticut is part of the Nalandabodhi international "
            "sangha founded by Dzogchen Ponlop Rinpoche, practicing in the Kagyu "
            "and Nyingma lineages of Tibetan Buddhism. The Connecticut center meets "
            "at 3 Barnard Lane, Suite 305, Bloomfield (a Hartford suburb), and on "
            "Zoom. Sunday morning program: 10–10:50 AM guided meditation followed "
            "by 11–11:30 AM dharma discussion. Hybrid in-person and Zoom. Open to "
            "all; free; no experience required."
        ),
    },
    "hartford_ktc": {
        "id": "hartford_ktc",
        "name": "Hartford Karma Thegsum Choling",
        "tradition": "tibetan",
        "url": "https://ktchartford.org",
        "address": "157 Elizabeth Street",
        "city": "Hartford",
        "state": "CT",
        "zip": "06105",
        "lat": 41.7627,
        "lng": -72.6990,
        "neighborhood": "West End, Hartford",
        "bio": (
            "Hartford Karma Thegsum Choling (KTC) is a Tibetan Buddhist meditation "
            "center affiliated with Karma Triyana Dharmachakra (KTD Monastery) in "
            "Woodstock, New York — the North American seat of His Holiness the "
            "Gyalwang Karmapa in the Karma Kagyu lineage. Located in Hartford's "
            "West End neighborhood, the center offers a Tuesday Evening practice "
            "and study group (7 PM). Open to all; no experience required; "
            "contact (860) 232-8366 for current schedule and programs."
        ),
    },
    # -----------------------------------------------------------------------
    # Omaha / Lincoln, NE — Phase 3 (heartbeat 54)
    # -----------------------------------------------------------------------
    "nebraska_zen_center": {
        "id": "nebraska_zen_center",
        "name": "Nebraska Zen Center / Heartland Temple",
        "tradition": "zen",
        "url": "https://nebraskazencenter.org",
        "address": "3625 Lafayette Avenue",
        "city": "Omaha",
        "state": "NE",
        "zip": "68131",
        "lat": 41.2613,
        "lng": -96.0013,
        "neighborhood": "Bemis Park / Midtown Omaha",
        "bio": (
            "Nebraska Zen Center (NZC), also known as Heartland Temple, is a Soto "
            "Zen community in the lineage of Dainin Katagiri Roshi, founded in "
            "Omaha in 1975 and one of the oldest Zen centers in the Midwest. "
            "Located at 3625 Lafayette Avenue in Omaha's Bemis Park neighborhood "
            "(since 1992). Sunday Open Zen (10 AM–noon): zazen, kinhin, and dharma "
            "talk with tea; newcomers arrive at 9:15 AM for orientation. Wednesday "
            "Evening (7 PM): two 30-minute zazen periods with kinhin and "
            "Fukanzazengi recitation. Mon–Fri Morning Zazen (6–7:30 AM): in-person "
            "and Zoom, open to all. All programs are by donation; drop-in welcome."
        ),
    },
    "flatwater_collective": {
        "id": "flatwater_collective",
        "name": "Flatwater Collective",
        "tradition": "pluralist",
        "url": "https://www.flatwatercollective.org",
        "address": "1219 Leavenworth Street",
        "city": "Omaha",
        "state": "NE",
        "zip": "68102",
        "lat": 41.2571,
        "lng": -95.9350,
        "neighborhood": "Downtown Omaha",
        "bio": (
            "Flatwater Collective is a non-sectarian, community-focused Buddhist "
            "meditation center in downtown Omaha offering freely given teachings "
            "and a welcoming environment for practitioners of all backgrounds. "
            "Thursday Evening (7–8 PM): 'Meditation Practice and Reflection' — "
            "dharma talk + sitting meditation, beginner-friendly, freely offered. "
            "Sunday Practice (4–5 PM): guided and silent meditation with a "
            "different teacher each week. Also hosts daylong retreats, intro "
            "meditation courses, and dharma study groups. Located at 1219 "
            "Leavenworth Street; dana/donation appreciated."
        ),
    },
    "honey_locust_sangha": {
        "id": "honey_locust_sangha",
        "name": "Honey Locust Sangha",
        "tradition": "pluralist",
        "url": "https://honeylocustsangha.org",
        "address": "7641 Pacific Street",
        "city": "Omaha",
        "state": "NE",
        "zip": "68114",
        "lat": 41.2376,
        "lng": -96.0484,
        "neighborhood": "Midtown / Pacific Street",
        "bio": (
            "Honey Locust Sangha is Omaha's Plum Village community, practicing in "
            "the tradition of Thich Nhat Hanh and the Order of Interbeing. Meets "
            "at The Yoga Path, 7641 Pacific Street. Monday Evening (6:30–8:30 PM): "
            "sitting meditation, walking meditation, and dharma discussion. Friday "
            "Evening (6–7 PM): sitting and walking meditation in noble silence. "
            "First Saturday monthly: Thich Nhat Hanh book study. Zoom available. "
            "All programs free and open to all; no experience required."
        ),
    },
    "lincoln_zen_center": {
        "id": "lincoln_zen_center",
        "name": "Lincoln Zen Center",
        "tradition": "zen",
        "url": "https://www.lincolnzencenter.org",
        "address": "3701 O Street, Suite 204",
        "city": "Lincoln",
        "state": "NE",
        "zip": "68510",
        "lat": 40.8057,
        "lng": -96.6720,
        "neighborhood": "Near South Lincoln",
        "bio": (
            "Lincoln Zen Center is a Soto Zen community in Lincoln, Nebraska "
            "(the state capital, 55 miles southwest of Omaha). Located at 3701 "
            "O Street, Suite 204. Three weekly public sitting programs: Sunday "
            "Morning (10:30 AM–noon — meditation + dharma talk/discussion), "
            "Monday Evening (5:30–6:45 PM — sitting, beginners welcome), and "
            "Wednesday Morning (10:30–11:45 AM). Open to all; no experience "
            "required; drop-in welcome."
        ),
    },
    # -----------------------------------------------------------------------
    # Boise, ID — Phase 3 (heartbeat 55)
    # -----------------------------------------------------------------------
    "boise_zen_center": {
        "id": "boise_zen_center",
        "name": "Boise Zen Center",
        "tradition": "zen",
        "url": "https://www.boisezencenter.org",
        "address": "1524 W. Hays Street, Suite 101a",
        "city": "Boise",
        "state": "ID",
        "zip": "83702",
        "lat": 43.6194,
        "lng": -116.2052,
        "neighborhood": "Downtown Boise",
        "bio": (
            "Boise Zen Center is a Soto Zen community (SZBA member) in downtown "
            "Boise, guided by teacher Jisen Coghlan. Wednesday Morning (7–8:30 AM): "
            "zazen and kinhin, in-person and Zoom. Thursday Evening (6–7:10 PM): "
            "two sitting periods with kinhin, in-person. Saturday Morning "
            "(8–9:30 AM): zazen and kinhin, in-person and Zoom. First Saturday "
            "monthly includes Introduction to Meditation. Drop-in welcome; "
            "donation-based. 501(c)(3) non-profit."
        ),
    },
    "empty_gate_zen_boise": {
        "id": "empty_gate_zen_boise",
        "name": "Empty Gate Zen Center Boise",
        "tradition": "zen",
        "url": "https://bibscenter.org",
        "address": "901 N. 15th Street",
        "city": "Boise",
        "state": "ID",
        "zip": "83702",
        "lat": 43.6218,
        "lng": -116.2118,
        "neighborhood": "North End Boise",
        "bio": (
            "Empty Gate Zen Center Boise is a Kwan Um School of Zen community "
            "(Korean Zen), hosted at the Boise Institute for Buddhist Studies "
            "(BIBS), 901 N. 15th Street. Guiding teacher Jeff Kitzes (Zen Master "
            "Bon Soeng). Mon–Thu Morning (6:30–7:30 AM): sitting and kinhin, "
            "in-person and Zoom. Thursday Evening (7 PM): evening sitting, "
            "in-person and Zoom. Drop-in welcome."
        ),
    },
    "boise_insight_sangha": {
        "id": "boise_insight_sangha",
        "name": "Boise Insight Sangha",
        "tradition": "theravada",
        "url": "https://boiseinsightsangha.wordpress.com",
        "address": "901 N. 15th Street",
        "city": "Boise",
        "state": "ID",
        "zip": "83702",
        "lat": 43.6218,
        "lng": -116.2118,
        "neighborhood": "North End Boise",
        "bio": (
            "Boise Insight Sangha is an Insight Meditation group hosted at the "
            "Boise Institute for Buddhist Studies (BIBS), 901 N. 15th Street. "
            "Tuesday Evening (6–7:30 PM): sitting meditation and dharma discussion. "
            "First Saturday monthly: half-day sitting (9 AM–12:30 PM). "
            "Drop-in welcome; open to all levels."
        ),
    },
    "beginners_mind_sangha_boise": {
        "id": "beginners_mind_sangha_boise",
        "name": "Beginner's Mind Sangha",
        "tradition": "pluralist",
        "url": "https://www.beginnersmindsangha.org",
        "address": "901 N. 15th Street",
        "city": "Boise",
        "state": "ID",
        "zip": "83702",
        "lat": 43.6218,
        "lng": -116.2118,
        "neighborhood": "North End Boise",
        "bio": (
            "Beginner's Mind Sangha is Boise's Plum Village community, practicing "
            "in the tradition of Thich Nhat Hanh and the Order of Interbeing. "
            "Hosted at BIBS, 901 N. 15th Street. Wednesday Evening (7–8:15 PM): "
            "sitting, walking meditation, and dharma sharing. Sunday Morning "
            "(10:15–11:45 AM): sitting and dharma discussion, hybrid (in-person "
            "+ Zoom). Third Sunday includes Three Jewels ceremony; fifth Sunday "
            "is a Day of Mindfulness. Free; open to all."
        ),
    },
    "heart_of_the_dharma_boise": {
        "id": "heart_of_the_dharma_boise",
        "name": "Heart of the Dharma",
        "tradition": "tibetan",
        "url": "https://heartofdharma.org",
        "address": "1627 S. Orchard Street, Suite 200",
        "city": "Boise",
        "state": "ID",
        "zip": "83705",
        "lat": 43.5935,
        "lng": -116.2210,
        "neighborhood": "South Boise",
        "bio": (
            "Heart of the Dharma is a Nyingma Tibetan Buddhist center in Boise, "
            "guided by teacher Dana Marsh (ordained by Anam Thubten Rinpoche). "
            "Located at 1627 S. Orchard Street, Suite 200. Sunday Practice "
            "(11 AM–12:15 PM): in-person and livestream. Tuesday Evening (7 PM): "
            "online/livestream only. Also offers day-long and residential retreats "
            "throughout the year. Dana-based; open to all."
        ),
    },
    # -----------------------------------------------------------------------
    # Spokane, WA — Phase 3 (heartbeat 56)
    # -----------------------------------------------------------------------
    "zen_center_spokane": {
        "id": "zen_center_spokane",
        "name": "Zen Center of Spokane",
        "tradition": "zen",
        "url": "https://zencenterspokane.org",
        "address": "25 W Main Ave, Suite 200",
        "city": "Spokane",
        "state": "WA",
        "zip": "99201",
        "lat": 47.6590,
        "lng": -117.4260,
        "neighborhood": "Downtown Spokane",
        "bio": (
            "Zen Center of Spokane is a Diamond Sangha community (blending Soto "
            "and Rinzai Zen), located in the Saranac Building, 25 W Main Ave, 2nd "
            "floor, Downtown Spokane. Monday Morning (7–7:50 AM): two 25-min "
            "sitting periods, kinhin, and sutra recitation. Wednesday Evening "
            "(7:15–8:15 PM): same format. Saturday Morning (8–9:30 AM): sitting, "
            "kinhin, sutra, and dharma reading. All sessions offered in-person "
            "and on Zoom. Drop-in welcome."
        ),
    },
    "biuc_spokane": {
        "id": "biuc_spokane",
        "name": "Buddhist Institute of Universal Compassion",
        "tradition": "tibetan",
        "url": "https://www.universalcompassion.org",
        "address": "728 E Rich Ave",
        "city": "Spokane",
        "state": "WA",
        "zip": "99207",
        "lat": 47.6608,
        "lng": -117.3812,
        "neighborhood": "East Spokane",
        "bio": (
            "Buddhist Institute of Universal Compassion (BIUC) is a Gelug "
            "Tibetan Buddhist center in Spokane, founded 2017 and led by "
            "Venerable Geshe Thupten Phelgye. Located at 728 E Rich Ave. "
            "Saturday (9:30 AM–12 PM): meditation and teachings. Sunday "
            "(10 AM–12 PM): meditation and teachings. Both sessions offered "
            "in-person and on Zoom (ID: 890 7744 2439). Open to all; dana-based."
        ),
    },
    "padma_ling_spokane": {
        "id": "padma_ling_spokane",
        "name": "Chagdud Gonpa Padma Ling",
        "tradition": "tibetan",
        "url": "https://www.chagdudgonpa.org/centers/padma-ling",
        "address": "1014 W 7th Ave",
        "city": "Spokane",
        "state": "WA",
        "zip": "99204",
        "lat": 47.6496,
        "lng": -117.4273,
        "neighborhood": "South Hill",
        "bio": (
            "Chagdud Gonpa Padma Ling is a Nyingma Tibetan Buddhist center in "
            "Spokane, active since 1990. Resident Lama Inge Zangmo offers "
            "teachings twice weekly; contact padmaling21@gmail.com or "
            "(509) 747-1559 for current schedule. Part of the Chagdud Gonpa "
            "Foundation."
        ),
    },
    # -----------------------------------------------------------------------
    # Fresno, CA — Phase 3 (heartbeat 57)
    # -----------------------------------------------------------------------
    "zen_center_fresno": {
        "id": "zen_center_fresno",
        "name": "Zen Center of Fresno",
        "tradition": "zen",
        "url": "https://zenfresno.org",
        "address": "371 E. Bullard Ave., Suite 102",
        "city": "Fresno",
        "state": "CA",
        "zip": "93710",
        "lat": 36.8240,
        "lng": -119.7965,
        "neighborhood": "Central Fresno",
        "bio": (
            "Zen Center of Fresno is part of the Central Valley Zen Foundation, "
            "in the Soto Zen lineage of Suzuki Roshi and Eihei Dogen. Saturday "
            "mornings (9–11 AM): two 25-minute zazen periods with kinhin, "
            "followed by a dharma talk at 10 AM and closing vows at 11 AM. "
            "Drop-in welcome. Teacher: Soshin Bruce Jewell (transmitted Soto "
            "teacher). Abbess: Myoan Grace Schireson."
        ),
    },
    "fresno_buddhist_temple": {
        "id": "fresno_buddhist_temple",
        "name": "Fresno Buddhist Temple",
        "tradition": "other",
        "url": "https://fresnobuddhisttemple.org",
        "address": "2690 E. Alluvial Ave.",
        "city": "Fresno",
        "state": "CA",
        "zip": "93720",
        "lat": 36.8776,
        "lng": -119.7590,
        "neighborhood": "Northeast Fresno",
        "bio": (
            "Fresno Buddhist Temple (Fresno Betsuin) is a Jodo Shinshu "
            "(Pure Land) temple of the Buddhist Churches of America. Offers "
            "regular public meditation: Sunday Meditation Class (8:30–9:15 AM) "
            "in the Hondo — sitting and walking meditation, open to all. "
            "Thursday Evening Meditation with Rev. Kaz (7–7:45 PM): hybrid "
            "in-person + Zoom (email temple for link). Free; donations welcome."
        ),
    },
    # -----------------------------------------------------------------------
    # Asheville, NC — Phase 3 (heartbeat 58)
    # -----------------------------------------------------------------------
    "zen_center_asheville": {
        "id": "zen_center_asheville",
        "name": "Zen Center of Asheville",
        "tradition": "zen",
        "url": "https://zcasheville.org",
        "address": "227 Edgewood Rd",
        "city": "Asheville",
        "state": "NC",
        "zip": "28804",
        "lat": 35.6182,
        "lng": -82.5564,
        "neighborhood": "North Asheville",
        "bio": (
            "Zen Center of Asheville (ZCA) offers regular zazen in the Soto Zen "
            "tradition at the Asheville Friends Meeting building. Morning zazen: "
            "Mon/Wed/Fri 6–6:50am (40 min zazen). Saturday 6–7:40am (extended: "
            "two zazen periods, kinhin, and Heart Sutra). Tuesday evenings: 7pm "
            "zazen (30 min) + dharma talk and discussion until 8:30pm. New student "
            "instruction 1st Tuesdays at 6pm by registration. Dana $10 for evenings."
        ),
    },
    "mountain_mindfulness_asheville": {
        "id": "mountain_mindfulness_asheville",
        "name": "Mountain Mindfulness Sangha of Asheville",
        "tradition": "other",
        "url": "https://www.mountainmindfulness.org",
        "address": "227 Edgewood Road",
        "city": "Asheville",
        "state": "NC",
        "zip": "28804",
        "lat": 35.6182,
        "lng": -82.5564,
        "neighborhood": "North Asheville",
        "bio": (
            "Mountain Mindfulness Sangha practices engaged Buddhism in the Plum Village "
            "tradition of Thich Nhat Hanh. Thursday 7–8:30pm at Asheville Friends "
            "Meeting, 227 Edgewood Rd: four rotating formats — 1st Thu: Heart Sutra "
            "chanting and study; 2nd Thu: Plum Village book reading; 3rd Thu: silent "
            "sitting and walking; 4th Thu: Five Mindfulness Trainings recitation. "
            "First Saturday of month (warm season): 10–11:30am outdoor practice at "
            "Weaverville Main Street Nature Park. Drop-in; free."
        ),
    },
    "asheville_insight_meditation": {
        "id": "asheville_insight_meditation",
        "name": "Asheville Insight Meditation",
        "tradition": "theravada",
        "url": "https://www.ashevillemeditation.com",
        "address": "85 Weaverville Road, Unit 5",
        "city": "Woodfin",
        "state": "NC",
        "zip": "28804",
        "lat": 35.6481,
        "lng": -82.5802,
        "neighborhood": "Woodfin (North Asheville metro)",
        "bio": (
            "Asheville Insight Meditation offers weekly Vipassana sits ('Dharma without "
            "the Dogma'). Thursday Evening Meditation 7–8:30pm: 30-min guided "
            "meditation, 30-min dharma talk with visiting teachers, and 30-min Q&A — "
            "in-person at 85 Weaverville Road, Unit 5, Woodfin, plus Zoom. Sunday "
            "morning sits are Zoom-only. Drop-in; free."
        ),
    },
    "anattasati_magga": {
        "id": "anattasati_magga",
        "name": "Anattasati Magga",
        "tradition": "zen",
        "url": "https://anattasatimagga.org",
        "address": "32 Mineral Dust Drive",
        "city": "Asheville",
        "state": "NC",
        "zip": "28806",
        "lat": 35.5668,
        "lng": -82.6224,
        "neighborhood": "West Asheville",
        "bio": (
            "Anattasati Magga ('Path of Non-Self') is a lay Soto Zen sangha set on "
            "7 quiet acres in West Asheville. Sunday 10am–12pm: 30-min sitting "
            "meditation, chants and recitations, and a dharma class — in-person or "
            "Zoom. Second Sunday includes new-student orientation. Teacher: Sujata "
            "(Nancy Hampton). Free; donations welcome."
        ),
    },
    "asheville_shambhala": {
        "id": "asheville_shambhala",
        "name": "Asheville Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://asheville.shambhala.org",
        "address": "60 N Merrimon Ave, Suite 113",
        "city": "Asheville",
        "state": "NC",
        "zip": "28804",
        "lat": 35.5952,
        "lng": -82.5551,
        "neighborhood": "North Asheville",
        "bio": (
            "Asheville Shambhala Meditation Center is part of the global Shambhala "
            "network, rooted in the Tibetan Buddhist teachings of Chogyam Trungpa Rinpoche "
            "and Sakyong Mipham. Thursday 6–7pm: drop-in sitting meditation with free "
            "instruction available. Sunday 10am–12pm: sitting meditation with chants — "
            "also drop-in with free instruction. Located in the Shops at Reynolds Village, "
            "Suite 113, North Asheville."
        ),
    },
    "kalyana_mitta_asheville": {
        "id": "kalyana_mitta_asheville",
        "name": "Kalyāṇa-Mitta Meditation Center",
        "tradition": "theravada",
        "url": "https://www.mittameditation.com",
        "address": "122 Arlington St, Unit B",
        "city": "Asheville",
        "state": "NC",
        "zip": "28801",
        "lat": 35.5750,
        "lng": -82.5565,
        "neighborhood": "Downtown Asheville",
        "bio": (
            "Kalyāṇa-Mitta ('spiritual friendship') Meditation Center is a Thai Forest "
            "Theravada center in downtown Asheville led by resident monk Ajahn Kumāro "
            "Bhikkhu in the Ajahn Chah lineage. One of the most active daily schedules "
            "in the Southeast: weekday mornings Mon–Fri 6:30–7:30am, weekend mornings "
            "Sat–Sun 6:30–8:30am, and daily evenings 5:30–6:30pm. First Sunday: "
            "11am–1pm introduction to meditation workshop. All sessions open to all, free."
        ),
    },
    "urban_dharma_asheville": {
        "id": "urban_dharma_asheville",
        "name": "Urban Dharma",
        "tradition": "tibetan",
        "url": "https://www.udharmanc.com",
        "address": "697 C Haywood Rd",
        "city": "Asheville",
        "state": "NC",
        "zip": "28806",
        "lat": 35.5775,
        "lng": -82.5820,
        "neighborhood": "West Asheville",
        "bio": (
            "Urban Dharma is a nonsectarian public Buddhist center in West Asheville "
            "grounded in the Drikung Kagyu Tibetan tradition, led by teacher Hun Lye "
            "(vajra master in the Drikung Kagyu lineage). Thursday 7:30–9pm Open Sangha "
            "is the most accessible drop-in: guided meditation and dharma discussion open "
            "to all. Tuesday 7:30–8:30pm Calm Abiding (Shamatha) teaches foundational "
            "meditation practice. Also offers Wednesday Tibetan practice (new members "
            "1st Wed only) and Recovery Dharma sessions."
        ),
    },
    "integrated_dharma_asheville": {
        "id": "integrated_dharma_asheville",
        "name": "Integrated Dharma",
        "tradition": "zen",
        "url": "https://southerndharma.org/programs-in-asheville-and-online/",
        "address": "227 Edgewood Rd",
        "city": "Asheville",
        "state": "NC",
        "zip": "28804",
        "lat": 35.6182,
        "lng": -82.5564,
        "neighborhood": "North Asheville",
        "bio": (
            "Integrated Dharma is a weekly Asheville community sit led by David McKay, "
            "who trained for 18 years in Zen monasteries before relocating to Appalachia. "
            "Sponsored by Southern Dharma Retreat Center (Hot Springs, NC). Sunday "
            "6–7:30pm at Asheville Friends Meeting (227 Edgewood Rd): tea, guided and "
            "silent meditation, dharma talk, and discussion. Nonsectarian approach drawing "
            "from multiple Buddhist traditions. Drop-in welcome; free."
        ),
    },
    "burlington_shambhala": {
        "id": "burlington_shambhala",
        "name": "Burlington Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://burlington.shambhala.org",
        "address": "187 S Winooski Ave",
        "city": "Burlington",
        "state": "VT",
        "zip": "05401",
        "lat": 44.4710,
        "lng": -73.2135,
        "neighborhood": "Downtown Burlington",
        "bio": (
            "Burlington Shambhala Meditation Center, founded 1972, offers two weekly "
            "drop-in programs in the Tibetan Kagyu/Shambhala tradition. Sunday Open "
            "Meditation (9am–12pm): sitting practice with instruction available "
            "10am–12pm. Mid-Week Dharma (Wednesday 5:30–7pm): weekly drop-in with "
            "meditation, instruction, and dharma discussion. Located in the Hood Plant "
            "building at S Winooski Ave and King St, Downtown Burlington."
        ),
    },
    "vermont_zen_center": {
        "id": "vermont_zen_center",
        "name": "Vermont Zen Center",
        "tradition": "zen",
        "url": "https://vermontzen.org",
        "address": "480 Thomas Road",
        "city": "Shelburne",
        "state": "VT",
        "zip": "05482",
        "lat": 44.3910,
        "lng": -73.2210,
        "neighborhood": "Shelburne (Burlington metro)",
        "bio": (
            "Vermont Zen Center (founded 1988) is a Kapleau-lineage Soto/Rinzai Zen "
            "community in Shelburne, 8 miles south of Burlington, now led by Sensei "
            "Bodhi Murillo. Weekday morning zazen (Mon–Fri 6–7am, Zoom) is open to "
            "those who have attended an introductory workshop. In-person evening and "
            "Sunday sits are for members and trial members. First Monday monthly: "
            "'Finding Your Seat' orientation for newcomers. Sesshin and retreats "
            "offered throughout the year."
        ),
    },
    "burlington_buddhist_sangha": {
        "id": "burlington_buddhist_sangha",
        "name": "Burlington Buddhist Sangha",
        "tradition": "theravada",
        "url": "https://burlingtonbuddhist.org",
        "address": "187 S Winooski Ave",
        "city": "Burlington",
        "state": "VT",
        "zip": "05401",
        "lat": 44.4710,
        "lng": -73.2135,
        "neighborhood": "Downtown Burlington",
        "bio": (
            "Burlington Buddhist Sangha is a peer-led Insight Meditation community "
            "practicing in the Theravada tradition. 1st, 2nd, and 3rd Sundays "
            "(9:30–11:30am): sitting meditation, dharma talk, and discussion at the "
            "Burlington Shambhala Center (187 S Winooski Ave). 4th Sundays are "
            "online-only (Zoom). Dana-based; free. Beginners are welcome to monthly "
            "intro sessions before joining regular sits."
        ),
    },
    "burlington_dharma_collective": {
        "id": "burlington_dharma_collective",
        "name": "Burlington Dharma Collective",
        "tradition": "tibetan",
        "url": "https://www.burlingtondharmacollective.com",
        "address": "241 N Winooski Ave",
        "city": "Burlington",
        "state": "VT",
        "zip": "05401",
        "lat": 44.4777,
        "lng": -73.2126,
        "neighborhood": "Old North End Burlington",
        "bio": (
            "Burlington Dharma Collective is a liberatory Vajrayana community (founded "
            "~2023) led by Zac Ispa-Landa, a student of Lama Rod Owens "
            "(Bhumisparsha lineage). Meets at Outright VT (241 N Winooski Ave). "
            "Weekly Meditation: Friday 8–8:45am, fully open drop-in. Monday Night "
            "Dharma: 2nd Monday monthly, 7–8:30pm. Donations welcome."
        ),
    },
    # -------------------------------------------------------------------------
    # Eugene, OR — Phase 3 (heartbeat 60)
    # -------------------------------------------------------------------------
    "buddha_eye_temple": {
        "id": "buddha_eye_temple",
        "name": "Buddha Eye Temple",
        "tradition": "zen",
        "url": "https://www.buddhaeye.org",
        "address": "2190 Garfield St",
        "city": "Eugene",
        "state": "OR",
        "zip": "97405",
        "lat": 44.0268,
        "lng": -123.0978,
        "neighborhood": "South Eugene",
        "bio": (
            "Buddha Eye Temple is a Soto Zen temple (registered Soto Zen School) in "
            "South Eugene, founded 2002. The main public program is the Sunday morning "
            "service: Introduction to Meditation 8:45–9:50am, then Zazen 9:00am, and "
            "Assembly/ceremony at 10:00am. All are welcome to the intro and zazen; no "
            "registration required. Weekday zazen at 5:00am (Sep–Jun) or 5:30am "
            "(summer). Sesshin and retreats offered several times a year."
        ),
    },
    "blue_cliff_zen_eugene": {
        "id": "blue_cliff_zen_eugene",
        "name": "Blue Cliff Zen Center",
        "tradition": "zen",
        "url": "https://www.bluecliffzen.org",
        "address": "352 W 12th Ave",
        "city": "Eugene",
        "state": "OR",
        "zip": "97401",
        "lat": 44.0477,
        "lng": -123.0888,
        "neighborhood": "West University / Downtown Eugene",
        "bio": (
            "Blue Cliff Zen Center is a Western Zen community (Soto/Rinzai hybrid) "
            "meeting inside Everyday People Yoga studio in Eugene, led by teacher "
            "Matt Shinkai Kane. In-person + online hybrid programs: Tuesday and "
            "Thursday 7:00–8:00am (zazen + optional instruction), Sunday 4:30–6:00pm "
            "(zazen + dharma discussion). Drop-in welcome; dana-based."
        ),
    },
    "zen_west_eugene": {
        "id": "zen_west_eugene",
        "name": "Zen West Eugene",
        "tradition": "zen",
        "url": "https://www.zenwesteugene.org",
        "address": "1685 W 13th Ave",
        "city": "Eugene",
        "state": "OR",
        "zip": "97402",
        "lat": 44.0456,
        "lng": -123.1172,
        "neighborhood": "Jefferson Westside / West Eugene",
        "bio": (
            "Zen West Eugene is a Soto Zen community affiliated with Dharma Rain Zen "
            "Center (Portland), led by Debra Seido Martin (transmitted Soto Zen lay "
            "teacher). Thursday evening program (7:00–8:45pm) at UUCE (1685 W 13th "
            "Ave): zazen, kinhin, chanting, dharma talk/discussion. Monthly zazenkai "
            "and sesshin 4x/year. Drop-in welcome."
        ),
    },
    "river_wisdom_insight": {
        "id": "river_wisdom_insight",
        "name": "River Wisdom Insight Meditation Community",
        "tradition": "theravada",
        "url": "https://riverwisdominsight.com",
        "address": "1685 W 13th Ave",
        "city": "Eugene",
        "state": "OR",
        "zip": "97402",
        "lat": 44.0456,
        "lng": -123.1172,
        "neighborhood": "Jefferson Westside / West Eugene",
        "bio": (
            "River Wisdom Insight Meditation Community offers Insight Meditation in "
            "the Theravada tradition, led by Linda Rose (student of Howie Cohn / "
            "Spirit Rock lineage). 1st Saturday of month: 10:30am–12pm at UUCE "
            "(1685 W 13th Ave) — sitting, dharma talk, discussion. 3rd Saturday: "
            "10:30–11:30am at Buddha Eye Temple (2190 Garfield St). Drop-in welcome; "
            "dana-based."
        ),
    },
    # --- Santa Cruz, CA ---
    "ocean_gate_zen": {
        "id": "ocean_gate_zen",
        "name": "Ocean Gate Zen Center",
        "tradition": "zen",
        "url": "https://oceangatezen.org",
        "address": "920 41st Ave Suite F",
        "city": "Santa Cruz",
        "state": "CA",
        "zip": "95062",
        "lat": 36.9719,
        "lng": -121.9920,
        "neighborhood": "Opal Cliffs / 41st Ave District",
        "bio": (
            "Ocean Gate Zen Center is a Soto Zen community founded ~2021, led by "
            "Eikei Susan O'Brien (transmitted Soto teacher, dharma successor of "
            "Shohaku Okumura). Located at 920 41st Ave Suite F (enter from back "
            "parking lot). Public programs: Tue/Thu morning zazen 6:45–8:00am "
            "(in-person + Zoom); Fri morning zazen 9:00–9:40am; Thu evening 6:00pm "
            "zazen + dharma Q&A (in-person + Zoom); Sat 9:00am 'Come As You Are' "
            "sit + dharma talk (in-person). Drop-in welcome."
        ),
    },
    "sczc": {
        "id": "sczc",
        "name": "Santa Cruz Zen Center",
        "tradition": "zen",
        "url": "https://sczc.org",
        "address": "113 School St",
        "city": "Santa Cruz",
        "state": "CA",
        "zip": "95060",
        "lat": 36.9783,
        "lng": -122.0278,
        "neighborhood": "Downtown Santa Cruz",
        "bio": (
            "Santa Cruz Zen Center (SCZC, formally Jorinzan Gyokuon-ji) is the oldest "
            "and largest Zen center in Santa Cruz, founded 1970 in the Soto Zen "
            "lineage (SZBA member). Daily zazen schedule: Mon–Fri 6:00am and 6:00pm "
            "(in-person + Zoom); Wednesday evening 6:30pm kinhin + dharma talk; "
            "Saturday 8:30am zazen; Sunday 6:00pm zazen. Introduction to Zen "
            "typically 3rd Saturday 1–2pm. Sesshin and retreats throughout the year. "
            "Drop-in welcome."
        ),
    },
    "insight_santa_cruz": {
        "id": "insight_santa_cruz",
        "name": "Insight Santa Cruz",
        "tradition": "theravada",
        "url": "https://www.insightsantacruz.org",
        "address": "740 Front Street, Suite 240",
        "city": "Santa Cruz",
        "state": "CA",
        "zip": "95060",
        "lat": 36.9742,
        "lng": -122.0308,
        "neighborhood": "Downtown Santa Cruz",
        "bio": (
            "Insight Santa Cruz is a Vipassana/Insight Meditation community in "
            "downtown Santa Cruz (740 Front St, Suite 240). Regular in-person/hybrid "
            "public sits: Sunday 9:00am volunteer-led sit; Tuesday 12:00pm "
            "All-Community Sit with teacher; Wednesday 6:00pm All-Community Sit; "
            "4th Tuesday 7pm Rainbow Sangha (LGBTQ+ inclusive). Dana-based; all welcome."
        ),
    },
    "land_of_medicine_buddha": {
        "id": "land_of_medicine_buddha",
        "name": "Land of Medicine Buddha",
        "tradition": "tibetan",
        "url": "https://www.landofmedicinebuddha.org",
        "address": "5800 Prescott Rd",
        "city": "Soquel",
        "state": "CA",
        "zip": "95073",
        "lat": 37.0061,
        "lng": -121.9497,
        "neighborhood": "Santa Cruz Mountains / Soquel Hills",
        "bio": (
            "Land of Medicine Buddha (LMB) is an FPMT/Gelug Tibetan Buddhist retreat "
            "and study center in the hills above Soquel, near Santa Cruz. The main "
            "public sit is the weekly Sunday Drop-In Meditation (9:00–10:00am) at the "
            "Gompa, led by Ven. Yangchen — suitable for all levels, no registration "
            "required. Online daily Zoom meditation sessions also available. Retreats "
            "and teachings offered throughout the year."
        ),
    },
    # -------------------------------------------------------------------------
    # Wichita, KS — Phase 3 (heartbeat 62)
    # -------------------------------------------------------------------------
    "southwind_sangha": {
        "id": "southwind_sangha",
        "name": "Southwind Sangha",
        "tradition": "zen",
        "url": "https://southwindsangha.org",
        "address": "5620 E 21st St N",
        "city": "Wichita",
        "state": "KS",
        "zip": "67208",
        "lat": 37.7220,
        "lng": -97.2520,
        "neighborhood": "Northeast Wichita",
        "bio": (
            "Southwind Sangha is a Soto Zen Buddhist community (Soto Zen Buddhist "
            "Association / SZBA member) meeting at Pine Valley Christian Church in "
            "northeast Wichita. Regular schedule: Sunday 9:00–10:30am (zazen, kinhin, "
            "Heart Sutra chanting) and Wednesday 7:00–8:00pm sits. Third Saturday of "
            "each month: 8:00am–12:00pm silent half-day retreat. Drop-in welcome. "
            "Contact via Facebook or harold.sanki@gmail.com for Zoom link."
        ),
    },
    "wichita_ktc": {
        "id": "wichita_ktc",
        "name": "Wichita KTC",
        "tradition": "tibetan",
        "url": "https://wichitaktc.org",
        "address": "425 S Yale Ave",
        "city": "Wichita",
        "state": "KS",
        "zip": "67218",
        "lat": 37.6810,
        "lng": -97.2680,
        "neighborhood": "East Wichita",
        "bio": (
            "Wichita KTC (Karma Thegsum Chöling) is a Tibetan Buddhist meditation "
            "center in the Karma Kagyu lineage. Sunday program 10:00am–11:45am: "
            "1st and 3rd Sundays feature the Chenrezik Sadhana (compassion practice, "
            "sitting meditation, dharma talk); 2nd and 4th Sundays offer explicit "
            "sitting meditation followed by discussion and book study. All are welcome. "
            "Contact: ktcwichita@yahoo.com."
        ),
    },
    "dmck": {
        "id": "dmck",
        "name": "Dhammakaya Meditation Center Kansas",
        "tradition": "theravada",
        "url": "https://www.meditationkansas.org",
        "address": "1650 S Water St",
        "city": "Wichita",
        "state": "KS",
        "zip": "67213",
        "lat": 37.6635,
        "lng": -97.3305,
        "neighborhood": "South Wichita",
        "bio": (
            "Dhammakaya Meditation Center Kansas (DMCK) is a Thai Theravada Buddhist "
            "center offering public meditation classes in Wichita. Saturday public "
            "meditation class 3:30–5:00pm at 1650 S Water St (most Saturdays; first "
            "Saturday of month and special holidays off). No experience necessary; "
            "open to all. The Dhammakaya tradition emphasizes samadhi (concentration) "
            "meditation and the Middle Way of inner stillness."
        ),
    },
    # -------------------------------------------------------------------------
    # Missoula, MT
    # -------------------------------------------------------------------------
    "open_way_sangha": {
        "id": "open_way_sangha",
        "name": "Open Way Sangha",
        "tradition": "zen",
        "url": "https://www.openway.org",
        "address": "702 Brooks St",
        "city": "Missoula",
        "state": "MT",
        "zip": "59801",
        "lat": 46.8533,
        "lng": -114.0078,
        "neighborhood": "South Missoula",
        "bio": (
            "Open Way Sangha is a Plum Village (Thich Nhat Hanh / Vietnamese Zen) "
            "community that has been practicing in Missoula since the 1990s. Meets at "
            "702 Brooks St: Tuesdays 7:00–9:00pm and Saturdays 10:00am–12:00pm. "
            "Monthly format rotates between dharma talk + sharing, sutra service + "
            "meditation, Mindfulness Trainings recitation, tea ceremony, and special "
            "programs. All are welcome — new people encouraged. Dana-based. "
            "Contact openwaysangha@gmail.com."
        ),
    },
    "osel_shen_phen_ling": {
        "id": "osel_shen_phen_ling",
        "name": "Osel Shen Phen Ling",
        "tradition": "tibetan",
        "url": "https://fpmtosel.wordpress.com",
        "address": "500 N Higgins Ave, Suite 208A",
        "city": "Missoula",
        "state": "MT",
        "zip": "59802",
        "lat": 46.8723,
        "lng": -113.9940,
        "neighborhood": "Downtown Missoula",
        "bio": (
            "Osel Shen Phen Ling is an FPMT (Foundation for the Preservation of the "
            "Mahayana Tradition) Gelug Tibetan Buddhist center established in 1986 — "
            "one of Montana's oldest Buddhist organizations. Located at 500 N Higgins "
            "Ave in downtown Missoula. Monday 7:00pm: weekly guided meditation (~30 "
            "minutes of shamatha with brief prayers). No experience necessary; free. "
            "Also offers seasonal intro courses (Meditation 101, Buddhism in a Nutshell). "
            "Contact oselshenphenling@gmail.com."
        ),
    },
    "rocky_mountain_bc": {
        "id": "rocky_mountain_bc",
        "name": "Rocky Mountain Buddhist Center",
        "tradition": "other",
        "url": "http://rockymountainbuddhistcenter.org",
        "address": "540 South 2nd West",
        "city": "Missoula",
        "state": "MT",
        "zip": "59801",
        "lat": 46.8645,
        "lng": -114.0120,
        "neighborhood": "University District",
        "bio": (
            "Rocky Mountain Buddhist Center is part of the Triratna Buddhist Community "
            "(formerly Friends of the Western Buddhist Order / FWBO), located near the "
            "University of Montana campus. Founded by UM Asian Studies professor Alan "
            "Sponburg. Wednesday Sangha Night 7:00–9:00pm teaches Mindfulness of "
            "Breathing and Metta Bhavana. Open to those who have completed their "
            "5-week intro course. Intro sessions run periodically — contact "
            "fwbomissoula@gmail.com."
        ),
    },
    # -------------------------------------------------------------------------
    # Bozeman, MT
    # -------------------------------------------------------------------------
    "bozeman_dharma_center": {
        "id": "bozeman_dharma_center",
        "name": "Bozeman Dharma Center",
        "tradition": "other",
        "url": "https://bozemandharmacenter.org",
        "address": "206 E Griffin Dr",
        "city": "Bozeman",
        "state": "MT",
        "zip": "59715",
        "lat": 45.6784,
        "lng": -111.0346,
        "neighborhood": "Downtown Bozeman",
        "bio": (
            "Bozeman Dharma Center is a multi-tradition Buddhist hub in Bozeman, MT, "
            "meeting at Fork & Spoon (206 E Griffin Dr). It hosts seven resident "
            "groups: Bozeman Zen Group (Soto Zen / Branching Streams / Berkeley Zen "
            "Center lineage), Bozeman Insight Community (Vipassana, est. 1996), "
            "Joining Rivers Sangha (Plum Village/Thich Nhat Hanh), Tergar Bozeman "
            "(Yongey Mingyur Rinpoche), Palyul Tibetan Buddhist Sangha "
            "(Nyingma/Namdroling), MindSpace (young adults 18–40), and Recovery "
            "Dharma. Also hosts a daily Noon Sit (M–F 12–1pm, open and silent). "
            "Northwest Dharma Association member. All traditions welcome. "
            "(406) 219-2140 · info@bozemandharmacenter.org."
        ),
    },
    # -------------------------------------------------------------------------
    # Knoxville, TN — Phase 3 (heartbeat 66)
    # -------------------------------------------------------------------------
    "mountain_solid_water_reflecting": {
        "id": "mountain_solid_water_reflecting",
        "name": "Mountain Solid, Water Reflecting Sangha",
        "tradition": "zen",
        "url": "https://www.knoxmindful.org",
        "address": "1517 Meeting House Rd",
        "city": "Knoxville",
        "state": "TN",
        "zip": "37909",
        "lat": 35.9388,
        "lng": -84.0801,
        "neighborhood": "West Knoxville",
        "bio": (
            "Mountain Solid, Water Reflecting Sangha has practiced together in "
            "Knoxville since 1998, following the teachings of Thich Nhat Hanh "
            "and the Plum Village tradition. They meet every Sunday 4:00–5:30pm "
            "at the West Knoxville Friends Meeting House (1517 Meeting House Rd). "
            "1st Sundays include a book discussion; 2nd Sundays feature the "
            "recitation of the Mindfulness Trainings followed by mindful eating "
            "and a vegetarian potluck. All are welcome — no experience or "
            "reservation required. Hybrid in-person and Zoom."
        ),
    },
    "knoxville_community_mindfulness": {
        "id": "knoxville_community_mindfulness",
        "name": "Knoxville Community of Mindfulness",
        "tradition": "other",
        "url": "https://www.knoxcomind.org",
        "address": "116 Carr St",
        "city": "Knoxville",
        "state": "TN",
        "zip": "37919",
        "lat": 35.9837,
        "lng": -83.9424,
        "neighborhood": "Old North Knoxville",
        "bio": (
            "Knoxville Community of Mindfulness is a multi-tradition sangha "
            "led by John Blackburn, who has practiced for over 50 years in the "
            "Vipassana, Zen, and Dzogchen traditions. The community meets at "
            "the Meaningful Life Center (116 Carr St, Knoxville) on the 1st "
            "and 3rd Thursdays of each month, 6:30–8:00pm, with simultaneous "
            "Zoom for remote participants. Courses on the Four Noble Truths, "
            "Metta, Lojong, and other topics are offered throughout the year. "
            "All traditions and experience levels welcome; no charge to attend."
        ),
    },
    "je_tsongkhapa_knoxville": {
        "id": "je_tsongkhapa_knoxville",
        "name": "Je Tsongkhapa Kadampa Buddhist Center – Knoxville",
        "tradition": "tibetan",
        "url": "https://www.meditationinasheville.org/tuesday-evening-drop-in-meditation-class-knoxville-tn/",
        "address": "4918 Homberg Dr",
        "city": "Knoxville",
        "state": "TN",
        "zip": "37919",
        "lat": 35.9488,
        "lng": -84.0165,
        "neighborhood": "Bearden",
        "bio": (
            "Je Tsongkhapa Kadampa Buddhist Center offers a weekly Tuesday "
            "evening drop-in meditation class in Knoxville, run as an outreach "
            "program of KMC Asheville (North Carolina). Classes meet 7:15–8:30pm "
            "at the OASIS Institute (4918 Homberg Dr, Bearden). Teachings are "
            "rooted in the New Kadampa Tradition and explore practical "
            "meditation techniques for modern life. No Buddhist background or "
            "reservation is required. Part of the worldwide NKT-IKBU network "
            "of over 1,300 centers."
        ),
    },
    "lotus_light_knoxville": {
        "id": "lotus_light_knoxville",
        "name": "Lotus Light Contemplative Community Center",
        "tradition": "other",
        "url": "https://lotuslightcenter.org",
        "address": "501 Arthur St",
        "city": "Knoxville",
        "state": "TN",
        "zip": "37921",
        "lat": 35.9764,
        "lng": -83.9567,
        "neighborhood": "Mechanicsville",
        "bio": (
            "Lotus Light Contemplative Community Center is a multi-tradition "
            "hub in Knoxville's Mechanicsville neighborhood, about a mile west "
            "of UT campus. The center is home to Losel Shedrup Ling, a Gelug "
            "Tibetan Buddhist community following the Knoxville's Buddhist "
            "practice since the 1990s, as well as several independent groups "
            "offering Insight Meditation (Mondays 7pm), Zazen (Sundays 4pm), "
            "Chenrezig Compassion Practice (Wednesdays 6pm), and Recovery "
            "Dharma (multiple times weekly). Visiting teachers and dharma "
            "talks offered throughout the year. All are welcome."
        ),
    },
    # -------------------------------------------------------------------------
    # Lehigh Valley, PA — Phase 3 (heartbeat 65)
    # -------------------------------------------------------------------------
    "dharma_moon_sangha": {
        "id": "dharma_moon_sangha",
        "name": "Dharma Moon Sangha",
        "tradition": "zen",
        "url": "https://dharmamoonsangha.com",
        "address": "1328 Chestnut St",
        "city": "Emmaus",
        "state": "PA",
        "zip": "18049",
        "lat": 40.5380,
        "lng": -75.4998,
        "neighborhood": "Emmaus",
        "bio": (
            "Dharma Moon Sangha is a Plum Village / Order of Interbeing community "
            "that has been sitting together in the Lehigh Valley since 2009. They "
            "meet every Tuesday at 7:00pm at Living Room Yoga (1328 Chestnut St, "
            "Emmaus). Practice includes 20 minutes of zazen, kinhin (walking "
            "meditation), more seated meditation, and dharma sharing. In-person "
            "and simultaneous Zoom. Free, drop-in welcome. "
            "Contact emmaussangha@gmail.com for the Zoom link."
        ),
    },
    "blue_mountain_zendo": {
        "id": "blue_mountain_zendo",
        "name": "Blue Mountain Zendo",
        "tradition": "zen",
        "url": "https://www.bluemountainzendo.org",
        "address": "Bethlehem, PA",
        "city": "Bethlehem",
        "state": "PA",
        "zip": "18017",
        "lat": 40.6259,
        "lng": -75.3705,
        "neighborhood": "Bethlehem",
        "bio": (
            "Blue Mountain Zendo (Koryu-ji) is a Rinzai Zen center led by "
            "Rev. Ryuun Joriki Baker. The Bethlehem Zendo meets every Sunday "
            "5:00–7:00pm for a full Zen service: chanting, zazen, kinhin (walking "
            "meditation), formal eating (oryoki), a dharma talk, and tea "
            "fellowship. Newcomers are welcome — arrive 15 minutes early for "
            "orientation. The Bethlehem location is a private home; call "
            "484-735-0636 or visit the website for directions. A second location "
            "operates in Bushkill, PA (Pocono Mountains)."
        ),
    },
    "lv_buddhist_group": {
        "id": "lv_buddhist_group",
        "name": "Lehigh Valley Buddhist Group",
        "tradition": "other",
        "url": "https://www.lvbuddhistgroup.org",
        "address": "26 N 3rd St",
        "city": "Emmaus",
        "state": "PA",
        "zip": "18049",
        "lat": 40.5378,
        "lng": -75.4965,
        "neighborhood": "Emmaus",
        "bio": (
            "Lehigh Valley Buddhist Group is a non-sectarian, ecumenical sangha "
            "that has served the Lehigh Valley since the 1980s. Monthly Sunday "
            "gatherings (4:00–5:30pm) at Unity of Lehigh Valley church bring in "
            "guest teachers from Theravada, Tibetan, Zen, and other traditions "
            "for guided meditation and dharma talks. Open to Buddhist and "
            "non-Buddhist alike. Free. Info@lvbuddhistgroup.org."
        ),
    },
    # Lehigh Valley additions — heartbeat 113
    "christmas_city_sangha": {
        "id": "christmas_city_sangha",
        "name": "Christmas City Sangha",
        "tradition": "zen",
        "url": "https://www.pa-community-of-mindful-living.org/christmas-city-sangha.html",
        "address": "321 Wyandotte St",
        "city": "Bethlehem",
        "state": "PA",
        "zip": "18015",
        "lat": 40.6192,
        "lng": -75.3736,
        "neighborhood": "Bethlehem",
        "bio": (
            "Christmas City Sangha is a Plum Village / Thich Nhat Hanh community "
            "affiliated with the PA Community of Mindful Living. They meet every "
            "Wednesday 7:00–8:30pm (doors open 6:30pm) at the Cathedral Church of "
            "the Nativity, a historic Episcopal church at 321 Wyandotte St in "
            "Bethlehem, PA. Practice includes 20 minutes of guided meditation, "
            "walking meditation, and silent sitting. Free, all welcome. "
            "Contact Kevin Siddons at kevinsiddons@yahoo.com."
        ),
    },
    "mountain_lotus_sangha": {
        "id": "mountain_lotus_sangha",
        "name": "Mountain Lotus Sangha",
        "tradition": "zen",
        "url": "http://mountainlotussangha.weebly.com",
        "address": "434 Center St",
        "city": "Jim Thorpe",
        "state": "PA",
        "zip": "18229",
        "lat": 40.8768,
        "lng": -75.7355,
        "neighborhood": "Jim Thorpe",
        "bio": (
            "Mountain Lotus Sangha is a Plum Village / Thich Nhat Hanh community "
            "affiliated with the PA Community of Mindful Living. They meet every "
            "Sunday 10:00am–noon at Jim Thorpe Yoga, 434 Center St, Jim Thorpe PA — "
            "a scenic former coal-mining town in the Pocono foothills, approximately "
            "35 miles northwest of Allentown. Free, all welcome."
        ),
    },
    # -------------------------------------------------------------------------
    # Chattanooga, TN — Phase 3 (heartbeat 67)
    # -------------------------------------------------------------------------
    "chattanooga_insight_group": {
        "id": "chattanooga_insight_group",
        "name": "Chattanooga Insight Group",
        "tradition": "theravada",
        "url": "https://chattanoogainsight.com",
        "address": "400 E Main St Ste 150",
        "city": "Chattanooga",
        "state": "TN",
        "zip": "37408",
        "lat": 35.0484,
        "lng": -85.3087,
        "neighborhood": "Downtown Chattanooga",
        "bio": (
            "Chattanooga Insight Group continues the practice community that grew "
            "from the Chattanooga Insight Meditation Community (CIMC, which closed "
            "in December 2025). The group is dedicated to meditation and mindfulness "
            "in the Insight/Vipassana tradition, exploring themes of mindfulness, "
            "insight, daily life practice, and the transformative power of presence. "
            "Weekly Thursday evenings, 6:30–7:45pm, at the Center for Mindful "
            "Living (400 E Main St Ste 150, downtown Chattanooga). Sessions begin "
            "with 30 minutes of silent meditation, followed by a dharma talk or "
            "sharing and Q&A. In-person. Free. chattanoogainsight.com."
        ),
    },
    "zen_group_chattanooga": {
        "id": "zen_group_chattanooga",
        "name": "Zen Group of Chattanooga",
        "tradition": "zen",
        "url": "https://storder.org/portfolio/chattanooga-zen-group/",
        "address": "335 Crestway Drive",
        "city": "Chattanooga",
        "state": "TN",
        "zip": "37411",
        "lat": 35.0203,
        "lng": -85.2395,
        "neighborhood": "Eastdale",
        "bio": (
            "Zen Group of Chattanooga is an affiliate of the Silent Thunder Order, "
            "continuing the Soto Zen lineage of Soyu Matsuoka Roshi — one of the "
            "first Japanese teachers to transmit Soto Zen in North America. "
            "Sunday morning sitting from 7:30–9:00am at 335 Crestway Drive. "
            "Format: three 20–25 minute zazen periods alternating with kinhin "
            "(walking meditation). Newcomers are welcome and instruction is "
            "available. No fee; donations appreciated. Contact: tlrieth@comcast.net."
        ),
    },
    "paramita_center_southeast": {
        "id": "paramita_center_southeast",
        "name": "Paramita Center Southeast",
        "tradition": "tibetan",
        "url": "https://buddhismsoutheast.org",
        "address": "1918 Union Ave",
        "city": "Chattanooga",
        "state": "TN",
        "zip": "37405",
        "lat": 35.0713,
        "lng": -85.3128,
        "neighborhood": "North Chattanooga",
        "bio": (
            "Paramita Center Southeast is a teaching center for meditation and "
            "Tibetan Buddhism in Chattanooga, affiliated with the Paramita Centres "
            "of Québec, Toronto, France, and India. The center is in the Gelug "
            "tradition; its spiritual director is Lama Samten, and its senior "
            "teacher is Tibetan monk Tenzin Gawa (Jason Simard). Regular 'Happy "
            "Hour' meditation every Tuesday, 5:30–6:30pm, at St Andrews Center "
            "(1918 Union Ave, North Chattanooga) — a brief intro teaching, group "
            "practice, and discussion. All traditions and levels welcome. The "
            "center also offers lamrim courses, multi-day urban retreats, and "
            "visiting teacher events throughout the year. buddhismsoutheast.org."
        ),
    },
    # ------------------------------------------------------------------
    # Colorado Springs, CO — Phase 3 (heartbeat 68)
    # ------------------------------------------------------------------
    "springs_mountain_sangha": {
        "id": "springs_mountain_sangha",
        "name": "Springs Mountain Sangha",
        "tradition": "zen",
        "url": "https://www.smszen.org",
        "address": "1010 N Nevada Ave",
        "city": "Colorado Springs",
        "state": "CO",
        "zip": "80903",
        "lat": 38.8433,
        "lng": -104.8225,
        "neighborhood": "Colorado College",
        "bio": (
            "Springs Mountain Sangha is a Zen community in the Pacific Zen School "
            "lineage (Open Source Zen), rooted in the Sanbo Kyodan tradition. The "
            "sangha meets three times weekly at Shove Chapel on the Colorado College "
            "campus in Colorado Springs. Monday evenings 6:00–8:00pm (sitting + "
            "dharma talk; Zoom also available). Wednesday mornings 6:30–7:30am and "
            "Saturday mornings 6:30–8:30am (sitting + walking meditation). All sits "
            "are drop-in — 'We consider a member anyone who wishes to be considered "
            "a member. There are no membership dues or sign-up requirements.' "
            "Instruction available for newcomers. Free. smszen.org."
        ),
    },
    "rocky_mountain_insight_cs": {
        "id": "rocky_mountain_insight_cs",
        "name": "Rocky Mountain Insight",
        "tradition": "theravada",
        "url": "https://rockymountaininsight.org",
        "address": "2525 W Pikes Peak Ave Suite A",
        "city": "Colorado Springs",
        "state": "CO",
        "zip": "80904",
        "lat": 38.8673,
        "lng": -104.8806,
        "neighborhood": "Old Colorado City",
        "bio": (
            "Rocky Mountain Insight is a Vipassana/Insight Meditation community "
            "in the Theravada tradition, located in Colorado Springs' Old Colorado "
            "City neighborhood. Sunday mornings 9:00–10:00am: sitting practice and "
            "dharma reading. Wednesday evenings 6:00–7:00pm: Sangha Night — walking "
            "meditation, sitting, dharma talk, and community (open to all). Both "
            "sessions are drop-in and available in-person and via Zoom. First and "
            "third Wednesdays include a 5:15pm new-student orientation. Free; "
            "donations welcome. rockymountaininsight.org."
        ),
    },
    "bodhimind_center_cs": {
        "id": "bodhimind_center_cs",
        "name": "BodhiMind Center",
        "tradition": "tibetan",
        "url": "https://bodhimindcenter.org",
        "address": "2955 Professional Place Suite 101",
        "city": "Colorado Springs",
        "state": "CO",
        "zip": "80904",
        "lat": 38.8670,
        "lng": -104.8731,
        "neighborhood": "Old Colorado City",
        "bio": (
            "BodhiMind Center is a nonsectarian Buddhist center in Colorado Springs, "
            "rooted in the Tibetan tradition and founded with the guidance of Khen "
            "Rinpoche Lobzang Tsetan. Tuesday and Thursday evenings, 6:00–8:00pm. "
            "Each session includes two 20-minute sitting meditation periods, a "
            "teaching, and group discussion. Drop-in welcome; both in-person and "
            "Zoom available. No membership fees. 2955 Professional Place Suite 101, "
            "Colorado Springs CO 80904. bodhimindcenter.org."
        ),
    },
    "kadampa_cs": {
        "id": "kadampa_cs",
        "name": "Kadampa Meditation Center — Colorado Springs",
        "tradition": "tibetan",
        "url": "https://meditationincolorado.org/colorado-springs/",
        "address": "2611 W Colorado Ave Studio B",
        "city": "Colorado Springs",
        "state": "CO",
        "zip": "80904",
        "lat": 38.8590,
        "lng": -104.8780,
        "neighborhood": "Old Colorado City",
        "bio": (
            "Kadampa Meditation Center Colorado Springs is a branch of KMC Colorado "
            "(Denver), part of the New Kadampa Tradition — the Gelug lineage as "
            "revived by Geshe Kelsang Gyatso. Drop-in meditation classes Monday "
            "evenings, 6:30–7:45pm, at Edenology Holistic Wellness (2611 W. Colorado "
            "Ave., Studio B). $15/class; low-income accommodations available. No "
            "registration required. meditationincolorado.org/colorado-springs/."
        ),
    },
    "tibetan_meditation_center_cs": {
        "id": "tibetan_meditation_center_cs",
        "name": "Tibetan Meditation Center Colorado",
        "tradition": "tibetan",
        "url": "https://www.tibetanmeditationcentercolorado.com",
        "address": "3560 Hartsock Lane",
        "city": "Colorado Springs",
        "state": "CO",
        "zip": "80917",
        "lat": 38.9017,
        "lng": -104.7558,
        "neighborhood": "Northeast Colorado Springs",
        "bio": (
            "Tibetan Meditation Center Colorado is led by Geshe Wangden Tashi, who "
            "trained for over 20 years at Sera Je Monastery in India (Gelug lineage). "
            "Sunday mornings 10:00–11:00am: compassion teaching, silent meditation, "
            "mantra recitation, and group discussion. Drop-in; all are welcome. "
            "Free. 3560 Hartsock Lane, Colorado Springs CO 80917. "
            "tibetanmeditationcentercolorado.com."
        ),
    },
    # ------------------------------------------------------------------
    # Fort Collins, CO — Phase 3 (heartbeat 69)
    # ------------------------------------------------------------------
    "heruka_kadampa_fc": {
        "id": "heruka_kadampa_fc",
        "name": "Heruka Kadampa Meditation Center",
        "tradition": "tibetan",
        "url": "https://www.meditateinfortcollins.org",
        "address": "149 W Harvard St Suite 102",
        "city": "Fort Collins",
        "state": "CO",
        "zip": "80525",
        "lat": 40.5542,
        "lng": -105.0787,
        "neighborhood": "Midtown Fort Collins",
        "bio": (
            "Heruka Kadampa Meditation Center is a New Kadampa Tradition (NKT) "
            "center in Fort Collins, founded in 1999 as part of the Gelug lineage "
            "revived by Geshe Kelsang Gyatso. One of the most active Buddhist "
            "centers in northern Colorado, offering multiple weekly drop-in "
            "meditation classes: Monday evenings at FoCo Cafe (6:30–7:30pm, $10), "
            "Thursday lunchtime Simply Meditate (12:15–12:45pm), Wednesday evening "
            "class (7:00–8:30pm, $15), Friday after-work meditation (5:30–6:15pm), "
            "Sunday morning class (11:30am–12:45pm, $15), and Sunday Prayers for "
            "World Peace (2:00–3:00pm, free). No one turned away for lack of funds; "
            "income-based pricing available. 149 W Harvard St, Suite 102, Fort "
            "Collins CO 80525. meditateinfortcollins.org."
        ),
    },
    "prairie_mountain_zen_fc": {
        "id": "prairie_mountain_zen_fc",
        "name": "Prairie Mountain Zen Center — Fort Collins",
        "tradition": "zen",
        "url": "https://www.prairiemountain.org/fort-collins.html",
        "address": "916 W Prospect Rd",
        "city": "Fort Collins",
        "state": "CO",
        "zip": "80526",
        "lat": 40.5684,
        "lng": -105.0969,
        "neighborhood": "CSU Area",
        "bio": (
            "Prairie Mountain Zen Center's Fort Collins sitting group meets weekly "
            "at Plymouth Congregational Church (916 W Prospect Rd — enter from the "
            "north parking lot, follow signs to the choir room). The teacher was "
            "trained under Dainin Katagiri Roshi at Minnesota Zen Center from "
            "1977 to 1989 and is listed with the Soto Zen Buddhist Association "
            "(SZBA). Thursday evenings 6:30–8:00pm: 30 minutes sitting, 10 minutes "
            "walking, tea and dharma discussion. Drop-in welcome; no fee. Occasional "
            "Saturday one-day sittings at the same location. "
            "prairiemountain.org/fort-collins.html."
        ),
    },
    "zen_fc_wright": {
        "id": "zen_fc_wright",
        "name": "Zen Meditation with Cathy Wright — Fort Collins",
        "tradition": "zen",
        "url": "https://www.cwrightyoga.com/zen-meditation/",
        "address": "Fort Collins",
        "city": "Fort Collins",
        "state": "CO",
        "zip": "80521",
        "lat": 40.5853,
        "lng": -105.0844,
        "neighborhood": "Fort Collins",
        "bio": (
            "Weekly Zen sitting meditation led by Cathy 'Seizan' Wright, an "
            "authorized teacher who received Dharma transmission in 2023 from "
            "Peggy Metta Roshi at the Zen Center of Denver. Harada-Yasutani "
            "lineage (training in both Soto and Rinzai styles). Monday evenings "
            "5:30–6:30pm at the Iyengar Yoga of Fort Collins (Sunrise Room). "
            "One hour of silent sitting. Drop-in welcome; free, donations accepted "
            "for space rental. cwrightyoga.com/zen-meditation/."
        ),
    },
    # -----------------------------------------------------------------------
    # Bend / Central Oregon — Phase 3 (heartbeat 71)
    # -----------------------------------------------------------------------
    "bend_zen": {
        "id": "bend_zen",
        "name": "Bend Zen",
        "tradition": "zen",
        "url": "https://www.bendzen.net",
        "address": "469 NW Wall St",
        "city": "Bend",
        "state": "OR",
        "zip": "97703",
        "lat": 44.0578,
        "lng": -121.3155,
        "neighborhood": "Downtown Bend",
        "bio": (
            "Bend Zen is a lay-led Zen sitting group that has practiced together "
            "since 2003. While welcoming all contemplative traditions, the group "
            "uses a distinctly Zen form: sitting meditation, kinhin (walking "
            "meditation), and dharma discussion. Meets every Monday evening at "
            "Brooks Hall in Trinity Episcopal Church (469 NW Wall St, east "
            "entrance): social tea 6:40pm, sit 7:00–8:00pm, dharma discussion "
            "8:00–8:30pm. Drop-in welcome; no fee. bendzen.net."
        ),
    },
    "natural_mind_bend": {
        "id": "natural_mind_bend",
        "name": "Natural Mind Dharma Center",
        "tradition": "tibetan",
        "url": "https://naturalminddharma.org",
        "address": "345 SW Century Dr, Suite 2",
        "city": "Bend",
        "state": "OR",
        "zip": "97702",
        "lat": 44.0422,
        "lng": -121.3358,
        "neighborhood": "Southwest Bend",
        "bio": (
            "Natural Mind Dharma Center is a Nyingma Tibetan Buddhist center in "
            "Bend, founded in 1996 by Michael Scott Stevens (Pema Kunsang) in the "
            "Dudjom Tersar lineage. Emphasizes Vajrayana meditation, visualization, "
            "mantra, and Dzogchen practice. Sunday 8–9am: Vajrayana Practices and "
            "Dharma Talk, open to all (in-person + online). Wednesday 7–8pm: "
            "Practice and Focused Teachings, best for those with some Vajrayana "
            "experience (in-person + online). 345 SW Century Dr #2, Bend OR 97702. "
            "naturalminddharma.org."
        ),
    },
    "iimc_redmond": {
        "id": "iimc_redmond",
        "name": "International Insight Meditation Center of Oregon",
        "tradition": "theravada",
        "url": "https://www.iimc-redmond.org",
        "address": "805 NW 95th St",
        "city": "Redmond",
        "state": "OR",
        "zip": "97756",
        "lat": 44.2780,
        "lng": -121.1519,
        "neighborhood": "Redmond",
        "bio": (
            "International Insight Meditation Center of Oregon (IIMC) is a "
            "non-sectarian Buddhist meditation center in Redmond (~15 miles north "
            "of Bend), founded in 2015. Dedicated to the study and practice of "
            "the Buddha's teachings as found in the Suttas, with a focus on "
            "Vipassana (insight meditation) and metta (loving-kindness). Sunday "
            "1:00–3:00pm: Community Practice (walking meditation, sitting, and "
            "metta), in-person. Monthly Peace Weekends on the third weekend. "
            "Saturday online Dhamma talks and Suttas study group. "
            "805 NW 95th St, Redmond OR 97756. iimc-redmond.org."
        ),
    },
    # -----------------------------------------------------------------------
    # Birmingham, Alabama — Phase 3 (heartbeat 73)
    # -----------------------------------------------------------------------
    "birmingham_shambhala": {
        "id": "birmingham_shambhala",
        "name": "Birmingham Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://birmingham.shambhala.org",
        "address": "714 37th Street South",
        "city": "Birmingham",
        "state": "AL",
        "zip": "35222",
        "lat": 33.5132,
        "lng": -86.7684,
        "neighborhood": "Avondale",
        "bio": (
            "Birmingham Shambhala Meditation Center has served the Birmingham area "
            "since 1997, offering welcoming entry into Shambhala Buddhist meditation "
            "practice. Located in the Avondale neighborhood. Regular public sits: "
            "Monday and Tuesday 7–8pm (hybrid; newcomers welcome), Wednesday 7–8am "
            "(in-person), Friday 7–8am (hybrid), and First Sunday 10am–noon (hybrid). "
            "The center also hosts Burning Rock Soto Zen (Sunday 1:15pm) and Recovery "
            "Dharma (Sunday 6:30pm). All sits free and open to all. "
            "birmingham.shambhala.org. (205) 515-1756."
        ),
    },
    "burning_rock_soto_zen": {
        "id": "burning_rock_soto_zen",
        "name": "Burning Rock Soto Zen",
        "tradition": "zen",
        "url": "https://alabamameditationnetwork.com/burning-rock-soto-zen/",
        "address": "714 37th Street South",
        "city": "Birmingham",
        "state": "AL",
        "zip": "35222",
        "lat": 33.5132,
        "lng": -86.7684,
        "neighborhood": "Avondale",
        "bio": (
            "Burning Rock Soto Zen is a Soto Zen sitting group led by Andrew Keitt, "
            "affiliated with the Silent Thunder Order and the Atlanta Soto Zen Center. "
            "Meets at Birmingham Shambhala Meditation Center, 714 37th Street South. "
            "Public zazen Sundays 1:15–2pm (beginner orientation 1:15–1:30pm, zazen "
            "1:30–2pm). Quarterly extended sittings noon–5pm. Free; drop-in welcome."
        ),
    },
    "cahaba_river_sangha": {
        "id": "cahaba_river_sangha",
        "name": "Cahaba River Sangha",
        "tradition": "zen",
        "url": "https://cahabariversangha.com",
        "address": "2803 Highland Ave",
        "city": "Birmingham",
        "state": "AL",
        "zip": "35205",
        "lat": 33.5011,
        "lng": -86.7975,
        "neighborhood": "Southside",
        "bio": (
            "Cahaba River Sangha is Birmingham's Plum Village / Thich Nhat Hanh "
            "community, meeting at Unity Church of Birmingham in the Southside "
            "neighborhood. The main weekly public sit is Thursday 7:00–8:30pm "
            "(meditation, dharma talk, and discussion; hybrid in-person + Zoom). "
            "Monthly Days of Mindfulness offered free with registration. "
            "cahabariversangha.com."
        ),
    },
    "losel_maitri": {
        "id": "losel_maitri",
        "name": "Losel Maitri Tibetan Buddhist Center",
        "tradition": "tibetan",
        "url": "https://www.facebook.com/LoselMaitriBuddhist/",
        "address": "3224 Green Valley Rd",
        "city": "Vestavia Hills",
        "state": "AL",
        "zip": "35243",
        "lat": 33.4728,
        "lng": -86.7332,
        "neighborhood": "Cahaba Heights",
        "bio": (
            "Losel Maitri Tibetan Buddhist Center is affiliated with Namgyal Monastery "
            "(Ithaca, NY), the personal North American monastery of His Holiness the "
            "Dalai Lama. Resident teacher: Ven. Tenzin Deshek. Located in Cahaba "
            "Heights (Vestavia Hills). Open Tuesday worship service 7–8pm; Tuesday "
            "5:50pm introduction to Buddhism class. Website currently offline — see "
            "Facebook for schedule. (205) 470-6940."
        ),
    },
    # -----------------------------------------------------------------------
    # Anchorage, Alaska — Phase 3 (heartbeat 72)
    # -----------------------------------------------------------------------
    "anchorage_zen": {
        "id": "anchorage_zen",
        "name": "Anchorage Zen Community",
        "tradition": "zen",
        "url": "http://www.anchoragezen.com",
        "address": "711 Barrow St",
        "city": "Anchorage",
        "state": "AK",
        "zip": "99501",
        "lat": 61.2143,
        "lng": -149.9003,
        "neighborhood": "Downtown Anchorage",
        "bio": (
            "Anchorage Zen Community (AZC) is Anchorage's primary Zen sitting group, "
            "led by ordained priest Genmyo Zeedyk (Dharma transmission 2013). Soto "
            "Zen tradition. Located at 711 Barrow St, downtown Anchorage. Sunday "
            "program: 8:30–9:55am zazen with kinhin (in-person + Zoom), followed by "
            "10:00am Dharma talk and discussion. Beginner instruction available before "
            "the 9am session. Drop-in welcome; no cost. Weekday morning Zoom sittings "
            "also offered. anchoragezen.com."
        ),
    },
    "upright_noble_zen": {
        "id": "upright_noble_zen",
        "name": "Upright Noble Zen",
        "tradition": "zen",
        "url": "https://uprightnoble.wordpress.com",
        "address": "437 E 3rd Ave",
        "city": "Anchorage",
        "state": "AK",
        "zip": "99501",
        "lat": 61.2163,
        "lng": -149.8775,
        "neighborhood": "Downtown Anchorage",
        "bio": (
            "Upright Noble Zen is a Soto Zen group in Anchorage led by Dana Kojun "
            "Lederhos-Hull, the first Dharma Successor of Chozen (Jan) and Hogen Bays "
            "of Great Vow Zen Monastery. Member of the White Plum Asanga and Soto Zen "
            "Buddhist Association. Sunday 5:00–6:30pm in-person at the Pioneer "
            "Schoolhouse (437 E 3rd Ave) plus Zoom; includes two zazen periods, Dharma "
            "Talk, and chanting. Monday–Thursday 6:30am Zoom-only 25-min sitting. "
            "Everyone welcome; drop-in. Monthly retreats October through April. "
            "uprightnoble.wordpress.com."
        ),
    },
    "katog_sangyey_ling": {
        "id": "katog_sangyey_ling",
        "name": "Katog Sangyey Ling",
        "tradition": "tibetan",
        "url": "https://www.katogsangyeyling.org",
        "address": "4105 E Turnagain Blvd, Suite C3",
        "city": "Anchorage",
        "state": "AK",
        "zip": "99517",
        "lat": 61.2061,
        "lng": -149.9448,
        "neighborhood": "Turnagain",
        "bio": (
            "Katog Sangyey Ling is a Tibetan Buddhist center in the Nyingma Katog "
            "Choling lineage, under the guidance of Khentrul Lodrö Thayé Rinpoche. "
            "Located at 4105 E Turnagain Blvd, Suite C3, Anchorage AK 99517. Tuesday "
            "6:30–7:30pm hybrid (in-person + Zoom). Sessions rotate monthly between "
            "Tonglen (loving-kindness), Shamatha (calm-abiding meditation), and Heart "
            "Sutra practice. No prior experience necessary; everyone welcome. "
            "katogsangyeyling.org."
        ),
    },

    # -----------------------------------------------------------------------
    # Huntsville, Alabama — Phase 3 (heartbeat 74)
    # -----------------------------------------------------------------------
    "green_mountain_zen": {
        "id": "green_mountain_zen",
        "name": "Green Mountain Zen Center",
        "tradition": "zen",
        "url": "https://www.gmzc.us",
        "address": "12035 Mountcrest Rd SE",
        "city": "Huntsville",
        "state": "AL",
        "zip": "35803",
        "lat": 34.6279,
        "lng": -86.5183,
        "neighborhood": "Green Mountain",
        "bio": (
            "Green Mountain Zen Center (GMZC) has served Huntsville since 1993, "
            "making it one of the oldest Zen communities in Alabama. Rooted in the "
            "Kwan Um School of Zen (Korean Zen, Seung Sahn lineage) through the "
            "Single Flower Sangha of Zen Master George Bowman (BoMun). Local "
            "teachers are Gary Beard (Bodhin) and Jim Gordon (Shogen). Located in "
            "the Green Mountain neighborhood of south Huntsville. Sunday Meditation "
            "6:00–7:30pm — chanting, zazen, and kinhin (in-person + Zoom). "
            "Wednesday Night Dharma Discussion 7:00–8:30pm. Drop-in welcome; "
            "email before first visit. greenmountainzenhsv@gmail.com · "
            "(256) 426-3344 · gmzc.us."
        ),
    },
    # Flagstaff, Arizona — Phase 3 (heartbeat 75)
    "fimc_flagstaff": {
        "id": "fimc_flagstaff",
        "name": "Flagstaff Insight Meditation Community",
        "tradition": "theravada",
        "url": "https://flagstaffinsight.org",
        "address": "510 N Leroux St",
        "city": "Flagstaff",
        "state": "AZ",
        "zip": "86001",
        "neighborhood": "Downtown Flagstaff",
        "lat": 35.2004,
        "lng": -111.6519,
        "description": (
            "Flagstaff Insight Meditation Community (FIMC) brings Theravada/Vipassana "
            "practice to the Colorado Plateau. Monday Evening: 6:30pm at Beacon "
            "Unitarian Universalist Congregation (510 N Leroux St) — sitting "
            "meditation + dharma talk, hybrid in-person and Zoom. Daily online sits "
            "at 5:00–5:30am and 7:30–8:00am. Free, dana-based; drop-in welcome. "
            "flagstaffinsight.org."
        ),
    },
    "flagstaff_zen_sangha": {
        "id": "flagstaff_zen_sangha",
        "name": "Flagstaff Zen Sangha",
        "tradition": "zen",
        "url": "https://flagstaff365.com/organization/flagstaff-zen-sangha/",
        "address": "2 S Beaver St, Suite 150",
        "city": "Flagstaff",
        "state": "AZ",
        "zip": "86001",
        "neighborhood": "Downtown Flagstaff",
        "lat": 35.1988,
        "lng": -111.6510,
        "description": (
            "Flagstaff Zen Sangha practices in the Diamond Sangha lineage of Robert "
            "Aitken Roshi. Sunday Morning: 8:30am at Human Nature Studio (2 South "
            "Beaver St, Suite 150, downtown). Sutra service, kinhin, and two "
            "25-minute zazen periods. First-timers arrive at 8:00am for orientation. "
            "In-person only; drop-in welcome. Free. (928) 699-6651."
        ),
    },
    "ikrc_flagstaff": {
        "id": "ikrc_flagstaff",
        "name": "Kadampa Meditation — Flagstaff Class",
        "tradition": "tibetan",
        "url": "https://meditationinnorthernarizona.org/flagstaff/",
        "address": "510 N Leroux St",
        "city": "Flagstaff",
        "state": "AZ",
        "zip": "86001",
        "neighborhood": "Downtown Flagstaff",
        "lat": 35.2004,
        "lng": -111.6519,
        "description": (
            "Weekly outreach class from the International Kadampa Retreat Center "
            "Grand Canyon (IKRC GC) in Williams, AZ — home to the fifth Kadampa "
            "World Peace Temple. Tuesday Evening: 6:30–7:45pm at Beacon Unitarian "
            "Universalist Congregation (510 N Leroux St). Beginner-friendly guided "
            "meditation and Buddhist teaching. $10 / $5 students & seniors / free "
            "for members. New Kadampa Tradition. "
            "meditationinnorthernarizona.org/flagstaff/."
        ),
    },
    # -----------------------------------------------------------------------
    # Gainesville, FL — Phase 3 (heartbeat 76)
    # -----------------------------------------------------------------------
    "ktc_gainesville": {
        "id": "ktc_gainesville",
        "name": "Gainesville Karma Thegsum Choling",
        "tradition": "tibetan",
        "url": "https://www.ktcgainesville.org",
        "address": "1216 NW 9th Ave",
        "city": "Gainesville",
        "state": "FL",
        "zip": "32601",
        "neighborhood": "Duckpond",
        "lat": 29.6592,
        "lng": -82.3378,
        "description": (
            "Gainesville Karma Thegsum Choling (KTC) is a Tibetan Buddhist center "
            "in the Karma Kagyu lineage, led by Lama Losang (Dr. David Bole). "
            "Sunday Program: Nejang & Qi Gong at 9:00am, sitting meditation at "
            "9:30am, Buddhist teachings at 10:00am — open to the public, drop-in "
            "welcome. Member of the Gainesville Buddhist Alliance. "
            "(352) 335-1975 · ktcgainesville.org."
        ),
    },
    "shambhala_gainesville": {
        "id": "shambhala_gainesville",
        "name": "Shambhala Gainesville",
        "tradition": "tibetan",
        "url": "https://gainesville.shambhala.org",
        "address": "1899 NE 23rd Ave",
        "city": "Gainesville",
        "state": "FL",
        "zip": "32609",
        "neighborhood": "Northeast Gainesville",
        "lat": 29.6768,
        "lng": -82.3028,
        "description": (
            "Shambhala Gainesville offers weekly in-person sitting at 1899 NE 23rd "
            "Ave. Tuesday Evening (6:00–7:00pm): rotating formats — instruction, "
            "compassion practice, or chants; drop-in. Sunday Morning (10:00am–noon): "
            "sitting + walking meditation + book discussion; beginner instruction at "
            "9:30am; drop-in. Also hosts Rainbow Dharma (LGBTQIA+-led sits, 2nd & "
            "4th Thursdays 6:30pm). (352) 448-5870 · gainesville.shambhala.org."
        ),
    },
    "vipassana_karuna_gainesville": {
        "id": "vipassana_karuna_gainesville",
        "name": "Vipassana Karuna Sangha",
        "tradition": "theravada",
        "url": "https://nancylasseter.com/vipassana-karuna-sangha/",
        "address": "Karuna Cottage",
        "city": "Gainesville",
        "state": "FL",
        "zip": "32653",
        "neighborhood": "Northwest Gainesville",
        "lat": 29.6950,
        "lng": -82.3500,
        "description": (
            "Vipassana Karuna Sangha is a Theravada/Vipassana community led by Nancy "
            "Lasseter at Karuna Cottage, a private residence in northwest Gainesville. "
            "Thursday Evening (6:00–7:30pm): guided meditation, walking meditation, "
            "silent sit, teaching, and community sharing. All welcome; free "
            "(donations suggested). Location provided on request. Member of the "
            "Gainesville Buddhist Alliance. nancylasseter.com/vipassana-karuna-sangha/."
        ),
    },
    "florida_sanbo_zen": {
        "id": "florida_sanbo_zen",
        "name": "Florida Sanbo Zen",
        "tradition": "zen",
        "url": "https://nancylasseter.com/fl-sanbo-zen/",
        "address": "Karuna Cottage",
        "city": "Gainesville",
        "state": "FL",
        "zip": "32653",
        "neighborhood": "Northwest Gainesville",
        "lat": 29.6950,
        "lng": -82.3500,
        "description": (
            "Florida Sanbo Zen is a Zen sitting group in the Sanbo Zen lineage, "
            "meeting at Karuna Cottage in northwest Gainesville. Teachers: Shana "
            "Smith and senior practitioners Debi and Bob Kolb. Wednesday Evening "
            "(6:00–7:45pm): zazen, kinhin, and tea; in-person with online option. "
            "All levels welcome; drop-in. Suggested dana $5–$20. Member of the "
            "Gainesville Buddhist Alliance. nancylasseter.com/fl-sanbo-zen/."
        ),
    },
    # ── Des Moines, Iowa — Phase 3 (heartbeat 77) ─────────────────────────────
    "des_moines_zen": {
        "id": "des_moines_zen",
        "name": "Des Moines Zen Center",
        "tradition": "zen",
        "url": "https://www.dsmzencenter.org",
        "address": "6901 SW 14th St",
        "city": "Des Moines",
        "state": "IA",
        "zip": "50315",
        "neighborhood": "Southwest Des Moines",
        "lat": 41.5558,
        "lng": -93.6480,
        "description": (
            "Des Moines Zen Center (Deep River Temple / Shinsenji) is a Soto Zen "
            "practice community at 6901 SW 14th St. Committed to inclusivity and "
            "diversity, welcoming all backgrounds. Sunday Morning Program: zazen "
            "7:10–8:40am, kinhin, morning service, and dharma talk from 8:50am. "
            "Wednesday Evening: zazen instruction 5:40pm, zazen 6:00–6:40pm, Zen "
            "Study Group 2nd–4th Wednesdays 6:50–8:00pm. Drop-in welcome. "
            "dsmzencenter.org."
        ),
    },
    "pure_land_iowa": {
        "id": "pure_land_iowa",
        "name": "Pure Land of Iowa",
        "tradition": "other",
        "url": "https://www.purelandofiowa.org",
        "address": "8364 Hickman Rd",
        "city": "Clive",
        "state": "IA",
        "zip": "50325",
        "neighborhood": "Clive",
        "lat": 41.5985,
        "lng": -93.7729,
        "description": (
            "Pure Land of Iowa is a multi-tradition Buddhist temple at 8364 Hickman Rd "
            "in Clive (western Des Moines suburb). Teachers include Daishin Eric McCabe "
            "(Zen) and Bhante Dhammapala (Theravada). Weekly in-person sits: Wednesday "
            "Evening (6:30–8:15pm) — Theravada guided meditation + discussion with "
            "Bhante Dhammapala; Thursday Evening (7:00–8:00pm) — Zen sitting with "
            "Daishin Eric McCabe. All beginner-friendly; open to the public. "
            "(515) 331-4144 · purelandofiowa.org."
        ),
    },
    # ── Iowa City, IA — Phase 3 (heartbeat 117) ───────────────────────────────
    "iowa_city_zen": {
        "id": "iowa_city_zen",
        "name": "Iowa City Zen Center",
        "tradition": "zen",
        "url": "https://www.iowacityzencenter.org",
        "address": "1025 E Fairchild St",
        "city": "Iowa City",
        "state": "IA",
        "zip": "52245",
        "neighborhood": "Near East Side",
        "lat": 41.6674,
        "lng": -91.5240,
        "description": (
            "Iowa City Zen Center is a Soto Zen practice community at 1025 E "
            "Fairchild St, Iowa City IA, led by resident teacher Rev. Daiken Nelson "
            "Roshi. One of Iowa's oldest Zen sanghas, serving the University of Iowa "
            "community and greater Iowa City area. Weekly schedule: Mon–Fri 7–8am "
            "zazen (in-person + Zoom); Tuesday 7–8pm zazen with instruction at 6:30pm; "
            "Sunday 9am zazen with instruction at 8:30am, dharma talk at 10am on 2nd "
            "and 4th Sundays. Open to all; drop-in welcome. iowacityzencenter.org."
        ),
    },
    "garchen_mila_iowa_city": {
        "id": "garchen_mila_iowa_city",
        "name": "Garchen Mila Buddhist Center",
        "tradition": "tibetan",
        "url": "https://milarepaiowa.org",
        "address": "209 E Washington St Suite 200",
        "city": "Iowa City",
        "state": "IA",
        "zip": "52240",
        "neighborhood": "Downtown Iowa City",
        "lat": 41.6601,
        "lng": -91.5351,
        "description": (
            "Garchen Mila Buddhist Center is a Tibetan Vajrayana community in the "
            "Drikung Kagyu lineage of Garchen Rinpoche, located in downtown Iowa City "
            "at The Paul Helen Building. Sunday morning practice (10–11:15am) includes "
            "dharma reading, silent contemplation, and guided compassion meditation. "
            "Affiliated with Garchen Buddhist Institute (Chino Valley, AZ). Drop-in "
            "welcome; freely offered. milarepaiowa.org."
        ),
    },
    # ── Lexington, KY — Phase 3 (heartbeat 78) ────────────────────────────────
    "shambhala_lexington": {
        "id": "shambhala_lexington",
        "name": "Lexington Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://lexington.shambhala.org",
        "address": "305 W Maxwell Street",
        "city": "Lexington",
        "state": "KY",
        "zip": "40508",
        "lat": 38.0413,
        "lng": -84.5043,
        "neighborhood": "University / Downtown",
        "bio": (
            "Lexington Shambhala Meditation Center is a community in the Kagyu-Nyingma "
            "lineage founded by Chögyam Trungpa Rinpoche. Located near the University "
            "of Kentucky campus at 305 W Maxwell Street. Weekly programs: Café Shambhala "
            "(Saturdays 10am–noon) — group sitting + dharma reading + discussion, with "
            "free instruction for newcomers; Tuesday Tune In (Tuesdays 6–7pm) — three "
            "staggered 30-minute sitting blocks with free instruction. All open to the "
            "public. lexington.shambhala.org."
        ),
    },
    "lexington_zen": {
        "id": "lexington_zen",
        "name": "Lexington Zen Center",
        "tradition": "zen",
        "url": "https://lexingtonzencenter.org",
        "address": "649 Price Avenue",
        "city": "Lexington",
        "state": "KY",
        "zip": "40508",
        "lat": 38.0530,
        "lng": -84.5000,
        "neighborhood": "Downtown / Northside",
        "bio": (
            "Lexington Zen Center is a Korean/American Zen community in the Chogye "
            "lineage, a student group of Zen Master Dae Gak of Furnace Mountain Retreat "
            "Center (Clay City, KY). Meets at the Friends (Quaker) Meetinghouse, 649 "
            "Price Avenue. First Sunday of each month: 2pm in-person sit — two 25-minute "
            "periods of zazen with walking meditation between. All other Sundays via "
            "Zoom. Small welcoming community; email before visiting. "
            "lexingtonzencenter.org."
        ),
    },
    "bluegrass_zen_lexington": {
        "id": "bluegrass_zen_lexington",
        "name": "Bluegrass Zen",
        "tradition": "zen",
        "url": "https://bluegrasszen.org",
        "address": "3564 Clays Mill Road",
        "city": "Lexington",
        "state": "KY",
        "zip": "40503",
        "lat": 38.0132,
        "lng": -84.5472,
        "neighborhood": "Southwest Lexington",
        "bio": (
            "Bluegrass Zen is a Chan (Chinese Zen) community affiliated with the Pacific "
            "Zen Institute, led by Rev. David Parks, Roshi. Lexington sits meet Thursday "
            "evenings at 6:30pm at the Unitarian Universalist Church of Lexington (UUCL), "
            "3564 Clays Mill Road. Also has a Berea, KY location on Monday evenings. "
            "Open to all; no experience required. bluegrasszen.org."
        ),
    },
    "uucl_sunday_sangha": {
        "id": "uucl_sunday_sangha",
        "name": "UUCL Sunday Sangha",
        "tradition": "other",
        "url": "https://sites.google.com/uucl.org/sundaysangha",
        "address": "3564 Clays Mill Road",
        "city": "Lexington",
        "state": "KY",
        "zip": "40503",
        "lat": 38.0132,
        "lng": -84.5472,
        "neighborhood": "Southwest Lexington",
        "bio": (
            "UUCL Sunday Sangha is an interfaith mindfulness community meeting at the "
            "Unitarian Universalist Church of Lexington, drawing on the Plum Village "
            "tradition of Thich Nhat Hanh. Sundays 9–10:45am: silent sitting (9–9:30am, "
            "in-person), then hybrid dharma discussion (9:45–10:45am, in-person + Zoom). "
            "Open to all backgrounds. Contact: sangha@uucl.org. "
            "sites.google.com/uucl.org/sundaysangha."
        ),
    },
    # ── Memphis, TN + Batesville, MS ─────────────────────────────────────────
    "memphis_zen": {
        "id": "memphis_zen",
        "name": "Memphis Zen Community",
        "tradition": "zen",
        "url": "https://memphiszen.org",
        "address": "3387 Walnut Grove Rd",
        "city": "Memphis",
        "state": "TN",
        "zip": "38111",
        "lat": 35.1249,
        "lng": -90.0073,
        "neighborhood": "Midtown Memphis",
        "bio": (
            "Memphis Zen Community is a Soto Zen sangha in Midtown Memphis, founded in 1998. "
            "Weekly Sunday sitting meditation (5:00–6:30pm, in-person) at 3387 Walnut Grove Rd. "
            "Open to all; no prior experience required. Drop-in welcome."
        ),
    },
    "pema_karpo_memphis": {
        "id": "pema_karpo_memphis",
        "name": "Pema Karpo Meditation Center",
        "tradition": "tibetan",
        "url": "https://pemakarpo.org",
        "address": "3921 Frayser Raleigh Rd",
        "city": "Memphis",
        "state": "TN",
        "zip": "38128",
        "lat": 35.2175,
        "lng": -90.0183,
        "neighborhood": "Frayser",
        "bio": (
            "Pema Karpo Meditation Center is a Nyingma Tibetan Buddhist center on an 11-acre "
            "campus in the Frayser neighborhood of north Memphis. Offers weekly online services: "
            "Sunday 11:00am–12:30pm CT via Zoom (general service) and Wednesday 7–8pm Sadhana of "
            "Shakyamuni Buddha via Shambhala Online. In-person events are announced via email list — "
            "join at pemakarpomeditation@gmail.com."
        ),
    },
    "magnolia_grove_monastery": {
        "id": "magnolia_grove_monastery",
        "name": "Magnolia Grove Monastery",
        "tradition": "zen",
        "url": "https://magnoliagrovemonastery.org",
        "address": "123 Towles Rd",
        "city": "Batesville",
        "state": "MS",
        "zip": "38606",
        "lat": 34.3186,
        "lng": -89.9447,
        "neighborhood": "Batesville",
        "bio": (
            "Magnolia Grove Monastery is a fully-ordained Plum Village monastery in the "
            "tradition of Thich Nhat Hanh, located on a rural campus in Batesville, MS "
            "(approximately 60 miles south of Memphis). Home to both monks and nuns, it is "
            "the leading Plum Village practice center in the Southeast United States. "
            "Monthly Sunday Days of Mindfulness (free, typically 8:30am–2pm, registration "
            "required via Eventbrite) offer sitting meditation, walking meditation, dharma "
            "talks, and mindful meals. Personal and themed retreats also available. "
            "magnoliagrovemonastery.org · (662) 267-6437."
        ),
    },
    "insight_meditation_charlottesville": {
        "id": "insight_meditation_charlottesville",
        "name": "Insight Meditation Community of Charlottesville",
        "tradition": "theravada",
        "url": "https://www.imeditation.org",
        "address": "717 Rugby Road",
        "city": "Charlottesville",
        "state": "VA",
        "zip": "22903",
        "lat": 38.0517,
        "lng": -78.4968,
        "neighborhood": "Rugby Road / UVA",
        "bio": (
            "Insight Meditation Community of Charlottesville (IMCC) is a Theravada/Vipassana "
            "sangha founded in 1996, with approximately 175 members. Meets at the Unitarian "
            "Universalist Church of Charlottesville, 717 Rugby Road. Tuesday evenings "
            "7:00–8:30pm: hybrid sit (in-person + Zoom) — guided meditation followed by "
            "dharma talk. Typical attendance ~50–60 people. Additional weekly sits available; "
            "see website for details. Free, open to all. imeditation.org."
        ),
    },
    "clear_spring_zen_charlottesville": {
        "id": "clear_spring_zen_charlottesville",
        "name": "Clear Spring Zen",
        "tradition": "zen",
        "url": "https://clearspringzen.org",
        "address": "717 Rugby Road",
        "city": "Charlottesville",
        "state": "VA",
        "zip": "22903",
        "lat": 38.0517,
        "lng": -78.4968,
        "neighborhood": "Rugby Road / UVA",
        "bio": (
            "Clear Spring Zen is a Zen community in the Diamond Sangha lineage (Robert Aitken "
            "Roshi), led by teacher Marian Morgan. Two public sits open to all: Wednesday "
            "7–8pm in-person at UU Church, 717 Rugby Road, Charlottesville; and Sunday "
            "9–10:30am via Zoom. Additional sits at the Crozet Zendo (contact teacher for "
            "address and schedule). Free, no experience required. clearspringzen.org."
        ),
    },
    "blue_ridge_zen": {
        "id": "blue_ridge_zen",
        "name": "Blue Ridge Zen Group",
        "tradition": "zen",
        "url": "https://www.brzen.org",
        "address": "4425 Advance Mills Road",
        "city": "Earlysville",
        "state": "VA",
        "zip": "22936",
        "lat": 38.1547,
        "lng": -78.4697,
        "neighborhood": "Earlysville (Albemarle County)",
        "bio": (
            "Blue Ridge Zen Group is a Rinzai Zen community in the Myoshin-ji temple lineage, "
            "led by teacher Teido (Bill) Stephens. Founded in 1975 and affiliated with "
            "Rinzai-ji, it is one of the longest-established Rinzai communities on the East "
            "Coast. Meets at a private zendo in Earlysville, Albemarle County (~10 miles north "
            "of Charlottesville). Tuesday zazen 5:30–6pm and Sunday sitting 9–10:15am. "
            "Contact via brzen.org for zendo address and directions before visiting. brzen.org."
        ),
    },
    # Tallahassee, FL — Phase 3 (heartbeat 81)
    "tallahassee_chan_center": {
        "id": "tallahassee_chan_center",
        "name": "Tallahassee Chan Center",
        "tradition": "zen",
        "url": "https://tallahasseechan.org",
        "address": "1310 N Paul Russell Rd",
        "city": "Tallahassee",
        "state": "FL",
        "zip": "32301",
        "lat": 30.4134,
        "lng": -84.2426,
        "neighborhood": "Southwood",
        "bio": (
            "Tallahassee Chan Center (TCC) is led by Guo Gu (Jimmy Yu), a Dharma Drum Chan "
            "lineage teacher and FSU religion professor. Active weekly programs include: "
            "Sunday Morning Meditation (9:30–11am, free, in-person + Zoom); Monday Night "
            "Meditation (6:30–8pm, free); first-Thursday Short Meditation Instructions "
            "(6:30–8pm); third-Friday Bodhisattva Precepts Recitation (6–8pm); and Sunday "
            "Meditation on Recovery (11am–noon, free). All in-person events at "
            "1310 N Paul Russell Rd. tallahasseechan.org."
        ),
    },
    "cypress_tree_zen_tallahassee": {
        "id": "cypress_tree_zen_tallahassee",
        "name": "Cypress Tree Zen Group",
        "tradition": "zen",
        "url": "https://webdharma.com/ctzg/",
        "address": "1819 Doric Dr",
        "city": "Tallahassee",
        "state": "FL",
        "zip": "32303",
        "lat": 30.4777,
        "lng": -84.3015,
        "neighborhood": "Northwest Tallahassee",
        "bio": (
            "Cypress Tree Zen Group is affiliated with the Kwan Um School of Zen (Korean "
            "Chogye Zen, founded by Seung Sahn). Meets at 1819 Doric Dr in northwest "
            "Tallahassee on Sunday mornings (8:30–11am): bows, chanting, seated meditation, "
            "and dharma discussion. Drop-in welcome; free. webdharma.com/ctzg/."
        ),
    },
    "shambhala_tallahassee": {
        "id": "shambhala_tallahassee",
        "name": "Tallahassee Shambhala Meditation Group",
        "tradition": "tibetan",
        "url": "https://tallahassee.shambhala.org",
        "address": "2700 Apalachee Pkwy Suite A",
        "city": "Tallahassee",
        "state": "FL",
        "zip": "32301",
        "lat": 30.4248,
        "lng": -84.2565,
        "neighborhood": "Apalachee Parkway",
        "bio": (
            "Tallahassee Shambhala Meditation Group offers weekly Tuesday evening "
            "meditation and chanting (7:00–8:00pm) at 2700 Apalachee Pkwy Suite A. "
            "Part of the global Shambhala network presenting meditation as a path "
            "for daily life and social transformation. Drop-in welcome. "
            "(850) 219-1223 · tallahassee.shambhala.org."
        ),
    },

    # -----------------------------------------------------------------------
    # Dallas / Fort Worth, Texas — Phase 3 (heartbeat 82)
    # -----------------------------------------------------------------------

    "kmc_texas": {
        "id": "kmc_texas",
        "name": "Kadampa Meditation Center Texas",
        "tradition": "tibetan",
        "url": "https://www.meditationintexas.org",
        "address": "1875 Laws St",
        "city": "Dallas",
        "state": "TX",
        "zip": "75207",
        "neighborhood": "West End",
        "lat": 32.7820,
        "lng": -96.8093,
        "description": (
            "KMC Texas is a major New Kadampa Tradition (NKT) center in downtown Dallas, "
            "housed in an 8,500 sq ft temple near the Dallas World Aquarium. Drop-in "
            "meditation classes run Sunday 11am (English + Spanish), Tuesday 7pm, and "
            "Thursday 7pm — each class stands alone, all levels welcome. Also runs "
            "satellite classes in Fort Worth, Plano, McKinney, and Denton. "
            "meditationintexas.org."
        ),
    },
    "maria_kannon_zen_dallas": {
        "id": "maria_kannon_zen_dallas",
        "name": "Maria Kannon Zen Center",
        "tradition": "zen",
        "url": "https://www.mkzc.org",
        "address": "1450 Old Gate Lane",
        "city": "Dallas",
        "state": "TX",
        "zip": "75218",
        "neighborhood": "White Rock",
        "lat": 32.8333,
        "lng": -96.7108,
        "description": (
            "Maria Kannon Zen Center offers Soto Zen meditation practice in northeast "
            "Dallas, meeting on the second floor of White Rock United Methodist Church. "
            "Weekly in-person/hybrid sessions: Monday noon (12–1pm), Monday evening "
            "(7:30–9pm), Wednesday evening (7:30–9pm), and Saturday morning (10:30am–noon). "
            "All are hybrid (zendo + Zoom). 214-388-1122 · mkzc.org."
        ),
    },
    "shambhala_dallas": {
        "id": "shambhala_dallas",
        "name": "Dallas Shambhala Meditation Center",
        "tradition": "tibetan",
        "url": "https://dallas.shambhala.org",
        "address": "13140 Coit Rd Suite 117",
        "city": "Dallas",
        "state": "TX",
        "zip": "75240",
        "neighborhood": "Far North Dallas",
        "lat": 32.9344,
        "lng": -96.7818,
        "description": (
            "Dallas Shambhala Meditation Center offers weekly public meditation in the "
            "Chögyam Trungpa Rinpoche lineage. Free meditation instruction every Sunday "
            "morning (meditation + dharma talk) and Tuesday evening. The Shambhala "
            "tradition presents meditation as a path for daily life and social "
            "transformation, rooted in Kagyu and Nyingma Buddhism. dallas.shambhala.org."
        ),
    },
    "ktc_dallas": {
        "id": "ktc_dallas",
        "name": "KTC Dallas — Karma Thegsum Choling",
        "tradition": "tibetan",
        "url": "https://www.ktcdallas.org",
        "address": "1000 Armeda Ave",
        "city": "Irving",
        "state": "TX",
        "zip": "75061",
        "neighborhood": "Irving",
        "lat": 32.8187,
        "lng": -96.9625,
        "description": (
            "Dallas Karma Thegsum Choling (KTC Dallas) is a Kagyu Tibetan Buddhist "
            "center in Irving, founded in 1984 by Khenpo Karthar Rinpoche of KTD "
            "Woodstock. Open every Sunday 9:30am–1pm: free introduction to meditation "
            "(9:30–10:30am) taught by Lama Dudjom Dorjee, followed by dharma teachings. "
            "Third Saturday monthly: Buddhism and meditation intro class. ktcdallas.org."
        ),
    },
    "dallas_meditation_center": {
        "id": "dallas_meditation_center",
        "name": "Dallas Meditation Center",
        "tradition": "zen",
        "url": "https://dallasmeditationcenter.com",
        "address": "810 W Arapaho Rd Suite 98",
        "city": "Richardson",
        "state": "TX",
        "zip": "75080",
        "neighborhood": "Richardson",
        "lat": 32.9777,
        "lng": -96.7303,
        "description": (
            "Dallas Meditation Center is a mindfulness community in Richardson inspired "
            "by Thich Nhat Hanh's Plum Village tradition. 'Zen-to-Go' weekday noon sits "
            "(Mon–Thu 12:00–12:45pm in-person) offer a gentle midday pause for all "
            "levels. Monday 7:30–9pm session is online. Practice includes sitting "
            "meditation, walking meditation, dharma talks, and Plum Village chanting. "
            "dallasmeditationcenter.com."
        ),
    },
    # ---------------------------------------------------------------------------
    # Milwaukee WI — Phase 3 (heartbeat 83)
    # ---------------------------------------------------------------------------
    "shambhala_milwaukee": {
        "id": "shambhala_milwaukee",
        "name": "Shambhala Meditation Center of Milwaukee",
        "tradition": "tibetan",
        "url": "https://milwaukee.shambhala.org",
        "address": "2344 N. Oakland Avenue",
        "city": "Milwaukee",
        "state": "WI",
        "zip": "53211",
        "neighborhood": "East Side",
        "lat": 43.0693,
        "lng": -87.8900,
        "description": (
            "Shambhala Meditation Center of Milwaukee offers weekly meditation and "
            "dharma study rooted in the Shambhala Buddhist tradition founded by "
            "Chögyam Trungpa Rinpoche. Weekly programs include Café Shambhala (Sunday "
            "morning drop-in meditation and community), Tuesday evening meditation, "
            "and Shambhala Training weekends. Open to all — no experience required. "
            "2344 N. Oakland Avenue, Milwaukee WI 53211. milwaukee.shambhala.org."
        ),
    },
    "milwaukee_zen_center": {
        "id": "milwaukee_zen_center",
        "name": "Milwaukee Zen Center",
        "tradition": "zen",
        "url": "https://www.milwaukeezencenter.org",
        "address": "2825 N. Stowell Avenue",
        "city": "Milwaukee",
        "state": "WI",
        "zip": "53211",
        "neighborhood": "East Side",
        "lat": 43.0748,
        "lng": -87.8935,
        "description": (
            "Milwaukee Zen Center is a Soto Zen community offering shikantaza "
            "('just sitting') in the tradition of Tozen Akiyama, Tonen O'Connor, "
            "and Hoko Karnegis. Resident teacher: Reirin Alheidis Gumbel. The "
            "schedule includes weekday mornings (M–F 6:15am), Wednesday evenings "
            "(6:30pm, beginner instruction available), Saturday mornings (7:30am "
            "zazen + service + dharma reading group), and Sunday mornings (8:20am "
            "free Intro to Zazen, 9:30am zazen and dharma talk). No registration "
            "required; no charge (donations welcome). 2825 N. Stowell Avenue, "
            "Milwaukee WI 53211. milwaukeezencenter.org."
        ),
    },
    # ---------------------------------------------------------------------------
    # LA expansion — Phase 3 (heartbeat 83)
    # ---------------------------------------------------------------------------
    "dharma_vijaya": {
        "id": "dharma_vijaya",
        "name": "Dharma Vijaya Buddhist Vihara",
        "tradition": "theravada",
        "url": "https://dharmavijaya.org",
        "address": "1847 Crenshaw Blvd",
        "city": "Los Angeles",
        "state": "CA",
        "zip": "90019",
        "neighborhood": "Crenshaw / Mid-City",
        "lat": 34.0330,
        "lng": -118.3375,
        "description": (
            "Dharma Vijaya Buddhist Vihara is a Sri Lankan Theravada temple in "
            "the Crenshaw neighborhood of Los Angeles, founded in 1980. One of "
            "the oldest Theravada Buddhist temples in Southern California. Regular "
            "public meditation: Tuesday and Friday 7–8pm (guided meditation and "
            "Dhamma talk, all levels welcome). First Sunday of each month: one-day "
            "meditation retreat, 7am–5pm. Morning puja and loving-kindness meditation "
            "held daily at 6am. 1847 Crenshaw Blvd, Los Angeles CA 90019. "
            "dharmavijaya.org."
        ),
    },
    # ---------------------------------------------------------------------------
    # Tacoma / South Sound WA — Phase 3 (heartbeat 84)
    # ---------------------------------------------------------------------------
    "trikaya_zen": {
        "id": "trikaya_zen",
        "name": "Trikaya Zen Center",
        "tradition": "zen",
        "url": "https://trikayazencenter.org",
        "address": "2710 N. Madison St",
        "city": "Tacoma",
        "state": "WA",
        "zip": "98406",
        "neighborhood": "North End",
        "lat": 47.2668,
        "lng": -122.4695,
        "description": (
            "Trikaya Zen Center is a Soto Zen center in Tacoma practicing in the "
            "White Plum Asanga lineage of Taizan Maezumi Roshi. Teacher: Sensei "
            "Rich Taido Christofferson. Weekly public programs: Saturday 10–11:30am "
            "(zazen + dharma talk and Q&A) and Sunday 10am (zazen + private teacher "
            "interviews / daisan). Both koan practice and shikantaza offered. "
            "Drop-in welcome. 2710 N. Madison St, Tacoma WA 98406. "
            "trikayazencenter.org."
        ),
    },
    "tacoma_buddhist_center": {
        "id": "tacoma_buddhist_center",
        "name": "Tacoma Buddhist Center",
        "tradition": "pluralist",
        "url": "https://tacomabuddhistcenter.org",
        "address": "3410 N 18th St",
        "city": "Tacoma",
        "state": "WA",
        "zip": "98416",
        "neighborhood": "North End / UPS Campus",
        "lat": 47.2683,
        "lng": -122.4572,
        "description": (
            "Tacoma Buddhist Center is part of the Triratna Buddhist Community "
            "(formerly Friends of the Western Buddhist Order), drawing on Theravada, "
            "Mahayana, and Vajrayana traditions. Meets in Kliworth Chapel basement "
            "at the University of Puget Sound campus. Weekly drop-in: Wednesday "
            "7:30–9:15pm, led meditation + Buddhist dharma discussion. All welcome; "
            "no experience needed; suggested donation $10. "
            "3410 N 18th St, Tacoma WA 98416. tacomabuddhistcenter.org."
        ),
    },
    "tacoma_shambhala": {
        "id": "tacoma_shambhala",
        "name": "Tacoma Shambhala Meditation Group",
        "tradition": "tibetan",
        "url": "https://seattle.shambhala.org",
        "address": "711 St Helens Ave #103",
        "city": "Tacoma",
        "state": "WA",
        "zip": "98402",
        "neighborhood": "Downtown Tacoma",
        "lat": 47.2534,
        "lng": -122.4433,
        "description": (
            "Tacoma Shambhala Meditation Group is a satellite group of the Shambhala "
            "Meditation Center of Seattle, meeting at Good Karma Center for Joy in "
            "downtown Tacoma. Weekly program: Tuesday 6:45–8:45pm in-person meditation "
            "in the Shambhala Buddhist tradition (Chögyam Trungpa Rinpoche lineage). "
            "All welcome; free introductory instruction available. "
            "711 St Helens Ave #103, Tacoma WA 98402. seattle.shambhala.org."
        ),
    },
    "tushita_kadampa": {
        "id": "tushita_kadampa",
        "name": "Tushita Kadampa Buddhist Center",
        "tradition": "tibetan",
        "url": "https://meditateinolympia.org",
        "address": "211 Legion Way SW",
        "city": "Olympia",
        "state": "WA",
        "zip": "98501",
        "neighborhood": "Downtown Olympia",
        "lat": 47.0436,
        "lng": -122.9012,
        "description": (
            "Tushita Kadampa Buddhist Center offers Tibetan Buddhist meditation "
            "classes in the New Kadampa Tradition (NKT-IKBU) founded by Geshe "
            "Kelsang Gyatso. Drop-in classes in downtown Olympia: Sunday 10–11:15am "
            "and Wednesday noon–1pm. All levels welcome; no experience necessary. "
            "Center is open one hour before and after each class. "
            "211 Legion Way SW, Olympia WA 98501. meditateinolympia.org."
        ),
    },
    "nalanda_olympia": {
        "id": "nalanda_olympia",
        "name": "Nalanda Institute for Buddhist Studies and Meditation",
        "tradition": "tibetan",
        "url": "https://nalandaolywa.org",
        "address": "1620 4th Ave E",
        "city": "Olympia",
        "state": "WA",
        "zip": "98506",
        "neighborhood": "East Olympia",
        "lat": 47.0560,
        "lng": -122.8801,
        "description": (
            "Nalanda Institute for Buddhist Studies and Meditation offers a broad "
            "schedule of meditation and dharma in Olympia. Public programs: Lunchtime "
            "Mindfulness Meditation Mon/Wed/Fri 12:15–12:50pm (in-person); Thursday "
            "Dharma Talk & Meditation 7–8:30pm (in-person + Zoom); Saturday Chenrezig "
            "Meditation 10–11:30am (most Saturdays); 2nd and 4th Sunday 10am longer "
            "meditation session. Tibetan-informed, non-sectarian. Teacher: Lama "
            "Lungrik. 1620 4th Ave E, Olympia WA 98506. nalandaolywa.org."
        ),
    },
    # -------------------------------------------------------------------------
    # Santa Barbara, CA — Phase 3 (heartbeat 85)
    # -------------------------------------------------------------------------
    "kmc_santa_barbara": {
        "id": "kmc_santa_barbara",
        "name": "Mahakankala Kadampa Buddhist Center",
        "tradition": "tibetan",
        "url": "https://meditationinsantabarbara.org",
        "address": "1825 State Street Suite 202",
        "city": "Santa Barbara",
        "state": "CA",
        "zip": "93101",
        "neighborhood": "Downtown Santa Barbara",
        "lat": 34.4251,
        "lng": -119.7031,
        "description": (
            "Mahakankala Kadampa Buddhist Center offers Tibetan Buddhist meditation "
            "in the New Kadampa Tradition (NKT-IKBU) founded by Geshe Kelsang Gyatso. "
            "Drop-in classes: Sunday 11am (meditation class) and Monday 6:30pm (Lamrim). "
            "Also Foundation Program, lunchtime meditation, and regular prayer sessions. "
            "All levels welcome; no experience needed. "
            "1825 State Street Suite 202, Santa Barbara CA 93101. "
            "meditationinsantabarbara.org."
        ),
    },
    "open_door_sangha_sb": {
        "id": "open_door_sangha_sb",
        "name": "Open Door Sangha",
        "tradition": "theravada",
        "url": "https://www.insightmeditationsb.org",
        "address": "227 East Arrellaga Street",
        "city": "Santa Barbara",
        "state": "CA",
        "zip": "93101",
        "neighborhood": "Downtown Santa Barbara",
        "lat": 34.4218,
        "lng": -119.6912,
        "description": (
            "Open Door Sangha is a Theravada / Insight Meditation community in Santa "
            "Barbara offering weekly sitting groups in the Vipassana tradition. Regular "
            "programs at Unity Church: Monday Evening Sitting Group 7–8pm, Wednesday "
            "Evening Sit & Discussion 7–8pm, Thursday Evening Sitting Group 7–8:30pm "
            "(hybrid Zoom + in-person). Also Thursday Noon Meditation online. "
            "Drop-in welcome; all levels; free. insightmeditationsb.org."
        ),
    },
    "santa_barbara_zen_center": {
        "id": "santa_barbara_zen_center",
        "name": "Santa Barbara Zen Center",
        "tradition": "zen",
        "url": "https://www.santabarbarazencenter.org",
        "address": "2050 Alameda Padre Serra Unit 100",
        "city": "Santa Barbara",
        "state": "CA",
        "zip": "93103",
        "neighborhood": "Riviera / Mission Canyon",
        "lat": 34.4313,
        "lng": -119.6844,
        "description": (
            "Santa Barbara Zen Center is a Soto Zen community meeting twice monthly "
            "on the 2nd and 4th Sunday at 9:45am, in-person and via Zoom. Located at "
            "Santa Barbara Hospice on the Riviera hillside. All are welcome. "
            "santabarbarazencenter@gmail.com. santabarbarazencenter.org."
        ),
    },
    "bodhi_path_sb": {
        "id": "bodhi_path_sb",
        "name": "Bodhi Path Buddhist Center of Santa Barbara",
        "tradition": "tibetan",
        "url": "https://bodhipath.org/centers/sb/",
        "address": "3815 State Street Suite G129",
        "city": "Santa Barbara",
        "state": "CA",
        "zip": "93101",
        "neighborhood": "Upper State",
        "lat": 34.4452,
        "lng": -119.7404,
        "description": (
            "Bodhi Path Buddhist Center of Santa Barbara offers Karma Kagyu Tibetan "
            "Buddhist practice and study, founded in 1997 at Shamar Rinpoche's direction. "
            "Weekly meditation: Tuesday 6–7pm (in-person + Zoom). Weekly dharma "
            "teaching: Thursday 7–9pm (in-person + Zoom). Monthly 'Joy of Practice' "
            "for extended sitting and walking meditation. All welcome. "
            "3815 State Street Suite G129, Santa Barbara CA 93101. "
            "(805) 284-2704. bodhipath.org/centers/sb/."
        ),
    },
    # ── Buffalo, NY ──────────────────────────────────────────────────────────
    "bzdc": {
        "id": "bzdc",
        "name": "Buffalo Zen Dharma Community",
        "tradition": "zen",
        "url": "https://www.buffalozen.org",
        "address": "724 Delaware Avenue",
        "city": "Buffalo",
        "state": "NY",
        "zip": "14209",
        "neighborhood": "Allentown",
        "lat": 42.9130,
        "lng": -78.8828,
        "description": (
            "Buffalo Zen Dharma Community (BZDC) is a Mountains and Rivers Order sangha "
            "affiliated with Zen Mountain Monastery (Mt. Tremper, NY) and teacher Shugen "
            "Arnold Roshi. Offers weekly Tuesday evening zazen, dharma study, and "
            "community practice at Westminster Presbyterian Church, 724 Delaware Avenue. "
            "The first Tuesday of each month is a newcomer orientation. "
            "Drop-in welcome; free. buffalozen.org."
        ),
    },
    "shambhala_buffalo": {
        "id": "shambhala_buffalo",
        "name": "Shambhala Meditation Group of Buffalo",
        "tradition": "tibetan",
        "url": "https://buffalo.shambhala.org",
        "address": "408 Franklin Street",
        "city": "Buffalo",
        "state": "NY",
        "zip": "14202",
        "neighborhood": "Allentown",
        "lat": 42.8962,
        "lng": -78.8777,
        "description": (
            "Shambhala Meditation Group of Buffalo is part of the Shambhala community "
            "founded by Chögyam Trungpa Rinpoche. Meets at the C.G. Jung Center "
            "(408 Franklin Street, Allentown), Thursdays 7–9pm: one hour of sitting and "
            "walking meditation, short reading, and tea. Free instruction at 6:45pm. "
            "Second Sunday monthly is an extended Nyinthun. Open to all; free. "
            "buffaloshambhala@gmail.com / (716) 445-4446."
        ),
    },
    "wat_prodketusa": {
        "id": "wat_prodketusa",
        "name": "Wat Prodketusa — Niagara Falls Buddhist Meditation Center of NY",
        "tradition": "theravada",
        "url": "https://watprodketusa.org",
        "address": "2660 Bedell Road",
        "city": "Grand Island",
        "state": "NY",
        "zip": "14072",
        "neighborhood": "Grand Island (Buffalo metro)",
        "lat": 43.0187,
        "lng": -78.9627,
        "description": (
            "Wat Prodketusa (also known as Niagara Falls Buddhist Meditation Center of NY) "
            "is a Thai Theravada temple on Grand Island, between Buffalo and Niagara Falls. "
            "Offers public Wednesday evening meditation (6–7:30pm), daily chanting (6am "
            "and 6pm), and Sunday services open to all. 2660 Bedell Road, Grand Island, "
            "NY 14072. (716) 775-5446. watprodketusa.org."
        ),
    },
    "peaceful_heart_buffalo": {
        "id": "peaceful_heart_buffalo",
        "name": "Peaceful Heart Sangha",
        "tradition": "zen",
        "url": "https://buffalomindfulness.org",
        "address": "695 Elmwood Avenue",
        "city": "Buffalo",
        "state": "NY",
        "zip": "14222",
        "neighborhood": "Elmwood Village",
        "lat": 42.9202,
        "lng": -78.8792,
        "description": (
            "Peaceful Heart Sangha is a Buffalo-area community practicing in the "
            "tradition of Thich Nhat Hanh and the Plum Village lineage (Order of "
            "Interbeing). Weekly Saturday morning Zoom sit (11am–12pm ET) with "
            "guided meditation and dharma sharing. In-person at the Unitarian "
            "Universalist Church of Buffalo, 695 Elmwood Avenue. All welcome; free. "
            "buffalomindfulness.org."
        ),
    },
    # ── Albany, NY Capital Region ──────────────────────────────────────────────
    "kingfisher_sangha_schenectady": {
        "id": "kingfisher_sangha_schenectady",
        "name": "Kingfisher Sangha",
        "tradition": "zen",
        "url": "https://www.kingfishersangha.com",
        "address": "1221 Wendell Ave",
        "city": "Schenectady",
        "state": "NY",
        "zip": "12308",
        "neighborhood": "Woodlawn",
        "lat": 42.8168,
        "lng": -73.9219,
        "description": (
            "Kingfisher Sangha is a Plum Village / Thich Nhat Hanh community in the "
            "Capital Region of New York State, practicing mindfulness in the Order of "
            "Interbeing tradition. The primary in-person sit is Kingfisher South, "
            "meeting every Sunday 4:30–6pm at the Unitarian Universalist Society of "
            "Schenectady (1221 Wendell Ave), offered hybrid in-person and on Zoom. "
            "Additional online sub-groups meet throughout the week. All welcome; free. "
            "kingfishersangha.com."
        ),
    },
    "shambhala_albany": {
        "id": "shambhala_albany",
        "name": "Shambhala Meditation Center of Albany",
        "tradition": "tibetan",
        "url": "https://albany.shambhala.org",
        "address": "747 Madison Avenue Suite 202",
        "city": "Albany",
        "state": "NY",
        "zip": "12208",
        "neighborhood": "Pine Hills",
        "lat": 42.6539,
        "lng": -73.7884,
        "description": (
            "Shambhala Meditation Center of Albany offers meditation in the Shambhala "
            "tradition founded by Chögyam Trungpa Rinpoche. Weekly drop-in sits: Monday "
            "5:30pm and Wednesday 6pm. Monthly extended sitting (Nyinthun) on the last "
            "Sunday of the month at 11am. Also offers beginner programs and Heart of "
            "Recovery. Located in the Pine Hills neighborhood, Albany NY 12208. "
            "albany.shambhala.org."
        ),
    },
    "shambhala_troy": {
        "id": "shambhala_troy",
        "name": "Shambhala Meditation Group of Troy",
        "tradition": "tibetan",
        "url": "https://troy.shambhala.org",
        "address": "Congress Street",
        "city": "Troy",
        "state": "NY",
        "zip": "12180",
        "neighborhood": "Downtown Troy",
        "lat": 42.7296,
        "lng": -73.6930,
        "description": (
            "Shambhala Meditation Group of Troy is a sitting group in Troy, NY, "
            "practicing in the Shambhala tradition of Chögyam Trungpa Rinpoche. "
            "Meets weekly on Thursdays at 6:30pm for sitting meditation, a teaching, "
            "and discussion; instruction available at 6pm for newcomers. Hybrid "
            "in-person and Zoom. Contact: troy@shambhala.org. troy.shambhala.org."
        ),
    },
    "albany_ktc": {
        "id": "albany_ktc",
        "name": "Albany KTC — Karma Thegsum Choling",
        "tradition": "tibetan",
        "url": "https://www.albanyktc.org",
        "address": "199 Washington Avenue",
        "city": "Rensselaer",
        "state": "NY",
        "zip": "12144",
        "neighborhood": "Rensselaer (Albany metro)",
        "lat": 42.6523,
        "lng": -73.7371,
        "description": (
            "Albany KTC (Karma Thegsum Choling) is a Kagyu Tibetan Buddhist center "
            "affiliated with Karma Triyana Dharmachakra (KTD), the North American seat "
            "of His Holiness the 17th Karmapa Ogyen Trinley Dorje. Offers Sunday "
            "morning public meditation (9:30am) and ongoing programs at 199 Washington "
            "Avenue, Rensselaer, NY 12144 (across the Hudson from Albany). "
            "Contact: ktc.director@albanyktc.org / (518) 434-7420. albanyktc.org."
        ),
    },
    # ── Virginia Beach / Hampton Roads, VA — Phase 3 (heartbeat 88) ─────────
    "shakyamuni_vb": {
        "id": "shakyamuni_vb",
        "name": "Shakyamuni Buddhist Meditation Monastery",
        "tradition": "theravada",
        "url": "https://www.vbmeditation.org",
        "address": "3285 Dam Neck Road",
        "city": "Virginia Beach",
        "state": "VA",
        "zip": "23453",
        "neighborhood": "Dam Neck",
        "lat": 36.7619,
        "lng": -76.0590,
        "description": (
            "Shakyamuni Buddhist Meditation Monastery is a Theravada Buddhist center "
            "with a resident monk at 3285 Dam Neck Road, Virginia Beach VA 23453, "
            "founded in 2019. Primary English-language public sit: Wednesday evenings "
            "7–8:30pm (chanting, breathing meditation, insight meditation, music "
            "meditation, and a dharma talk; open to all, free). Saturday 6–8:30pm "
            "program is in Sinhalese/Pali for the Sri Lankan community. "
            "Contact: info@vbmeditation.org / (301) 691-8899. vbmeditation.org."
        ),
    },
    "mindfulness_community_hr": {
        "id": "mindfulness_community_hr",
        "name": "Mindfulness Community of Hampton Roads",
        "tradition": "zen",
        "url": "https://mindfulnesscommunityofhamptonroads.com",
        "address": "612 Westover Avenue",
        "city": "Norfolk",
        "state": "VA",
        "zip": "23507",
        "neighborhood": "Ghent",
        "lat": 36.8591,
        "lng": -76.3000,
        "description": (
            "Mindfulness Community of Hampton Roads is a Plum Village / Thich Nhat "
            "Hanh sangha in the Order of Interbeing tradition, founded in 1992. "
            "Meets the 1st and 3rd Sunday of each month, 10:30am–12:30pm, at a "
            "private home in Norfolk's Ghent neighborhood (612 Westover Avenue; "
            "enter at rear door). Program: sitting meditation, walking meditation, "
            "a dharma talk video, dharma sharing, and sutra reading. All welcome; "
            "free. Contact: Allen Sandler, asandler@odu.edu / (757) 333-1501. "
            "mindfulnesscommunityofhamptonroads.com."
        ),
    },
    "dong_hung_vb": {
        "id": "dong_hung_vb",
        "name": "Dong Hung Temple — Buddhist Education Center of America",
        "tradition": "mahayana",
        "url": "https://www.buddhistedu.org",
        "address": "423 Davis Street",
        "city": "Virginia Beach",
        "state": "VA",
        "zip": "23462",
        "neighborhood": "Kemps River",
        "lat": 36.8184,
        "lng": -76.1108,
        "description": (
            "Dong Hung Temple (Đông Hưng Temple) / Buddhist Education Center of "
            "America is a Vietnamese Mahayana temple in Virginia Beach founded in "
            "1998 by Venerable Thich Thong Kinh. Offers English-language sangha "
            "programs: Sunday morning meditation services 7:45–8:45am in the Buddha "
            "Hall (chanting, meditation, dharma sharing) and a 2nd Saturday Meditation "
            "Hour (10–11am). Vietnamese-language community services also held Sunday "
            "mornings. Contact English sangha: dhtenglishsangha@gmail.com / "
            "(757) 689-3408. buddhistedu.org."
        ),
    },

    # ── Reno / Northern Nevada (heartbeat 89) ──────────────────────────────
    "dharma_zephyr_reno": {
        "id": "dharma_zephyr_reno",
        "name": "Dharma Zephyr Insight Meditation Community",
        "tradition": "theravada",
        "url": "https://dharmazephyr.org",
        "address": "1070 West Plumb Lane",
        "city": "Reno",
        "state": "NV",
        "zip": "89509",
        "neighborhood": "Southwest Reno",
        "lat": 39.5074,
        "lng": -119.8273,
        "description": (
            "Dharma Zephyr Insight Meditation Community is a coalition of Vipassana "
            "(Insight Meditation) sitting groups in Northern Nevada. The Reno group "
            "meets Monday evenings 6:30–8:15pm at St. John's Episcopal Church, 1070 "
            "West Plumb Lane, Reno NV 89509. Program includes silent sitting, walking "
            "meditation, and dharma discussion. Dana-based; all welcome. Contact: "
            "Dionne, 775-771-3435. dharmazephyr.org."
        ),
    },
    "reno_buddhist_center": {
        "id": "reno_buddhist_center",
        "name": "Reno Buddhist Center",
        "tradition": "other",
        "url": "https://www.renobuddhistcenter.org",
        "address": "820 Plumas Street",
        "city": "Reno",
        "state": "NV",
        "zip": "89509",
        "neighborhood": "Midtown Reno",
        "lat": 39.5182,
        "lng": -119.8195,
        "description": (
            "Reno Buddhist Center (RBC) is a 29-year-old non-sectarian Buddhist "
            "center at 820 Plumas Street, Reno NV 89509, with roots in the Jodo "
            "Shinshu (Pure Land) tradition. Thursday Golden Light Meditation: "
            "6–7pm (sitting and walking meditation; open to all, free). Also offers "
            "twice-monthly Buddhist services, chanting, and sutra study. "
            "renobuddhistcenter.org."
        ),
    },
    "facing_mountain_zen": {
        "id": "facing_mountain_zen",
        "name": "Facing the Mountain Zen Group",
        "tradition": "zen",
        "url": "https://www.facingthemountain.org",
        "address": "Reno",
        "city": "Reno",
        "state": "NV",
        "zip": "89501",
        "neighborhood": "Reno",
        "lat": 39.5296,
        "lng": -119.8138,
        "description": (
            "Facing the Mountain Zen Group is a Soto Zen sangha in Reno, Nevada, "
            "affiliated with San Francisco Zen Center's Branching Streams network. "
            "Led by Rev. Sekibu Alice Tulloch. Meets weekly on Tuesday evenings "
            "for zazen and a dharma talk. See facingthemountain.org for current "
            "meeting location and time."
        ),
    },
    "dharmakaya_reno": {
        "id": "dharmakaya_reno",
        "name": "Dharmakaya Buddhist Center",
        "tradition": "tibetan",
        "url": "https://www.dharmakayacenter.com",
        "address": "140 Washington Street, Suite LL30",
        "city": "Reno",
        "state": "NV",
        "zip": "89503",
        "neighborhood": "Downtown Reno",
        "lat": 39.5247,
        "lng": -119.8142,
        "description": (
            "Dharmakaya Buddhist Center is an FPMT (Foundation for the Preservation "
            "of the Mahayana Tradition) Tibetan Buddhist study and meditation group "
            "at 140 Washington Street, Suite LL30, Reno NV 89503. Offers drop-in "
            "meditation, Buddhist philosophy classes (including Tonglen practice), "
            "weekend retreats, and Saturday workshops. Study group meets 1st, 2nd, "
            "and 4th Sundays at 9am. Monthly membership or drop-in. "
            "dharmakayacenter.com."
        ),
    },
    # ── Greenville, South Carolina (heartbeat 90) ───────────────────────────
    "greenville_zen": {
        "id": "greenville_zen",
        "name": "Greenville Zen Center",
        "tradition": "zen",
        "url": "https://greenvillezen.org",
        "address": "52 Cleveland Street",
        "city": "Greenville",
        "state": "SC",
        "zip": "29601",
        "neighborhood": "Downtown Greenville",
        "lat": 34.8490,
        "lng": -82.4012,
        "description": (
            "Greenville Zen Center is a registered 501(c)(3) lay Soto Zen group "
            "meeting at the Cancer Survivors Park Center for Hope & Healing, "
            "52 Cleveland Street, Greenville SC 29601. Sits are held on the 1st "
            "and 3rd Sundays of each month, 8:15–9:30am: two rounds of zazen "
            "separated by kinhin (walking meditation), followed by a brief dharma "
            "reading. Newcomers arrive by 7:50am for orientation; bell rings at "
            "8:15 as a strict start. Free and open to all adults; true drop-in. "
            "Free parking at 44 Cleveland Street. greenvillezen.org."
        ),
    },
    "carolina_buddhist_vihara": {
        "id": "carolina_buddhist_vihara",
        "name": "Carolina Buddhist Vihara",
        "tradition": "theravada",
        "url": "https://carolinabuddhist.org",
        "address": "113 Woodridge Circle",
        "city": "Greenville",
        "state": "SC",
        "zip": "29607",
        "neighborhood": "Southeast Greenville",
        "lat": 34.8342,
        "lng": -82.3571,
        "description": (
            "Carolina Buddhist Vihara is a Theravada Buddhist center in Greenville, "
            "South Carolina, led by Bhikkhunis in the Sri Lankan lineage. Saturday "
            "morning program at 113 Woodridge Circle: guided meditation 9:00–10:00am, "
            "followed by Sutta Study 10:15–11:30am. Offered in-person and via Zoom. "
            "Email registration requested (greenvillebv@gmail.com) to attend in "
            "person or receive the Zoom link. Free (dana-based). "
            "(864) 329-9961. carolinabuddhist.org."
        ),
    },
    "kmc_sc_greenville": {
        "id": "kmc_sc_greenville",
        "name": "KMC South Carolina — Greenville Branch",
        "tradition": "tibetan",
        "url": "https://meditationinsouthcarolina.org/greenville/",
        "address": "1135 State Park Road",
        "city": "Greenville",
        "state": "SC",
        "zip": "29609",
        "neighborhood": "North Greenville",
        "lat": 34.8738,
        "lng": -82.4094,
        "description": (
            "KMC South Carolina Greenville Branch is a Kadampa Buddhist (New Kadampa "
            "Tradition) meditation class hosted at the Greenville Unitarian Universalist "
            "Fellowship, 1135 State Park Road, Greenville SC 29609. Monday evenings "
            "6:30–7:45pm (resumes fall 2026 after summer break). Each class includes "
            "guided breathing meditation, a dharma teaching, and a second meditation — "
            "suitable for complete beginners. Taught by Gen Kelsang Tabkay. Drop-in "
            "$15; series $75; free for members. "
            "meditationinsouthcarolina.org/greenville/."
        ),
    },

    # ── Columbia, South Carolina — Phase 3 (heartbeat 91) ──────────────────

    "kmc_sc_columbia": {
        "id": "kmc_sc_columbia",
        "name": "Kadampa Meditation Center South Carolina",
        "url": "https://meditationinsouthcarolina.org",
        "address": "2000 Park Street, Suite 103",
        "city": "Columbia",
        "state": "SC",
        "zip": "29201",
        "lat": 34.0019,
        "lng": -81.0347,
        "tradition": "tibetan",
        "description": (
            "Kadampa Meditation Center South Carolina (NKT-IKBU) at 2000 Park "
            "Street Suite 103, Columbia SC. Sunday 10:30am and Wednesday 6:30pm "
            "drop-in classes. Each class: guided meditation, dharma teaching, "
            "second meditation. Beginners welcome. Drop-in $15. "
            "meditationinsouthcarolina.org."
        ),
    },
    "columbia_zen_priory": {
        "id": "columbia_zen_priory",
        "name": "Columbia Zen Buddhist Priory",
        "url": "https://columbiazen.org",
        "address": "426 Arrowwood Road",
        "city": "Columbia",
        "state": "SC",
        "zip": "29210",
        "lat": 34.0264,
        "lng": -81.0997,
        "tradition": "zen",
        "description": (
            "Columbia Zen Buddhist Priory (Order of Buddhist Contemplatives, "
            "Shasta Abbey lineage). Soto Zen. 426 Arrowwood Road, Columbia SC. "
            "Sunday 9:30am and Wednesday 6:30pm sits. First-time visitors "
            "should attend Friday 6pm newcomer orientation and call ahead: "
            "(803) 772-7552. columbiazen.org."
        ),
    },
    "sc_dharma_group": {
        "id": "sc_dharma_group",
        "name": "SC Dharma Group",
        "url": "https://www.scdharma.org",
        "address": "3003 Columbia Avenue",
        "city": "Columbia",
        "state": "SC",
        "zip": "29201",
        "lat": 34.0145,
        "lng": -81.0478,
        "tradition": "tibetan",
        "description": (
            "SC Dharma Group, Tibetan Buddhist (Gelug tradition, H.H. Dalai "
            "Lama endorsed). 3003 Columbia Avenue, Columbia SC. Sunday morning "
            "in-person meditation 9:15am followed by Zoom teachings at 10am "
            "with Geshe Dakpa Topgyal. Free, open to all. scdharma.org."
        ),
    },

    # ── Baton Rouge, Louisiana — Phase 3 (heartbeat 92) ─────────────────────

    "blue_lotus_br": {
        "id": "blue_lotus_br",
        "name": "Louisiana Buddhist Vihara — Blue Lotus Meditation Center",
        "url": "https://www.louisianablbv.org",
        "address": "8470 Goodwood Boulevard",
        "city": "Baton Rouge",
        "state": "LA",
        "zip": "70806",
        "lat": 30.4516,
        "lng": -91.0798,
        "tradition": "theravada",
        "description": (
            "Louisiana Buddhist Vihara / Blue Lotus Meditation Center — the first "
            "Sri Lankan Theravada temple in Louisiana (founded 2018). Chief abbot: "
            "Bhante Dhammadassi. Meets at the Unitarian Church of Baton Rouge, "
            "8470 Goodwood Blvd. Public guided meditation (metta and mindfulness): "
            "Wednesday 5:30–6:30pm and Saturday 5–6pm, in-person. Open to all; "
            "free (dana). louisianablbv.org."
        ),
    },
    "tam_bao_br": {
        "id": "tam_bao_br",
        "name": "Tam Bao Meditation Center",
        "url": "https://www.batonrougebuddha.org",
        "address": "975 Monterrey Boulevard",
        "city": "Baton Rouge",
        "state": "LA",
        "zip": "70815",
        "lat": 30.4618,
        "lng": -91.0551,
        "tradition": "zen",
        "description": (
            "Tam Bao Meditation Center, Vietnamese Buddhist temple founded 1985 "
            "at 975 Monterrey Blvd, Baton Rouge LA. Abbot: Thich Dao Quang. "
            "Affiliated with the Order of Interbeing (Thich Nhat Hanh lineage). "
            "English-language sits: Friday 7:30pm, open to all. Special retreats "
            "and Days of Mindfulness on Eventbrite. Hall capacity 150. "
            "batonrougebuddha.org. (225) 248-8263."
        ),
    },
    # ── Savannah, Georgia (heartbeat 93) ────────────────────────────────
    "ancient_oaks_zen": {
        "id": "ancient_oaks_zen",
        "name": "Ancient Oaks Zen Community",
        "url": "https://ancientoakszen.org",
        "address": "4501 Montgomery Street D",
        "city": "Savannah",
        "state": "GA",
        "zip": "31405",
        "lat": 32.0850,
        "lng": -81.1061,
        "tradition": "zen",
        "description": (
            "Ancient Oaks Zen Community is a Soto Zen center in Savannah, Georgia, "
            "founded in 2012 by Roshi Paul Genki Kahn and Roshi Monika Genmitsu Kahn. "
            "Affiliated with the International Zen Garland Order (IZGO) in the lineage "
            "of Taizan Maezumi Roshi. Address: 4501 Montgomery Street D, Savannah GA "
            "31405. Public sitting schedule: Thursday 7–8pm zazen with Roshi Genmitsu "
            "(in-person, drop-in); Sunday 9–11:30am full Zen morning program (liturgy, "
            "zazen, dokusan, Dharma Talk, in-person). Also runs Ango and sesshins. "
            "The most established Buddhist meditation center in Savannah. "
            "ancientoakszen.org. Phone: 201-616-9263."
        ),
    },
    "flying_cloud_zen": {
        "id": "flying_cloud_zen",
        "name": "Flying Cloud Zen",
        "url": "https://flyingcloudzen.org",
        "address": "2132 E Victory Drive",
        "city": "Savannah",
        "state": "GA",
        "zip": "31404",
        "lat": 32.0567,
        "lng": -81.0627,
        "tradition": "zen",
        "description": (
            "Flying Cloud Zen (formerly Savannah Zen Center / Floating Cloud Zen) is "
            "a lay-led Soto Zen community in the lineage of Shunryu Suzuki Roshi and "
            "the San Francisco Zen Center (Silent Thunder Order). Teacher: Un Shin "
            "Cindy Beach, Sensei. Address: 2132 E Victory Drive, Savannah GA 31404. "
            "Schedule: Thursday 8:00–8:30am zazen (in-person); Saturday 8:30–9:30am "
            "Saturday Morning Meditation Community — shared silent sitting, sutra "
            "chant, then informal practice Q&A (newcomer-friendly, in-person). "
            "Free, drop-in. flyingcloudzen.org."
        ),
    },
    # ── Northwest Arkansas (Fayetteville) — Phase 3 (heartbeat 95) ─────────
    "morning_star_zen_fayetteville": {
        "id": "morning_star_zen_fayetteville",
        "name": "Morning Star Zen Center",
        "url": "https://www.morningstarzencenter.org",
        "address": "1599 W Halsell Road",
        "city": "Fayetteville",
        "state": "AR",
        "zip": "72701",
        "lat": 36.0604,
        "lng": -94.1928,
        "tradition": "zen",
        "description": (
            "Morning Star Zen Center is a Korean Zen (Kwan Um School of Zen) center "
            "in Fayetteville, Arkansas, founded in 1986 by Barbara Taylor and Jim Jackson. "
            "Teacher: John Kling (Dharma Teacher). Address: 1599 W Halsell Road, "
            "Fayetteville AR 72701. Regular public sitting schedule: Tuesday and Thursday "
            "6–7:15pm (sitting + optional study group from 7:15pm on Tuesdays); "
            "Wednesday and Friday 7:30–8:30am morning zazen; monthly Sunday all-morning "
            "retreat 7am–noon (1st Sunday). In-person; drop-in welcome; free. "
            "One of the most established Zen centers in Arkansas. "
            "Phone: 479-530-1098. morningstarzencenter.org."
        ),
    },
    "tcia_fayetteville": {
        "id": "tcia_fayetteville",
        "name": "Tibetan Cultural Institute of Arkansas",
        "url": "https://artibet.org",
        "address": "622 Sycamore Street",
        "city": "Fayetteville",
        "state": "AR",
        "zip": "72701",
        "lat": 36.0720,
        "lng": -94.1620,
        "tradition": "tibetan",
        "description": (
            "The Tibetan Cultural Institute of Arkansas (TCIA) is a Fayetteville "
            "nonprofit founded in 2006 by Professor Sidney Burris and Geshe Thupten "
            "Dorjee (University of Arkansas). TCIA preserves Tibetan culture and "
            "offers multi-tradition meditation programming: Sunday 11am–12:30pm "
            "weekly group meditation (open to all; currently conducted via Zoom); "
            "Wednesday evening advanced meditation group. Also hosts Sand Mandala "
            "events and public teachings. University of Arkansas affiliation. "
            "Phone: (479) 283-4601. artibet.org."
        ),
    },
    # ── Little Rock, Arkansas — Phase 3 (heartbeat 94) ──────────────────────
    "ebs_little_rock": {
        "id": "ebs_little_rock",
        "name": "Ecumenical Buddhist Society of Little Rock",
        "url": "https://www.ebslr.org",
        "address": "1516 West 3rd Street",
        "city": "Little Rock",
        "state": "AR",
        "zip": "72201",
        "lat": 34.7448,
        "lng": -92.2985,
        "tradition": "other",
        "description": (
            "The Ecumenical Buddhist Society of Little Rock (EBS) is the primary and "
            "most active Buddhist center in Arkansas, offering a richly multi-tradition "
            "practice community at 1516 West 3rd Street, Little Rock AR 72201. "
            "Programs span Theravada (Thai Forest), Soto Zen, Kwan Um Zen, "
            "Plum Village / Thich Nhat Hanh, Tibetan Nyingma, Tibetan Sakya, and "
            "secular mindfulness — all free and open to the public. "
            "Daily lunchtime silent sits (Mon–Fri 11:30am, Sat–Sun 9am), Wednesday "
            "evening Mindfulness Drop-in (7pm), Thursday TNH-lineage Mindfulness (7pm), "
            "Friday Soto Zen (6:30pm), Sunday Theravada practice (7pm), and monthly "
            "half-day retreats (1st Saturday 1pm). Phone: (501) 376-7056. ebslr.org."
        ),
    },
    # ── Corpus Christi, Texas — Phase 3 (heartbeat 96) ──────────────────────
    "chua_huong_dam_corpus_christi": {
        "id": "chua_huong_dam_corpus_christi",
        "name": "Chùa Hương Đàm Buddhist Center",
        "url": "https://www.facebook.com/profile.php?id=100063487073714",
        "address": "1305 Farm To Market 43",
        "city": "Corpus Christi",
        "state": "TX",
        "zip": "78415",
        "lat": 27.7923,
        "lng": -97.4457,
        "tradition": "other",
        "description": (
            "Chùa Hương Đàm Buddhist Center is a Vietnamese Mahayana temple "
            "(Pure Land / Zen mix) at 1305 Farm To Market 43, Corpus Christi TX 78415, "
            "described locally as 'the only Buddhist temple in the Coastal Bend.' "
            "Friday evening English-language meditation (chant, silent sit, walking "
            "meditation) is explicitly open to newcomers and all backgrounds. "
            "Sunday 10am weekly services also welcome the public. "
            "Free. Phone: (361) 851-2680."
        ),
    },
    # ── Lubbock, Texas — Phase 3 (heartbeat 104) ─────────────────────────────
    "bodhichitta_kadampa_lubbock": {
        "id": "bodhichitta_kadampa_lubbock",
        "name": "Bodhichitta Kadampa Buddhist Center",
        "url": "https://meditationinlubbock.org",
        "address": "6701 Aberdeen Avenue, Suite 3",
        "city": "Lubbock",
        "state": "TX",
        "zip": "79424",
        "lat": 33.5410,
        "lng": -101.9095,
        "tradition": "tibetan",
        "description": (
            "Bodhichitta Kadampa Buddhist Center (BKBC) is a New Kadampa Tradition "
            "(NKT) Tibetan Buddhist center at 6701 Aberdeen Avenue Suite 3, Lubbock TX 79424. "
            "Founded around 2010 as a branch of KMC Texas (Arlington) and now an independent "
            "center with resident teacher Erica Richardson. Drop-in classes are open to all "
            "with no prior experience needed. "
            "Monday evenings 6:30–7:45 PM: General Program (Buddhist meditation and dharma). "
            "Tuesday evenings 6:30–7:45 PM: Tuesday Evening Meditation. "
            "Monday, Wednesday, and Friday mornings 7:20–8:40 AM: Morning Meditation "
            "with Heart Jewel Prayers. "
            "Thursday evenings 6:30–7:30 PM: Prayers for World Peace. "
            "Class fees typically ~$15; members attend free. meditationinlubbock.org."
        ),
    },
    # ── Jackson, MS — Phase 3 (heartbeat 97) ─────────────────────────────────
    "jackson_zen_group": {
        "id": "jackson_zen_group",
        "name": "Jackson Zen Group",
        "url": "https://zeninmississippi.org",
        "address": "4308 Old Canton Rd",
        "city": "Jackson",
        "state": "MS",
        "zip": "39211",
        "lat": 32.3780,
        "lng": -90.1270,
        "tradition": "zen",
        "description": (
            "Jackson Zen Group (Shorinji Zen Association) is a Soto-influenced Zen "
            "group meeting at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, "
            "North Jackson MS 39211. Regular schedule: Wednesday 7:00am (30-min zazen) "
            "and Sunday 8:30am (two 30-min sittings with kinhin and ceremony). "
            "A one-time orientation is required before your first sit — contact "
            "jacksonzengroup@gmail.com to arrange. Open to all after orientation. "
            "zeninmississippi.org · (601) 201-4228."
        ),
    },
    "jackson_insight": {
        "id": "jackson_insight",
        "name": "Jackson Insight Meditation Group",
        "url": "https://dharmainmississippi.com/opportunities-to-practice/jackson-insight-meditation-group",
        "address": "4308 Old Canton Rd",
        "city": "Jackson",
        "state": "MS",
        "zip": "39211",
        "lat": 32.3780,
        "lng": -90.1270,
        "tradition": "theravada",
        "description": (
            "Jackson Insight Meditation Group is a Theravada / Vipassana community "
            "meeting at the Wolfe Fine Art Studio Dojo, 4308 Old Canton Rd, "
            "North Jackson MS 39211. Monday evenings: guided Metta (loving-kindness) "
            "practice — beginner-friendly, drop-in. Saturday mornings: 30-min silent sit "
            "followed by discussion of a recorded dharma talk or book study. Free and open "
            "to all regardless of financial ability. Contact: bebewolfe@gmail.com or "
            "(601) 201-4228. dharmainmississippi.com."
        ),
    },
    "chua_cat_tuong_savannah": {
        "id": "chua_cat_tuong_savannah",
        "name": "Vietnamese Buddhist Association of Savannah — Chùa Cát Tường",
        "url": "https://savannahbuddhist.org",
        "address": "2619 US Highway 80 W",
        "city": "Garden City",
        "state": "GA",
        "zip": "31408",
        "lat": 32.0889,
        "lng": -81.1975,
        "tradition": "other",
        "description": (
            "Vietnamese Buddhist Association of Savannah / Chùa Cát Tường is a "
            "Vietnamese Mahayana temple (Pure Land tradition) at 2619 US Highway 80 W, "
            "Garden City GA 31408 (~8 miles west of downtown Savannah). "
            "English-language meditation and Dhamma Talk: Thursday 7–8pm, in-person, "
            "drop-in (no appointment needed), open to all backgrounds. Sunday 10am–12pm: "
            "Vietnamese-language service with vegetarian meal following (all welcome). "
            "Free. Phone: 912-657-1876. savannahbuddhist.org."
        ),
    },
    "grand_rapids_buddhist_temple": {
        "id": "grand_rapids_buddhist_temple",
        "name": "Grand Rapids Buddhist Temple",
        "url": "https://www.zengr.org",
        "address": "451 S Division Ave",
        "city": "Grand Rapids",
        "state": "MI",
        "zip": "49503",
        "lat": 42.9548,
        "lng": -85.6679,
        "tradition": "zen",
        "description": (
            "Grand Rapids Buddhist Temple is a multi-tradition center rooted in Soto Zen "
            "Mahayana Buddhism, located at 451 S Division Ave in the Heartside neighborhood. "
            "The temple also hosts Tibetan Gelug instruction and the Heartside Mindfulness "
            "School. Sunday program: chants and silent meditation 9:30am, full service 10am, "
            "social hour 11am — in-person and livestreamed on YouTube/Zoom. Open to all, free. "
            "zengr.org."
        ),
    },
    "grand_rapids_zen": {
        "id": "grand_rapids_zen",
        "name": "Grand Rapids Zen (Sokukoji Affiliate)",
        "url": "https://www.meetup.com/grandrapidszen/",
        "address": "451 S Division Ave",
        "city": "Grand Rapids",
        "state": "MI",
        "zip": "49503",
        "lat": 42.9548,
        "lng": -85.6679,
        "tradition": "zen",
        "description": (
            "Grand Rapids Zen is a Soto Zen group affiliated with SokukoJi Buddhist Temple "
            "Monastery in Battle Creek and the Order of Immediate Light. Meets Tuesdays "
            "6–8pm at the Grand Rapids Buddhist Temple (rear entrance off Logan St), "
            "451 S Division Ave. Sessions include sitting meditation and dharma book study. "
            "Abbot Sokuzan occasionally gives talks on the 1st Tuesday. Free and open to all. "
            "meetup.com/grandrapidszen."
        ),
    },
    "sokukoji": {
        "id": "sokukoji",
        "name": "SokukoJi Buddhist Temple Monastery",
        "url": "https://www.sokukoji.org",
        "address": "33 Anderson Ct",
        "city": "Battle Creek",
        "state": "MI",
        "zip": "49017",
        "lat": 42.3170,
        "lng": -85.1813,
        "tradition": "zen",
        "description": (
            "SokukoJi Buddhist Temple Monastery is a Soto Zen monastery in Battle Creek led by "
            "Abbot Kyoun Sokuzan. The Order of Immediate Light blends Soto Zen with Tibetan "
            "Kagyu elements. Daily sitting practice with morning and afternoon sessions, "
            "Wednesday evening service (7pm), and Sunday morning service (10am) — all open to "
            "the public, drop-in welcome. Chairs available; dark non-descript clothing "
            "encouraged. Online (Zoom) links available for most sessions. Free; donations "
            "welcome. sokukoji.org."
        ),
    },
    "jewel_heart_west_michigan": {
        "id": "jewel_heart_west_michigan",
        "name": "Jewel Heart West Michigan",
        "url": "https://www.jewelheart.org/chapters/west-michigan/",
        "address": "1758 N 10th St",
        "city": "Kalamazoo",
        "state": "MI",
        "zip": "49009",
        "lat": 42.3091,
        "lng": -85.5697,
        "tradition": "tibetan",
        "description": (
            "Jewel Heart West Michigan is a Tibetan Vajrayana center affiliated with Jewel "
            "Heart International, founded by Kyabje Gelek Rimpoche and based in Ann Arbor. "
            "Teachings are offered by Demo Rinpoche and local teachers. Meets Tuesdays "
            "7–8:30pm at People's Church of Kalamazoo, 1758 N 10th St N, Kalamazoo MI 49009. "
            "All are welcome; donations appreciated; no registration required. "
            "jewelheart.org/chapters/west-michigan."
        ),
    },
    "ozarks_dharma": {
        "id": "ozarks_dharma",
        "name": "Ozarks Dharma Community",
        "url": "https://www.ozarksdharma.org",
        "address": "1515 S National Ave",
        "city": "Springfield",
        "state": "MO",
        "zip": "65806",
        "lat": 37.1864,
        "lng": -93.2875,
        "tradition": "theravada",
        "description": (
            "Ozarks Dharma Community is a lay-led non-sectarian meditation community "
            "founded in 2001. Rooted in the Insight/Vipassana tradition, drawing on teachers "
            "including Jack Kornfield, Shinzen Young, Kenneth Folk, and Daniel Ingram. "
            "Saturday mornings 9:00–10:15am and Thursday evenings 7:00–8:30pm, hybrid "
            "in-person at National Avenue Christian Church (Parlor Room) and Zoom. "
            "Monthly day-long silent retreats. Drop-in welcome, free. ozarksdharma.org."
        ),
    },
    "dinh_quang": {
        "id": "dinh_quang",
        "name": "Dinh Quang Buddhist Temple",
        "url": "https://dinhquangtemple.com",
        "address": "2901 W High St",
        "city": "Springfield",
        "state": "MO",
        "zip": "65803",
        "lat": 37.2177,
        "lng": -93.3213,
        "tradition": "zen",
        "description": (
            "Dinh Quang Buddhist Temple is a Vietnamese Buddhist community in Springfield "
            "practicing in the Lâm Tế (Linji) Zen lineage blended with Pure Land. "
            "Bilingual (English and Vietnamese). English-language services open to all: "
            "Sunday 9:00am (chanting + meditation) and Wednesday 6:00pm (chanting + "
            "meditation), followed by Dharma class. Third Saturday Days of Mindfulness. "
            "Teacher: Giac Vien. Free and open to all. Phone: 417-866-1095. "
            "dinhquangtemple.com."
        ),
    },
    "imfw": {
        "id": "imfw",
        "name": "Insight Meditation Fort Wayne",
        "url": "https://www.imfw.org",
        "address": "2332 Sandpoint Road",
        "city": "Fort Wayne",
        "state": "IN",
        "zip": "46809",
        "lat": 41.0485,
        "lng": -85.2167,
        "tradition": "theravada",
        "description": (
            "Insight Meditation Fort Wayne (IMFW) is a lay Theravada / Vipassana sangha "
            "affiliated with Mid America Dharma, meeting at its Sangha House on Sandpoint "
            "Road in southwest Fort Wayne. Tuesday Evening Sits (6:00–7:00 PM) combine 30 "
            "minutes of guided meditation with a dharma talk — hybrid in-person and Zoom. "
            "Sunday Morning Sits (10:00 AM) are 40 minutes of silent sitting with optional "
            "walking meditation, in-person only. Second Tuesday of each month includes a "
            "Refuge Ceremony. Free and open to all; no experience required. "
            "InsightMeditationFW@gmail.com. imfw.org."
        ),
    },
    "indiana_buddhist_vihara": {
        "id": "indiana_buddhist_vihara",
        "name": "Indiana Buddhist Temple",
        "url": "https://www.indianabuddhistvihara.org",
        "address": "7528 Thompson Road",
        "city": "Hoagland",
        "state": "IN",
        "zip": "46745",
        "lat": 40.9892,
        "lng": -84.9969,
        "tradition": "theravada",
        "description": (
            "Indiana Buddhist Temple (Indiana Buddhist Vihara) is a Sri Lankan Theravada "
            "community in Hoagland, about 15 miles southeast of downtown Fort Wayne. Founded "
            "in June 2003, led by Abbot Venerable Thalangama Devananda (Bhante Devananda). "
            "Three weekly English-language programs open to all: Monday Loving-Kindness "
            "Meditation (Metta Bhavana, 6:30 PM), Thursday Mindfulness of Breathing "
            "(Anapanasati Bhavana, 6:30 PM), and Saturday Sutta Discussion & Meditation "
            "(2:00 PM, Majjhima Nikaya study). Monthly retreats. Services livestreamed on "
            "Facebook and YouTube. Free. Phone: 260-447-5269. indianabuddhistvihara.org."
        ),
    },
    # ── Lansing / East Lansing / Okemos / Perry, MI ─────────────────────────
    "lamc": {
        "id": "lamc",
        "name": "Lansing Area Mindfulness Community",
        "url": "https://lamc.info",
        "address": "3015 S. Martin Luther King Jr. Blvd",
        "city": "Lansing",
        "state": "MI",
        "zip": "48910",
        "lat": 42.7025,
        "lng": -84.5486,
        "tradition": "zen",
        "description": (
            "Lansing Area Mindfulness Community (LAMC) is a Plum Village / Thich Nhat Hanh "
            "lineage sangha meeting at Van Hanh Temple (Chua Van Hanh) in Lansing. Wednesday "
            "evenings 7:00–9:00 PM: walking meditation (15 min), sitting (30 min), and "
            "dharma discussion. Hybrid in-person and Zoom. Beginner-friendly, drop-in "
            "welcome, no experience needed. Free. info@lamc.info. lamc.info."
        ),
    },
    "michigan_zen_center": {
        "id": "michigan_zen_center",
        "name": "Michigan Zen Center",
        "url": "https://michiganzencenter.com",
        "address": "2254 Hamilton Road",
        "city": "Okemos",
        "state": "MI",
        "zip": "48864",
        "lat": 42.7083,
        "lng": -84.4044,
        "tradition": "zen",
        "description": (
            "Michigan Zen Center is a Japanese-lineage Zen community in Okemos, immediately "
            "adjacent to East Lansing (~5 miles from Michigan State University). Led by "
            "ordained Zen priest Ryunen Don Davis since 2002. Sunday morning service at "
            "9:00 AM: zazen, liturgy, dharma talk. Drop-in welcome. "
            "contact@michiganzencenter.com. michiganzencenter.com."
        ),
    },
    "dhammasala_forest_monastery": {
        "id": "dhammasala_forest_monastery",
        "name": "Dhammasala Forest Monastery",
        "url": "https://dhammasala.org",
        "address": "14780 Beardslee Road",
        "city": "Perry",
        "state": "MI",
        "zip": "48872",
        "lat": 42.8190,
        "lng": -84.3530,
        "tradition": "theravada",
        "description": (
            "Dhammasala Forest Monastery (Wat Dhammasala) is a Thai Forest Theravada "
            "monastery in the Dhammayut order, on 28 acres of forest in Perry MI — about "
            "20 miles northeast of Lansing. Saturday Dhamma Class (5:30–6:30 PM) is open to "
            "all: guided meditation, Dhamma teaching, informal discussion. Also open for "
            "individual and group retreats May–September. The only traditional Theravada "
            "forest monastery in the greater Lansing region. Phone: (517) 675-1010. "
            "dhammasala.org."
        ),
    },
    "open_land_sangha": {
        "id": "open_land_sangha",
        "name": "Open Land Sangha",
        "url": "https://www.openlandsangha.org",
        "address": "Downtown Moorhead",
        "city": "Moorhead",
        "state": "MN",
        "zip": "56560",
        "lat": 46.8738,
        "lng": -96.7678,
        "tradition": "zen",
        "description": (
            "Open Land Sangha is a lay Soto Zen community in Downtown Moorhead, MN, serving "
            "the Fargo-Moorhead metro (ND/MN border). Founded in February 2018 by lay teacher "
            "Nancy Nanshin White, authorized in the lineage of Rev. Patricia Dai-En Bennage "
            "Roshi (Mt. Equity Zendo). Practice is shikantaza — just sitting. "
            "Wednesdays 7:00–8:30 PM CT: zazen and dharma reading/discussion, hybrid "
            "in-person Downtown Moorhead and Zoom. Mondays 7:00–8:30 PM CT: zazen + "
            "reading, Zoom only. 2nd and 4th Fridays 7:00–8:00 AM CT: zazen via Zoom. "
            "Contact them to schedule a brief introductory session before your first sit. "
            "Free, open to all. openlandsangha.org."
        ),
    },
    "gar_drolma": {
        "id": "gar_drolma",
        "name": "Gar Drolma Buddhist Learning and Meditation Center",
        "url": "https://gardrolma.org",
        "address": "1329 Creighton Avenue",
        "city": "Dayton",
        "state": "OH",
        "zip": "45420",
        "lat": 39.7412,
        "lng": -84.1542,
        "neighborhood": "Belmont",
        "tradition": "tibetan",
        "description": (
            "Gar Drolma is a Drikung Kagyu Tibetan Buddhist learning and meditation center "
            "in Dayton's Belmont neighborhood. Founded 2002/incorporated 2003 under the "
            "guidance of His Eminence Garchen Rinpoche. Spiritual Director: Khenpo Samdup "
            "Rinpoche. Offers weekly meditation and dharma teachings open to the public, "
            "Vajrayana practices (Achi, Parnashavari, Chenrezig), and weekend programs "
            "with Khenpo Samdup both in-person and online. Phone: (937) 252-2220. "
            "gardrolma.org."
        ),
    },
    "zen_fellowship_dayton": {
        "id": "zen_fellowship_dayton",
        "name": "Zen Fellowship of Dayton",
        "url": "https://www.zenfellowshipdayton.com",
        "address": "61-B South Main Street",
        "city": "Centerville",
        "state": "OH",
        "zip": "45458",
        "lat": 39.6292,
        "lng": -84.1313,
        "neighborhood": "Centerville",
        "tradition": "zen",
        "description": (
            "Zen Fellowship of Dayton is a Korean Zen (Kwan Um School) sitting group in "
            "Centerville, a suburb south of Dayton. Affiliated with Cincinnati Zen Center "
            "and Furnace Mountain Zen Center in the lineage of Zen Master Seung Sahn. "
            "Abbot: Hae Cho (Connie Klayko). Meets Tuesday evenings 7:00 PM and Sunday "
            "mornings 8:00 AM. Drop-in welcome, free. zenfellowshipdayton.com."
        ),
    },
    "yellow_springs_dharma": {
        "id": "yellow_springs_dharma",
        "name": "Yellow Springs Dharma Center",
        "url": "https://www.ysdharma.org",
        "address": "502 Livermore Street",
        "city": "Yellow Springs",
        "state": "OH",
        "zip": "45387",
        "lat": 39.8014,
        "lng": -83.8911,
        "neighborhood": "Yellow Springs",
        "tradition": "pluralist",
        "description": (
            "Yellow Springs Dharma Center (YSDC) is a non-sectarian Buddhist practice center "
            "in Yellow Springs, OH (~20 miles east of Dayton), home of Antioch College. "
            "Supports Vipassana, Zen, and Vajrayana traditions under one roof. Robust daily "
            "schedule: weekday morning open sit Mon–Fri 8:00–8:40 AM; weekday evening open "
            "sit Mon–Thu 7:00–7:30 PM; Zen practice Saturdays 7:30–9:30 AM (Zoom available); "
            "Vipassana Sundays 8:00–10:00 AM; Vajrayana 2nd/3rd/4th Sundays 11 AM–noon. "
            "Orientation 2nd and 4th Mondays 7:30 PM. Phone: (937) 767-9919. ysdharma.org."
        ),
    },
    "cleveland_buddhist_vihara_akron": {
        "id": "cleveland_buddhist_vihara_akron",
        "name": "Cleveland Buddhist Vihara and Meditation Center",
        "url": "https://clevelandbuddhistvihara.org",
        "address": "1695 Vernon Odom Blvd",
        "city": "Akron",
        "state": "OH",
        "zip": "44320",
        "lat": 41.0730,
        "lng": -81.5562,
        "neighborhood": "West Akron",
        "tradition": "theravada",
        "description": (
            "Cleveland Buddhist Vihara and Meditation Center is a Sri Lankan Theravada "
            "temple and practice center located in Akron's west side (despite the "
            "'Cleveland' in its name). Resident ordained monastics guide regular dharma "
            "programs and a public English-language guided meditation every Sunday "
            "4:00–5:00 PM. Open to practitioners of all backgrounds; instruction available. "
            "Free to attend. clevelandbuddhistvihara.org."
        ),
    },
    "akron_canton_shambhala": {
        "id": "akron_canton_shambhala",
        "name": "Akron/Canton Shambhala Meditation Center",
        "url": "https://akron.shambhala.org",
        "address": "1707 Front Street",
        "city": "Cuyahoga Falls",
        "state": "OH",
        "zip": "44221",
        "lat": 41.1339,
        "lng": -81.4826,
        "neighborhood": "Cuyahoga Falls",
        "tradition": "tibetan",
        "description": (
            "Akron/Canton Shambhala Meditation Center is a Shambhala International center "
            "in Cuyahoga Falls, immediately north of Akron. Rooted in the Tibetan "
            "Kagyu/Nyingma lineage of Chögyam Trungpa Rinpoche. Offers open meditation "
            "Tuesday and Wednesday evenings at 6:45 PM with a meditation instructor "
            "available for newcomers. All are welcome; no experience necessary. "
            "Phone: (330) 983-9019. akron.shambhala.org."
        ),
    },
    "kent_zendo": {
        "id": "kent_zendo",
        "name": "Kent Zendo",
        "url": "http://kentzendo.org",
        "address": "555 Franklin Avenue",
        "city": "Kent",
        "state": "OH",
        "zip": "44240",
        "lat": 41.1531,
        "lng": -81.3576,
        "neighborhood": "Kent",
        "tradition": "zen",
        "description": (
            "Kent Zendo is a Soto Zen sitting group in Kent, Ohio (~12 miles southeast "
            "of Akron, near Kent State University). A member of the Soto Zen Buddhist "
            "Association (SZBA). Offers daily zazen Monday–Saturday evenings at 6 PM "
            "and Sunday mornings at 11 AM with sitting instruction. The last Sunday of "
            "each month is a half-day zazenkai (9 AM–3 PM). Drop-in welcome, free. "
            "kentzendo.org."
        ),
    },
    "uu_akron_zen": {
        "id": "uu_akron_zen",
        "name": "Zen Meditation Group at UU Akron",
        "url": "https://uuakron.org/connection/zen-meditation/",
        "address": "3300 Morewood Road",
        "city": "Fairlawn",
        "state": "OH",
        "zip": "44333",
        "lat": 41.1126,
        "lng": -81.6352,
        "neighborhood": "Fairlawn",
        "tradition": "zen",
        "description": (
            "The Zen Meditation Group meets weekly at the Unitarian Universalist Church "
            "of Akron in Fairlawn (western Akron suburb). Led by Steve Berg, a Zen "
            "teacher with 15+ years of experience guiding weekly sits. Tuesdays "
            "7:00–8:30 PM in the McKeeman room. No experience necessary — anyone is "
            "welcome. Free. uuakron.org."
        ),
    },
    # --- Worcester MA Phase 3 ---
    "boundless_way_worcester": {
        "id": "boundless_way_worcester",
        "name": "Boundless Way Zen Temple",
        "url": "https://boundlessway.org",
        "address": "1030 Pleasant Street",
        "city": "Worcester",
        "state": "MA",
        "zip": "01602",
        "lat": 42.2568,
        "lng": -71.8012,
        "neighborhood": "South Worcester",
        "tradition": "zen",
        "description": (
            "Boundless Way Zen Temple (Mugendo-ji) is one of New England's most active "
            "Zen practice centers, in Worcester, MA. Guiding Teachers Melissa Myozen "
            "Blacker Roshi and David Dae An Rynick Roshi blend Soto and Rinzai Zen "
            "lineages. Hybrid in-person + Zoom evening sittings: Monday 7:00–8:30 PM, "
            "Wednesday 7:00–8:00 PM, and Sunday 7:00–8:30 PM. Dharma talks and dokusan "
            "(individual teacher meetings) available regularly. 12–14 sesshins per year. "
            "Member of SZBA and AZTA. All welcome; no experience required. boundlessway.org."
        ),
    },
    "new_england_buddhist_vihara": {
        "id": "new_england_buddhist_vihara",
        "name": "New England Buddhist Vihara",
        "url": "https://www.nebvmc.org",
        "address": "162 Old Upton Road",
        "city": "Grafton",
        "state": "MA",
        "zip": "01519",
        "lat": 42.1993,
        "lng": -71.6748,
        "neighborhood": "Grafton (Worcester metro)",
        "tradition": "theravada",
        "description": (
            "New England Buddhist Vihara and Meditation Center (also known as Boston "
            "Buddhist Vihara) is a Sri Lankan Theravada temple in Grafton, ~10 miles "
            "south of Worcester. Founded 2004 by Ven. Aluthgama Dhammajothi Thero. "
            "Serves 100+ families across New England. Weekly English-language Guided "
            "Meditation and Dharma Talk every Wednesday 7:00–8:30 PM, open to all. "
            "Full moon poya day celebrations monthly. Free. (508) 839-5038. nebvmc.org."
        ),
    },
    # --- El Paso TX Phase 3 ---
    "el_paso_zen_center": {
        "id": "el_paso_zen_center",
        "name": "El Paso Zen Center",
        "url": "https://www.elpasozen.org",
        "address": "2718 N Campbell St",
        "city": "El Paso",
        "state": "TX",
        "zip": "79902",
        "lat": 31.7797,
        "lng": -106.4777,
        "neighborhood": "Central El Paso",
        "tradition": "zen",
        "description": (
            "El Paso Zen Center (Both Sides / No Sides Sangha) is a Soto Zen community "
            "in central El Paso, rooted in the Order of Clear Mind Zen lineage of "
            "Harvey Daiho Hilbert Roshi. Teachers Bobby Kankin Byrd Roshi, Paul Maitra "
            "Shurro Schroder, and Polly Shikan Perez guide a cross-border sangha "
            "serving El Paso and Ciudad Juarez. Sunday service 10:00 AM: hybrid "
            "in-person + Zoom, includes liturgy, two 25-minute zazen periods, kinhin, "
            "and dharma talk with tea (doors open 9:30 AM). Wednesday 6:00-7:00 PM: "
            "silent Just Sitting zazen. Zendo capacity ~12. Free and open to all. "
            "elpasozen.org."
        ),
    },
    "ctbcc_el_paso": {
        "id": "ctbcc_el_paso",
        "name": "Chenrezig Tibetan Buddhist Cultural Center",
        "url": "https://ctbcc.org",
        "address": "2117 E Yandell Dr",
        "city": "El Paso",
        "state": "TX",
        "zip": "79903",
        "lat": 31.7609,
        "lng": -106.4687,
        "neighborhood": "Central El Paso",
        "tradition": "tibetan",
        "description": (
            "Chenrezig Tibetan Buddhist Cultural Center (CTBCC) is a Gelug Tibetan "
            "Buddhist center in El Paso, founded 1989 in the Dalai Lama's tradition. "
            "Non-sectarian and open to practitioners of all backgrounds. Offers multiple "
            "weekly programs: Tuesday 7:00-7:45 AM 'Coming Home' group meditation (Zoom); "
            "Friday 6:30-8:15 PM Dharma en Espanol (in-person); Saturday 10:00-11:30 AM "
            "Sangha Saturdays (in-person, rotating facilitators); Sunday 10:00-10:45 AM "
            "meditation (in-person). Monthly White Tara practice and special teachings. "
            "All classes free; donations welcome. (915) 209-2228. ctbcc.org."
        ),
    },
    "tulsa_zen_center": {
        "id": "tulsa_zen_center",
        "name": "Tulsa Zen Center",
        "url": "https://tulsazencenter.com",
        "address": "5001 S Fulton Ave",
        "city": "Tulsa",
        "state": "OK",
        "zip": "74135",
        "lat": 36.0900,
        "lng": -95.9350,
        "neighborhood": "South Tulsa (All Souls Unitarian Church)",
        "tradition": "zen",
        "description": (
            "Tulsa Zen Center is a lay-led Zen community drawing from both Soto "
            "(Shunryu Suzuki lineage, Patti Mitchell) and Rinzai/Harada-Yasutani "
            "(Michael Mason) traditions. Weekly Sunday morning sit 8:30–10:00 AM at "
            "All Souls Unitarian Church (5001 S Fulton Ave). Newcomers welcome — arrive "
            "8:15 AM for orientation. Includes sitting meditation, walking meditation, "
            "and dharma discussion. Free; donations appreciated. tulsazencenter.com."
        ),
    },
    "tulsa_shambhala": {
        "id": "tulsa_shambhala",
        "name": "Tulsa Shambhala Meditation Group",
        "url": "https://tulsa.shambhala.org",
        "address": "5001 S Fulton Ave",
        "city": "Tulsa",
        "state": "OK",
        "zip": "74135",
        "lat": 36.0900,
        "lng": -95.9350,
        "neighborhood": "South Tulsa (All Souls Unitarian Church)",
        "tradition": "tibetan",
        "description": (
            "Tulsa Shambhala Meditation Group is an affiliate of Shambhala International "
            "(Chogyam Trungpa Rinpoche lineage) offering secular mindfulness and "
            "Tibetan-inspired meditation in Tulsa. Weekly Tuesday Open Meditation "
            "6:30–7:30 PM in-person (Zoom available on 1-hour notice). Monthly events: "
            "1st Sunday Open House 10 AM–noon (meditation instruction + community tea); "
            "2nd Saturday half-day Nyinthun practice 9 AM–1 PM. All welcome. "
            "shambhalatulsa@gmail.com. (918) 694-9233. tulsa.shambhala.org."
        ),
    },
    "tulsa_zen_sangha": {
        "id": "tulsa_zen_sangha",
        "name": "Tulsa Zen Sangha",
        "url": "https://tulsazensangha.wordpress.com",
        "address": "18275 W Hwy 51",
        "city": "Sand Springs",
        "state": "OK",
        "zip": "74063",
        "lat": 36.1396,
        "lng": -96.1096,
        "neighborhood": "Osage Forest of Peace, Sand Springs (west of Tulsa)",
        "tradition": "zen",
        "description": (
            "Tulsa Zen Sangha is a Rinzai/Soto Zen group guided by Helen Cortes, a "
            "teacher in the Maria Kannon Zen Center lineage (Dallas). The sangha meets "
            "monthly at the Osage Forest of Peace retreat center in Sand Springs, about "
            "10 miles west of downtown Tulsa. Third Saturday monthly all-day Zazenkai "
            "6:30 AM–3:30 PM (registration $30). Second Sunday monthly afternoon Forest "
            "Sit 2:30–4:00 PM (free; beginner instruction available). "
            "tulsazensangha.wordpress.com."
        ),
    },
    # ---------------------------------------------------------------------------
    # Syracuse NY Phase 3 (heartbeat 110)
    # ---------------------------------------------------------------------------
    "zen_center_syracuse": {
        "id": "zen_center_syracuse",
        "name": "Zen Center of Syracuse",
        "url": "https://www.zencenterofsyracuse.org",
        "address": "266 W Seneca Turnpike",
        "city": "Syracuse",
        "state": "NY",
        "zip": "13207",
        "lat": 43.0182,
        "lng": -76.1502,
        "neighborhood": "South Valley, Syracuse",
        "tradition": "zen",
        "description": (
            "Zen Center of Syracuse (Hoen-ji) is one of the oldest and most historically "
            "significant Rinzai Zen centers in the United States, founded in 1972 and "
            "affiliated with the Zen Studies Society (Dai Bosatsu Zendo / New York Zendo "
            "Shobo-Ji). Guiding teacher Shinge Roko Sherry Chayat Roshi was the first "
            "American woman to receive Dharma transmission in the Japanese Rinzai school. "
            "Daily zazen Monday–Saturday at 6am. Public evening sits: Tuesdays 6–7pm "
            "'Just Sitting' (two periods of zazen + kinhin), Thursdays 6–8pm (instruction "
            "+ zazen, newcomers especially welcome). Sunday program 9am–noon (chanting, "
            "kinhin, two periods of zazen; dharma talks first Sunday). Sesshins four times "
            "yearly. All sessions also available via Zoom. zencenterofsyracuse.org. "
            "(315) 492-9773."
        ),
    },
    "thekchen_choling_syracuse": {
        "id": "thekchen_choling_syracuse",
        "name": "Thekchen Choling USA — Syracuse Temple",
        "url": "https://thekchencholing.us",
        "address": "109 East Avenue",
        "city": "Minoa",
        "state": "NY",
        "zip": "13116",
        "lat": 43.0748,
        "lng": -76.0066,
        "neighborhood": "Village of Minoa (east of Syracuse)",
        "tradition": "tibetan",
        "description": (
            "Thekchen Choling USA Syracuse Temple is the North American seat of Singha "
            "Namdrol Rinpoche, a Vajrayana Tibetan Buddhist lama. Part of the Thekchen "
            "Choling organization headquartered in Singapore. Located in the Village of "
            "Minoa in the eastern Syracuse metro. Offers weekly Meditation for Beginners "
            "(Tuesdays 7pm), Shantideva discussion groups, Medicine Buddha pujas, and "
            "special retreats and teachings with visiting teachers. All are welcome "
            "regardless of background. thekchencholing.us. tccl.syracuse@gmail.com. "
            "(315) 480-1088."
        ),
    },
    # ---------------------------------------------------------------------------
    # Jacksonville FL Phase 3 (heartbeat 111)
    # ---------------------------------------------------------------------------
    "maitreya_kadampa_jax": {
        "id": "maitreya_kadampa_jax",
        "name": "Maitreya Kadampa Buddhist Center",
        "url": "https://meditationinjacksonville.org",
        "address": "8400 Baymeadows Way Suite 7",
        "city": "Jacksonville",
        "state": "FL",
        "zip": "32256",
        "lat": 30.2089,
        "lng": -81.5839,
        "neighborhood": "Baymeadows",
        "tradition": "tibetan",
        "description": (
            "Maitreya Kadampa Buddhist Center is a New Kadampa Tradition (NKT-IKBU) "
            "Tibetan Buddhist center in the Baymeadows neighborhood of Jacksonville, "
            "led by resident teacher Kadam Carol Lutker. Drop-in classes include Sunday "
            "Meditations for World Peace (10:00–11:15am, in-person), Wednesday General "
            "Program at San Marco Library (5:00–5:40pm), and Thursday General Program "
            "(6:00–7:15pm, in-person with teacher John Jones). All sessions include "
            "guided meditation and Buddhist teachings in the Modern Buddhism tradition. "
            "No experience needed; donations welcome. Special events, retreats, and "
            "empowerments throughout the year. meditationinjacksonville.org. "
            "(904) 648-9994."
        ),
    },
    "great_cloud_sangha_jax": {
        "id": "great_cloud_sangha_jax",
        "name": "Jacksonville Great Cloud Sangha",
        "url": "https://storder.org/portfolio/jacksonsville-soto-zen-group/",
        "address": "7405 Arlington Expressway",
        "city": "Jacksonville",
        "state": "FL",
        "zip": "32211",
        "lat": 30.3292,
        "lng": -81.6076,
        "neighborhood": "Arlington",
        "tradition": "zen",
        "description": (
            "Jacksonville Great Cloud Sangha is a Soto Zen sitting group in the Silent "
            "Thunder Order (Matsuoka Roshi lineage), led by Sensei Ungan Bill Mayhew. "
            "Meets in the Susan B. Anthony Room at the Unitarian Universalist Church "
            "of Jacksonville (7405 Arlington Expressway). Monday Evening Zazen "
            "(7:00–8:30pm): two 25-minute periods of zazen, kinhin, Heart Sutra, and "
            "dharma discussion; newcomers arrive by 6pm for orientation. Saturday Open "
            "Sitting (1:30–3:00pm): open zazen and kinhin; newcomers arrive by 12:30pm. "
            "Both sessions available via Zoom. Drop-in welcome; all levels. Free. "
            "(904) 725-8133. storder.org."
        ),
    },
    "ktc_jacksonville": {
        "id": "ktc_jacksonville",
        "name": "Karma Thegsum Choling Jacksonville",
        "url": "https://ktcjax.org",
        "address": "4168 Herschel St",
        "city": "Jacksonville",
        "state": "FL",
        "zip": "32210",
        "lat": 30.3098,
        "lng": -81.6853,
        "neighborhood": "Murray Hill / Avondale",
        "tradition": "tibetan",
        "description": (
            "Karma Thegsum Choling (KTC) Jacksonville is a Tibetan Buddhist center "
            "in the Karma Kagyu lineage, affiliated with Karma Triyana Dharmachakra "
            "(KTD) — the North American seat of His Holiness Gyalwang Karmapa. "
            "One of the oldest KTC centers in Florida, est. ~1987. Located in the "
            "Murray Hill / Avondale neighborhood at 4168 Herschel St. Saturday "
            "Program: Silent Sitting Meditation (9–10am), Book Study (10–10:30am), "
            "and Chenrezig & Amitabha Sadhana (10:30am–noon; 1st Saturday: Green Tara "
            "Sadhana) — in-person and Zoom. Tuesday Evening: Medicine Buddha Practice "
            "(6–7pm, hybrid) and Buddhism Basics Study Group (7–8pm; 2nd Tuesday: "
            "teachings with Lama Losang via Zoom). Open to all; drop-in welcome. "
            "ktcjax.org."
        ),
    },
    # -----------------------------------------------------------------------
    # Jersey City, NJ (heartbeat 112)
    # -----------------------------------------------------------------------
    "kadampa_jersey_city": {
        "id": "kadampa_jersey_city",
        "name": "Kadampa Meditation Center NYC — Jersey City",
        "url": "https://meditationinnewyork.org/jersey-city-meditation-and-buddhism/",
        "address": "83 Wayne St",
        "city": "Jersey City",
        "state": "NJ",
        "zip": "07302",
        "lat": 40.7183,
        "lng": -74.0450,
        "neighborhood": "Van Vorst Park / Downtown Jersey City (Barrow Mansion)",
        "tradition": "tibetan",
        "description": (
            "Kadampa Meditation Center NYC — Jersey City is a long-running satellite "
            "class of KMC New York City, offering weekly Buddhist meditation and "
            "teachings in the New Kadampa Tradition (NKT). Held at the historic "
            "Barrow Mansion (83 Wayne St), steps from Grove St PATH station in "
            "downtown Jersey City. Teacher: Jessica Rispoli and rotating NKT "
            "teachers. Sunday General Program: Sundays 11:30am–1:00pm (guided "
            "meditation + Buddhist teachings; topic rotates with seasonal series). "
            "$10/class; free for NKT supporting members. "
            "meditationinnewyork.org/jersey-city-meditation-and-buddhism/."
        ),
    },
    "sun_of_awareness_jc": {
        "id": "sun_of_awareness_jc",
        "name": "Sun of Awareness Sangha",
        "url": "https://sunofawareness.wordpress.com/",
        "address": "275 Grove St, 3rd Floor",
        "city": "Jersey City",
        "state": "NJ",
        "zip": "07302",
        "lat": 40.7185,
        "lng": -74.0462,
        "neighborhood": "Downtown Jersey City (Yoga Shunya)",
        "tradition": "zen",
        "description": (
            "Sun of Awareness Sangha is a Plum Village / Thich Nhat Hanh lay sangha "
            "in downtown Jersey City, founded 2009 by Robb Kushner. Affiliated with "
            "the Community of Mindfulness New York Metro network and Blue Cliff "
            "Monastery (Pine Bush, NY). Meets Sundays 9:00–10:30am at Yoga Shunya "
            "(275 Grove St, 3rd floor — enter double doors left of Bar Majestic, "
            "then upstairs). Format: silent or guided sitting meditation, walking "
            "meditation, dharma reading and sharing, closing sit. All welcome; "
            "beginners-friendly. Free ($5–10 donation to Yoga Shunya welcome). "
            "Contact: Robb Kushner, 201-349-4481, robbkushner@gmail.com. "
            "sunofawareness.wordpress.com."
        ),
    },
    # -----------------------------------------------------------------------
    # Western Massachusetts / Pioneer Valley (heartbeat 114)
    # -----------------------------------------------------------------------
    "insight_wma": {
        "id": "insight_wma",
        "name": "Insight Meditation Western MA",
        "url": "https://insightwma.org",
        "address": "116 Pleasant Street, Suite 242",
        "city": "Easthampton",
        "state": "MA",
        "zip": "01027",
        "lat": 42.2669,
        "lng": -72.6697,
        "neighborhood": "Eastworks Mill Building, Easthampton",
        "tradition": "theravada",
        "description": (
            "Insight Meditation Western MA (IWM) is a non-residential urban dharma "
            "center in the Theravada / Insight Meditation tradition, located in the "
            "Eastworks mill building in Easthampton, MA. Guiding Teacher Emerita: "
            "Rebecca Bradshaw; active teaching team includes Jaya Karlson and others. "
            "Weekly programs include Saturday Sangha (8:45–10am in-person, newcomer-"
            "friendly), Tuesday Sangha (5:30–7pm in-person, sitting + dharma talk), "
            "and affinity groups (BIPOC, Queer & Trans, Elders). Classes, half-day "
            "and one-day retreats year-round. (413) 527-0388. insightwma.org."
        ),
    },
    "pioneer_valley_shambhala": {
        "id": "pioneer_valley_shambhala",
        "name": "Pioneer Valley Shambhala Meditation Center",
        "url": "https://pioneervalley.shambhala.org",
        "address": "191 Main Street, 3rd Floor",
        "city": "Northampton",
        "state": "MA",
        "zip": "01060",
        "lat": 42.3229,
        "lng": -72.6414,
        "neighborhood": "Downtown Northampton",
        "tradition": "tibetan",
        "description": (
            "Pioneer Valley Shambhala Meditation Center is one of western New England's "
            "most established Tibetan Buddhist centers, on the 3rd floor of 191 Main "
            "Street in downtown Northampton (elevator available). Shambhala "
            "International / Chogyam Trungpa Rinpoche lineage. Two weekly open drop-in "
            "sittings: Monday 6:30–8pm and Thursday 7–8:30pm — sitting meditation, "
            "optional instruction, and community. Shambhala Training weekends, "
            "meditation courses, Heart of Recovery, and programs for younger adults "
            "throughout the year. (413) 585-9848. pioneervalley.shambhala.org."
        ),
    },
    "oxbow_zen": {
        "id": "oxbow_zen",
        "name": "Oxbow Zen",
        "url": "https://oxbowzen.org",
        "address": "129 Main Street (enter from Center Street)",
        "city": "Northampton",
        "state": "MA",
        "zip": "01060",
        "lat": 42.3257,
        "lng": -72.6397,
        "neighborhood": "Downtown Northampton (First Churches)",
        "tradition": "zen",
        "description": (
            "Oxbow Zen is a Northampton sitting community in the Village Zendo lineage "
            "(Roshi Enkyo O'Hara, New York). Meets upstairs in the First Churches of "
            "Northampton building — enter from Center Street behind the garden (be "
            "seated by 7:55am for Sunday, by 5:25pm for Thursday). Sunday Morning "
            "Zazen (8–9:30am): two 30-min sits, kinhin, chanting service; 3rd Sunday "
            "adds a dharma study group. Thursday Evening Zazen (5:30–6:40pm): two "
            "rounds of zazen and kinhin. All experience levels welcome. Online option "
            "available. Zazenkai (all-day sits) offered seasonally. oxbowzen.org."
        ),
    },
    "boundless_way_northampton": {
        "id": "boundless_way_northampton",
        "name": "Boundless Way Zen — Northampton",
        "url": "https://boundlessway.org",
        "address": "220 Main Street",
        "city": "Northampton",
        "state": "MA",
        "zip": "01060",
        "lat": 42.3234,
        "lng": -72.6362,
        "neighborhood": "Downtown Northampton (Unitarian Society)",
        "tradition": "zen",
        "description": (
            "Boundless Way Zen — Northampton is a free, drop-in Zen sitting group "
            "affiliated with Boundless Way Zen Temple (Worcester, MA). Meets in the "
            "Parlor of the Unitarian Society of Northampton & Florence, 220 Main "
            "Street (enter via the side door near the back, up a half-flight of "
            "stairs). Wednesday evenings 7:30–8:30pm: brief chanting, two 25-minute "
            "zazen periods, walking meditation; 1st and 3rd Wednesdays include a "
            "dharma talk. Boundless Way blends Soto and Rinzai Zen (James Ishmael "
            "Ford Roshi lineage). No experience required; all welcome. Free. "
            "northamptonzen.org / boundlessway.org."
        ),
    },
    "winding_path_temple": {
        "name": "Winding Path Temple",
        "url": "https://windingpathtemple.org",
        "address": "36 Marengo Park",
        "city": "Springfield",
        "state": "MA",
        "zip": "01108",
        "lat": 42.094,
        "lng": -72.550,
        "neighborhood": "East Forest Park, Springfield",
        "tradition": "other",
        "description": (
            "Winding Path Temple (formerly Nagado Buddhist Sangha, founded 2011) is the "
            "only Buddhist center offering regular public hybrid sits directly in "
            "Springfield, MA. Tendai Buddhism — Japanese Mahayana — affiliated with the "
            "Tendai Buddhist Institute in East Chatham, NY. Monday evenings 6:00–7:45pm: "
            "hybrid in-person at 36 Marengo Park (off Belmont Ave, East Forest Park) + "
            "Zoom. Format: 30-min dharma talk or group discussion followed by the Tendai "
            "Daily Service and two periods of sitting meditation. Topics rotate weekly: "
            "Lotus Sutra Study, Buddhism in Daily Life, Sangha Community Night, and "
            "History & Philosophy of Buddhism. 1st and 3rd Mondays include a newcomer "
            "orientation 6:00–6:30pm. Occasional Day of Practice retreats and ceremonies. "
            "All backgrounds welcome. windingpathtemple.org."
        ),
    },
    "hopping_tree_sangha": {
        "name": "Hopping Tree Sangha",
        "url": "https://hoppingtreesangha.com",
        "address": "Kellogg Avenue (Yoga Center above Rao's Cafe)",
        "city": "Amherst",
        "state": "MA",
        "zip": "01002",
        "lat": 42.374,
        "lng": -72.520,
        "neighborhood": "Downtown Amherst",
        "tradition": "other",
        "description": (
            "Hopping Tree Sangha is a Plum Village / Thich Nhat Hanh sitting community "
            "meeting in Amherst, MA — the closest Plum Village group to the Springfield "
            "metro. Wednesday mornings 7:00–8:00am in-person at the Yoga Center above "
            "Rao's Cafe, Kellogg Avenue, Amherst. Practice includes sitting meditation "
            "and walking meditation in the TNH tradition. The 1st Wednesday of each month "
            "includes recitation of the 5 Mindfulness Trainings. Drop-in welcome; "
            "suggested donation $5/week. (413) 256-4516. hoppingtreesangha.com."
        ),
    },
    "green_river_zen": {
        "name": "Green River Zen Center",
        "url": "https://www.greenriverzen.org",
        "address": "595B River Road (Windhorse Hill Retreat Center)",
        "city": "South Deerfield",
        "state": "MA",
        "zip": "01373",
        "lat": 42.4774,
        "lng": -72.5996,
        "neighborhood": "Windhorse Hill, South Deerfield",
        "tradition": "zen",
        "description": (
            "Green River Zen Center is a Soto Zen community in the Pioneer Valley / "
            "Franklin County area of western Massachusetts, meeting at Windhorse Hill "
            "Retreat Center (595B River Road, South Deerfield). Founded by Roshi Eve "
            "Myonen Marko; current teachers include Senseis Tom Daijo Redden, Suzanne "
            "Shunryo Webber, Sally Sonen Kealy, John Kealy, and John Genyo Sprague. "
            "Saturday Morning Zazen (8:30–10am): hybrid in-person + Zoom — sitting "
            "meditation and service. Also offers weekday morning Zoom sits (Mon–Fri "
            "6–7am) and Tuesday evening Zoom (6–7:30pm: sitting + dharma reflection). "
            "Sesshins and one-day retreats throughout the year. Free and open to the "
            "public. greenriverzen.org."
        ),
    },
    "portland_shambhala_me": {
        "name": "Portland Shambhala Meditation Center",
        "url": "https://portland.shambhala.org",
        "address": "81 Oak Street",
        "city": "Portland",
        "state": "ME",
        "zip": "04101",
        "lat": 43.6570,
        "lng": -70.2578,
        "neighborhood": "West End, Portland",
        "tradition": "tibetan",
        "description": (
            "Portland Shambhala Meditation Center is Maine's Shambhala community, "
            "practicing in the Chögyam Trungpa Rinpoche lineage. Located at 81 Oak "
            "Street in Portland's West End. Weekly programs include Tuesday Evening "
            "Meditation (7–8:30pm), Sunday Community Meditation (9–10am), and 3rd "
            "Saturday Open Community Meditation (9–11:30am). Shambhala Training, "
            "Poetry Pocket evenings, and dharma talks offered throughout the year. "
            "portland.shambhala.org."
        ),
    },
    "nagaloka_portland": {
        "name": "Nagaloka Buddhist Center",
        "url": "https://www.nagalokabuddhistcenter.org",
        "address": "1 Forest Avenue, 2nd Floor",
        "city": "Portland",
        "state": "ME",
        "zip": "04101",
        "lat": 43.6573,
        "lng": -70.2603,
        "neighborhood": "Downtown Portland",
        "tradition": "other",
        "description": (
            "Nagaloka Buddhist Center is part of the Triratna Buddhist Community — "
            "a worldwide movement (formerly Friends of the Western Buddhist Order) "
            "founded by Sangharakshita, emphasizing lay practice and accessible "
            "dharma. Located on the 2nd floor of 1 Forest Avenue in downtown Portland. "
            "Founded in 2002. Sunday Morning Meditation (8:30–10am in-person) and "
            "Monday Night Meditation (6:30–8pm in-person). Wednesday Sangha Nights "
            "on Zoom (6:30–8pm). All backgrounds welcome; no experience needed. "
            "(207) 774-1545. nagalokabuddhistcenter.org."
        ),
    },
    "open_door_portland": {
        "name": "Open Door Meditation Community",
        "url": "https://www.opendoorportland.org",
        "address": "160 Presumpscot Street, Unit 2D",
        "city": "Portland",
        "state": "ME",
        "zip": "04103",
        "lat": 43.6770,
        "lng": -70.2495,
        "neighborhood": "East Deering, Portland",
        "tradition": "theravada",
        "description": (
            "Open Door Meditation Community is southern Maine's Insight Meditation "
            "sangha — a welcoming, inclusive community in the Theravada/Vipassana "
            "tradition. In-person: Sunday Community Sit (9–10am) and Wednesday "
            "Evening Meditation (5:30–6:45pm) at 160 Presumpscot Street, Unit 2D. "
            "Also Zoom: Tuesday evening (6:30–8pm) and daily early morning (6–6:45am). "
            "Daylong retreats, BIPOC Circle, Sutta Study, and Yoga programming "
            "offered. Dharma teachers: Amy Bird, Susa Talan, Lynn Teo, Adam Pepi. "
            "Sliding-scale dana. opendoorportland.org."
        ),
    },
    "vajra_vidya_portland": {
        "name": "Vajra Vidya Portland",
        "url": "https://portlandmainebuddhism.org",
        "address": "159 State Street",
        "city": "Portland",
        "state": "ME",
        "zip": "04101",
        "lat": 43.6631,
        "lng": -70.2640,
        "neighborhood": "West End, Portland",
        "tradition": "tibetan",
        "description": (
            "Vajra Vidya Portland is a Tibetan Buddhist center in the Karma Kagyu "
            "lineage, founded by Khenchen Thrangu Rinpoche, at 159 State Street in "
            "Portland's West End. The Sunday Morning Open Meditation (9–10am) is "
            "open to everyone — includes sitting meditation, prayers in English, and "
            "tea. Advanced study groups meet Monday evenings (6:30–8pm) and Wednesday "
            "evenings (6:30–8:15pm, for those who have taken refuge). Medicine Buddha "
            "practice 1st Tuesday 9am and 3rd Sunday 10am. "
            "portlandmainebuddhism.org."
        ),
    },
    "peaceful_harbor_sangha_me": {
        "name": "Peaceful Harbor Sangha",
        "url": "https://www.peacefulharborsangha.org",
        "address": "160 Presumpscot Street",
        "city": "Portland",
        "state": "ME",
        "zip": "04103",
        "lat": 43.6770,
        "lng": -70.2495,
        "neighborhood": "East Deering, Portland",
        "tradition": "other",
        "description": (
            "Peaceful Harbor Sangha is a Plum Village / Thich Nhat Hanh lay community "
            "in Portland, Maine, meeting Sunday evenings 6:30–8pm at 160 Presumpscot "
            "Street. Practice includes sitting and walking meditation in the TNH "
            "tradition, emphasizing understanding and loving-kindness. All backgrounds "
            "welcome. Contact: Peter Eglinton, peglinton@protonmail.com. "
            "peacefulharborsangha.org."
        ),
    },
    # ── Sioux Falls, SD — Phase 3 (heartbeat 118) ─────────────────────────────
    "chua_ky_vien": {
        "name": "Chua Ky Vien",
        "url": "https://chuakyvien.wordpress.com",
        "address": "2601 S Marion Rd",
        "city": "Sioux Falls",
        "state": "SD",
        "zip": "57106",
        "lat": 43.5003,
        "lng": -96.7654,
        "neighborhood": "South Sioux Falls",
        "tradition": "other",
        "description": (
            "Chua Ky Vien (Wonderful Garden Buddhist Meditation Center) is a "
            "Vietnamese Mahayana Buddhist temple at 2601 S Marion Rd in Sioux Falls, "
            "SD. Founded in December 2013, the center holds Sunday services from "
            "10:00am to 1:00pm, including chanting, prayers, seated and walking "
            "meditation, and dharma talks in English. Abbot: Venerable Thich Minh "
            "Tong. All backgrounds welcome; dana-based. Daily hours 9am–9pm. "
            "thichminhdieu@gmail.com."
        ),
    },
    # ── Rapid City, SD — Phase 3 (heartbeat 118) ──────────────────────────────
    "laughing_teabowl_zendo": {
        "name": "Laughing Teabowl Zendo",
        "url": None,
        "address": "3326 Harmony Lane",
        "city": "Rapid City",
        "state": "SD",
        "zip": "57702",
        "lat": 44.0720,
        "lng": -103.2590,
        "neighborhood": "Rapid City",
        "tradition": "zen",
        "description": (
            "Laughing Teabowl Zendo is a Soto Zen practice community at 3326 Harmony "
            "Lane, Rapid City SD. Regular sitting schedule: Tuesday evenings 7:00–9:00pm "
            "(zazen + dharma discussion) and Sunday mornings 9:00–10:30am (zazen + "
            "dokusan). Lay-led sangha in the Black Hills region. Open to all; drop-in "
            "welcome. Contact: (605) 341-6378."
        ),
    },
    "mother_of_wisdom_rapid_city": {
        "name": "Mother of Wisdom Sangha",
        "url": None,
        "address": "907 Columbus Street",
        "city": "Rapid City",
        "state": "SD",
        "zip": "57701",
        "lat": 44.0810,
        "lng": -103.2270,
        "neighborhood": "Rapid City",
        "tradition": "tibetan",
        "description": (
            "Mother of Wisdom Sangha is a Tibetan Vajrayana Buddhist community at "
            "907 Columbus Street in Rapid City, SD, near the Black Hills. "
            "Contact: (605) 341-2404 for current schedule and practice information."
        ),
    },
    # ── New Hampshire — Phase 3 (heartbeat 119) ────────────────────────────────
    "aryaloka": {
        "name": "Aryaloka Buddhist Center",
        "url": "https://www.aryaloka.org",
        "address": "14 Heartwood Circle",
        "city": "Newmarket",
        "state": "NH",
        "zip": "03857",
        "lat": 43.0794,
        "lng": -70.9431,
        "neighborhood": "Newmarket, NH Seacoast",
        "tradition": "other",
        "description": (
            "Aryaloka Buddhist Center is the flagship Triratna Buddhist Community "
            "center for New England, at 14 Heartwood Circle, Newmarket NH. Triratna "
            "(formerly Friends of the Western Buddhist Order) was founded by "
            "Sangharakshita and emphasizes lay practice across all major Buddhist "
            "traditions. Tuesday Friends' Evenings (6:45–8:45pm): weekly public sit "
            "with guided meditation, dharma discussion, and community tea. Also hosts "
            "retreats, meditation courses, and full-moon pujas. Residential retreat "
            "center on-site. (603) 659-5456. aryaloka.org."
        ),
    },
    "portsmouth_buddhist_center": {
        "name": "Portsmouth Buddhist Center",
        "url": "https://www.portsmouthbuddhistcenter.com",
        "address": "875 Islington Street",
        "city": "Portsmouth",
        "state": "NH",
        "zip": "03801",
        "lat": 43.0717,
        "lng": -70.7861,
        "neighborhood": "Portsmouth Seacoast",
        "tradition": "other",
        "description": (
            "Portsmouth Buddhist Center is a Triratna Buddhist Community presence on "
            "the NH seacoast, sister center to Aryaloka (Newmarket). Located at "
            "875 Islington Street (Gateway Taiji Studio), Portsmouth NH. Sunday "
            "Gathering (10:00–11:45am): guided meditation, dharma talk, and open "
            "discussion — hybrid in-person + Zoom. All backgrounds welcome; drop-in. "
            "Founded ~2015. (603) 617-2285. portsmouthbuddhistcenter.com."
        ),
    },
    "monadnock_mindfulness": {
        "name": "Monadnock Mindfulness Practice Center",
        "url": "https://mindfulnesskeene.org",
        "address": "103 Roxbury Street, Suite 301",
        "city": "Keene",
        "state": "NH",
        "zip": "03431",
        "lat": 42.9367,
        "lng": -72.2787,
        "neighborhood": "Downtown Keene",
        "tradition": "other",
        "description": (
            "Monadnock Mindfulness Practice Center is NH's most active meditation "
            "center at 103 Roxbury Street Suite 301, Keene NH. Founded 2002; "
            "~1,200 participants annually. Four weekly sits: Monday Evening "
            "(6:30–7:30pm, hybrid), Wednesday Evening (6:00–7:30pm, Plum Village "
            "tradition, in-person), Thursday Morning (8:00–9:00am, in-person), "
            "Friday Meditation & Movement (5:30–6:30pm, hybrid). All by donation. "
            "(603) 876-9318. mindfulnesskeene.org."
        ),
    },
    "valley_insight_nh": {
        "name": "Valley Insight Meditation Society",
        "url": "https://valleyinsight.org",
        "address": "14 Green Street",
        "city": "Lebanon",
        "state": "NH",
        "zip": "03766",
        "lat": 43.6424,
        "lng": -72.2524,
        "neighborhood": "Lebanon, Upper Valley NH",
        "tradition": "theravada",
        "description": (
            "Valley Insight Meditation Society serves the Upper Valley (Hanover NH / "
            "Lebanon NH / Norwich VT) with Theravada / Vipassana practice aligned with "
            "IMS and Spirit Rock. Thursday Sit (11:00am–12:30pm) at 14 Green Street, "
            "Lebanon NH — teacher-led, hybrid in-person + Zoom. Monday and Tuesday "
            "sits (5:30pm) are mainly Zoom with monthly in-person. Open to all; "
            "dana-based. (802) 649-7085. valleyinsight.org."
        ),
    },
    "oxbow_zen_nh": {
        "name": "Oxbow Zen Sangha",
        "url": "https://oxbowzen.org",
        "address": "11 Oxbow Pond Road",
        "city": "Canterbury",
        "state": "NH",
        "zip": "03224",
        "lat": 43.3647,
        "lng": -71.5656,
        "neighborhood": "Canterbury, NH (north of Concord)",
        "tradition": "zen",
        "description": (
            "Oxbow Zen Sangha is a Mahayana Zen community affiliated with Vermont "
            "Zen Center (Kapleau / Kjolhede lineage) in rural Canterbury, NH, ~15 min "
            "north of Concord. Sunday Morning Practice (8:00–9:30am): zazen, kinhin, "
            "liturgy, and dharma discussion. Thursday Evening Zazen (5:30–6:40pm). "
            "Both in-person; all levels welcome; drop-in. "
            "oxbowzensangha@gmail.com. oxbowzen.org."
        ),
    },
    "nashua_buddhist_meditation": {
        "name": "Nashua Buddhist Meditation Group",
        "url": "https://nashuameditator.org",
        "address": "58 Lowell Street",
        "city": "Nashua",
        "state": "NH",
        "zip": "03061",
        "lat": 42.7609,
        "lng": -71.4673,
        "neighborhood": "Downtown Nashua",
        "tradition": "tibetan",
        "description": (
            "Nashua Buddhist Meditation Group meets weekly at the Unitarian Universalist "
            "Church of Nashua (58 Lowell Street). Shambhala lineage, shamatha practice. "
            "Wednesday Evening Sit (7:00–8:00pm): alternates between a full hour of "
            "silent sitting and a session with a talk plus meditation. All silent "
            "meditation traditions welcome. Free instruction available. "
            "meditatenashua@gmail.com. nashuameditator.org."
        ),
    },
    "wonderwell_mountain_refuge": {
        "name": "Wonderwell Mountain Refuge",
        "url": "https://naturaldharma.org/wonderwell-mountain-refuge/",
        "address": "253 Philbrick Hill Road",
        "city": "Springfield",
        "state": "NH",
        "zip": "03284",
        "lat": 43.4747,
        "lng": -72.0043,
        "neighborhood": "Springfield, NH (Lake Sunapee region)",
        "tradition": "tibetan",
        "description": (
            "Wonderwell Mountain Refuge (Natural Dharma Fellowship) is a residential "
            "retreat center in Springfield, NH, led by Lama Willa Blythe Baker (Kagyu "
            "lineage, authorized by Kalu Rinpoche + Lama Norlha Rinpoche). Wednesdays "
            "@ Wonderwell (6:00–7:30pm ET): weekly in-person guided meditation and "
            "teachings. Dharma Sundays (10:00am–noon ET): hybrid in-person + online. "
            "Also offers multi-day residential retreats throughout the year. "
            "(603) 763-0204. naturaldharma.org."
        ),
    },
    "granite_state_sangha": {
        "name": "Granite State Sangha",
        "url": "https://www.granitestatesangha.com",
        "address": "Concord, NH",
        "city": "Concord",
        "state": "NH",
        "zip": "03301",
        "lat": 43.2081,
        "lng": -71.5376,
        "neighborhood": "Concord, NH",
        "tradition": "tibetan",
        "description": (
            "Granite State Sangha is a Concord-area Tibetan Buddhist practice group "
            "(Nyingma / Kagyu traditions). Sunday Morning Practice (9:00–10:00am ET) "
            "via Zoom: weekly guided meditation open to all. Lama Rod Owens joins "
            "monthly. Monthly in-person sessions also offered. "
            "facebook.com/GraniteStateSangha."
        ),
    },
    # Wyoming
    "teton_sangha": {
        "name": "Teton Sangha",
        "url": "https://www.tetonsangha.org",
        "address": "150 E Hansen Ave",
        "city": "Jackson",
        "state": "WY",
        "zip": "83001",
        "lat": 43.4799,
        "lng": -110.7626,
        "neighborhood": "Jackson (Jackson Hole)",
        "tradition": "theravada",
        "description": (
            "Teton Sangha is a Vipassana / Theravada practice community in Jackson, WY, "
            "in the Spirit Rock / IMS lineage. Weekly sit at HOME YOGA (150 E Hansen Ave): "
            "Monday evenings 7:00–8:00pm. 1st and 3rd Mondays include a dharma talk and "
            "discussion; other Mondays are 30 minutes of silent sitting. Annual fall "
            "multi-day retreat. Free / dana. Drop-in welcome. tetonsangha.org."
        ),
    },
    "snowflake_sangha_jackson": {
        "name": "Snowflake Sangha",
        "url": "https://www.snowflakesangha.org",
        "address": "170 N Glenwood St",
        "city": "Jackson",
        "state": "WY",
        "zip": "83001",
        "lat": 43.4789,
        "lng": -110.7638,
        "neighborhood": "Jackson (Jackson Hole)",
        "tradition": "zen",
        "description": (
            "Snowflake Sangha is a Plum Village / Thich Nhat Hanh lineage community "
            "in Jackson, WY. Weekly sit at Hansen Hall, St. John's Episcopal Church "
            "(170 N Glenwood St): Thursday evenings 6:00–7:00pm. Practice includes "
            "sitting and walking meditation plus reading and discussion. Free, open to "
            "all. snowflakesangha.org."
        ),
    },
    "heruka_kadampa_laramie": {
        "name": "Heruka Kadampa Meditation Center — Laramie",
        "url": "https://www.meditateinfortcollins.org/laramie/",
        "address": "310 S 8th St",
        "city": "Laramie",
        "state": "WY",
        "zip": "82070",
        "lat": 41.3081,
        "lng": -105.5917,
        "neighborhood": "Downtown Laramie",
        "tradition": "tibetan",
        "description": (
            "Heruka Kadampa Meditation Center (NKT) — Laramie satellite. Free meditations "
            "at the Albany County Public Library (310 S 8th St, Large Meeting Room): "
            "Tuesday afternoons 3:00–4:00pm. Instructor Kerrin Perniciaro from the main "
            "Fort Collins center. No experience required; beginners welcome. Free. "
            "(970) 798-0090. meditateinfortcollins.org/laramie/."
        ),
    },
    "uu_casper_meditation": {
        "name": "UU Casper Buddhist Meditation",
        "url": "https://uucasper.org",
        "address": "1040 W 15th St",
        "city": "Casper",
        "state": "WY",
        "zip": "82604",
        "lat": 42.8609,
        "lng": -106.3421,
        "neighborhood": "Casper",
        "tradition": "theravada",
        "description": (
            "Buddhist-led meditation at the Unitarian Universalist Community of Casper "
            "Sanctuary (1040 W 15th St). Friday evenings 6:00–7:00pm: one hour of sitting "
            "and walking meditation, led by Stuart Mackenzie (Buddhist). Beginners welcome; "
            "free and open to all. uucasper.org."
        ),
    },
    # ---- Delaware ----
    "dvzc": {
        "name": "Delaware Valley Zen Center",
        "url": "https://dvzc.com",
        "address": "300 E Main St",
        "city": "Newark",
        "state": "DE",
        "zip": "19711",
        "lat": 39.6837,
        "lng": -75.7497,
        "neighborhood": "Downtown Newark",
        "tradition": "zen",
        "description": (
            "Delaware Valley Zen Center (DVZC) is a Kwan Um School of Zen center in Newark, DE, "
            "founded in 1999. Guiding teacher: Zen Master Tang Gong (José Ramírez). Weekly Wednesday "
            "sit at New Ark United Church of Christ (300 E Main St): 6:30–8:00pm, with chanting, "
            "two 25-minute sitting periods, and walking meditation. 3rd Wednesday includes kong-an "
            "interviews; 4th Wednesday offers newcomer instruction at 5:30pm. Quarterly retreats. "
            "Free, drop-in welcome. DVZCinfo@gmail.com | (302) 533-8819. dvzc.com."
        ),
    },
    "imc_lewes": {
        "name": "Insight Meditation Community of Lewes",
        "url": "https://imc-lewes.org",
        "address": "211 Mulberry St",
        "city": "Lewes",
        "state": "DE",
        "zip": "19958",
        "lat": 38.7748,
        "lng": -75.1397,
        "neighborhood": "Lewes (Sussex County)",
        "tradition": "theravada",
        "description": (
            "Insight Meditation Community of Lewes (IMC-Lewes) is a Vipassana / Insight Meditation "
            "community on Delaware's coast, in the Theravada tradition. Weekly Monday practice at "
            "St. Peter's Community Hall (211 Mulberry St): 2nd and 4th Mondays 4:00–5:30pm hybrid "
            "in-person + Zoom; 1st and 3rd Mondays 5pm Dharma Study Group. Periodic daylong retreats "
            "and dharma talks. Free, open to all. info@imc-lewes.org. imc-lewes.org."
        ),
    },
    "open_heart_zen_wilmington": {
        "name": "Open Heart Zen Sangha",
        "url": "https://www.openheartzen.org",
        "address": "730 Halstead Rd",
        "city": "Wilmington",
        "state": "DE",
        "zip": "19803",
        "lat": 39.7447,
        "lng": -75.5597,
        "neighborhood": "Sharpley / North Wilmington",
        "tradition": "zen",
        "description": (
            "Open Heart Zen Sangha is an independent lay Zen community in the Wilmington, DE area, "
            "founded in 2010 at First Unitarian Church (730 Halstead Rd, Sharpley). Currently "
            "practicing online via Zoom. Wednesday evenings 7:00–8:30pm: zazen + dharma talk + "
            "discussion. Monthly open discussion on the last Wednesday. Contact "
            "openheartzen@gmail.com for the Zoom link. openheartzen.org."
        ),
    },
    # ---- West Virginia ----
    "bhavana_society": {
        "name": "Bhāvanā Society",
        "url": "https://bhavanasociety.org",
        "address": "97 Meditation Trail",
        "city": "High View",
        "state": "WV",
        "zip": "26808",
        "lat": 39.1740,
        "lng": -78.5780,
        "neighborhood": "Hardy County (Appalachian Mountains)",
        "tradition": "theravada",
        "description": (
            "Bhāvanā Society is a Theravāda Buddhist forest monastery in the Appalachian "
            "Mountains of West Virginia, founded in 1985 by Bhante Henepola Gunaratana "
            "(author of 'Mindfulness in Plain English'). One of the most significant "
            "Theravada retreat centers in North America. Located at 97 Meditation Trail, "
            "High View WV 26808 (Hardy County, ~2.5 hours from Washington DC). Offers "
            "year-round residential retreats (free / dana-based), day-long sittings, "
            "Vesak celebrations, and other community events. No regular drop-in weekly "
            "sits; advance registration required for retreats. bhavanasociety.org."
        ),
    },
    "morgantown_buddhist_meditation": {
        "name": "Morgantown Buddhist Meditation Group",
        "url": "https://morgantownbuddhism.wixsite.com/morgantownmeditation",
        "address": "429 Warrick St",
        "city": "Morgantown",
        "state": "WV",
        "zip": "26505",
        "lat": 39.6355,
        "lng": -79.9557,
        "neighborhood": "WVU Area",
        "tradition": "zen",
        "description": (
            "Morgantown Buddhist Meditation Group serves the Morgantown WV / WVU community "
            "with two lineages: Korean Zen under Pahok Jon Reed (Kwan Um lineage) and "
            "Kagyu/Nyingma Tibetan Buddhism under Bhaddaka Rodger Dotson (Traleg Rinpoche "
            "lineage). Wednesday Evening Practice (5:45–6:45pm) and 3rd Saturday Half-Day "
            "Retreats (9:00am–noon) at Unitarian Universalist Fellowship (429 Warrick St). "
            "Thursday Study Group (7:00–8:30pm) at Friends Meeting House, 648 E. Brockway. "
            "Drop-in welcome; free. morgantownbuddhism.wixsite.com."
        ),
    },
    "mindfulness_tree_charleston": {
        "name": "The Mindfulness Tree",
        "url": "https://themindfulnesstree.life",
        "address": "1600 Kanawha Blvd E",
        "city": "Charleston",
        "state": "WV",
        "zip": "25311",
        "lat": 38.3493,
        "lng": -81.6224,
        "neighborhood": "Kanawha City",
        "tradition": "zen",
        "description": (
            "The Mindfulness Tree is a Plum Village / Thich Nhat Hanh tradition community "
            "in Charleston, WV (Kanawha City). Weekly sit at Trinity Evangelical Lutheran "
            "Church (1600 Kanawha Blvd E): Tuesdays 10:00–11:00am, in-person and online "
            "via Zoom. Format includes seated meditation, walking meditation, dharma talk, "
            "and dharma sharing. Free and open to all. themindfulnesstree.life."
        ),
    },
    # -----------------------------------------------------------------------
    # Connecticut expansion — Phase 3 (heartbeat 124)
    # -----------------------------------------------------------------------
    "white_lotus_haven_zen": {
        "name": "White Lotus Haven Zen",
        "url": "https://wlhz.org",
        "address": "50 Depot Street",
        "city": "Collinsville",
        "state": "CT",
        "zip": "06022",
        "lat": 41.8138,
        "lng": -72.9208,
        "neighborhood": "Collinsville (Canton, Hartford County)",
        "tradition": "zen",
        "description": (
            "White Lotus Haven Zen is a Korean Seon (Zen) Buddhist center in Collinsville, "
            "CT, housed in the historic Axe Factory building at 50 Depot Street. Abbot "
            "Venerable Shim Bo leads the community in the Korean Seon tradition. Weekly "
            "Sunday Zen Practice Service: 9:00–11:00am (arrive 8:30am for newcomer "
            "introduction to forms including chanting, bowing, sitting, and walking "
            "meditation). Also seasonal Wednesday Morning Meditation (10:30–11:30am, "
            "fall/winter). Donation basis; open to all. wlhz.org."
        ),
    },
    "diamond_way_naugatuck": {
        "name": "Diamond Way Buddhist Center Connecticut",
        "url": "https://www.diamondway.org/connecticut/",
        "address": "69 Village Circle",
        "city": "Naugatuck",
        "state": "CT",
        "zip": "06770",
        "lat": 41.4895,
        "lng": -73.0529,
        "neighborhood": "Naugatuck (New Haven County)",
        "tradition": "tibetan",
        "description": (
            "Diamond Way Buddhist Center Connecticut is part of the international Diamond "
            "Way network of nearly 300 Buddhist centers worldwide, in the Karma Kagyu "
            "lineage of Tibetan Buddhism under Lama Ole Nydahl. Located at 69 Village "
            "Circle in Naugatuck (New Haven County). Weekly Saturday Evening program: "
            "group meditation, Dharma study, and open discussions. Open to all; no "
            "experience required. Phone: (203) 729-5779. diamondway.org/connecticut/."
        ),
    },
    "harmony_sangha_easton": {
        "name": "Harmony Sangha",
        "url": "https://harmonysangha.org",
        "address": "59 Church Road",
        "city": "Easton",
        "state": "CT",
        "zip": "06612",
        "lat": 41.2545,
        "lng": -73.3022,
        "neighborhood": "Easton (Fairfield County)",
        "tradition": "zen",
        "description": (
            "Harmony Sangha is a Connecticut Community of Mindful Living in the Plum "
            "Village tradition of Thich Nhat Hanh, led by Bruce Nichols. The sangha "
            "meets in-person on the Third Thursday of each month at 7:00pm at Christ "
            "Church (Episcopal), 59 Church Rd, Easton CT 06612 (Fairfield County). "
            "Additional Zoom gatherings occur Tuesday and Thursday evenings at 7pm and "
            "weekday mornings at 7am. Free; open to all. Contact (203) 242-6713. "
            "harmonysangha.org."
        ),
    },
    # Connecticut expansion — Phase 3 (heartbeat 126)
    # -----------------------------------------------------------------------
    "moon_on_water": {
        "name": "Moon On Water Meditation Group",
        "url": "http://www.moononwater.org",
        "address": "14 Bostwick Street",
        "city": "Lakeville",
        "state": "CT",
        "zip": "06039",
        "lat": 41.9507,
        "lng": -73.4303,
        "neighborhood": "Lakeville (Litchfield County)",
        "tradition": "tibetan",
        "description": (
            "Moon On Water Meditation Group is a Tibetan Dzogchen practice community "
            "in Lakeville, Connecticut, affiliated with Rangrig Yeshe under the "
            "spiritual direction of Shyalpa Rinpoche. The group meets Monday evenings "
            "at 14 Bostwick Street in Lakeville (Litchfield County). RSVP is required "
            "before your first visit — contact (860) 307-3666 or "
            "dancingmoon1@gmail.com. No fee; donations welcomed. moononwater.org."
        ),
    },
    # Connecticut expansion — Phase 3 (heartbeat 125)
    # -----------------------------------------------------------------------
    "woodbury_sangha": {
        "name": "Woodbury Sangha",
        "url": "https://www.woodburysangha.org",
        "address": "122 South Pomperaug Avenue",
        "city": "Woodbury",
        "state": "CT",
        "zip": "06798",
        "lat": 41.5490,
        "lng": -73.2096,
        "neighborhood": "Woodbury (Litchfield County)",
        "tradition": "zen",
        "description": (
            "Woodbury Sangha is a Plum Village community in the tradition of Thich Nhat "
            "Hanh, affiliated with the Order of Interbeing. The sangha meets weekly on "
            "Wednesdays at 7:00pm at MUUS (Mattatuck Unitarian Universalist Society), "
            "122 South Pomperaug Avenue, Woodbury CT (Litchfield County). Format: "
            "30 minutes sitting meditation, sutra reading, a 15-minute recorded dharma "
            "talk, and 15–30 minutes of dharma discussion. The first Wednesday of each "
            "month includes recitation of the Five Mindfulness Trainings. Drop-in "
            "welcome; no experience required; free (donations appreciated). Contact: "
            "Charles Batchelder, (203) 405-2576. woodburysangha.org."
        ),
    },
    "dharma_flower_ct": {
        "name": "Dharma Flower Sangha",
        "url": "https://dharmaflowerct.com",
        "address": "85 Prospect Street",
        "city": "Vernon",
        "state": "CT",
        "zip": "06066",
        "lat": 41.8291,
        "lng": -72.4647,
        "neighborhood": "Vernon-Rockville (Tolland County)",
        "tradition": "zen",
        "description": (
            "Dharma Flower Sangha is a contemporary Buddhist practice community drawing "
            "on the teachings of Thich Nhat Hanh / Plum Village and other Buddhist "
            "teachers. The sangha meets at Phap Hoa Buddhist Temple (a Vietnamese "
            "Mahayana temple) at 85 Prospect Street, Vernon CT 06066 (Tolland County). "
            "Weekly Thursday Evening Meditation: 7:30–9:00pm, sitting and walking "
            "meditation. Open to all levels; drop-in welcome; free (donations "
            "appreciated). Cushions and chairs provided; no experience required. "
            "Instagram: @dharmaflowerct. dharmaflowerct.com."
        ),
    },
    # -----------------------------------------------------------------------
    # Connecticut — New Haven additions (heartbeat 129)
    # -----------------------------------------------------------------------
    "elm_community_insight": {
        "id": "elm_community_insight",
        "name": "Elm Community Insight",
        "url": "https://www.elmcommunityinsight.org",
        "address": "133 Elm Street",
        "city": "New Haven",
        "state": "CT",
        "zip": "06510",
        "lat": 41.3077,
        "lng": -72.9312,
        "neighborhood": "Downtown New Haven",
        "tradition": "theravada",
        "description": (
            "Elm Community Insight (ECI) is a Theravada / Insight Meditation community "
            "meeting in-person at the New Haven Free Public Library, 133 Elm Street "
            "(Ives Main Branch, Phillip Marrett Room). Weekly Saturday Morning Sit: "
            "10:30 AM–12:00 PM — guided sitting meditation and discussion. Open to "
            "adults 19+; drop-in welcome; no experience required. Free. "
            "elmcommunityinsight.org."
        ),
    },
    "elm_city_zen": {
        "id": "elm_city_zen",
        "name": "Elm City Zen",
        "url": "https://elmcityzen.com",
        "address": "305 St. Ronan Street",
        "city": "New Haven",
        "state": "CT",
        "zip": "06511",
        "lat": 41.3230,
        "lng": -72.9245,
        "neighborhood": "East Rock, New Haven",
        "tradition": "zen",
        "description": (
            "Elm City Zen is a non-dogmatic, non-sectarian Zen meditation community "
            "meeting at Bethesda Lutheran Church, 305 St. Ronan Street, New Haven CT "
            "(East Rock neighborhood). Weekly Wednesday Morning Zazen: 7:30–8:30 AM — "
            "seated Zen meditation and kinhin (walking meditation). Walk-ins welcome; "
            "no experience required; free. elmcityzen.com."
        ),
    },
    # -----------------------------------------------------------------------
    # Princeton / Central NJ (heartbeat 127)
    # -----------------------------------------------------------------------
    "princeton_insight_meditation": {
        "id": "princeton_insight_meditation",
        "name": "Princeton Insight Meditation",
        "url": "https://princetoninsightmeditation.org",
        "address": "291 Witherspoon Street",
        "city": "Princeton",
        "state": "NJ",
        "zip": "08540",
        "lat": 40.3604,
        "lng": -74.6560,
        "neighborhood": "Princeton (Fellowship in Prayer)",
        "tradition": "vipassana",
        "description": (
            "Princeton Insight Meditation (PIM) is a Vipassana / Insight Meditation "
            "community in Princeton, NJ, meeting at Fellowship in Prayer (291 "
            "Witherspoon St). The Monday Sitting Group meets every Monday 7:00–9:00pm "
            "(in-person + Zoom): 30-min guided meditation, 30-min sit, dharma "
            "discussion; drop-ins welcome, no registration required. The Sunday "
            "Dharma Study Group meets Sundays 3:00–5:00pm (in-person + Zoom): "
            "dharma readings and discussion. Affiliated with the Spirit Rock / "
            "IMS Vipassana lineage. All levels welcome; free (dana). "
            "princetoninsightmeditation.org."
        ),
    },
    "princeton_buddhist_mg": {
        "id": "princeton_buddhist_mg",
        "name": "Princeton Buddhist Meditation Group",
        "url": "https://www.princetonbuddhist.org",
        "address": "291 Witherspoon Street",
        "city": "Princeton",
        "state": "NJ",
        "zip": "08540",
        "lat": 40.3604,
        "lng": -74.6560,
        "neighborhood": "Princeton (Fellowship in Prayer)",
        "tradition": "tibetan",
        "description": (
            "Princeton Buddhist Meditation Group (PBMG) is an eclectic, unaffiliated "
            "Buddhist community in Princeton, NJ, drawing on Tibetan, Zen, and "
            "Theravada influences. Meets at Fellowship in Prayer (291 Witherspoon St). "
            "Sunday Group: Sundays 12:30–2:00pm (in-person + Zoom), meditation and "
            "contemplation. Thursday Group: Thursdays 7:00–8:30pm (in-person + Zoom), "
            "meditation + study and discussion. Second Sunday: introductory "
            "shamatha/vipashyana, 11:15am–noon. Open to all; beginners welcome. "
            "Contact: infoplease@princetonbuddhist.org. princetonbuddhist.org."
        ),
    },
    "princeton_zen_group": {
        "id": "princeton_zen_group",
        "name": "Princeton Area Zen Group",
        "url": "http://www.princetonzengroup.org",
        "address": "291 Witherspoon Street",
        "city": "Princeton",
        "state": "NJ",
        "zip": "08540",
        "lat": 40.3604,
        "lng": -74.6560,
        "neighborhood": "Princeton (Fellowship in Prayer)",
        "tradition": "zen",
        "description": (
            "Princeton Area Zen Group (PAZG) is an independent Zen community in "
            "Princeton, NJ, founded in 1991 by Manfred Steger and Perle Besserman. "
            "The group practices 'Grassroots Zen' — lay Zen without formal Roshi "
            "affiliation — meeting at Fellowship in Prayer (291 Witherspoon St). "
            "Sunday evening zazen: Sundays 7:00–9:00pm (in-person); newcomers arrive "
            "6:30pm for an introduction to forms (chanting, sitting, walking). Open "
            "to all; free. princetonzengroup.org."
        ),
    },
    "cold_mountain_zen": {
        "id": "cold_mountain_zen",
        "name": "Cold Mountain Zen",
        "url": "https://www.coldmountainzen.org",
        "address": "510 George Street, Murray Hall Rm 302",
        "city": "New Brunswick",
        "state": "NJ",
        "zip": "08901",
        "lat": 40.4998,
        "lng": -74.4463,
        "neighborhood": "Rutgers University campus",
        "tradition": "zen",
        "description": (
            "Cold Mountain Zen is a Rinzai Zen community at Rutgers University in "
            "New Brunswick, NJ, directed by Kankan Roshi Kurt Spellmeyer, a "
            "professor at Rutgers and author of 'The Zen of You and Me.' Traces its "
            "lineage to 9th-century Chinese Chan through the Rinzai tradition. "
            "Friday Evening Sit: Fridays 7:00–8:30pm in Murray Hall Room 302, 510 "
            "George St (in-person + Zoom; tea and conversation afterward). Monday "
            "7:00–8:30pm sit is Zoom-only. Every-other-Saturday 7:00am–noon intensive "
            "sessions held periodically. Open to all levels; beginners welcome. Free. "
            "coldmountainzen.org."
        ),
    },
    # Northern NJ + Lambertville (heartbeat 131)
    "empty_bowl_zendo": {
        "id": "empty_bowl_zendo",
        "name": "Empty Bowl Zendo",
        "url": "https://www.emptybowlzendo.org",
        "address": "36 South Street",
        "city": "Morristown",
        "state": "NJ",
        "zip": "07960",
        "lat": 40.7956,
        "lng": -74.4795,
        "neighborhood": "Morristown (Church of the Redeemer)",
        "tradition": "zen",
        "description": (
            "Empty Bowl Zendo is a lay Zen community in the White Plum lineage of "
            "Taizan Maezumi Roshi, meeting in the Parish House of the Church of the "
            "Redeemer, 36 South St, Morristown NJ. Sunday zazen 9:00–10:30am and "
            "Tuesday evening zazen with dharma talk 6:30–8:10pm, both in-person and "
            "online; Monday 7:30am sit is online-only. New-student orientation is "
            "usually the 1st Tuesday at 6:15pm. Welcomes people of all faiths or none. "
            "No parking on the church lot. Free; donations welcome. emptybowlzendo.org."
        ),
    },
    "dharmachakra_kadampa_nj": {
        "id": "dharmachakra_kadampa_nj",
        "name": "Dharmachakra Kadampa Buddhist Center",
        "url": "https://www.meditatenj.org",
        "address": "150 Main Street, 2nd Floor",
        "city": "Millburn",
        "state": "NJ",
        "zip": "07041",
        "lat": 40.7200,
        "lng": -74.3071,
        "neighborhood": "Millburn / Short Hills",
        "tradition": "tibetan",
        "description": (
            "Dharmachakra Kadampa Buddhist Center is a New Kadampa Tradition "
            "(NKT-IKBU) center on Main St in Millburn NJ, serving Short Hills, "
            "Millburn, Maplewood and nearby communities for over 25 years. Weekly "
            "General Program classes: Sunday 11am–12pm, Monday and Thursday "
            "7–8:15pm (meditation & talk); Wednesday 11:30am and Saturday 9am "
            "'Simply Meditate' 30-minute sessions. Monthly Saturday workshops. "
            "Everyone welcome; drop-in. meditatenj.org."
        ),
    },
    "menlha_kadampa": {
        "id": "menlha_kadampa",
        "name": "Menlha Kadampa Meditation Center",
        "url": "https://www.meditationinnewjersey.org",
        "address": "11 Music Mountain Blvd",
        "city": "Lambertville",
        "state": "NJ",
        "zip": "08530",
        "lat": 40.3795,
        "lng": -74.9304,
        "neighborhood": "Lambertville (Music Mountain)",
        "tradition": "tibetan",
        "description": (
            "Menlha Kadampa Meditation Center is a New Kadampa Tradition (NKT-IKBU) "
            "center in Lambertville NJ, near New Hope PA, now in its 29th year. "
            "Resident teacher Gen Kelsang Chogyop. Weekly drop-in classes: Sunday "
            "10:30am–12pm, Monday 7–8pm, Tuesday 9:15–10:30am, Wednesday 7–8pm, plus "
            "Monday/Wednesday/Friday 12–12:30pm lunchtime meditation. Branch classes "
            "in Doylestown PA and Hamilton NJ. On-site parking. $5–15 per class; no "
            "one turned away for lack of funds. meditationinnewjersey.org."
        ),
    },
}
