import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "mandatory equipment",
		aka: ["required equipment", "boat equipment"],
		definition:
			"The list of equipment a boat must carry. What exactly you need depends on the purpose of the boat and its area of navigation: the further from the coast you sail, the longer the list.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "lifejacket",
		aka: ["life jacket", "life vest"],
		definition:
			"A personal life-saving appliance that keeps you afloat. It must be of an approved type and the right size, and in areas II and I it must have a whistle and a light.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "inflatable lifejacket",
		aka: ["self-inflating lifejacket"],
		definition:
			"A lifejacket that fills with gas (CO2) when you pull the handle; many also fill by themselves in the water. If it loses air, top it up by blowing into the tube.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "lifebuoy",
		aka: ["lifebelt", "life ring"],
		definition:
			"A personal life-saving appliance you throw to a person in the sea. Throw it so that it lands near them, not on them; if it is on a line, hold the free end.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "survival suit",
		aka: ["immersion suit"],
		definition:
			"A personal life-saving appliance that helps you survive in the sea, where the body cools much faster than in air.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "thermal protective aids",
		aka: ["thermal protection", "space blanket"],
		definition:
			"Personal items that protect the body from cooling, for example a thermal foil blanket. You wrap a person with hypothermia in it or in blankets and cover their head.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "whistle",
		aka: ["lifejacket whistle"],
		definition:
			"A small whistle on the lifejacket that draws attention to you. In areas II and I the lifejacket must have a whistle and a light that switches on by itself.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "liferaft",
		aka: ["life raft"],
		definition:
			"A shared life-saving appliance, rigid or inflatable. A boat for personal use needs a liferaft or a tender in areas II and I.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "abandoning the boat",
		aka: ["abandon ship"],
		definition:
			"The last step, only when everything else has been tried; the skipper orders it. Before it, everyone puts on lifejackets, a distress signal is given and you take what floats.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "distress",
		aka: ["danger to life"],
		definition:
			"A situation in which human lives are in serious danger: the boat is sinking, burning or aground, or someone has fallen into the sea. Then you give a distress signal.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "distress signals",
		aka: ["distress signal"],
		definition:
			"Signals that tell others lives are in danger: MAYDAY on channel 16, a red flare, orange smoke, SOS and slowly raising and lowering outstretched arms. Never give them as a joke.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: ["search and rescue", "rescue service"],
		definition:
			"The search and rescue service at sea. In Croatia it is run by MRCC Rijeka, with the harbour master's offices and other rescue units working under it.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "maritime rescue coordination centre"],
		definition:
			"The national centre that runs and coordinates all search and rescue operations at sea. You call it on 195; 112 and VHF channel 16 also work.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["sea rescue number"],
		definition:
			"The telephone number of MRCC Rijeka, the sea rescue centre. Call it when you are in trouble at sea; 112 and VHF channel 16 also work.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["emergency number"],
		definition:
			"The general emergency number. Call it when someone does not respond or is not breathing; at sea, call the MRCC on 195 as well.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "first-aid kit",
		aka: ["first aid box", "first-aid cabinet"],
		definition:
			"A box of first-aid supplies, mandatory from area IIIc onwards; in I and II it is a cabinet. Keep it dry, in a place everyone knows, and check the expiry dates.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "fire extinguisher",
		aka: ["extinguisher"],
		definition:
			"A portable device for putting out a fire; reach for it first. The label says which kinds of fire it is for and until when it is valid; when the date has passed, take it for servicing.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "extinguishing agents",
		aka: ["powder", "foam", "CO2"],
		definition:
			"The approved ones are powder, foam and CO2 (for a small boat powder is usually best); improvised ones are sand and a blanket. Never put out burning fuel or oil with water.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "flooding",
		aka: ["water ingress", "taking on water"],
		definition:
			"Water coming into the boat. Bail it out with the pump or a bucket, close the hole temporarily with a plug, rag or cushion, and check the valves and openings.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "grounding",
		aka: ["running aground"],
		definition:
			"When the boat sits on the bottom. Do not try to go astern at full throttle at once; first find out what the bottom is like, how big the damage is and whether water is coming in.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "maritime accident",
		aka: ["accident at sea"],
		definition:
			"A serious event at sea, for example a fire, explosion, collision or grounding. Report it to the harbour master's office immediately; an extraordinary survey is needed before you sail on.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "maritime incident",
		aka: ["marine incident", "incident at sea"],
		definition:
			"A less serious event at sea, for example a damaged propeller when the boat still reaches port by itself. Report it to the harbour master's office within 12 hours of the event or of learning of it.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "hypothermia",
		aka: ["exposure"],
		definition:
			"A dangerous loss of body heat, especially in the sea: shivering, then confusion and drowsiness. In the water put on a lifejacket at once, keep your clothes on and cover your head.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "resuscitation",
		aka: ["CPR", "cardiopulmonary resuscitation"],
		definition:
			"What you do when a person does not respond and is not breathing normally: call 112, then give 30 chest compressions and 2 rescue breaths, repeated until help arrives. For drowning, start with 5 breaths.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "AED",
		aka: ["defibrillator", "automated external defibrillator"],
		definition:
			"An automated external defibrillator, a device that helps with resuscitation. If one is close by, switch it on and follow its spoken instructions.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "recovery position",
		aka: ["stable side position"],
		definition:
			"The position you roll a person into who does not respond but is breathing normally. Then you watch them all the time; if they stop breathing normally, you start resuscitation.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "heat stroke",
		aka: ["heatstroke", "sunstroke"],
		definition:
			"A dangerous overheating of the body in the heat. Call 112 at once (at sea also 195), move the person into the shade and cool them with wet towels or seawater until help arrives.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "burns",
		aka: ["scalds"],
		definition:
			"An injury from heat, for example from the hot exhaust manifold of the engine. Cool it for a long time with lukewarm to cold water, not ice, and cover it with clean gauze.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["pollution convention"],
		definition:
			"The international convention for the prevention of pollution from ships. The basic rule: oil, fuel and rubbish do not go into the sea.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "waste oil",
		aka: ["used oil"],
		definition:
			"Used oil from the engine, together with the filters. You collect it in a waste-oil container, which a boat with an installed engine must carry, and hand it in ashore.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "sewage",
		aka: ["black water", "toilet waste"],
		definition:
			"Sanitary waste water from the boat, for example from the toilet. It is not discharged into the sea but collected in a tank and emptied at a facility in a port or marina.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "oil spill",
		definition:
			"Oil or fuel leaking into the sea. Stop the source, contain the slick, pick it up with absorbents and tell the harbour master's office at once or call 195.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "blood alcohol",
		aka: ["alcohol limit"],
		definition:
			"The boat skipper, master and crew may have at most 0.5 g/kg of alcohol in the blood (Maritime Code, Art. 134). The skipper can be removed from operating the boat for up to 8 days.",
		lesson: "nezgode-i-nadzor",
	},
];

export default terms;
