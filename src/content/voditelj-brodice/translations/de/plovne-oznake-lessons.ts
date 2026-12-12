import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "balisaza-i-iala",
		area: "plovne-oznake",
		order: 1,
		title: "Betonnung und IALA",
		summary:
			"Warum es auf See Zeichen gibt, wer sie aufstellt und was IALA-Region A bedeutet.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Die **Betonnung** (balisaža) ist das System der Zeichen auf See: Tonnen, Baken, Lichter und Leuchttürme. Sie zeigen dir das Fahrwasser, Gefahren und Orientierungspunkte.\n\nDie Regeln für die Zeichen stimmt die **IALA** ab, der internationale Verband der Leuchtturmverwaltungen. In Kroatien stellt **Plovput** (die kroatische Seezeichenverwaltung) aus Split die Zeichen auf und unterhält sie.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Die Welt ist in zwei **Regionen** aufgeteilt. Sie unterscheiden sich nur in der Farbe der linken und rechten Seite des Fahrwassers.\n\n- **Region A** (Europa, Adria): links **rot**, rechts **grün**.\n- **Region B** (Nord- und Südamerika, Japan, Korea, Philippinen): umgekehrt.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Lateralzeichen (lateralne oznake) und Kardinalzeichen (kardinalne oznake) sind Arten von Zeichen, keine Regionen.",
			},
			{
				type: "table",
				level: "common",
				caption: "Nur ein Überblick: was du lernen wirst",
				columns: ["Zeichen", "Wo du es lernst"],
				rows: [
					["Lateralzeichen", "Lektion Lateralzeichen"],
					["Kardinalzeichen", "Lektion Kardinalzeichen"],
					[
						"Einzelgefahrenzeichen (usamljena opasnost)",
						"Lektion Einzelgefahr, Sicherwasser und Sonderzeichen",
					],
					[
						"Sicherwasserzeichen (sigurne vode)",
						"Lektion Einzelgefahr, Sicherwasser und Sonderzeichen",
					],
					[
						"Sonderzeichen (posebna)",
						"Lektion Einzelgefahr, Sicherwasser und Sonderzeichen",
					],
					[
						"Neue Gefahr (nova opasnost)",
						"Lektion Einzelgefahr, Sicherwasser und Sonderzeichen",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Tippe auf ein Zeichen und sieh dir Farben, Toppzeichen, Licht und die Seite der Vorbeifahrt an.",
				props: { focus: "all" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Die Adria liegt in der IALA-Region A: links rot, rechts grün.",
					"A und B sind Regionen, keine Arten von Zeichen.",
					"Die Zeichen in Kroatien stellt Plovput auf, die Seekarten gibt das HHI (das Hydrographische Institut der Republik Kroatien) heraus.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-003" },
		],
		cheatSheet: [
			"Betonnung: das System der Zeichen auf See.",
			"IALA-Region A (Adria): rot links, grün rechts.",
			"Plovput stellt die Zeichen auf und unterhält sie.",
			"Sechs Arten: Lateralzeichen, Kardinalzeichen, Einzelgefahr, Sicherwasser, Sonderzeichen, neue Gefahr.",
		],
		source: "original",
	},
	{
		slug: "lateralne-oznake",
		area: "plovne-oznake",
		order: 2,
		title: "Lateralzeichen",
		summary:
			"Rot links, grün rechts: Formen, Toppzeichen, Hafenlichter und Fahrwasserteilungen.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Lateralzeichen (lateralne oznake) markieren die **linke und rechte Seite** von Fahrwassern, Durchfahrten und Hafeneinfahrten.\n\nDie Seiten gelten für die **Betonnungsrichtung** (smjer označavanja), das ist die Richtung von See zum Hafen. Wenn du einläufst, lässt du Rot links und Grün rechts liegen. Wenn du ausläufst, ist es umgekehrt.",
			},
			{
				type: "table",
				level: "common",
				caption: "Lateralzeichen in Region A",
				columns: ["", "Linke Seite", "Rechte Seite"],
				rows: [
					["Farbe", "rot", "grün"],
					["Form", "Zylinder, Säule oder Spiere", "Kegel, Säule oder Spiere"],
					["Toppzeichen", "roter Zylinder", "grüner Kegel, Spitze oben"],
					["Licht", "rot", "grün"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Dreh die Fahrtrichtung um und sieh, wie sich die Seite der Durchfahrt ändert.",
				props: { focus: "lateral" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Hafenlichter** folgen derselben Regel. Von See zur Einfahrt gesehen, ist das Licht auf der linken Mole **rot** und das auf der rechten **grün**. Du fährst zwischen ihnen ein.",
			},
			{
				type: "example",
				level: "common",
				title: "Eine Merkhilfe",
				markdown:
					"Du kommst von See nach Hause: Rot ist auf deiner linken Hand, Grün auf der rechten. Beim Auslaufen aus dem Hafen drehst du alles um.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Fahrwasserteilung** (račvanje kanala): Wo sich ein Fahrwasser teilt, zeigt das Zeichen, welcher Arm der Hauptarm ist.\n\n- Rot mit breitem grünem Band: Lass das Zeichen links liegen, das **Hauptfahrwasser liegt rechts**.\n- Grün mit breitem rotem Band: Lass das Zeichen rechts liegen, das **Hauptfahrwasser liegt links**.\n\nDas Licht dieser Zeichen hat die Kennung **Fl(2+1)**: zwei Blitze, dann einer. Gewöhnliche Lateralzeichen dürfen jede Kennung haben, nur diese nicht.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Nach der Verordnung über das System der Kennzeichnung von Wasserstraßen (Pravilnik o sustavu obilježavanja plovnih putova, NN 39/20, Art. 33) und dem HHI-Leuchtfeuerverzeichnis (Popis svjetala) werden **Brücken** so gekennzeichnet: die linke Seite der Durchfahrt mit einer roten quadratischen Tafel und einem roten Licht, die rechte mit einem grünen gleichseitigen Dreieck (Spitze oben) und einem grünen Licht, die sicherste Durchfahrt mit einer runden Tafel mit roten und weißen senkrechten Streifen und einem weißen Licht. Links und rechts werden wie bei Lateralzeichen bestimmt: von der offenen See kommend.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Einlaufen: rot links, grün rechts.",
					"Auslaufen: umgekehrt.",
					"Linkes Zeichen: roter Zylinder. Rechtes: grüner Kegel.",
					"Hafenlichter von See gesehen: rot links, grün rechts.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-005" },
			{ type: "check", level: "B", questionId: "plovne-oznake-011" },
		],
		cheatSheet: [
			"Betonnungsrichtung: von See zum Hafen.",
			"Links: rot, Zylinder, rotes Licht.",
			"Rechts: grün, Kegel mit Spitze oben, grünes Licht.",
			"Fahrwasserteilung: Die Grundfarbe sagt die Seite, Fl(2+1), Hauptfahrwasser auf der gegenüberliegenden Seite.",
		],
		source: "original",
	},
	{
		slug: "kardinalne-oznake",
		area: "plovne-oznake",
		order: 3,
		title: "Kardinalzeichen",
		summary:
			"Schwarz-gelbe Zeichen N, E, S und W: Farben, Kegel, Lichter und die Seite der Vorbeifahrt.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ein Kardinalzeichen (kardinalna oznaka) steht neben einer Gefahr (Untiefe, Klippe) und sagt dir, **auf welcher Seite das sichere Wasser liegt**.\n\nDer Name des Zeichens ist die Seite, auf der du vorbeifährst: An einer **Nordtonne** (sjeverna oznaka) fährst du **nördlich** von ihr vorbei, an einer Südtonne südlich, das Gleiche gilt für Osten und Westen. Der Nordquadrant liegt zwischen NW und NE, die anderen folgen im Uhrzeigersinn.",
			},
			{
				type: "visual",
				level: "common",
				visual: "cardinal-quadrant",
				caption:
					"Steuere das Boot um die Gefahr und sieh, welches Zeichen erscheint.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "Die vier Kardinalzeichen",
				columns: ["Zeichen", "Kegel oben", "Farben von oben"],
				rows: [
					["Norden (N)", "beide Spitzen oben", "Schwarz über Gelb"],
					["Osten (E)", "Basis an Basis", "Schwarz, gelbes Band, Schwarz"],
					["Süden (S)", "beide Spitzen unten", "Gelb über Schwarz"],
					["Westen (W)", "Spitze an Spitze", "Gelb, schwarzes Band, Gelb"],
				],
			},
			{
				type: "example",
				level: "common",
				title: "Merkhilfe: Die Kegel zeigen auf das Schwarz",
				markdown:
					"Wohin die Spitzen der Kegel zeigen, dort ist das Schwarz. Norden: Spitzen nach oben, Schwarz oben. Süden: Spitzen nach unten, Schwarz unten. Westen: Spitzen zur Mitte, schwarzes Band in der Mitte. Osten: Spitzen nach außen, Schwarz oben und unten.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die **Lichter** von Kardinalzeichen sind immer **weiß** und blitzen schnell (**Q** oder **VQ**, siehe Lektion Leuchttürme und Lichtkennung). Die Zahl der Blitze folgt dem Zifferblatt einer Uhr.",
			},
			{
				type: "table",
				level: "B",
				caption: "Lichter der Kardinalzeichen",
				columns: ["Zeichen", "Auf der Uhr", "Licht"],
				rows: [
					["Norden", "12", "ununterbrochen Q oder VQ"],
					["Osten", "3", "VQ(3) 5s oder Q(3) 10s"],
					["Süden", "6", "VQ(6)+LFl 10s oder Q(6)+LFl 15s"],
					["Westen", "9", "VQ(9) 10s oder Q(9) 15s"],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Du fährst auf der Seite vorbei, nach der das Zeichen benannt ist.",
					"Die Spitzen der Kegel zeigen, wo das Schwarz ist.",
					"Weißes Licht: 3 Blitze Osten, 6 und ein langer Blitz Süden, 9 Westen, Norden ohne Unterbrechung.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-020" },
			{ type: "check", level: "B", questionId: "plovne-oznake-022" },
		],
		cheatSheet: [
			"Schwarz-gelb, zwei schwarze Kegel oben.",
			"Name = Seite der Vorbeifahrt (an N fährst du nördlich vorbei).",
			"N Spitzen oben, S unten, E Basis an Basis, W Spitze an Spitze.",
			"Weißes Licht nach der Uhr: N stetig, E 3, S 6 + langer Blitz, W 9.",
		],
		source: "original",
	},
	{
		slug: "ostale-oznake",
		area: "plovne-oznake",
		order: 4,
		title: "Einzelgefahr, Sicherwasser und Sonderzeichen",
		summary:
			"Zeichen, die weder lateral noch kardinal sind, und wie du sie bei Tag und bei Nacht unterscheidest.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "common",
				caption: "Weitere Zeichen am Tag",
				columns: ["Zeichen", "Aussehen", "Toppzeichen", "Bedeutung"],
				rows: [
					[
						"Einzelgefahrenzeichen (usamljena opasnost)",
						"schwarz mit einem oder mehreren roten Bändern",
						"zwei schwarze Kugeln",
						"eine kleine Gefahr, umgeben von befahrbarem Wasser",
					],
					[
						"Sicherwasserzeichen (sigurne vode)",
						"senkrechte rote und weiße Streifen",
						"eine rote Kugel",
						"das Wasser rund um das Zeichen ist sicher",
					],
					[
						"Sonderzeichen (posebna oznaka)",
						"gelb, in beliebiger Form",
						"gelbes X",
						"Gebiet für einen besonderen Zweck",
					],
					[
						"Neue Gefahr (nova opasnost)",
						"senkrechte blaue und gelbe Streifen",
						"gelbes aufrechtes Kreuz",
						"eine Gefahr, die noch nicht in den Seekarten steht",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Vergleiche die Toppzeichen: zwei Kugeln, eine Kugel, ein X und ein Kreuz.",
				props: { focus: "other" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Eine **Einzelgefahr** kannst du auf jeder Seite umfahren, aber fahre nicht dicht daran vorbei. Eine **neue Gefahr** umfahre in einem weiten Bogen: Sie ist noch nicht in den Seekarten eingetragen und oft ist es ein frisches Wrack.",
			},
			{
				type: "table",
				level: "B",
				caption: "Weitere Zeichen bei Nacht",
				columns: ["Zeichen", "Licht"],
				rows: [
					["Einzelgefahr", "weiß, Fl(2)"],
					[
						"Sicherwasser",
						"weiß: Iso, Oc, ein langer Blitz alle 10 s oder Morse A",
					],
					[
						"Sonderzeichen",
						"gelb, eine Kennung, die nicht mit den weißen Lichtern anderer Zeichen verwechselt werden kann",
					],
					[
						"Neue Gefahr",
						"abwechselnd blau und gelb (je 1 s, Pause 0,5 s); nach Entscheidung des Hafenkapitanats (kapetanija) und Racon Morse D",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Zwei schwarze Kugeln: Einzelgefahr (nachts weiß Fl(2)).",
					"Rot-weiße senkrechte Streifen und eine rote Kugel: Sicherwasser.",
					"Gelb mit gelbem X: Sonderzeichen.",
					"Blau-gelb mit gelbem Kreuz: neue Gefahr.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-029" },
			{ type: "check", level: "B", questionId: "plovne-oznake-032" },
		],
		cheatSheet: [
			"Einzelgefahr: schwarz-rot, zwei schwarze Kugeln, weiß Fl(2).",
			"Sicherwasser: rot-weiße senkrechte Streifen, rote Kugel, Iso, Oc, LFl 10s oder Mo(A).",
			"Sonderzeichen: gelb, gelbes X, gelbes Licht.",
			"Neue Gefahr: blau-gelbe Streifen, gelbes Kreuz, blaues und gelbes Licht.",
		],
		source: "original",
	},
	{
		slug: "karakteristike-svjetla",
		area: "plovne-oznake",
		order: 5,
		title: "Leuchttürme und Lichtkennung",
		summary:
			"Wie du den Eintrag eines Lichts auf der Seekarte liest: Farbe, Kennung, Wiederkehr, Höhe, Tragweite und Sektoren.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Jedes Licht auf See hat seine eigene **Kennung** (ritam), an der du es nachts erkennst. Wenn du zwei Leuchttürme verwechselst, glaubst du, du bist an einem Ort, an dem du nicht bist. Darum musst du den Eintrag auf der Seekarte lesen können.\n\nAuf kroatischen Seekarten werden die Farben mit kroatischen Buchstaben geschrieben, die Kennung oft mit der internationalen Abkürzung.",
			},
			{
				type: "table",
				level: "B",
				caption: "Farben und Kennungen",
				columns: ["Abkürzung", "Bedeutung"],
				rows: [
					["B / C / Z / Ž", "weiß / rot / grün / gelb"],
					["F", "Festfeuer, ohne Unterbrechung"],
					[
						"Fl (HHI: Bl)",
						"Blitz: Licht kürzer als Dunkelheit, weniger als 50 pro Minute",
					],
					["Fl(4)", "eine Gruppe von vier Blitzen"],
					["LFl (HHI: DBl)", "langer Blitz, mindestens 2 s"],
					["Oc (HHI: Pk)", "unterbrochen: Licht länger als Dunkelheit"],
					["Iso (HHI: Izo)", "Gleichtakt: Licht und Dunkelheit gleich lang"],
					[
						"Q / VQ (HHI: K / VK)",
						"schnelle (50 bis 79 pro Minute) / sehr schnelle (80 bis 159 pro Minute) Blitze",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Wir lesen: B C Bl(2) 8s 14m 12-9M",
				markdown:
					"- **B C**: Das Licht ist weiß und rot (in verschiedenen Sektoren)\n- **Bl(2)**: blitzt in Zweiergruppen\n- **8s**: Die Gruppe wiederholt sich alle 8 Sekunden\n- **14m**: Das Licht liegt 14 m über dem Meer\n- **12-9M**: Weiß ist 12 Seemeilen weit zu sehen, Rot 9 Seemeilen",
			},
			{
				type: "visual",
				level: "B",
				visual: "light-characteristic-reader",
				caption:
					"Gib den Eintrag eines Lichts ein oder wähle einen aus und sieh zu, wie es leuchtet.",
				props: { code: "B C Bl(2) 8s 14m 12-9M", showSectors: true },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Sektoren:** Viele Lichter haben nicht in allen Richtungen dieselbe Farbe. Farbige Sektoren, meist rote, decken Untiefen und Klippen ab. Ein Sektor, in dem das Licht nicht zu sehen ist, heißt verdeckter Sektor (zatamnjenje) und ist mit „Pot“ gekennzeichnet.\n\nFahre im **weißen Sektor**. Wenn das Licht die Farbe wechselt, ändere den Kurs und fahre zurück ins Weiße.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Reihenfolge im Eintrag: Farbe, Kennung, Wiederkehr, Höhe, Tragweite.",
					"Iso: Licht und Dunkelheit gleich. Oc: mehr Licht. Fl: mehr Dunkelheit.",
					"Mehrere Tragweiten folgen der Reihe nach den Farben am Anfang des Eintrags.",
					"Roter Sektor: Fahre aus ihm heraus in den weißen.",
				],
			},
			{ type: "check", level: "B", questionId: "plovne-oznake-035" },
			{ type: "check", level: "B", questionId: "plovne-oznake-038" },
		],
		cheatSheet: [
			"B weiß, C rot, Z grün, Ž gelb.",
			"Fl/Bl Blitz, Oc/Pk unterbrochen, Iso/Izo Gleichtakt, LFl/DBl langer Blitz (2 s und mehr), Q/K schnell, VQ/VK sehr schnell.",
			"Eintrag: Farbe, Kennung, Wiederkehr (s), Höhe (m), Tragweite (M).",
			"Fahre im weißen Sektor, „Pot“ ist ein Sektor, in dem es kein Licht gibt.",
		],
		source: "original",
	},
];

export default lessons;
