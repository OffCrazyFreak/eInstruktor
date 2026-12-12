import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "dozvole-pozivni-znak-dnevnik",
		area: "vhf-radio",
		order: 1,
		title: "Licences, call sign and radio log",
		summary:
			"Who may operate a VHF station, which documents you need and how a boat identifies itself on the radio.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Who must have a VHF:** boats for commercial and public use must carry an approved-type VHF station and a spare battery for it. A boat for personal use does not have to have one, but if you install one, it must be of an approved type.\n\n**Who may operate it:** at least a boat skipper (voditelj brodice) of category **B** (or C). That is why radiotelephony (radiotelefonija) is a separate subject in your exam.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **ship radio licence (dozvola za radijsku postaju na plovilu)** is issued by **HAKOM**, the Croatian Regulatory Authority for Network Industries. It shows the name and marking of the vessel, the call sign (pozivni znak), the owner and the permitted channels. It is valid permanently, until the vessel or the station is struck off. A new owner must obtain a new licence.",
			},
			{
				type: "remember",
				level: "B",
				title: "Documents on board while under way",
				items: [
					"The boat's registration certificate (upisni list).",
					"The certificate of competence for boat skipper.",
					"The ship radio licence, if you have a VHF.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "How stations identify themselves",
				columns: ["Identifier", "Format", "Example"],
				rows: [
					["Boat call sign", "9A and four digits (9A means Croatia)", "9A2817"],
					[
						"Coast station call sign",
						"9A and the first letter of the town",
						"9AS Split Radio, 9AR Rijeka Radio, 9AD Dubrovnik Radio",
					],
					[
						"MMSI (for DSC)",
						"Nine digits, the first three are the country (238 for Croatia)",
						"238xxxxxx",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					'Croatia has three coast radio stations (obalna radijska postaja, abbreviation **ORP**), run by **Plovput**: Split Radio, Rijeka Radio and Dubrovnik Radio. A coast station identifies itself with the name of the town and the word "radio".',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **radio log (radio dnevnik)** is a book in which you enter when the station is switched on and off, radio checks, and every distress, urgency and safety signal you hear or send. Before first use, the harbour master's office (lučka kapetanija) must certify it. You cross out a wrong entry so that it stays legible, because the log counts as evidence.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-001" },
			{ type: "check", level: "B", questionId: "vhf-radio-003" },
		],
		cheatSheet: [
			"The ship radio licence is issued by HAKOM and is valid until the vessel is struck off.",
			"At least a category B boat skipper may operate the radio.",
			"Boat call sign: 9A and four digits.",
			"MMSI has nine digits, Croatia starts with 238.",
			"The harbour master's office certifies the radio log; mistakes are crossed out legibly.",
		],
		source: "original",
	},
	{
		slug: "vhf-uredaj",
		area: "vhf-radio",
		order: 2,
		title: "The VHF set and its controls",
		summary:
			"The parts of the station, what volume, squelch, dual watch and 1/25 W do, and where to put the antenna.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A marine VHF station has four parts:\n\n- the **transceiver** (receives and transmits)\n- the **handset** (earpiece, microphone and push-to-talk button)\n- the **antenna**\n- the **power supply** (direct current, usually a 12 V battery)\n\nIf you power it from the mains, it goes through a rectifier that converts alternating current to direct current.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Try the buttons on the front panel of the set.",
				props: { mode: "controls" },
			},
			{
				type: "table",
				level: "B",
				caption: "Main controls",
				columns: ["Control", "What it does"],
				rows: [
					[
						"Volume",
						"Switches the set on and off and changes the loudness. After switching on, the set is on channel 16.",
					],
					[
						"Squelch",
						"Removes noise. Turn it only until the noise disappears.",
					],
					[
						"Dual watch",
						"You listen to channel 16 and one other channel at the same time.",
					],
					["16 (red button)", "Quick switch to channel 16."],
					["1/25 W (L/H)", "Low or high transmitting power."],
					["Dimmer", "Brightness of the display."],
					[
						"Button on the microphone (PTT)",
						"Pressed: you speak and Tx lights up. Released: you listen.",
					],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"With squelch set to maximum, weak and distant signals do not get through, and those can be exactly the distress calls. When reception is weak, turn the squelch down.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Power:** the highest permitted power of a marine VHF station is **25 W**, and the set must be able to switch to **1 W**. Handheld sets usually have 1 to 5 W. Use low power for short-range talk (marina, neighbouring boat) and high power for longer distances and for distress, urgency and safety.\n\n**Range** depends mostly on the height of the antenna. For a boat, 20 to 30 NM is usually quoted.",
			},
			{
				type: "remember",
				level: "B",
				title: "Where to put the station and the antenna",
				items: [
					"The station within reach of the helm position.",
					"The antenna (a whip, it transmits and receives in all directions) as high as possible.",
					"The station earthed, especially on a plastic boat.",
					"Away from devices that cause interference.",
					"A radio check is never made on channel 16.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-005" },
			{ type: "check", level: "B", questionId: "vhf-radio-007" },
		],
		cheatSheet: [
			"Parts: transceiver, handset, antenna, power supply (direct current).",
			"Squelch only until the noise disappears, never at maximum.",
			"Dual watch: channel 16 and a working channel together.",
			"Power 25 W or 1 W; handheld 1 to 5 W.",
			"Antenna as high as possible; radio check never on channel 16.",
		],
		source: "original",
	},
	{
		slug: "kanali-i-bdijenje",
		area: "vhf-radio",
		order: 3,
		title: "Channels and listening watch",
		summary:
			"Why channel 16 is special, who listens to which channel and the order of priority of messages.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Marine VHF works in the band from **156 to 174 MHz**. Channels are numbered **1 to 28** and **60 to 88**. Channel **70** is not for speech, it is used for digital selective calling (DSC).\n\n**Channel 16 (156.8 MHz)** is the international channel for **distress, safety and calling**. Coast stations listen to it continuously.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Simplex and duplex:**\n\n- **Simplex**: transmitting and receiving on the same frequency. One side speaks, then the other. Ship-to-ship is always simplex.\n- **Duplex**: two frequencies, so you talk as on a telephone. It is used for contact with a coast station, e.g. channel 23 Split Radio (157.150 / 161.750 MHz).\n\nAccording to ITU Appendix 18, the duplex channels are 1 to 5, 7, 18 to 28 (since 2019 channels 27 and 28 also have simplex versions 1027 and 1028 for speech), 60 to 66 and 78 to 86; channels 6, 8 to 17, 67 to 77, 87 and 88 are simplex.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-channels",
				caption:
					"Channel strip: the range, the gap from 29 to 59, channels 16 and 70, duplex and simplex.",
			},
			{
				type: "table",
				level: "B",
				caption: "Who listens to which channel",
				columns: ["Station", "Channel", "When"],
				rows: [
					["Coast radio stations", "16", "Continuously"],
					[
						"Harbour master's office (lučka kapetanija)",
						"10",
						"Continuously (24 h)",
					],
					[
						"Branch office of the harbour master (ispostava)",
						"10",
						"During working hours",
					],
					["Marinas and small harbours", "17", "Continuously, power up to 1 W"],
					["Port authorities (port operations centre)", "09", "Continuously"],
					["Pilots", "12", "On duty"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**One-minute rule:** calling on channel 16 may last **one minute** at most. As soon as you make contact, you switch to a working channel. If you know the working channel of the other side, call them directly on it. A breach is a maritime offence: a fine follows, and your certificate can also be taken away.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"While under way, keep the VHF switched on and listen to channel 16 (with dual watch you can follow a second channel too). In port you may use the VHF only for port operations, manoeuvring and for distress, urgency and safety.",
			},
			{
				type: "remember",
				level: "B",
				title: "Order of priority of messages",
				items: [
					"1. MAYDAY: distress.",
					"2. PAN PAN: urgency (and PAN PAN MEDICO, medical advice).",
					"3. SECURITE: safety of navigation.",
					"4. Everything else (routine calls).",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The same as in the chapter Meteorology, lesson Weather forecast and warnings: the coast radio stations (Rijeka Radio, Split Radio, Dubrovnik Radio) broadcast the forecast on their channels, and for the central Adriatic also on channel **67**. You find the channels and times (in UTC) in the table in that lesson.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"ITU Appendix 18 has 57 channel numbers (1 to 28 and 60 to 88). Without channel 70 (DSC only) there are 56 speech channels, and without the guard channels 75 and 76 there are 55. So the total number of channels can be counted as 57, 56 or 55. For the exam, it is important to know the ranges 1 to 28 and 60 to 88 and that channel 70 is not for speech.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-010" },
			{ type: "check", level: "B", questionId: "vhf-radio-012" },
		],
		cheatSheet: [
			"Channel 16 (156.8 MHz): distress, safety, calling.",
			"Harbour master 10, marinas 17, port authorities 09, pilots 12.",
			"Call on 16 for one minute at most, then a working channel.",
			"Channel 70 is DSC, not for speech.",
			"Simplex: one frequency, you take turns to speak (ship-to-ship). Duplex: two, like a telephone (ship-to-shore).",
			"Priority: MAYDAY, PAN PAN, SECURITE, the rest.",
		],
		source: "original",
	},
	{
		slug: "sricanje",
		area: "vhf-radio",
		order: 4,
		title: "Spelling letters and numbers",
		summary:
			"The international spelling alphabet: letters and digits as the ITU writes them, with a pronunciation guide for the letters.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"When the connection is poor or a word is hard (the name of a boat or an island, a call sign), you **spell** the word: you replace each letter with an agreed word. That way nobody mixes up B and P or M and N. You use the **international (ITU) table**, and in the exam you will probably spell your own name or the name of an island.",
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Tap a letter or a digit and see how it is pronounced.",
				props: { mode: "letters" },
			},
			{
				type: "table",
				level: "B",
				caption: "Letters: official spelling (ITU) and pronunciation",
				columns: ["Letter", "ITU word", "Pronunciation"],
				rows: [
					["A", "Alfa", "AL-FAH"],
					["B", "Bravo", "BRAH-VOH"],
					["C", "Charlie", "CHAR-LEE or SHAR-LEE"],
					["D", "Delta", "DELL-TAH"],
					["E", "Echo", "ECK-OH"],
					["F", "Foxtrot", "FOKS-TROT"],
					["G", "Golf", "GOLF"],
					["H", "Hotel", "HOH-TELL"],
					["I", "India", "IN-DEE-AH"],
					["J", "Juliett", "JEW-LEE-ETT"],
					["K", "Kilo", "KEY-LOH"],
					["L", "Lima", "LEE-MAH"],
					["M", "Mike", "MIKE"],
					["N", "November", "NO-VEM-BER"],
					["O", "Oscar", "OSS-CAH"],
					["P", "Papa", "PAH-PAH"],
					["Q", "Quebec", "KEH-BECK"],
					["R", "Romeo", "ROW-ME-OH"],
					["S", "Sierra", "SEE-AIR-RAH"],
					["T", "Tango", "TANG-GO"],
					["U", "Uniform", "YOU-NEE-FORM or OO-NEE-FORM"],
					["V", "Victor", "VIK-TAH"],
					["W", "Whiskey", "WISS-KEY"],
					["X", "X-ray", "ECKS-RAY"],
					["Y", "Yankee", "YANG-KEY"],
					["Z", "Zulu", "ZOO-LOO"],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Digits: official spelling (ITU)",
				columns: ["Digit", "ITU word"],
				rows: [
					["0", "Nadazero"],
					["1", "Unaone"],
					["2", "Bissotwo"],
					["3", "Terrathree"],
					["4", "Kartefour"],
					["5", "Pantafive"],
					["6", "Soxisix"],
					["7", "Setteseven"],
					["8", "Oktoeight"],
					["9", "Novenine"],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Example: the boat Galeb, call sign 9A2817",
				markdown:
					"**Galeb:** Golf, Alfa, Lima, Echo, Bravo.\n\n**9A2817:** Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.\n\nSay each digit with its code word, in full, as in the table. Exam questions often write only the first part of the word (nada, una, biso, tera, karte, panta, soksi, sete, okto, nove). It is important that you speak slowly and clearly.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Always spell with the international table, never with made-up words (Havana, Roma).",
					"The island of Vis: Victor, India, Sierra.",
					"The table has no letters Č, Ć, Đ, Š and Ž: spell the base letter (for Š you say Sierra) and, if needed, say that it has a diacritic.",
					"Say digits with their code word, slowly and clearly.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Practice: spell the names of islands.",
				props: {
					mode: "drill",
					words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"],
				},
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"On the radio, letters are written and learned as in the official ITU table (Charlie, Juliett, Quebec); the third column shows how to pronounce each word (CHAR-LEE, JEW-LEE-ETT, KEH-BECK), with the syllables in capitals. The word is the same, only the way it is written differs.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-015" },
			{ type: "check", level: "B", questionId: "vhf-radio-017" },
		],
		cheatSheet: [
			"Spell when the connection is poor or the word is hard.",
			"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
			"Digits: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.",
			"Č, Ć, Đ, Š, Ž: spell the base letter and, if needed, say that it has a diacritic.",
		],
		source: "original",
	},
	{
		slug: "mayday",
		area: "vhf-radio",
		order: 5,
		title: "MAYDAY: the distress call",
		summary:
			"When to send MAYDAY, the order of the call and the message, how to acknowledge receipt and what MAYDAY RELAY is.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"You send **MAYDAY** (pronounced MAY-DAY) only when **people or the vessel are in immediate danger to life**: a fire you cannot put out, water flooding in, a collision, a grounding with damage, an explosion, abandoning the vessel, a person in the water whom you have lost sight of or cannot pull out. Only the skipper makes this decision. It is sent on **channel 16**, at full power (25 W), to all stations.",
			},
			{
				type: "remember",
				level: "B",
				title: "Order",
				items: [
					"MAYDAY, MAYDAY, MAYDAY.",
					"THIS IS and the name of the boat three times, then the call sign (and the MMSI if you have one).",
					"MAYDAY and the name of the boat once and the call sign.",
					"Position.",
					"Kind of danger.",
					"Kind of help you need.",
					"Number of persons and other important information.",
					"OVER (your turn).",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Put the MAYDAY call in the right order.",
				props: { call: "mayday", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "A full MAYDAY call",
				markdown:
					'*Channel 16, power 25 W.*\n\n"MAYDAY, MAYDAY, MAYDAY.\n\nTHIS IS Galeb, Galeb, Galeb, call sign Novenine Alfa Bissotwo Oktoeight Unaone Setteseven.\n\nMAYDAY, Galeb, call sign 9A2817.\n\nPosition: 43 degrees 20 minutes north, 016 degrees 18 minutes east, south of the island of Šolta.\n\nFire in the engine compartment, we cannot put it out.\n\nRequire immediate assistance, preparing to abandon the boat.\n\nFour persons on board, all wearing lifejackets.\n\nOVER."',
			},
			{
				type: "example",
				level: "B",
				title: "If you receive a MAYDAY",
				markdown:
					'Write down the details, then acknowledge receipt (near the coast, first wait a short time for a coast station to answer). Go to help, tell the vessel in distress that you are coming and how long it will take, and inform the harbour master\'s office (lučka kapetanija) directly or through a coast station. You do not have to go only if doing so would put your own vessel and the people on it in danger, and you must be able to prove that (radio log, witnesses).\n\n**Acknowledgement of receipt:**\n\n"MAYDAY, Galeb, Galeb, Galeb.\n\nTHIS IS Luna, Luna, Luna.\n\nRECEIVED MAYDAY.\n\nWe are two miles north of Galeb, proceeding to Galeb, arriving in about 15 minutes.\n\nOVER."',
			},
			{
				type: "example",
				level: "B",
				title: "MAYDAY RELAY",
				markdown:
					'**MAYDAY RELAY** (pronounced MAY-DAY REE-LAY) is sent by a station that has seen or heard a distress signal when the vessel in trouble cannot call by itself (e.g. you see a vessel sinking and it has no radio or cannot send a call). The call goes out on channel 16, with an approximate position. If you hear a MAYDAY that nobody acknowledges within about 5 minutes, pass it on with a MAYDAY RELAY message.\n\n"MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY.\n\nTHIS IS Luna, Luna, Luna, call sign 9A5306.\n\nAt 14:20 we heard a MAYDAY from the sailing vessel Bura, which is sinking about two miles west of Cape Ploča. Nobody has acknowledged the call.\n\nLuna is proceeding to that position.\n\nOVER."',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"While the operation lasts, all other calls on channel 16 are forbidden. The station that runs the operation asks for silence with the words **SEELONCE MAYDAY** (pronounced SEE-LAHNSS MAY-DAY) and lifts it at the end with **SEELONCE FEENEE** (pronounced SEE-LAHNSS FEE-NEE). Only then is channel 16 used for ordinary calls again.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"You can also report distress by telephone: **MRCC Rijeka (Maritime Rescue Coordination Centre) on 195** or **112**.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-019" },
			{ type: "check", level: "B", questionId: "vhf-radio-022" },
		],
		cheatSheet: [
			"MAYDAY only when people or the vessel are in immediate danger to life.",
			"Channel 16, 25 W: 3x MAYDAY, THIS IS, 3x name, call sign.",
			"Message: name, position, danger, help, number of persons, OVER.",
			"MAYDAY RELAY: you report distress on behalf of someone else.",
			"SEELONCE MAYDAY: silence. SEELONCE FEENEE: end of silence.",
			"Telephone: MRCC Rijeka 195 or 112.",
		],
		source: "original",
	},
	{
		slug: "pan-pan-i-securite",
		area: "vhf-radio",
		order: 6,
		title: "PAN PAN and SECURITE",
		summary:
			"Urgency and safety messages: when you send them, how they sound and how to ask for medical advice.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Three levels of call",
				columns: ["Signal", "Meaning", "Examples"],
				rows: [
					[
						"MAYDAY",
						"Distress: immediate danger to life",
						"A fire that is spreading, water flooding in, abandoning the vessel",
					],
					[
						"PAN PAN",
						"Urgency: a serious problem, but no immediate danger to life",
						"Engine failure, loss of the propeller or the rudder, a minor fire, serious injury or illness",
					],
					[
						"SECURITE",
						"Safety: a warning to others",
						"A floating log, a boat adrift, a light that is out, a storm stronger than forecast",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"You send **PAN PAN** (pronounced PAHN-PAHN) on channel 16, to all stations or to just one. The order is the same as in a MAYDAY call: the signal three times, THIS IS, the name three times, position, the problem and the help you need. When someone answers, you switch to a working channel, as with the one-minute rule (lesson Channels and listening watch).",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Put the PAN PAN call in order.",
				props: { call: "pan-pan", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN: engine failure",
				markdown:
					'*Channel 16.*\n\n"PAN PAN, PAN PAN, PAN PAN.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb, call sign 9A2817.\n\nPosition: half a mile east of Cape Ploča.\n\nEngine failure, we cannot start it. We are at anchor, no immediate danger.\n\nRequire a tow to Rogoznica.\n\nThree persons on board.\n\nOVER."',
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN MEDICO: medical advice",
				markdown:
					'"PAN PAN, PAN PAN, PAN PAN.\n\nSplit Radio, Split Radio, Split Radio.\n\nTHIS IS Galeb, Galeb, Galeb, call sign 9A2817.\n\nMEDICO. We require medical advice.\n\nMan, 58 years old, severe chest pain and difficulty breathing for the last 20 minutes. He is conscious.\n\nPosition: Maslinica harbour on Šolta.\n\nOVER."',
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Put the SECURITE call in order.",
				props: { call: "securite", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "SECURITE: a floating log",
				markdown:
					'You announce **SECURITE** (pronounced SAY-CURE-E-TAY) on channel 16 and say at once on which working channel you give the information. You give the information itself on that channel: what was sighted, where and when.\n\n*Channel 16, announcement:*\n\n"SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb.\n\nNavigational warning to follow on channel 72.\n\nOUT."\n\n*Channel 72, information:*\n\n"SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, THIS IS Galeb.\n\nAt 10:15 a floating log about 5 metres long was sighted in position 43 degrees 25 minutes north, 016 degrees 20 minutes east, in the middle of the Split Channel. Danger to navigation.\n\nOUT."',
			},
			{
				type: "visual",
				level: "B",
				visual: "pan-pan-scenarios",
				caption: "Which signal do you send? Sort the situations.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"PAN PAN: a serious problem, people are not in immediate danger.",
					"MEDICO goes with PAN PAN when you need medical advice.",
					"SECURITE: a warning, announced on 16, information on a working channel.",
					"Always: who you are, where you are, what is happening.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-025" },
			{ type: "check", level: "B", questionId: "vhf-radio-027" },
		],
		cheatSheet: [
			"PAN PAN: engine failure, loss of the rudder or propeller, serious injury.",
			"PAN PAN MEDICO: medical advice, describe the person and the condition.",
			"SECURITE: danger to navigation, announced on 16, information on a working channel.",
			"Order as for MAYDAY: 3x signal, THIS IS, 3x name, position, problem.",
		],
		source: "original",
	},
	{
		slug: "rutinski-poziv",
		area: "vhf-radio",
		order: 7,
		title: "Routine call",
		summary:
			"How to call a marina or another boat, switch to a working channel and end the conversation correctly.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Before you press the button, **listen** to check that the channel is free. Speak slowly, clearly and briefly. With the word **OVER (prijem)** you hand the turn to the other side and wait for the reply (the link is simplex, see lesson Channels and listening watch), and you end the conversation only with **OUT (gotovo)**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Call a marina and arrange a berth.",
				props: { call: "routine" },
			},
			{
				type: "example",
				level: "B",
				title: "Calling a marina (channel 17, low power)",
				markdown:
					'**Galeb:** "Marina Kaštela, Marina Kaštela, THIS IS Galeb, Galeb. OVER."\n\n**Marina:** "Galeb, THIS IS Marina Kaštela. OVER."\n\n**Galeb:** "We will arrive in about 20 minutes. The boat is 8 metres long, we need a berth for one night. OVER."\n\n**Marina:** "Galeb, RECEIVED. Berth on pier B, a marina attendant is waiting at the entrance. OVER."\n\n**Galeb:** "RECEIVED, pier B. Thank you. OUT."',
			},
			{
				type: "example",
				level: "B",
				title: "Calling another boat via channel 16",
				markdown:
					'*Channel 16, one minute at most:*\n\n**Galeb:** "Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER."\n\n**Luna:** "Galeb, THIS IS Luna. Switch to channel 72. OVER."\n\n**Galeb:** "Channel 72. OVER."\n\n*Both boats switch to channel 72 and talk there.*\n\n**Galeb:** "Luna, THIS IS Galeb on 72. OVER."',
			},
			{
				type: "remember",
				level: "B",
				items: [
					'The name of the station you call up to three times, then "THIS IS" (ovdje) and your own name.',
					"On 16 you only make the call, the conversation goes on a working channel.",
					"OVER (prijem): your turn is finished, the other side speaks.",
					"OUT (gotovo): the conversation is finished.",
					"Use low power (1 W) for stations nearby.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-029" },
			{ type: "check", level: "B", questionId: "vhf-radio-030" },
		],
		cheatSheet: [
			"Listen first, then call.",
			"Call on 16 for one minute at most, talk on a working channel.",
			"OVER (prijem) hands over the turn, OUT (gotovo) ends the conversation.",
			"Marina: channel 17, low power.",
		],
		source: "original",
	},
	{
		slug: "dsc-i-gmdss",
		area: "vhf-radio",
		order: 8,
		title: "DSC and GMDSS",
		summary:
			"Digital calling on channel 70, the red DISTRESS button, the GMDSS areas and radio beacons.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**GMDSS** (Global Maritime Distress and Safety System) is the worldwide maritime system for distress and safety. It has been in full use since 1 February 1999 and links satellite and terrestrial connections so that a distress call always reaches someone.",
			},
			{
				type: "table",
				level: "B",
				caption: "GMDSS areas",
				columns: ["Area", "Coverage"],
				rows: [
					[
						"A1",
						"Range of a VHF coast station that keeps continuous DSC watch (channel 70)",
					],
					["A2", "Range of an MF coast station (outside A1)"],
					[
						"A3",
						"Outside A1 and A2, within range of a recognised satellite service that the vessel carries (Inmarsat roughly from 70° N to 70° S)",
					],
					[
						"A4",
						"A4 is everything outside A1, A2 and A3 (the polar areas above 70° N and S). A ship with a recognised satellite service that covers the polar area (e.g. Iridium) is in A3 there.",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The Croatian sea is area **A1**, so a VHF is enough. **DSC** (Digital Selective Calling, digitalno selektivno pozivanje) sends a short digital message on **channel 70**. Every DSC station has its own **MMSI** number (see lesson Licences, call sign and radio log). Types of DSC call:\n\n- **Distress**: distress\n- **Urgency**: urgency\n- **Safety**: safety\n- **Routine**: an ordinary call\n- **Ship's business**: ship's business",
			},
			{
				type: "example",
				level: "B",
				title: "A DSC distress call",
				markdown:
					"1. Lift the cover of the red **DISTRESS** button.\n2. If you have time, select the kind of distress (fire, flooding...).\n3. Hold the button pressed for a few seconds, as long as your set requires.\n4. The set sends your MMSI and position (if a GPS is connected).\n5. Right after that, speak the MAYDAY call by voice on **channel 16**.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"If a DSC distress alert was sent by mistake, do not just switch the set off. Cancel the alert on the set and at once, on channel 16, tell all stations your name, call sign and MMSI and that you are cancelling a false alert. That way rescuers do not set out for nothing.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"When you receive a DSC call, the set sounds an alarm. Look at the display to see what it is about. For a distress alert, listen on channel 16; for a routine call, acknowledge it by DSC and switch to the channel that the call proposes. In coastal waters, the coast stations are the first to react to a DSC distress alert.",
			},
			{
				type: "table",
				level: "B",
				caption: "Locating devices",
				columns: ["Device", "What it does"],
				rows: [
					[
						"EPIRB (emergency position-indicating radio beacon)",
						"A floating radio beacon that reports distress and position by satellite (406 MHz)",
					],
					[
						"SART (search and rescue transponder)",
						"A radar transponder: on the rescuer's radar it shows a line of dots that leads to you",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Croatia is GMDSS area A1 (VHF range).",
					"DSC works on channel 70; after a DSC distress alert comes a MAYDAY by voice on 16.",
					"MRCC Rijeka runs search and rescue at sea in Croatia (tel. 195).",
					"Cancel a false alert at once on channel 16.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-031" },
			{ type: "check", level: "B", questionId: "vhf-radio-033" },
		],
		cheatSheet: [
			"GMDSS since 1 February 1999; Croatia is area A1.",
			"DSC on channel 70: Distress, Urgency, Safety, Routine, Ship's business.",
			"DISTRESS button, then MAYDAY by voice on 16.",
			"EPIRB reports by satellite, SART shows on radar.",
		],
		source: "original",
	},
];

export default lessons;
