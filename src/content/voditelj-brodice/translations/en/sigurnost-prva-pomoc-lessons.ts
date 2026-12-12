import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "oprema-brodice",
		area: "sigurnost-prva-pomoc",
		order: 1,
		title: "Mandatory boat equipment",
		summary:
			"What a boat for personal use must carry and how the list changes with the distance from the coast.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The equipment is set by the Ordinance on Boats, Small Craft and Yachts (Pravilnik o brodicama, čamcima i jahtama), and how much of each item you need depends on the **purpose** of the boat (brodica) and its **area of navigation** (područje plovidbe). The further you sail from the coast, the longer the list.\n\nThe equipment is divided into hull equipment (anchor (sidro), ropes, bitts), engine equipment, fire-fighting equipment, life-saving appliances, signalling and navigation equipment, and pollution-prevention equipment.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Selection from the list for a boat for personal use (brodica za osobne potrebe)",
				columns: ["Equipment", "Where it is required"],
				rows: [
					[
						"Anchor with anchor rope or chain, spare rope or chain",
						"all areas",
					],
					[
						"Bitt at the bow (pramac), and on boats over 6 m also a bitt at the stern (krma)",
						"all areas",
					],
					[
						"3 mooring lines (as long as the boat and not shorter than 5 m) and a tow line (4 boat lengths)",
						"all areas",
					],
					["Waterproof torch, 2 boxes of matches or a lighter", "all areas"],
					["Bucket with a bailer, rubbish container", "all areas"],
					[
						"Navigation lights",
						"all areas, at night and in restricted visibility",
					],
					["2 oars", "IV, for a boat without an engine"],
					["Lifejacket for every person", "IV to III"],
					["First-aid kit", "IIIc to III"],
					[
						"Radar reflector",
						"from IIIc onwards if the boat is faster than 20 knots; a slower boat needs it in III, II and I",
					],
					["Spare anchor, sound signalling device", "from IIIb onwards"],
					[
						"Emergency steering (sailing boat or one fitted engine)",
						"from IIIa onwards",
					],
					["Lifebuoy", "from III onwards"],
					[
						"GNSS, illuminated compass, binoculars, up-to-date charts, chart-work instruments",
						"from III onwards",
					],
					[
						"Sailing Directions for small craft (Peljar), List of Lights and Fog Signals (Popis svjetala i signala za maglu)",
						"from III onwards",
					],
					["Liferaft or tender", "II and I (commercial boat: III, II and I)"],
					[
						"VHF DSC station (a boat built before 1 July 2006 may keep an ordinary VHF until it gets a new station)",
						"II and I",
					],
					["Lifejacket with whistle and light", "II and I"],
					[
						"3 parachute rockets, 3 hand flares, smoke signal (1 in II, 2 in I)",
						"II and I",
					],
					["Satellite EPIRB", "only I"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					'A boat with an inboard engine must also have a **waste oil container** and an oil absorbent. For the **carbon monoxide (CO) detector** the table only says "see points 4.1.23 to 4.1.30". Those points are written for commercial boats (brodice za gospodarske namjene): a wooden boat with a below-deck space for passengers or crew, a boat made of another material with a petrol engine below deck, and every boat with a below-deck galley with a gas installation. The detector goes in sleeping cabins, in a galley with a sink and in an enclosed toilet. For a boat for personal use the table refers to the same points.\n\n**Fire extinguisher:** a boat with accommodation needs a portable extinguisher of at least 1 kg of powder, 3 kg of CO2 or 1.8 l of foam. An open boat with an outboard petrol engine of more than 25 kW on the transom and a portable fuel tank in the open needs an extinguisher of at least 2 kg of powder, 5 kg of CO2 or 1.8 l of foam, in all areas.\n\n**Personal watercraft (skuter):** a kill cord (a safety wristband: an engine cut-off switch on a cord around the wrist), and everyone on board wears a **lifejacket and a helmet**. Open boats and inflatables faster than **20 knots** (čvor) must also have a kill cord, and the skipper (voditelj) must wear it fastened to themselves.',
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"This is a selection of the most important items. The exact list for your boat depends on the area of navigation, the type of boat and the engine. We cover the fire extinguisher in the lesson on fire.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"According to the table in the Ordinance (NN 13/20), the equipment does not depend on the length of the boat but on the **area of navigation**.",
			},
			{
				type: "remember",
				level: "B",
				title:
					"Worth having on top of the mandatory items (good practice, not a rule)",
				items: [
					"A spare anchor in IV and IIIc too, where the rules do not require one.",
					"2 oars or an auxiliary engine even when you have an engine.",
					"A boat hook (mezomarinero).",
					"A can of spare fuel.",
					"Enough drinking water.",
					"A helmet and a whistle.",
				],
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"A lifejacket for every person on the boat.",
					"A torch, an anchor and ropes are needed everywhere.",
					"The further from the coast, the more equipment: lifebuoy and navigation equipment from III, rockets only in II and I.",
					"Personal watercraft and fast open boats: kill cord.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-001" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-004" },
		],
		cheatSheet: [
			"Equipment depends on the purpose and the area of navigation.",
			"Everywhere: anchor, 3 mooring lines, tow line, torch, matches, bucket, rubbish container.",
			"Spare anchor and sound signalling device from IIIb; liferaft and VHF DSC in II and I (old boats from before 1 July 2006 may keep an ordinary VHF); EPIRB only in I.",
			"A lifejacket for every person; first-aid kit from IIIc.",
			"From III: lifebuoy, GNSS, compass, binoculars, charts.",
			"Personal watercraft: kill cord, lifejacket and helmet.",
		],
		source: "original",
	},
	{
		slug: "sredstva-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		order: 2,
		title: "Life-saving appliances",
		summary:
			"Lifejacket, lifebuoy, liferaft: what is personal, what is shared and how to use it.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Two groups of appliances",
				columns: ["Personal", "Shared"],
				rows: [
					["lifejacket", "lifeboat (survival craft)"],
					["lifebuoy or lifebelt", "liferaft (rigid or inflatable)"],
					["survival suit", "rescue boat"],
					["thermal protective aids (against cooling)", "fast rescue boat"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **lifejacket** must be of an approved type and fit the person, children included. An inflatable lifejacket inflates when you **pull the toggle**, which opens a gas cylinder (CO2). Many also inflate by themselves when they get wet in the water. If it loses air, top it up by blowing through the tube.\n\nIn areas II and I the lifejacket must have a **whistle and a light** that switches on by itself. The same applies to boats faster than 20 knots that sail at night.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"You throw a **lifebuoy** to a person in the sea so that it lands close to them, not on them. If it is on a line, hold the free end.\n\nHow many appliances a boat must carry is decided by the harbour master's office (lučka kapetanija), and for yachts by the Croatian Register of Shipping (Hrvatski registar brodova, HRB).",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Personal: lifejacket, lifebuoy, suit, thermal protection.",
					"Shared: lifeboat, liferaft, rescue boat.",
					"Inflatable lifejacket: pull the toggle, top up by blowing.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-007" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-008" },
		],
		cheatSheet: [
			"Personal appliances: lifejacket, lifebuoy, suit, thermal protection.",
			"Shared: lifeboat and liferaft.",
			"Lifejacket of an approved type, the right size.",
			"II and I: lifejacket with whistle and light.",
		],
		source: "original",
	},
	{
		slug: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		order: 3,
		title: "Distress signals",
		summary:
			"How to tell the world you are in trouble: radio, light, smoke, sound and arms.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"You give a distress signal (signal pogibelji) when **lives are in serious danger**: the boat is sinking, burning or aground, or someone has fallen into the sea. Everyone at sea recognises these signals, and everyone who sees or hears them must help or pass the message on.",
			},
			{
				type: "table",
				level: "common",
				caption: "International distress signals",
				columns: ["Type", "Signal"],
				rows: [
					["Radio", "MAYDAY spoken three times on VHF channel 16"],
					["Visual", "red parachute rocket, red hand flare"],
					["Visual", "orange smoke from a smoke canister"],
					["Visual", "slowly raising and lowering outstretched arms"],
					["Visual", "a fire on the boat giving off thick smoke"],
					["Light or sound", "SOS: three short, three long, three short"],
					["Sound", "continuous sounding of any sound device"],
					["Sound", "gunshots at intervals of about one minute"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Listen to SOS: three short, three long, three short.",
				props: { pattern: "sos" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Never use petrol for a fire signal, because it explodes. Do not give distress signals as a joke or as a test: a false alarm sets off a rescue and is punishable.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"On a boat with a VHF station that has **DSC** (Digital Selective Calling), you also send the distress alert with the red **DISTRESS** button, and then MAYDAY by voice on channel 16. The procedure is in the DSC and GMDSS lesson.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Crossed oars are not on the international list of distress signals (COLREG, Annex IV), so they are not an official distress signal.",
			},
			{
				type: "remember",
				level: "common",
				title: "Remember",
				items: [
					"MAYDAY three times on channel 16.",
					"Red rocket or flare, orange smoke.",
					"SOS: three short, three long, three short (... --- ...).",
					"Raising and lowering outstretched arms, continuous sound.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-011",
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-014",
			},
		],
		cheatSheet: [
			"Radio: MAYDAY ×3 on channel 16; DSC DISTRESS button.",
			"Visual: red rocket or flare, orange smoke, arms up and down.",
			"SOS by light or sound: three short, three long, three short.",
			"Sound: continuous sounding, gunshots every minute.",
			"Fire as a signal: never petrol.",
		],
		source: "original",
	},
	{
		slug: "sar-sluzba",
		area: "sigurnost-prva-pomoc",
		order: 4,
		title: "Search and rescue (SAR, MRCC)",
		summary: "Who runs rescue at sea in Croatia and how to call them.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**SAR** (Search and Rescue, traganje i spašavanje) is the search and rescue service at sea. In Croatia it is organised like this:\n\n- **Headquarters** (stožer) of the service, based in Zagreb;\n- **MRCC Rijeka**, the national centre that leads and coordinates all operations;\n- **sub-centres**: eight harbour master's offices (lučke kapetanije: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik);\n- **coastal observation units**: branch offices (ispostave) of the harbour master's offices;\n- rescue **units**: maritime, air and land.",
			},
			{
				type: "remember",
				level: "B",
				title: "How to call for help",
				items: [
					"Phone MRCC Rijeka: 195",
					"General emergency number: 112",
					"VHF channel 16, or a DSC call on channel 70",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"MRCC coordinates the search, calls on units and vessels nearby to help and works with the services of neighbouring countries.\n\nYour duty: report every danger to navigation (for example a floating container) and every **pollution of the sea** as soon as possible, with the **exact position**, and wait for instructions.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"You call MRCC Rijeka on **195**, and 112 and VHF channel 16 work as well.",
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-018" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-020" },
		],
		cheatSheet: [
			"MRCC Rijeka leads search and rescue at sea.",
			"Phone 195, plus 112 and VHF channel 16.",
			"Sub-centres: eight harbour master's offices.",
			"Report danger and pollution with the exact position.",
		],
		source: "original",
	},
	{
		slug: "pozar",
		area: "sigurnost-prva-pomoc",
		order: 5,
		title: "Fire on a boat",
		summary:
			"What to fight it with, how to use an extinguisher properly and when to abandon the boat.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"On a boat, fuel, oil, gas and electrical installations are close to each other, so a fire spreads quickly. Fight it **at once**, as soon as you notice it, with everything you have, and first with a **portable extinguisher**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Extinguishing agents** can be:\n\n- **type-approved**: portable extinguishers or fixed systems with **powder**, **foam** or **CO2**; for small boats a **powder** extinguisher is usually the best;\n- **improvised**: sand, a blanket or a wet cloth that you use to smother the flames.\n\nThe extinguisher says which kinds of fire it is for and until when it is valid. When the date has expired, take the extinguisher to be serviced.",
			},
			{
				type: "example",
				level: "B",
				title: "How to fight the fire",
				markdown:
					"1. Stop the engine and shut off the fuel and gas supply.\n2. Turn the boat so that the wind carries the flames and smoke away from people.\n3. Aim the jet of the extinguisher at the **base of the flames**, not at the top.\n4. If the engine room is on fire, do not open the hatch wide, because you let in air. Extinguish through the extinguishing port if the boat has one.\n5. If you do not succeed: put on lifejackets, give a distress signal and abandon the boat on the skipper's order.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fire-wind",
				caption:
					"Turn the boat so that the wind carries the smoke away from people, and watch where the jet goes.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Do not use water** on burning fuel or oil: water spreads them and the fire grows. Do not use water on electrical installations while they are live.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Fight the fire at once, first with a portable extinguisher.",
					"For a small boat a powder extinguisher is usually the best.",
					"Aim the jet at the base of the flames.",
					"Never use water on fuel or electricity.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-022" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-024" },
		],
		cheatSheet: [
			"Fight the fire at once, with a portable extinguisher.",
			"Extinguishers: powder, foam, CO2; improvised: sand and a blanket.",
			"Stop the engine, shut off the fuel, flames downwind and away from people.",
			"Jet at the base of the flames; never use water on fuel.",
			"Expired extinguisher: service.",
		],
		source: "original",
	},
	{
		slug: "prodor-nasukavanje-sudar",
		area: "sigurnost-prva-pomoc",
		order: 6,
		title: "Flooding, grounding and collision",
		summary:
			"What to do when water comes in, when you run aground and when you collide with another vessel.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Flooding:** bail out the water with everything you have (pump, bucket) and try to close the hole temporarily (plug, rag, cushion). Check whether the valves and openings that let water in are open.\n\nIf you cannot save the boat, move it out of the fairway and try to **beach it on suitable bottom**, but look after the people above all.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Grounding (nasukavanje):** do not try to go astern at full throttle straight away, because you may do more damage. First find out:\n\n- what the bottom is like (sand, rock);\n- how big the damage is and how much of the hull is on the bottom;\n- whether water is entering the boat.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Collision (sudar):** you must not leave the scene until you have established that the people on the other vessel are safe. If your boat is less damaged, you help the other one. **People** are saved first, then property. You must **exchange details**.\n\n**No compensation** is due for saving people. For saving property a **fair compensation** is due, up to the value of the property saved.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Abandoning the boat** is ordered by the skipper (voditelj), and only when everything else has been tried. Before that: everyone puts on a lifejacket, a distress signal is given, and you take whatever floats and whatever you can carry. Afterwards, report the marine incident or accident (nezgoda ili nesreća) to the harbour master's office.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Flooding: bail out the water, close the opening.",
					"Grounding: first check the bottom, the damage and the water ingress.",
					"Collision: do not leave, help, exchange details.",
					"People first, property afterwards. No compensation for people.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-025" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-028" },
		],
		cheatSheet: [
			"Flooding: bail out the water, close the hole.",
			"Sinking boat: move it out of the fairway and beach it on suitable bottom.",
			"Grounding: check the bottom, the damage and the water ingress.",
			"Collision: stay, help, exchange details.",
			"Saving people: no compensation; saving property: fair compensation.",
		],
		source: "original",
	},
	{
		slug: "prezivljavanje-u-moru",
		area: "sigurnost-prva-pomoc",
		order: 7,
		title: "Surviving in the sea",
		summary: "How to keep your warmth and strength if you end up in the water.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The sea cools the body much faster than air of the same temperature. In the water you therefore fight for two things: to **stay afloat** and to **not lose heat**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"What to do:\n\n- **put on a lifejacket at once** and inflate it;\n- in the first moments in cold water breathe slowly and do not panic;\n- **do not take off your clothes**, because even wet clothes hold some warmth; cover your head if you can;\n- **do not swim aimlessly**: moving uses up your strength and cools the body;\n- grab anything that floats; if the boat floats, stay next to it, because it is easier to see;\n- take a position that saves warmth: pull your knees to your chest and cross your arms over your chest;\n- in a group, everyone huddles close together.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Hypothermia comes on gradually: shivering, then confusion and drowsiness. That is why a lifejacket and a quick call for help matter more than anything else.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Lifejacket on at once.",
					"Clothes stay on, head covered.",
					"Move as little as you can and curl up; in a group, huddle together.",
					"Stay next to the boat if it floats.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-030" },
		],
		cheatSheet: [
			"Lifejacket at once.",
			"Keep your clothes on, cover your head.",
			"Do not swim aimlessly, save your warmth.",
			"Knees to chest; in a group, huddle together.",
			"Stay next to a floating boat.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-osnove",
		area: "sigurnost-prva-pomoc",
		order: 8,
		title: "First aid on a boat: the basics",
		summary:
			"Where injuries on a boat come from, what must be in the kit and when you do not take the first aid test.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Good news first: if you have a **driving licence** (or other proof of passed first aid), you **do not take** the first aid part of the exam for B (see the lesson How to get your licence).\n\nOn a boat you still need the knowledge, because help is far away.",
			},
			{
				type: "table",
				level: "B",
				caption: "Sources of injuries on a boat",
				columns: ["Type", "Examples"],
				rows: [
					["Thermal", "hot exhaust manifold of the engine, fire, sun"],
					[
						"Mechanical",
						"falls on a wet deck, knocks against equipment, fingers in a rope or a propeller",
					],
					["Chemical", "battery acid, combustion gases, fuel"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **first-aid kit** must be on the boat in the areas of navigation named in the lesson Mandatory boat equipment; in I and II it is a first-aid cabinet. Keep it dry and in a place everyone knows. Check the expiry dates and replace what you use.\n\nIn an emergency call **112** or, at sea, **MRCC on 195** and VHF channel 16. For medical advice by radio there is the call PAN PAN MEDICO.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"A driving licence exempts you from the first aid exam.",
					"Injuries: thermal, mechanical, chemical.",
					"First-aid kit: dry, within reach, with valid expiry dates.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-032" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-033" },
		],
		cheatSheet: [
			"Driving licence = proof of first aid for the exam.",
			"Sources of injuries: thermal, mechanical, chemical.",
			"First-aid kit from IIIc onwards.",
			"In an emergency: 112, at sea 195 and VHF 16.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-postupci",
		area: "sigurnost-prva-pomoc",
		order: 9,
		title: "First aid: resuscitation, hypothermia and heat",
		summary:
			"The most important steps when someone is not breathing, gets too cold or is hit by heat.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**The person does not respond.** Check that the place is safe, call out loudly and gently shake them by the shoulders. If they do not respond, call **112** (or 195 at sea) at once, or have someone else do it. Then tilt their head back, lift the chin, and for at most 10 seconds look, listen and feel for normal breathing.\n\n- **Breathing normally**: turn them into the **recovery position** and keep watching them.\n- **Not breathing normally**: start **resuscitation** at once.",
			},
			{
				type: "visual",
				level: "B",
				visual: "first-aid-flow",
				caption: "Tap Yes or No and work through the procedure.",
			},
			{
				type: "example",
				level: "B",
				title: "Resuscitating an adult",
				markdown:
					"1. Hands on the centre of the chest, elbows straight.\n2. **30 chest compressions**, fast and hard (about 100 to 120 a minute, 5 to 6 cm deep).\n3. **2 rescue breaths**, mouth to mouth.\n4. Repeat 30 : 2 until help arrives or the person starts to breathe.\n\nFor drowning, first give **5 rescue breaths**, then continue 30 : 2. If an automated external defibrillator (AED) is close, switch it on and follow the voice instructions.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Hypothermia:** move the person out of the wind and out of the water, carefully and without sudden movements. Remove the wet clothes, wrap them in blankets or thermal foil and cover their head. If they are conscious and can swallow, give them a warm, sweet drink.\n\n**Frostbite:** warm the skin slowly, do not rub it and do not put it near a strong fire.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Heat:** for sunstroke and heat stroke, call 112 at once (at sea also 195). Move the person into the shade and cool them with wet towels or seawater on the skin until help arrives.\n\n**Burns:** cool them for a long time with lukewarm to cold water, not ice, and cover them with clean gauze. **Battery acid** on the skin or in the eye: rinse with plenty of water.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Do not give alcohol to a person with hypothermia and do not rub their arms and legs. This is a summary of what you need for the exam.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"No response but breathing: recovery position.",
					"Not breathing: 112 and resuscitation, 30 compressions : 2 breaths.",
					"Drowning: 5 breaths first.",
					"Hypothermia: dry, warm, no alcohol and no rubbing.",
					"Heat: shade, cooling, fluids.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-034" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-036" },
		],
		cheatSheet: [
			"Not breathing normally: 112 and 30 compressions : 2 breaths.",
			"Drowning: 5 breaths first.",
			"Breathing but unconscious: recovery position.",
			"Hypothermia: remove wet clothes, wrap up, no alcohol.",
			"Heat stroke: 112 at once, shade, cooling.",
		],
		source: "original",
	},
];

export default lessons;
