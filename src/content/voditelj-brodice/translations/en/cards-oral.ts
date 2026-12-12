import type { IStudyCard } from "@/content/types";

// Page 7 of the Q&A doc: oral questions that candidates reported. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Which lights does a ship carry at night?",
		reworded: true,
		answer:
			"The masthead light (jarbolno svjetlo) is white and shows through 225°, the sternlight (krmeno svjetlo) is white and shows through 135°, and the sidelights (bočna svjetla) show through 112.5° each: green on the starboard side, red on the port side.\nFrom ahead you see the masthead light, red and green. From the starboard side you see the masthead light and green, from the port side the masthead light and red, from astern only the sternlight.\nYou see both sidelights together: the vessel is heading straight for you. You see only the white sternlight: you are looking at her from astern.\nA power-driven boat shorter than 7 m and not faster than 7 knots may carry just an all-round white light (sidelights if she can). A power-driven vessel shorter than 12 m carries sidelights and an all-round white light, one of 12 to 50 m a masthead light, sidelights and a sternlight, and one of 50 m or more two masthead lights (the after one higher).\nA sailing vessel under sail carries sidelights and a sternlight, without a masthead light. Under 20 m she may carry a tricolour lantern at the masthead.\nA yellow light above the sternlight means the vessel is towing something.\nAll-round lights one above the other, from top to bottom: two red, not under command; red-white-red, restricted in her ability to manoeuvre; three red, constrained by her draught; green-white, trawler; red-white, fishing vessel; white-red, pilot vessel. A vessel at anchor shows an all-round white light forward and, from 50 m, another one aft, lower down. A vessel aground shows the anchor lights and two all-round red lights in a vertical line.\nA tug carries two masthead lights in a vertical line (three if the tow is longer than 200 m), sidelights, a sternlight and a yellow light above the sternlight.",
		ref: "Oral 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"How do you avoid a collision at sea, and who has priority: a sailing vessel, a ship or a tug?",
		reworded: true,
		answer:
			"Order of priority: vessel not under command and vessel restricted in her ability to manoeuvre, fishing vessel engaged in fishing, sailing vessel under sail, power-driven vessel. A power-driven vessel gives way to all those above it.\nA tug carries two masthead lights in a vertical line and a yellow light above the sternlight. When she cannot manoeuvre because of the tow, she shows red, white, red (restricted in her ability to manoeuvre), and then fishing vessels, sailing vessels and power-driven vessels give way to her.\nA power-driven vessel gives way to a sailing vessel under sail, except when the sailing vessel is overtaking.\nYou must not hinder a vessel constrained by her draught (three red lights or a cylinder).\nCrossing of two power-driven vessels: the vessel that has the other on her starboard side gives way. Head-on: both turn to starboard. Overtaking: the overtaking vessel gives way.\nTwo sailing vessels: if they have the wind on different sides, the one with the wind on her port side gives way. If they have it on the same side, the windward one gives way.\nA vessel leaving a harbour has priority over one entering. Within 1 NM of the harbour entrance, vessels up to 20 m still give way to larger ones.",
		ref: "Oral 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "How close to the shore may you go?",
		answer:
			"It depends on the length of the vessel: under 15 m no closer than 50 m, from 15 to 30 m no closer than 150 m, 30 m and longer no closer than 300 m.\nPlaning only beyond 300 m. A vessel shorter than 15 m keeps 50 m from the fence of a managed bathing area, and you must not anchor closer than 150 m to a natural bathing area.\nYou may go closer only when entering a harbour, entering an anchorage or berthing, and slowing down. Within 300 m of the shore, 8 knots at most.",
		correction:
			"The rule in force today is NN 52/25: the distance from the shore depends on the length of the vessel, and within 300 m of the shore the limit is 8 knots.",
		ref: "Oral 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"What does an anchor sign mean when the anchor is drawn upside down?",
		answer:
			"On the shore, a white board with a black anchor upside down stands at each end of an underwater installation (a cable or a pipeline). It means: do not anchor.\nOn the chart the same thing is shown by a wavy magenta line (cable) and a dashed magenta line with a caption (pipeline): anchoring and trawling are forbidden above them.\nOther anchor symbols on the chart: a black upright anchor is an anchorage, a crossed-out anchor means anchoring is prohibited, an anchor in a dashed frame is an anchorage for ships carrying dangerous cargo.",
		ref: "Oral 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "What does an orange or yellow buoy in the sea signal?",
		answer:
			"There is a diver below it, towing a yellow or orange buoy of at least 30 cm on the surface (NN 72/21, Art. 51). A recreational diver marks the dive site with an orange or red buoy of at least 30 cm, or with a diver's flag (an orange rectangle with a white diagonal, or flag A; NN 47/99, Art. 4). At night the buoy has a flashing light visible from at least 300 m.\nSlow down and keep at least 50 m from the marker: the diver is somewhere below, not necessarily right under the buoy.",
		ref: "Oral 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"How do you read a lighthouse mark: the colour of the light, the range and the height above the sea?",
		answer:
			"The order of the entry is colour, rhythm, period (s), height (m) and range (M). Colours, with the letters used on Croatian charts: B white, C red, Z green, Ž yellow.\nRhythms: F fixed, Fl (Bl) flash, Oc (Pk) occulting, Iso (Izo) equal light and dark, LFl (DBl) long flash of at least 2 s, Q (K) quick and VQ (VK) very quick flashes.\nExample: B C Bl(4) 10s 21m 15-10M. The light is white and red (in different sectors), flashes in groups of four, the group repeats every 10 s, the light is 21 m above the sea, and the white is seen at 15 miles, the red at 10 miles.\nAnother example: B Izo 4s 12m 6M is a white light with equal light and dark, period 4 s, 12 m above the sea, range 6 miles.\nSail in the white sector. If the light changes colour, change course and return to white. Pot is the obscured sector, in which the light cannot be seen.",
		ref: "Oral 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Which wind blows from which direction on the wind rose?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nA wind is named after the direction it blows from.\nBura (the cold, dry bora) comes from the land, jugo (the sirocco) is warm and humid and comes from the sea, maestral is a summer wind from the sea and a sign of fair weather.\nThe compass rose on the chart is used for course and bearing (azimut): 0° is north, 90° east, 180° south, 270° west, clockwise.",
		ref: "Oral 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Which type of seabed is the best for anchoring, and which anchor do you use?",
		answer:
			"Mud and sand are the best seabed, because the anchor digs in well (sand holds well only in calm weather). Gravel holds less well, good only in calm weather. Rock is the worst: the anchor does not hold or it gets stuck. You see the type of seabed on the chart from the letters M, P, Š, K (mud, sand, gravel, rock).\nA Danforth is a flat anchor with two wide flukes, good in sand and mud. A Hall has movable flukes and goes on bigger ships. A grapnel (mačak) has four flukes and goes on small boats.\nPay out 3 to 4 times the depth in chain or rope in fair weather, more when it blows.",
		ref: "Oral 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "How many ropes must you have on board?",
		answer:
			"In all areas of navigation at least 3 mooring lines (each as long as the boat and not shorter than 5 m) and a tow line 4 times the length of the boat, plus an anchor with an anchor line or chain.\nFor an alongside berth (vez bokom) you use a bow line, a stern line and a spring.",
		correction:
			"Today the rule is a line as long as the boat and not shorter than 5 m.",
		ref: "Oral 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"What is the mandatory equipment on a boat, and what is it good to have besides?",
		answer:
			"Mandatory everywhere: an anchor with an anchor line or chain and a spare line or chain, a bitt at the bow (over 6 m also at the stern), 3 mooring lines as long as the boat and not shorter than 5 m, a tow line of 4 boat lengths, a waterproof torch, 2 boxes of matches or a lighter, a bucket with a bailer, a rubbish container and navigation lights at night. With an inboard engine, a waste oil container and an absorbent, and in IV without an engine, 2 oars. A lifejacket for every person.\nA first-aid kit from IIIc to III. A radar reflector from IIIc onwards if the boat is faster than 20 knots; a slower boat needs it in III, II and I. From IIIb a spare anchor and a sound signalling device. From IIIa emergency steering (a sailing vessel or a boat with one inboard engine). From III a lifebuoy, GNSS, a lit compass, binoculars, up-to-date charts, chart-work instruments, the Sailing Directions for small craft (Peljar za male brodove) and the List of Lights and Fog Signals.\nLiferaft: a pleasure boat in II and I, a commercial boat in III, II and I.\nOnly in II and I: VHF DSC (a boat built before 1 July 2006 may have an ordinary VHF until she gets a new set), a lifejacket with a whistle and a light, 3 parachute flares, 3 hand flares and a smoke signal. Only in I: EPIRB.\nThe table requires a CO detector, with instructions in points 4.1.23 to 4.1.30, for pleasure boats too. Those points are written for commercial boats: a wooden one with accommodation below deck for passengers or crew, one of another material with a petrol engine below deck, and any boat with a galley with gas below deck. The detector goes in sleeping cabins, in a galley with a sink and in an enclosed toilet. A boat with accommodation needs a fire extinguisher of at least 1 kg of powder, 3 kg of CO2 or 1.8 l of foam, and an open boat with an outboard petrol engine of more than 25 kW on the transom and a portable tank in the open needs an extinguisher of at least 2 kg of powder, 5 kg of CO2 or 1.8 l of foam, in all areas. Personal watercraft: a safety wristband, and everyone on it wears a lifejacket and a helmet. Open boats and inflatables faster than 20 knots also need the wristband.\nGood to have on top of the mandatory items (good practice, not a rule): a spare anchor in IV and IIIc as well, 2 oars or an auxiliary engine, a boat hook (čaklja, mezomarinero), a can of spare fuel, enough drinking water, a helmet and a whistle.",
		correction:
			"Today the equipment depends on the area of navigation (NN 13/20 and NN 52/20), not on the length of the boat.",
		ref: "Oral 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Which are the working channels for radiotelephony?",
		answer:
			"The channels are 1 to 28 and 60 to 88, and channel 70 is DSC only.\nChannel 16 (156.8 MHz): distress, safety and calling; coast radio stations listen to it continuously.\nHarbour master's office (lučka kapetanija) 10, marinas 17 (power up to 1 W), port authorities 09, pilots 12.\nYou agree the working channel with a call on 16, and a call on 16 may last one minute at most.",
		ref: "Oral 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you report danger by radio correctly?",
		answer:
			"You send MAYDAY only when people or the vessel are in immediate danger to life, for example when a person falls into the sea and you cannot pull them out at once. Channel 16, power 25 W, the skipper decides.\nIn order: 1. MAYDAY three times. 2. THIS IS and the boat's name three times, then the call sign. 3. MAYDAY and the name and call sign once. 4. Position. 5. Kind of danger. 6. Kind of help you need. 7. Number of people and other important information. 8. OVER.\nYou can also report it by phone: MRCC Rijeka 195 or 112. If you have DSC, first press the red DISTRESS button, then straight away MAYDAY by voice on channel 16.\nYou send MAYDAY RELAY when you notice someone else's distress and the vessel in trouble cannot report it herself. While the operation lasts, the station running it asks for silence with SEELONCE MAYDAY and lifts it with SEELONCE FEENEE.\nExample: MAYDAY, MAYDAY, MAYDAY. THIS IS boat Galeb, Galeb, Galeb, call sign Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, boat Galeb, 9A2817. Position 43 degrees 20 minutes north, 016 degrees 18 minutes east. Fire in the engine compartment, we cannot put it out. We need immediate assistance. There are four people on board. OVER.",
		correction:
			"Person overboard: if you lose sight of them or cannot pull them out, send MAYDAY on channel 16 at once or call 195 (MRCC Rijeka).",
		ref: "Oral 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "How do you work out the course from the chart with set squares?",
		reworded: true,
		answer:
			"The course (kurs) is the angle between north and the bow, the bearing (azimut) is the angle between north and an object. Both are counted from 0° to 360° clockwise.\nCourse from the chart: lay one set square along the course line from the starting point to the destination, slide it with the other without turning it until its edge passes through the centre of the nearest compass rose, then read the angle on the edge of the rose. To avoid being 180° out, imagine the bow at the centre of the rose, pointing where you are heading.\nThe reciprocal course is the course plus or minus 180° (45° gives 225°).",
		ref: "Oral 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "How do you calculate a distance on a nautical chart?",
		reworded: true,
		answer:
			"Put one leg of the dividers on the starting point and the other on the destination. Do not change the spread, and carry the dividers to the latitude scale at the left or right edge of the chart, roughly level with the route. Read the miles and cables.\nNever measure on the longitude scale, because a minute of longitude is shorter than a mile.\n1 NM is 1852 m and equals 1 minute of latitude, and 1 cable is a tenth of a mile. Distance is speed times time, and a knot is one mile an hour.",
		ref: "Oral 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Will you be asked to tie a knot in the exam, and which one?",
		reworded: true,
		answer:
			"The examiners may ask for a knot, so you will probably tie one or two, most often the bowline (pašnjak). The most common are the reef knot (muški uzao), sheet bend (zastavni uzao), clove hitch (vrzni uzao), bowline, figure-of-eight (osmica) and anchor bend (sidreni uzao).\nThe bowline is a firm loop at the end of a rope that does not tighten, used for mooring to a bitt and for rescuing a person.\nYou tie it like this: make a small loop in the standing part, pass the working end up through the loop from below, take it round the standing part from behind and return it down through the same loop, then pull tight. Memory aid: the rabbit comes out of the hole, goes round the tree and goes back into the hole.",
		ref: "Oral 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "What is a bearing?",
		answer:
			"A bearing (azimut) is the angle between the direction of north and the direction to an object, for example a lighthouse. It is counted from 0° to 360° clockwise.\nThe course is the angle between north and the bow of the boat.",
		ref: "Oral 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "How do you determine a bearing?",
		reworded: true,
		answer:
			"A bearing is the angle from north to the object. On the chart you read it the same way as a course: carry the line with the two set squares to the centre of the nearest compass rose and read the angle on the edge of the rose.\nCorrect a compass bearing for deviation (devijacija) and variation (varijacija) first, and only then plot it, as a line from the object. Two simultaneous bearings on two objects give the position where the lines cross, and it is best when the lines cross close to a right angle.\nAnother method is the angle on the bow: you take the object at 45° from the bow, and again when it is abeam (90°). The distance run between the two readings equals the distance from the object when it is abeam.",
		ref: "Oral 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Water is coming into the boat and there is a storm outside. What do you do?",
		answer:
			"Everyone puts on a lifejacket at once. Bail the water out with a pump or a bucket and close the hole (a plug, a rag, a cushion), and check the open valves.\nOn VHF channel 16 send MAYDAY with the position, the danger, the help you need and the number of people. If you have DSC, press DISTRESS. You can also call MRCC Rijeka 195 or 112.\nIf you cannot save the boat, move her out of the fairway and run her aground on suitable bottom. The skipper orders the abandoning, and you take everything that floats.",
		ref: "Oral 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt: "The situation: the engine breaks down and stops. What do you do?",
		answer:
			"First make sure the wind or current does not carry you onto the shore or a rock, and if it is shallow enough, anchor. Then look for the fault calmly: check in turn the fuel, the fuel supply, the oil, the cooling, the battery and whether the propeller is free.\nIf you cannot start the engine and there is no immediate danger to people, send PAN PAN on channel 16: position, the fault and the help you ask for (for example a tow), the number of people.\nIf it is too deep for the anchor and the waves are carrying you, a sea anchor (zavlačno sidro) keeps the bow to the waves and slows the drift.",
		ref: "Oral 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Read out the name of an island, but with the international spelling alphabet",
		answer:
			"You spell with the international table: A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nThe island of Vis: Victor, India, Sierra.\nČ, Ć, Đ, Š and Ž are not in the table: spell the base letter and, if needed, say it has a diacritic.",
		ref: "Oral 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt:
			"What do you do with waste oil from the engine? Where do you leave it?",
		answer:
			"Waste oil and filters go into the waste oil container on the boat, and you hand them over ashore. The waste oil container is mandatory with an inboard engine.\nDo not pump oily bilge water into the sea: soak up the oil and hand it over in the harbour.\nIf oil leaks into the sea: stop the source, contain the slick, collect it with absorbents and report it at once to the harbour master's office (lučka kapetanija) or on 195.",
		ref: "Oral 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "What is the refuelling procedure?",
		answer:
			"1. Come alongside and moor the boat firmly. 2. Stop the engine and everything that can spark. 3. Put the passengers ashore, only the crew stays on the boat. 4. Forbid smoking and open flames. 5. Have the fire extinguisher ready. 6. Close the openings on the deck. 7. Discharge static electricity. 8. Refuel, with the skipper at the filling point the whole time. 9. After refuelling, ventilate the engine compartment and the tank space. 10. Only then start the engine and board the passengers.\nNever wash spilt fuel away with water: wipe it up with a dry cloth or an absorbent.",
		ref: "Oral 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "What is there at the helm of a boat?",
		answer:
			"Around the helm: the steering wheel, the gear lever (in neutral before starting), the kill cord (emergency stop device) on an outboard engine, the engine instruments and the VHF set within easy reach of the helm position.\nInstruments: an oil pressure gauge, a temperature gauge, a rev counter, a voltmeter, an ammeter and a fuel gauge. Normal is about 3 bar of oil pressure and 60 to 80 °C, depending on the engine.\nFrom area IIIa a sailing vessel or a boat with one inboard engine must also have an emergency steering device.\nAlso a magnetic compass with a non-magnetic bowl, gimbals, a lubber line and lighting. Keep mobile phones and iron away from the compass.",
		ref: "Oral 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
