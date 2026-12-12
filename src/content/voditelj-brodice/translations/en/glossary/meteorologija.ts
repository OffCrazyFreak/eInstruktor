import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "tramontana",
		definition:
			"A cold wind blowing from the north (N), similar to the bora. Like every Adriatic wind, it is named after the direction it comes from.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "bora",
		definition:
			"A cold, dry wind from the north-east (NE) that drops from the mountains onto the sea in strong gusts. It is the most dangerous Adriatic wind and can arrive almost without warning.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "sirocco",
		aka: ["scirocco", "šilok", "široko"],
		definition:
			"A warm, humid wind from the south-east (SE) that blows steadily, builds up gradually and brings cloud and rain. It raises big, long waves.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "levant",
		aka: ["levante"],
		definition:
			"An easterly wind (E). It often has the features of the bora, can bring rain with a cyclone, and is sometimes a warm fair-weather wind.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "ostro",
		definition:
			"A warm, humid wind from the south (S), similar to the sirocco. It is named after the direction it comes from.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "libeccio",
		aka: ["garbin"],
		definition:
			"A wind from the south-west (SW), coming from the open sea. Harbours and coves open to the south-west are restless in it.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "ponente",
		aka: ["pulenat"],
		definition:
			"A westerly wind (W) that is rare here. It arrives quickly, lasts a short time and can be dangerous.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "maestral",
		aka: ["maestrale"],
		definition:
			"A pleasant summer wind from the north-west (NW) that blows from the sea towards the coast by day. It is strongest in the early afternoon, and a regular maestral means stable fine weather.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "burin",
		definition:
			"A weak night wind from the land that replaces the maestral, because at night the land cools faster than the sea.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "nevera",
		definition:
			"A short, violent summer thunderstorm that arrives suddenly, usually from the west (NW to SW), with thunder, heavy showers and strong gusts. It is hard to predict exactly.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "cap of cloud",
		aka: ["cap cloud"],
		definition:
			"A white cloud sitting on the coastal mountains, a sign that the bora is coming. As soon as you see it, head for the nearest safe harbour or cove.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "Beaufort scale",
		aka: ["Beaufort"],
		definition:
			"A scale of wind strength with forces from 0 to 12. Each force is a range of speeds in knots, and forecasts for the Adriatic often use it.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "calm",
		definition:
			"Force 0 on the Beaufort scale: wind slower than 1 knot, so almost no wind. The next force is light air.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "light air",
		definition:
			"Force 1 on the Beaufort scale: wind of 1 to 3 knots. The neighbouring forces are calm and light breeze.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "light breeze",
		definition:
			"Force 2 on the Beaufort scale: wind of 4 to 6 knots. The neighbouring forces are light air and gentle breeze.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "gentle breeze",
		definition:
			"Force 3 on the Beaufort scale: wind of 7 to 10 knots. The neighbouring forces are light breeze and moderate breeze.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "moderate breeze",
		definition:
			"Force 4 on the Beaufort scale: wind of 11 to 16 knots. Already at about force 4 white crests appear on the sea, and a small open boat becomes wet and unstable.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "fresh breeze",
		definition:
			"Force 5 on the Beaufort scale: wind of 17 to 21 knots. The neighbouring forces are moderate breeze and strong breeze.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "strong breeze",
		definition:
			"Force 6 on the Beaufort scale: wind of 22 to 27 knots. The neighbouring forces are fresh breeze and near gale.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "near gale",
		definition:
			"Force 7 on the Beaufort scale: wind of 28 to 33 knots. The neighbouring forces are strong breeze and gale.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "gale",
		definition:
			"Force 8 on the Beaufort scale: wind of 34 to 40 knots. The neighbouring forces are near gale and strong gale.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "strong gale",
		definition:
			"Force 9 on the Beaufort scale: wind of 41 to 47 knots. The neighbouring forces are gale and storm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "storm",
		definition:
			"Force 10 on the Beaufort scale: wind of 48 to 55 knots. The neighbouring forces are strong gale and violent storm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "violent storm",
		definition:
			"Force 11 on the Beaufort scale: wind of 56 to 63 knots. The neighbouring forces are storm and hurricane force.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "hurricane force",
		definition:
			"The highest force on the Beaufort scale: wind of 64 knots or more. The force below it is violent storm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "anticyclone",
		aka: ["high pressure", "high-pressure area"],
		definition:
			"An area of high air pressure with mostly fine weather. On the northern hemisphere the air circles clockwise, and the barometer rises as it approaches.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "cyclone",
		aka: ["low pressure", "low-pressure area", "depression"],
		definition:
			"An area of low air pressure with cloud, rain and wind. On the northern hemisphere it circles anticlockwise, and the barometer falls as it approaches.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "fog",
		definition:
			"A cloud at the sea surface that cuts visibility to under 1 km and makes navigation harder. Then you switch on your lights, slow down and give fog signals.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "mist",
		definition:
			"A light clouding of the air with visibility of 1 to 10 km. When visibility drops below 1 km, it is already fog.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "cirrus",
		definition:
			"A thin, high cloud shaped like wisps. It is one of the four basic cloud forms, with stratus, cumulus and cumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "stratus",
		definition:
			"A grey layer of cloud covering the sky. It is one of the four basic cloud forms, with cirrus, cumulus and cumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "cumulus",
		definition:
			"White heaps of cloud like cotton wool. It is one of the four basic cloud forms, with cirrus, stratus and cumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "cumulonimbus",
		definition:
			"A tall storm cloud, dark at the base, often with an anvil-shaped top. It brings thunder, heavy showers, sometimes hail and strong gusts; it is the cloud of the nevera.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "wind sea",
		definition:
			"Waves made by the wind that is blowing right now, as opposed to swell, which stays on without wind.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "swell",
		definition:
			"Long, rounded waves without wind: what is left of a storm, or a storm announcing itself from far away.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "wave height",
		definition:
			"The vertical distance from the trough to the crest of a wave. With length and period it is one of the three measures that describe a wave.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "wavelength",
		definition:
			"The horizontal distance between two wave crests. With height and period it is one of the three measures that describe a wave.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "wave period",
		definition:
			"The time between two wave crests passing the same point. With height and length it is one of the three measures that describe a wave.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "flood tide",
		aka: ["high tide"],
		definition:
			"The periodic rise of sea level caused by the pull of the Moon and the Sun, with the Moon having the stronger effect. On the Adriatic it is small.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "ebb tide",
		aka: ["low tide"],
		definition:
			"The periodic fall of sea level caused by the pull of the Moon and the Sun. On the Adriatic the difference in level is small, about 20 to 50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "tides",
		aka: ["flood and ebb"],
		definition:
			"Flood tide and ebb tide together. On the Adriatic they are small and mixed: most often two floods and two ebbs a day, sometimes only one.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "Adriatic current",
		definition:
			"Part of the Mediterranean current. It enters through the Strait of Otranto, runs north-west along the eastern coast and returns along the Italian coast, circling anticlockwise.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "marine forecast",
		aka: ["sea weather forecast"],
		definition:
			"The weather forecast for the sea, made several times a day by the DHMZ in Split, with warnings of strong wind and storms. You also hear it from the coast radio stations.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Croatian Meteorological and Hydrological Service"],
		definition:
			"The Croatian state meteorological and hydrological service. It makes the marine forecast for the Adriatic, which you can also find on the internet at meteo.hr.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Marine Meteorological Centre Split"],
		definition:
			"The marine meteorological centre in Split, part of the DHMZ. It makes the marine forecast for the Adriatic several times a day.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "wind",
		definition:
			"Air flowing from an area of higher pressure towards an area of lower pressure. Without a pressure difference there is no wind.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "cloud",
		definition:
			"A visible collection of tiny droplets or ice crystals in the air. The basic forms are cirrus, stratus, cumulus and cumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "precipitation",
		definition:
			"Rain, drizzle, snow and hail. Precipitation reduces visibility, so you switch on your lights, slow down and give fog signals.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "gust",
		definition:
			"A strong, sudden burst of wind. The bora drops from the mountains onto the sea in just such gusts.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "barometer",
		definition:
			"An instrument that measures air pressure in hPa. On board you watch how the pressure changes, because a sudden drop announces worse weather and strong wind.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "hygrometer",
		definition:
			"An instrument that measures the humidity of the air, given in percent as relative humidity.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "anemometer",
		definition:
			"An instrument that measures wind speed, given in knots, m/s or Beaufort.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "relative humidity",
		aka: ["humidity"],
		definition:
			"The humidity of the air in percent, measured with a hygrometer. When air cools and holds the same amount of vapour, relative humidity rises, so dew and fog form at night.",
		lesson: "elementi-vremena",
	},
];

export default terms;
