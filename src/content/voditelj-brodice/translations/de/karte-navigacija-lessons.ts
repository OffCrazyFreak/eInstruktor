import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "pomorska-karta",
		area: "karte-navigacija",
		order: 1,
		title: "Die Seekarte",
		summary:
			"Was eine Seekarte ist und wie du Maßstab, Farben, Tiefen und die Art des Meeresgrundes liest.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Eine Seekarte ist ein Bild des Meeres von oben. Auf ihr siehst du Küste, Tiefen, Gefahren, Leuchtfeuer und Zeichen.\n\nIn Kroatien gibt das **Hydrographische Institut der Republik Kroatien (Hrvatski hidrografski institut, HHI)** in Split die Karten heraus. Die Karten haben die **Mercator-Projektion**: Meridiane und Breitenparallelen sind gerade Linien im rechten Winkel, deshalb zeichnest du einen gleichbleibenden Kurs als gerade Linie.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Der **Maßstab** sagt, wie stark die Wirklichkeit verkleinert ist. Bei 1:200 000 ist ein Millimeter auf der Karte 200 000 mm, das sind 200 m in der Natur.\n\nJe kleiner die Zahl hinter dem Doppelpunkt, desto **größer der Maßstab** der Karte: Sie zeigt ein kleineres Gebiet, hat aber mehr Details. Vom kleinsten zum größten Maßstab sind das Generalkarten, Segelkarten, Küstenkarten und Hafenpläne (planovi).",
			},
			{
				type: "example",
				level: "common",
				title: "Welche Karte nimmst du?",
				markdown:
					"Für die Überfahrt durch einen Kanal reicht eine Küstenkarte, z. B. 1:100 000. Für die Einfahrt in einen unbekannten Hafen nimm einen Plan, z. B. 1:10 000, denn darauf siehst du jede Mole und jede Untiefe.\n\nDie Abkürzung **V pl** bedeutet „siehe Plan“ (vidi plan): Für diese Stelle gibt es eine detailliertere Darstellung.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-scale",
				caption:
					"Tippe auf einen Maßstab und sieh, wie viel 1 cm auf der Karte entspricht.",
				props: { scale: "100000" },
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption:
					"Beispielkarte: Tippe auf einen Teil und sieh, was er bedeutet",
				props: { view: "colours" },
			},
			{
				type: "table",
				level: "common",
				caption: "Farben und Zahlen auf der Karte",
				columns: ["Was du siehst", "Was es bedeutet"],
				rows: [
					["Gelbe Fläche", "Land"],
					["Blaues Meer", "Flacheres Wasser"],
					["Weißes Meer", "Tieferes Wasser"],
					[
						"Gepunkteter Kreis mit kleinem Kreuz",
						"Unterwasserfelsen unbekannter Tiefe, gefährlich für die Schifffahrt",
					],
					["Zahl im Meer", "Tiefe in Metern"],
					["Zahl an Land", "Höhe über dem Meer in Metern"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Buchstaben neben den Tiefen: Grundart",
				props: { view: "bottom" },
			},
			{
				type: "table",
				level: "common",
				caption: "Buchstaben im Meer: Grundart",
				columns: ["Buchstabe", "Meeresgrund"],
				rows: [
					["M", "Schlick (mulj)"],
					["P", "Sand (pijesak)"],
					["Š", "Kies (šljunak)"],
					["K", "Steine (kamen)"],
					["Šk", "Muscheln (školjke)"],
					["Kor", "Korallen (koralji)"],
					["T", "Seegras (trava)"],
					["Hr", "Klippe (hrid)"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Wo genau das Blau endet, hängt von der Karte ab: meistens an der 10-m-Tiefenlinie, auf manchen Karten an der 20-m-Linie. Lies deshalb immer die Tiefenzahlen und nicht nur die Farbe.\n\nDie Buchstaben für die Grundart sind kroatisch. Auf internationalen Karten bedeutet P Kiesel, und Sand ist S. Hr ist eine Klippe, ein herausragender Fels, und keine Grundart.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Eine Karte, die nicht nach den **Nachrichten für Seefahrer (Oglasi za pomorce, OZP)** berichtigt ist, ist für die Navigation nicht zuverlässig. Ein neues Leuchtfeuer, eine neue Tonne oder ein neues Kabel gibt es auf der alten Karte nicht.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kleinere Zahl hinter 1: bedeutet eine Karte mit größerem Maßstab und mehr Details.",
					"Zahlen im Meer sind Tiefen, Zahlen an Land sind Höhen, beides in Metern. Die Einheit der Tiefen steht im Kartenkopf.",
					"Zum Ankern sind Schlick (M) und Sand (P) am besten, Steine (K) am schlechtesten.",
					"Halte die Karte immer nach den OZP berichtigt.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-002" },
			{ type: "check", level: "common", questionId: "karte-navigacija-005" },
		],
		cheatSheet: [
			"Die Karten gibt der HHI Split heraus, Mercator-Projektion.",
			"1:200 000 bedeutet 1 mm auf der Karte = 200 m in der Natur.",
			"Blau flach, weiß tiefer, gepunkteter Kreis mit Kreuz gefährlicher Unterwasserfelsen.",
			"M Schlick, P Sand, Š Kies, K Steine, Šk Muscheln, Hr Klippe.",
			"Eine nicht berichtigte Karte ist nichts für die Navigation (Berichtigungen aus den OZP).",
		],
		source: "original",
	},
	{
		slug: "znakovi-na-karti",
		area: "karte-navigacija",
		order: 2,
		title: "Zeichen auf der Karte",
		summary:
			"Kabel, Rohrleitungen, Ankerplätze und Ankerverbote auf der Karte und an der Küste.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Auf dem Meeresgrund liegen Kabel (Strom, Telefon) und Rohrleitungen (Wasser, Gas, Abwasser). Ein Anker (sidro) kann sie verhaken und durchtrennen, und du kannst deinen Anker verlieren.\n\nDeshalb zeigt die Karte, wo sie liegen und wo du ankern darfst und wo nicht.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption:
					"Beispielkarte: Tippe auf ein Zeichen und sieh, was es bedeutet",
				props: { view: "symbols" },
			},
			{
				type: "table",
				level: "common",
				caption: "Zeichen, die du erkennen musst",
				columns: ["Zeichen", "Bedeutung"],
				rows: [
					["Geschlängelte purpurrote (magenta) Linie", "Unterwasserkabel"],
					[
						"Gestrichelte Magentalinie mit Aufschrift (z. B. Oil, Gas)",
						"Unterwasser-Rohrleitung",
					],
					[
						"Durchgestrichener Anker im gestrichelten Gebiet",
						"Ankern verboten",
					],
					["Schwarzer aufrechter Anker", "Ankerplatz"],
					[
						"Anker und Flammenzeichen im gestrichelten Rahmen, magenta",
						"Ankerplatz für Schiffe (brodovi) mit gefährlicher Ladung",
					],
					["Anker im gestrichelten Rahmen, ohne Flamme", "Ankerplatz (Gebiet)"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Auch an der Küste gibt es ein Zeichen. Dort, wo ein Unterwasserkabel, eine Rohrleitung oder ein Auslass ins Meer führt, steht eine **weiße Tafel mit einem schwarzen, auf dem Kopf stehenden Anker**. Sie ist vom Meer aus zu sehen und bedeutet: Hier nicht ankern und nicht am Ufer festmachen.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Weitere Zeichen** auf der Karte: **Marina** (Segelboot im Kreis), **Lotsenstation** (pilotska ili peljarska stanica; Kreis mit senkrechtem Strich), Ankerplatz für große und für kleine Schiffe, Festmachetonne, Hafenkapitanat (lučka kapetanija), Zollamt, Tankstelle, getrennte Verkehrswege und die Grenze eines Fischereigebiets oder Sperrgebiets.\n\nInternationale Zeichen (INT 1): Marina F 11.1, Lotsenübernahmestelle T 1.1, Ankerplatz N 12.1, Ankerverbot N 20.\n\nÜber Kabeln und Rohrleitungen ist das Ankern verboten.",
			},
			{
				type: "example",
				level: "common",
				title: "Situation in der Bucht",
				markdown:
					"Du fährst in eine Bucht ein und siehst auf einem Kap eine weiße Tafel mit einem auf dem Kopf stehenden Anker. Auf der Karte verläuft eine geschlängelte Magentalinie durch die Bucht. Ankere abseits dieser Linie, im Teil der Bucht ohne Anlagen.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Über Kabeln und Rohrleitungen sind Ankern und Schleppnetzfischen (koćarenje) verboten.",
					"Ein auf dem Kopf stehender Anker auf einer weißen Tafel und ein durchgestrichener Anker auf der Karte bedeuten Ankerverbot.",
					"Ein schwarzer aufrechter Anker auf der Karte ist ein Ankerplatz.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-010" },
		],
		cheatSheet: [
			"Geschlängelte Magentalinie: Kabel. Gestrichelte Magentalinie mit Aufschrift: Rohrleitung.",
			"Über Anlagen: Ankern und Schleppnetzfischen verboten.",
			"Weiße Tafel mit schwarzem, auf dem Kopf stehendem Anker an der Küste: nicht ankern.",
			"Schwarzer Anker Ankerplatz, durchgestrichen Verbot, Anker mit Flamme im Rahmen gefährliche Ladung.",
			"Marina: Segelboot im Kreis. Lotsenstation: Kreis mit senkrechtem Strich.",
		],
		source: "original",
	},
	{
		slug: "koordinate-i-udaljenost",
		area: "karte-navigacija",
		order: 3,
		title: "Koordinaten, Entfernung und Geschwindigkeit",
		summary:
			"Geografische Breite und Länge, Seemeile, Messen mit dem Stechzirkel und Berechnen der Geschwindigkeit.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Jeden Punkt auf dem Meer beschreiben zwei Zahlen.\n\nDie **geografische Breite** sagt, wie weit du nördlich oder südlich vom Äquator bist (0° bis 90°, N oder S). Die **geografische Länge** sagt, wie weit du östlich oder westlich von Greenwich bist (0° bis 180°, E oder W).\n\nIn der Adria ist die Breite immer N und die Länge immer E.",
			},
			{
				type: "example",
				level: "common",
				title: "So schreibst du eine Position",
				markdown:
					"43° 25,6' N, 16° 38,7' E\n\nZuerst die Breite, dann die Länge. Ein Grad hat 60 Minuten, und die Minuten schreiben wir mit einer Dezimalstelle (Zehntelminuten).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Die Karte ist mit Norden nach oben ausgerichtet. Die **Breitenskala** steht am linken und rechten Rand, die **Längenskala** am oberen und unteren Rand.\n\nDie Entfernung wird in **Seemeilen (nautičke milje, NM)** gemessen. Eine Seemeile ist eine Breitenminute.",
			},
			{
				type: "table",
				level: "common",
				caption: "Einheiten in der Navigation",
				columns: ["Einheit", "Wert"],
				rows: [
					["1 Seemeile", "1852 m = 1 Breitenminute"],
					["1 Kabellänge", "ein Zehntel einer Seemeile, etwa 185 m"],
					["1 Knoten (čvor)", "1 Seemeile pro Stunde"],
					["Tiefe und Höhe", "in Metern"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Die Entfernung messen:** Du setzt einen Schenkel des Stechzirkels auf den Startpunkt, den anderen auf den Zielpunkt. Du änderst den Abstand nicht und überträgst den Zirkel auf die **Breitenskala**, etwa auf die Höhe deiner Route. Du liest Seemeilen und Kabellängen ab.\n\nAuf der Längenskala misst du nie eine Entfernung: Eine Längenminute ist kürzer als eine Seemeile.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-dividers",
				caption: "Der Stechzirkel: von der Route zur Breitenskala",
			},
			{
				type: "example",
				level: "common",
				title: "Geschwindigkeit, Strecke und Zeit",
				markdown:
					"Strecke = Geschwindigkeit x Zeit.\n\n- 20 NM in 4 Stunden: Die Geschwindigkeit ist 20 / 4 = **5 Knoten**.\n- 12 NM bei 4 Knoten: Die Zeit ist 12 / 4 = **3 Stunden**.\n- 3 Stunden bei 7 Knoten: Die Strecke ist 3 x 7 = **21 NM**.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"1 NM = 1852 m = 1 Breitenminute = 10 Kabellängen.",
					"Die Entfernung liest du an der seitlichen Breitenskala ab, nie an der Längenskala.",
					"Ein Knoten ist eine Seemeile pro Stunde.",
					"Position: zuerst die Breite (N), dann die Länge (E).",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-014" },
			{ type: "check", level: "common", questionId: "karte-navigacija-017" },
		],
		cheatSheet: [
			"Breite N/S vom Äquator, Länge E/W von Greenwich.",
			"1 NM = 1852 m = 1' Breite = 10 Kabellängen.",
			"Stechzirkel auf die Breitenskala (linker oder rechter Rand).",
			"Geschwindigkeit = Strecke / Zeit, in Knoten.",
		],
		source: "original",
	},
	{
		slug: "kurs-i-azimut",
		area: "karte-navigacija",
		order: 4,
		title: "Kurs, Peilung und Kompassrose",
		summary:
			"Wie du Kurs und Peilung auf der Karte abliest und warum Wind und Strom die Richtung umgekehrt benennen.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Der **Kurs** ist der Winkel zwischen der Nordrichtung (Meridian) und dem Bug (pramac) des Boots (brodica). Die **Peilung (azimut)** ist der Winkel zwischen der Nordrichtung und der Richtung zu einem Objekt, z. B. einem Leuchtturm.\n\nBeide werden von 0° bis 360° im Uhrzeigersinn gezählt.",
			},
			{
				type: "table",
				level: "common",
				caption: "Hauptrichtungen und Quadranten",
				columns: ["Winkel", "Richtung", "Quadrant"],
				rows: [
					["0° (360°)", "Norden (N)", "I: von 0° bis 90°"],
					["90°", "Osten (E)", "II: von 90° bis 180°"],
					["180°", "Süden (S)", "III: von 180° bis 270°"],
					["270°", "Westen (W)", "IV: von 270° bis 360°"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "compass-course-calculator",
				caption: "Bewege den Bug und sieh, wie sich Kurs und Quadrant ändern.",
				props: { mode: "course" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Den Kurs liest du auf der Karte mit zwei Kursdreiecken ab.** Mit dem ersten deckst du die Kurslinie vom Start- zum Zielpunkt ab. Mit dem zweiten schiebst du es, ohne es zu drehen, bis die Kante durch den Mittelpunkt der nächsten Rose geht. Am Rand der Rose liest du den Winkel ab.\n\nUm keinen Fehler von 180° zu machen, stell dir den Bug im Mittelpunkt der Rose vor, gerichtet dorthin, wohin du fährst.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-triangles",
				caption:
					"Schiebe das erste Dreieck am zweiten entlang, ohne zu drehen, bis zum Mittelpunkt der Rose.",
				props: { course: 70 },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Der **Wind** wird nach der Richtung benannt, **aus der er weht**, der **Strom** (die Meeresströmung) nach der Richtung, **in die er setzt**. Nordwind kommt aus Norden, und ein nördlicher Strom setzt nach Norden.\n\nWind oder Strom auf den Bug bremsen dich, aufs Heck (krma) beschleunigen sie dich, und von der Bordseite (bok) treiben sie dich seitlich ab.",
			},
			{
				type: "visual",
				level: "common",
				visual: "wind-current-arrows",
				caption:
					"Probiere die Richtungen aus: Der Wind wird danach benannt, woher er weht, der Strom danach, wohin er setzt.",
				props: { wind: "N", current: "N" },
			},
			{
				type: "example",
				level: "common",
				title: "Gegenkurs",
				markdown:
					"Zur Insel fährst du Kurs 070°. Zurück fährst du in die Gegenrichtung: 70 + 180 = **250°**. Ist die Summe größer als 360, ziehst du 360 ab.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kurs: vom Norden bis zum Bug. Peilung: vom Norden bis zum Objekt.",
					"0° N, 90° E, 180° S, 270° W, im Uhrzeigersinn.",
					"Wind: woher er weht. Strom: wohin er setzt.",
					"Gegenkurs: 180° addieren oder abziehen.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-021" },
			{ type: "check", level: "common", questionId: "karte-navigacija-023" },
		],
		cheatSheet: [
			"Kurs und Peilung: 0° bis 360° von Norden, im Uhrzeigersinn.",
			"Kurs von der Karte: zwei Kursdreiecke bis zum Mittelpunkt der Rose.",
			"Der Wind wird nach der Herkunft benannt, der Strom nach der Richtung, in die er setzt (Unterschied 180°).",
			"Wind von der Seite treibt ab, auf den Bug bremst er, aufs Heck beschleunigt er.",
		],
		source: "original",
	},
	{
		slug: "magnetski-kompas",
		area: "karte-navigacija",
		order: 5,
		title: "Der Magnetkompass",
		summary:
			"Teile des Kompasses, Missweisung, Deviation und die Umrechnung des rechtweisenden Kurses in den Kompasskurs.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Mit dem Magnetkompass hältst du den Kurs. In einem **Kessel** aus nichtmagnetischem Material schwimmt in einer Flüssigkeit (destilliertes Wasser und Alkohol) die Rose mit Magnetstäbchen, die 0° nach Kompassnord ausrichten.\n\nDer Kessel hängt in einer **kardanischen Aufhängung**, deshalb bleibt die Rose waagerecht, wenn das Boot (brodica) schaukelt. Am Kessel sitzt der **Steuerstrich**, ein kleiner Strich, unter dem du den Kurs abliest. Der Kompass hat eine Beleuchtung für die Nacht und eine Schutzhaube.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Der Kompass zeigt nicht genau den geografischen Norden der Karte. Es gibt zwei Fehler:\n\n- **Missweisung (varijacija)** kommt von der Erde: Der magnetische und der geografische Norden liegen nicht am selben Ort. Betrag und jährliche Änderung stehen an der Rose in der Karte.\n- **Deviation (devijacija)** kommt vom Boot selbst: Motor, Eisen, Elektrik. Sie ändert sich mit dem Kurs, deshalb gibt es für jedes Schiff (brod) eine **Deviationstabelle**.\n\nEin Fehler nach Osten (E) ist plus, nach Westen (W) minus.",
			},
			{
				type: "table",
				level: "B",
				caption: "Drei Kurse",
				columns: ["Kurs", "Bezieht sich auf"],
				rows: [
					[
						"Rechtweisender Kurs (pravi kurs, Kp)",
						"geografischer Norden, du zeichnest ihn in der Karte ein",
					],
					[
						"Missweisender Kurs (magnetski kurs, Km)",
						"magnetischer Norden: Kp ohne Missweisung",
					],
					[
						"Kompasskurs (kompasni kurs, Kk)",
						"das, was du am Kompass hältst: Km ohne Deviation",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Von der Karte zum Kompass",
				markdown:
					"Kp = 120°, Missweisung +4° (E), Deviation +1° (E).\n\n1. Km = Kp - Missweisung = 120 - 4 = **116°**\n2. Kk = Km - Deviation = 116 - 1 = **115°**\n\nUmgekehrt, vom Kompass zur Karte, addierst du: Kp = Kk + Deviation + Missweisung.",
			},
			{
				type: "visual",
				level: "B",
				visual: "compass-course-calculator",
				caption:
					"Ändere Missweisung und Deviation und beobachte, wie sich der Kompasskurs ändert.",
				props: {
					mode: "variation-deviation",
					trueCourse: 90,
					variation: 3,
					deviation: -2,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Lass in der Nähe des Kompasses kein Handy, keine Lautsprecher, kein Werkzeug und kein anderes Eisen liegen. Jeder solche Gegenstand erzeugt eine neue Deviation, die die Tabelle nicht kennt.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Missweisung: Magnetismus der Erde, steht an der Rose in der Karte.",
					"Deviation: Magnetismus des Schiffs, ändert sich mit dem Kurs.",
					"Osten plus, Westen minus.",
					"Von der Karte zum Kompass ziehst du ab, vom Kompass zur Karte addierst du.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-029" },
			{ type: "check", level: "B", questionId: "karte-navigacija-028" },
		],
		cheatSheet: [
			"Kessel nichtmagnetisch, kardanische Aufhängung, Steuerstrich, Beleuchtung.",
			"Missweisung von der Erde, Deviation vom Schiff.",
			"Kp = Kk + Deviation + Missweisung (E plus, W minus).",
			"Handy und Eisen weg vom Kompass.",
		],
		source: "original",
	},
	{
		slug: "odredivanje-pozicije",
		area: "karte-navigacija",
		order: 6,
		title: "Positionsbestimmung",
		summary:
			"Position aus zwei Peilungen, Peilung und Entfernung, die 45°-und-90°-Regel, Koppelort und Besteckort.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Nahe der Küste bekommst du die Position aus Objekten, die du siehst und die in der Karte eingezeichnet sind: Leuchtturm, Kap, Kirchturm.\n\n**Kreuzpeilung (istovremeno opažanje):** Du misst zur gleichen Zeit die Peilungen (azimuti) zu zwei oder mehr Objekten. Jede Peilung zeichnest du als Linie vom Objekt aus ein. Wo sich die Linien schneiden, bist du.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Zwei Peilungen, ein Schnittpunkt.",
				props: { mode: "fix" },
			},
			{
				type: "remember",
				level: "B",
				title: "Damit die Position stimmt",
				items: [
					"Korrigiere eine Kompasspeilung zuerst um Deviation und Missweisung, dann zeichne sie ein.",
					"Wähle Objekte, deren Linien sich möglichst nah am rechten Winkel schneiden.",
					"Mit drei Peilungen bekommst du ein kleines Dreieck, und die Position liegt darin.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Peilung und Entfernung:** Wenn du ein Radar hast, genügt ein bekanntes Objekt. Das Radar liefert die Entfernung, der Kompass oder das Radar die Peilung. Das ist die schnellste Methode.\n\n**Beobachtung im zeitlichen Abstand:** Siehst du nur ein Objekt, misst du es zweimal und nutzt die Strecke, die du dazwischen zurücklegst.",
			},
			{
				type: "example",
				level: "B",
				title: "Die 45°-und-90°-Regel (Vierstrich-Peilung)",
				markdown:
					"Der Leuchtturm liegt um 14:00 Uhr im Winkel von 45° zum Bug (pramac). Um 14:20 Uhr liegt er genau querab (po boku), also bei 90°. Du fährst 9 Knoten.\n\nIn 20 Minuten, einer Drittelstunde, legst du 9 x 1/3 = 3 NM zurück. So weit bist du vom Leuchtturm entfernt, wenn er querab liegt: **3 NM**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Bewege das Boot (brodica) von 45° bis 90°.",
				props: { mode: "rule" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Koppelort (zbrojena pozicija):** Von der letzten sicheren Position zeichnest du Kurs und zurückgelegte Strecke (Geschwindigkeit x Zeit) ein. Der **Besteckort (procijenjena pozicija)** ist der Koppelort, berichtigt um Wind und Strom.\n\nDas GPS gibt dir die Position direkt, aber den Koppelort musst du berechnen können, wenn das GPS ausfällt.",
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-033" },
		],
		cheatSheet: [
			"Zwei gleichzeitige Peilungen: Position im Schnittpunkt.",
			"Radar: Peilung und Entfernung zu einem Objekt.",
			"45° und dann 90°: zurückgelegte Strecke = Entfernung querab.",
			"Koppelort: Kurs, Geschwindigkeit, Zeit. Besteckort: plus Wind und Strom.",
		],
		source: "original",
	},
	{
		slug: "elektronicka-pomagala",
		area: "karte-navigacija",
		order: 7,
		title: "Elektronische Hilfsmittel",
		summary: "Radar, Echolot, Logge, GPS und elektronische Karten.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Was welches Gerät macht",
				columns: ["Gerät", "Wie es arbeitet", "Was es dir gibt"],
				rows: [
					[
						"Radar",
						"sendet Radiowellen aus und fängt das Echo auf",
						"ein Bild von Küste und Fahrzeugen, Peilung (azimut) und Entfernung, auch bei Nebel und in der Nacht",
					],
					[
						"Echolot",
						"Ultraschallimpuls zum Grund und zurück",
						"die Tiefe unter dem Geber",
					],
					[
						"Logge (Geschwindigkeitsmesser)",
						"misst den Wasserfluss am Rumpf",
						"die Fahrt durchs Wasser",
					],
					[
						"GPS (GNSS)",
						"Signale von etwa dreißig Satelliten",
						"Position, Zeit, Fahrt über Grund",
					],
					[
						"Elektronische Karte (ENC, ECDIS)",
						"Karte auf dem Bildschirm",
						"deine Position in der Karte in Echtzeit",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Das **Radar** ist am wertvollsten bei schlechter Sicht, zur Vermeidung von Kollisionen.\n\n**Echolot:** Teile die Laufzeit des Impulses durch zwei und multipliziere sie mit der Schallgeschwindigkeit im Wasser, etwa 1500 m/s.",
			},
			{
				type: "example",
				level: "B",
				title: "Fahrt durchs Wasser und über Grund",
				markdown:
					"Die Logge zeigt 7 Knoten (čvor), und der Strom schiebt dich vom Heck (krma) mit 2 Knoten: Das GPS zeigt 7 + 2 = **9 Knoten** über Grund. Kommt dir der Strom auf den Bug (pramac) entgegen, ziehst du ihn ab. Für die Ankunftszeit rechne mit der Fahrt über Grund.",
			},
			{
				type: "visual",
				level: "B",
				visual: "speed-over-ground",
				caption:
					"Lass den Strom auf den Bug, aufs Heck oder von der Seite wirken und vergleiche Logge und GPS.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Elektronik kann ausfallen (Batterie, Sicherung, Signal). Hab immer eine Papierkarte dabei. Du musst die Position auch ohne GPS bestimmen können. Auch elektronische Karten müssen regelmäßig aktualisiert werden.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Radar: Entfernung und Richtung zu Objekten um dich herum, die wichtigste Hilfe bei Nebel.",
					"Echolot: Echozeit / 2 x etwa 1500 m/s.",
					"Logge: durchs Wasser. GPS: über Grund.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-037" },
		],
		cheatSheet: [
			"Radar misst Peilung und Entfernung, arbeitet auch bei Nebel.",
			"Das Echolot arbeitet mit dem Echo von Ultraschall.",
			"Logge durchs Wasser, GPS über Grund.",
			"ENC-Karten werden wie Papierkarten aktualisiert.",
		],
		source: "original",
	},
	{
		slug: "nauticke-publikacije",
		area: "karte-navigacija",
		order: 8,
		title: "Nautische Veröffentlichungen",
		summary:
			"Segelhandbuch, Leuchtfeuerverzeichnis, Funkdienst, Gezeitentafeln und Nachrichten für Seefahrer.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Neben der Karte gibt der HHI Handbücher für die Navigation heraus. Die Karte für dein Gebiet wählst du aus dem **Katalog der Seekarten (Katalog pomorskih karata)**. Jede Karte hat eine eigene Nummer, gedruckt in der linken oberen und der rechten unteren Ecke.",
			},
			{
				type: "table",
				level: "B",
				caption: "Was du wo findest",
				columns: ["Veröffentlichung", "Was drinsteht"],
				rows: [
					[
						"Segelhandbuch (Peljar) für die Adria, für kleine Schiffe",
						"Häfen, Buchten, Kanäle, Ankerplätze, Einlaufanweisungen, Winde, Ströme, Versorgung",
					],
					[
						"Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu)",
						"für jedes Leuchtfeuer: Nummer, Position, Höhe, Farbe, Periode, Reichweite, Sektoren, Nebelsignal",
					],
					[
						"Nautischer Funkdienst (Radio-služba)",
						"Küstenfunkstellen, Kanäle, Anweisungen für den UKW-Funkverkehr",
					],
					[
						"Gezeitentafeln (Tablice morskih mijena)",
						"Zeit und Höhe von Hochwasser und Niedrigwasser",
					],
					[
						"Nachrichten für Seefahrer (Oglasi za pomorce, OZP)",
						"Berichtigungen von Karten und Handbüchern, vorübergehende und dauerhafte",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die **OZP** erscheinen regelmäßig, jeden Monat. Sie melden neue oder gelöschte Leuchtfeuer, Änderungen der Kennung eines Leuchtfeuers, neue Tonnen, Kabel und Wellenbrecher. Danach berichtigst du Karten und Handbücher.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Segelhandbuch: Führer durch Häfen und Ankerplätze.",
					"Leuchtfeuerverzeichnis: alles über jedes Leuchtfeuer.",
					"OZP: Berichtigungen, monatlich.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-039" },
		],
		cheatSheet: [
			"Alle Veröffentlichungen gibt der HHI Split heraus.",
			"Segelhandbuch: Häfen, Ankerplätze, Anweisungen.",
			"Leuchtfeuerverzeichnis und Nebelsignale: Angaben zu den Leuchtfeuern.",
			"OZP: monatliche Berichtigungen der Karten.",
		],
		source: "original",
	},
];

export default lessons;
