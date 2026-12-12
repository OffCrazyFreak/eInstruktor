import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "svjetla-znakovi-001",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "How wide an arc of the horizon does a masthead light cover?",
		options: [
			{ id: "a", text: "112.5 degrees", correct: false },
			{ id: "b", text: "135 degrees", correct: false },
			{ id: "c", text: "225 degrees", correct: true },
			{ id: "d", text: "360 degrees", correct: false },
		],
		explanation:
			"A masthead light (jarbolno svjetlo) is white and shines through 225 degrees: from right ahead and round to 22.5 degrees abaft the beam (iza poprečnice) on both sides. So it covers the same arc as both sidelights together.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-002",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "What colour is the sidelight on the starboard side of a vessel?",
		options: [
			{ id: "a", text: "Green", correct: true },
			{ id: "b", text: "Red", correct: false },
			{ id: "c", text: "White", correct: false },
			{ id: "d", text: "Yellow", correct: false },
		],
		explanation:
			"Green is on the right, red is on the left. Each sidelight (bočno svjetlo) shines through 112.5 degrees, from right ahead to a little abaft the beam.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-003",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "How wide an arc of the horizon does a sternlight cover?",
		options: [
			{ id: "a", text: "112.5 degrees", correct: false },
			{ id: "b", text: "135 degrees", correct: true },
			{ id: "c", text: "180 degrees", correct: false },
			{ id: "d", text: "225 degrees", correct: false },
		],
		explanation:
			"A sternlight (krmeno svjetlo) is white and shines through 135 degrees towards the rear. Together with the masthead light (225) it makes a full circle of 360 degrees.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-004",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "true-false",
		prompt: "Navigation lights are switched on only at night and never by day.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Lights are shown from sunset to sunrise, but also by day when visibility is reduced, for example in fog or heavy rain.",
		ruleRef: "COLREG, Rule 20",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-005",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "What does a towing light look like?",
		options: [
			{
				id: "a",
				text: "Yellow, 135 degrees, above the sternlight",
				correct: true,
			},
			{ id: "b", text: "White, 225 degrees, on the mast", correct: false },
			{
				id: "c",
				text: "Yellow all-round, at the top of the mast",
				correct: false,
			},
			{
				id: "d",
				text: "Red, 135 degrees, below the sternlight",
				correct: false,
			},
		],
		explanation:
			"A towing light (žuto svjetlo za tegljenje) has the same arc as the sternlight, but it is yellow and sits vertically above it. So from astern you can see at once that the vessel is pulling something.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-006",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"At night you see a red and a green light side by side ahead of you, and a white light above them. What does it mean?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{
				id: "a",
				text: "The vessel is heading straight for you",
				correct: true,
			},
			{
				id: "b",
				text: "The vessel is turning its stern to you and moving away",
				correct: false,
			},
			{ id: "c", text: "The vessel is at anchor", correct: false },
			{
				id: "d",
				text: "The vessel is passing sideways, from left to right",
				correct: false,
			},
		],
		explanation:
			"You see both sidelights at the same time only when you are looking right at the bow of the vessel. The white light above them is the masthead light of a power-driven vessel, so it is coming towards you.",
		ruleRef: "COLREG, Rule 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-007",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Ahead of you, you see only a green light and a white masthead light above it. How is this vessel moving?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "starboard" },
		},
		options: [
			{ id: "a", text: "It is heading straight for you", correct: false },
			{
				id: "b",
				text: "You see its starboard side, it is going from your left to your right",
				correct: true,
			},
			{
				id: "c",
				text: "You see its port side, it is going from your right to your left",
				correct: false,
			},
			{
				id: "d",
				text: "It is moving away from you, with its stern towards you",
				correct: false,
			},
		],
		explanation:
			"Green is on the starboard side, so the vessel is showing you its starboard side. When you look at someone's starboard side, their bow points to your right, so it is passing from left to right.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-008",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "B",
		type: "single",
		prompt:
			"What is the minimum prescribed range of a masthead light on a ship 50 m long or longer?",
		options: [
			{ id: "a", text: "2 nautical miles", correct: false },
			{ id: "b", text: "3 nautical miles", correct: false },
			{ id: "c", text: "6 nautical miles", correct: true },
			{ id: "d", text: "12 nautical miles", correct: false },
		],
		explanation:
			"On a ship 50 m or longer, the masthead light must be visible at 6 miles, and the sidelights, sternlight and all-round lights at 3 miles. Smaller vessels have shorter ranges.",
		ruleRef: "COLREG, Rule 22",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-009",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Which lights must a power-driven boat (brodica) shorter than 7 m, whose maximum speed is no more than 7 knots, show?",
		options: [
			{
				id: "a",
				text: "A white all-round light, and sidelights if possible",
				correct: true,
			},
			{
				id: "b",
				text: "Masthead light, sidelights and sternlight",
				correct: false,
			},
			{ id: "c", text: "Only sidelights", correct: false },
			{ id: "d", text: "It does not need to show any lights", correct: false },
		],
		explanation:
			"A single white all-round light (kružno svjetlo) is enough for the smallest and slowest power-driven boats. If they can be fitted, sidelights are also recommended.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-010",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A power-driven boat (brodica) 10 m long is under way at night. Which lights may it show instead of the masthead light and sternlight?",
		options: [
			{
				id: "a",
				text: "One white all-round light, together with sidelights",
				correct: true,
			},
			{
				id: "b",
				text: "Two white all-round lights in a vertical line",
				correct: false,
			},
			{
				id: "c",
				text: "Only a red and a green sidelight",
				correct: false,
			},
			{ id: "d", text: "A yellow all-round light", correct: false },
		],
		explanation:
			"A power-driven vessel shorter than 12 m may replace the masthead light and the sternlight with one white all-round light. The sidelights must still be lit.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-011",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Which lights does a power-driven ship 30 m long show while under way?",
		options: [
			{
				id: "a",
				text: "Masthead light, sidelights and sternlight",
				correct: true,
			},
			{
				id: "b",
				text: "Two masthead lights, sidelights and sternlight",
				correct: false,
			},
			{ id: "c", text: "Only a white all-round light", correct: false },
			{
				id: "d",
				text: "Sidelights and a yellow towing light",
				correct: false,
			},
		],
		explanation:
			"A power-driven ship shorter than 50 m needs one masthead light, two sidelights and a sternlight. It may have a second masthead light, but does not have to.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-012",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A ship 50 m or longer carries two masthead lights. How are they positioned?",
		options: [
			{
				id: "a",
				text: "The forward one is lower, the after one is higher",
				correct: true,
			},
			{
				id: "b",
				text: "The forward one is higher, the after one is lower",
				correct: false,
			},
			{
				id: "c",
				text: "Both are at the same height, side by side",
				correct: false,
			},
			{
				id: "d",
				text: "One is at the bow, the other at the stern below deck",
				correct: false,
			},
		],
		explanation:
			"The after masthead light is higher than the forward one. When the two lights are exactly one above the other, the ship is coming straight at you, and when they move apart, you can see which way it is turning.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-013",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"You are looking at a vessel from exactly astern. Which of its lights do you see?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Only the white sternlight", correct: true },
			{ id: "b", text: "The sternlight and both sidelights", correct: false },
			{
				id: "c",
				text: "The masthead light and the sternlight",
				correct: false,
			},
			{ id: "d", text: "The red and the green light", correct: false },
		],
		explanation:
			"The sidelights and the masthead light do not shine to the rear. From astern you see only the sternlight, unless the vessel is towing, in which case a yellow light also burns above it.",
		ruleRef: "COLREG, Rule 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-014",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "true-false",
		prompt:
			"A boat shorter than 7 m that can travel at 20 knots may show only one white all-round light at night.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Only a white all-round light is allowed for a boat shorter than 7 m that cannot go faster than 7 knots. A faster boat must also have sidelights.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-015",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "multi",
		prompt:
			"A power-driven ship 80 m long is coming straight at you. Which of its lights do you see? (Mark all correct answers.)",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-over-50m", view: "bow" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Two white masthead lights, exactly one above the other",
				correct: true,
			},
			{ id: "b", text: "Red sidelight", correct: true },
			{ id: "c", text: "Green sidelight", correct: true },
			{ id: "d", text: "White sternlight", correct: false },
		],
		explanation:
			"From the front you see both masthead lights in the same vertical line and both sidelights. The sternlight shines only towards the rear.",
		ruleRef: "COLREG, Rules 21 and 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-016",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "B",
		type: "single",
		prompt:
			"Which additional light does an air-cushion vessel show when it is not displacing water?",
		options: [
			{ id: "a", text: "A yellow flashing all-round light", correct: true },
			{ id: "b", text: "A blue flashing all-round light", correct: false },
			{ id: "c", text: "Two red all-round lights", correct: false },
			{ id: "d", text: "A green all-round light at the bow", correct: false },
		],
		explanation:
			"In addition to the ordinary lights of a power-driven vessel, a hovercraft (lebdjelica) shows a yellow flashing all-round light (žuto bljeskajuće kružno svjetlo). Rule 23(b) requires it when the vessel is not displacing water.",
		ruleRef: "COLREG, Rule 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-017",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"A sailing vessel 12 m long is under way at night, under sail only. Which lights does it show?",
		options: [
			{
				id: "a",
				text: "Sidelights and a sternlight, or a tricolour lantern at the top of the mast instead of them",
				correct: true,
			},
			{
				id: "b",
				text: "Masthead light, sidelights and sternlight",
				correct: false,
			},
			{ id: "c", text: "Only a white all-round light", correct: false },
			{
				id: "d",
				text: "A red light above a white all-round light",
				correct: false,
			},
		],
		explanation:
			"A sailing vessel under sail has no white masthead light. A sailing vessel shorter than 20 m may combine the sidelights and the sternlight in one tricolour lantern (trobojna svjetiljka) at the top of the mast.",
		ruleRef: "COLREG, Rule 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-018",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Which sailing vessel may use a tricolour lantern at the top of the mast?",
		options: [
			{ id: "a", text: "One shorter than 7 m", correct: false },
			{ id: "b", text: "One shorter than 12 m", correct: false },
			{ id: "c", text: "One shorter than 20 m", correct: true },
			{ id: "d", text: "One shorter than 50 m", correct: false },
		],
		explanation:
			"A tricolour lantern is allowed for sailing vessels shorter than 20 m. While it is lit, the sailing vessel must not show any other sidelights or sternlight.",
		ruleRef: "COLREG, Rule 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-019",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "true-false",
		prompt:
			"A sailing vessel that is under way with its sails up and its engine running counts as a power-driven vessel.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"As soon as the engine drives the vessel, it is a power-driven vessel, whatever the sails are doing. At night it shows the lights of a power-driven vessel, and by day a cone with its apex down.",
		ruleRef: "COLREG, Rules 3 and 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-020",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"What must a rowing boat 4 m long have when it is out at night and does not show sailing-vessel lights?",
		options: [
			{
				id: "a",
				text: "A lantern showing a white light, kept ready and lit in good time",
				correct: true,
			},
			{
				id: "b",
				text: "A tricolour lantern at the top of the mast",
				correct: false,
			},
			{ id: "c", text: "Two red all-round lights", correct: false },
			{
				id: "d",
				text: "Nothing, rowing boats are not covered by the rules",
				correct: false,
			},
		],
		explanation:
			"A rowing boat may show the lights of a sailing vessel. If it does not, it must have a white lantern ready. Light it in good time to prevent a collision.",
		ruleRef: "COLREG, Rule 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-021",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"On a sailing vessel you see a red and a green sidelight and a white light on the forward side of the mast. What does it mean?",
		options: [
			{
				id: "a",
				text: "The sailing vessel is under engine and behaves as a power-driven vessel",
				correct: true,
			},
			{ id: "b", text: "The sailing vessel is at anchor", correct: false },
			{
				id: "c",
				text: "The sailing vessel is under sail only",
				correct: false,
			},
			{
				id: "d",
				text: "The sailing vessel is not under command",
				correct: false,
			},
		],
		explanation:
			"Only a power-driven vessel has a white masthead light. If a sailing vessel switches it on, it has started its engine and the rules for power-driven vessels apply to it.",
		ruleRef: "COLREG, Rules 23 and 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-022",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Which light does a boat 20 m long show at anchor?",
		options: [
			{
				id: "a",
				text: "One white all-round light in the forward part",
				correct: true,
			},
			{ id: "b", text: "Sidelights and a sternlight", correct: false },
			{ id: "c", text: "Two red all-round lights", correct: false },
			{ id: "d", text: "Masthead light and sternlight", correct: false },
		],
		explanation:
			"A vessel at anchor shorter than 50 m shows one white all-round light (anchor light, svjetlo sidrenja) where it can best be seen. The sidelights are switched off because the vessel is not under way.",
		ruleRef: "COLREG, Rule 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-023",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"You see two red all-round lights, one above the other. What is this vessel signalling?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "not-under-command", view: "beam" },
		},
		options: [
			{ id: "a", text: "It is not under command", correct: true },
			{ id: "b", text: "It is constrained by her draught", correct: false },
			{ id: "c", text: "It is fishing", correct: false },
			{ id: "d", text: "It is a pilot vessel on duty", correct: false },
		],
		explanation:
			"Two red all-round lights mean that the vessel cannot keep out of the way (steering or engine failure and the like). You must give way to it.",
		ruleRef: "COLREG, Rule 27",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-024",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"What do three all-round lights in a vertical line mean: red, white, red?",
		options: [
			{
				id: "a",
				text: "A vessel restricted in her ability to manoeuvre",
				correct: true,
			},
			{
				id: "b",
				text: "A vessel engaged in mine clearance",
				correct: false,
			},
			{ id: "c", text: "A vessel aground", correct: false },
			{ id: "d", text: "A tug with a long tow", correct: false },
		],
		explanation:
			"Red, white, red is shown by a vessel that cannot easily turn aside because of its work, for example a dredger, a cable ship or a ship supplying another ship while under way.",
		ruleRef: "COLREG, Rule 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-025",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "What does a vessel that is trawling show?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "trawler", view: "beam" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "A green all-round light above a white all-round light",
				correct: true,
			},
			{
				id: "b",
				text: "A red all-round light above a white all-round light",
				correct: false,
			},
			{
				id: "c",
				text: "A white all-round light above a red all-round light",
				correct: false,
			},
			{ id: "d", text: "Two green all-round lights", correct: false },
		],
		explanation:
			"A trawler (koćar) shows green over white. When it is making way through the water, it also shows sidelights and a sternlight.",
		ruleRef: "NN 52/25, Art. 29, para. 2 (COLREG, Rule 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-026",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"You see a red all-round light above a white all-round light. Who is this?",
		options: [
			{
				id: "a",
				text: "A fishing vessel that is fishing but not trawling",
				correct: true,
			},
			{ id: "b", text: "A pilot vessel on duty", correct: false },
			{ id: "c", text: "A trawler", correct: false },
			{ id: "d", text: "A ship at anchor longer than 50 m", correct: false },
		],
		explanation:
			"Red over white is shown by a vessel engaged in fishing other than trawling, for example with set nets or longlines. The reverse order, white over red, belongs to a pilot vessel.",
		ruleRef: "NN 52/25, Art. 29, para. 3 (COLREG, Rule 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-027",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Which lights does a pilot vessel show while on duty?",
		options: [
			{
				id: "a",
				text: "A white all-round light above a red all-round light",
				correct: true,
			},
			{
				id: "b",
				text: "A red all-round light above a white all-round light",
				correct: false,
			},
			{
				id: "c",
				text: "A green all-round light above a white all-round light",
				correct: false,
			},
			{
				id: "d",
				text: "Three white all-round lights in a vertical line",
				correct: false,
			},
		],
		explanation:
			"A pilot vessel (peljarski brod) shows white above and red below. Under way it adds sidelights and a sternlight, and at anchor also the anchor light.",
		ruleRef: "COLREG, Rule 29",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-028",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "What do three red all-round lights in a vertical line mean?",
		options: [
			{ id: "a", text: "A vessel constrained by her draught", correct: true },
			{ id: "b", text: "A vessel aground", correct: false },
			{ id: "c", text: "A vessel not under command", correct: false },
			{
				id: "d",
				text: "A vessel engaged in mine clearance",
				correct: false,
			},
		],
		explanation:
			"Three red lights are shown by a large ship that, because of its draught, has to keep to a narrow fairway. You must not make its passage harder.",
		ruleRef: "COLREG, Rule 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-029",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A tug is towing a tow longer than 200 m. How many masthead lights does it show in a vertical line?",
		options: [
			{ id: "a", text: "One", correct: false },
			{ id: "b", text: "Two", correct: false },
			{ id: "c", text: "Three", correct: true },
			{ id: "d", text: "Four", correct: false },
		],
		explanation:
			"A tug has two masthead lights in a vertical line, and three when the tow is longer than 200 m (measured from the stern of the tug to the stern of the last towed object). It also carries sidelights, a sternlight and a yellow towing light.",
		ruleRef: "COLREG, Rule 24",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-030",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Which lights does a ship aground, 40 m long, show?",
		options: [
			{
				id: "a",
				text: "The white all-round anchor light and two red all-round lights in a vertical line",
				correct: true,
			},
			{
				id: "b",
				text: "Only two red all-round lights in a vertical line",
				correct: false,
			},
			{
				id: "c",
				text: "Three red all-round lights in a vertical line",
				correct: false,
			},
			{
				id: "d",
				text: "Sidelights, sternlight and two red all-round lights",
				correct: false,
			},
		],
		explanation:
			"A ship aground is not under way and cannot move away. So it shows the anchor light and, in addition, two red all-round lights, like a vessel not under command.",
		ruleRef: "COLREG, Rule 30",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-031",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A ship shows three green all-round lights (one at the top of the mast and two at the sides). How close are you allowed to get to it?",
		options: [
			{ id: "a", text: "No closer than 1000 m", correct: true },
			{ id: "b", text: "No closer than 100 m", correct: false },
			{ id: "c", text: "No closer than 50 m", correct: false },
			{
				id: "d",
				text: "You may come alongside if you ask it by VHF",
				correct: false,
			},
		],
		explanation:
			"Three green lights are shown by a ship that is clearing mines. It is dangerous to come closer to it than 1000 m.",
		ruleRef: "COLREG, Rule 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-032",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"By day you see a ship with one black ball in its forward part. What does it mean?",
		media: { visual: "day-shapes", props: { state: "anchored" } },
		options: [
			{ id: "a", text: "The ship is at anchor", correct: true },
			{ id: "b", text: "The ship is aground", correct: false },
			{ id: "c", text: "The ship is not under command", correct: false },
			{ id: "d", text: "The ship is fishing", correct: false },
		],
		explanation:
			"By day, one ball means the same as the white all-round light of a ship at anchor at night.",
		ruleRef: "COLREG, Rule 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-033",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "What do three black balls in a vertical line mean?",
		media: { visual: "day-shapes", props: { state: "aground" } },
		options: [
			{ id: "a", text: "The ship is aground", correct: true },
			{ id: "b", text: "The ship is at anchor", correct: false },
			{
				id: "c",
				text: "The ship is constrained by her draught",
				correct: false,
			},
			{ id: "d", text: "The ship is not under command", correct: false },
		],
		explanation:
			"One ball means at anchor, two balls mean not under command, and three balls in a vertical line mean aground.",
		ruleRef: "COLREG, Rule 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-034",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Which day shape does a sailing vessel show when it is under way using both sails and engine?",
		media: {
			visual: "day-shapes",
			props: { state: "motor-sailing" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "A black cone with its apex down", correct: true },
			{ id: "b", text: "A black cone with its apex up", correct: false },
			{ id: "c", text: "A black ball", correct: false },
			{ id: "d", text: "A black cylinder", correct: false },
		],
		explanation:
			"A cone with its apex down tells others that this is a sailing vessel under engine, so the rules for power-driven vessels apply to it.",
		ruleRef: "COLREG, Rule 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-035",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Two black cones joined at their apexes, one above the other, mean:",
		options: [
			{ id: "a", text: "The vessel is engaged in fishing", correct: true },
			{
				id: "b",
				text: "The vessel is towing a tow longer than 200 m",
				correct: false,
			},
			{
				id: "c",
				text: "The vessel is constrained by her draught",
				correct: false,
			},
			{ id: "d", text: "The vessel is at anchor", correct: false },
		],
		explanation:
			"Cones joined at their apexes (the shape of an hourglass) are the sign of fishing.",
		ruleRef: "NN 52/25, Art. 29, paras. 2 and 3 (COLREG, Rule 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-036",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Which day shape does a ship constrained by her draught show?",
		options: [
			{ id: "a", text: "A black cylinder", correct: true },
			{ id: "b", text: "Three black balls", correct: false },
			{
				id: "c",
				text: "A ball, a double cone and a ball",
				correct: false,
			},
			{ id: "d", text: "A cone with its apex up", correct: false },
		],
		explanation:
			"A cylinder (valjak, also called cilindar) is the day shape that replaces the three red lights of a ship constrained by her draught.",
		ruleRef: "COLREG, Rule 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-037",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"A ball, a double cone joined at the bases, and a ball, in a vertical line, mean:",
		media: {
			visual: "day-shapes",
			props: { state: "restricted-manoeuvrability" },
		},
		options: [
			{
				id: "a",
				text: "A vessel restricted in her ability to manoeuvre",
				correct: true,
			},
			{ id: "b", text: "A vessel aground", correct: false },
			{
				id: "c",
				text: "A vessel engaged in mine clearance",
				correct: false,
			},
			{ id: "d", text: "An object being towed", correct: false },
		],
		explanation:
			"The arrangement ball, diamond, ball matches the night lights red, white, red. The ball stands for the red light, the diamond for the white one.",
		ruleRef: "COLREG, Rule 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-038",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "true-false",
		prompt:
			"Day shapes are black and are displayed where they can best be seen.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"All day shapes (ball, cone, cylinder, double cone) are black. By day, black is the most visible colour against the sky and the sea.",
		ruleRef: "COLREG, Annex I",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-039",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"The vessel you can see gives one short sound signal. What is it telling you?",
		media: { visual: "sound-signal-player", props: { pattern: "short" } },
		options: [
			{ id: "a", text: "I am altering my course to starboard", correct: true },
			{ id: "b", text: "I am altering my course to port", correct: false },
			{ id: "c", text: "I am operating astern propulsion", correct: false },
			{
				id: "d",
				text: "I do not understand your intentions",
				correct: false,
			},
		],
		explanation:
			"One short blast (kratki signal) means starboard, two short blasts mean port, three short blasts mean going astern.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-040",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "What do three short sound signals mean?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "short-short-short" },
		},
		options: [
			{ id: "a", text: "I am operating astern propulsion", correct: true },
			{ id: "b", text: "I am altering my course to port", correct: false },
			{ id: "c", text: "I am standing still", correct: false },
			{ id: "d", text: "I am asking for help", correct: false },
		],
		explanation:
			"Three short blasts mean that the engine is running astern, so the vessel is slowing down or going backwards.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-041",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "What do five or more short and rapid sound signals mean?",
		media: { visual: "sound-signal-player", props: { pattern: "five-short" } },
		options: [
			{
				id: "a",
				text: "I do not understand your intentions, or I doubt that you are taking enough action to avoid a collision",
				correct: true,
			},
			{ id: "b", text: "I agree to your overtaking", correct: false },
			{ id: "c", text: "I am at anchor", correct: false },
			{ id: "d", text: "I am altering my course to port", correct: false },
		],
		explanation:
			"Five short blasts are the doubt and warning signal. It is given by a vessel that does not know what the other vessel intends, or thinks that the other vessel is not keeping out of the way enough.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-042",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"In a narrow channel, the vessel behind you gives two prolonged and two short signals. What is it asking?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-long-short-short" },
		},
		options: [
			{
				id: "a",
				text: "It wants to overtake you on your port side",
				correct: true,
			},
			{
				id: "b",
				text: "It wants to overtake you on your starboard side",
				correct: false,
			},
			{
				id: "c",
				text: "It agrees that you overtake it",
				correct: false,
			},
			{
				id: "d",
				text: "It has broken down and needs help",
				correct: false,
			},
		],
		explanation:
			"Two prolonged and one short blast mean overtaking on your starboard side, and two prolonged and two short blasts mean overtaking on your port side. The number of short blasts matches the turning signals: one for starboard, two for port.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-043",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"In a narrow channel, how does the vessel being overtaken say that it agrees?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-short-long-short" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Prolonged, short, prolonged, short",
				correct: true,
			},
			{ id: "b", text: "One prolonged", correct: false },
			{ id: "c", text: "Five short", correct: false },
			{ id: "d", text: "Two short", correct: false },
		],
		explanation:
			"Agreement is prolonged, short, prolonged, short. If it does not answer, or answers with five short blasts, you do not overtake.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-044",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "About how long does a prolonged sound signal last?",
		options: [
			{ id: "a", text: "1 second", correct: false },
			{ id: "b", text: "2 to 3 seconds", correct: false },
			{ id: "c", text: "4 to 6 seconds", correct: true },
			{ id: "d", text: "10 seconds", correct: false },
		],
		explanation:
			"A short blast lasts about 1 second, a prolonged blast 4 to 6 seconds.",
		ruleRef: "COLREG, Rule 32",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-045",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"You are approaching a bend in the channel, or a headland, behind which you cannot see. Which signal do you give?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "One prolonged blast, and a vessel on the other side answers with one prolonged blast",
				correct: true,
			},
			{ id: "b", text: "Five short", correct: false },
			{ id: "c", text: "One short", correct: false },
			{
				id: "d",
				text: "None, signals are given only when the vessels can see each other",
				correct: false,
			},
		],
		explanation:
			"One prolonged blast warns vessels around the bend that you are coming. Anyone who hears it on the other side answers with one prolonged blast too.",
		ruleRef: "COLREG, Rule 34",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-046",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Which signal does a power-driven vessel making way through the water give in fog?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-making-way" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "One prolonged blast, at intervals of no more than 2 minutes",
				correct: true,
			},
			{
				id: "b",
				text: "Two prolonged blasts, every minute",
				correct: false,
			},
			{
				id: "c",
				text: "One prolonged and two short blasts, every 5 minutes",
				correct: false,
			},
			{ id: "d", text: "Bell for 5 seconds every minute", correct: false },
		],
		explanation:
			"A power-driven vessel making way through the water gives one prolonged blast, and the interval between signals must not be longer than 2 minutes.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-047",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "In fog you hear two prolonged signals. Who is giving them?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-stopped" },
		},
		options: [
			{
				id: "a",
				text: "A power-driven vessel that is under way but not making way through the water",
				correct: true,
			},
			{ id: "b", text: "A vessel at anchor", correct: false },
			{ id: "c", text: "A sailing vessel", correct: false },
			{
				id: "d",
				text: "A power-driven vessel making way through the water",
				correct: false,
			},
		],
		explanation:
			"Two prolonged blasts are given by a power-driven vessel that is under way (not at anchor or made fast) but is standing still, for example with its engine switched off.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-048",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "How does a vessel at anchor make itself heard in fog?",
		options: [
			{
				id: "a",
				text: "By ringing the bell rapidly for about 5 seconds, at least once a minute",
				correct: true,
			},
			{
				id: "b",
				text: "With one prolonged blast every 2 minutes",
				correct: false,
			},
			{
				id: "c",
				text: "With five short blasts every 30 seconds",
				correct: false,
			},
			{
				id: "d",
				text: "Not at all, a vessel at anchor is in nobody's way",
				correct: false,
			},
		],
		explanation:
			"A vessel at anchor rings the bell at the bow (pramac) for about 5 seconds, and the interval must not be longer than 1 minute. A ship 100 m or longer then immediately strikes a gong at the stern (krma) as well.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-049",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "In fog, how does a vessel aground differ from one at anchor?",
		options: [
			{
				id: "a",
				text: "Before and after the rapid ringing it gives three separate strokes on the bell",
				correct: true,
			},
			{ id: "b", text: "It rings for twice as long", correct: false },
			{
				id: "c",
				text: "Instead of the bell it gives five short blasts on the siren",
				correct: false,
			},
			{
				id: "d",
				text: "It does not differ, both give the same signal",
				correct: false,
			},
		],
		explanation:
			"A vessel aground gives the same signal as one at anchor, but it frames it with three clear, separate strokes on the bell before and after the ringing.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-050",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "multi",
		prompt:
			"Who gives one prolonged and two short signals in fog? (Mark all correct answers.)",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-long-short-short" },
		},
		options: [
			{ id: "a", text: "A sailing vessel under way", correct: true },
			{ id: "b", text: "A vessel engaged in fishing", correct: true },
			{
				id: "c",
				text: "A motor yacht making way through the water",
				correct: false,
			},
			{ id: "d", text: "A vessel not under command", correct: true },
		],
		explanation:
			"One prolonged and two short blasts are given by vessels that find it harder to keep out of the way: a sailing vessel, a fishing vessel, a tug, a vessel not under command, a vessel restricted in her ability to manoeuvre and a vessel constrained by her draught. An ordinary motor yacht gives only one prolonged blast.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-051",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "B",
		type: "single",
		prompt: "What do the rules require of a vessel shorter than 12 m in fog?",
		options: [
			{
				id: "a",
				text: "It does not have to give the prescribed signals, but it must give some other effective sound signal at intervals of no more than 2 minutes",
				correct: true,
			},
			{
				id: "b",
				text: "It does not have to give any sound signal",
				correct: false,
			},
			{ id: "c", text: "It must have a bell and a gong", correct: false },
			{
				id: "d",
				text: "It may sail in fog only with an escort",
				correct: false,
			},
		],
		explanation:
			"Small vessels often have no powerful horn or bell. So they may use another means, for example a whistle or a horn, but they must signal at least every 2 minutes.",
		ruleRef: "COLREG, Rule 35",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
