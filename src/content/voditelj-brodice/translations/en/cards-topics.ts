import type { IStudyCard } from "@/content/types";

// Page 6 of the owner's Q&A doc: the list of exam topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt:
			"What are categories A and B and what are you allowed to do with them?",
		reworded: true,
		answer:
			"Category A (from age 15): a boat (brodica) for personal use up to 7 m long with an engine up to 15 kW, in areas of navigation (područja plovidbe) IIIa, IIIb, IIIc and IV, so at most 6 NM from the shore.\nCategory B (from age 16): areas III and IV, so up to 12 NM from the shore, and a yacht (jahta) up to 18 m for personal use or chartered without crew. B covers everything A allows.\nYou may only run a boat with an engine over 15 kW from age 18.",
		ref: "Topic 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt:
			"What are the navigation limits and how far from the shore is each?",
		reworded: true,
		answer:
			"I: all seas. II: up to 20 NM from the nearest shore. III: up to 12 NM. IIIa: up to 6 NM. IIIb: up to 3 NM. IIIc: up to 1 NM. IV: harbours, bays, river mouths and rivers as far as they are navigable from the sea.\nDistance is measured from the nearest shore of the mainland or an island. 1 NM is 1852 m.",
		correction:
			"The rule today: the areas are divided by distance from the shore (NN 13/20, Art. 37).",
		ref: "Topic 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Which knots must you know (bowline (pašnjak), reef knot (muški), sheet bend (zastavni), figure-of-eight (osmica), clove hitch (vrzni)) and what are they for?",
		reworded: true,
		answer:
			"Bowline: a fixed loop at the end of a rope that does not tighten, for making fast to a bollard and for rescuing a person.\nReef knot: joins two ropes of the same thickness.\nSheet bend: joins two ropes of different thickness.\nFigure-of-eight: a stopper at the end so the rope does not slip through a block or a hole.\nClove hitch: a quick hitch to a post, rail or bollard, and for hanging fenders. For a longer mooring, secure it with an extra half hitch.\nIn the exam you will most often be asked to tie the bowline.",
		ref: "Topic 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"What must you know about chart work: position, course (kurs), bearing (azimut), distance and symbols?",
		reworded: true,
		answer:
			"Position: latitude first (N), then longitude (E), for example 43° 25.6' N, 16° 38.7' E. Two methods: 1. Two simultaneous bearings on two objects; the position is where the lines cross. 2. Bow angle: you measure the object at 45° from the bow, then again when it is exactly abeam (90°). The distance run between those two measurements (distance = speed x time) equals the distance from the object when it is abeam. With radar, a bearing and a distance to one object give the position.\nCourse is the angle between north and the bow, bearing is the angle between north and the object. Both are counted from 0° to 360° clockwise.\nCourse from the chart: lay one set square on the course line from the departure point to the arrival point, slide the other along it without turning until its edge passes through the centre of the nearest compass rose, then read the angle at the edge of the rose. To avoid being 180° out, imagine the bow at the centre of the rose, pointing where you are going.\nThe reciprocal course is the course plus or minus 180° (45° gives 225°).\nPut one leg of the dividers on the departure point and the other on the arrival point. Do not change the spread, and move the dividers to the latitude scale at the left or right edge of the chart, at about the height of the route. Read off the miles and cables.\nNever measure on the longitude scale, because a minute of longitude is shorter than a mile.\n1 NM is 1852 m and equals 1 minute of latitude, and 1 cable is a tenth of a mile. Distance is speed times time, and a knot is one mile an hour.\nLighthouse: the entry gives colour, rhythm, period, height and range, for example B C Bl(4) 10s 21m 15-10M. You navigate in the white sector.\nSymbols: a wavy purple-red (magenta) line is a cable, a dashed magenta line with a label (e.g. Oil, Gas) is a pipeline (anchoring is forbidden above them). A black upright anchor is an anchorage, a crossed-out anchor means no anchoring, and an anchor and a flame in a dashed magenta frame is an anchorage for ships with dangerous cargo. The seabed is marked with the letters M (mud), P (sand), Š (gravel), K (stones), Šk (shells), Hr (rock).\nA light sector in which the light cannot be seen is marked Pot (obscured), and red sectors cover shoals and rocks.\nA marina is a sailing boat in a circle, and a pilot station is a circle with a vertical line. Charts also have symbols for the harbour master's office (lučka kapetanija), the customs house, a fuel pump and a mooring buoy.",
		ref: "Topic 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Which electronic devices (GPS, radar) do you use and what are they for?",
		reworded: true,
		answer:
			"Radar measures the bearing (azimut) and distance of an object and works in fog and in the dark.\nThe echo sounder works on the echo of an ultrasonic pulse that bounces off the bottom.\nThe log measures speed through the water, and GPS speed over the ground.\nGPS (GNSS) gives the position directly, but you must be able to work out a dead-reckoning position (zbrojena pozicija) when GPS fails: course, speed and time since the last reliable fix.\nElectronic charts (ENC) are updated just like paper ones.",
		ref: "Topic 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"What must you know about the IALA A system: lateral marks (lateralne oznake) and cardinal marks (kardinalne oznake), isolated danger (usamljena opasnost), safe water (sigurne vode) and special marks (posebne oznake)?",
		reworded: true,
		answer:
			"IALA Region A (Adriatic): red is to port, green to starboard, as seen from seaward heading for the harbour.\nLateral: port is red, cylinder, red light. Starboard is green, cone point up, green light.\nCardinal: black and yellow with two black cones. N points up, S points down, E base to base, W point to point. You pass on the side named by the mark. The light is white and quick flashing, and the number of flashes follows the clock: E 3, S 6 and a long flash, W 9, N continuous.\nIsolated danger: black and red, two black spheres, white light Fl(2).\nSafe water: red and white vertical stripes, red sphere.\nSpecial marks: yellow, yellow X, yellow light.\nNew danger: blue and yellow stripes, yellow cross.",
		ref: "Topic 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"How do you recognise a boat (brodica) by its lights (svjetla): is it underway (u plovidbi) and how do you see it?",
		reworded: true,
		answer:
			"Read the lights in this order: 1. Is the vessel moving? At anchor it has only a white all-round light (kružno svjetlo), two from 50 m. 2. How you see it: which lights and from which direction. 3. What kind of vessel it is.\nThe masthead light (jarbolno svjetlo) is white and shows 225°, the sternlight (krmeno svjetlo) is white and shows 135°, and the sidelights (bočna svjetla) show 112.5° each: green on the starboard side, red on the port side.\nFrom ahead you see the masthead light, red and green. From the starboard side, masthead and green; from the port side, masthead and red; from astern only the sternlight.\nYou see both sidelights together: the vessel is heading straight for you. You see only a white sternlight: you are looking at it from behind.\nA power-driven boat shorter than 7 m and not faster than 7 knots may show only a white all-round light (sidelights if it can). A power-driven vessel shorter than 12 m shows sidelights and a white all-round light, 12 to 50 m masthead light, sidelights and sternlight, and from 50 m up two masthead lights (the rear one higher).\nA sailing vessel under sail shows sidelights and a sternlight, no masthead light. Under 20 m it may use a tricolour lantern (trobojna svjetiljka) at the masthead. It may also add a red over green all-round light at the masthead, but not together with the tricolour.\nA yellow light above the sternlight means the vessel is towing something.\nAll-round lights one above the other, from top to bottom: two red, not under command (nesposoban za manevar); red-white-red, restricted in ability to manoeuvre (ograničen manevriranjem); three red, constrained by draught (ograničen gazom); green-white, trawler (koćar); red-white, fishing vessel (ribar); white-red, pilot vessel (peljarski brod). A vessel at anchor has a white all-round light forward, and from 50 m another one aft, lower. A vessel aground (nasukano) shows the anchor lights and two red all-round lights in a vertical line.\nA tug shows two masthead lights in a vertical line (three if the tow is longer than 200 m), sidelights, sternlight and a yellow light above the sternlight.",
		ref: "Topic 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"What do day shapes (dnevne oznake), balls (kugle) and cones (stošci) mean?",
		reworded: true,
		answer:
			"All day shapes are black.\nBalls count the trouble: one ball is an anchor, two balls in a vertical line mean not under command, three balls mean aground.\nBall, diamond shape (two cones base to base), ball: restricted in ability to manoeuvre. Cylinder: constrained by draught.\nTwo cones point to point: fishing. Cone point down: sailing vessel under power.\nA diamond shape (two cones base to base) on the tug and on the tow: tow longer than 200 m. Three balls (at the top of the mast and two at the sides): the vessel is clearing mines. A pilot vessel flies flag H (white and red) by day, under the Croatian pilotage ordinance, not under COLREG.",
		ref: "Topic 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Which sound signals do you give and which apply in restricted visibility (smanjena vidljivost)?",
		reworded: true,
		answer:
			"A short blast (kratki signal) lasts about 1 s, a prolonged blast (dugi signal) 4 to 6 s.\nWhen vessels are in sight of each other: 1 short means I am altering my course to starboard, 2 short to port, 3 short I am operating astern propulsion, 5 or more short I do not understand your intention, take care. One prolonged blast announces that you are coming round a bend or a headland.\nRestricted visibility, signal repeated at intervals of no more than 2 minutes: power-driven vessel underway, 1 prolonged; power-driven vessel stopped, 2 prolonged; sailing vessel, fishing vessel, tug, vessel not under command or restricted in ability to manoeuvre or constrained by draught: 1 prolonged and 2 short.\nA vessel at anchor rings the bell for about 5 s at least once a minute. A vessel aground gives 3 strokes of the bell, the ringing and 3 strokes again. A vessel shorter than 12 m does not have to give these signals, but must give some other effective sound signal, at intervals of no more than 2 minutes.\nOvertaking in a narrow channel: 2 prolonged and 1 short mean I want to pass you on your starboard side, 2 prolonged and 2 short on your port side. Agreement is prolonged, short, prolonged, short. Without agreement you do not overtake.\nA pilot vessel may give 4 short blasts in addition to its own signal.",
		ref: "Topic 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Who gives way to whom when vessels meet head-on (susret u protukursu), cross (križanje kurseva) or overtake (pretjecanje)?",
		reworded: true,
		answer:
			"Head-on: both power-driven vessels turn to starboard.\nCrossing courses of two power-driven vessels: the vessel that has the other on its starboard side gives way (plovilo koje se uklanja). It turns to starboard and passes astern of the other. The stand-on vessel (plovilo koje zadržava kurs i brzinu) keeps its course and speed.\nOvertaking: you are overtaking when you approach from more than 22.5° abaft the beam, and then you always give way. You may pass on either side, but do not cross in front of its bow.\nA vessel leaving a harbour has priority over one entering. Within 1 NM of a harbour entrance, however, vessels up to 20 m give way to larger ones.\nOrder of priority: not under command and restricted in ability to manoeuvre, fishing vessel, sailing vessel under sail, power-driven vessel. A power-driven vessel gives way to all those above it.\nSailing vessels: if they have the wind on different sides, the one with the wind from the port side gives way. If on the same side, the one to windward gives way.\nIf the give-way vessel does not give way, the stand-on vessel gives five short blasts. If that does not help either, it may manoeuvre by itself, and when the other vessel alone cannot avoid a collision, it must. It then does not turn to port towards a vessel on its port side.",
		correction:
			"The size of a vessel alone does not give priority: the order in the answer applies, and in a narrow channel you do not hinder a large ship that can only navigate in the channel.",
		ref: "Topic 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt:
			"How do you call for help, the SAR (traganje i spašavanje) services?",
		answer:
			"Visual: red parachute rocket or hand flare, orange smoke, a fire on the boat giving off thick smoke, slowly raising and lowering outstretched arms, SOS by light or sound, continuous sounding of a horn, gun shots every minute.\nRadio: MAYDAY three times on channel 16, and with a DSC set press DISTRESS first.\nPhone: MRCC Rijeka 195, also 112 and VHF channel 16.\nMRCC Rijeka runs search and rescue at sea. The sub-centres are the harbour master's offices (lučke kapetanije) in Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče and Dubrovnik. Report a danger or pollution with the exact position and wait for instructions.",
		ref: "Topic 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "What life-saving equipment do you have on the boat?",
		reworded: true,
		answer:
			"Personal equipment: lifejacket, lifebuoy, survival suit, thermal protective aid. Collective: rescue boat and liferaft.\nThe lifejacket must be of an approved type and the right size, one for each person on board. In areas II and I it also has a whistle and a light, and the same applies to a boat faster than 20 knots sailing at night.\nA lifebuoy is required from area III onwards.",
		ref: "Topic 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"What do you do in a fire (požar), flooding (prodor vode), grounding (nasukavanje) and person overboard (čovjek u moru, MOB)?",
		reworded: true,
		answer:
			"Fire: put it out at once with a portable extinguisher, stop the engine and shut off the fuel and gas, turn the boat so that the wind carries flames and smoke away from people, aim the jet at the base of the flames. Never put out burning fuel or electrical equipment with water. If you fail: lifejackets, distress signal, abandon ship on the skipper's order.\nFlooding: bail with a pump or bucket and plug the hole (bung, rag, cushion). If you cannot save the boat, move it out of the fairway and run it aground on suitable bottom, looking after people first.\nGrounding: do not immediately go full throttle astern. First check the bottom, the damage and whether water is coming in.\nPerson overboard (MOB): helm at once to the side the person fell, and call the others, throw a lifebuoy, one person keeps pointing at where the person in the water is, mark the position, reduce speed and come back in a circle. Approach slowly with the bow into the wind and waves, and put the engine in neutral (ler) or switch it off before pulling the person out. If you lose sight of the person, MAYDAY on channel 16 or 195.",
		correction:
			"Person overboard: if you lose sight of the person or cannot get them out, call MAYDAY on channel 16 at once or phone 195 (MRCC Rijeka).",
		ref: "Topic 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"What must you know about winds and weather phenomena: cyclone, anticyclone, cumulonimbus, bura (bora), jugo (sirocco), tramontana (north wind)?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nA wind is named by the direction it blows from.\nBura (NE): cold and dry, blows from the land suddenly and in gusts (refule), can reach hurricane force and is the most dangerous wind on the Adriatic. It is announced by a white cap of cloud over the coastal mountains, dry, clear air and rising pressure. During bura the sea level is lower (ebb). As soon as you see the signs, go to the nearest shelter at once.\nJugo (SE): warm and humid, blows from the sea steadily, builds up gradually and raises big long waves, with cloud and rain. It is announced by falling pressure, haze in the south-east and more and more cloud. During jugo the sea level is higher (flood tide).\nMaestral (NW, a summer sea breeze): a pleasant summer wind, starts before noon, is strongest in the early afternoon and weakens towards sunset. A regular maestral means stable fine weather. At night it is replaced by a weak burin (night wind from the land).\nNevera is a short, strong summer storm from the west with thunder. It is brought by a cumulonimbus. As soon as you see tall dark clouds in the west, head for the nearest harbour or cove. Lebić (SW) makes harbours open to the south-west restless.\nAn anticyclone is high pressure and fine weather. A cyclone is low pressure and bad weather, and the wind circles anticlockwise. A sudden fall in pressure means a storm.\nFog is when visibility is under 1 km, mist 1 to 10 km.\nTides come from the pull of the Moon and the Sun, and on the Adriatic the difference is up to about 1 m.\nForecast: DHMZ (the Croatian Meteorological and Hydrological Service) and PMC Split (the marine meteorological centre). Before you set out ask the harbour master's office or meteo.hr, and at sea listen to Rijeka Radio, Split Radio and Dubrovnik Radio on VHF. A recorded report for the central Adriatic is also repeated continuously on channel 67 (older handbooks say about every ten minutes).",
		ref: "Topic 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt:
			"What do the harbour provisions say and what is the legal regime (pravni režim)?",
		reworded: true,
		answer:
			"Order in a harbour is enforced by the body that manages it (port authority, concessionaire), and supervision is by the harbour master's office (lučka kapetanija).\nIn a harbour it is forbidden to bathe, swim and dive (no exception, the same on harbour approaches and in navigable channels), to weld and light fires, to tie up to navigation safety aids and devices not meant for mooring, and to keep the propeller running except for a necessary manoeuvre (NN 72/21, Art. 45 and 49).\nYou may only plane further than 300 m from the shore (NN 52/25, Art. 50).\nGood practice: refuel only after the passengers have disembarked, and board them after the fuel is loaded.\nVessels up to 20 m give way to larger ones in a harbour and within 1 NM of the harbour entrance.\nWithin 300 m of the shore and in narrow channels, 8 knots at most (NN 52/25).\nThe legal regime (picture) is most likely the sea areas from the Maritime Code (Pomorski zakonik). They are not in the official exam programme for B, but they are good to know:\nInternal waters are harbours, bays and the sea between the low-water line and the straight baseline. The territorial sea is a belt 12 NM wide from the baseline. Croatia has sovereignty in both.\nA foreign vessel may pass through the territorial sea in innocent passage, by the shortest usual route, without stopping or delay. It may stop and anchor only for regular navigation, force majeure, distress at sea or to help others.\nThe economic zone is the sea from the outer limit of the territorial sea towards the open sea, and the continental shelf is the seabed and subsoil beyond the territorial sea. In them Croatia has sovereign rights and jurisdiction.",
		ref: "Topic 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Which rules apply when sailing near the shore, swimmers, divers and jet skis (skuteri)?",
		reworded: true,
		answer:
			"Minimum distance from the shore: a vessel shorter than 15 m 50 m, from 15 to 30 m 150 m, 30 m and longer 300 m. You may come closer only when entering a harbour, entering an anchorage or berthing, and then you must slow down enough to be able to turn or stop quickly.\nPlaning only further than 300 m from the shore. Within 300 m of the shore 8 knots at most.\nSwimmers and bathing areas: swimmers stay inside the fence of the bathing area, and at a natural bathing area at most 100 m from the shore. Do not anchor closer than 150 m to the shore of a natural bathing area, and keep a vessel shorter than 15 m 50 m from the fence of a designated bathing area. In harbours, on harbour approaches and in navigable channels bathing, swimming and diving are forbidden (NN 72/21, Art. 49).\nA diver on the surface tows a yellow or orange buoy of at least 30 cm (NN 72/21, Art. 51). A dive site is marked with a buoy of orange or red colour, at least 30 cm, or a diver's flag (orange with a white diagonal, or flag A; NN 47/99, Art. 4). Slow down and keep at least 50 m from the marker, because the diver is somewhere below.\nA jet ski is only allowed in area IIIc, and everyone on it wears a lifejacket and a helmet, with a safety wrist cord.",
		correction:
			"The rule today is NN 52/25: the distance from the shore depends on the length of the vessel.",
		ref: "Topic 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"What must you know about the national flag, entry of the vessel in the register, registration, surveys (pregledi), markings and name, and equipment?",
		reworded: true,
		answer:
			"Registration is compulsory for a boat longer than 2.5 m or with an engine over 5 kW. The harbour master's office (kapetanija) issues the boat registration certificate (upisni list), and it and the skipper's certificate must always be on the boat.\nMarking: ST 123456 for a personal boat, 123456 ST for a commercial one, RH 123456 ST for a public one. An engine over 15 kW needs a compulsory insurance policy.\nSurveys: initial (osnovni) before registration, regular (redovni) (commercial and public boats every 2 years, and on dry land every 4 years; personal boats longer than 7 m or over 15 kW every 5 years, if they have at least one of these: a toilet, an enclosed galley with a built-in gas appliance, a design for staying several days at sea, an engine installed below deck or a built-in petrol tank), extraordinary (izvanredni) after an accident, a major repair or a modification, when a boat changes from personal to commercial use, when the area of navigation changes, when there is justified doubt about seaworthiness, and when a regular survey is postponed. Boats older than 20 years go for the regular survey on dry land.\nEquipment depends on the purpose and the area of navigation: an anchor with rope or chain, 3 mooring lines as long as the boat and not less than 5 m, a towing rope 4 times the length of the boat, a waterproof torch, a lifejacket for each person.\nFlag: a Croatian boat flies the flag of the Republic of Croatia on the stern flagstaff (a sailing boat on the gaff or level with the top of the gaff). You must fly it by day, from sunrise to sunset: in harbour and at anchor, in internal waters and the territorial sea, and when you make contact with other vessels. The Maritime Code penalises a skipper who does not fly it.\nA foreign boat in our waters flies the flag of its own state and the Croatian one, except in innocent passage. The custom is: its own at the stern, the Croatian one forward at a raised place.\nSignal flags: a rigid flag A (at least 1 m) on a vessel engaged in diving operations, H on a pilot vessel. A boat is dressed with the flags of the signal code for festive occasions.",
		correction:
			"The rule today: the initial survey is only done before entry in the register, and a change from personal to commercial use or of the area of navigation calls for an extraordinary survey (NN 13/20, Annex 12, points 4.1 and 4.3).",
		ref: "Topic 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"What must you know about boat types, stability, draught (gaz), manoeuvring and anchoring (sidrenje)?",
		reworded: true,
		answer:
			"Types: the pasara has a transom at the stern, the gajeta is broad with a pointed bow and stern, the guc is a narrower gajeta, the leut has a prominent beak at the bow, the batana has a flat bottom and a flat stern.\nDimensions are length, breadth, height and draught. A stable boat is one that rights itself. Keep the cargo low, evenly spread and secured.\nManoeuvring: a right-handed propeller going astern pulls the stern to port, so it is easier to berth with the port side. Going astern the rudder hardly works. Approach slowly, bow into the wind or current, and for a side-to berth use the bow line, the stern line and a spring (špring).\nAnchoring: chain or rope 3 to 4 times the depth in fine weather, more when it blows or you stay overnight. The best bottom is mud and sand.\nAnchor mass by the Ordinance, main and auxiliary: 5 m 7 and 4 kg, 6 m 8 and 4 kg, 7 m 9 and 4 kg, 8 m 10 and 5 kg, 10 m 13 and 6 kg. A traditional anchor must be 25% heavier.\nBad weather: lifejackets for everyone, secure the cargo, close the openings, reduce speed. Take the waves at an angle on the bow, never at right angles, and avoid waves on the beam. At the first signs of bura go to shelter at once.",
		correction:
			"Anchor mass does not follow a rule of 1 kg per metre of boat: by the table in the Ordinance (NN 13/20) a 7 m boat needs a main anchor of 9 kg.",
		ref: "Topic 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"What must you know about engines, the boat's installations and batteries (akumulatori)?",
		reworded: true,
		answer:
			"Engines: inboard or outboard, petrol (Otto) or diesel, two-stroke or four-stroke.\nA battery gives direct current. A cell has 2 V, six cells give 12 V. A series connection adds the voltage, a parallel one the capacity. The electrolyte stands about 1 cm above the plates and you top it up with distilled water. Charging produces explosive gas, so ventilate and keep sparks away. Besides lead-acid batteries there are steel ones and dry sealed and gel batteries.\nOnboard installations are all pipe and electrical lines: electrical lines, fuel supply, oil lines, engine cooling water, drinking and sanitary water, and the pipes of the waste tanks and the bilge. The floor in the engine space should be non-slip plate, and you wipe up any oil or fuel stain at once.\nProtecting the sea: oil, fuel and rubbish do not go into the sea (MARPOL). A container for waste oil is compulsory, and waste water goes into a tank and is emptied in harbour.",
		correction:
			"For boats the rule is: the Ordinance (NN 13/20) forbids discharging oil, sanitary waste water and rubbish at any distance. MARPOL allows only comminuted food waste at 12 NM or further.",
		ref: "Topic 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"How do you work with a VHF set and DSC: identification, transmitting power, channels 16 and 70?",
		reworded: true,
		answer:
			"A station has a transceiver, a handset, an antenna and a power supply (direct current). Power is 25 W at most, and the set must be able to switch to 1 W. Handhelds have 1 to 5 W.\nThe band is 156 to 174 MHz, channels 1 to 28 and 60 to 88. Channel 16 is for distress, safety and calling, and channel 70 is for DSC only, not for speech. Croatia is GMDSS area A1: the range of a VHF coast station (obalna postaja) with which continuous DSC alerting is possible. A DSC call carries a nine-digit MMSI, the first three digits are the country (238 for Croatia). A boat's call sign (pozivni znak) is 9A and four digits, for example 9A2817.\nA call on 16 lasts one minute at most, then you move to a working channel. Listen for the harbour master's office on 10, marinas on 17, port authorities on 09, pilots on 12.\nSimplex: sending and receiving on the same frequency, one speaks and then the other, and you hand over with OVER (prijem). Ship to ship is always simplex. Duplex: two frequencies, you talk as on a telephone, for contact with a coast station (for example channel 23 Split Radio).\nWhich call: MAYDAY when people or the vessel are in immediate danger to life. PAN PAN when the problem is serious but there is no immediate danger to life (engine failure, injury). SECURITE when you warn of a danger to navigation. MAYDAY RELAY when you report someone else's distress and the vessel in distress cannot report itself. A routine call for everything else.\nSpell letters with the international table (Alfa, Bravo, Charlie...).",
		ref: "Topic 21",
		source: "qa-doc-question",
	},
];

export default studyCards;
