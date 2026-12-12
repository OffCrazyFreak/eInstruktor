import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "pomorska-karta",
		area: "karte-navigacija",
		order: 1,
		title: "The nautical chart",
		summary:
			"What a nautical chart is and how you read the scale, colours, depths and type of seabed.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A nautical chart is a picture of the sea seen from above. On it you see the coast, depths, dangers, lights and marks.\n\nIn Croatia charts are published by the **Hydrographic Institute of the Republic of Croatia (Hrvatski hidrografski institut, HHI)** in Split. The charts use the **Mercator projection**: meridians and parallels are straight lines at right angles, so you draw a constant course as a straight line.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"The **scale** says how much reality is reduced. At 1:200 000 one millimetre on the chart is 200 000 mm, which is 200 m in reality.\n\nThe smaller the number after the colon, the **larger the scale** of the chart: it covers a smaller area but has more detail. From the smallest scale to the largest, the types are general charts, sailing charts, coastal charts and harbour plans.",
			},
			{
				type: "example",
				level: "common",
				title: "Which chart to take?",
				markdown:
					'For crossing a channel a coastal chart is enough, e.g. 1:100 000. To enter an unfamiliar harbour take a plan, e.g. 1:10 000, because on it you see every pier and shoal.\n\nThe abbreviation **V pl** means "see plan": a more detailed view exists for that place.',
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-scale",
				caption: "Tap a scale to see how much 1 cm on the chart is.",
				props: { scale: "100000" },
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Example chart: tap a part to see what it means",
				props: { view: "colours" },
			},
			{
				type: "table",
				level: "common",
				caption: "Colours and numbers on the chart",
				columns: ["What you see", "What it means"],
				rows: [
					["Yellow area", "Land"],
					["Blue sea", "Shallower water"],
					["White sea", "Deeper water"],
					[
						"Dotted circle with a small cross",
						"Underwater rock of unknown depth, dangerous for navigation",
					],
					["Number in the sea", "Depth in metres"],
					["Number on land", "Height above the sea in metres"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Letters next to depths: type of seabed",
				props: { view: "bottom" },
			},
			{
				type: "table",
				level: "common",
				caption: "Letters in the sea: type of seabed",
				columns: ["Letter", "Seabed"],
				rows: [
					["M", "mud"],
					["P", "sand"],
					["Š", "gravel"],
					["K", "stones"],
					["Šk", "shells"],
					["Kor", "corals"],
					["T", "grass"],
					["Hr", "rocky islet"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Exactly where the blue colour stops depends on the chart: most often it is the 10 m depth contour, on some charts 20 m. So always read the depth numbers, not just the colour.\n\nThe seabed letters are Croatian. On international charts P means pebbles, and sand is S. Hr is a rocky islet, a rock that sticks out, not a type of seabed.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"A chart that has not been corrected from the **Notices to Mariners (Oglasi za pomorce, OZP)** is not reliable for navigation. A new light, a new buoy or a new cable does not exist on an old chart.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A smaller number after 1: means a larger-scale chart with more detail.",
					"Numbers in the sea are depths, numbers on land are heights, both in metres. The unit of the depths is written in the chart's title block.",
					"For anchoring, mud (M) and sand (P) are best, stones (K) are worst.",
					"Always keep your chart corrected from the OZP.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-002" },
			{ type: "check", level: "common", questionId: "karte-navigacija-005" },
		],
		cheatSheet: [
			"Charts are published by the HHI in Split, Mercator projection.",
			"1:200 000 means 1 mm on the chart = 200 m in reality.",
			"Blue shallow, white deeper, dotted circle with a small cross dangerous underwater rock.",
			"M mud, P sand, Š gravel, K stones, Šk shells, Hr rocky islet.",
			"An uncorrected chart is not for navigation (corrections from the OZP).",
		],
		source: "original",
	},
	{
		slug: "znakovi-na-karti",
		area: "karte-navigacija",
		order: 2,
		title: "Chart symbols",
		summary:
			"Cables, pipelines, anchorages and anchoring bans on the chart and on the shore.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"On the seabed lie cables (power, telephone) and pipelines (water, gas, sewage). An anchor can snag and break them, and you can lose your anchor.\n\nThat is why the chart shows where they lie and where you may and may not anchor.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Example chart: tap a symbol to see what it means",
				props: { view: "symbols" },
			},
			{
				type: "table",
				level: "common",
				caption: "Symbols you must recognise",
				columns: ["Symbol", "Meaning"],
				rows: [
					["Wavy purplish-red (magenta) line", "Submarine cable"],
					[
						"Dashed magenta line with a label (e.g. Oil, Gas)",
						"Submarine pipeline",
					],
					["Crossed-out anchor in a dashed area", "Anchoring prohibited"],
					["Black upright anchor", "Anchorage"],
					[
						"Anchor and flame symbol in a dashed frame, magenta",
						"Anchorage for ships carrying dangerous cargo",
					],
					["Anchor in a dashed frame, without a flame", "Anchorage (area)"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"There is a sign on the shore too. At the place where a submarine cable, pipeline or outfall enters the sea stands a **white board with a black anchor upside down**. You can see it from the sea and it means: do not anchor here and do not tie up to the shore.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Other marks** on the chart: **marina** (a sailing boat in a circle), **pilot station** (a circle with a vertical line), anchorage for large and for small ships, mooring buoy, harbour master's office (lučka kapetanija), customs office, fuel pump, traffic separation routes and the limit of a fishing or prohibited area.\n\nInternational symbols (INT 1): marina F 11.1, pilot boarding place T 1.1, anchorage N 12.1, anchoring prohibited N 20.\n\nAnchoring is prohibited above cables and pipelines.",
			},
			{
				type: "example",
				level: "common",
				title: "A situation in a bay",
				markdown:
					"You enter a bay and on the headland you see a white board with an upside-down anchor. On the chart a wavy magenta line runs through the bay. Anchor away from that line, in the part of the bay with no installations.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Anchoring and trawling are prohibited above cables and pipelines.",
					"An upside-down anchor on a white board and a crossed-out anchor on the chart mean no anchoring.",
					"A black upright anchor on the chart is an anchorage.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-010" },
		],
		cheatSheet: [
			"Wavy magenta line: cable. Dashed magenta line with a label: pipeline.",
			"Above installations: no anchoring and no trawling.",
			"White board with an upside-down black anchor on the shore: do not anchor.",
			"Black anchor anchorage, crossed-out prohibition, anchor with a flame in a frame dangerous cargo.",
			"Marina: sailing boat in a circle. Pilot station: circle with a vertical line.",
		],
		source: "original",
	},
	{
		slug: "koordinate-i-udaljenost",
		area: "karte-navigacija",
		order: 3,
		title: "Coordinates, distance and speed",
		summary:
			"Latitude and longitude, the nautical mile, measuring with dividers and calculating speed.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Every point at sea is described by two numbers.\n\n**Latitude** says how far north or south of the equator you are (0° to 90°, N or S). **Longitude** says how far east or west of Greenwich you are (0° to 180°, E or W).\n\nIn the Adriatic, latitude is always N and longitude is always E.",
			},
			{
				type: "example",
				level: "common",
				title: "How to write a position",
				markdown:
					"43° 25.6' N, 16° 38.7' E\n\nLatitude first, then longitude. One degree has 60 minutes, and we write minutes with one decimal (tenths of a minute).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"The chart is turned with north at the top. The **latitude scale** runs along the left and right edges, the **longitude scale** along the top and bottom edges.\n\nDistance is measured in **nautical miles (nautička milja, NM)**. One mile is one minute of latitude.",
			},
			{
				type: "table",
				level: "common",
				caption: "Units in navigation",
				columns: ["Unit", "Value"],
				rows: [
					["1 nautical mile", "1852 m = 1 minute of latitude"],
					["1 cable", "a tenth of a mile, about 185 m"],
					["1 knot (čvor)", "1 mile per hour"],
					["Depth and height", "in metres"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Measuring distance:** put one leg of the dividers on the starting point and the other on the end point. Without changing the spread, carry the dividers to the **latitude scale**, at about the height of your route. Read off the miles and cables.\n\nYou never measure distance on the longitude scale: a minute of longitude is shorter than a mile.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-dividers",
				caption: "Dividers: from the route to the latitude scale",
			},
			{
				type: "example",
				level: "common",
				title: "Speed, distance and time",
				markdown:
					"Distance = speed x time.\n\n- 20 NM in 4 hours: speed is 20 / 4 = **5 knots**.\n- 12 NM at 4 knots: time is 12 / 4 = **3 hours**.\n- 3 hours at 7 knots: distance is 3 x 7 = **21 NM**.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"1 NM = 1852 m = 1 minute of latitude = 10 cables.",
					"You read distance on the side latitude scale, never on the longitude scale.",
					"A knot is a mile per hour.",
					"Position: latitude (N) first, then longitude (E).",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-014" },
			{ type: "check", level: "common", questionId: "karte-navigacija-017" },
		],
		cheatSheet: [
			"Latitude N/S from the equator, longitude E/W from Greenwich.",
			"1 NM = 1852 m = 1' of latitude = 10 cables.",
			"Dividers to the latitude scale (left or right edge).",
			"Speed = distance / time, in knots.",
		],
		source: "original",
	},
	{
		slug: "kurs-i-azimut",
		area: "karte-navigacija",
		order: 4,
		title: "Course, bearing and the compass rose",
		summary:
			"How you read a course and a bearing on the chart and why wind and current are named in opposite ways.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Course (kurs)** is the angle between the direction of north (the meridian) and the bow (pramac) of the boat (brodica). **Bearing (azimut)** is the angle between the direction of north and the direction to an object, e.g. a lighthouse.\n\nBoth are counted from 0° to 360° clockwise.",
			},
			{
				type: "table",
				level: "common",
				caption: "Main directions and quadrants",
				columns: ["Angle", "Direction", "Quadrant"],
				rows: [
					["0° (360°)", "north (N)", "I: from 0° to 90°"],
					["90°", "east (E)", "II: from 90° to 180°"],
					["180°", "south (S)", "III: from 180° to 270°"],
					["270°", "west (W)", "IV: from 270° to 360°"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "compass-course-calculator",
				caption: "Move the bow and watch the course and quadrant change.",
				props: { mode: "course" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**You read a course from the chart with two set squares.** With one you cover the course line from the starting point to the end point. With the other you slide it, without turning it, until the edge passes through the centre of the nearest rose. On the edge of the rose you read the angle.\n\nTo avoid a mistake of 180°, imagine the bow in the centre of the rose, pointing the way you are sailing.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-triangles",
				caption:
					"Slide the first set square along the second, without turning it, to the centre of the rose.",
				props: { course: 70 },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Wind** is named after the direction it blows **from**, and a **current** after the direction it flows **to**. A north wind comes from the north, and a north current runs towards the north.\n\nWind or current from ahead slows you down, from astern speeds you up, and from the side pushes you sideways.",
			},
			{
				type: "visual",
				level: "common",
				visual: "wind-current-arrows",
				caption:
					"Try the directions: wind is named after where it blows from, current after where it flows to.",
				props: { wind: "N", current: "N" },
			},
			{
				type: "example",
				level: "common",
				title: "Reciprocal course",
				markdown:
					"You sail to the island on course 070°. You sail back in the opposite direction: 70 + 180 = **250°**. If the sum is more than 360, subtract 360.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Course: from north to the bow. Bearing: from north to the object.",
					"0° N, 90° E, 180° S, 270° W, clockwise.",
					"Wind: where it blows from. Current: where it flows to.",
					"Reciprocal course: add or subtract 180°.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-021" },
			{ type: "check", level: "common", questionId: "karte-navigacija-023" },
		],
		cheatSheet: [
			"Course and bearing: 0° to 360° from north, clockwise.",
			"Course from the chart: two set squares to the centre of the rose.",
			"Wind is named after where it blows from, current after where it flows to (180° difference).",
			"Wind from the side pushes you sideways, from ahead slows you down, from astern speeds you up.",
		],
		source: "original",
	},
	{
		slug: "magnetski-kompas",
		area: "karte-navigacija",
		order: 5,
		title: "The magnetic compass",
		summary:
			"Parts of the compass, variation, deviation and converting a true course to a compass course.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A magnetic compass is used to hold your course. In a **bowl** made of non-magnetic material, in a liquid (distilled water and alcohol), floats a compass card with magnetic needles that keep 0° towards compass north.\n\nThe bowl hangs in **gimbals**, so the card stays level when the boat (brodica) rolls. On the bowl is the **lubber line**, a mark you read the course against. The compass has lighting for the night and a protective cover.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The compass does not show exactly the true north of the chart. There are two errors:\n\n- **Variation (varijacija)** comes from the Earth: magnetic north and true north are not in the same place. The amount and the yearly change are written next to the rose on the chart.\n- **Deviation (devijacija)** comes from the boat itself: engine, iron, electrics. It changes with the course, so a boat has a **deviation table**.\n\nAn easterly (E) error is plus, a westerly (W) error minus.",
			},
			{
				type: "table",
				level: "B",
				caption: "Three courses",
				columns: ["Course", "Refers to"],
				rows: [
					["True course (Kp)", "true north, you draw it on the chart"],
					["Magnetic course (Km)", "magnetic north: Kp without variation"],
					[
						"Compass course (Kk)",
						"what you hold on the compass: Km without deviation",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "From the chart to the compass",
				markdown:
					"Kp = 120°, variation +4° (E), deviation +1° (E).\n\n1. Km = Kp - variation = 120 - 4 = **116°**\n2. Kk = Km - deviation = 116 - 1 = **115°**\n\nThe other way round, from the compass to the chart, you add: Kp = Kk + deviation + variation.",
			},
			{
				type: "visual",
				level: "B",
				visual: "compass-course-calculator",
				caption:
					"Change the variation and deviation and watch the compass course change.",
				props: {
					mode: "variation-deviation",
					trueCourse: 90,
					variation: 3,
					deviation: -2,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Do not leave a mobile phone, speakers, tools or other iron next to the compass. Every such object creates a new deviation that the table does not know.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Variation: the Earth's magnetism, written next to the rose on the chart.",
					"Deviation: the boat's magnetism, changes with the course.",
					"East is plus, west is minus.",
					"From the chart to the compass you subtract, from the compass to the chart you add.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-029" },
			{ type: "check", level: "B", questionId: "karte-navigacija-028" },
		],
		cheatSheet: [
			"Non-magnetic bowl, gimbals, lubber line, lighting.",
			"Variation comes from the Earth, deviation from the boat.",
			"Kp = Kk + deviation + variation (E plus, W minus).",
			"Phone and iron away from the compass.",
		],
		source: "original",
	},
	{
		slug: "odredivanje-pozicije",
		area: "karte-navigacija",
		order: 6,
		title: "Fixing your position",
		summary:
			"Position from two bearings, bearing and distance, the 45° and 90° rule, dead-reckoning and estimated position.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Near the coast you get your position from objects that you can see and that are drawn on the chart: a lighthouse, a headland, a church tower.\n\n**Simultaneous observation:** you measure the bearings (azimut) to two or more objects at the same time. You draw each bearing as a line from the object. Where the lines cross, there you are.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Two bearings, one crossing point.",
				props: { mode: "fix" },
			},
			{
				type: "remember",
				level: "B",
				title: "For a good position",
				items: [
					"Correct a compass bearing for deviation and variation first, then draw it.",
					"Choose objects whose lines cross as close to a right angle as possible.",
					"With three bearings you get a small triangle, and your position is inside it.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Bearing and distance:** if you have radar, one known object is enough. Radar gives the distance, the compass or radar gives the bearing. This is the fastest way.\n\n**Observation over a time interval:** when you see only one object, you measure it twice and use the distance you cover in between.",
			},
			{
				type: "example",
				level: "B",
				title: "The 45° and 90° rule",
				markdown:
					"At 14:00 a lighthouse is 45° on the bow (pramac). At 14:20 it is exactly abeam (90°). You sail at 9 knots (čvorova).\n\nIn 20 minutes, a third of an hour, you cover 9 x 1/3 = 3 NM. That is how far you are from the lighthouse when it is abeam: **3 NM**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Move the boat from 45° to 90°.",
				props: { mode: "rule" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Dead-reckoning position (zbrojena pozicija):** from the last reliable position you draw the course and the distance covered (speed x time). The **estimated position (procijenjena pozicija)** is the dead-reckoning position corrected for wind and current.\n\nGPS gives you the position directly, but you must know how to work out a dead-reckoning position when the GPS fails.",
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-033" },
		],
		cheatSheet: [
			"Two simultaneous bearings: position at the crossing point.",
			"Radar: bearing and distance to one object.",
			"45° then 90°: distance covered = distance abeam.",
			"Dead-reckoning: course, speed, time. Estimated: plus wind and current.",
		],
		source: "original",
	},
	{
		slug: "elektronicka-pomagala",
		area: "karte-navigacija",
		order: 7,
		title: "Electronic aids",
		summary: "Radar, echo sounder, speed log, GPS and electronic charts.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "What each device does",
				columns: ["Device", "How it works", "What it gives you"],
				rows: [
					[
						"Radar",
						"sends out radio waves and catches the reflection",
						"a picture of the coast and vessels, bearing and distance, also in fog and at night",
					],
					[
						"Echo sounder",
						"ultrasonic pulse to the seabed and back",
						"the depth below the transducer",
					],
					[
						"Speed log",
						"measures the flow of water along the hull",
						"speed through the water",
					],
					[
						"GPS (GNSS)",
						"signals from about thirty satellites",
						"position, time, speed over the ground",
					],
					[
						"Electronic chart (ENC, ECDIS)",
						"the chart on a screen",
						"your position on the chart in real time",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Radar** is most valuable when visibility is poor, for avoiding collisions.\n\n**Echo sounder:** divide the travel time of the pulse by two and multiply by the speed of sound in water, about 1500 m/s.",
			},
			{
				type: "example",
				level: "B",
				title: "Speed through the water and over the ground",
				markdown:
					"The speed log shows 7 knots, and a current carries you from astern at 2 knots: the GPS shows 7 + 2 = **9 knots** over the ground. When the current comes from ahead, you subtract it. For the arrival time, use the speed over the ground.",
			},
			{
				type: "visual",
				level: "B",
				visual: "speed-over-ground",
				caption:
					"Move the current to ahead, astern or the side and compare the log and the GPS.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Electronics can fail (battery, fuse, signal). Always have a paper chart and know how to fix your position without GPS. Electronic charts too must be updated regularly.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Radar: distance and direction to the objects around you, the main aid in fog.",
					"Echo sounder: echo time / 2 x about 1500 m/s.",
					"Speed log: through the water. GPS: over the ground.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-037" },
		],
		cheatSheet: [
			"Radar measures bearing and distance, works in fog.",
			"The echo sounder works on the echo of an ultrasonic pulse.",
			"Speed log through the water, GPS over the ground.",
			"ENC charts are updated just like paper ones.",
		],
		source: "original",
	},
	{
		slug: "nauticke-publikacije",
		area: "karte-navigacija",
		order: 8,
		title: "Nautical publications",
		summary:
			"Sailing Directions, List of Lights, Radio Services, Tide Tables and Notices to Mariners.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Besides the chart, the HHI publishes handbooks for navigation. You choose the chart for your area from the **Catalogue of Nautical Charts (Katalog pomorskih karata)**. Each chart has its own number, printed in the top left and bottom right corners.",
			},
			{
				type: "table",
				level: "B",
				caption: "What to look for where",
				columns: ["Publication", "What it has"],
				rows: [
					[
						"Sailing Directions (Peljar) for the Adriatic Sea, for small boats",
						"harbours, bays, channels, anchorages, entry instructions, winds, currents, supplies",
					],
					[
						"List of Lights and Fog Signals (Popis svjetala i signala za maglu)",
						"for each light: number, position, height, colour, period, range, sectors, fog signal",
					],
					[
						"Radio Services (Radio-služba)",
						"coast radio stations, channels, instructions for VHF traffic",
					],
					[
						"Tide Tables (Tablice morskih mijena)",
						"the time and height of high and low water",
					],
					[
						"Notices to Mariners (Oglasi za pomorce, OZP)",
						"corrections to charts and handbooks, temporary and permanent",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **OZP** are issued regularly, every month. They report a new or extinguished light, a change in a light's characteristic, new buoys, cables and breakwaters. You use them to correct your charts and handbooks.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Sailing Directions: a guide to harbours and anchorages.",
					"List of Lights: everything about each light.",
					"OZP: corrections, monthly.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-039" },
		],
		cheatSheet: [
			"All publications are issued by the HHI in Split.",
			"Sailing Directions: harbours, anchorages, instructions.",
			"List of Lights and Fog Signals: data on lights.",
			"OZP: monthly chart corrections.",
		],
		source: "original",
	},
];

export default lessons;
