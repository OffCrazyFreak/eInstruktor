import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "buoyage",
		definition:
			"The system of marks at sea: buoys, beacons, lights and lighthouses. They show you the fairway, dangers and places to orient yourself.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"The international association of lighthouse authorities. It coordinates the rules for marks at sea. The world is divided into two regions, A and B.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA Region A",
		definition:
			"The part of the world (Europe, the Adriatic) where the left side of the fairway is red and the right side green. The Adriatic is in Region A.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA Region B",
		definition:
			"The part of the world (the Americas, Japan, Korea, the Philippines) where the colours are the other way round: green on the left, red on the right. It does not apply in the Adriatic.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "aid to navigation",
		aka: ["mark", "navigation mark"],
		definition:
			"A mark at sea (buoy, beacon, light) that shows the fairway, a danger or a landmark. There are six types: lateral, cardinal, isolated danger, safe water, special and new danger.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "buoy",
		definition:
			"A floating mark anchored to the seabed. Besides buoys there are marks on a pillar or spar, and lighthouses.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "lateral mark",
		definition:
			"A mark that shows the left or right side of a channel, passage or harbour entrance. The sides apply to the direction of buoyage, from the sea towards the harbour.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "left mark",
		aka: ["port-hand mark", "red mark"],
		definition:
			"The lateral mark on the left side of the fairway: red, with a red cylinder topmark and a red light. When entering, you leave it on your left.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "right mark",
		aka: ["starboard-hand mark", "green mark"],
		definition:
			"The lateral mark on the right side of the fairway: green, with a green cone topmark point up and a green light. When entering, you leave it on your right.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "direction of buoyage",
		definition:
			"The direction from the sea towards the harbour. It decides which side is left and which right: entering, red is on your left; leaving, the other way round.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "cylinder (topmark)",
		aka: ["can"],
		definition:
			"A topmark shaped like a cylinder. A red cylinder sits on top of the left lateral mark.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "cone (topmark)",
		definition:
			"A topmark shaped like a cone. A green cone with its point up sits on the right lateral mark, and cardinal marks carry two black cones.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "topmark",
		definition:
			"A shape on top of a mark (cylinder, cone, sphere, X, cross) that tells you by day what kind of mark it is.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "channel junction",
		aka: ["preferred channel"],
		definition:
			"A place where a channel splits. Red mark with a green band: main channel on the right. Green mark with a red band: main channel on the left. The light rhythm is Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "cardinal mark",
		definition:
			"A black and yellow mark beside a danger that tells you on which side the safe water is. Its name is the side you pass on, and it has two black cones on top.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "north cardinal mark",
		aka: ["north mark"],
		definition:
			"Black above yellow, both cones pointing up. You pass to the north of it. Its white light flashes quickly without a break (Q or VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "east cardinal mark",
		aka: ["east mark"],
		definition:
			"Black, a yellow band, black; the cones base to base. You pass to the east of it. Its white light gives three flashes, like 3 on a clock (VQ(3) 5s or Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "south cardinal mark",
		aka: ["south mark"],
		definition:
			"Yellow above black, both cones pointing down. You pass to the south of it. Its white light gives six flashes and then a long flash, like 6 on a clock.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "west cardinal mark",
		aka: ["west mark"],
		definition:
			"Yellow, a black band, yellow; the cones point to point. You pass to the west of it. Its white light gives nine flashes, like 9 on a clock (VQ(9) 10s or Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "isolated danger mark",
		aka: ["isolated danger", "two black spheres"],
		definition:
			"A mark on a small danger surrounded by navigable water: black with red bands and two black spheres on top. Its light is white Fl(2). Do not pass close to it.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "safe water mark",
		aka: ["safe water"],
		definition:
			"A mark with vertical red and white stripes and a red sphere on top: the water around it is safe. Its light is white: Iso, Oc, one long flash every 10 s or Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "special mark",
		aka: ["yellow X"],
		definition:
			"A yellow mark of any shape with a yellow X on top, for an area of special purpose. Its light is yellow, with a rhythm that cannot be mistaken for the white lights of other marks.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "new danger",
		aka: ["upright yellow cross"],
		definition:
			"A mark for a danger that is not on the charts yet, often a fresh wreck: blue and yellow vertical stripes and an upright yellow cross on top. Pass it in a wide arc.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "lighthouse",
		definition:
			"A tower with a light that you recognise at night by its colour and rhythm. If you mix up two lighthouses, you think you are somewhere you are not.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "light characteristic",
		aka: ["rhythm"],
		definition:
			"The colour and rhythm by which you recognise a light at night. On the chart it is written in order: colour, rhythm, period, height, range.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "light entry",
		definition:
			"A string of letters and numbers beside a light on the chart. B C Bl(2) 8s 14m 12-9M means: white and red, flashes in groups of two, every 8 s, 14 m high, range 12 and 9 miles.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "light colours on the chart",
		definition:
			"The letters beside a light on Croatian charts: B white, C red, Z green, Ž yellow. For example B C means a white and a red light, in different sectors.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "fixed light",
		aka: ["F"],
		definition:
			"A light that shines without any break. On the chart it is marked with the letter F.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "flash",
		aka: ["Fl"],
		definition:
			"A rhythm in which the light is shorter than the dark, fewer than 50 flashes a minute. The international abbreviation is Fl (Croatian charts write Bl), e.g. Fl(4) is a group of four flashes.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "long flash",
		aka: ["LFl"],
		definition:
			"A flash that lasts at least 2 s. The international abbreviation is LFl (Croatian charts write DBl). The south cardinal mark and the safe water mark use one.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "occulting light",
		aka: ["Oc"],
		definition:
			"A rhythm in which the light lasts longer than the dark. The international abbreviation is Oc (Croatian charts write Pk). Not to be confused with a flash, where there is more dark.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "isophase light",
		aka: ["Iso"],
		definition:
			"A rhythm in which light and dark last equally long. The international abbreviation is Iso (Croatian charts write Izo).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "quick flash",
		aka: ["Q"],
		definition:
			"Flashes repeated 50 to 79 times a minute. The international abbreviation is Q (Croatian charts write K). The lights of cardinal marks flash quickly.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "very quick flash",
		aka: ["VQ"],
		definition:
			"Flashes repeated 80 to 159 times a minute, so faster than quick flashes. The international abbreviation is VQ (Croatian charts write VK).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "Morse A light",
		aka: ["Mo(A)"],
		definition:
			"A light that flashes the Morse letter A (short, long). It is one of the rhythms of a safe water mark, besides Iso, Oc or one long flash every 10 s.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "group of flashes",
		aka: ["group flashing", "Fl(2)", "Fl(2+1)"],
		definition:
			"Flashes in a group: the number in brackets says how many come in a row, e.g. Fl(2) is two flashes. Fl(2+1) is two flashes, then one: the rhythm of a channel junction.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "period of a light",
		aka: ["period"],
		definition:
			"The time in seconds after which the rhythm repeats. An entry of 8s means the group of flashes repeats every 8 seconds.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "height of a light",
		aka: ["elevation"],
		definition:
			"How high the light is above the sea, in metres. An entry of 14m means the light is 14 m above the sea.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "range of a light",
		aka: ["range"],
		definition:
			"The distance in nautical miles (M) at which the light can be seen. An entry of 12-9M means white is visible for 12 miles and red for 9.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "coloured sector",
		definition:
			"A part of the circle around a light in which it has a different colour, usually red. A red sector usually covers shoals and rocks. Check on the chart what lies in it and where the safe way is.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "white sector",
		definition:
			"The sector in which the light is white; it usually shows the safe approach. If the light changes colour, you are leaving it: check your position on the chart and return to white if needed.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "obscured sector",
		definition:
			"A sector in which the light cannot be seen at all. Croatian charts mark it with the abbreviation Pot.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "racon",
		aka: ["radar beacon"],
		definition:
			"A radar transponder on a mark: when a radar signal hits it, a Morse signal appears on the radar screen. On a new danger it can be the letter D.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "harbour lights",
		definition:
			"The lights on the breakwaters at a harbour entrance. Seen from the sea, the light on the left breakwater is red and the one on the right is green, and you enter between them.",
		lesson: "lateralne-oznake",
	},
];

export default terms;
