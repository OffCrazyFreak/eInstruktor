import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Which rules apply and who enforces them",
		summary:
			"Which ordinances govern boats and boat skippers, and who makes sure at sea that they are followed.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The rules for sailing come from the **Maritime Code (Pomorski zakonik)** and the ordinances that elaborate on it.\n\nTwo ordinances matter for boats today:\n\n- **Pravilnik o brodicama, čamcima i jahtama** (Ordinance on Boats, Small Craft and Yachts; NN 13/20, amended by NN 52/20): since 1 February 2020 it has applied to technical rules, areas of navigation (područja plovidbe), registration, surveys and equipment.\n- **The old Pravilnik o brodicama i jahtama** (Ordinance on Boats and Yachts; NN 27/05 and amendments): the part on crew still applies, that is categories A, B and C and the conditions and programmes of the exams. That part applies until a new regulation on qualifications is adopted.\n\nIn that ordinance a **čamac** (small craft) is a registered vessel for inland waters, for example rivers and lakes (Art. 4), and at sea boat (brodica) and yacht (jahta) apply. In everyday speech and in the lights rules, čamac also means a rowing boat or a ship's boat.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Who enforces the rules?**\n\n- The **Ministry of the Sea, Transport and Infrastructure (Ministarstvo mora, prometa i infrastrukture)** makes the regulations and organises the exams.\n- The **harbour master's offices (lučke kapetanije)** (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče and Dubrovnik) and their **branch offices (ispostave)** register and survey boats, supervise, and receive reports of incidents.\n- The **navigation safety inspectors** of the harbour master's office supervise at sea (see the lesson Accidents, reporting and supervision).\n- The **Croatian Register of Shipping (Hrvatski registar brodova, HRB)** in Split surveys yachts.\n\nEach harbour master's office is responsible for its own part of the coast.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Technical rules for boats: Ordinance on Boats, Small Craft and Yachts (NN 13/20).",
					"Categories A, B and C are still in the old Ordinance on Boats and Yachts.",
					"Boats are supervised by the harbour master's office or its branch office, yachts are surveyed by the HRB.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Maritime areas (Maritime Code)",
				columns: ["Area", "What it is", "Croatia's rights"],
				rows: [
					[
						"Internal waters",
						"harbours, bays and the sea between the low-water line and the straight baseline (Art. 7)",
						"sovereignty",
					],
					[
						"Territorial sea",
						"a belt 12 NM wide from the baseline, drawn on the HHI chart Jadransko more (Adriatic Sea) (Art. 18 and 19)",
						"sovereignty",
					],
					[
						"Exclusive economic zone",
						"the sea from the outer limit of the territorial sea towards the open sea (Art. 32)",
						"sovereign rights and jurisdiction (Art. 6)",
					],
					[
						"Continental shelf",
						"the seabed and subsoil beyond the territorial sea (Art. 42)",
						"sovereign rights and jurisdiction (Art. 6)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Innocent passage:** a foreign vessel may pass through our territorial sea by the shortest usual route, without stopping or delay. It may stop and anchor only because of regular navigation, force majeure, distress at sea or to help others (Art. 20 and 21).\n\nThe areas of navigation of boats (I to IV) are something else: they measure the distance from the shore, see the lesson on areas of navigation.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"The official exam programme for category B (point 3.1) asks only about documents, registration, the competence of the crew and the responsibilities of the harbour master's offices; maritime areas are in the programme for the yacht master (zapovjednik jahte). The present name is exclusive economic zone (ZERP, the Ecological and Fisheries Protection Zone, is the old name).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"The announced exam reform (a computer-based part of the exam and compulsory practical training for B) has not been adopted yet and does not apply: until the ordinance is adopted, the current form of the exam applies (HRT, 22 June 2026: the public consultation is still to follow). More in the lesson How to get your licence.",
			},
			{ type: "check", level: "B", questionId: "propisi-031" },
		],
		cheatSheet: [
			"Technical rules: Ordinance on Boats, Small Craft and Yachts (NN 13/20).",
			"Crew and exams: part of the old Ordinance on Boats and Yachts.",
			"Supervision: harbour master's offices and branch offices; yachts are surveyed by the HRB.",
			"The exam reform is announced, but does not apply yet.",
			"Internal waters and territorial sea (12 NM): Croatian sovereignty; economic zone and continental shelf: sovereign rights.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Ship, yacht, boat",
		summary:
			"How a ship, a yacht and a boat differ, and what else the regulation gives a special name.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The rules that apply to you depend on what you sail. So first you need to know the names.\n\nA **boat (brodica)** is a sea craft that may carry at most 12 passengers and whose hull is longer than 2.5 m and at most 15 m. A smaller craft is also a boat if its engines total more than 5 kW.",
			},
			{
				type: "table",
				level: "B",
				caption: "Three basic terms",
				columns: ["Term", "Length", "Passengers", "Purpose"],
				rows: [
					[
						"Boat",
						"more than 2.5 m, at most 15 m (or more than 5 kW)",
						"at most 12",
						"personal, commercial or public needs",
					],
					[
						"Yacht (jahta)",
						"more than 15 m",
						"at most 12 besides the crew",
						"sport and leisure, also when hired out",
					],
					[
						"Ship (brod)",
						"more than 15 m",
						"or authorised for more than 12",
						"everything else that is neither a boat nor a yacht",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A few more terms the exam likes:\n\n- **Planing boat**: a boat that glides over the surface of the sea because of its engine.\n- **Personal watercraft with water-jet drive** (jet ski): a boat shorter than 4 m with a jet pump, on which you sit, stand or kneel.\n- **Passenger**: every person on a vessel except children younger than one year and people who work on it.\n- **Gross tonnage (GT; BT in Croatian)**: the volume of the vessel as determined by tonnage measurement. It has no unit of measurement.\n\nThe following are **not** counted as boats: canoes, kayaks, gondolas, pedal boats, windsurf boards and surfboards, vessels used only for competitions, and tenders of another ship.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"By purpose, a boat can be:\n\n- **for personal use**: sport and leisure, without earning money;\n- **for commercial use**: carrying passengers or cargo, fishing, work boats and hire boats;\n- **public**: used by the state, for example by the police or the harbour master's office.",
			},
			{
				type: "example",
				level: "B",
				title: "Is this a boat?",
				markdown:
					"A small inflatable boat 2 m long has an outboard engine of 3 kW. It is shorter than 2.5 m and the engine is not more than 5 kW, so under the regulation it is **not a boat**.\n\nA craft up to 2.5 m long may carry at most **two people** at the same time.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Boat: more than 2.5 m and at most 15 m, or more than 5 kW; at most 12 passengers.",
					"Yacht: more than 15 m, for sport and leisure, at most 12 passengers besides the crew.",
					"Ship: more than 15 m or authorised for more than 12 passengers.",
					"A personal watercraft is a boat shorter than 4 m with jet drive.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-001" },
			{ type: "check", level: "B", questionId: "propisi-005" },
		],
		cheatSheet: [
			"Boat: 2.5 to 15 m (or more than 5 kW), at most 12 passengers.",
			"Yacht: more than 15 m, sport and leisure, at most 12 passengers.",
			"Ship: more than 15 m or more than 12 passengers.",
			"Craft up to 2.5 m: at most two people.",
			"A child younger than one year does not count as a passenger.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Areas of navigation and powers of A, B and C",
		summary:
			"How far from the shore you may go and what each category of boat skipper allows you to do.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"The sea is divided into **areas of navigation (područja plovidbe)** according to how far you are from the **nearest coast of the mainland or an island**. The distance is measured in nautical miles (NM, 1 NM = 1852 m).\n\nThe smaller the number, the farther you may go. Area I is the whole world, area IV is harbours and bays.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption:
					"Drag the boat away from the shore and see which area you are in.",
				props: { rings: ["1", "3", "6", "12", "20"], showCertificate: true },
			},
			{
				type: "table",
				level: "common",
				caption: "Areas of navigation",
				columns: ["Area", "Limit"],
				rows: [
					["I", "all seas"],
					["II", "up to 20 NM from the nearest coast"],
					["III", "up to 12 NM from the nearest coast"],
					["IIIa", "up to 6 NM from the coast"],
					["IIIb", "up to 3 NM from the coast"],
					["IIIc", "up to 1 NM from the coast"],
					[
						"IV",
						"harbours, bays, river mouths and rivers as far as they are navigable from the sea",
					],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"**Category A** (from the age of 15) may operate a boat **for personal use (za osobne potrebe)** up to **7 m** long with an engine of up to **15 kW**, in areas **IIIa, IIIb, IIIc and IV**. So at most 6 NM from the shore.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Category B** (from the age of 16) may operate a boat for personal use in areas **III and IV** (up to 12 NM from the shore) and command a **yacht up to 18 m** for personal use or hired out without crew. B covers everything that A allows.\n\nCareful: you may operate a boat with an engine more powerful than **15 kW** only once you are **18 years old**.\n\nA **personal watercraft (skuter)** is allowed only in area **IIIc**, and only in the internal waters and the territorial sea of Croatia.\n\nThe **design category** of a vessel (A, B, C, D) is a mark of construction, not your licence. A boat of design category D may go only into area IV, category C at most into III. The restrictions for your boat are written in the registration certificate (upisni list).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Category C** requires the age of 18, a medical certificate and compulsory training. It is needed for sailing beyond 12 NM (areas I and II) and for some commercial boats, for example carrying passengers in area III. A rowing boat for personal use may be operated by anyone older than 12.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"The areas are divided by distance from the nearest coast: II up to 20 NM, III up to 12 NM (Ordinance NN 13/20, Art. 37). For yachts the limit of category B is 18 m in length.",
			},
			{
				type: "remember",
				level: "common",
				title: "Remember",
				items: [
					"II: 20 NM, III: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV: harbours and bays.",
					"A: from 15 years, up to 7 m and 15 kW, IIIa to IV.",
					"B: from 16 years, III and IV, yachts up to 18 m; above 15 kW only from 18 years.",
				],
			},
			{ type: "check", level: "common", questionId: "propisi-009" },
			{ type: "check", level: "A", questionId: "propisi-013" },
		],
		cheatSheet: [
			"II 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV harbours and bays.",
			"A: 15 years, boat up to 7 m and 15 kW, areas IIIa, IIIb, IIIc, IV.",
			"B: 16 years, areas III and IV, yachts up to 18 m for personal use.",
			"Engine more powerful than 15 kW: B and 18 years completed.",
			"Personal watercraft: only IIIc.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "Documents, registration and marking of a boat",
		summary:
			"What you must have on the boat, when a boat is registered and how to read its marking.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"When sailing, the boat must always carry:\n\n1. **The boat's registration certificate (upisni list brodice)**: the boat's identity card. The harbour master's office (lučka kapetanija) issues it when it registers the boat and finds by a survey that it is fit to sail.\n2. **The certificate of competence (uvjerenje o osposobljenosti)** of the boat skipper (your licence).\n\nIf the boat has a VHF radio, you also need the ship radio licence (more in the lessons on VHF).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The registration certificate states, among other things: the marking and name of the boat, the owner, the purpose, the length, the engine and its power, the maximum number of persons, the area of navigation and the date until which the survey is valid. Restrictions are written there too, for example sailing in fair weather only.\n\n**Registration is compulsory** for a boat longer than 2.5 m or with an engine more powerful than 5 kW when the owner is a person with residence or a registered seat in Croatia.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Boat marking (ST is the port of registry, the number is the NIB)",
				columns: ["Purpose", "Example of a marking"],
				rows: [
					["Personal use", "ST 123456"],
					["Commercial use", "123456 ST"],
					["Public boat", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **NIB** is the national identification number of the boat. On personal boats the letters of the port of registry stand before the number, on commercial boats after it.\n\nA boat with an engine more powerful than **15 kW** must have a valid **compulsory liability insurance policy**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Flag:** a Croatian boat flies the flag of the Republic of Croatia on the **stern flagstaff**. On a sailing boat it goes on the gaff, or up to the height of the sail that matches the top of the gaff. You must fly it **by day, from sunrise to sunset**: in a harbour and at an anchorage, in internal waters and the territorial sea, and when you get in contact with other vessels.\n\nA **foreign boat** in our territorial sea and internal waters flies the flag of its own state and the Croatian flag, except in innocent passage (Maritime Code, Pomorski zakonik, Art. 66). By custom it flies its own flag at the stern and the Croatian one at the front, in a raised position. The same applies to you: in foreign waters you fly their flag.\n\nA boat is **dressed** with signal code flags for festive occasions.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"The Pravilnik o načinu vijanja zastave (Ordinance on the Manner of Flying the Flag; NN 126/07, Art. 2 and 4) was written for ships and yachts. There is no special article for boats. Maritime Code Art. 1003(2) punishes the skipper of a boat of Croatian nationality who does not fly the flag in the prescribed way (Art. 180(2)), so the manner of flying the flag for yachts also applies to boats. The Code does not state for boats the scope of Art. 4 of the Ordinance (flying by day).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Sailing without the registration certificate or without the certificate of competence is an offence. A fine follows, and the certificate can also be taken from you.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Always on the boat: the registration certificate and the skipper's certificate.",
					"ST 123456 is a personal boat, 123456 ST a commercial one.",
					"Engine more powerful than 15 kW: compulsory liability insurance.",
					"The flag of Croatia on the stern flagstaff, compulsory by day in harbour and in our waters.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-020" },
			{ type: "check", level: "B", questionId: "propisi-021" },
		],
		cheatSheet: [
			"Registration certificate + skipper's certificate always on the boat.",
			"Registration: a boat longer than 2.5 m or more powerful than 5 kW.",
			"Personal: ST 123456; commercial: 123456 ST; public: RH 123456 ST.",
			"More than 15 kW: compulsory insurance policy.",
			"Flag of Croatia on the stern flagstaff, from sunrise to sunset; a foreign boat flies its own flag and the Croatian one.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "Boat surveys",
		summary:
			"Initial, regular and extraordinary survey: when each is done and who carries it out.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"In a survey the harbour master's office (lučka kapetanija) establishes whether the boat is **fit to sail**. The survey is carried out by the harbour master's office or its branch office, for a fee. Yachts are surveyed by the **Croatian Register of Shipping (Hrvatski registar brodova)**, which issues them a certificate of the yacht's fitness to sail.",
			},
			{
				type: "table",
				level: "B",
				caption: "Three kinds of survey",
				columns: ["Survey", "When"],
				rows: [
					["Initial survey (osnovni pregled)", "before registration"],
					[
						"Regular survey (redovni pregled)",
						"at prescribed intervals, depending on the purpose, length and age of the boat",
					],
					[
						"Extraordinary survey (izvanredni pregled)",
						"after an accident, a major repair or modification, a change from personal to commercial use or of area, when a regular survey has been postponed or there is doubt about safety",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Regular survey** for boats up to 20 years old:\n\n- commercial and public boats: **every 2 years**, and every 4 years when out of the water;\n- boats for personal use longer than **7 m** or with an engine more powerful than **15 kW**: **every 5 years**, if they have at least one of these: a toilet, an enclosed galley with a built-in gas appliance, a design for staying several days at sea, an engine installed below deck or a built-in petrol tank (NN 52/20, Annex 12, point 4.2.3).\n\nFor boats older than 20 years every regular survey is done **out of the water**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"The initial survey is done before registration.",
					"Commercial and public boats: regular survey every 2 years.",
					"After an accident: extraordinary survey before sailing on.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-026" },
		],
		cheatSheet: [
			"Initial: before registration.",
			"Regular: commercial and public boats every 2 years, personal boats (larger than 7 m or 15 kW, with at least one of: toilet, enclosed galley with gas, design for several days, engine below deck, built-in petrol tank) every 5.",
			"Boats older than 20 years: every regular survey out of the water.",
			"Extraordinary: after an accident, modification or a change to commercial use.",
			"Yachts are surveyed by the HRB.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Accidents, reporting and supervision",
		summary:
			"What you must report to the harbour master's office, within what time, and what an inspector may do at sea.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **maritime accident or incident** is, for example, a fire, an explosion, a collision, a grounding, damage to the hull in bad weather, an engine failure that makes you need a tow, or pollution of the sea.\n\n- Report an **accident** (the more serious event) to the harbour master's office (lučka kapetanija) or its branch office (ispostava) **immediately**, without delay.\n- Report an **incident** at the latest **12 hours** after the event or after the moment you learn of it.\n\nThe duty applies to the skipper, but also to anyone who learns of the event. The report is made on a form from the Ministry's website.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"After an accident the owner must, before sailing on, request an **extraordinary survey (izvanredni pregled)**. The harbour master's office then checks whether the boat is fit to sail and investigates whether anyone has broken the rules.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Supervision at sea:** an inspector of the harbour master's office may inspect the boat, the equipment, the documents and the crew. If the inspector finds defects, you are given a deadline to remove them. If the boat is dangerous for people or the environment, the inspector may ban sailing and take away the registration certificate (upisni list).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Alcohol and drugs:** the master, the crew and the boat skipper must not be under the influence of alcohol or other substances that alter consciousness, and may have **at most 0.5 g/kg of alcohol** in the blood (Maritime Code, Pomorski zakonik, Art. 134). If the inspector establishes this, a crew member will be removed from duty and the boat skipper from operating the boat, for up to 8 days.",
			},
			{
				type: "example",
				level: "B",
				title: "Example",
				markdown:
					"In the evening your propeller hit a rock and was damaged, but the boat got into harbour by itself. This is an incident: report it to the harbour master's office within 12 hours at the latest and do not set sail until the boat has passed an extraordinary survey.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Accident: report immediately. Incident: within 12 hours at the latest.",
					"Before sailing on: extraordinary survey.",
					"An inspector may ban sailing and take away the registration certificate.",
					"Alcohol in the blood: at most 0.5 g/kg.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-024" },
			{ type: "check", level: "B", questionId: "propisi-044" },
		],
		cheatSheet: [
			"An accident is reported immediately, an incident within 12 hours.",
			"The skipper and anyone who learns of the event must report.",
			"After an accident an extraordinary survey is compulsory.",
			"The harbour master's office inspector checks the boat, the equipment, the documents and the crew.",
			"Alcohol in the blood of the skipper and crew: at most 0.5 g/kg (Art. 134 of the Maritime Code).",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Sailing along the coast and bathing areas",
		summary:
			"How close to the shore you may go, where you may plane and how to behave near divers.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"In summer there are many swimmers, divers and small craft near the shore. That is why the regulation requires a minimum distance from the shore that depends on the length of the vessel.",
			},
			{
				type: "table",
				level: "B",
				caption: "Minimum distance from the shore",
				columns: ["Vessel", "No closer than"],
				rows: [
					["Vessels 30 m and longer, seaplanes (from the shore)", "300 m"],
					["Vessels from 15 m to 30 m (from the shore)", "150 m"],
					["Vessels shorter than 15 m (from the shore)", "50 m"],
					["Planing (planing boats, personal watercraft)", "only beyond 300 m"],
					[
						"Fence of a designated bathing area (from the fence)",
						"50 m (shorter than 15 m), 100 m (15 m to 30 m and seaplanes), 300 m (30 m and longer)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"You may go closer only when you are entering a harbour, going into an anchorage or coming alongside, and then you must slow down enough to be able to turn away or stop quickly. Rowing boats, kayaks, canoes, pedal boats and boards may also go closer than 50 m.\n\n**Speed:** unless otherwise prescribed, in the belt up to **300 m** from the shore, in narrow channels and on the approaches to harbours and anchorages you sail at most **8 knots**, with special care (NN 52/25, Art. 50(1)). In some places (for example the Pelješki kanal, Mali Ždrelac) special limits apply.\n\n**Anchoring:** do not anchor closer than **150 m** to the shore of a natural bathing area or closer than **50 m** to the fence of a designated bathing area (NN 52/25, Art. 53(9)).\n\n**Mooring to the shore:** no part of the vessel, including a lowered anchor chain or rope, may be **70 m or more** from the shore. It is measured from the end point of the bow or stern to the place where the chain or rope enters the sea (Art. 53(7); the amendment NN 40/26 raised the limit from 50 m to 70 m).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Personal watercraft (jet skis)** are boats, so the same rules on the distance from the shore and on planing apply to them as to other boats (Ordinance NN 52/25, Art. 49 and 50).\n\n**Swimmers** may swim only inside a fenced designated bathing area (a fence of buoys and rope), and in a natural bathing area at most 100 m from the shore. The exception is swimming next to your own safely anchored vessel whose propeller is stopped (Ordinance NN 72/21, Art. 53). Vessels may not sail in the area of a designated bathing area; only a pedal boat and a paddle board are allowed (Ordinance NN 72/21, Art. 50(2); NN 52/25, Art. 49(5)). The general duty applies to vessels too: you must not endanger anyone (Art. 49(8) of the Ordinance NN 52/25), so near swimmers sail slowly and keep your distance.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Beware of old study materials.** Older materials (for example those from 2013) teach different rules: yachts 150 m, other boats 50 m from the shore. Today the length of the vessel counts (shorter than 15 m 50 m, 15 to 30 m 150 m, 30 m and longer 300 m) and at most 8 knots up to 300 m from the shore (Ordinance NN 52/25, Art. 49 and 50). If the examiner mentions the old figure, answer according to the valid regulation and say that it has changed.",
			},
			{
				type: "visual",
				level: "B",
				visual: "coast-distance",
				caption: "Drag the slider and see how close to the shore you may go.",
				props: { length: 12 },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A **diver** on the surface tows a **yellow or orange marker balloon (balon)** with a diameter of at least 30 cm (NN 72/21, Art. 51). When you see it, slow down and go around it in a wide arc: the diver is somewhere below, not necessarily right under the balloon.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Divers and flags:** a recreational diver marks the diving spot with a buoy of **orange or red** colour, with a diameter of at least 30 cm, or with a diving flag (an orange rectangle with a white diagonal, or flag **A** (zastava A) of the signal code; NN 47/99, Art. 4). At night the buoy has a flashing light visible for at least 300 m.\n\nKeep at least **50 m** away from a diving mark (NN 52/25, Art. 49(12)). A vessel engaged in diving operations shows a rigid flag **A** at least 1 m high (Art. 30(5)).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"The Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation; NN 52/25, amended by NN 40/26) applies.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Vessel shorter than 15 m: at least 50 m from the shore.",
					"Planing only beyond 300 m.",
					"Up to 300 m from the shore at most 8 knots.",
					"Diver's balloon: yellow or orange, at least 30 cm.",
					"Keep at least 50 m from a diving mark or flag A.",
					"Swimmers: inside the bathing area fence, and in a natural bathing area up to 100 m from the shore.",
					"You do not sail through a designated bathing area, except a pedal boat and a paddle board.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-028" },
			{ type: "check", level: "B", questionId: "propisi-030" },
			{ type: "check", level: "B", questionId: "propisi-040" },
			{ type: "check", level: "B", questionId: "propisi-042" },
			{ type: "check", level: "B", questionId: "propisi-043" },
		],
		cheatSheet: [
			"From the shore: shorter than 15 m 50 m, 15 to 30 m 150 m, 30 m and longer 300 m.",
			"Fence of a designated bathing area: with a vessel shorter than 15 m no closer than 50 m, whether sailing or at anchor.",
			"Swimmers swim only inside the bathing area fence, and in a natural one up to 100 m from the shore.",
			"Natural bathing area: do not anchor closer than 150 m to the shore.",
			"Planing only beyond 300 m from the shore.",
			"Speed: up to 300 m from the shore at most 8 kn.",
			"Diver: yellow or orange balloon, at least 30 cm.",
			"Diving mark or flag A: no closer than 50 m.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Order in harbours and channels",
		summary:
			"What is forbidden in a harbour, when you refuel and who gives way to whom at a harbour entrance.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Order in a harbour is enforced by the **body that manages the port** (the port authority, a concessionaire), and supervision of order at sea and in harbours belongs to the **harbour master's office (lučka kapetanija)**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In a harbour it is, among other things, **forbidden** (Pravilnik o redu u lukama, Ordinance on Order in Ports, NN 72/21, Art. 45(1)):\n\n- to move, change or remove other people's moorings and anchors, except to prevent damage or because of the arrival and departure of vessels;\n- to tie up to aids to navigation and devices that are not for mooring, and to walk on them;\n- to weld and to light a fire on the shore, on the vessel or on mooring devices;\n- to clean, scrape and paint the hull;\n- to keep the propeller running, except for a necessary manoeuvre.\n\nSome of these actions (moving other people's moorings, welding and fire, scraping and painting, major repairs, running the propeller) may be allowed by the body that manages the port with the consent of the harbour master's office (Art. 45(3)).\n\n**Bathing, swimming and diving** are forbidden in harbours, on the approaches to harbours and in narrow passages and channels that are used for sailing (Art. 49), and there is no permission for this.\n\n**Planing** and speed on the approach to a harbour are governed by the general regulation, see the lesson Sailing along the coast and bathing areas.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Fuel:** the regulation in force today does not require passengers to get off, but it is good practice: before refuelling, put the passengers ashore and bring them back on board only when the fuel has been filled.\n\n**At a harbour entrance:** who gives way to whom is covered in the lesson Narrow channels and harbour entrances. A channel or strait is crossed by the **shortest route**, at right angles to its direction. The regulation does not contain this rule (COLREG requires it for traffic separation schemes (sheme odvojene plovidbe)), so treat it as good practice.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Good practice: refuel only when the passengers have got off.",
					"A vessel up to 20 m gives way to a larger one within 1 NM of a harbour entrance.",
					"A vessel entering does not hinder one that is leaving.",
					"In a harbour: no bathing or diving, no fire and no tying up to navigation marks.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-033" },
			{ type: "check", level: "B", questionId: "propisi-034" },
		],
		cheatSheet: [
			"Order in the harbour: the port manager; supervision: the harbour master's office.",
			"Forbidden in a harbour: bathing and diving (no exception), fire, tying up to navigation marks, running the propeller outside a manoeuvre.",
			"Planing only beyond 300 m; up to 300 m from the shore and on the approach to a harbour at most 8 kn.",
			"Good practice: refuel without passengers on the boat.",
			"Up to 20 m: give way to larger vessels within 1 NM of the harbour entrance.",
			"Cross a channel at right angles, by the shortest route.",
		],
		source: "original",
	},
];

export default lessons;
