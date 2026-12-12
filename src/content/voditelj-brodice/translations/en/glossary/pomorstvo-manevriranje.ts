import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "port side",
		aka: ["port", "left side"],
		definition:
			"The left side of the boat when you look towards the bow. The red side light is on this side.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "starboard side",
		aka: ["starboard", "right side"],
		definition:
			"The right side of the boat when you look towards the bow. The green side light is on this side.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "bow",
		definition:
			"The front part of the boat. When you come alongside, approach with the bow to the wind if you can, and take waves at a small angle on the bow.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "stern",
		definition:
			"The back part of the boat. The stern light is white and shines aft, and the stern line holds the stern to the quay.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "side of the hull",
		definition:
			"The left or right side of the hull between bow and stern. A boat can lie with its side to the quay, and a wave hitting the side is the most dangerous.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "beam line",
		aka: ["abeam"],
		definition:
			"An imaginary line at right angles to the fore-and-aft line of a vessel, straight out from its side. Side lights shine up to 22.5° abaft it, and you overtake only from more than 22.5° abaft it.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "abaft the beam",
		definition:
			"Anything further towards the stern than a vessel's beam. Whoever comes up from more than 22.5° abaft the beam is overtaking and keeps clear, and at night sees only the stern light.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "fore-and-aft line",
		aka: ["centreline"],
		definition:
			"An imaginary line from bow to stern through the middle of a vessel. The beam line is at right angles to it.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "draught",
		definition:
			"How deep the boat sits in the water: the distance from the keel to the waterline.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "hull length",
		definition:
			"The distance from the foremost point of the bow to the aftermost point of the stern of the hull, not including the rudder, bowsprit and stern platforms.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "breadth",
		aka: ["beam"],
		definition:
			"The greatest distance between the sides of the boat. With length, height and draught, it is one of the four main dimensions.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "rudder",
		aka: ["helm"],
		definition:
			"The part you steer with. It works because water flows over it, and going astern it barely works. A conventional rudder turns to about 35° on each side.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "propeller",
		aka: ["screw"],
		definition:
			"The turning part that pushes the boat. Going ahead, its stream hits the rudder. When someone falls overboard, it is the biggest danger in the first seconds.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "right-handed propeller",
		definition:
			"A propeller that turns to the right going ahead. Going astern with it, the stern swings to port, while a left-handed propeller swings it to starboard.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "propeller walk",
		definition:
			"The sideways swing of the stern when you go astern, caused by the propeller. A right-handed propeller swings the stern to port, so berthing on the port side is easier.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "bow thruster",
		definition:
			"A small propeller in the bow that pushes the bow left or right. Some boats have one.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "fender",
		definition:
			"A cushion hung over the side to soften contact with the quay or another vessel. Hang fenders on the side you berth on before you approach.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "rope",
		aka: ["line"],
		definition:
			"A thick rope used to moor, anchor, tow and rescue. Almost all are made of synthetic fibres today; keep them out of the sun and away from sharp edges.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "bitt",
		aka: ["bollard"],
		definition:
			"A strong post on the bow, stern or quay that you tie a rope to. A bowline is used to moor to a bitt.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "bilge",
		definition:
			"The lowest part of the hull, where water collects. Never pump oily bilge water into the sea: soak the oil up with an absorbent and hand it in at the port.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "transom",
		definition:
			"The flat, cut-off stern of a boat. The pasara has one, while the gajeta and the leut have a pointed stern.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "load waterline",
		definition:
			"A line marked on both sides of commercial boats. If it is under water, the boat is overloaded.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "stability",
		definition:
			"The ability of a boat to right itself when a wave, wind or sharp turn heels it over. People all on one side are the biggest enemy of a small boat's stability.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "external forces",
		definition:
			"Forces you do not control: wind, current, waves and shallow water. Use them when they help and reduce them when they get in the way.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "internal forces",
		definition:
			"Forces you control when you manoeuvre: propeller, rudder, anchor and ropes.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "knot (rope)",
		aka: ["rope knot"],
		definition:
			"A way of tying a rope. A good knot holds under load and is easy to untie once the load is off.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "bowline",
		definition:
			"A firm loop at the end of a rope that does not tighten. It is used to moor to a bitt and to rescue a person, and it is the knot most often asked at the exam.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "reef knot",
		aka: ["square knot"],
		definition:
			"A knot that joins two ropes of the same thickness. You tie it by crossing the right end over the left, then the left over the right.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "granny knot",
		definition:
			"A reef knot tied wrongly, with the same end crossed over the same side both times. It slips easily, so avoid it.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "sheet bend",
		definition:
			"A knot that joins two ropes of different thickness, or a rope to the loop of a flag. You make the loop on the thicker rope and the thinner one goes round it.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "clove hitch",
		definition:
			"A quick tie to a post, a rail or a bitt, also used to hang fenders. It can slip when the load keeps changing, so for a longer mooring secure it with another half hitch.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "anchor bend",
		aka: ["fisherman's bend"],
		definition:
			"A knot for tying a rope to the anchor ring or the shackle of the anchor chain. It holds even when the rope keeps pulling and slackening, and has two turns and two half hitches.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "figure-of-eight knot",
		aka: ["figure of eight"],
		definition:
			"A knot at the very end of a rope that thickens it, so the end cannot slip through a block, a hole or an eye.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "buoy knot",
		definition:
			"A knot for tying a rope to the ring of a buoy. Practise it alongside the most common exam knots: bowline, reef knot, clove hitch and sheet bend.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "half hitch",
		definition:
			"The end of the rope goes round the standing part and through the loop it just made. One half hitch secures a clove hitch, and an anchor bend has two.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "free end",
		aka: ["working end"],
		definition:
			"The end of the rope that you tie with. The rest of the rope is the standing part.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "standing part",
		definition:
			"The rest of the rope apart from the free end. For a bowline you make the small loop in it.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "loop",
		aka: ["eye"],
		definition:
			"A closed loop in a rope. A bowline makes a firm loop that does not tighten.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "mooring line",
		definition:
			"A rope that ties the boat to the quay or another vessel. The Pravilnik requires at least three, each as long as the boat and not shorter than 5 m.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "bow line",
		definition:
			"The mooring line that holds the bow to the quay. With the stern line and the spring it makes the three lines for mooring alongside.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "stern line",
		definition:
			"The mooring line that holds the stern to the quay. With the bow line and the spring it makes the three lines for mooring alongside.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "spring line",
		aka: ["spring"],
		definition:
			"The line for mooring alongside that stops the boat sliding forwards or backwards along the quay. When you leave, you can use it to push the bow or stern away from the quay.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "mooring alongside",
		aka: ["alongside berth"],
		definition:
			"A berth where the boat lies with its side against the quay or another vessel. It needs three lines: bow line, stern line and spring.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "stern-to mooring",
		aka: ["Mediterranean mooring"],
		definition:
			"A berth with the stern tied to the quay and the bow held by an anchor or a buoy (mooring). More vessels fit along the same quay, so it is the most common berth in our harbours and marinas.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "mooring buoy",
		definition:
			"A buoy with a line to which the bow is tied instead of an anchor in a stern-to berth. The stern is tied to the quay.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "anchor",
		definition:
			"A device that digs into the seabed and holds the boat in place. It must dig in well, hold well and come up easily.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "anchor chain",
		definition:
			"The chain that connects the anchor to the boat. In fair weather pay out 3 to 4 times the depth, and more when it blows.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "anchor ring",
		definition:
			"The ring on the anchor that you tie the rope to. In an anchor bend you pass the free end through it twice.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "shackle",
		definition:
			"A joining link of the anchor chain. As with the anchor ring, you tie a rope to it with an anchor bend.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "anchor mass",
		aka: ["anchor weight"],
		definition:
			"The minimum anchor weight the Pravilnik requires for the hull length; for 7 m it is 9 kg for the main anchor and 4 kg for the auxiliary one.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "traditional anchor",
		definition:
			"An older type of anchor, for example one with a stock. Its mass must be 25% greater than in the table for modern anchors.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "Danforth anchor",
		definition:
			"A flat anchor with two broad flukes. It holds well in sand and mud.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "Hall anchor",
		definition: "A well-known anchor with movable arms, used on larger ships.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "grapnel",
		definition:
			"A well-known type of anchor with four arms, which is used on small boats.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "sea anchor",
		definition:
			"A canvas device like a parachute that you throw from the bow when your engine fails. It keeps the bow facing the waves and slows drifting.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "swinging circle",
		definition:
			"The circle in which a boat swings round its anchor, with a radius from the anchor to the stern. There must be no other vessels or shallows in it.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "dig in",
		aka: ["set", "hold"],
		definition:
			"When the anchor bites into the seabed so that it holds. It digs in best in mud and sand, and on rock it does not hold or gets stuck.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "bow into the wind",
		definition:
			"Approaching or lying with the bow facing the wind or the current. It is easier to hold position and keep control when berthing.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "going astern",
		aka: ["reversing"],
		definition:
			"Moving backwards. The rudder barely works then, and a right-handed propeller swings the stern to port.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "zigzag course",
		aka: ["zigzag"],
		definition:
			"Steering alternate oblique courses instead of straight ahead. You use it when a harbour entrance lies side-on to the waves, so you always take the waves at an angle.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "person overboard",
		aka: ["MOB", "man overboard"],
		definition:
			"A person who has fallen off the boat. Put the helm hard over to the side of the fall, throw a lifebuoy and keep your eyes on the person, then return in a circle.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "Williamson turn",
		definition:
			"A turn that large ships use to return to their own track after a person falls overboard, because an ordinary circle takes too much room. A boat makes an ordinary turn in a circle.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["Coordinated Universal Time"],
		definition:
			"The world time used for forecasts. In summer our time is UTC plus 2 hours, and in winter UTC plus 1 hour.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "revolutions per minute",
		aka: ["rpm"],
		definition:
			"The number of turns the engine makes in one minute, written rpm. The rev counter on the instruments shows it.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "kilowatt",
		aka: ["kW"],
		definition:
			"A unit of engine power. A vessel shorter than 2.5 m is still a boat if its engines have more than 5 kW in total.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "hectopascal",
		aka: ["hPa"],
		definition:
			"A unit of air pressure. A barometer shows pressure in hPa, and a sudden fall in pressure warns of worse weather and strong wind.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "volt",
		aka: ["V"],
		definition:
			"A unit of electrical voltage. A battery cell has 2 V, and six cells give 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "ampere-hour",
		aka: ["Ah"],
		definition:
			"A unit of battery capacity. A series connection adds voltage and a parallel one adds capacity: two 12 V, 100 Ah batteries give 24 V and 100 Ah, or 12 V and 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "megahertz",
		aka: ["MHz"],
		definition:
			"A unit of radio frequency. Marine VHF works from 156 to 174 MHz, and channel 16 is at 156.8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "degree",
		aka: ["°"],
		definition:
			"A unit of angle, course and position on the chart. One degree has 60 minutes, and a full circle is 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "minute of arc",
		aka: ["arcminute", "minute"],
		definition:
			"One sixtieth of a degree. One minute of latitude is one nautical mile, 1852 m. In a position it is written with one decimal, for example 43° 25.6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "degree Celsius",
		aka: ["°C"],
		definition:
			"A unit of temperature. A thermometer shows air temperature in °C, and in a diesel engine the compressed air heats up to about 700 °C.",
		lesson: "elementi-vremena",
	},
];

export default terms;
