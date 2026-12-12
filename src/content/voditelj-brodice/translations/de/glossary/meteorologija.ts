import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "Tramontana",
		definition:
			"Ein kalter Wind aus Norden (N), ähnlich der Bora. Wie jeder Adriawind ist er nach der Richtung benannt, aus der er kommt.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "Bora",
		definition:
			"Ein kalter, trockener Wind aus Nordosten (NE), der in starken Böen von den Bergen aufs Meer herabfällt. Sie ist der gefährlichste Wind der Adria und kommt fast ohne Vorwarnung.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "Scirocco",
		aka: ["Šilok", "Široko"],
		definition:
			"Ein warmer, feuchter Wind aus Südosten (SE), der gleichmäßig weht, allmählich stärker wird und Wolken und Regen bringt. Er baut große, lange Wellen auf.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "Levante",
		aka: ["Levant"],
		definition:
			"Ein Ostwind (E). Er hat oft die Merkmale der Bora, kann bei einem Tiefdruckgebiet Regen bringen und ist manchmal ein warmer Schönwetterwind.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "Ostro",
		definition:
			"Ein warmer, feuchter Wind aus Süden (S), ähnlich dem Scirocco. Er wird nach der Richtung benannt, aus der er kommt.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "Libeccio",
		aka: ["Garbin"],
		definition:
			"Ein Wind aus Südwesten (SW), vom offenen Meer. Häfen und Buchten, die nach Südwesten offen sind, liegen dabei unruhig.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "Ponente",
		aka: ["Pulenat"],
		definition:
			"Ein Westwind (W), der bei uns selten ist. Er kommt schnell, hält nur kurz an und kann gefährlich sein.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "Maestral",
		aka: ["Maestrale"],
		definition:
			"Ein angenehmer Sommerwind aus Nordwesten (NW), der tagsüber vom Meer zur Küste weht. Am frühen Nachmittag ist er am stärksten, und ein regelmäßiger Maestral bedeutet beständiges Wetter.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "Burin",
		definition:
			"Ein schwacher nächtlicher Wind vom Land, der den Maestral ablöst, weil das Land nachts schneller abkühlt als das Meer.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "Nevera",
		definition:
			"Ein kurzer, starker Sommersturm, der plötzlich kommt, meist aus Westen (NW bis SW), mit Gewitter, Platzregen und starken Böen. Er ist schwer genau vorherzusagen.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "Wolkenkappe",
		definition:
			"Eine weiße Wolke über den Küstenbergen, ein Zeichen dafür, dass die Bora kommt. Sobald du sie siehst, fahre zum nächsten sicheren Hafen oder in die nächste Bucht.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "Beaufortskala",
		aka: ["Beaufort"],
		definition:
			"Eine Skala der Windstärke mit Stufen von 0 bis 12. Jede Stufe ist ein Geschwindigkeitsbereich in Knoten, und Vorhersagen für die Adria verwenden sie oft.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "Windstille",
		aka: ["Flaute"],
		definition:
			"Stufe 0 der Beaufortskala: Wind unter 1 Knoten, also fast kein Wind. Die nächste Stufe ist der leise Zug.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "leiser Zug",
		definition:
			"Stufe 1 der Beaufortskala: Wind von 1 bis 3 Knoten. Die Nachbarstufen sind Windstille und leichte Brise.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "leichte Brise",
		definition:
			"Stufe 2 der Beaufortskala: Wind von 4 bis 6 Knoten. Die Nachbarstufen sind leiser Zug und schwache Brise.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "schwache Brise",
		definition:
			"Stufe 3 der Beaufortskala: Wind von 7 bis 10 Knoten. Die Nachbarstufen sind leichte Brise und mäßige Brise.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "mäßige Brise",
		definition:
			"Stufe 4 der Beaufortskala: Wind von 11 bis 16 Knoten. Schon bei etwa 4 Beaufort bilden sich weiße Schaumkronen, und ein kleines offenes Boot wird nass und instabil.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "frische Brise",
		definition:
			"Stufe 5 der Beaufortskala: Wind von 17 bis 21 Knoten. Die Nachbarstufen sind mäßige Brise und starker Wind.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "starker Wind",
		definition:
			"Stufe 6 der Beaufortskala: Wind von 22 bis 27 Knoten. Die Nachbarstufen sind frische Brise und steifer Wind.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "steifer Wind",
		definition:
			"Stufe 7 der Beaufortskala: Wind von 28 bis 33 Knoten. Die Nachbarstufen sind starker Wind und stürmischer Wind.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "stürmischer Wind",
		definition:
			"Stufe 8 der Beaufortskala: Wind von 34 bis 40 Knoten. Die Nachbarstufen sind steifer Wind und Sturm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "Sturm",
		definition:
			"Stufe 9 der Beaufortskala: Wind von 41 bis 47 Knoten. Die Nachbarstufen sind stürmischer Wind und schwerer Sturm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "schwerer Sturm",
		definition:
			"Stufe 10 der Beaufortskala: Wind von 48 bis 55 Knoten. Die Nachbarstufen sind Sturm und orkanartiger Sturm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "orkanartiger Sturm",
		definition:
			"Stufe 11 der Beaufortskala: Wind von 56 bis 63 Knoten. Die Nachbarstufen sind schwerer Sturm und Orkan.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "Orkan",
		definition:
			"Die höchste Stufe der Beaufortskala: Wind von 64 Knoten und mehr. Die Stufe darunter ist der orkanartige Sturm.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "Hochdruckgebiet",
		aka: ["Antizyklone", "Hoch"],
		definition:
			"Ein Gebiet mit hohem Luftdruck und meist schönem Wetter. Auf der Nordhalbkugel dreht sich die Luft im Uhrzeigersinn, und das Barometer steigt bei der Annäherung.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "Tiefdruckgebiet",
		aka: ["Zyklone", "Tief"],
		definition:
			"Ein Gebiet mit niedrigem Luftdruck, Wolken, Regen und Wind. Auf der Nordhalbkugel dreht es sich gegen den Uhrzeigersinn, und das Barometer fällt bei der Annäherung.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "Nebel",
		definition:
			"Eine Wolke direkt an der Meeresoberfläche, die die Sicht auf unter 1 km verringert und die Navigation erschwert. Dann schaltest du die Lichter ein, fährst langsamer und gibst Nebelsignale.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "Dunst",
		definition:
			"Eine leichte Trübung der Luft mit einer Sicht von 1 bis 10 km. Ist die Sicht kleiner als 1 km, ist es schon Nebel.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "Zirrus",
		definition:
			"Eine dünne, hohe Wolke in Form von Strähnen. Sie ist eine der vier Grundformen der Wolken, neben Stratus, Kumulus und Kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "Stratus",
		definition:
			"Eine graue Wolkenschicht, die den Himmel bedeckt. Er ist eine der vier Grundformen der Wolken, neben Zirrus, Kumulus und Kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "Kumulus",
		definition:
			"Weiße Wolkenballen wie Watte. Er ist eine der vier Grundformen der Wolken, neben Zirrus, Stratus und Kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "Kumulonimbus",
		definition:
			"Eine hohe Gewitterwolke, an der Basis dunkel, oben oft in Form eines Ambosses. Sie bringt Gewitter, Platzregen, manchmal Hagel und starke Böen; es ist die Wolke der Nevera.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "Windsee",
		definition:
			"Wellen, die der Wind erzeugt, der gerade weht, im Gegensatz zur Dünung, die ohne Wind bleibt.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "Dünung",
		definition:
			"Lange, abgerundete Wellen ohne Wind: der Rest eines Unwetters oder die Ankündigung eines Unwetters aus der Ferne.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "Wellenhöhe",
		definition:
			"Der senkrechte Abstand vom Wellental zum Wellenberg. Mit Wellenlänge und Wellenperiode ist sie eines der drei Maße, die eine Welle beschreiben.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "Wellenlänge",
		definition:
			"Der waagrechte Abstand zwischen zwei Wellenbergen. Mit Wellenhöhe und Wellenperiode ist sie eines der drei Maße, die eine Welle beschreiben.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "Wellenperiode",
		definition:
			"Die Zeit zwischen zwei Wellenbergen, die denselben Punkt passieren. Mit Wellenhöhe und Wellenlänge ist sie eines der drei Maße, die eine Welle beschreiben.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "Flut",
		aka: ["Hochwasser"],
		definition:
			"Das periodische Steigen des Meeresspiegels durch die Anziehung von Mond und Sonne, wobei der Mond stärker wirkt. Auf der Adria ist sie klein.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "Ebbe",
		aka: ["Niedrigwasser"],
		definition:
			"Das periodische Sinken des Meeresspiegels durch die Anziehung von Mond und Sonne. Auf der Adria ist der Unterschied klein, etwa 20 bis 50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "Gezeiten",
		aka: ["Flut und Ebbe"],
		definition:
			"Flut und Ebbe zusammen. Auf der Adria sind sie klein und gemischt: meist zwei Fluten und zwei Ebben am Tag, manchmal nur eine.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "Adriatische Strömung",
		definition:
			"Ein Teil der Mittelmeerströmung. Sie tritt durch die Straße von Otranto ein, zieht an der Ostküste nach Nordwesten und kehrt an der italienischen Küste zurück, gegen den Uhrzeigersinn.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "Seewetterbericht",
		aka: ["Seewettervorhersage"],
		definition:
			"Die Wettervorhersage für das Meer, die der DHMZ in Split mehrmals täglich erstellt, mit Warnungen vor starkem Wind und Unwetter. Du hörst sie auch über die Küstenfunkstellen.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Kroatischer Meteorologischer und Hydrologischer Dienst"],
		definition:
			"Der staatliche kroatische meteorologische und hydrologische Dienst. Er erstellt den Seewetterbericht für die Adria, den du auch im Internet auf meteo.hr findest.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Seewetterzentrum Split"],
		definition:
			"Das Seewetterzentrum in Split, Teil des DHMZ. Es erstellt den Seewetterbericht für die Adria mehrmals täglich.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "Wind",
		definition:
			"Luftströmung aus einem Gebiet mit höherem in ein Gebiet mit niedrigerem Luftdruck. Ohne Druckunterschied gibt es keinen Wind.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "Wolke",
		definition:
			"Eine sichtbare Ansammlung winziger Tröpfchen oder Eiskristalle in der Luft. Die Grundformen sind Zirrus, Stratus, Kumulus und Kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "Niederschlag",
		definition:
			"Regen, Nieselregen, Schnee und Hagel. Niederschlag verringert die Sicht, deshalb schaltest du die Lichter ein, fährst langsamer und gibst Nebelsignale.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "Böe",
		aka: ["Windstoß"],
		definition:
			"Ein starker, plötzlicher Windstoß. Die Bora fällt in solchen Böen von den Bergen aufs Meer herab.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "Barometer",
		definition:
			"Ein Instrument, das den Luftdruck in hPa misst. An Bord beobachtest du, wie sich der Druck ändert, denn ein plötzlicher Abfall kündigt Verschlechterung und starken Wind an.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "Hygrometer",
		definition:
			"Ein Instrument, das die Feuchtigkeit der Luft misst, angegeben in Prozent als relative Luftfeuchtigkeit.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "Anemometer",
		definition:
			"Ein Instrument, das die Windgeschwindigkeit misst, angegeben in Knoten, m/s oder Beaufort.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "relative Luftfeuchtigkeit",
		aka: ["Luftfeuchtigkeit"],
		definition:
			"Die Feuchtigkeit der Luft in Prozent, gemessen mit dem Hygrometer. Kühlt sich die Luft ab und enthält gleich viel Wasserdampf, steigt sie, deshalb bilden sich nachts Tau und Nebel.",
		lesson: "elementi-vremena",
	},
];

export default terms;
