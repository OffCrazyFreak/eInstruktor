import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "vessel",
		aka: ["craft"],
		definition:
			"General word for anything that floats and is used to travel on water, from a rowing boat to a ship. A boat, a yacht and a ship are all kinds of vessel.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "boat (legal class)",
		definition:
			"Sea-going vessel for at most 12 passengers. Its hull is longer than 2.5 m and up to 15 m, or its engines together give more than 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "yacht",
		definition:
			"Vessel for sport and leisure longer than 15 m and meant for longer stays at sea, also when it is chartered. Apart from the crew it may carry at most 12 passengers.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "ship",
		definition:
			"Vessel longer than 15 m or allowed to carry more than 12 passengers, for example a passenger, cargo or fishing ship. In the rules a boat and a yacht are not ships.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "small craft",
		definition:
			"Vessel for inland waters only, such as rivers and lakes, not for the sea. The ordinance on boats, small craft and yachts covers it too.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "boat for personal use",
		aka: ["pleasure boat"],
		definition:
			"Boat for sport and leisure, not used to earn money. The powers of categories A and B apply to this kind of boat.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "boat for commercial use",
		aka: ["commercial boat"],
		definition:
			"Boat used to earn money: carrying passengers or cargo, fishing, work or rental boats. Its marking is the number followed by the port letters, e.g. 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "public-service boat",
		definition:
			"Boat used by the state, for example the police or the harbour master's office. Its marking starts with RH, e.g. RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "power-driven vessel",
		definition:
			"Vessel moved by an engine. A sailing vessel running its engine is also a power-driven vessel, even with its sails up.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "sailing vessel",
		aka: ["sailing boat"],
		definition:
			"Vessel moving only under sail. At night it shows sidelights and a sternlight, but no white masthead light.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "sailing vessel using its engine",
		aka: ["motor-sailer"],
		definition:
			"Sailing vessel driven by its engine, even with the sails up. It counts as a power-driven vessel and shows a masthead light. By day, with sails up, it shows a black cone pointing down.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "rowing boat",
		aka: ["vessel under oars"],
		definition:
			"Boat moved by oars. It may show the lights of a sailing vessel; if it does not, it must have a white torch or lantern ready to show in good time.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "planing boat",
		definition:
			"Boat that the engine lifts so that it skims over the surface of the sea. A displacement hull, in contrast, moves through the water.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "planing",
		definition:
			"Running with the boat lifted so that it skims over the sea. Motor boats and jet skis may do it only more than 300 m from the shore and where it is not banned.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "personal watercraft",
		aka: ["jet ski", "water scooter"],
		definition:
			"Boat shorter than 4 m with a water-jet pump, on which you sit, stand or kneel. It may only go in area of navigation IIIc.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "pasara",
		definition:
			"Traditional boat with a flat, cut-off stern (transom) and a pointed bow. A common boat for day trips.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "gajeta",
		definition:
			"Wide, stable traditional fishing boat that is pointed at both the bow and the stern.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "guc",
		definition:
			"Traditional boat like the gajeta, but narrower. You recognise the gajeta by its pointed bow and stern.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "leut",
		definition:
			"Traditional boat pointed at the bow and the stern, with a prominent beak at the bow.",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "batana",
		definition:
			"Small traditional fishing boat. You recognise it by its flat bottom and flat stern.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "towing vessel",
		aka: ["tug"],
		definition:
			"Vessel that pulls another vessel or object. At night it shows two masthead lights one above the other, three if the tow is longer than 200 m, plus a yellow towing light.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "tow",
		definition:
			"What a towing vessel pulls. It shows sidelights and a sternlight, and by day a double cone if it is more than 200 m from the tug's stern to the end of the tow.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministry of the Sea, Transport and Infrastructure",
		aka: ["MMPI"],
		definition:
			"State body that makes the rules and organises the exams. You can take the skipper exam with it in Zagreb.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "harbour master's office",
		definition:
			"Office in eight ports (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). It registers and inspects boats, supervises navigation and takes accident reports.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "branch office",
		aka: ["branch of the harbour master's office"],
		definition:
			"Branch office of a harbour master's office. Like the main office, it registers and inspects boats, supervises navigation and takes accident reports.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "navigation safety inspector",
		aka: ["harbour master's inspector"],
		definition:
			"Official of a harbour master's office who checks boats at sea. They may inspect the boat, its equipment, papers and crew, set a deadline for faults and ban sailing.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "body managing the port",
		aka: ["port authority"],
		definition:
			"Body that runs a port, for example a port authority or a concession holder. It enforces order in the port, while the harbour master's office supervises it.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Croatian service in Split that places and maintains the aids to navigation at sea. It also runs the coast radio stations Split radio, Rijeka radio and Dubrovnik radio.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Croatian Hydrographic Institute",
		aka: ["HHI", "Hydrographic Institute of the Republic of Croatia"],
		definition:
			"Institute in Split that publishes the Croatian nautical charts and the handbooks for navigation.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["Croatian Regulatory Authority for Network Industries"],
		definition:
			"Agency that issues the licence for a radio station on a vessel. The licence lasts until the vessel or the station is written off.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Croatian Register of Shipping",
		aka: ["CRS", "HRB"],
		definition:
			"Body in Split that inspects yachts and issues their certificate of fitness to sail.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Official Gazette",
		aka: ["Official Journal"],
		definition:
			"Official journal of the Republic of Croatia in which laws and ordinances are published. NN 13/20 means issue 13 of 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Maritime Code",
		definition:
			"The main Croatian law on the sea and navigation. The ordinances that spell out the rules for sailing are based on it.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Ordinance on Boats and Yachts (old)",
		definition:
			"The old ordinance (NN 27/05 and amendments). The part on the crew still applies: categories A, B and C, and the exam requirements and syllabus.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Ordinance on Boats, Small Craft and Yachts",
		definition:
			"The current ordinance (NN 13/20, amended in NN 52/20) for technical rules, areas of navigation, registration, surveys and equipment. In force since 2020-02-01.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Waterway Marking Ordinance",
		aka: ["Ordinance on the System of Marking Navigable Waterways"],
		definition:
			"Ordinance (NN 39/20) that sets how navigable waterways are marked. For example, the marking of bridges comes from it.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "certificate of competence for boat skipper",
		aka: ["boat skipper's licence", "licence"],
		definition:
			"Your licence to skipper a boat. It must be on board with the registration certificate, and sailing without it is an offence.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "boat skipper",
		aka: ["skipper"],
		definition:
			"Person who runs a boat and holds a certificate of category A, B or C. The category decides which boat they may run and how far from shore.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "boat skipper exam",
		aka: ["oral exam"],
		definition:
			"Oral exam before a board of three: one subject for A, five subjects for B. There is no driving test with a boat at the exam.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "examining board",
		aka: ["exam committee"],
		definition:
			"Group of three people who examine you at the oral exam. They tell you the result straight after the exam.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "passed",
		aka: ["satisfactory", "not satisfactory", "not passed"],
		definition:
			"Grade for one subject at the exam: satisfactory or not satisfactory. The exam is passed only when every subject is satisfactory.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "boat registration certificate",
		aka: ["certificate of registry"],
		definition:
			"The boat's identity card, with its purpose, length, engine, maximum number of people and area of navigation. It must be on board when sailing.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "boat registration",
		aka: ["register of boats", "registration"],
		definition:
			"Entering a boat in the register at the harbour master's office. It is compulsory for a boat longer than 2.5 m or with an engine over 5 kW when the owner lives or is based in Croatia.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "port of registry",
		definition:
			"Port where the boat is registered. Its letters are part of the boat's marking, for example ST in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["national identification number of the boat"],
		definition:
			"National identification number of a boat. It is part of the boat's marking, for example 123456 in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "boat marking",
		definition:
			"The port-of-registry letters and the NIB. A personal boat has ST 123456, a commercial one 123456 ST and a public one RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "compulsory liability insurance policy",
		aka: ["liability insurance"],
		definition:
			"Insurance that a boat with an engine over 15 kW must have. It covers damage you cause to others with the boat.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "area of navigation",
		definition:
			"Part of the sea where a boat may sail, measured from the nearest coast: I all seas, II up to 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV ports and bays.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "internal waters",
		definition:
			"Ports, bays and the sea between the low-water line and the straight baseline. Croatia has sovereignty there.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "territorial sea",
		definition:
			"Belt of sea 12 NM wide, measured from the baseline. Croatia has sovereignty there, and foreign vessels may cross it by innocent passage.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "gross tonnage",
		aka: ["GT"],
		definition:
			"Volume of a vessel found by measuring it. It has no unit, so it is written as a plain number.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "initial survey",
		definition:
			"Survey on dry land before a boat is entered in the register. The harbour master's office uses it to check that the boat is fit to sail.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "regular survey",
		definition:
			"Survey at set intervals. Up to 20 years of age: commercial and public boats every 2 years, personal boats over 7 m or over 15 kW with e.g. a toilet or gas cooker every 5.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "extraordinary survey",
		definition:
			"Survey outside the schedule: after an accident, a major repair, a conversion or a change to commercial use, and when safety is in doubt. After an accident it comes before sailing on.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "skipper category",
		aka: ["category A", "category B", "category C"],
		definition:
			"Level of powers. A: from age 15, boat up to 7 m and 15 kW, areas IIIa to IV. B: from age 16, areas III and IV, yachts up to 18 m. C: from age 18, and beyond 12 NM.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "passenger",
		definition:
			"Anyone on a vessel except children under one year and people who work on it. A boat may carry at most 12 passengers.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "exclusive economic zone",
		aka: ["EEZ"],
		definition:
			"Sea beyond the outer edge of the territorial sea, towards the open sea. Croatia has sovereign rights and jurisdiction there, but not sovereignty.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "continental shelf",
		definition:
			"The seabed and the ground beneath it outside the territorial sea. Croatia has sovereign rights and jurisdiction there.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "innocent passage",
		definition:
			"Right of a foreign vessel to cross Croatian territorial sea by the shortest usual route, without stopping or delay. It may stop only for ordinary navigation, distress, force majeure or to help others.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Ordinance on the Safety of Maritime Navigation",
		definition:
			"Ordinance (NN 52/25, amended in NN 40/26) on sailing in Croatian waters. It sets the distances from the shore, the 8 knot limit and the rules for divers.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Ordinance on Order in Ports",
		definition:
			"Ordinance (NN 72/21) that sets what is banned in a port, for example swimming, diving, fire and tying up to navigation marks.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "design category",
		definition:
			"Mark of how a vessel is built (A, B, C, D), not your licence. D may only go in area IV and C no further than area III. The limits are in the registration certificate.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default terms;
