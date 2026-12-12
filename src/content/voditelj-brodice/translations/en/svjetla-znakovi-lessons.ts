import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-i-sektori-svjetala",
		area: "svjetla-znakovi",
		order: 1,
		title: "Types of lights and their sectors",
		summary: "Which lights exist, what colour they are and where they shine.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"At night you cannot see the hull of another vessel, only its lights. From them you have to read three things: **what** the vessel is, **where** it is going and **whether you need to do anything**.\n\nLights are switched on from sunset to sunrise. They are also switched on by day when visibility is poor, for example in fog or heavy rain.",
			},
			{
				type: "table",
				level: "common",
				caption: "Basic lights",
				columns: ["Light", "Colour", "Arc", "Where it shines"],
				rows: [
					[
						"Masthead light (jarbolno svjetlo)",
						"white",
						"225°",
						"ahead and to the sides, to a little abaft the beam (iza poprečnice)",
					],
					[
						"Starboard sidelight (bočno desno)",
						"green",
						"112.5°",
						"from the bow to starboard, to a little abaft the beam",
					],
					[
						"Port sidelight (bočno lijevo)",
						"red",
						"112.5°",
						"from the bow to port, to a little abaft the beam",
					],
					["Sternlight (krmeno svjetlo)", "white", "135°", "astern"],
					[
						"Towing light (žuto svjetlo za tegljenje)",
						"yellow",
						"135°",
						"astern, above the sternlight",
					],
					[
						"All-round light (kružno svjetlo)",
						"white, red, green or yellow",
						"360°",
						"in all directions",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Turn around the vessel and watch which lights you see from which direction.",
				props: { focus: "sectors", vessel: "power-12-50m" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Together these lights give a full circle, so from every direction you see at least one light.\n\nThe limit is 22.5° abaft the beam (the beam line, poprečnica, is the line at right angles to the vessel's fore-and-aft line, straight out from the side). Beyond that limit you see only the sternlight.",
			},
			{
				type: "remember",
				level: "common",
				title: "Remember",
				items: [
					"Starboard (desni bok) is green, port (lijevi bok) is red.",
					"You see both sidelights together: the vessel is heading straight for you.",
					"You see only the white sternlight: you are looking at the vessel from astern, it is moving away from you or you are overtaking it.",
					"Yellow above the sternlight: the vessel is towing something.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-006",
			},
			{
				type: "table",
				level: "B",
				caption: "Minimum range of lights in nautical miles (nautička milja)",
				columns: ["Length of vessel", "Masthead", "Side", "Stern", "All-round"],
				rows: [
					["50 m and over", "6", "3", "3", "3"],
					["12 to 50 m", "5 (3 if shorter than 20 m)", "2", "2", "2"],
					["shorter than 12 m", "2", "1", "2", "2"],
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-007",
			},
		],
		cheatSheet: [
			"Masthead white 225°, stern white 135°, sidelights 112.5° each.",
			"Starboard green, port red.",
			"Lights burn from sunset to sunrise and in restricted visibility.",
			"The yellow towing light sits above the sternlight.",
		],
		source: "original",
	},
	{
		slug: "svjetla-motornih-plovila",
		area: "svjetla-znakovi",
		order: 2,
		title: "Lights of power-driven vessels",
		summary:
			"Which lights a power-driven vessel shows, depending on its length.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A power-driven vessel (motorno plovilo) is any vessel propelled by an engine. A sailing vessel under engine is also a power-driven vessel, even when the sails are up (see the lesson Sailing vessels and rowing boats).\n\nThe longer the vessel, the more lights it has.",
			},
			{
				type: "table",
				level: "common",
				caption: "Power-driven vessels underway",
				columns: ["Vessel", "Lights"],
				rows: [
					[
						"Shorter than 7 m and not faster than 7 knots",
						"white all-round light (kružno svjetlo); sidelights (bočna svjetla) if possible",
					],
					[
						"Shorter than 12 m",
						"sidelights and a white all-round light, or masthead light (jarbolno svjetlo), sidelights and sternlight (krmeno svjetlo)",
					],
					["12 to 50 m", "masthead light, sidelights and sternlight"],
					[
						"50 m and over",
						"two masthead lights (the rear one higher), sidelights and sternlight",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Change the length of the vessel and compare the lights from ahead, from the side and from astern.",
				props: { focus: "power-driven", vessel: "power-over-50m" },
			},
			{
				type: "example",
				level: "common",
				title: "What you see from each direction",
				markdown:
					"From ahead: masthead light, red and green.\n\nFrom the starboard side (desni bok): masthead light and green.\n\nFrom the port side (lijevi bok): masthead light and red.\n\nFrom astern: only the sternlight.",
			},
			{
				type: "text",
				level: "A",
				markdown:
					"With category A you operate a boat (brodica) up to 7 m and 15 kW. If your boat can go faster than 7 knots, and with such an engine it usually can, a white all-round light alone is not enough. You also need sidelights.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A white masthead light means an engine.",
					"Up to 12 m you may replace the masthead light and the sternlight with one white all-round light.",
					"Over 50 m there are two masthead lights: when they are in the same vertical line, the ship is heading straight for you.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-010",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A hovercraft (plovilo na zračnom jastuku, lebdjelica), when it travels without displacing water (above the water), shows a **yellow flashing all-round light** in addition to the lights of a power-driven vessel.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-015",
			},
		],
		cheatSheet: [
			"Under 7 m and up to 7 kn: white all-round light.",
			"Under 12 m: sidelights and a white all-round light.",
			"12 to 50 m: masthead light, sidelights, sternlight.",
			"Over 50 m: two masthead lights, the rear one higher.",
		],
		source: "original",
	},
	{
		slug: "svjetla-jedrilica-i-vesla",
		area: "svjetla-znakovi",
		order: 3,
		title: "Sailing vessels and rowing boats",
		summary:
			"Lights of sailing vessels, the tricolour lantern and what a motor-sailer is.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A sailing vessel (jedrilica) under sail alone **has no white masthead light**. Its lights are in the table below.\n\nA **tricolour lantern (trobojna svjetiljka)** at the masthead combines the sidelights and the sternlight in one. It can be seen better over the waves. While the tricolour is lit, the separate sidelights and sternlight must not be lit.",
			},
			{
				type: "table",
				level: "common",
				caption: "Sailing vessels and oars",
				columns: ["Vessel", "Lights"],
				rows: [
					["Sailing vessel of any length", "sidelights and sternlight"],
					[
						"Sailing vessel shorter than 20 m",
						"sidelights and sternlight, or a tricolour at the masthead",
					],
					[
						"Sailing vessel, optional extra",
						"red over green all-round lights at the masthead (not together with the tricolour)",
					],
					[
						"Sailing vessel shorter than 7 m",
						"sidelights and sternlight if possible; otherwise a white torch kept ready",
					],
					["Rowing boat", "as a sailing vessel, or a white torch kept ready"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Compare a sailing vessel under sail and a sailing vessel under engine.",
				props: { focus: "sailing", vessel: "sailing-under-20m" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"When a sailing vessel starts its engine, it becomes a **power-driven vessel**. It shows the masthead light, and by day a black cone with the apex down. It also loses the priority (prednost) that a sailing vessel has over power-driven vessels.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Sailing vessel under sail: no white masthead light.",
					"Tricolour lantern: only up to 20 m and without separate sidelights and sternlight.",
					"Sailing vessel under engine = power-driven vessel.",
					"Rowing boat: sailing-vessel lights or a white torch kept ready.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-021",
			},
		],
		cheatSheet: [
			"Sailing vessel under sail: sidelights and sternlight, no masthead light.",
			"Under 20 m it may show a tricolour at the masthead.",
			"Under engine: lights of a power-driven vessel and a cone apex down.",
			"Oars and small sailing vessels: sailing-vessel lights or a white torch kept ready.",
		],
		source: "original",
	},
	{
		slug: "svjetla-posebnih-plovila",
		area: "svjetla-znakovi",
		order: 4,
		title: "Fishing vessels, tugs, anchored and special vessels",
		summary:
			"All-round lights in a vertical line that tell you what a vessel is doing.",
		level: "common",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Vessels that are working or in trouble show **all-round lights (kružna svjetla) one above the other**. You read them from top to bottom.\n\nIf such a vessel is moving through the water, it also shows the ordinary lights (sidelights and sternlight, and for some a masthead light).",
			},
			{
				type: "table",
				level: "common",
				caption: "All-round lights, from top to bottom",
				columns: ["Vessel", "Lights"],
				rows: [
					[
						"At anchor (usidreno)",
						"white forward; from 50 m a second white aft, lower",
					],
					["Not under command (nesposobno za manevar)", "red, red"],
					[
						"Aground (nasukano)",
						"anchor lights (svjetla sidrenja) and red, red",
					],
					[
						"Restricted in ability to manoeuvre (ograničene sposobnosti manevriranja)",
						"red, white, red",
					],
					["Constrained by draught (ograničeno gazom)", "red, red, red"],
					["Trawler (koćar)", "green, white"],
					["Other fishing", "red, white"],
					["Pilot vessel on duty (peljarski brod u službi)", "white, red"],
					[
						"Vessel engaged in mine clearance",
						"three green (at the top of the mast and two at the sides)",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Choose the state of the vessel and look at its lights at night.",
				props: { focus: "special", vessel: "trawler" },
			},
			{
				type: "remember",
				level: "common",
				title: "Quick tricks",
				items: [
					"White over red: pilot.",
					"Red over white: fishing vessel.",
					"Green over white: trawler.",
					"Two reds: cannot get out of the way. Three reds: deep draught.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **tug (tegljač)** shows two masthead lights in a vertical line, or three if the tow is longer than 200 m. In addition it has sidelights, a sternlight and a yellow towing light (see the lesson Types of lights and their sectors). A towed object shows sidelights and a sternlight.\n\nAn anchored ship of 100 m and longer must also switch on the working lights on deck.",
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Tug at night: switch the length of the tow and see how many masthead lights there are.",
				props: { vessel: "towing", tow: "long", view: "bow", focus: "special" },
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-026",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Do not come closer than **1000 m** to a ship that is clearing mines.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Vessels shorter than 12 m do not have to show the lights for not under command or restricted in ability to manoeuvre. The exception is diving: a vessel with divers (ronioci) must show that others have to go around it.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-030",
			},
		],
		cheatSheet: [
			"Anchor: one white all-round light, two from 50 m.",
			"Two reds: not under command; with anchor lights: aground.",
			"Red, white, red: restricted in ability to manoeuvre. Three reds: constrained by draught.",
			"Green-white trawler, red-white fishing vessel, white-red pilot.",
			"Tug: two masthead lights (three over 200 m) and yellow above the sternlight.",
		],
		source: "original",
	},
	{
		slug: "dnevni-znakovi",
		area: "svjetla-znakovi",
		order: 5,
		title: "Day shapes",
		summary: "Black shapes that replace the special lights by day.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"By day lights are hard to see, so vessels display **black shapes**: a ball (kugla), a cone (stožac), a cylinder (valjak) and a diamond shape (dvostruki stožac). They are hung where they can be seen best, usually on the mast.\n\nMost shapes follow the lights used at night. Where a red light burns at night, a ball often hangs by day.",
			},
			{
				type: "visual",
				level: "common",
				visual: "day-shapes",
				caption:
					"Put the shapes on the mast for the given state of the vessel.",
				props: { mode: "builder" },
			},
			{
				type: "table",
				level: "common",
				caption: "Day shapes",
				columns: ["State of the vessel", "Shape"],
				rows: [
					["At anchor", "one ball in the fore part of the vessel"],
					["Not under command", "two balls in a vertical line"],
					["Aground", "three balls in a vertical line"],
					[
						"Restricted in ability to manoeuvre",
						"ball, diamond shape (two cones joined base to base), ball",
					],
					["Constrained by draught", "cylinder"],
					["Fishing", "two cones joined apex to apex"],
					["Sailing vessel under engine", "cone with the apex down"],
					[
						"Towing, tow longer than 200 m",
						"diamond shape (two cones joined base to base), on the tug and on the tow",
					],
					[
						"Vessel engaged in mine clearance",
						"three balls (at the top of the mast and two at the sides)",
					],
					[
						"Pilot vessel",
						"flag H (white and red) from the International Code of Signals",
					],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Flag H on a pilot vessel is not required by COLREG but by the Croatian Pravilnik o pomorskom peljarenju (Pilotage Regulations, NN 52/25, art. 17, para. 1): by day a pilot vessel flies flag ‘H’. In the International Code of Signals H means ‘I have a pilot on board’.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Balls count the trouble: one means at anchor, two mean cannot get out of the way, three mean aground.",
					"Cone with the apex down: sailing vessel under engine.",
					"Hourglass (cones with their apexes together): fishing vessel.",
					"Cylinder: constrained by draught.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-035",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-037",
			},
		],
		cheatSheet: [
			"All day shapes are black.",
			"One ball anchor, two balls not under command, three balls aground.",
			"Cone with the apex down: sailing vessel under engine.",
			"Cones apex to apex: fishing; cylinder: draught.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-manevru",
		area: "svjetla-znakovi",
		order: 6,
		title: "Sound signals when vessels can see each other",
		summary:
			"Short and prolonged blasts for turning, going astern, overtaking and bends.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"When vessels can see each other, they tell one another what they are doing with the whistle (zviždaljka). A **short** blast lasts about 1 second, a **prolonged** blast 4 to 6 seconds.",
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Listen to each signal and guess what it means.",
				props: { set: "manoeuvre" },
			},
			{
				type: "table",
				level: "common",
				caption: "Signals in manoeuvring",
				columns: ["Signal", "Meaning"],
				rows: [
					["1 short", "I am altering my course to starboard (desni bok)"],
					["2 short", "I am altering my course to port (lijevi bok)"],
					["3 short", "I am operating astern propulsion"],
					["5 or more short", "I do not understand your intention, take care"],
					[
						"1 prolonged",
						"I am coming from behind a bend or headland; the reply is also 1 prolonged",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"In a narrow channel (uski kanal) overtaking has to be agreed. The vessel behind asks, the vessel ahead answers:\n\n- 2 prolonged and 1 short: I want to pass on your starboard side.\n- 2 prolonged and 2 short: I want to pass on your port side.\n- prolonged, short, prolonged, short: I agree.\n\nWithout agreement you do not overtake. Besides the whistle you can also agree over VHF.",
			},
			{
				type: "visual",
				level: "common",
				visual: "manoeuvre-signals",
				caption:
					"Choose what the vessel behind asks and how the vessel ahead replies.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Number of short blasts: one to starboard, two to port, three astern.",
					"Five short blasts mean doubt and a warning.",
					"One prolonged blast at bends and headlands.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-041",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-042",
			},
		],
		cheatSheet: [
			"Short about 1 s, prolonged 4 to 6 s.",
			"1 short starboard, 2 short port, 3 short astern.",
			"5 short: I do not understand, take care.",
			"Overtaking in a channel: 2 prolonged + 1 or 2 short; agreement prolonged-short-prolonged-short.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		order: 7,
		title: "Sound signals in fog",
		summary:
			"How you announce yourself when you cannot see anything, and how you recognise others.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"In fog vessels cannot see each other, so they announce themselves by sound. Signals are repeated at intervals of **not more than 2 minutes**. Vessels at anchor and aground ring the bell at least **once a minute**.",
			},
			{
				type: "table",
				level: "common",
				caption: "Signals in restricted visibility",
				columns: ["Vessel", "Signal"],
				rows: [
					["Power-driven vessel making way through the water", "1 prolonged"],
					["Power-driven vessel underway but stopped", "2 prolonged"],
					[
						"Sailing vessel, fishing vessel, tug, not under command, restricted in ability to manoeuvre or constrained by draught",
						"1 prolonged and 2 short",
					],
					[
						"At anchor",
						"rapid ringing of the bell for about 5 s; from 100 m also a gong aft",
					],
					["Aground", "3 strokes of the bell, ringing, 3 strokes of the bell"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Signals in fog: who is making the signal?",
				props: { set: "fog" },
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"A prolonged blast in fog lasts **4 to 6 seconds**, the same as in manoeuvring.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"One prolonged: power-driven vessel making way.",
					"Two prolonged: power-driven vessel that is stopped.",
					"Prolonged and two short: a vessel that cannot easily get out of the way.",
					"Bell: anchor. Three strokes before and after: aground.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-047",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A vessel of 12 m and longer must have a whistle (zviždaljka, sirena), from 20 m also a bell, and from 100 m also a gong. A vessel shorter than 12 m does not have to give the prescribed signals, but it must give some other efficient sound signal, at intervals of not more than 2 minutes.\n\nA manned tow signals with 1 prolonged and 3 short, right after the signal of the tug. A pilot vessel may give 4 short blasts as an identity signal in addition to its own signal.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-050",
			},
		],
		cheatSheet: [
			"Signal at intervals of up to 2 minutes, at anchor at least once a minute.",
			"1 prolonged when making way, 2 prolonged when stopped.",
			"Prolonged and 2 short: sailing, fishing, tug, restricted.",
			"Bell for 5 s: anchor; three strokes before and after: aground.",
		],
		source: "original",
	},
];

export default lessons;
