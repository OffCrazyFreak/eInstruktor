import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "propisi-001",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Which hull length matches the term boat (brodica)?",
		options: [
			{ id: "a", text: "More than 2.5 m and at most 15 m", correct: true },
			{ id: "b", text: "More than 5 m and at most 24 m", correct: false },
			{
				id: "c",
				text: "Any length, if the vessel has an engine",
				correct: false,
			},
			{ id: "d", text: "At most 12 m", correct: false },
		],
		explanation:
			"A boat (brodica) is a sea vessel longer than 2.5 m and no longer than 15 m, or with engines more powerful than 5 kW, that may carry at most 12 passengers.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-002",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "What is a yacht (jahta)?",
		options: [
			{ id: "a", text: "Any vessel with a cabin", correct: false },
			{
				id: "b",
				text: "A vessel for sport and leisure longer than 15 m that may carry at most 12 passengers in addition to the crew",
				correct: true,
			},
			{ id: "c", text: "A sailing vessel longer than 10 m", correct: false },
			{
				id: "d",
				text: "A vessel authorised to carry more than 12 passengers",
				correct: false,
			},
		],
		explanation:
			"A yacht (jahta) is meant for sport and leisure, is longer than 15 m and may carry at most 12 passengers in addition to the crew, whether or not it is rented out.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-003",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"A vessel 12 m long is authorised to carry 40 passengers. What is it under the regulations?",
		options: [
			{
				id: "a",
				text: "A boat (brodica), because it is shorter than 15 m",
				correct: false,
			},
			{ id: "b", text: "A yacht (jahta)", correct: false },
			{
				id: "c",
				text: "A ship (brod), because it may carry more than 12 passengers",
				correct: true,
			},
		],
		explanation:
			"A ship (brod) is a vessel longer than 15 m or authorised to carry more than 12 passengers. One of the two conditions is enough, so even a shorter vessel can be a ship.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-004",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"How many people may a vessel no longer than 2.5 m carry at the same time?",
		options: [
			{ id: "a", text: "One", correct: false },
			{ id: "b", text: "Two", correct: true },
			{ id: "c", text: "Three", correct: false },
			{ id: "d", text: "As many as fit", correct: false },
		],
		explanation:
			"A vessel 2.5 m long or shorter may carry at most two people at the same time.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 6",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-005",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"An inflatable boat 2.3 m long with a 6 kW engine is a boat (brodica) under the regulations.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"It is shorter than 2.5 m, but the total engine power is more than 5 kW, and that is enough for it to be a boat (brodica).",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 4",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-006",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Who is not counted as a passenger?",
		options: [
			{ id: "a", text: "A child under one year old", correct: true },
			{ id: "b", text: "A child under 12 years old", correct: false },
			{
				id: "c",
				text: "The owner of the boat when not in charge of it",
				correct: false,
			},
			{
				id: "d",
				text: "A friend who does not pay for the trip",
				correct: false,
			},
		],
		explanation:
			"A passenger is every person on a vessel except children under one year old and people employed on the vessel.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-007",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt: "A kayak 4 m long is a boat (brodica) under the regulations.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Canoes, kayaks, gondolas, pedalos and boards are expressly not boats (brodice), regardless of length.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-008",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"A personal watercraft with water-jet drive (skuter) is a boat shorter than:",
		options: [
			{ id: "a", text: "2.5 m", correct: false },
			{ id: "b", text: "4 m", correct: true },
			{ id: "c", text: "6 m", correct: false },
			{ id: "d", text: "7 m", correct: false },
		],
		explanation:
			"A personal watercraft (skuter) is a boat shorter than 4 m with an engine and a jet pump, on which the person sits, stands or kneels.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-009",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt:
			"How far from the nearest coast does area of navigation III (područje plovidbe III) extend?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "III" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "6 NM", correct: false },
			{ id: "b", text: "12 NM", correct: true },
			{ id: "c", text: "20 NM", correct: false },
			{ id: "d", text: "To the limit of the territorial sea", correct: false },
		],
		explanation:
			"Area III extends up to 12 NM from the nearest coast of the mainland or an island. Inside it are the narrower areas IIIa (6 NM), IIIb (3 NM) and IIIc (1 NM).",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-010",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt:
			"What is the limit of area of navigation II (područje plovidbe II)?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "II" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "The whole Adriatic Sea", correct: false },
			{
				id: "b",
				text: "20 NM from the nearest coast of the mainland or an island",
				correct: true,
			},
			{ id: "c", text: "12 NM from the coast of the mainland", correct: false },
			{
				id: "d",
				text: "Internal sea waters of the Republic of Croatia",
				correct: false,
			},
		],
		explanation:
			"Today, area II is navigation up to 20 NM from the nearest coast.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-011",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "How far from the coast does area IIIb extend?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "IIIb" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "1 NM", correct: false },
			{ id: "b", text: "3 NM", correct: true },
			{ id: "c", text: "6 NM", correct: false },
			{ id: "d", text: "12 NM", correct: false },
		],
		explanation:
			"IIIa extends to 6 NM, IIIb to 3 NM and IIIc to 1 NM from the coast of the mainland or an island.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-012",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "What does area of navigation IV cover?",
		options: [
			{ id: "a", text: "Sea up to 1 NM from the coast", correct: false },
			{
				id: "b",
				text: "Harbours, bays, river mouths and rivers as far as they are navigable from the sea",
				correct: true,
			},
			{ id: "c", text: "Marinas only", correct: false },
			{ id: "d", text: "All lakes and rivers in Croatia", correct: false },
		],
		explanation:
			"Area IV is harbours, bays, river mouths and rivers up to the limit to which they are navigable from the seaward side.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-013",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "single",
		prompt:
			"What kind of boat may a boat skipper (voditelj brodice) of category A operate?",
		options: [
			{
				id: "a",
				text: "A boat for personal use up to 7 m with an engine up to 15 kW",
				correct: true,
			},
			{
				id: "b",
				text: "A boat up to 12 m with an engine up to 30 kW",
				correct: false,
			},
			{ id: "c", text: "Any boat, but only in a harbour", correct: false },
			{ id: "d", text: "A yacht up to 18 m", correct: false },
		],
		explanation:
			"Category A covers boats for personal use (brodice za osobne potrebe) up to 7 m long with a propulsion engine up to 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), NN 27/05 and amendments, Art. 70",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-014",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "multi",
		prompt:
			"In which areas may a boat skipper of category A navigate? Select all correct answers.",
		media: {
			visual: "navigation-areas-map",
			props: { certificate: "A" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "IIIa", correct: true },
			{ id: "b", text: "IIIc", correct: true },
			{ id: "c", text: "IV", correct: true },
			{ id: "d", text: "III (up to 12 NM)", correct: false },
		],
		explanation:
			"Category A allows areas IIIa, IIIb, IIIc and IV, so at most 6 NM from the coast. For area III up to 12 NM you need B.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), NN 27/05 and amendments, Art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-015",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "true-false",
		prompt:
			"A person aged 16 with a category B certificate may operate a boat with a 20 kW engine.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"A boat with an engine more powerful than 15 kW may be operated by a category B skipper only after turning 18. Until then, the limit is 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), NN 27/05 and amendments, Art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-016",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"How old do you need to be for a boat skipper's certificate of category B?",
		options: [
			{ id: "a", text: "At least 15", correct: false },
			{ id: "b", text: "At least 16", correct: true },
			{ id: "c", text: "At least 18", correct: false },
			{ id: "d", text: "At least 21", correct: false },
		],
		explanation:
			"For category B you need to be at least 16, for A 15, and for C 18.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), NN 27/05 and amendments, Art. 52",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-017",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Up to what length may a category B boat skipper command a yacht for personal use?",
		options: [
			{ id: "a", text: "Up to 15 m", correct: false },
			{ id: "b", text: "Up to 18 m", correct: true },
			{ id: "c", text: "Up to 24 m", correct: false },
			{ id: "d", text: "May not command a yacht", correct: false },
		],
		explanation:
			"Certificate B allows command of a yacht up to 18 m for personal use, or rented out without a crew. For yachts the limit is 18 m of length.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), NN 27/05 and amendments, Art. 81 in conjunction with NN 13/20, Art. 48",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-018",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"In which area of navigation may a personal watercraft with water-jet drive (skuter) navigate?",
		options: [
			{ id: "a", text: "Only in IIIc", correct: true },
			{ id: "b", text: "Up to IIIa", correct: false },
			{ id: "c", text: "In the whole of area III", correct: false },
			{ id: "d", text: "Only in harbours", correct: false },
		],
		explanation:
			"A personal watercraft (skuter) may navigate only in area IIIc, up to 1 NM from the coast, and only in the internal sea waters and the territorial sea of the Republic of Croatia.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-019",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt: "A boat was built in design category D. Where may it navigate?",
		options: [
			{ id: "a", text: "Only in area IV", correct: true },
			{ id: "b", text: "Up to area III", correct: false },
			{
				id: "c",
				text: "Anywhere, if the skipper has category B",
				correct: false,
			},
		],
		explanation:
			"The design category says what kind of sea the vessel was built for. Category D corresponds only to area IV, regardless of the skipper's licence.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 37",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-020",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "multi",
		prompt:
			"Which documents must be on board a boat for personal use while it is under way? Select all correct answers.",
		options: [
			{ id: "a", text: "The boat's registration certificate", correct: true },
			{
				id: "b",
				text: "The boat skipper's certificate of competence",
				correct: true,
			},
			{ id: "c", text: "The invoice for buying the boat", correct: false },
			{ id: "d", text: "The construction certificate", correct: false },
		],
		explanation:
			"The registration certificate (upisni list) and the skipper's certificate (uvjerenje voditelja) must always be on board. The invoice and the construction certificate are needed for registration, not while sailing.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-021",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: "A boat has the marking “ST 123456”. What kind of boat is it?",
		options: [
			{
				id: "a",
				text: "A boat for personal use registered in Split",
				correct: true,
			},
			{
				id: "b",
				text: "A commercial boat registered in Split",
				correct: false,
			},
			{ id: "c", text: "A public-service boat", correct: false },
			{
				id: "d",
				text: "A foreign boat on a temporary stay",
				correct: false,
			},
		],
		explanation:
			"On a boat for personal use (brodica za osobne potrebe), the port-of-registry letters come before the NIB (the boat's national identification number). A commercial boat would have the marking “123456 ST”, and a public-service boat “RH 123456 ST”.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-022",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: "Which boat must have a compulsory liability insurance policy?",
		options: [
			{ id: "a", text: "Every boat longer than 5 m", correct: false },
			{
				id: "b",
				text: "A boat with an engine of total power above 15 kW",
				correct: true,
			},
			{ id: "c", text: "Only a boat for commercial use", correct: false },
			{
				id: "d",
				text: "Only a boat that navigates in area III",
				correct: false,
			},
		],
		explanation:
			"All domestic and foreign boats with a propulsion engine more powerful than 15 kW must have a valid liability insurance policy in Croatian waters.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-023",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Which boat must an owner resident in Croatia enter in the register of boats (očevidnik brodica)?",
		options: [
			{ id: "a", text: "Only a boat longer than 7 m", correct: false },
			{
				id: "b",
				text: "A boat longer than 2.5 m or with an engine more powerful than 5 kW",
				correct: true,
			},
			{ id: "c", text: "Only a boat with a built-in engine", correct: false },
			{ id: "d", text: "Only a boat that the owner rents out", correct: false },
		],
		explanation:
			"Registration is compulsory for a boat longer than 2.5 m or with a total engine power above 5 kW, when the owner is from Croatia.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-024",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Within what time must you report a maritime incident to the harbour master's office (lučka kapetanija)?",
		options: [
			{
				id: "a",
				text: "No later than 12 hours after the incident",
				correct: true,
			},
			{ id: "b", text: "No later than 3 days", correct: false },
			{ id: "c", text: "By the end of the season", correct: false },
			{ id: "d", text: "Only if someone is injured", correct: false },
		],
		explanation:
			"An incident is reported within no more than 12 hours of the event or of the moment you learn about it. A more serious accident you report immediately.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts), NN 13/20, Art. 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-025",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"A boat has had a maritime accident. What must the owner do before continuing to navigate?",
		options: [
			{ id: "a", text: "Request an extraordinary survey", correct: true },
			{
				id: "b",
				text: "Wait for the next regular survey",
				correct: false,
			},
			{ id: "c", text: "Only inform the insurer", correct: false },
			{
				id: "d",
				text: "Nothing, if the boat still sails",
				correct: false,
			},
		],
		explanation:
			"After an accident the boat's seaworthiness must be established again. That is why the owner requests an extraordinary survey (izvanredni pregled) before sailing any further.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-026",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"How often does a commercial boat younger than 20 years go for a regular survey?",
		options: [
			{ id: "a", text: "Every year", correct: false },
			{ id: "b", text: "Every 2 years", correct: true },
			{ id: "c", text: "Every 5 years", correct: false },
			{ id: "d", text: "Only when the owner changes", correct: false },
		],
		explanation:
			"Commercial and public-service boats (brodice za gospodarske i javne namjene) up to 20 years old have a regular survey (redovni pregled) every 2 years, and a survey out of the water every 4 years.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-027",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt: "Who inspects yachts and establishes their seaworthiness?",
		options: [
			{
				id: "a",
				text: "Croatian Register of Shipping (Hrvatski registar brodova, HRB)",
				correct: true,
			},
			{ id: "b", text: "Port authority (Lučka uprava)", correct: false },
			{
				id: "c",
				text: "Hydrographic Institute of the Republic of Croatia (Hrvatski hidrografski institut)",
				correct: false,
			},
			{ id: "d", text: "Plovput", correct: false },
		],
		explanation:
			"Boats are inspected by the harbour master's office (lučka kapetanija) or its branch office (ispostava), and yachts by the Croatian Register of Shipping (Hrvatski registar brodova), which issues the certificate of the yacht's seaworthiness.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-028",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"How close to the shore may a power-driven boat 8 m long come in normal navigation?",
		options: [
			{ id: "a", text: "20 m", correct: false },
			{ id: "b", text: "50 m", correct: true },
			{ id: "c", text: "150 m", correct: false },
			{ id: "d", text: "200 m", correct: false },
		],
		explanation:
			"Vessels shorter than 15 m must not navigate closer than 50 m from the shore, vessels from 15 to 30 m closer than 150 m, and vessels longer than 30 m closer than 300 m. You may go closer only to enter or to berth, at reduced speed.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation), Art. 49, para. 1 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-029",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Where may a planing boat or a personal watercraft plane?",
		options: [
			{ id: "a", text: "Further than 50 m from the shore", correct: false },
			{ id: "b", text: "Further than 150 m from the shore", correct: false },
			{
				id: "c",
				text: "Further than 300 m from the shore, where planing is not prohibited",
				correct: true,
			},
			{ id: "d", text: "Anywhere outside a harbour", correct: false },
		],
		explanation:
			"Planing is allowed only further than 300 m from the shore and only where the harbour master's office (lučka kapetanija) has not prohibited it.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation), Art. 50, para. 2 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-030",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"What is the maximum speed at which you may navigate in the strip up to 300 m from the shore, unless otherwise prescribed?",
		options: [
			{ id: "a", text: "3 knots", correct: false },
			{ id: "b", text: "5 knots", correct: false },
			{ id: "c", text: "8 knots", correct: true },
			{ id: "d", text: "10 knots", correct: false },
		],
		explanation:
			"In the strip up to 300 m from the shore, at most 8 knots (čvor), with special care (NN 52/25, Art. 50, para. 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation), Art. 50, para. 1 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-031",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "single",
		prompt: "Who supervises the boat, its equipment, documents and crew?",
		options: [
			{
				id: "a",
				text: "The harbour master's office and its branch offices",
				correct: true,
			},
			{ id: "b", text: "The tourist board", correct: false },
			{
				id: "c",
				text: "The marina where the boat is moored",
				correct: false,
			},
			{
				id: "d",
				text: "The Hydrographic Institute of the Republic of Croatia",
				correct: false,
			},
		],
		explanation:
			"Boats are supervised by authorised officers and inspectors of the harbour master's offices (lučke kapetanije) and their branch offices (ispostave).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-032",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"What kind of diver's marker buoy (balon) does a diver tow on the surface of the sea?",
		options: [
			{
				id: "a",
				text: "Blue, at least 20 cm in diameter",
				correct: false,
			},
			{
				id: "b",
				text: "Yellow or orange, at least 30 cm in diameter",
				correct: true,
			},
			{
				id: "c",
				text: "White with a red stripe, of any size",
				correct: false,
			},
			{
				id: "d",
				text: "Green, at least 50 cm in diameter",
				correct: false,
			},
		],
		explanation:
			"A person spearfishing or doing another activity under the sea must tow a yellow or orange buoy at least 30 cm in diameter on the surface (NN 72/21, Art. 51). When you see one, slow down and give it a wide berth.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-033",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "true-false",
		prompt:
			"It is good practice to put passengers ashore before refuelling and to let them board again only once the fuel has been filled.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"Petrol vapours catch fire easily, so it is safer for only the crew to be on the boat while you refuel. The regulation in force today does not expressly require this: the Pravilnik o redu u lukama (Ordinance on Order in Ports; NN 72/21, Art. 38) refers to the regulations on dangerous substances for refuelling.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-034",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "single",
		prompt:
			"A 9 m boat is navigating 0.5 NM from the harbour entrance and meets a large ferry. What applies?",
		options: [
			{
				id: "a",
				text: "The boat must keep clear of the ferry",
				correct: true,
			},
			{
				id: "b",
				text: "Whoever is on the right-hand side has priority",
				correct: false,
			},
			{
				id: "c",
				text: "The ferry must keep clear because it is faster",
				correct: false,
			},
			{
				id: "d",
				text: "Whoever sounds the horn first has priority",
				correct: false,
			},
		],
		explanation:
			"Vessels up to 20 m long, in harbours and within a semicircle of 1 NM from the harbour entrance, must keep clear of larger vessels (NN 52/25, Art. 46, para. 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation), Art. 46, para. 1 (NN 52/25)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-035",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "multi",
		prompt: "What is prohibited in a harbour? Select all correct answers.",
		options: [
			{
				id: "a",
				text: "Tying the boat to a navigation mark",
				correct: true,
			},
			{ id: "b", text: "Swimming or diving", correct: true },
			{
				id: "c",
				text: "Navigating at reduced speed towards the berth",
				correct: false,
			},
			{
				id: "d",
				text: "Keeping the propeller running when you are not manoeuvring",
				correct: true,
			},
		],
		explanation:
			"In a harbour it is prohibited to tie up to navigation safety structures (Art. 45, para. 1, point 3) and to keep the propeller running except for a necessary manoeuvre (point 11). Bathing, swimming and diving in a harbour are prohibited without exception (Art. 49). Going slowly towards the berth is exactly what you should do.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Ordinance on the Conditions and Manner of Maintaining Order in Ports), Art. 45 and 49 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-036",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"What is the least distance from the shore of a natural bathing area at which you may anchor?",
		options: [
			{ id: "a", text: "50 m", correct: false },
			{ id: "b", text: "100 m", correct: false },
			{ id: "c", text: "150 m", correct: true },
			{ id: "d", text: "300 m", correct: false },
		],
		explanation:
			"Art. 53, para. 9 of NN 52/25 prohibits anchoring closer than 150 m from the shore of a natural bathing area.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation), Art. 53, para. 9 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-037",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "true-false",
		prompt:
			"For category B, practical training before the exam is already compulsory.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Practical training for B has only been announced by the reform. The regulation has not yet been adopted, so for A and B the requirements are age and a passed exam.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-038",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "true-false",
		prompt:
			"To sit the boat skipper exam (ispit za voditelja brodice) for category A or B, you must first complete a course.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"For A and B the only requirements are age and a passed exam. A course can help you, but it is not compulsory.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-039",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "single",
		prompt: "What is the boat skipper exam (ispit za voditelja brodice) like?",
		options: [
			{
				id: "a",
				text: "An oral exam before a three-member examining board",
				correct: true,
			},
			{ id: "b", text: "A computer test with 20 questions", correct: false },
			{ id: "c", text: "A drive in a boat with an examiner", correct: false },
			{
				id: "d",
				text: "A written test sent by post",
				correct: false,
			},
		],
		explanation:
			"The exam is oral, before a three-member examining board, subject by subject. A computer exam and a practical drive have so far only been announced.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-040",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"How far from the shore of a natural bathing area may bathers swim?",
		options: [
			{ id: "a", text: "At most 50 m", correct: false },
			{ id: "b", text: "At most 100 m", correct: true },
			{ id: "c", text: "At most 150 m", correct: false },
			{ id: "d", text: "At most 300 m", correct: false },
		],
		explanation:
			"Bathers are prohibited from swimming further than 100 m from the shore of a natural bathing area (NN 72/21, Art. 53, para. 2). The exception is swimming beside their own safely anchored vessel with its propeller stopped.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Ordinance on the Conditions and Manner of Maintaining Order in Ports), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-041",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Where may bathers swim in a designated bathing area?",
		options: [
			{
				id: "a",
				text: "Only inside the fenced-off water area of the bathing area",
				correct: true,
			},
			{
				id: "b",
				text: "Up to 100 m from the shore, including outside the fence",
				correct: false,
			},
			{ id: "c", text: "Up to 50 m from the fence", correct: false },
			{ id: "d", text: "Anywhere there are no boats", correct: false },
		],
		explanation:
			"In a designated bathing area bathers may swim only inside the fenced-off water area (NN 72/21, Art. 53, para. 1). The fence consists of buoys and a rope.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Ordinance on the Conditions and Manner of Maintaining Order in Ports), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-042",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"A bather may swim outside the fence of a designated bathing area if they are a good swimmer.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"The ban applies to all bathers, however well they swim: swimming outside the fenced-off water area of a designated bathing area is not allowed (NN 72/21, Art. 53, para. 1). The exception is swimming beside their own safely anchored vessel with its propeller stopped.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Ordinance on the Conditions and Manner of Maintaining Order in Ports), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-043",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"A power-driven boat may pass slowly through a designated bathing area if it watches out for bathers.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Navigation by vessels is prohibited in the area of a designated bathing area (NN 72/21, Art. 50, para. 2). Only a pedalo and a paddleboard are allowed (NN 52/25, Art. 49, para. 5).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Ordinance on the Conditions and Manner of Maintaining Order in Ports), Art. 50, para. 2 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-044",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"What is the maximum blood alcohol level that a boat skipper may have while navigating?",
		options: [
			{ id: "a", text: "None, 0.0 g/kg", correct: false },
			{ id: "b", text: "At most 0.5 g/kg", correct: true },
			{ id: "c", text: "At most 0.8 g/kg", correct: false },
			{ id: "d", text: "At most 1.0 g/kg", correct: false },
		],
		explanation:
			"The master, crew members and the boat skipper may have at most 0.5 g/kg of alcohol in the blood (alkohol u krvi; Pomorski zakonik, Art. 134, para. 2). Drugs and other substances that change the state of consciousness are prohibited completely.",
		ruleRef: "Pomorski zakonik (Maritime Code), Art. 134, para. 2",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
