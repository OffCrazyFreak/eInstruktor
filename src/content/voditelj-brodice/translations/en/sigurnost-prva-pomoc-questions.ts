import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "sigurnost-prva-pomoc-001",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"How many lifejackets must a boat for personal use (brodica za osobne potrebe) carry?",
		options: [
			{
				id: "a",
				text: "One for each person on the boat, children included",
				correct: true,
			},
			{ id: "b", text: "One, for the skipper", correct: false },
			{
				id: "c",
				text: "Two, regardless of the number of people",
				correct: false,
			},
			{ id: "d", text: "Only for children", correct: false },
		],
		explanation:
			"Every person on the boat while it is under way must have a lifejacket, adults and children, in a suitable size.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), equipment table",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-002",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "true-false",
		prompt:
			"A waterproof torch is mandatory in all areas of navigation (područja plovidbe), even in port.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The waterproof torch is on the equipment list for all areas, from IV to I.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), equipment table",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-003",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"From which area of navigation (područje plovidbe) onwards must a boat for personal use have a GNSS receiver, a compass and binoculars?",
		options: [
			{ id: "a", text: "From area III onwards", correct: true },
			{ id: "b", text: "Already in area IV", correct: false },
			{ id: "c", text: "Only in area I", correct: false },
			{ id: "d", text: "Never, it is only a recommendation", correct: false },
		],
		explanation:
			"Navigation equipment (GNSS, illuminated compass, binoculars, up-to-date charts) is required when you sail in area III or beyond.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), equipment table",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-004",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"In which areas must a boat for personal use carry parachute flares and hand flares?",
		options: [
			{ id: "a", text: "In areas II and I", correct: true },
			{ id: "b", text: "In all areas", correct: false },
			{ id: "c", text: "Only in area IV", correct: false },
			{ id: "d", text: "From IIIc onwards", correct: false },
		],
		explanation:
			"Pyrotechnic signalling devices (flares, hand flares, smoke signal) are required only for sailing in areas II and I.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), equipment table",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-005",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"What is the safety wristband (kill cord) on a personal watercraft (skuter) or a fast inflatable boat for?",
		options: [
			{
				id: "a",
				text: "It stops the engine if the skipper falls off the vessel",
				correct: true,
			},
			{
				id: "b",
				text: "It switches on a light when it gets dark",
				correct: false,
			},
			{ id: "c", text: "It sends a call for help", correct: false },
			{ id: "d", text: "It measures the speed of the vessel", correct: false },
		],
		explanation:
			"The wristband is connected by a cord to the engine switch. When the skipper falls, the cord pulls out the switch and the engine stops, so the vessel does not race off without them.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-006",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "multi",
		prompt:
			"What must the people riding a personal watercraft wear? (Select all that are correct.)",
		options: [
			{ id: "a", text: "A lifejacket", correct: true },
			{ id: "b", text: "A safety helmet", correct: true },
			{ id: "c", text: "A diving suit", correct: false },
			{ id: "d", text: "A hand flare", correct: false },
		],
		explanation:
			"Everyone on the personal watercraft wears a lifejacket and a safety helmet, and the skipper has the safety wristband (kill cord) attached.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-007",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Which of these is a collective lifesaving appliance?",
		options: [
			{ id: "a", text: "A liferaft", correct: true },
			{ id: "b", text: "A lifejacket", correct: false },
			{ id: "c", text: "A lifebuoy", correct: false },
			{ id: "d", text: "A survival suit", correct: false },
		],
		explanation:
			"A liferaft and a lifeboat serve several people at once, so they are collective appliances. A lifejacket, a lifebuoy and a suit are personal.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-008",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "How is an inflatable lifejacket inflated?",
		options: [
			{
				id: "a",
				text: "By pulling the handle that opens the gas cylinder, and it is topped up by blowing",
				correct: true,
			},
			{ id: "b", text: "Only with a pump on the boat", correct: false },
			{
				id: "c",
				text: "It is always inflated and you do not need to do anything",
				correct: false,
			},
		],
		explanation:
			"The handle opens the CO2 cylinder and the lifejacket fills. If it loses some air, you top it up by blowing through the tube.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-009",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt:
			"In which areas must a lifejacket have a whistle and a light that switches on by itself?",
		options: [
			{
				id: "a",
				text: "In areas II and I, and on boats faster than 20 knots at night",
				correct: true,
			},
			{ id: "b", text: "Only in ports", correct: false },
			{ id: "c", text: "Nowhere, it is additional equipment", correct: false },
			{ id: "d", text: "Only on sailing vessels", correct: false },
		],
		explanation:
			"The Ordinance requires a lifejacket with a whistle and a self-activating light in areas II and I, and closer to the coast when a boat faster than 20 knots sails at night.",
		ruleRef:
			"Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), equipment table",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-010",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"At night you see a red rocket slowly descending on a parachute. What does it mean?",
		options: [
			{
				id: "a",
				text: "A distress signal, someone needs help",
				correct: true,
			},
			{ id: "b", text: "Fireworks in a nearby port", correct: false },
			{ id: "c", text: "Fishers marking their nets", correct: false },
			{ id: "d", text: "A warning of bad weather", correct: false },
		],
		explanation:
			"A red rocket with a parachute is an international distress signal (signal pogibelji). Report it on VHF channel 16 or on 195 and help if you can without danger to yourself.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-011",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "What is the SOS signal when given by light or sound?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "sos" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Three short, three long, three short", correct: true },
			{ id: "b", text: "Three long, three short, three long", correct: false },
			{ id: "c", text: "Five short", correct: false },
			{ id: "d", text: "One long every two minutes", correct: false },
		],
		explanation:
			"SOS in Morse code is three dots, three dashes, three dots. Five short blasts mean ‘I do not understand your intention’, and one long blast every two minutes is a fog signal.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-012",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "What colour is the smoke used as a distress signal?",
		options: [
			{ id: "a", text: "Orange", correct: true },
			{ id: "b", text: "Green", correct: false },
			{ id: "c", text: "Blue", correct: false },
			{ id: "d", text: "White", correct: false },
		],
		explanation:
			"A distress smoke canister gives off orange smoke, which is easy to see by day from a ship and from the air.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-013",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"A person on a boat slowly and repeatedly raises and lowers outstretched arms. What does this signal?",
		options: [
			{
				id: "a",
				text: "They need help, it is a distress signal",
				correct: true,
			},
			{ id: "b", text: "They are greeting you", correct: false },
			{
				id: "c",
				text: "They are showing you to go around them",
				correct: false,
			},
			{
				id: "d",
				text: "They are asking you to slow down because of divers",
				correct: false,
			},
		],
		explanation:
			"Slowly raising and lowering outstretched arms is an official distress signal. It is not a wave of greeting.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-014",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "multi",
		prompt:
			"Which of these signals are distress signals? (Select all that are correct.)",
		options: [
			{ id: "a", text: "A red hand flare", correct: true },
			{ id: "b", text: "Continuous sounding of the siren", correct: true },
			{ id: "c", text: "One prolonged sound signal", correct: false },
			{
				id: "d",
				text: "Gunshots at intervals of about one minute",
				correct: true,
			},
		],
		explanation:
			"A hand flare, continuous sound and shots every minute are distress signals. One prolonged sound signal is a warning, for example when you approach a bend that you cannot see around.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-015",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"You may use petrol for the fire with which you give a distress signal.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Petrol ignites explosively and can set the whole boat on fire. For a signal fire use something that burns and gives dense smoke, but never petrol.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-016",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "How is a distress signal given by voice over the radio?",
		options: [
			{
				id: "a",
				text: "MAYDAY, said three times on VHF channel 16",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE, once on any channel",
				correct: false,
			},
			{ id: "c", text: "PAN PAN on channel 70", correct: false },
			{ id: "d", text: "HELP on channel 10", correct: false },
		],
		explanation:
			"Distress (pogibelj) is announced with the word MAYDAY, three times, on channel 16. PAN PAN is urgency and SECURITE is a safety message.",
		ruleRef: "COLREG, Annex IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-017",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"You may give a distress signal when you have simply run out of fuel in a calm sea and nobody is in danger.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"A distress signal is for serious danger to life. For a breakdown or an empty tank without immediate danger, ask for help in another way, for example with an urgency call (PAN PAN) or by phone.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-018",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Which phone number do you call to reach MRCC Rijeka?",
		options: [
			{ id: "a", text: "195", correct: true },
			{ id: "b", text: "9155", correct: false },
			{ id: "c", text: "192", correct: false },
			{ id: "d", text: "1987", correct: false },
		],
		explanation:
			"MRCC Rijeka (the national maritime rescue coordination centre) can be reached on 195.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-019",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "multi",
		prompt:
			"How can you call the search and rescue service at sea? (Select all that are correct.)",
		options: [
			{ id: "a", text: "By phone on 195", correct: true },
			{ id: "b", text: "By phone on 112", correct: true },
			{ id: "c", text: "Over VHF channel 16", correct: true },
			{ id: "d", text: "With a message on social media", correct: false },
		],
		explanation:
			"You call for help on 195 (MRCC Rijeka), 112 or VHF channel 16. Social media are not a way to report distress.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-020",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt:
			"Who are the sub-centres of the maritime search and rescue service?",
		options: [
			{ id: "a", text: "Harbour master's offices", correct: true },
			{ id: "b", text: "Marinas", correct: false },
			{ id: "c", text: "Police stations", correct: false },
			{ id: "d", text: "Tourist boards", correct: false },
		],
		explanation:
			"The national centre is MRCC Rijeka, and the sub-centres are eight harbour master's offices (lučke kapetanije). Their branch offices (ispostave) are coastal observation units.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-021",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "true-false",
		prompt:
			"When you notice an oil slick on the sea, you should report it with the exact position.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"Everyone taking part in navigation must report any pollution or danger they notice as soon as possible, with the exact position, and wait for instructions.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-022",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt: "A small fire has broken out on the boat. What do you do first?",
		options: [
			{
				id: "a",
				text: "Start putting it out at once, first with a portable extinguisher",
				correct: true,
			},
			{
				id: "b",
				text: "Wait to see whether it goes out by itself",
				correct: false,
			},
			{ id: "c", text: "Jump into the sea at once", correct: false },
			{
				id: "d",
				text: "Open the throttle so the wind puts out the flame",
				correct: false,
			},
		],
		explanation:
			"A fire on a boat is put out at once, while it is small, with every means available, and always with a portable extinguisher. The extra air from the speed only fans it.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-023",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt: "Which portable extinguisher is usually best for a small boat?",
		options: [
			{ id: "a", text: "A dry powder extinguisher", correct: true },
			{ id: "b", text: "A water extinguisher", correct: false },
			{ id: "c", text: "A bucket of seawater", correct: false },
		],
		explanation:
			"A dry powder extinguisher works on fuel, oil and electrical fires, so it is usually the best choice for small boats.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-024",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "true-false",
		prompt: "Burning petrol is best put out with water.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Petrol floats on water, so water only spreads it and the fire grows. Put it out with powder, foam or by smothering.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-025",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Seawater is coming into the boat. What do you do?",
		options: [
			{
				id: "a",
				text: "Get the water out by every means and close the opening temporarily",
				correct: true,
			},
			{ id: "b", text: "Abandon the boat at once", correct: false },
			{
				id: "c",
				text: "Speed up so that the water drains out through the stern",
				correct: false,
			},
			{
				id: "d",
				text: "Wait for the water to stop coming in by itself",
				correct: false,
			},
		],
		explanation:
			"First try to save the boat: get the water out with a pump and a bucket, and close the hole. You abandon the boat only when that fails, on the skipper's order.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-026",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "multi",
		prompt:
			"The boat has run aground. What do you establish first? (Select all that are correct.)",
		options: [
			{ id: "a", text: "What the bottom is like", correct: true },
			{
				id: "b",
				text: "Whether water is coming into the boat",
				correct: true,
			},
			{
				id: "c",
				text: "How big the damage is and how much of the hull is on the bottom",
				correct: true,
			},
			{
				id: "d",
				text: "How much fuel has been used on the trip",
				correct: false,
			},
		],
		explanation:
			"Only when you know the bottom, the damage and whether water is coming in do you decide whether you may be pulled off the shoal or whether it is safer to stay and ask for help.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-027",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"The boat is sinking and you cannot save it. What does the skipper try to do?",
		options: [
			{
				id: "a",
				text: "Move it out of the fairway and run it aground on a suitable bottom, taking care of the people",
				correct: true,
			},
			{
				id: "b",
				text: "Leave it in the middle of the fairway so that others can see it",
				correct: false,
			},
			{ id: "c", text: "Speed up towards the open sea", correct: false },
		],
		explanation:
			"A sunken boat in the fairway (plovni put) is dangerous for others. If possible, it is run aground on a suitable bottom, but rescuing people comes first.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-028",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"Your boat has collided with another. When may you leave the scene of the collision?",
		options: [
			{
				id: "a",
				text: "When you have established that the people on the other boat are safe and you have exchanged details",
				correct: true,
			},
			{
				id: "b",
				text: "At once, if your boat is not damaged",
				correct: false,
			},
			{
				id: "c",
				text: "When the police arrive, regardless of the other boat",
				correct: false,
			},
			{ id: "d", text: "When the other boat leaves first", correct: false },
		],
		explanation:
			"You must not leave until you have established that the people on the other vessel are safe. You help as much as you can and you must exchange details.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-029",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Is a salvage reward due?",
		options: [
			{
				id: "a",
				text: "For saving people it is not due, for saving property a fair reward is due",
				correct: true,
			},
			{
				id: "b",
				text: "It is always due, for both people and property",
				correct: false,
			},
			{ id: "c", text: "It is never due", correct: false },
			{ id: "d", text: "It is due only for saving people", correct: false },
		],
		explanation:
			"Saving people is a duty and there is no reward for it. For saved property a fair reward is due, up to its value at most.",
		ruleRef: "Maritime Code (Pomorski zakonik)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-030",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "single",
		prompt:
			"If you find yourself in cold sea wearing a lifejacket, how do you best keep warm?",
		options: [
			{
				id: "a",
				text: "Stay in your clothes, keep still, and pull your knees to your chest",
				correct: true,
			},
			{
				id: "b",
				text: "Take your clothes off so you can swim more easily",
				correct: false,
			},
			{ id: "c", text: "Swim fast to warm up", correct: false },
			{
				id: "d",
				text: "Take the lifejacket off so you can move more easily",
				correct: false,
			},
		],
		explanation:
			"Moving in the water cools the body faster. Clothes and a curled-up position keep the heat in, and the lifejacket keeps you afloat without using up your strength.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-031",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "true-false",
		prompt:
			"If the boat has capsized but is floating, it is better to stay with it than to swim towards a distant shore.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"Rescuers see a boat more easily than a head in the sea, and swimming uses up strength and heat. Stay with the boat and hold on to it.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-032",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt:
			"In the exam for boat skipper B (voditelj brodice B), what counts as proof that you do not have to take the first-aid test?",
		options: [
			{
				id: "a",
				text: "A driving licence or another document showing passed first aid",
				correct: true,
			},
			{ id: "b", text: "An identity card", correct: false },
			{
				id: "c",
				text: "A certificate from a swimming course",
				correct: false,
			},
			{
				id: "d",
				text: "Nothing, everyone takes the first-aid test",
				correct: false,
			},
		],
		explanation:
			"Anyone who has written proof of passed first aid from another body does not take it again. In practice, a copy of the driving licence is attached.",
		ruleRef:
			"Ordinance on Boats and Yachts (Pravilnik o brodicama i jahtama, NN 27/05 and amendments), Art. 63",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-033",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt: "Battery acid is what kind of source of injury?",
		options: [
			{ id: "a", text: "Chemical", correct: true },
			{ id: "b", text: "Mechanical", correct: false },
			{ id: "c", text: "Thermal", correct: false },
		],
		explanation:
			"Injuries on a boat are divided into thermal (exhaust manifold, fire), mechanical (falls, blows) and chemical (acid, combustion gases).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-034",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"An adult does not react and does not breathe normally. In what ratio do you perform resuscitation?",
		options: [
			{
				id: "a",
				text: "30 chest compressions, then 2 breaths",
				correct: true,
			},
			{ id: "b", text: "5 compressions, then 1 breath", correct: false },
			{ id: "c", text: "15 breaths, then 2 compressions", correct: false },
			{ id: "d", text: "Only breaths, no compressions", correct: false },
		],
		explanation:
			"According to the guidelines for adult resuscitation you give 30 compressions to the centre of the chest, then 2 breaths, and repeat until help arrives.",
		ruleRef: "European Resuscitation Council (ERC) guidelines",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-035",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"A person pulled out of the sea is unconscious but breathing normally. What do you do?",
		options: [
			{
				id: "a",
				text: "Put them in the recovery position and keep checking their breathing",
				correct: true,
			},
			{ id: "b", text: "Start chest compressions", correct: false },
			{ id: "c", text: "Sit them up and give them water", correct: false },
			{
				id: "d",
				text: "Leave them on their back and go for help",
				correct: false,
			},
		],
		explanation:
			"The recovery position keeps the airway open. You keep watching them, and if they stop breathing normally, you start resuscitation.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-036",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "multi",
		prompt:
			"What do you do with a hypothermic person who is conscious? (Select all that are correct.)",
		options: [
			{
				id: "a",
				text: "Take off their wet clothes and wrap them in blankets",
				correct: true,
			},
			{ id: "b", text: "Give them a warm, sweet drink", correct: true },
			{
				id: "c",
				text: "Give them alcohol to warm them up",
				correct: false,
			},
			{
				id: "d",
				text: "Rub their arms and legs hard",
				correct: false,
			},
		],
		explanation:
			"You warm a hypothermic person slowly: dry, wrapped up, with a warm drink if they can swallow. Alcohol and rubbing widen the blood vessels and speed up the loss of heat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-037",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"After a whole day in the sun, a crew member has a headache, is red in the face and is confused. What do you do?",
		options: [
			{
				id: "a",
				text: "Move them into the shade, cool them with wet towels and call for help",
				correct: true,
			},
			{
				id: "b",
				text: "Cover them with a blanket to warm them up",
				correct: false,
			},
			{ id: "c", text: "Let them rest in the sun", correct: false },
			{ id: "d", text: "Give them alcohol to relax", correct: false },
		],
		explanation:
			"These are signs of heatstroke. Call 112 at once (at sea also 195), move them into the shade and cool them until help arrives.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-038",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt: "How do you start resuscitating a person who has drowned?",
		options: [
			{
				id: "a",
				text: "With 5 breaths, then 30 compressions and 2 breaths",
				correct: true,
			},
			{
				id: "b",
				text: "Turn them upside down so that the water comes out",
				correct: false,
			},
			{
				id: "c",
				text: "Wait for them to cough up the water by themselves",
				correct: false,
			},
		],
		explanation:
			"In drowning the main problem is lack of oxygen, so the guidelines recommend 5 breaths first. Do not waste time trying to get the water out.",
		ruleRef: "European Resuscitation Council (ERC) guidelines",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
