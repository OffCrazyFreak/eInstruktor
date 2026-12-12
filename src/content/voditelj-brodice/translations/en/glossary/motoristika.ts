import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "inboard engine",
		definition:
			"An engine placed inside the hull of the boat, as opposed to an outboard engine, which hangs on the stern.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "outboard engine",
		definition:
			"An engine that hangs on the stern of the boat, outside the hull. Small ones are started by pulling a rope or with an electric starter.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "petrol engine",
		aka: ["Otto engine"],
		definition:
			"An engine that ignites a mixture of air and fuel with a spark from the spark plug near top dead centre. A carburettor or fuel injection prepares the mixture.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "diesel engine",
		aka: ["diesel"],
		definition:
			"An engine in which the piston compresses clean air and the injected fuel ignites by itself. It has no spark plug and no carburettor.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "four-stroke engine",
		definition:
			"An engine that completes its cycle in four strokes: intake, compression, expansion and exhaust. The crankshaft turns twice in the process, and the engine has valves.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "two-stroke engine",
		definition:
			"An engine that does everything in two strokes, that is, in one turn. It has ports in the cylinder instead of valves, and a petrol one is lubricated by a mixture of oil and fuel.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "stroke",
		definition:
			"One step in the cycle of an engine. A four-stroke engine has intake, compression, expansion and exhaust, while a two-stroke engine does it all in two strokes.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "expansion",
		aka: ["power stroke"],
		definition:
			"The third stroke of a four-stroke engine: the mixture burns and the gases push the piston down. Only this stroke produces power.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "intake",
		definition:
			"The first stroke of a four-stroke engine: the piston moves down, the intake valve is open and the mixture enters, or only air in a diesel.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "compression",
		definition:
			"The second stroke of a four-stroke engine: both valves are closed and the piston moves up and compresses the mixture, or only air in a diesel.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "exhaust",
		definition:
			"The fourth stroke of a four-stroke engine: the exhaust valve opens and the piston moves up and pushes the gases out.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "self-ignition",
		aka: ["compression ignition"],
		definition:
			"How a diesel ignites: the injected fuel catches fire by itself in air that compression has heated strongly, to about 700 °C. That is why a diesel needs no spark plug.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "spark plug",
		definition:
			"The part of a petrol engine that ignites the mixture with a spark near top dead centre. A diesel has none. If the engine will not start, check that it is not oiled up.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "carburettor",
		definition:
			"The part of a petrol engine that mixes air and fuel into a mixture. A diesel engine does not have one.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "injector nozzle",
		aka: ["injector"],
		definition:
			"The part of a diesel through which the pump injects fuel into the cylinder as a fine mist. A diesel has no spark plug: the fuel ignites by itself in the hot air.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "crankcase",
		definition:
			"The space at the bottom of a four-stroke engine where the oil sits, and the oil pump pushes it through channels. You check the oil level with the dipstick.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "dipstick",
		definition:
			"The rod you use to check the oil level in the crankcase of a four-stroke engine. Check the oil level before starting.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "lubrication",
		definition:
			"Oil reduces friction between moving parts and carries away some heat. A two-stroke petrol engine is lubricated by a mixture, a four-stroke by oil from the crankcase.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "fuel and oil mixture",
		aka: ["premix"],
		definition:
			"Fuel mixed with the oil that lubricates a two-stroke petrol engine. The ratio depends on the engine.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "cooling",
		definition:
			"Carrying heat away from the engine in one of three ways: with air, directly with seawater, or with fresh water through a heat exchanger. Without cooling the engine overheats.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "air cooling",
		definition:
			"Cooling in which a fan and fins on the engine carry the heat away. Check that the fan is free.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "direct water cooling",
		definition:
			"Seawater passes through the engine and flows out. It is cheaper and more common than indirect cooling, but the engine is not protected from salt.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "indirect water cooling",
		definition:
			"Fresh water circulates through the engine and is cooled in a heat exchanger by seawater. The engine is protected from salt.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "seawater intake",
		definition:
			"The opening in the hull through which seawater enters for cooling. If a bag or algae block it, the temperature rises and the check jet disappears.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "seawater valve",
		definition:
			"The valve on the hull through which seawater enters for cooling. Open it before starting, and after stopping it is advisable to close it.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "impeller",
		definition:
			"The rubber wheel of the cooling-water pump. When it wears out, the temperature rises and the check jet disappears, so stop the engine and check the intake and the impeller.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "heat exchanger",
		aka: ["radiator"],
		definition:
			"The part of indirect cooling in which seawater cools the fresh water that circulates through the engine.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "check jet",
		aka: ["tell-tale"],
		definition:
			"The jet of water at the side of an outboard that shows the pump is moving water through the engine. If there is none, reduce speed and check the intake. Watch the temperature too: an engine can overheat even with a jet.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "pressure gauge",
		aka: ["oil pressure gauge"],
		definition:
			"The instrument that shows the oil pressure in the engine. If the oil pressure suddenly drops, stop the engine at once.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "thermometer",
		aka: ["temperature gauge"],
		definition:
			"An instrument that measures temperature. On an engine it shows the temperature of the coolant (and the oil), in meteorology the air temperature in °C.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "rev counter",
		aka: ["tachometer"],
		definition:
			"The instrument on the panel that shows the engine revolutions per minute. Until the engine has warmed up, do not run it at high revs.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "fuel gauge",
		definition:
			"The instrument that shows how much fuel is in the tank. Set out with enough fuel and a reserve.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "voltmeter",
		definition:
			"The instrument that shows the battery and charging voltage. A battery with six cells gives 12 V.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "ammeter",
		definition:
			"The instrument that shows the charging or consumption current of the battery.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "neutral",
		aka: ["neutral gear"],
		definition:
			"The neutral position of the gear lever, in which the engine does not drive the propeller. You start the engine in neutral and let it run briefly in neutral before stopping.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "idle speed",
		aka: ["idle"],
		definition:
			"The slow running of the engine with the throttle reduced. When stopping, reduce the throttle to idle, let the engine run briefly in neutral, then stop it.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "throttle",
		definition:
			"The lever with which you raise or lower the power and the revolutions of the engine. If the engine overheats, first reduce it to idle.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "gearbox",
		definition:
			"The unit whose lever you use to choose the direction of travel. Before starting the engine the lever must be in neutral.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "flywheel",
		definition:
			"The heavy wheel on the engine whose mass keeps it turning evenly. On a small diesel started by hand it is used together with the decompression lever.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "decompression lever",
		aka: ["decompressor"],
		definition:
			"The lever on a small diesel that reduces the compression in the cylinder, so the engine turns more easily by hand when starting. It is used together with the flywheel.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "electric starter",
		aka: ["starter motor"],
		definition:
			"The electric motor that turns the engine when starting, taking current from the battery. Larger engines and some small outboards use it.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "pull start",
		aka: ["recoil starter"],
		definition:
			"A way of starting small outboard engines: you pull a rope and the engine turns over. The other option is the electric starter.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "kill cord",
		aka: ["safety lanyard"],
		definition:
			"The cord that ties an outboard engine to you through a switch. If you fall, the engine stops. Attach it to yourself before starting.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "blower",
		aka: ["fan"],
		definition:
			"The fan with which you blow petrol vapour out of an enclosed space before starting a petrol engine. With air cooling, a fan cools the engine.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "petrol vapour",
		aka: ["fuel vapour"],
		definition:
			"Petrol vapour is heavier than air, collects at the bottom and a spark can ignite it. That is why you ventilate first before starting a petrol engine in an enclosed space.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "overheating",
		definition:
			"The state in which the engine temperature keeps rising even after you reduce the throttle. Stop the engine and look for the cause, for example a worn impeller or a blocked intake.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "battery",
		aka: ["accumulator"],
		definition:
			"The unit that gives direct current to start the engine and to power the VHF radio and the lights. A cell has 2 V, and six cells give 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "electrolyte",
		definition:
			"The liquid in a battery, diluted sulphuric acid in a lead-acid one. It should stand about 1 cm above the plates, and it corrodes skin, clothing and the hull.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "direct current",
		aka: ["DC"],
		definition:
			"Electric current that always flows in the same direction, as a battery gives. On a boat it starts the engine and powers the VHF radio and the lights.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "series connection",
		definition:
			"Connecting batteries plus to minus, which adds the voltage. Two batteries of 12 V and 100 Ah then give 24 V and 100 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "parallel connection",
		definition:
			"Connecting batteries plus to plus and minus to minus, which adds capacity and current. Two batteries of 12 V and 100 Ah then give 12 V and 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "negative terminal",
		aka: ["minus terminal"],
		definition:
			"The negative terminal of a battery. When removing the battery, disconnect it first, and when connecting, connect it last, so you do not short-circuit with a spanner.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "boat installations",
		definition:
			"All the pipes and lines on a boat: electric cables, fuel supply, oil lines, cooling water, drinking and sanitary water, and the pipes of the waste tanks and bilge.",
		lesson: "akumulator-i-instalacije",
	},
];

export default terms;
