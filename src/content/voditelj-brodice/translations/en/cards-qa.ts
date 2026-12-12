import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "What are nautical charts and which types are there?",
		reworded: true,
		answer:
			"At sea we use nautical charts in the Mercator projection. They can be general charts, sailing charts, coastal charts and harbour plans (karte planovi). Coastal charts are usually at scales of 1:50 000 to 1:250 000, and harbour plans most often 1:5000 to 1:25 000.",
		ref: "I.1",
		source: "qa-doc",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "What do you do on a nautical chart?",
		reworded: true,
		answer:
			"On the chart you do four things. 1. Course (kurs): the angle between north and the bow. You read it off the chart with the set squares, over the nearest compass rose. 2. Bearing (azimut) and relative bearing: the bearing is the angle between north and an object, and you measure the relative bearing from the bow towards the object. 3. Distance: with the dividers, carry the span over to the latitude scale (1 NM is 1 minute of latitude). 4. Coordinates: latitude first (N), then longitude (E).",
		ref: "I.2",
		source: "qa-doc",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "How do you fix and plot your boat's position on the chart?",
		reworded: true,
		answer:
			"You fix and plot the position in two ways. 1. Two simultaneous bearings on two objects ashore: the position is where the two lines cross. 2. Relative bearing: you measure the object at 45° from the bow, then again when it is exactly abeam (90°); the distance run between those two measurements equals the distance from the object when it is abeam. With radar, a bearing and a distance to one object give the position.",
		ref: "I.3",
		source: "qa-doc",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Which navigation publications do you have to know?",
		reworded: true,
		answer:
			"They are the Sailing Directions (Peljar) and the List of Lights and Fog Signals (Popis svjetala i signala za maglu).\nSailing Directions are navigation handbooks, nautical guides, publications (books) that describe the coastline and islands in great detail, give depths in harbours and marinas, the direction of currents and winds, the look of lighthouses and everything specific to each part of the coast.\nThe List of Lights and Fog Signals is an official publication (book) that lists in order all marine lights (lighthouses on land, that is on the coast and islands, with their full characteristics, lightships and light buoys that float on the sea surface) and also all sound signals for fog.",
		ref: "I.4",
		source: "qa-doc",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "What is a compass and which types are there?",
		reworded: true,
		answer:
			"A compass is an instrument for measuring horizontal angles.\nIn navigation it is used to show the course and the bearing. There are magnetic compasses and gyrocompasses.",
		ref: "I.5",
		source: "qa-doc",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Which electronic aids do you use on the boat and what are they for?",
		reworded: true,
		answer:
			"6.1. Radar is an abbreviation formed from the English words Radio Detection and Ranging, which means detecting and determining distance by radio waves. It is an electronic device for detecting an object, for example a ship, for measuring its distance and speed, and for guiding it in darkness and in fog. It consists of a transmitter of a narrow beam of ultra-short radio waves and a receiver. When the emitted beam meets an object, it is reflected from it, makes the silhouette of the object appear on the cathode-ray screen of the receiver and gives an estimate of its distance.\n6.2. Depth sounders are either manual or electronic. The manual one is a rope with a lead weight at its end, and the electronic ones are devices that measure depth with a sound pulse.\nThe principle is that a sound pulse that is reflected from an obstacle (the seabed) is turned into an electric signal and shown on the screen of the device as a number or a picture.\n6.3. Speed logs are devices for measuring the speed of the boat. They are divided into those that measure the speed of the boat through the water (relative) and those that measure the speed of the boat over the ground (absolute).",
		ref: "I.6",
		source: "qa-doc",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"What are fairways and buoyage (balisaža), and how does the IALA system work?",
		reworded: true,
		answer:
			"A fairway is a strip of sea that is deep and wide enough, and marked where needed, for navigation to take place.\nBuoyage is the system for marking the maritime fairway, dangers and points important for orientation. The marks are lateral marks (lateralne oznake), which mark the left and right side of the fairway, cardinal marks (kardinalne oznake), which tell you on which side of a danger the safe fairway lies, and isolated danger marks (usamljena opasnost), safe water marks (sigurne vode) and special marks (posebne oznake). The world has two regions, IALA A and IALA B, which differ in the colour of the lateral marks.\nIALA is the international association of lighthouse services that laid down these systems.",
		correction:
			"Croatia is in IALA region A: when entering a harbour, the red mark is on the left (port) side and the green mark on the right (starboard) side.",
		ref: "I.7",
		source: "qa-doc",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "How are mechanical propulsion units divided?",
		reworded: true,
		answer:
			"Engines are divided by operation (2-stroke and 4-stroke), by thermodynamic process (Otto and Diesel) and by the way they are installed (stationary, that is inboard, and outboard). In recent times there are more and more electric motors too.",
		ref: "II.1",
		source: "qa-doc",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"How do the Diesel and the Otto engine work and how does ignition happen in them?",
		reworded: true,
		answer:
			"Diesel engine: The piston moves fast inside the cylinder and compresses the air molecules in it, and so heats them. When the cylinder reaches a high enough temperature, fuel is let into the cylinder through the fuel injection pump. An explosion (expansion) follows.\nOtto engine: First you need to make a mixture of air and fuel, which is then let into the cylinder, where the spark plug ignites the fuel as it enters. No compression pressure is needed as with the Diesel. An explosion (expansion) follows.\nStrokes: 1. intake, 2. compression; 3. expansion (power stroke); 4. exhaust. For two-stroke engines: 1. intake and compression; 2. expansion and exhaust.\nGetting ready to run: If an inboard engine is in a closed housing, you must ventilate the housing before starting. Check the fuel supply lines and the battery connections. Check the oil level and the engine coolant level. Check the fuel level. Then start the engine. Until it reaches working temperature, do not run it under heavy load or at high rpm.",
		ref: "II.2",
		source: "qa-doc",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"What are the ways of starting an engine, and how do lubrication and cooling work?",
		reworded: true,
		answer:
			"Starting means getting the engine going. On smaller Otto outboard engines it is done by pulling a rope wound round the inductor, and on bigger ones with an electric starter. On smaller Diesel engines it is done with the decompression lever and by turning the flywheel, on bigger ones with an electric starter, and on very large ones with compressed air at very high pressure.\nLubrication is done with oil from the fuel (a mixture) in two-stroke engines, or with oil from a separate oil container (the crankcase) in four-stroke engines. Newer two-stroke engines also have an oil chamber from which oil is dosed into the fuel depending on the rpm. In four-stroke engines the oil from the crankcase, which is at the bottom of the engine, reaches the upper part of the engine by means of a pump (oil pump), and the engine has designed oil channels that lead to the parts that need lubricating.\nEngine cooling is done by air (air-cooled) and by liquid (water-cooled). In air cooling there is a fan that runs all the time and sucks in air, which flows around the engine and cools it. Usually there is also a built-in or purpose-built wind scoop, or several, on the vessel, whose role is to direct the air flow caused by the movement of the vessel or by the wind around the engine while under way. In liquid cooling the engine has a radiator, into which the liquid is put; a water pump makes it flow through the engine, and it enters the radiator (here it is possible, and often done, to cool the radiator additionally with seawater) and, cooled in this way, cools the engine again.",
		ref: "II.3",
		source: "qa-doc",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"How do you monitor how the engine is running and which instruments help you with that?",
		reworded: true,
		answer:
			"The running of the engine is monitored with instruments, and by sight and hearing. With the instruments we watch: the engine oil pressure (pressure gauge), the coolant temperature and the oil temperature (thermometer), the engine speed (rev counter), the electric voltage of the battery (voltmeter). The instruments are on the control panel, the console…",
		ref: "II.4",
		source: "qa-doc",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "How do you recognise and fix engine faults?",
		reworded: true,
		answer:
			"Faults are diagnosed with the instruments on the control panel, where a drop in voltage or engine speed, a rise in engine temperature or a drop in engine oil pressure tells you that something is wrong. On older petrol engines we can clear problems by checking and cleaning the spark plug, and on older diesel engines we can clean or wash the fuel and air filters.",
		ref: "II.5",
		source: "qa-doc",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"What do you have to know about batteries and fuel, and which precautions apply when refuelling?",
		reworded: true,
		answer:
			"Lead-acid batteries, which hold an acid (electrolyte) in which lead cells are immersed, are still widely used. They should be avoided, because the fumes from such a battery are explosive, the electrolyte evaporates, and if it is spilled it corrodes skin, clothes and the vessel. You should get dry batteries, nickel-cadmium or lithium-ion, which are more expensive but better because they need no maintenance. The fuels we use to power vessels are Diesel, petrol and heavy fuel oil, more rarely gas, kerosene and alcohol. When refuelling, there must be no passengers on the vessel. The vessel must be moored firmly so that it does not move, fire-fighting equipment must be ready, and static electricity must be discharged from the vessel. Only then do you start refuelling. If fuel is spilled, it must not be washed away with water; it must be wiped up with a dry cloth or covered with sawdust, which are then disposed of at specially marked places on the shore.",
		correction:
			"Put the passengers ashore before refuelling: that is good practice, not a regulation.",
		ref: "II.6",
		source: "qa-doc",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Which on-board installations are there and what are they for?",
		reworded: true,
		answer:
			"They are electric lines or the electrical network, oil lines (hydraulic systems), the system for loading and supplying fuel, the piping to the ballast tanks and black-water tanks, the pipes for drinking and sanitary water, and so on.",
		ref: "II.7",
		source: "qa-doc",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Which fire-fighting means are there on a boat?",
		reworded: true,
		answer:
			"They can be type-approved and improvised. The type-approved ones are built-in or portable fire-fighting devices that use powder or foam, depending on the type of fire. For small vessels the powder ones are best. Improvised means are sand and a blanket, which you use to cover the flames.",
		ref: "II.8",
		source: "qa-doc",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "How do you prevent oil from spilling into the sea?",
		reworded: true,
		answer:
			"The systems in the engine that hold oil must always be in good order. You must watch the instruments that show the oil pressure in the engine and act in time if the pressure drops suddenly (switch the engine off). If oil is stored (supplies), it must be in a place from which it cannot spill into the sea if the packaging is damaged.",
		ref: "II.9",
		source: "qa-doc",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt:
			"How do you dispose of waste water and household waste from the boat?",
		reworded: true,
		answer:
			"There must be a tank for waste water, which is emptied in harbour. Household waste goes into a waste bin, which is emptied at a designated place on the shore. The MARPOL Convention.",
		ref: "II.10",
		source: "qa-doc",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Which rules apply to navigation and to order in harbours?",
		reworded: true,
		answer:
			"Planing 300 m from the shore, navigation for others 200 m from the shore. Do not come closer than 50 m to the buoys of a bathing area. Personal watercraft (skuteri) up to 300 m must go through a special corridor marked by buoys. In a harbour it is forbidden to swim, bathe, plane, touch the mooring lines of other vessels, light a fire on the vessel or on land, and use the radio.",
		correction:
			"Vessels shorter than 15 m sail at least 50 m from the shore, from 15 to 30 m 150 m, longer than 30 m 300 m, and planing is allowed only beyond 300 m. The bans in a harbour are now laid down by the Official Gazette (Narodne novine) NN 72/21 (Art. 45 and 49): bathing, swimming and diving, fire, touching other people's berths; planing and radio traffic are not on that list.",
		ref: "III.1",
		source: "qa-doc",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"What does the Ordinance on Boats and Yachts (Pravilnik o brodicama i jahtama) lay down?",
		reworded: true,
		answer:
			"It is a by-law that regulates the conditions for navigation, placing on the market, the areas of navigation, and the conditions and supervision of the construction of yachts and boats; the entry of boats into the register of boats and their deletion from it; it determines the markings and names of boats, establishes the seaworthiness of yachts and boats, and sets the documents of boats and the crews of boats and yachts, the manner and conditions for obtaining certificates and diplomas of competence of boat skippers and yacht masters, the conditions and manner of authorising training institutions, and the supervision of the implementation of the provisions of the Ordinance.",
		correction:
			"Since 1 February 2020 the technical rules for boats are in the Pravilnik o brodicama, čamcima i jahtama (NN 13/20, Ordinance on Boats, Small Craft and Yachts). The old Ordinance on Boats and Yachts now applies only to crews and exams (categories A, B and C).",
		ref: "III.1.1",
		source: "qa-doc",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Which documents must you have on the boat and what does the navigation permit (dozvola za plovidbu) contain?",
		reworded: true,
		answer:
			"The navigation permit is the basic document of every boat and must be on board while under way. It records the name of the body that issues the permit, the number, date and place of issue of the permit, the marking and name, if the boat has a name, the call sign and year of build, the purpose, the type and the building material, the hull number, if it has one, the length of the boat, the deadweight and the height of the load waterline for commercial boats, the number and power of the propulsion units, the first name, surname and address, or the name and registered office, of the owner, the maximum permitted number of persons, the minimum number of crew with their qualifications needed for safe navigation, the maximum permitted number of passengers for passenger boats, the area of navigation, and the date of the survey with its period of validity. The navigation permit of a boat is issued in Croatian and English.\nA boat longer than 2.5 metres, or with a total power of propulsion machinery of more than 5 kW, that is wholly owned by a natural or legal person resident or seated in the Republic of Croatia must be entered in the register of boats (očevidnik brodica).\nA boat longer than 2.5 metres, or with a total power of propulsion machinery of more than 5 kW, that is wholly or partly owned by a foreign natural or legal person, a stateless person or a citizen of the Republic of Croatia who has no residence in the Republic of Croatia may be entered in the register of boats if the boat stays mainly in the sea of the Republic of Croatia. The application for the first entry of a boat in the register of boats must be accompanied by: a document proving ownership of the boat and of its propulsion unit (sales contract, gift contract, decision on inheritance, invoice, building certificate, etc.), a document proving the gross tonnage and, for commercial boats, the deadweight, proof of registration for carrying out a commercial activity for commercial boats, a copy of the compulsory third-party liability insurance policy for non-material damage of the boat owner if the power of the propulsion unit of the boat exceeds 15 kW, a document proving that the boat was deleted from a foreign register of boats, if the boat had been entered in a foreign register of boats, proof of settled customs and tax obligations, proof of payment of the fee for entry in the Croatian register of boats, a building certificate issued by the competent body or a Declaration of Conformity issued in accordance with EU Directive 94/25 EC. If the owner of a boat for personal use entered in the register of boats intends to rent the boat out to a natural or legal person registered for the activity, they must apply for entry of the boat in the register of boats for commercial use, and, besides the documents from paragraph 1 of this article, attach to the application a certified rental contract, proof of registration of the commercial activity of the company with which the rental contract was concluded, and proof that the contract was reported to the competent tax administration.\nSurveys (pregledi) can be initial (at first entry), regular (commercial boats: passenger transport every year, commercial cargo transport, fishing etc. every second year, recreational boats every fifth year) and extraordinary (after structural work on the boat or after an accident).",
		correction:
			"The document is now called the boat registration certificate (upisni list brodice), not the navigation permit. A regular survey is every 2 years for commercial and public boats, and every 5 years for boats for personal use that are longer than 7 m or more powerful than 15 kW, if they have at least one of the following: a toilet, an enclosed galley with a built-in gas appliance, a design for staying several days at sea, an engine installed below deck or a built-in petrol tank.",
		ref: "III.1.2",
		source: "qa-doc",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "What qualification must the crew of a boat have?",
		reworded: true,
		answer:
			"A person who operates a boat or commands a yacht must be qualified as a boat skipper (voditelj brodice) of category A, category B or category C. A certificate of competence for boat skipper category A is obtained by a person who is at least 15 years old and passes the exam. A certificate of competence for boat skipper category B is obtained by a person who is at least 16 years old and passes the exam. A certificate of competence for boat skipper category C is obtained by a person who is at least 18 years old, has completed primary school, meets the prescribed health requirements, especially of sight and hearing, completes training at a maritime school and passes the exam. A boat for personal use that sails in area of navigation I or II must have at least the following crew: a person operating the boat who is qualified as a boat skipper of category C and one crew member qualified as a boat skipper of category B. Boats for personal use in areas of navigation III and IV must have at least the following crew: a person operating the boat who is qualified as a boat skipper of category B. A boat for personal use up to 6 metres long and with propulsion power up to 8 kW in areas of navigation IIIa, IIIb, IIIc and IV must have at least the following crew: a person operating the boat who is qualified as a boat skipper of category A. A boat for personal use that is propelled by oars may be operated by a person older than 12.",
		correction:
			"Today category A covers boats for personal use up to 7 m and 15 kW (not 6 m and 8 kW), in areas IIIa, IIIb, IIIc and IV.",
		ref: "III.1.3",
		source: "qa-doc",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"What are the harbour master's offices (lučke kapetanije) responsible for with regard to the boat and the crew?",
		reworded: true,
		answer:
			"Supervision of the implementation of the rules is carried out by navigation safety inspectors of the Ministry and of the harbour master's offices, and by other professional staff of the Ministry and the harbour master's offices under a special authorisation. Supervision of the construction of a boat for personal use that is built for the builder's own use is carried out by the harbour master's office or its branch office (ispostava). Harbour master's offices are competent by territory, by local jurisdiction.",
		ref: "III.1.4",
		source: "qa-doc",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "What are the categories of navigation?",
		reworded: true,
		answer:
			"A boat or yacht, depending on its size, construction and other technical characteristics, may sail in the following areas of navigation (područja plovidbe):\n1. Area of navigation I: covers international navigation in all seas and waters accessible from the sea\n2. Area of navigation II: covers international navigation in the Adriatic Sea\n3. Area of navigation III: covers navigation in internal sea waters, the territorial waters of the Republic of Croatia and waters accessible from the sea.\nIn area of navigation III the following restrictions may apply:\nIIIa: up to 6 NM from the coast of the mainland or an island;\nIIIb: up to 3 NM from the coast of the mainland or an island\nIIIc: up to 1 NM from the coast of the mainland or an island\n4. Area of navigation IV, which covers navigation in harbours, bays and rivers of the Croatian Adriatic basin up to the borders to which they are navigable from the sea, and Lake Prokljan. In the areas of navigation from paragraph 1 of this article, the harbour master's office, a recognised organisation or an authorised body may restrict the navigation of a boat or yacht in certain weather conditions. The restriction must be stated in the navigation permit of the boat or in the certificate of seaworthiness of the yacht.",
		correction:
			"Areas II and III are now defined by distance: II up to 20 NM and III up to 12 NM from the nearest coast of the mainland or an island (NN 13/20, Art. 37). The document is called the boat registration certificate (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Which kinds and types of boats (brodica) and yachts do you tell apart?",
		reworded: true,
		answer:
			"Boats are divided by purpose (commercial, recreational, public), by type of propulsion (oars, sails, engine), by the material of the hull (rubber, wood, steel, plastic...), by area of navigation (sea, and rivers and lakes), by hull shape (displacement, planing, catamaran, hydrofoil) and by type (leut, pasara, gajeta, batana).",
		ref: "III.2",
		source: "qa-doc",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "How do traditional boats such as the gajeta and the leut differ?",
		reworded: true,
		answer:
			"A gajeta is a wooden boat with a rounded hull. The smaller kind is 6 to 9 m long and decked over its front third; the larger kind, 9 to 12 m, is decked completely, with hatches (the larger ones in the middle, with covers). It is used for fishing with drag nets and fixed nets, and as a light-fishing boat (svjećarica). It can have a sail and an engine.\nA leut has a sharp-shaped hull, with a beak (rilo, skakalo) at the bow, and is 8 to 12 m long. The bow half and the stern quarter are decked. It can also have a sail, and a larger one an engine.\nA batana is a wooden boat with a flat bottom, straight and slanting sides, a sharp bow and a flat transom. It is 3 to 4.5 m long and about 1.5 m wide. It is rowed with oars on 2 or 4 rowlocks (parići). It is used for fishing close to the shore.\nA pasara is a wooden or plastic boat with a pointed bow and a flat transom, 3 to 6 m long, often with a decked bow. It is used for sport and leisure.",
		ref: "III.2.1",
		source: "qa-doc",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "What equipment must you have on the boat?",
		reworded: true,
		answer:
			"It is divided into hull equipment, engine equipment, fire-fighting equipment, radio equipment, life-saving appliances, signalling equipment, navigation aids and equipment for preventing pollution. The equipment is listed in the rules for the statutory certification of boats and yachts. A boat must have: an anchor with a rope or chain of 25 to 100 m, bitts, 3 mooring ropes, 2 oars, 4 rowlocks or a spare engine, and a boat hook, a spare rudder blade, tools for maintaining the engine and spare parts for the engine, a fire axe, a first-aid kit (not required in IV and IIIc), a portable fire extinguisher, a lifejacket for each person on the boat, two boxes of matches or a lighter (waterproof), a container for collecting solid waste, a lifebuoy, a safety line (for sailing vessels), the prescribed lights, a sound signalling device (IIIa and IIIb), a waterproof torch, an information chart (chart 101-INFO), and, for area III, nautical charts for the area of navigation, a GNSS receiver, a compass and binoculars, equipment for chart work, the Sailing Directions for small craft (peljar za male brodove), the List of Lights and Fog Signals, a radar reflector, and, for vessels with a built-in propulsion engine, also a container for waste oil and a means of absorbing and separating oily residues.",
		correction:
			"According to the equipment table in the Ordinance (NN 13/20), a first-aid kit is needed from area IIIc to III, and a sound signalling device from IIIb onwards.",
		ref: "III.2.2",
		source: "qa-doc",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "What is the stability of a boat?",
		reworded: true,
		answer:
			"Stability is the property of a vessel to resist the heeling caused by overturning moments (wind, waves, forces on the rudder in a sharp turn, shifts of cargo and passengers) and to return to its equilibrium position when those moments stop acting. In boats for sport and leisure the greatest danger is badly distributed people on board, so take care to spread them evenly. Sailing trimmed by the stern (zatega), trimmed by the head (pretega) or with a load on one side is dangerous, uncomfortable and expensive, because it needs increased fuel consumption.",
		ref: "III.3",
		source: "qa-doc",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"What do you have to know about ropes, anchors and knots, and what is a knot (uzao)?",
		reworded: true,
		answer:
			"Today PVC ropes are used. They do not sink, they do not freeze, and they are cheap and strong. An anchor is a steel casting or forging that, by its mass and shape, dug into the seabed, holds the ship at the anchoring point through the anchor chain. The best-known anchors are the umbrella anchor, the grapnel, the Hall and the Danforth. A knot is a way of tying the ends of the same rope, the ends of two ropes, or the working end of a rope to an object, by set rules. The most important knots: the bowline (pašnjak) is a firm loop at the end of a rope that does not tighten, the reef knot (muški uzao) joins two ropes of the same thickness, the sheet bend (zastavni) two ropes of different thickness, the clove hitch (vrzni) is a quick tie to a post or fender, the anchor bend (sidreni) ties a rope to the anchor ring, and the figure-of-eight (osmica) is a thickening so that the rope does not slip through a hole.",
		ref: "III.4",
		source: "qa-doc",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "What do you have to know about meteorology?",
		reworded: true,
		answer:
			"Meteorology is a branch of geophysics that studies the atmosphere, that is, the development of physical processes in the lowest layers of the atmosphere.\n5.1. Meteorological elements are air temperature, atmospheric pressure, humidity, air movements, clouds and precipitation. Temperature is the degree of heat of a substance. Air temperature is measured with a thermometer at a height of about 2 m, in a place protected from the sun. Atmospheric pressure is the pressure in the free atmosphere. It is measured with a barometer and a barograph. When the air pressure drops suddenly, we expect bad weather. Humidity is the mass of water vapour that the air holds per unit of volume. It is measured with a psychrometer. When the air temperature falls, humidity decreases, and the other way round. Air movements are called winds. They are horizontal movements of air. Wind speed is measured with an anemometer. A cloud is a visible mass of tiny particles of water or ice floating in the air. The basic cloud genera are cirrus, stratus, cumulus and cumulonimbus. Precipitation is water in the form of solid or liquid particles that falls from clouds onto the surface of the Earth. We call these phenomena rain, snow, hail... A cyclone is a barometric minimum, an air vortex of lowered air pressure. An anticyclone is a barometric maximum.",
		correction:
			"When air cools, relative humidity rises (that is why dew and fog form), it does not fall.",
		ref: "III.5",
		source: "qa-doc",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "What do you have to know about winds, sea currents and waves?",
		reworded: true,
		answer:
			"Jugo, bura and maestral stand for three typical kinds of weather on the Adriatic. Jugo (sirocco) is a warm and humid wind that blows from the south-east. It is less dangerous than the bura, because it builds up gradually. Jugo raises big waves, and it blows for up to 10 days in winter and up to 3 days in summer. Bura (bora) is a strong, sudden, gusty, cold wind, with speeds of up to 200 km/h. It blows from the north-east. With the bura the air temperature falls and the pressure rises. In winter it lasts 3 to 7 days, in summer up to 2 days. Maestral (the summer sea breeze) is a daytime wind that is typical of the summer season. Its direction is north-west. It goes with fine, stable weather. It starts to blow at about 10:00, reaches its peak at about 14:00 and stops suddenly before sunset. Its appearance in winter is a sign of bad weather. Tramontana is a form of bura that blows from the north, and levanat (an easterly) is one that blows from the east.\nFrom the Ionian Sea comes a branch of the Mediterranean current, which flows along the Croatian coast from south to north-west, circulates through the Adriatic and returns along the Italian coast to the Ionian Sea. This (main) current is affected by the currents of the tides, flood and ebb. In winter the flow is stronger along the Croatian coast, and in summer along the Italian coast. The speed of the current is 0.5 to 1 knot, and through channels, straits and so on up to 4 knots.\nWaves are a process of periodic movement of a body of water. They form under the influence of wind, currents, gravity or earthquakes.",
		ref: "III.5.2",
		source: "qa-doc",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "What are flood tide and ebb tide?",
		reworded: true,
		answer:
			"They are periodic, vertical oscillations of the sea level, caused by the gravitational forces of the Sun and the Moon on the Earth. The influence of the Moon is greater than that of the Sun. Flood tide is the rising of the sea level, and ebb tide is the falling. Normally two flood tides and two ebb tides happen in one day. In the Adriatic the oscillations range from about 20 to 30 cm in the south to about 30 to 50 cm in the north.",
		ref: "III.5.3",
		source: "qa-doc",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt:
			"Which weather reports and warnings are there and where do you hear them?",
		reworded: true,
		answer:
			"The coast radio stations Rijeka radio (channels 24, 04, 20 at 05:35, 14:35 and 19:35), Split radio (channels 07, 21, 81, 23 at 05:45, 12:45, 19:45) and Dubrovnik radio (channels 04, 07 at 06:25, 13:20, 21:20) broadcast meteorological and navigational reports and warnings, and this information can also be obtained at the harbour master's offices (lučke kapetanije) at any time.",
		correction:
			"Today the coast stations broadcast the forecast (in UTC): Rijeka radio 05:30, 12:30, 19:30 and 00:30, Split radio 05:45, 12:45, 19:45 and 00:45, Dubrovnik radio 06:20, 13:20, 20:20 and 01:20. Split radio broadcasts on channels 07, 21, 23, 28, 81 and 84.",
		ref: "III.5.4",
		source: "qa-doc",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Which rules are there for avoiding collisions at sea?",
		reworded: true,
		answer:
			"The rules cover overtaking (pretjecanje): every ship that overtakes another ship must keep out of the way of that ship; crossing courses (križanje kurseva): a ship that has another ship coming from its starboard side must give way to that ship; and head-on courses (susret u protukursu): each ship turns to its own starboard (right) side by not less than 10 degrees.",
		correction:
			"Today: there is no prescribed minimum number of degrees. A change of course must be large enough and made in good time, so that the other vessel clearly notices it.",
		ref: "IV.1",
		source: "qa-doc",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Which lights and day shapes do vessels show?",
		reworded: true,
		answer:
			"On a ship: port side (lijevi bok), red, 112.5 degrees; starboard side (desni bok), green, 112.5 degrees; stern (krma), white, 135 degrees. If it is power-driven, at the bow (pramac) a white light, 225 degrees. If it is longer than 50 m, one more white light, 225 degrees, on the after mast, or in general the second white light must be placed abaft and above the forward one, and abaft the sidelights. A sailing vessel shorter than 20 m shows only the sidelights and the sternlight, and one longer than 20 m also, on the mast, a red light and below it a green light, 360 degrees. Day signals: cone, ball and cylinder, black in colour.",
		correction:
			"A sailing vessel of any length has sidelights and a sternlight (under 20 m they may be combined in one lantern at the top of the mast). If wanted, it may carry two all-round lights at the top of the mast, red above and green below, but not together with the combined lantern (COLREG Rule 25).",
		ref: "IV.2",
		source: "qa-doc",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"How do you manoeuvre the boat when under way, berthing, anchoring and mooring?",
		reworded: true,
		answer:
			"Sail so that the wind and waves hit the bow up to 30 degrees to the left or right, and do not let the wind and waves come from the beam. Berth with the bow into the wind, and if that is not possible, turn the boat at anchor and berth stern-first. When anchoring, stop the boat and give the anchor rope 3 times the depth we are anchoring in, taking care not to anchor in places where it is forbidden, above pipelines, cables and so on. The boat should be moored with three lines: a bow line (pramčani konop), a stern line (krmeni konop), and a stern or bow spring (špring, uzda). Before berthing, prepare the fenders and lines and approach slowly, if possible with the bow into the wind or current. The bow line holds the bow to the shore, the stern line holds the stern, and the spring stops the boat from sliding forward or back along the shore. In a stern-to mooring (četverovez) the stern is tied to the shore and the bow is on the anchor or a buoy.",
		correction:
			"For anchoring in fine weather use 3 to 4 times the depth, and when it blows, give more.",
		ref: "IV.3",
		source: "qa-doc",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"How do you work with the search and rescue service (MRCC) in danger and in case of pollution?",
		reworded: true,
		answer:
			"Maritime Rescue and Coordination Centre (MRCC). In the Republic of Croatia the MRCC is located in Rijeka. It is the national centre for coordinating search and rescue at sea, with the following tasks:\n- to coordinate search and rescue operations in the area of responsibility of the search and rescue service of the Republic of Croatia outside the internal sea waters and the territorial sea of the Republic of Croatia\n- to coordinate search and rescue operations directly with the national search and rescue coordination centres of other states\n- to call rescue units of other states for help\n- to allow rescue units of other states to enter the territorial sea and internal sea waters of the Republic of Croatia for rescue purposes, after obtaining approval for such action from the responsible person of the Ministry of the Interior of the Republic of Croatia\n- to approve (on the basis of a request from the national search and rescue coordination centre of another state and after obtaining approval for such action from the responsible person of the Ministry of the Interior of the Republic of Croatia) the departure of rescue units of the search and rescue service of the Republic of Croatia to help the units of another state\n- to report to other ministries and state services and to request the help of rescue units and other services under the competence of those ministries and state services\n- to call for help units in private ownership with whose owners appropriate contracts have been concluded\n- to cooperate with and assist the aeronautical search and rescue coordination centre and other state services\n- to prepare and carry out training and exercises in search and rescue, independently, in cooperation with sub-centres and in cooperation with the national search and rescue coordination centres of other states\n- to run the ship reporting service (Ship Reporting System).\n- to send reports and warnings to ships under way in line with internationally accepted principles and instructions\n- to inform the public about the details of individual operations, unless this duty is taken over by the headquarters of the search and rescue service\n- to give expert help to other services and activities whose work directly affects the level of safety of navigation, provided it does not in any way hinder the other tasks of the national search and rescue coordination centre\n- All participants in navigation should report all dangers and pollution they notice, with the exact position, to the service as soon as possible, by telephone on 195 and on VHF 16, and wait for instructions on how to proceed.",
		correction:
			"You call MRCC Rijeka on 195, as well as 112 and VHF channel 16 (the older number 9155 is no longer valid).",
		ref: "IV.4",
		source: "qa-doc",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Which distress signals (signali pogibelji) do you know?",
		reworded: true,
		answer:
			"The distress signals are: firing a red rocket or parachute rockets, lighting a flare, firing guns at intervals of 1 minute, the signal S.O.S. by sound or light, smoke, fire, waving the arms from a position by the body to the horizontal, continuous sounding or whistling.\nBy radio on VHF 16: MAYDAY is the signal of DISTRESS when human lives are in danger; PAN-PAN (URGENCY) when the safety of a ship and of persons is in danger; SECURITE (SAFETY) when the safety of navigation is in danger.",
		correction:
			"Crossed oars are not on the international list of distress signals (COLREG, Annex IV), so they are left out of the answer.",
		ref: "IV.5",
		source: "qa-doc",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "How do you survive at sea?",
		reworded: true,
		answer:
			"If you fall into the sea without a lifejacket on, and you have one at hand, put it on at once and pull the cord so that it fills with carbon dioxide. Every so often check that there is enough air and, if needed, blow into the opening, as with an air cushion. Look for anything you can float on. Although it seems illogical, if you have a lifejacket, do not take your clothes off. Throw your shoes away at once, because they pull you down.\nBecause below a water temperature of 25 degrees the body cannot keep its body temperature, it is not advisable to move, since in cold water the blood quickly pulls back from the vessel walls and goes to keep the vital organs alive. If a person moves, the blood cools faster. It is good to put a hat on your head, because that keeps body heat in.\nIf the temperature of the sea is zero, statistically speaking there are 90 minutes left until death caused by freezing.",
		ref: "IV.6",
		source: "qa-doc",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Which life-saving appliances must be on a boat?",
		reworded: true,
		answer:
			"Life-saving appliances are lifejackets (an approved-type lifejacket must be fitted with a whistle and a battery torch), lifebuoys, liferafts, boats. All must be of the prescribed and approved type.",
		correction:
			"According to the equipment table, a whistle and a self-igniting light on the lifejacket are mandatory in areas II and I and on boats faster than 20 kn that sail at night.",
		ref: "IV.7",
		source: "qa-doc",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"What are the sources of injuries on a boat and what do you use for first aid?",
		reworded: true,
		answer:
			"In the first aid part of the exam a driving licence is accepted. On a boat there are thermal (engine exhaust manifold, fire), mechanical (falls, knocks against parts of the equipment) and chemical (battery acid, combustion products) sources of injury. For giving first aid a first-aid box or cabinet is used, which must be on the boat.",
		ref: "IV.8",
		source: "qa-doc",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "What is GMDSS and how does it work?",
		reworded: true,
		answer:
			"The basic idea of the Global Maritime Distress and Safety System (GMDSS) is to enable the search and rescue service (Search and Rescue, SAR) to be urgently informed about ships in distress and to alert ships in the immediate vicinity of the ship in distress, so that they can take part in coordinated search and rescue actions. All SAR operations are led by the Maritime Rescue Coordination Centre (MRCC). In the Republic of Croatia the MRCC is located in Rijeka.\nThe system enables the urgent broadcasting of information from the field of maritime safety (Maritime Safety Information, MSI), which covers navigational and meteorological warnings. GMDSS is based on satellite and terrestrial communication links and services.\nIn GMDSS four sea areas are distinguished, marked A1, A2, A3 and A4:\nA1 the area within range of a VHF coast station with which continuous DSC alerting is possible\nA2 the area that excludes area A1 and is within range of an MF coast station with which continuous DSC alerting is possible\nA3 the area that excludes areas A1 and A2 and is within the coverage of the INMARSAT system with which continuous alerting is possible\nA4 the other areas outside areas A1, A2 and A3\nIn all areas the ability of continuous alerting is required. Depending on the area in which it sails, a ship must have the prescribed radio equipment defined by the SOLAS Convention (Chapter IV). The Republic of Croatia belongs to sea area A1.",
		correction:
			"Today: A3 is the area outside A1 and A2 within the coverage of a recognised satellite service that the ship has (Inmarsat roughly from 70° north to 70° south), and A4 is everything outside A1, A2 and A3 (the polar areas above 70° N and S). A ship with a recognised satellite service that covers the polar area (e.g. Iridium) is in A3 there.",
		ref: "D.1",
		source: "qa-doc",
	},
];

export default studyCards;
