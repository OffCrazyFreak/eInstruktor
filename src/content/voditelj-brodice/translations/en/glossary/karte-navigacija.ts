import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "nautical chart",
		definition:
			"A picture of the sea seen from above, showing the coast, depths, dangers, lights and marks. Croatian charts are published by the HHI in Split and use the Mercator projection.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "scale",
		definition:
			"The ratio between size on the chart and in reality. At 1:200 000, one millimetre on the chart is 200 m in reality. A smaller number after the colon means a larger-scale chart.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "harbour plan",
		aka: ["plan"],
		definition:
			'A chart of the largest scale, e.g. 1:10 000, on which you see every pier and shoal. The abbreviation V pl on a chart means "see plan": a more detailed view exists for that place.',
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Notices to Mariners",
		definition:
			"A monthly HHI publication with corrections for charts and handbooks: a new or extinguished light, new buoys, cables, breakwaters. A chart without these corrections is not reliable.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "Sailing Directions",
		aka: ["pilot book"],
		definition:
			"An HHI handbook with harbours, bays, channels, anchorages, entry instructions, winds, currents and supplies. A guide to the coast, not a chart.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "List of Lights and Fog Signals",
		aka: ["List of Lights"],
		definition:
			"An HHI handbook that gives, for every light, its number, position, height, colour, period, range, sectors and fog signal.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Tide Tables",
		definition:
			"An HHI handbook in which you find the time and height of high and low tide.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Radio Services",
		definition:
			"An HHI handbook with the coast radio stations, channels and instructions for VHF traffic.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "type of seabed",
		aka: ["seabed", "bottom type"],
		definition:
			"What the seabed is made of, for example mud, sand or stones. The chart shows it as letters next to the depths. For anchoring, mud and sand are best, stones worst.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "mud",
		definition:
			"A soft, muddy seabed, marked with the letter M on Croatian charts. Together with sand it is the best seabed for anchoring.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "sand",
		definition:
			"A sandy seabed, letter P on Croatian charts. On international charts P means pebbles and sand is S. Together with mud it is the best seabed for anchoring.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "gravel",
		definition:
			"A seabed of small, rounded stones, marked with the letter Š on Croatian charts.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "stones",
		definition:
			"A stony seabed, letter K on the chart. Of all seabed types it is the worst for anchoring.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "shells",
		definition:
			"A seabed covered in shells. On Croatian charts it is marked Šk next to the depth.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "rocky islet",
		definition:
			"A rock that sticks out of the sea. It is marked Hr on Croatian charts, but it is not a type of seabed.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "dangerous underwater rock",
		definition:
			"A rock below the surface, of unknown depth, dangerous for navigation. On the chart it is a dotted circle with a small cross.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "latitude",
		definition:
			"How far north or south of the equator you are, from 0° to 90°, marked N or S. In the Adriatic it is always N. In a position it is written first.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "longitude",
		definition:
			"How far east or west of Greenwich you are, from 0° to 180°, marked E or W. In the Adriatic it is always E. You never measure distance on its scale.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "nautical mile",
		aka: ["NM"],
		definition:
			"The unit of distance at sea: 1852 m, which is one minute of latitude. It has 10 cables. You read distance on the latitude scale.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "cable (length)",
		definition:
			"A tenth of a nautical mile, about 185 m. Not to be confused with an electric or submarine cable. On a chart you read distance in miles and cables.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "knot (speed)",
		aka: ["kn"],
		definition:
			"The unit of speed: one nautical mile per hour. At 5 knots you cover 20 NM in 4 hours. Not to be confused with a knot in a rope.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "speed through the water",
		definition:
			"The speed of the boat relative to the water around it. The log measures it from the flow of water along the hull. It does not include the current.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "speed over the ground",
		aka: ["SOG"],
		definition:
			"The speed of the boat relative to the seabed, as the GPS shows it. It includes the current. Use it to work out your arrival time.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "echo sounder",
		definition:
			"A device that sends an ultrasonic pulse to the seabed and times the echo. Depth is half that time multiplied by the speed of sound in water, about 1500 m/s.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "MOB button",
		aka: ["person overboard button"],
		definition:
			"A button on the GPS (if your device has one) that marks the position where a person fell into the sea. You press it during a person-overboard manoeuvre.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "dividers",
		definition:
			"A tool with two legs for measuring distance on a chart: set the legs on the start and end points, then carry the spread to the latitude scale.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "two set squares",
		definition:
			"Two tools for reading a course off the chart: one covers the course line, the other slides, without turning, until its edge passes through the centre of the rose. You read the angle on the edge of the rose.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "compass rose",
		aka: ["rose", "compass card"],
		definition:
			"A circle marked from 0° to 360°, on the chart and inside the compass. On the chart you read a course on it; in the compass the card floats and keeps 0° towards compass north.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "wind rose",
		definition:
			"A circle of compass points with the name of the wind that blows from each direction, for example bura from the NE and jugo from the SE.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "course",
		definition:
			"The angle between north and the bow of the boat, from 0° to 360° clockwise. You hold a course on the compass and draw it on the chart.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "true course",
		aka: ["TC"],
		definition:
			"A course measured from true north, the one you draw on the chart. Take away the variation and you get the magnetic course.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "magnetic course",
		aka: ["MC"],
		definition:
			"A course measured from magnetic north: the true course with the variation taken off. Take away the deviation and you get the compass course.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "compass course",
		aka: ["CC"],
		definition:
			"The course you hold on the compass: the magnetic course with the deviation taken off. From compass to chart you add: true course = compass course + deviation + variation.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "reciprocal course",
		aka: ["return course"],
		definition:
			"The course in the opposite direction, 180° different from the original: add or subtract 180°. To the island on 070°, back on 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "bearing",
		definition:
			"The angle between north and the direction to an object, e.g. a lighthouse, from 0° to 360° clockwise. You measure it with a compass or radar.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "simultaneous observation",
		aka: ["cross bearing"],
		definition:
			"A way to fix your position: you measure bearings to two or more objects at the same time and draw each as a line from its object. Your position is where the lines cross.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "45° and 90° rule",
		definition:
			"When an object is first 45° on the bow and later exactly abeam (90°), its distance from you then equals the distance you sailed between the two observations.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "dead-reckoning position",
		aka: ["DR position"],
		definition:
			"A position you work out from the last reliable position, the course and the distance covered (speed x time). You must be able to calculate it when the GPS fails.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "estimated position",
		aka: ["EP"],
		definition:
			"The dead-reckoning position corrected for wind and current, which push the boat off its course.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "variation",
		definition:
			"A compass error that comes from the Earth: magnetic and true north are not in the same place. The amount is written next to the rose on the chart. East is plus, west minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "deviation",
		definition:
			"A compass error that comes from the boat itself: engine, iron, electrics. It changes with the course. East is plus, west minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "deviation table",
		definition:
			"A table that shows the boat's deviation on each course, because deviation changes with the course. A phone or iron next to the compass creates a deviation the table does not know.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "compass bowl",
		aka: ["bowl"],
		definition:
			"The compass container, made of non-magnetic material and filled with liquid (distilled water and alcohol), in which the card with its magnetic needles floats.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "gimbals",
		definition:
			"The mounting in which the compass bowl hangs, so that the card stays level when the boat rolls.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "lubber line",
		definition:
			"A mark on the compass bowl, against which you read the course you are holding on the card.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "drift",
		aka: ["leeway", "set"],
		definition:
			"The sideways push of the boat off its course by wind or current. Wind or current from the side pushes you sideways, from ahead it slows you, from astern it speeds you up.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "direction of wind and current",
		definition:
			"Wind is named after the direction it blows from, a current after the direction it flows to. A north wind comes from the north, a north current runs towards the north.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "cardinal points",
		aka: ["north", "east", "south", "west"],
		definition:
			"The four main directions: north N (0°), east E (90°), south S (180°) and west W (270°), counted clockwise. They divide the circle into four quadrants.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "submarine cable",
		definition:
			"A cable (power, telephone) on the seabed. On the chart it is a wavy magenta line. Anchoring and trawling are prohibited above it.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "submarine pipeline",
		definition:
			"A pipe for water, gas or sewage on the seabed. On the chart it is a dashed magenta line with a label, e.g. Oil or Gas. Anchoring is prohibited above it.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "anchoring prohibited sign",
		definition:
			"On the chart, a crossed-out anchor in a dashed area. On the shore, a white board with an upside-down black anchor means the same, where a cable or pipeline enters the sea.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "speed log",
		aka: ["log", "speedometer"],
		definition:
			"A device that measures the flow of water along the hull and shows the speed through the water, not over the ground.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"A satellite system (signals from about thirty satellites) that gives you position, time and speed over the ground. It can fail, so keep a paper chart.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "radar",
		definition:
			"A device that sends radio waves and catches the reflection: it shows the coast and vessels, bearing and distance, also in fog and at night. It is most valuable when visibility is poor.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "electronic chart",
		aka: ["ENC", "ECDIS"],
		definition:
			"A chart on a screen that shows your position in real time. It must be updated regularly, like a paper chart, and you should still carry a paper chart.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "Mercator projection",
		definition:
			"A way of drawing a chart in which meridians and parallels are straight lines at right angles, so you draw a constant course as a straight line. Croatian nautical charts use it.",
		lesson: "pomorska-karta",
	},
];

export default terms;
