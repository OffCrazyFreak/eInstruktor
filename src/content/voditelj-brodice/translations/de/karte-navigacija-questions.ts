import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "karte-navigacija-001",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Wer gibt in Kroatien die amtlichen Seekarten heraus?",
		options: [
			{
				id: "a",
				text: "Das Kroatische Hydrographische Institut (Hrvatski hidrografski institut, HHI) in Split",
				correct: true,
			},
			{ id: "b", text: "Plovput d.o.o.", correct: false },
			{
				id: "c",
				text: "Das Hafenkapitanat (Lučka kapetanija)",
				correct: false,
			},
			{
				id: "d",
				text: "Der staatliche Hydrometeorologische Dienst (Državni hidrometeorološki zavod)",
				correct: false,
			},
		],
		explanation:
			"Das HHI in Split gibt die Karten, die Segelhandbücher (Peljar), das Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu) und die Nachrichten für Seefahrer (Oglasi za pomorce) heraus. Plovput stellt die Zeichen und Lichter auf dem Meer auf und unterhält sie.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-002",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Eine Karte hat den Maßstab 1:100 000. Wie lang ist 1 cm auf der Karte in der Natur?",
		options: [
			{ id: "a", text: "100 m", correct: false },
			{ id: "b", text: "1 km", correct: true },
			{ id: "c", text: "10 km", correct: false },
			{ id: "d", text: "1 Seemeile", correct: false },
		],
		explanation:
			"1 cm auf der Karte sind 100 000 cm in der Natur, das sind 1000 m, also 1 km.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-003",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Welche dieser Karten zeigt die meisten Details?",
		options: [
			{ id: "a", text: "Karte im Maßstab 1:1 000 000", correct: false },
			{ id: "b", text: "Karte im Maßstab 1:300 000", correct: false },
			{ id: "c", text: "Karte im Maßstab 1:100 000", correct: false },
			{ id: "d", text: "Hafenplan im Maßstab 1:5 000", correct: true },
		],
		explanation:
			"Je kleiner die Zahl nach dem Doppelpunkt, desto größer ist der Maßstab der Karte: Sie deckt ein kleineres Gebiet ab, zeigt aber mehr Details. Hafenpläne (planovi luka) haben den größten Maßstab.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-004",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Was bedeutet auf der Karte ein gepunkteter Kreis mit einem kleinen Kreuz in der Mitte?",
		options: [
			{
				id: "a",
				text: "Ein Unterwasserfelsen unbekannter Tiefe, gefährlich für die Schifffahrt",
				correct: true,
			},
			{ id: "b", text: "Ein Ankerplatz", correct: false },
			{ id: "c", text: "Ein Gebiet mit Fischereiverbot", correct: false },
			{
				id: "d",
				text: "Eine Stelle, an der ein Seekabel verlegt ist",
				correct: false,
			},
		],
		explanation:
			"Ein gepunkteter Kreis mit einem kleinen Kreuz ist ein Unterwasserfelsen unbekannter Tiefe, gefährlich für die Schifffahrt. Fahr mit deinem Boot (brodica) in weitem Bogen darum herum.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-005",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "multi",
		prompt:
			"Welche Zeichen für die Grundart auf der Karte weisen auf guten Ankergrund hin? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "M (Schlick)", correct: true },
			{ id: "b", text: "P (Sand)", correct: true },
			{ id: "c", text: "K (Steine)", correct: false },
			{ id: "d", text: "Hr (Klippe)", correct: false },
		],
		explanation:
			"In Schlick (mulj) und Sand (pijesak) gräbt sich der Anker gut ein und hält. Auf Steinen und Klippen rutscht er oder verhakt sich, sodass er schwer einzuholen ist.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-006",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Du hast eine Karte, die vor einigen Jahren gekauft und von niemandem berichtigt wurde. Was gilt?",
		options: [
			{
				id: "a",
				text: "Sie darf benutzt werden, denn Meer und Küste verändern sich nicht",
				correct: false,
			},
			{
				id: "b",
				text: "Sie ist nicht zuverlässig, bis du sie nach den Nachrichten für Seefahrer (Oglasi za pomorce) berichtigt hast",
				correct: true,
			},
			{ id: "c", text: "Sie gilt nur für die Fahrt am Tag", correct: false },
			{
				id: "d",
				text: "Sie gilt, wenn der Maßstab größer als 1:100 000 ist",
				correct: false,
			},
		],
		explanation:
			"Lichter, Tonnen, Kabel und Wellenbrecher ändern sich. Die Karte wird nach den Nachrichten für Seefahrer (Oglasi za pomorce, OZP) berichtigt, sonst taugt sie nicht für die Navigation.",
		ruleRef: "Nachrichten für Seefahrer (Oglasi za pomorce), HHI",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-007",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Auf der Karte steht bei einer Bucht „V pl“. Was bedeutet das?",
		options: [
			{
				id: "a",
				text: "Siehe Plan: Für diesen Ort gibt es eine Darstellung in größerem Maßstab",
				correct: true,
			},
			{
				id: "b",
				text: "Hochwasser: Der Ort ist bei Ebbe flach",
				correct: false,
			},
			{ id: "c", text: "Liegeplätze für Fahrzeuge", correct: false },
			{
				id: "d",
				text: "Militärgebiet, Schifffahrt verboten",
				correct: false,
			},
		],
		explanation:
			"„V pl“ verweist auf einen Plan (plan), eine genauere Darstellung eines kleinen Gebiets (Hafen, Durchfahrt, Bucht). Steht neben der Abkürzung eine Zahl, ist das die Nummer des Plans, den du besorgen musst.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-008",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Was bedeutet auf einer Seekarte eine geschlängelte purpurrote (magentafarbene) Linie im Meer?",
		options: [
			{ id: "a", text: "Eine Fährlinie", correct: false },
			{ id: "b", text: "Ein Seekabel", correct: true },
			{ id: "c", text: "Die Grenze des Küstenmeers", correct: false },
			{
				id: "d",
				text: "Einen empfohlenen Weg für kleine Boote",
				correct: false,
			},
		],
		explanation:
			"Eine geschlängelte magentafarbene Linie ist ein Seekabel (Strom, Telefon). Eine Rohrleitung am Meeresboden wird als gestrichelte magentafarbene Linie mit Beschriftung gezeichnet, zum Beispiel Oil oder Gas.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-009",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Was ist dort verboten, wo auf der Karte ein Seekabel oder eine Rohrleitung eingezeichnet ist?",
		options: [
			{ id: "a", text: "Fahrt bei Nacht", correct: false },
			{ id: "b", text: "Baden und Tauchen", correct: false },
			{ id: "c", text: "Ankern und Schleppnetzfischen", correct: true },
			{ id: "d", text: "Fahrt mit mehr als 5 Knoten", correct: false },
		],
		explanation:
			"Ein Anker oder ein Schleppnetz kann sich in der Anlage am Grund verhaken und sie beschädigen. Deshalb sind dort Ankern, Schleppnetzfischen und ähnliche Tätigkeiten verboten.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-010",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Du siehst an der Küste eine weiße Tafel mit einem aufgemalten schwarzen Anker, der auf dem Kopf steht. Was bedeutet sie?",
		options: [
			{ id: "a", text: "Hier ist ein Ankerplatz", correct: false },
			{
				id: "b",
				text: "Ankern verboten, hier beginnt eine Anlage am Meeresgrund",
				correct: true,
			},
			{ id: "c", text: "Eine Anlegestelle für Boote", correct: false },
			{ id: "d", text: "Eine Stelle zum Tanken", correct: false },
		],
		explanation:
			"An jedem Ende eines Seekabels oder einer Rohrleitung steht eine weiße Tafel mit einem schwarzen, umgekehrten Anker. Sie ist vom Meer aus zu sehen und bedeutet Ankerverbot.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-011",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Was bedeutet auf der Karte ein Anker neben einem Flammensymbol in einem gestrichelten Rahmen?",
		options: [
			{
				id: "a",
				text: "Ankerplatz für Schiffe, die gefährliche Güter befördern",
				correct: true,
			},
			{ id: "b", text: "Ankerplatz nur für Boote", correct: false },
			{ id: "c", text: "Ankerverbot", correct: false },
			{
				id: "d",
				text: "Ankerplatz für die Zeit der Bora (bura)",
				correct: false,
			},
		],
		explanation:
			"Ein Anker mit Flammensymbol in einem gestrichelten Rahmen ist ein Ankerplatz für Schiffe mit gefährlicher Ladung. Nur ein Anker im Rahmen ist ein Ankerplatz im Allgemeinen, ein schwarzer aufrechter Anker ist ein Ankerplatz, und ein durchgestrichener Anker ist ein Ankerverbot.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-012",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "true-false",
		prompt:
			"Ein schwarzer aufrechter Anker im Meer bedeutet auf der Karte Ankerverbot.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Ein schwarzer aufrechter Anker ist ein Ankerplatz, eine Stelle, an der geankert werden darf. Ein Ankerverbot wird auf der Karte durch einen durchgestrichenen Anker gekennzeichnet.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-013",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Wie viele Meter hat eine Seemeile?",
		options: [
			{ id: "a", text: "1000 m", correct: false },
			{ id: "b", text: "1609 m", correct: false },
			{ id: "c", text: "1852 m", correct: true },
			{ id: "d", text: "1952 m", correct: false },
		],
		explanation:
			"Eine Seemeile (nautička milja) hat 1852 m und entspricht einer Minute geografischer Breite. 1609 m ist die Landmeile (englische Meile).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-014",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Wo liest du auf der Karte die Entfernung ab, die du im Stechzirkel hast?",
		options: [
			{
				id: "a",
				text: "Auf der Skala der geografischen Breite, am linken oder rechten Kartenrand",
				correct: true,
			},
			{
				id: "b",
				text: "Auf der Skala der geografischen Länge, am oberen oder unteren Kartenrand",
				correct: false,
			},
			{ id: "c", text: "An der Kompassrose", correct: false },
			{
				id: "d",
				text: "Mit dem Lineal in Zentimetern, dann rechnest du nach dem Maßstab um",
				correct: false,
			},
		],
		explanation:
			"Eine Breitenminute ist eine Seemeile. Deshalb übertragst du die Zirkelspanne auf die seitliche Breitenskala und liest Meilen und Kabellängen ab.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-015",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Warum misst du die Entfernung nicht auf der Skala der geografischen Länge?",
		options: [
			{
				id: "a",
				text: "Weil die Längenskala in Kilometern angegeben ist",
				correct: false,
			},
			{
				id: "b",
				text: "Weil eine Längenminute nicht einer Meile entspricht, und sie wird zu den Polen hin kleiner",
				correct: true,
			},
			{
				id: "c",
				text: "Weil die Längenskala nur zum Messen der Tiefe dient",
				correct: false,
			},
			{
				id: "d",
				text: "Du darfst es, beide Skalen liefern dasselbe Ergebnis",
				correct: false,
			},
		],
		explanation:
			"Die Meridiane nähern sich zu den Polen hin, deshalb ist eine Längenminute in der Adria kleiner als eine Meile. Nur eine Breitenminute entspricht immer einer Meile.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-016",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Ein Boot (brodica) hat 18 Seemeilen in 3 Stunden zurückgelegt. Wie hoch ist seine Durchschnittsgeschwindigkeit?",
		options: [
			{ id: "a", text: "3 Knoten", correct: false },
			{ id: "b", text: "6 Knoten", correct: true },
			{ id: "c", text: "9 Knoten", correct: false },
			{ id: "d", text: "54 Knoten", correct: false },
		],
		explanation:
			"Geschwindigkeit ist Strecke geteilt durch Zeit: 18 Meilen in 3 Stunden sind 6 Meilen pro Stunde, also 6 Knoten (čvor).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-017",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Bis zum Hafen hast du 15 Seemeilen und fährst mit 6 Knoten. Wie lange brauchst du?",
		options: [
			{ id: "a", text: "1 Stunde und 30 Minuten", correct: false },
			{ id: "b", text: "2 Stunden und 15 Minuten", correct: false },
			{ id: "c", text: "2 Stunden und 30 Minuten", correct: true },
			{ id: "d", text: "3 Stunden", correct: false },
		],
		explanation:
			"Zeit ist Strecke geteilt durch Geschwindigkeit: 15 / 6 = 2,5 Stunden, das sind 2 Stunden und 30 Minuten.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-018",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "true-false",
		prompt:
			"Für jeden Punkt in der Adria ist die geografische Breite nördlich (N) und die Länge östlich (E).",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Die Adria liegt nördlich des Äquators und östlich von Greenwich, deshalb ist die Breite immer N und die Länge immer E.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-019",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Die Zirkelspanne auf der Breitenskala reicht von 43° 10,0' bis 43° 14,5'. Wie groß ist die Entfernung?",
		options: [
			{ id: "a", text: "0,45 Seemeilen", correct: false },
			{ id: "b", text: "4,5 Seemeilen", correct: true },
			{ id: "c", text: "4,5 Kilometer", correct: false },
			{ id: "d", text: "45 Seemeilen", correct: false },
		],
		explanation:
			"Der Unterschied beträgt 4,5 Breitenminuten. Jede Breitenminute ist eine Meile, die Entfernung ist also 4,5 Seemeilen (4 Seemeilen und 5 Kabellängen).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-020",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Was ist der Kurs eines Schiffs?",
		options: [
			{
				id: "a",
				text: "Der Winkel zwischen dem Meridian (der Nordrichtung) und der Längsachse des Schiffs, im Uhrzeigersinn gemessen",
				correct: true,
			},
			{
				id: "b",
				text: "Der Winkel zwischen der Längsachse des Schiffs und der Richtung zu einem Objekt",
				correct: false,
			},
			{
				id: "c",
				text: "Die Entfernung vom Abfahrtshafen zum Zielhafen",
				correct: false,
			},
			{
				id: "d",
				text: "Der Winkel zwischen der Windrichtung und dem Bug",
				correct: false,
			},
		],
		explanation:
			"Der Kurs (kurs) ist die Richtung, in die das Schiff fährt, angegeben als Winkel von Norden bis zum Bug (pramac), von 0 bis 360 Grad im Uhrzeigersinn.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-021",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Du fährst Kurs 135°. In welche Himmelsrichtung fährt das Boot (brodica)?",
		media: {
			visual: "compass-course-calculator",
			props: { mode: "course", trueCourse: 135 },
		},
		options: [
			{ id: "a", text: "Richtung Nordosten (NE)", correct: false },
			{ id: "b", text: "Richtung Südosten (SE)", correct: true },
			{ id: "c", text: "Richtung Südwesten (SW)", correct: false },
			{ id: "d", text: "Richtung Nordwesten (NW)", correct: false },
		],
		explanation:
			"135° liegt im zweiten Quadranten (von 90° bis 180°), genau zwischen Osten und Süden, also Südosten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-022",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Wie liest du auf der Karte den Kurs zwischen zwei Punkten ab?",
		options: [
			{
				id: "a",
				text: "Du misst die Entfernung mit dem Stechzirkel und liest sie auf der Breitenskala ab",
				correct: false,
			},
			{
				id: "b",
				text: "Du legst ein Kursdreieck an die Kurslinie, schiebst es mit dem anderen bis zum Mittelpunkt der Rose und liest den Winkel am Rand der Rose ab",
				correct: true,
			},
			{
				id: "c",
				text: "Du liest ihn auf der Skala der geografischen Länge ab",
				correct: false,
			},
			{
				id: "d",
				text: "Der Kurs lässt sich nicht von der Karte ablesen, nur vom Kompass",
				correct: false,
			},
		],
		explanation:
			"Mit den zwei Kursdreiecken wird die Kurslinie parallel zur nächsten Kompassrose verschoben. Am Rand der Rose liest du den Winkel in Grad ab.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-023",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Was bedeuten die Ausdrücke „Nordwind“ und „nördliche Strömung“?",
		options: [
			{ id: "a", text: "Beide kommen aus Norden", correct: false },
			{ id: "b", text: "Beide gehen nach Norden", correct: false },
			{
				id: "c",
				text: "Der Wind weht aus Norden, die Strömung setzt nach Norden",
				correct: true,
			},
			{
				id: "d",
				text: "Der Wind weht nach Norden, die Strömung kommt aus Norden",
				correct: false,
			},
		],
		explanation:
			"Ein Wind wird nach der Richtung benannt, aus der er kommt, eine Strömung nach der Richtung, in die sie setzt. Deshalb unterscheidet sich derselbe Name um 180°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-024",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Was ist eine Peilung (azimut)?",
		options: [
			{
				id: "a",
				text: "Der Winkel von Norden bis zur Richtung zu einem Objekt, im Uhrzeigersinn gemessen",
				correct: true,
			},
			{ id: "b", text: "Der Winkel zwischen Bug und Heck", correct: false },
			{ id: "c", text: "Die Höhe eines Objekts über dem Meer", correct: false },
			{
				id: "d",
				text: "Der Unterschied zwischen rechtweisendem Kurs und Kompasskurs",
				correct: false,
			},
		],
		explanation:
			"Eine Peilung (azimut) ist die Richtung zu einem Objekt (Leuchtturm, Landspitze, Kirche), von Norden aus gesehen. Der Kurs (kurs) ist die Richtung deines Bugs (pramac).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-025",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Du fährst Kurs 090° (nach Osten) und ein starker Wind weht aus Norden. Was passiert, wenn du nichts korrigierst?",
		options: [
			{ id: "a", text: "Der Wind treibt dich nach Süden ab", correct: true },
			{ id: "b", text: "Der Wind treibt dich nach Norden ab", correct: false },
			{ id: "c", text: "Du wirst nur langsamer", correct: false },
			{ id: "d", text: "Du wirst nur schneller", correct: false },
		],
		explanation:
			"Wind von der Seite drückt das Boot (brodica) zur Seite, in die Richtung, in die er weht. Ein Nordwind weht nach Süden, also treibt er dich südlich der Kurslinie ab.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-026",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Von Punkt A nach Punkt B fährst du Kurs 045°. Mit welchem Kurs fährst du von B nach A zurück?",
		options: [
			{ id: "a", text: "135°", correct: false },
			{ id: "b", text: "225°", correct: true },
			{ id: "c", text: "315°", correct: false },
			{ id: "d", text: "045°", correct: false },
		],
		explanation:
			"Der Gegenkurs (povratni kurs) ist der entgegengesetzte Kurs und unterscheidet sich um 180°: 45 + 180 = 225°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-027",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Was ist die Missweisung (varijacija)?",
		options: [
			{
				id: "a",
				text: "Die Ablenkung der Kompassnadel durch den Erdmagnetismus, der Unterschied zwischen rechtweisendem und magnetischem Norden",
				correct: true,
			},
			{
				id: "b",
				text: "Die Ablenkung der Kompassnadel durch Eisen und Elektrik am Boot selbst",
				correct: false,
			},
			{
				id: "c",
				text: "Ein Fehler durch das Schaukeln des Bootes",
				correct: false,
			},
			{
				id: "d",
				text: "Der Unterschied zwischen Kurs und Peilung",
				correct: false,
			},
		],
		explanation:
			"Die Missweisung (varijacija) kommt von der Erde: Der magnetische Norden liegt nicht am selben Ort wie der rechtweisende (geografische) Norden. Sie steht bei der Kompassrose auf der Karte.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-028",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Was verursacht die Deviation (devijacija) des Kompasses?",
		options: [
			{ id: "a", text: "Das Magnetfeld der Erde", correct: false },
			{
				id: "b",
				text: "Der Magnetismus des Bootes selbst (Motor, Eisen, Elektrik)",
				correct: true,
			},
			{ id: "c", text: "Meeresströmungen", correct: false },
			{
				id: "d",
				text: "Die Temperatur der Flüssigkeit im Kompasskessel",
				correct: false,
			},
		],
		explanation:
			"Die Deviation (devijacija) ist eine Ablenkung durch magnetische Massen und elektrische Ströme an Bord. Sie ändert sich mit dem Kurs, deshalb wird für das Schiff eine Deviationstabelle (tablica devijacije) angelegt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-029",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt:
			"Der rechtweisende Kurs von der Karte ist 090°. Die Missweisung beträgt +3° (östlich), die Deviation auf diesem Kurs -2° (westlich). Welchen Kompasskurs steuerst du?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "085°", correct: false },
			{ id: "b", text: "089°", correct: true },
			{ id: "c", text: "091°", correct: false },
			{ id: "d", text: "095°", correct: false },
		],
		explanation:
			"Vom rechtweisenden Kurs (pravi kurs) ziehst du die Missweisung (varijacija) ab: 90 - 3 = 87° (missweisend). Dann ziehst du die Deviation (devijacija) ab: 87 - (-2) = 89° (Kompasskurs).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-030",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "true-false",
		prompt: "Die Deviation des Kompasses ist auf allen Kursen gleich.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Wenn das Schiff dreht, ändert sich die Lage seiner magnetischen Massen zur Nadel, und damit ändert sich auch die Deviation (devijacija). Deshalb enthält die Deviationstabelle für jeden Kurs einen Wert.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-031",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "multi",
		prompt:
			"Welche Gegenstände darfst du nicht neben dem Magnetkompass liegen lassen? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "Handy", correct: true },
			{
				id: "b",
				text: "Stahlwerkzeug (Schraubenschlüssel, Schraubendreher)",
				correct: true,
			},
			{ id: "c", text: "Eine Plastikflasche mit Wasser", correct: false },
			{ id: "d", text: "Ein Baumwollhandtuch", correct: false },
		],
		explanation:
			"Eisen, Magnete und Elektronik (die Lautsprecher im Handy) lenken die Nadel ab und erzeugen zusätzliche Deviation. Kunststoff und Stoff beeinflussen den Kompass nicht.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-032",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Du hast gleichzeitig Peilungen (azimut) zu zwei bekannten Objekten gemessen, die in der Karte eingetragen sind. Wo ist deine Position?",
		options: [
			{ id: "a", text: "Im Schnittpunkt der beiden Peillinien", correct: true },
			{
				id: "b",
				text: "In der Mitte zwischen den beiden Objekten",
				correct: false,
			},
			{ id: "c", text: "Am näheren Objekt", correct: false },
			{
				id: "d",
				text: "Auf der Kurslinie, eine Meile von der Küste entfernt",
				correct: false,
			},
		],
		explanation:
			"Jede Peillinie ist eine Linie, auf der du dich befindest. Das Boot (brodica) liegt nur in ihrem Schnittpunkt gleichzeitig auf beiden Linien.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-033",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Ein Leuchtturm liegt um 10:00 Uhr unter einem Winkel von 45° zum Bug, um 10:30 Uhr genau querab (90°). Du fährst 8 Knoten. Wie weit bist du um 10:30 Uhr vom Leuchtturm entfernt?",
		options: [
			{ id: "a", text: "2 Seemeilen", correct: false },
			{ id: "b", text: "4 Seemeilen", correct: true },
			{ id: "c", text: "8 Seemeilen", correct: false },
			{ id: "d", text: "Ohne Radar nicht bestimmbar", correct: false },
		],
		explanation:
			"Nach der Regel 45° und 90° ist die Strecke zwischen den beiden Beobachtungen gleich der Entfernung vom Objekt, wenn es querab liegt. In einer halben Stunde bei 8 Knoten legst du 4 Seemeilen zurück.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-034",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt: "Woraus ergibt sich der Koppelort?",
		options: [
			{ id: "a", text: "Aus zwei gleichzeitigen Peilungen", correct: false },
			{
				id: "b",
				text: "Aus bekanntem Kurs, bekannter Geschwindigkeit und der seit dem letzten sicheren Ort vergangenen Zeit",
				correct: true,
			},
			{ id: "c", text: "Nur aus einem GPS-Gerät", correct: false },
			{
				id: "d",
				text: "Aus der Tiefe, die das Echolot anzeigt",
				correct: false,
			},
		],
		explanation:
			"Der Koppelort (zbrojena pozicija) ist eine Rechnung: Vom letzten sicheren Punkt trägst du Kurs und Entfernung (Geschwindigkeit mal Zeit) ein. Berücksichtigst du auch Wind und Strömung, erhältst du den Besteckort (procijenjena pozicija).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-035",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "true-false",
		prompt:
			"Eine Peilung (azimut), die du mit dem Magnetkompass gemessen hast, darfst du sofort ohne Berichtigung in die Karte eintragen.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Die Karte ist nach dem rechtweisenden Norden ausgerichtet. Die Kompasspeilung berichtigst du zuerst um Deviation und Missweisung, erst dann zeichnest du sie ein.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-036",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt: "Wie bestimmt das Echolot (dubinomjer, ehosonder) die Tiefe?",
		options: [
			{
				id: "a",
				text: "Es misst den Wasserdruck am Boden des Bootes",
				correct: false,
			},
			{
				id: "b",
				text: "Es sendet einen Ultraschallimpuls und misst die Zeit, bis das Echo vom Grund zurückkehrt",
				correct: true,
			},
			{ id: "c", text: "Es liest die Tiefe von Satelliten ab", correct: false },
			{
				id: "d",
				text: "Es lässt an einer Leine ein Gewicht hinab",
				correct: false,
			},
		],
		explanation:
			"Das Gerät misst die Laufzeit des Impulses zum Grund und zurück, teilt sie durch zwei und multipliziert mit der Schallgeschwindigkeit im Wasser (etwa 1500 m/s). Es zeigt die Tiefe unter dem Kiel oder unter dem Geber an.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-037",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"Die Meeresströmung läuft dir mit 2 Knoten von vorn entgegen. Die Logge, die die Fahrt durchs Wasser misst, zeigt 6 Knoten. Welche Fahrt über Grund zeigt das GPS?",
		options: [
			{ id: "a", text: "4 Knoten", correct: true },
			{ id: "b", text: "6 Knoten", correct: false },
			{ id: "c", text: "8 Knoten", correct: false },
			{ id: "d", text: "2 Knoten", correct: false },
		],
		explanation:
			"Eine Strömung von vorn zieht ihre Geschwindigkeit ab: 6 - 2 = 4 Knoten über Grund. Die Logge, die die Fahrt durchs Wasser misst, sieht die Strömung nicht, das GPS sieht sie.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-038",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"In welcher Veröffentlichung suchst du die Beschreibung eines Hafens, Ankerplätze, Einfahrtshinweise und wo man tanken kann?",
		options: [
			{ id: "a", text: "Im Segelhandbuch (Peljar)", correct: true },
			{
				id: "b",
				text: "In den Gezeitentafeln (Tablice morskih mijena)",
				correct: false,
			},
			{
				id: "c",
				text: "Im Nautischen Funkdienst (Radio-služba)",
				correct: false,
			},
			{
				id: "d",
				text: "Im Katalog der Seekarten (Katalog pomorskih karata)",
				correct: false,
			},
		],
		explanation:
			"Das Segelhandbuch (Peljar; zum Beispiel Peljar Jadranskog mora, das Handbuch für die Adria, oder Peljar za male brodove, das Handbuch für kleine Schiffe) ist ein Führer durch Häfen, Buchten, Kanäle und Ankerplätze mit Hinweisen für die Fahrt und die Versorgung.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-039",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"Wo findest du Höhe, Tragweite, Farbe und Sektoren eines Leuchtturms?",
		options: [
			{
				id: "a",
				text: "Im Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu)",
				correct: true,
			},
			{
				id: "b",
				text: "In den Nachrichten für Seefahrer (Oglasi za pomorce)",
				correct: false,
			},
			{
				id: "c",
				text: "Im Nautischen Funkdienst (Radio-služba)",
				correct: false,
			},
			{
				id: "d",
				text: "In den Gezeitentafeln (Tablice morskih mijena)",
				correct: false,
			},
		],
		explanation:
			"Das Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu) enthält zu jedem Licht die Nummer, die Position, die Höhe, die Farbe, die Periode, die Tragweite, die Sektoren und das Nebelsignal, falls es eines hat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-040",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"Wofür sind die Nachrichten für Seefahrer (Oglasi za pomorce, OZP) da?",
		options: [
			{
				id: "a",
				text: "Für Verkauf und Vermietung von Booten",
				correct: false,
			},
			{
				id: "b",
				text: "Zum Berichtigen von Karten und Handbüchern, zum Beispiel neues oder gelöschtes Licht, neue Tonne",
				correct: true,
			},
			{
				id: "c",
				text: "Für die Wettervorhersage für die Adria",
				correct: false,
			},
			{
				id: "d",
				text: "Für die Liste der Prüfungstermine bei den Hafenkapitanaten (lučke kapetanije)",
				correct: false,
			},
		],
		explanation:
			"Die OZP erscheinen regelmäßig (monatlich) und melden Änderungen: neue oder gelöschte Lichter, Anlagen, Tonnen, Wellenbrecher. Berichtigungen können vorübergehend oder dauerhaft sein.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-041",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Was bedeuten auf einer Seekarte die Zahlen im Meer?",
		options: [
			{ id: "a", text: "Meerestiefen", correct: true },
			{ id: "b", text: "Wellenhöhen", correct: false },
			{ id: "c", text: "Entfernungen in Seemeilen", correct: false },
			{ id: "d", text: "Die Stärke der Meeresströmung", correct: false },
		],
		explanation:
			"Die Zahlen im Meer sind Tiefen, die Zahlen an Land sind Höhen. Neben den Tiefen stehen oft Buchstaben, die angeben, wie der Grund beschaffen ist.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-042",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"In welcher Einheit sind die Tiefen auf der Karte angegeben, und wo prüfst du das?",
		options: [
			{
				id: "a",
				text: "In Metern, das steht im Kopf der Karte",
				correct: true,
			},
			{
				id: "b",
				text: "In Seemeilen, das steht im Kopf der Karte",
				correct: false,
			},
			{
				id: "c",
				text: "In Metern, das steht neben jeder Zahl",
				correct: false,
			},
			{
				id: "d",
				text: "In Fuß, das steht auf der Skala der geografischen Breite",
				correct: false,
			},
		],
		explanation:
			"Tiefen sind in Metern angegeben, und die Einheit steht im Kopf der Karte, neben dem Titel. Prüfe vor dem Lesen der Tiefen immer den Kartenkopf.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
