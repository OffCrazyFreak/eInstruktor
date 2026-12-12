import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vjetrovi-jadrana",
		area: "meteorologija",
		order: 1,
		title: "The wind rose of the Adriatic",
		summary: "Eight winds, their names and the directions they blow from.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"On the Adriatic every main direction has its own wind with its own name. A wind is always named after the direction **it comes from**. The **bura** (bora) comes from the north-east and blows towards the south-west.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Tap a wind on the map and see where it blows from and what it is like.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "Eight winds",
				columns: ["Direction", "Wind", "Other names"],
				rows: [
					["N (north)", "tramontana", ""],
					["NE (north-east)", "bura", ""],
					["E (east)", "levanat", "levant"],
					["SE (south-east)", "jugo", "šilok, široko"],
					["S (south)", "oštro", ""],
					["SW (south-west)", "lebić", "garbin"],
					["W (west)", "ponente", "pulenat"],
					["NW (north-west)", "maestral", ""],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A wind is named after the direction it blows from.",
					"Bura NE, jugo SE, maestral NW.",
					"Lebić SW, oštro S, tramontana N.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-004",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-007",
			},
		],
		cheatSheet: [
			"A wind is named after the direction it comes from.",
			"N tramontana, NE bura, E levanat, SE jugo.",
			"S oštro, SW lebić, W ponente, NW maestral.",
		],
		source: "original",
	},
	{
		slug: "bura-i-jugo",
		area: "meteorologija",
		order: 2,
		title: "Bura and jugo",
		summary:
			"The two most important Adriatic winds and how to spot them in time.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Bura** (bora) is a cold, dry wind from the land. It drops from the mountains towards the sea in strong gusts (refuli) and lifts sea spray. It can arrive almost without warning and become hurricane-force in a short time. It is considered the **most dangerous wind on the Adriatic**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Jugo** (sirocco) is a warm, humid wind from the sea. It blows steadily, builds up gradually and brings cloud and rain. Because it blows along the whole Adriatic, it raises big, long waves, especially on the open sea and in the south.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Compare bura and jugo: direction, signs and where to shelter.",
				props: { compare: ["bura", "jugo"], show: "signs" },
			},
			{
				type: "table",
				level: "common",
				caption: "How to recognise them",
				columns: ["", "Bura", "Jugo"],
				rows: [
					["Direction", "NE, from the land", "SE, from the sea"],
					["Air", "cold, dry, clear", "warm, humid, hazy"],
					["Pressure", "rises", "falls"],
					[
						"Sky",
						"white cap of cloud on the coastal mountains",
						"mist in the south-east, more and more cloud",
					],
					["Sea", "level lower (ebb tide)", "level higher (flood tide)"],
					["How it arrives", "suddenly, in gusts", "gradually, steadily"],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"As soon as you see signs of the bura, **head straight for the nearest safe harbour or cove**. With the jugo you have more time, but the waves grow for hours, so do not wait for the last moment even then.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Bura: cold, dry, sudden and in gusts.",
					"Cap of cloud over the mountains: the bura is coming.",
					"Jugo: warm, humid, gradual, waves and rain.",
					"Pressure falls and mist in the south-east: the jugo is coming.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-015",
			},
		],
		cheatSheet: [
			"The bura is the most dangerous: sudden, gusty, cold and dry.",
			"Signs of the bura: cap of cloud, dry air, pressure rises.",
			"Jugo: warm and humid, builds gradually, big waves.",
			"Signs of the jugo: pressure falls, mist in the SE, more humidity.",
			"You see signs of the bura: shelter at once.",
		],
		source: "original",
	},
	{
		slug: "maestral-nevera-i-ostali",
		area: "meteorologija",
		order: 3,
		title: "Maestral, nevera and other winds",
		summary:
			"The summer daytime wind, sudden storms and winds we mention less often.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Maestral** is a pleasant summer sea breeze from the north-west. By day the land warms up faster than the sea, so air flows from the sea towards the coast. The maestral usually starts before noon, is strongest in the early afternoon and fades towards sunset. In narrow channels, for example the Hvar and Pelješac channels, it can be quite strong.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Move the clock and see how the maestral gets stronger and weaker during the day.",
				props: { highlight: "maestral", show: "day-cycle" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A regular maestral is a sign of **stable fine weather**. At night it is replaced by the weak **burin**, a wind from the land, because the land cools faster than the sea at night.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"**Nevera** is a short, violent summer thunderstorm. It arrives suddenly, usually from the west (NW to SW), with thunder, heavy showers and strong gusts. It is hard to predict exactly. When you see tall dark clouds in the west or hear thunder, head for the nearest harbour or cove.",
			},
			{
				type: "table",
				level: "common",
				caption: "Other winds",
				columns: ["Wind", "What you need to know"],
				rows: [
					["Tramontana (N)", "cold wind from the north, similar to the bura"],
					[
						"Levanat (E)",
						"an easterly; often has the features of the bura, with a cyclone it can bring rain, and sometimes it is a warm fair-weather wind",
					],
					["Oštro (S)", "warm, humid wind from the south, similar to the jugo"],
					[
						"Lebić (SW)",
						"from the open sea; harbours and coves open to the south-west are restless",
					],
					[
						"Ponente (W)",
						"a westerly that is rare here; it arrives quickly, lasts a short time and can be dangerous",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Maestral: in summer, by day, from the sea, a sign of fine weather.",
					"Burin: weak night wind from the land.",
					"Nevera: sudden, short, strong, from the west.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-018",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-021",
			},
		],
		cheatSheet: [
			"Maestral NW: in summer by day, strongest in the early afternoon.",
			"A regular maestral means stable weather.",
			"Nevera: short, strong storm from the west, shelter at once.",
			"Lebić SW: dangerous for harbours open to the south-west.",
		],
		source: "original",
	},
	{
		slug: "elementi-vremena",
		area: "meteorologija",
		order: 4,
		title: "Weather elements and instruments",
		summary:
			"Temperature, pressure, humidity, visibility and what we measure them with.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Weather** is the current state of the atmosphere above a place. We describe it with weather elements: temperature, pressure, humidity, visibility, cloud cover, precipitation, wind and sea state. The first three are the most important, because everything else comes from their changes.\n\nWeather happens in the **troposphere**, the lowest layer of the atmosphere, about ten kilometres thick.",
			},
			{
				type: "table",
				level: "B",
				caption: "What we measure with what",
				columns: ["Element", "Instrument", "Unit"],
				rows: [
					["Air temperature", "thermometer", "°C"],
					["Air pressure", "barometer (aneroid)", "hPa"],
					["Humidity", "hygrometer", "% (relative humidity)"],
					["Wind speed", "anemometer", "knots, m/s or Beaufort"],
					["Visibility", "estimated by eye", "km, in fog m"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Visibility under 1 km is **fog**, and from 1 to 10 km it is **mist**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"When air cools while the amount of vapour in it stays the same, **relative humidity rises**. That is why dew and fog form at night.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"The barometer measures pressure in hPa.",
					"The hygrometer measures humidity in percent.",
					"Under 1 km fog, 1 to 10 km mist.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-026",
			},
		],
		cheatSheet: [
			"The most important elements: temperature, pressure, humidity.",
			"Barometer hPa, hygrometer %, thermometer °C, anemometer wind.",
			"Fog under 1 km, mist 1 to 10 km.",
		],
		source: "original",
	},
	{
		slug: "tlak-ciklone-anticiklone",
		area: "meteorologija",
		order: 5,
		title: "Pressure, cyclones and anticyclones",
		summary:
			"Why the wind blows and what the barometer tells you about the weather.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Wind** is air flowing from an area of higher pressure to an area of lower pressure. Pressure differences arise because land heats up and cools down quickly, while the sea does so slowly. Without a pressure difference there is no wind.",
			},
			{
				type: "visual",
				level: "B",
				visual: "pressure-systems",
				caption: "Pressure, wind and barometer.",
			},
			{
				type: "table",
				level: "B",
				caption: "Two pressure systems",
				columns: ["", "Anticyclone", "Cyclone"],
				rows: [
					["Pressure", "high", "low"],
					["Weather", "mostly fair", "cloud, rain, wind"],
					["Rotation (northern hemisphere)", "clockwise", "anticlockwise"],
					["Barometer as it approaches", "rises", "falls"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The rotation comes from the Earth's spin (the Coriolis force). On board it is most useful to follow **how the pressure changes**, not what it is. Note the barometer reading every few hours.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A sudden fall in pressure over a short time announces worse weather and strong wind. The faster it falls, the closer and stronger it is.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Wind goes from high to low pressure.",
					"Anticyclone fair, cyclone foul weather.",
					"In the northern hemisphere a cyclone turns anticlockwise.",
					"Sudden fall in pressure: bad weather.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-029",
			},
		],
		cheatSheet: [
			"Wind flows from higher to lower pressure.",
			"Anticyclone: high pressure, fair weather.",
			"Cyclone: low pressure, foul weather, turns anticlockwise.",
			"Follow the change in pressure; a sudden fall means bad weather.",
		],
		source: "original",
	},
	{
		slug: "oblaci-magla-oborine",
		area: "meteorologija",
		order: 6,
		title: "Clouds, fog and precipitation",
		summary: "Types of cloud, the storm cloud and why fog hinders navigation.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **cloud** is a visible mass of tiny droplets or ice crystals in the air. The basic forms are **cirrus** (thin, high, like wisps), **stratus** (a grey layer across the sky), **cumulus** (white heaps like cotton wool) and **cumulonimbus** (a tall storm cloud).",
			},
			{
				type: "table",
				level: "B",
				caption: "Cloud heights",
				columns: ["Level", "Height"],
				rows: [
					["Low", "up to about 2 km"],
					["Middle", "about 2 to 7 km"],
					["High", "about 5 to 13 km"],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Cumulonimbus** grows tall, is dark at its base and often has an anvil-shaped top. It brings thunder, heavy showers, sometimes hail and strong gusts. It is the cloud of the nevera.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Fog** is a cloud right at the surface of the sea. It reduces visibility and makes navigation harder. **Precipitation** (rain, drizzle, snow, hail) also reduces visibility. Then you switch on your lights, slow down and sound fog signals.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Cumulonimbus: thunder and nevera.",
					"Low clouds up to 2 km, middle about 2 to 7, high about 5 to 13 (the ranges overlap).",
					"Fog and precipitation: lights, lower speed, signals.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-030",
			},
		],
		cheatSheet: [
			"Forms: cirrus, stratus, cumulus, cumulonimbus.",
			"Cumulonimbus brings thunder and the nevera.",
			"Low up to 2 km, middle about 2 to 7 km, high about 5 to 13 km.",
		],
		source: "original",
	},
	{
		slug: "beaufort-i-valovi",
		area: "meteorologija",
		order: 7,
		title: "The Beaufort scale and waves",
		summary: "How wind strength is expressed and how we describe waves.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Wind strength is expressed in **knots** or in forces of the **Beaufort scale**, from 0 to 12. Forecasts for the Adriatic often use Beaufort, so you need to know what each force means.",
			},
			{
				type: "visual",
				level: "B",
				visual: "beaufort-scale",
				caption: "Move the slider and watch how the sea changes.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "B",
				caption: "The Beaufort scale",
				columns: ["Bf", "Name", "Knots"],
				rows: [
					["0", "calm", "less than 1"],
					["1", "light air", "1 to 3"],
					["2", "light breeze", "4 to 6"],
					["3", "gentle breeze", "7 to 10"],
					["4", "moderate breeze", "11 to 16"],
					["5", "fresh breeze", "17 to 21"],
					["6", "strong breeze", "22 to 27"],
					["7", "near gale", "28 to 33"],
					["8", "gale", "34 to 40"],
					["9", "strong gale", "41 to 47"],
					["10", "storm", "48 to 55"],
					["11", "violent storm", "56 to 63"],
					["12", "hurricane force", "64 and more"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"You describe a wave with three measures: the **height** is the vertical distance from trough to crest, the **length** is the horizontal distance between two crests, and the **period** is the time between two crests passing the same point.\n\n**Wind sea** is made by the wind that is blowing right now. **Swell** is long, rounded waves without wind: the remains of a storm, or a sign of a storm far away.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Already at about force 4 white crests appear on the sea, and a small open boat gets wet and unstable. If you do not have experience yet, check the forecast before setting out and do not leave harbour when strong wind is forecast.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"The scale has forces from 0 to 12.",
					"Each force is a range of speeds, not a single number.",
					"Wind sea comes from wind, swell comes without wind.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-034",
			},
		],
		cheatSheet: [
			"Beaufort 0 to 12; force 6 is 22 to 27 knots.",
			"Height, length and period describe a wave.",
			"Wind sea is made by wind, swell stays without wind.",
		],
		source: "original",
	},
	{
		slug: "struje-plima-oseka",
		area: "meteorologija",
		order: 8,
		title: "Sea currents, flood and ebb tide",
		summary: "How the Adriatic current flows and why the tide is small here.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The **Adriatic current** is part of the Mediterranean one. It enters through the Strait of Otranto (Otrantska vrata), runs along the eastern coast (Albania, Montenegro, Croatia) towards the north-west and returns along the Italian coast. It circulates **anticlockwise**. It is usually weak, and stronger in channels and straits.",
			},
			{
				type: "visual",
				level: "B",
				visual: "adriatic-current",
				caption:
					"Follow the current step by step: entrance, eastern coast, Italian coast.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **flood tide** is the periodic rise of sea level and the **ebb tide** the fall. The cause is the pull of the Moon and the Sun, and the Moon has the stronger effect. On the Adriatic the tides are small and mixed: most often two floods and two ebbs a day, sometimes only one.\n\nThe difference in level is about 20 to 30 cm in the south and 30 to 50 cm in the north (about one metre at most). In some oceans it reaches more than 10 metres.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The sea level is also affected by **pressure and wind**. With the jugo and low pressure the sea is higher, with the bura and high pressure it is lower.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"The current enters along our coast towards the north-west and leaves along the Italian one.",
					"Flood and ebb tides on the Adriatic are small.",
					"The jugo raises the sea level, the bura lowers it.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-037",
			},
		],
		cheatSheet: [
			"The Adriatic current circulates anticlockwise.",
			"Flood and ebb tides come from the pull of the Moon and the Sun.",
			"On the Adriatic the difference is about 20 to 30 cm (south) to about 30 to 50 cm (north).",
		],
		source: "original",
	},
	{
		slug: "prognoza-i-upozorenja",
		area: "meteorologija",
		order: 9,
		title: "Weather forecast and warnings",
		summary: "Who produces the marine forecast and where you hear it at sea.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The marine forecast for the Adriatic is produced several times a day by the **Croatian Meteorological and Hydrological Service (Državni hidrometeorološki zavod, DHMZ), Marine Meteorological Centre in Split (Pomorski meteorološki centar, PMC)**. The forecast also contains warnings of strong wind and bad weather.\n\nBefore setting out you can find the forecast on the notice board of the harbour master's office (lučka kapetanija) or on the internet (meteo.hr). At sea you listen to it on the coast radio stations (Rijeka, Split, Dubrovnik) on their VHF channels, four times a day at published times, in Croatian and English. In addition, a recorded weather report for the central Adriatic is repeated continuously on VHF channel **67**, in Croatian, English, German and Italian (older handbooks say it repeats about every ten minutes).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Regular broadcasts of the coast radio stations (times in UTC)",
				columns: ["Station", "VHF channels", "Times (UTC)"],
				rows: [
					[
						"Rijeka radio",
						"04, 19, 20, 23, 24, 81, 85",
						"05:30, 12:30, 19:30, 00:30",
					],
					[
						"Split radio",
						"07, 21, 23, 28, 81, 84",
						"05:45, 12:45, 19:45, 00:45",
					],
					["Dubrovnik radio", "04, 07, 28, 85", "06:20, 13:20, 20:20, 01:20"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Times are in **UTC**. In summer our local time is UTC plus 2 hours, in winter UTC plus 1 hour. Channels and times may change.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"The forecast is produced by DHMZ, Marine Meteorological Centre Split.",
					"At sea: coast radio stations on VHF, in Croatian and English.",
					"Times are in UTC.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-038",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-039",
			},
		],
		cheatSheet: [
			"Marine forecast: DHMZ, PMC Split.",
			"Before setting out: harbour master's office or meteo.hr.",
			"At sea: Rijeka, Split and Dubrovnik radio on VHF.",
			"Times are in UTC.",
		],
		source: "original",
	},
];

export default lessons;
