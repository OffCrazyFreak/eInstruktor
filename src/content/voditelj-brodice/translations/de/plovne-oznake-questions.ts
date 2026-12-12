import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "plovne-oznake-001",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "In welcher IALA-Region liegt die Adria?",
		options: [
			{ id: "a", text: "In Region A", correct: true },
			{ id: "b", text: "In Region B", correct: false },
			{
				id: "c",
				text: "Die Adria hat ein eigenes Sondersystem",
				correct: false,
			},
			{
				id: "d",
				text: "Die nördliche Adria liegt in Region A und die südliche in Region B",
				correct: false,
			},
		],
		explanation:
			"Ganz Europa, also auch die Adria, liegt in der IALA-Region A. Dort ist die linke Seite des Fahrwassers rot und die rechte grün.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-002",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt:
			"Wer stellt in Kroatien Leuchttürme und Tonnen auf und unterhält sie?",
		options: [
			{
				id: "a",
				text: "Hydrographisches Institut der Republik Kroatien (Hrvatski hidrografski institut, HHI)",
				correct: false,
			},
			{ id: "b", text: "Plovput aus Split", correct: true },
			{ id: "c", text: "Innenministerium", correct: false },
			{ id: "d", text: "Jede Marina für sich", correct: false },
		],
		explanation:
			"Anlagen der Schifffahrtssicherheit (Leuchttürme, Lichter und Zeichen) stellt Plovput aus Split auf und unterhält sie, die kroatische Seezeichenverwaltung. Das Hydrographische Institut (Hrvatski hidrografski institut, HHI) gibt Karten und Handbücher heraus.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-003",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Was sind IALA A und IALA B?",
		options: [
			{
				id: "a",
				text: "Zwei Arten von Zeichen: A sind Lateralzeichen, B sind Kardinalzeichen",
				correct: false,
			},
			{
				id: "b",
				text: "Zwei Regionen der Welt, die die linke und die rechte Seite des Fahrwassers verschieden einfärben",
				correct: true,
			},
			{ id: "c", text: "Zwei Kategorien von Skippern", correct: false },
			{ id: "d", text: "Tages- und Nachtzeichen", correct: false },
		],
		explanation:
			"A und B sind Regionen. In Region A (Europa) ist links rot, in Region B (Amerika, Japan, Korea, Philippinen) ist links grün. Lateralzeichen (lateralne oznake) und Kardinalzeichen (kardinalne oznake) sind Zeichenarten und gibt es in beiden Regionen.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-004",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt:
			"Woran wird bestimmt, welche Seite des Fahrwassers die linke und welche die rechte ist?",
		options: [
			{
				id: "a",
				text: "An der Betonnungsrichtung (smjer označavanja): wenn du von See in Richtung Hafen kommst",
				correct: true,
			},
			{ id: "b", text: "An der Windrichtung", correct: false },
			{ id: "c", text: "Immer von Norden nach Süden gesehen", correct: false },
			{
				id: "d",
				text: "Daran, wohin du gerade fährst",
				correct: false,
			},
		],
		explanation:
			"Lateralzeichen (lateralne oznake) sind für die Betonnungsrichtung (smjer označavanja) gesetzt, also von See in Richtung Hafen oder stromaufwärts durch einen Kanal. Wenn du ausläufst, sind die Seiten vertauscht.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-005",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Du läufst in einen Hafen ein und siehst vor dir eine rote Tonne. An welcher Seite lässt du sie liegen?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "port", direction: "inbound" },
		},
		options: [
			{ id: "a", text: "An der linken Seite", correct: true },
			{ id: "b", text: "An der rechten Seite", correct: false },
			{ id: "c", text: "Das ist egal", correct: false },
			{
				id: "d",
				text: "Du fährst nicht an ihr vorbei, sie zeigt ein Einfahrtsverbot an",
				correct: false,
			},
		],
		explanation:
			"In Region A zeigt ein rotes Lateralzeichen (lateralna oznaka) beim Einlaufen die linke Seite des Fahrwassers an. Lass es an deiner linken Seite liegen.",
		ruleRef: "IALA-Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-006",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Welches Toppzeichen hat ein Steuerbordzeichen (desna lateralna oznaka) in Region A?",
		options: [
			{ id: "a", text: "Ein grüner Kegel, Spitze nach oben", correct: true },
			{ id: "b", text: "Ein roter Zylinder", correct: false },
			{ id: "c", text: "Zwei schwarze Kugeln", correct: false },
			{ id: "d", text: "Ein gelbes Kreuz (X)", correct: false },
		],
		explanation:
			"Die rechte Seite ist grün, und das Toppzeichen ist ein grüner Kegel mit der Spitze nach oben. Die linke Seite hat einen roten Zylinder.",
		ruleRef: "IALA-Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-007",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Welche Form hat eine Backbord-Lateraltonne (lijeva lateralna plutača) in Region A?",
		options: [
			{ id: "a", text: "Kegel", correct: false },
			{ id: "b", text: "Zylinder (oder Stange)", correct: true },
			{ id: "c", text: "Kugel", correct: false },
			{ id: "d", text: "Kreuz", correct: false },
		],
		explanation:
			"Das linke Zeichen ist ein roter Zylinder (oder eine rote Stange oder Spiere). Das rechte ist ein grüner Kegel (oder eine grüne Stange).",
		ruleRef: "IALA-Region A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-008",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Du läufst aus einem Hafen aus, durch einen Kanal, der mit Lateralzeichen (lateralne oznake) markiert ist. An welcher Seite lässt du die grünen Zeichen liegen?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "starboard", direction: "outbound" },
		},
		options: [
			{ id: "a", text: "An der rechten Seite", correct: false },
			{ id: "b", text: "An der linken Seite", correct: true },
			{
				id: "c",
				text: "Grüne Zeichen gelten nur für das Einlaufen",
				correct: false,
			},
			{
				id: "d",
				text: "Du fährst zwischen zwei grünen Zeichen hindurch",
				correct: false,
			},
		],
		explanation:
			"Die Zeichen sind für das Einlaufen gesetzt. Beim Auslaufen ist alles umgekehrt: Grün bleibt an deiner linken, Rot an deiner rechten Seite.",
		ruleRef: "IALA-Region A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-009",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Nachts näherst du dich der Hafeneinfahrt. Wie sind die Hafenfeuer von See aus gesehen angeordnet?",
		options: [
			{ id: "a", text: "Rot links, grün rechts", correct: true },
			{ id: "b", text: "Grün links, rot rechts", correct: false },
			{ id: "c", text: "Beide weiß", correct: false },
			{ id: "d", text: "Gelb links, weiß rechts", correct: false },
		],
		explanation:
			"Von See auf die Einfahrt gesehen ist das linke Feuer rot und das rechte grün. Du läufst zwischen ihnen ein.",
		ruleRef: "IALA-Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-010",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"Wenn ein Steuerbordzeichen (desna lateralna oznaka) ein Licht hat, ist es grün.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Das Licht eines Lateralzeichens hat dieselbe Farbe wie das Zeichen: Das rechte grüne hat ein grünes, das linke rote ein rotes Licht.",
		ruleRef: "IALA-Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-011",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Du läufst an einer Fahrwasserteilung (račvanje kanala) ein und siehst ein rotes Zeichen mit einem breiten grünen Band. Wo ist das bevorzugte Fahrwasser (glavni kanal)?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "preferred-channel-starboard", direction: "inbound" },
		},
		options: [
			{
				id: "a",
				text: "Rechts, du lässt das Zeichen an der linken Seite liegen",
				correct: true,
			},
			{
				id: "b",
				text: "Links, du lässt das Zeichen an der rechten Seite liegen",
				correct: false,
			},
			{ id: "c", text: "Beide Kanäle sind gleich gut", correct: false },
			{
				id: "d",
				text: "Das Zeichen bedeutet, dass der Kanal gesperrt ist",
				correct: false,
			},
		],
		explanation:
			"Die Grundfarbe ist Rot, also verhält sich das Zeichen wie ein Backbordzeichen: Es bleibt an deiner linken Seite, und das bevorzugte Fahrwasser führt nach rechts. Sein Licht ist rot, die Kennung (ritam) ist Fl(2+1).",
		ruleRef: "IALA-Region A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-012",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Welchen Zeichen ist die zusammengesetzte Lichtkennung Fl(2+1) vorbehalten?",
		options: [
			{
				id: "a",
				text: "Zeichen der Fahrwasserteilung (oznake račvanja kanala)",
				correct: true,
			},
			{ id: "b", text: "Kardinalzeichen (kardinalne oznake)", correct: false },
			{
				id: "c",
				text: "Mitte-Fahrwasser-Zeichen (oznake sigurnih voda)",
				correct: false,
			},
			{ id: "d", text: "Allen Hafenfeuern", correct: false },
		],
		explanation:
			"Gewöhnliche Lateralzeichen (lateralne oznake) dürfen jede Kennung außer Fl(2+1) haben. Diese Kennung (zwei Blitze, dann einer) haben nur Zeichen der Fahrwasserteilung (račvanje kanala).",
		ruleRef: "IALA-Region A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-013",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Welche Farben haben Kardinalzeichen (kardinalne oznake)?",
		options: [
			{ id: "a", text: "Schwarz und gelb", correct: true },
			{ id: "b", text: "Rot und weiß", correct: false },
			{ id: "c", text: "Schwarz und rot", correct: false },
			{ id: "d", text: "Blau und gelb", correct: false },
		],
		explanation:
			"Alle vier Kardinalzeichen (kardinalne oznake) sind schwarz-gelb. Sie unterscheiden sich in der Anordnung der Farben und im Toppzeichen aus zwei schwarzen Kegeln.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-014",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"An welcher Seite fährst du am Kardinalzeichen Nord (N, sjeverna kardinalna oznaka) vorbei?",
		media: { visual: "cardinal-quadrant", props: { mark: "N" } },
		options: [
			{ id: "a", text: "An der Nordseite", correct: true },
			{ id: "b", text: "An der Südseite", correct: false },
			{ id: "c", text: "An einer beliebigen Seite", correct: false },
			{ id: "d", text: "An der Ostseite", correct: false },
		],
		explanation:
			"Der Name des Kardinalzeichens (kardinalna oznaka) sagt, wo das sichere Wasser liegt. Beim Nordzeichen liegt das sichere Wasser nördlich davon und die Gefahr südlich.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-015",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Das Toppzeichen besteht aus zwei schwarzen Kegeln, beide mit der Spitze nach oben. Welches Zeichen ist das?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "N" },
		},
		options: [
			{
				id: "a",
				text: "Kardinalzeichen Nord (sjeverna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "Kardinalzeichen Süd (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "Kardinalzeichen Ost (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Steuerbordzeichen (desna lateralna oznaka)",
				correct: false,
			},
		],
		explanation:
			"Beide Spitzen nach oben zeigen nach Norden. Das Südzeichen hat beide Spitzen nach unten, das Ostzeichen die Basen zueinander und das Westzeichen die Spitzen zueinander.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-016",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Das Toppzeichen besteht aus zwei schwarzen Kegeln, beide mit der Spitze nach unten. Welches Zeichen ist das?",
		options: [
			{
				id: "a",
				text: "Kardinalzeichen Nord (sjeverna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "b",
				text: "Kardinalzeichen Süd (južna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "c",
				text: "Kardinalzeichen West (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Einzelgefahrenzeichen (usamljena opasnost)",
				correct: false,
			},
		],
		explanation:
			"Spitzen nach unten zeigen nach Süden. Das sichere Wasser liegt südlich des Zeichens.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-017",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Das Zeichen ist schwarz mit einem breiten gelben Band in der Mitte, und die Kegel oben zeigen mit den Basen zueinander. Welches Zeichen ist das?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "E" },
		},
		options: [
			{
				id: "a",
				text: "Kardinalzeichen West (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "b",
				text: "Kardinalzeichen Ost (istočna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "c",
				text: "Kardinalzeichen Süd (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"Das Ostzeichen hat die Kegel Basis an Basis (Rautenform). Die Spitzen zeigen nach oben und unten, also ist es oben und unten schwarz und in der Mitte gelb.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-018",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Das Zeichen ist gelb mit einem breiten schwarzen Band in der Mitte, und die Kegel oben zeigen mit den Spitzen zueinander. Welches Zeichen ist das?",
		options: [
			{
				id: "a",
				text: "Kardinalzeichen West (zapadna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "Kardinalzeichen Ost (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "Kardinalzeichen Nord (sjeverna kardinalna oznaka)",
				correct: false,
			},
			{ id: "d", text: "Sonderzeichen (posebna oznaka)", correct: false },
		],
		explanation:
			"Das Westzeichen hat die Kegel Spitze an Spitze (Sanduhrform). Die Spitzen zeigen zur Mitte, also liegt das schwarze Band in der Mitte.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-019",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Ein Kardinalzeichen (kardinalna oznaka) ist oben gelb und unten schwarz. Welches Zeichen ist das?",
		options: [
			{ id: "a", text: "Nord", correct: false },
			{ id: "b", text: "Süd", correct: true },
			{ id: "c", text: "Ost", correct: false },
			{ id: "d", text: "West", correct: false },
		],
		explanation:
			"Die Spitzen der Kegel zeigen, wo das Schwarz ist. Das Südzeichen hat die Spitzen nach unten, also ist der untere Teil schwarz und der obere gelb. Das Nordzeichen ist umgekehrt: oben schwarz, unten gelb.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-020",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Direkt vor deinem Bug (pramac) siehst du das Kardinalzeichen Süd (S, južna kardinalna oznaka). Wie fährst du sicher daran vorbei?",
		media: { visual: "cardinal-quadrant", props: { mark: "S" } },
		options: [
			{ id: "a", text: "Ich fahre südlich des Zeichens vorbei", correct: true },
			{
				id: "b",
				text: "Ich fahre nördlich des Zeichens vorbei",
				correct: false,
			},
			{
				id: "c",
				text: "Ich fahre dicht am Zeichen an einer beliebigen Seite vorbei",
				correct: false,
			},
			{ id: "d", text: "Ich muss anhalten und warten", correct: false },
		],
		explanation:
			"Das Südzeichen sagt, dass das sichere Wasser südlich davon liegt. Die Gefahr liegt nördlich, also umfährst du das Zeichen an seiner Südseite.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-021",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Welche Farbe hat das Licht von Kardinalzeichen (kardinalne oznake)?",
		options: [
			{ id: "a", text: "Weiß", correct: true },
			{ id: "b", text: "Gelb", correct: false },
			{ id: "c", text: "Rot", correct: false },
			{ id: "d", text: "Abwechselnd rot und grün", correct: false },
		],
		explanation:
			"Alle Kardinalzeichen (kardinalne oznake) haben ein weißes Licht. Du unterscheidest sie an der Zahl der schnellen Blitze.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-022",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Nachts siehst du ein weißes Licht: drei sehr schnelle Blitze, dann Dunkelheit, alle 5 Sekunden (VQ(3) 5s). Welches Zeichen ist das?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "VQ(3) 5s", color: "W" },
		},
		options: [
			{
				id: "a",
				text: "Kardinalzeichen Ost (istočna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "Kardinalzeichen West (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "Kardinalzeichen Süd (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Einzelgefahrenzeichen (usamljena opasnost)",
				correct: false,
			},
		],
		explanation:
			"Die Zahl der Blitze folgt dem Zifferblatt einer Uhr: Ost steht bei 3 Uhr, also hat es 3 Blitze. Süd hat 6 (mit einem langen Blitz), West 9, und Nord leuchtet ohne Unterbrechung.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-023",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Zu welchem Zeichen gehört das Licht Q(6)+LFl 15s?",
		options: [
			{
				id: "a",
				text: "Kardinalzeichen Süd (južna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "Kardinalzeichen Ost (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "Zeichen der Fahrwasserteilung (oznaka račvanja kanala)",
				correct: false,
			},
			{
				id: "d",
				text: "Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"Sechs schnelle Blitze und ein langer Blitz bedeuten Süd. Der lange Blitz ist angehängt, damit man sechs nicht mit drei oder neun verwechselt.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-024",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Ein Kardinalzeichen (kardinalna oznaka) gibt schnelle weiße Blitze ohne Pause. Welches Zeichen ist das?",
		options: [
			{ id: "a", text: "Nord", correct: true },
			{ id: "b", text: "Ost", correct: false },
			{ id: "c", text: "Süd", correct: false },
			{ id: "d", text: "West", correct: false },
		],
		explanation:
			"Nord steht bei 12 Uhr, also gibt es keine Gruppe: Das Zeichen blitzt ununterbrochen, Q oder VQ.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-025",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "multi",
		prompt:
			"Welche Lichter kann ein Kardinalzeichen West (W, zapadna kardinalna oznaka) haben? Wähle alle richtigen.",
		options: [
			{ id: "a", text: "VQ(9) 10s", correct: true },
			{ id: "b", text: "Q(9) 15s", correct: true },
			{ id: "c", text: "Q(3) 10s", correct: false },
			{ id: "d", text: "VQ(6)+LFl 10s", correct: false },
		],
		explanation:
			"West steht bei 9 Uhr, also hat es eine Gruppe von 9 Blitzen: VQ(9) alle 10 s oder Q(9) alle 15 s. Q(3) gehört zu Ost und VQ(6)+LFl zu Süd.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-026",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Was zeigt ein Zeichen mit zwei schwarzen Kugeln übereinander als Toppzeichen an?",
		media: { visual: "iala-buoy-explorer", props: { mark: "isolated-danger" } },
		options: [
			{
				id: "a",
				text: "Ein Einzelgefahrenzeichen (usamljena opasnost)",
				correct: true,
			},
			{
				id: "b",
				text: "Ein Mitte-Fahrwasser-Zeichen (sigurne vode)",
				correct: false,
			},
			{ id: "c", text: "Einen Ankerplatz", correct: false },
			{ id: "d", text: "Eine Hafeneinfahrt", correct: false },
		],
		explanation:
			"Zwei schwarze Kugeln stehen auf dem Einzelgefahrenzeichen (usamljena opasnost). Der Körper ist schwarz mit einem oder mehreren breiten roten Bändern.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-027",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Eine Tonne mit senkrechten roten und weißen Streifen und einer roten Kugel oben bedeutet:",
		options: [
			{
				id: "a",
				text: "Sicheres Wasser (sigurne vode) um das Zeichen herum, z. B. der Beginn eines Fahrwassers",
				correct: true,
			},
			{ id: "b", text: "Eine neue Gefahr", correct: false },
			{ id: "c", text: "Die linke Seite des Kanals", correct: false },
			{ id: "d", text: "Eine Zone mit Fahrverbot", correct: false },
		],
		explanation:
			"Ein Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda) sagt, dass das Wasser um es herum sicher ist. Es steht oft an der Ansteuerung oder in der Mitte eines Fahrwassers.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-028",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Eine gelbe Tonne mit einem gelben Kreuz in Form des Buchstabens X oben ist:",
		options: [
			{
				id: "a",
				text: "Ein Sonderzeichen (posebna oznaka), z. B. die Grenze eines Badebereichs oder einer Zone besonderer Nutzung",
				correct: true,
			},
			{ id: "b", text: "Ein Zeichen für eine neue Gefahr", correct: false },
			{
				id: "c",
				text: "Ein Kardinalzeichen (kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Ein Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"Sonderzeichen (posebne oznake) sind gelb, mit einem gelben X oben und einem gelben Licht. Sie markieren Bereiche besonderer Nutzung, keinen Fahrweg.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-029",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Ein Zeichen mit senkrechten blauen und gelben Streifen und einem gelben aufrechten Kreuz oben bedeutet:",
		media: { visual: "iala-buoy-explorer", props: { mark: "new-danger" } },
		options: [
			{
				id: "a",
				text: "Eine neue Gefahr (nova opasnost), die noch nicht in den Karten eingetragen ist, z. B. ein frisches Wrack",
				correct: true,
			},
			{ id: "b", text: "Taucher unter Wasser", correct: false },
			{ id: "c", text: "Die Grenze eines Badebereichs", correct: false },
			{
				id: "d",
				text: "Das bevorzugte Fahrwasser an einer Fahrwasserteilung",
				correct: false,
			},
		],
		explanation:
			"Ein blau-gelbes Zeichen mit einem aufrechten gelben Kreuz markiert eine neue Gefahr (nova opasnost). Sein Licht leuchtet abwechselnd blau und gelb. Halte dich fern, denn die Gefahr ist noch nicht in den Karten.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-030",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"Um ein Einzelgefahrenzeichen (usamljena opasnost) kann man von allen Seiten fahren, aber mit sicherem Abstand.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Eine Einzelgefahr (usamljena opasnost) ist eine kleine Gefahr (Klippe, Wrack), die von befahrbarem Wasser umgeben ist. Du kannst sie an jeder Seite umfahren, aber fahre nicht dicht vorbei.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-031",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Welches Licht hat ein Einzelgefahrenzeichen (usamljena opasnost)?",
		options: [
			{
				id: "a",
				text: "Weiß, Gruppe aus zwei Blitzen, Fl(2)",
				correct: true,
			},
			{ id: "b", text: "Rot, Fl(2+1)", correct: false },
			{ id: "c", text: "Gelb, beliebige Kennung", correct: false },
			{ id: "d", text: "Weiß, Gleichtaktfeuer (izofazno)", correct: false },
		],
		explanation:
			"Zwei Blitze erinnern an die zwei Kugeln oben. Ein weißes Gleichtaktfeuer (izofazno) hat das Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda).",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-032",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt:
			"Welches Licht kann ein Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda) haben?",
		options: [
			{
				id: "a",
				text: "Weißes Gleichtaktfeuer (izofazno, Iso)",
				correct: true,
			},
			{ id: "b", text: "Weiß VQ(3) 5s", correct: false },
			{ id: "c", text: "Rot Fl(2+1)", correct: false },
			{ id: "d", text: "Gelb Q", correct: false },
		],
		explanation:
			"Ein Mitte-Fahrwasser-Zeichen (oznaka sigurnih voda) hat ein weißes Licht, das sich deutlich von den Lichtern der Gefahren unterscheidet: Gleichtakt (izofazno), unterbrochen (prekidno, Oc), ein langer Blitz alle 10 s oder Morse A.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-033",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Die Kennung (karakteristika svjetla) eines Leuchtturms ist B C Bl(4) 10s 21m 15-10M. Was bedeutet „10s“?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Die ganze Gruppe aus vier Blitzen wiederholt sich alle 10 Sekunden",
				correct: true,
			},
			{ id: "b", text: "Jeder Blitz dauert 10 Sekunden", correct: false },
			{
				id: "c",
				text: "Das Licht ist 10 Seemeilen weit zu sehen",
				correct: false,
			},
			{
				id: "d",
				text: "Zwischen zwei Blitzen liegen 10 Sekunden Dunkelheit",
				correct: false,
			},
		],
		explanation:
			"Die Zahl mit „s“ ist die Wiederkehr (Periode): die Zeit vom Beginn einer Blitzgruppe bis zum Beginn der nächsten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-034",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Was bedeutet „21m“ in der Kennung (karakteristika svjetla) B C Bl(4) 10s 21m 15-10M?",
		options: [
			{ id: "a", text: "Die Höhe des Lichts über dem Meer", correct: true },
			{
				id: "b",
				text: "Die Wassertiefe unter dem Leuchtturm",
				correct: false,
			},
			{ id: "c", text: "Die Entfernung von der Küste", correct: false },
			{ id: "d", text: "Die Höhe des Turms vom Boden", correct: false },
		],
		explanation:
			"Die Zahl mit „m“ ist die Feuerhöhe über der Meeresoberfläche in Metern. Je höher das Licht, desto weiter ist es zu sehen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-035",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Was bedeutet „15-10M“ in der Kennung (karakteristika svjetla) B C Bl(4) 10s 21m 15-10M?",
		options: [
			{
				id: "a",
				text: "Das weiße Licht ist 15 Seemeilen (nautičke milje) weit zu sehen, das rote 10 Seemeilen",
				correct: true,
			},
			{
				id: "b",
				text: "Das Licht ist von 15 Uhr bis 10 Uhr in Betrieb",
				correct: false,
			},
			{
				id: "c",
				text: "Der Sektor des Lichts reicht von 15° bis 10°",
				correct: false,
			},
			{
				id: "d",
				text: "Der Leuchtturm ist 15 m hoch und 10 m breit",
				correct: false,
			},
		],
		explanation:
			"M ist die Seemeile (nautička milja). Die Zahlen folgen der Reihenfolge der Farben am Anfang der Kennung: Die erste (15) gilt für Weiß (B), die zweite (10) für Rot (C).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-036",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Was bedeutet ein Gleichtaktfeuer (izofazno, Iso, auf kroatischen Karten Izo)?",
		options: [
			{
				id: "a",
				text: "Licht und Dunkelheit dauern gleich lang",
				correct: true,
			},
			{
				id: "b",
				text: "Das Licht brennt ständig ohne Unterbrechung",
				correct: false,
			},
			{ id: "c", text: "Das Licht wechselt die Farbe", correct: false },
			{ id: "d", text: "Das Licht blitzt sehr schnell", correct: false },
		],
		explanation:
			"Bei Iso 4s brennt das Licht 2 s und die Dunkelheit dauert 2 s, dann wiederholt sich das.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-037",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Wie verhält sich ein unterbrochenes Feuer (prekidno svjetlo, Oc)?",
		options: [
			{
				id: "a",
				text: "Das Licht dauert länger als die Dunkelheit und wird nur ab und zu von einer kurzen Dunkelheit unterbrochen",
				correct: true,
			},
			{
				id: "b",
				text: "Die Dunkelheit dauert länger als das Licht, du siehst also kurze Blitze",
				correct: false,
			},
			{
				id: "c",
				text: "Licht und Dunkelheit dauern gleich lang",
				correct: false,
			},
			{ id: "d", text: "Das Licht geht im Nebel aus", correct: false },
		],
		explanation:
			"Das unterbrochene Feuer (prekidno svjetlo, Oc) ist das Gegenteil des Blitzfeuers (bljeskajuće svjetlo, Fl): Bei Oc überwiegt das Licht, bei Fl die Dunkelheit.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-038",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Nachts näherst du dich einem Leuchtturm in seinem weißen Sektor. Das Licht wird plötzlich rot. Was tust du?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M", showSectors: true },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Du änderst den Kurs, um in den weißen Sektor zurückzukehren, denn der rote Sektor deckt meist eine Gefahr ab",
				correct: true,
			},
			{
				id: "b",
				text: "Du fährst mit demselben Kurs weiter, die Farbe ist nicht wichtig",
				correct: false,
			},
			{
				id: "c",
				text: "Du fährst schneller, um möglichst rasch vorbeizukommen",
				correct: false,
			},
			{
				id: "d",
				text: "Du fährst geradewegs auf den Leuchtturm zu",
				correct: false,
			},
		],
		explanation:
			"Rote und andere farbige Sektoren decken meist Untiefen und Klippen ab. Fahre im weißen Sektor, und wenn du in einen anderen Sektor gerätst, ändere den Kurs und verlasse ihn.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-039",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "true-false",
		prompt:
			"Ein langer Blitz (Blink, dugi bljesak, LFl) dauert mindestens 2 Sekunden.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Nach der IALA-Definition dauert ein langer Blitz (Blink, dugi bljesak) mindestens 2 Sekunden.",
		ruleRef: "IALA-Betonnungssystem",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-040",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Auf der Karte ist um einen Leuchtturm ein Kreisausschnitt mit gestrichelten Linien umrandet und mit „Pot“ beschriftet. Was bedeutet das?",
		options: [
			{
				id: "a",
				text: "In diesem Sektor ist das Licht nicht zu sehen (verdeckter Sektor, sektor zatamnjenja)",
				correct: true,
			},
			{
				id: "b",
				text: "In diesem Sektor ist das Licht am stärksten",
				correct: false,
			},
			{ id: "c", text: "Dort ist ein Ankerplatz", correct: false },
			{ id: "d", text: "Dort liegt ein Unterwasserkabel", correct: false },
		],
		explanation:
			"„Pot“ ist ein verdeckter Sektor (sektor zatamnjenja): Aus dieser Richtung siehst du das Licht nicht, meist weil Land es verdeckt.",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
