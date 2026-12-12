import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Verordnung über Boote und Yachten (Pravilnik o brodicama i jahtama), Anhang 7, Bereich 5";
const ITU =
	"ITU-Vollzugsordnung für den Funkdienst (Not-, Dringlichkeits- und Sicherheitsverfahren)";

const questions: IQuestion[] = [
	{
		id: "vhf-radio-001",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"Wer stellt die Genehmigung der Schiffsfunkstelle (dozvola za radijsku postaju na plovilu) aus?",
		options: [
			{ id: "a", text: "HAKOM", correct: true },
			{
				id: "b",
				text: "Hafenkapitanat (lučka kapetanija)",
				correct: false,
			},
			{ id: "c", text: "Plovput", correct: false },
			{
				id: "d",
				text: "Hydrographisches Institut der Republik Kroatien (Hrvatski hidrografski institut)",
				correct: false,
			},
		],
		explanation:
			"Die Genehmigung stellt HAKOM (Kroatische Regulierungsbehörde für Netzwerkindustrien) aus. Darin stehen das Rufzeichen, die Angaben zum Fahrzeug und zu den Eigentumsverhältnissen und die erlaubten Kanäle.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-002",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"Wie sieht das Rufzeichen (pozivni znak) eines kroatischen Bootes aus?",
		options: [
			{ id: "a", text: "9A und vier Ziffern", correct: true },
			{
				id: "b",
				text: "HR und der Name des Registerhafens (luka upisa)",
				correct: false,
			},
			{ id: "c", text: "Neun Ziffern, die mit 238 beginnen", correct: false },
			{
				id: "d",
				text: "Zwei Buchstaben des Registerhafens und die NIB",
				correct: false,
			},
		],
		explanation:
			"Das Rufzeichen beginnt mit 9A, dem Kennzeichen für Kroatien. Neun Ziffern mit 238 sind die MMSI, und die Buchstaben des Hafens und die NIB bilden die Bootskennzeichnung (oznaka brodice) am Rumpf.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-003",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "multi",
		prompt:
			"Das Boot hat eine UKW-Seefunkanlage. Welche Papiere müssen während der Fahrt an Bord sein? Wähle alle richtigen aus.",
		options: [
			{
				id: "a",
				text: "Eintragungsbescheinigung des Bootes (upisni list brodice)",
				correct: true,
			},
			{
				id: "b",
				text: "Befähigungsnachweis für Bootsführung (uvjerenje o osposobljenosti za voditelja brodice)",
				correct: true,
			},
			{
				id: "c",
				text: "Genehmigung der Schiffsfunkstelle (dozvola za radijsku postaju na plovilu)",
				correct: true,
			},
			{
				id: "d",
				text: "Kaufbeleg für das UKW-Funkgerät",
				correct: false,
			},
		],
		explanation:
			"Während der Fahrt brauchst du die Eintragungsbescheinigung des Bootes (upisni list), deinen eigenen Befähigungsnachweis (uvjerenje) und, wenn du UKW hast, die Genehmigung der Schiffsfunkstelle (dozvola za radijsku postaju). Ein Kaufbeleg ist kein Papier für die Fahrt.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-004",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "true-false",
		prompt:
			"Ein falscher Funkeintrag im Schiffstagebuch (radio dnevnik) muss so durchgestrichen werden, dass er lesbar bleibt.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Das Schiffstagebuch mit den Funkeinträgen ist ein Beweismittel vor dem Hafenkapitanat (lučka kapetanija) und vor Gericht. Nichts wird radiert oder herausgerissen: Ein Fehler wird durchgestrichen und bleibt sichtbar.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-005",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Wie stellst du die Rauschsperre (Squelch) richtig ein?",
		options: [
			{
				id: "a",
				text: "Auf Maximum, damit es gar kein Rauschen gibt",
				correct: false,
			},
			{
				id: "b",
				text: "Nur so weit, dass das Rauschen gerade verschwindet",
				correct: true,
			},
			{ id: "c", text: "Immer auf null", correct: false },
			{
				id: "d",
				text: "Die Rauschsperre ist für die Lautstärke, also nach Belieben",
				correct: false,
			},
		],
		explanation:
			"Bei maximaler Rauschsperre werden auch schwache, weit entfernte Signale abgeschnitten, und das können Seenotrufe sein. Stell sie nur so hoch ein, dass das Rauschen nicht mehr stört.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-006",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Wofür ist die Taste Zweikanalüberwachung (Dual Watch) da?",
		options: [
			{
				id: "a",
				text: "Du hörst gleichzeitig Kanal 16 und einen weiteren Kanal ab",
				correct: true,
			},
			{
				id: "b",
				text: "Sie erhöht die Sendeleistung auf 50 W",
				correct: false,
			},
			{
				id: "c",
				text: "Sie nimmt Gespräche für das Schiffstagebuch auf",
				correct: false,
			},
			{ id: "d", text: "Sie schaltet zwei Mikrofone ein", correct: false },
		],
		explanation:
			"Dual Watch überwacht abwechselnd Kanal 16 und einen zweiten gewählten Kanal, zum Beispiel den Kanal des Hafenkapitanats (lučka kapetanija). So verpasst du keinen Seenotruf.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-007",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt:
			"Wie hoch ist die größte zulässige Sendeleistung einer UKW-Seefunkanlage?",
		options: [
			{ id: "a", text: "1 W", correct: false },
			{ id: "b", text: "5 W", correct: false },
			{ id: "c", text: "25 W", correct: true },
			{ id: "d", text: "100 W", correct: false },
		],
		explanation:
			"Eine Seefunkstelle darf höchstens 25 W haben und muss auf 1 W umschalten können. Handfunkgeräte haben meist 1 bis 5 W.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-008",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "true-false",
		prompt:
			"Die Funktionsprüfung deiner UKW-Seefunkanlage darfst du auf Kanal 16 durchführen.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Kanal 16 ist für Seenot, Sicherheit und Anruf reserviert. Probeanrufe auf ihm sind verboten.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-009",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Wo montierst du die UKW-Antenne am besten?",
		options: [
			{ id: "a", text: "So hoch wie möglich am Boot", correct: true },
			{
				id: "b",
				text: "In der Kabine, damit sie vor Salz geschützt ist",
				correct: false,
			},
			{
				id: "c",
				text: "Neben dem Motor, nahe der Batterie",
				correct: false,
			},
			{
				id: "d",
				text: "Am Bug, so tief wie möglich am Wasser",
				correct: false,
			},
		],
		explanation:
			"UKW-Wellen breiten sich fast geradlinig aus, daher hängt die Reichweite von der Höhe der Antenne ab. Eine höhere Antenne bedeutet eine größere Reichweite.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-010",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Wofür ist UKW-Kanal 16 da?",
		options: [
			{
				id: "a",
				text: "Für Seenot, Sicherheit und Anruf",
				correct: true,
			},
			{ id: "b", text: "Für Gespräche mit der Marina", correct: false },
			{ id: "c", text: "Für den digitalen Anruf (DSC)", correct: false },
			{ id: "d", text: "Für den Wetterbericht", correct: false },
		],
		explanation:
			"Kanal 16 (156,8 MHz) ist der internationale Kanal für Seenot, Sicherheit und Anruf. Marinas sind auf 17, DSC ist auf 70.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-011",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Auf welchem Kanal halten die Hafenkapitanate (lučke kapetanije) Hörwache?",
		options: [
			{ id: "a", text: "10", correct: true },
			{ id: "b", text: "17", correct: false },
			{ id: "c", text: "70", correct: false },
			{ id: "d", text: "12", correct: false },
		],
		explanation:
			"Die Hafenkapitanate (lučke kapetanije) hören Kanal 10 ununterbrochen ab, ihre Außenstellen (ispostave) während der Dienstzeit. Kanal 17 ist für Marinas, 12 für Lotsen und 70 für DSC.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-012",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Wie lange darf ein Anruf auf Kanal 16 höchstens dauern?",
		options: [
			{ id: "a", text: "Eine Minute", correct: true },
			{ id: "b", text: "Fünf Minuten", correct: false },
			{ id: "c", text: "Bis sich die Gegenseite meldet", correct: false },
			{ id: "d", text: "Es gibt keine Begrenzung", correct: false },
		],
		explanation:
			"Ein Anruf auf 16 darf höchstens eine Minute dauern, das Gespräch läuft danach auf einem Arbeitskanal weiter. Ein Verstoß ist eine seerechtliche Ordnungswidrigkeit.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-013",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Wie lautet die richtige Rangfolge der Meldungen?",
		options: [
			{ id: "a", text: "MAYDAY, PAN PAN, SECURITE", correct: true },
			{ id: "b", text: "PAN PAN, MAYDAY, SECURITE", correct: false },
			{ id: "c", text: "SECURITE, PAN PAN, MAYDAY", correct: false },
			{ id: "d", text: "MAYDAY, SECURITE, PAN PAN", correct: false },
		],
		explanation:
			"Seenot (MAYDAY) hat den höchsten Vorrang, dann Dringlichkeit (PAN PAN), dann Sicherheit (SECURITE). Routinegespräche kommen zuletzt.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-014",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Du fährst in eine Marina ein. Auf welchem Kanal ist die Marina, und welche Sendeleistung nutzt du?",
		options: [
			{
				id: "a",
				text: "Kanal 17, niedrige Leistung (1 W)",
				correct: true,
			},
			{
				id: "b",
				text: "Kanal 16, volle Leistung (25 W)",
				correct: false,
			},
			{ id: "c", text: "Kanal 70, volle Leistung", correct: false },
			{ id: "d", text: "Kanal 10, niedrige Leistung", correct: false },
		],
		explanation:
			"Marinas und kleine Häfen halten auf Kanal 17 Hörwache. Die Entfernung ist gering, daher nutzt du 1 W und störst andere Funkstellen nicht.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-015",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Wie buchstabierst du den Namen der Insel HVAR?",
		options: [
			{ id: "a", text: "Hotel, Victor, Alfa, Romeo", correct: true },
			{ id: "b", text: "Hotel, Whiskey, Alfa, Romeo", correct: false },
			{ id: "c", text: "Hotel, Victor, Alfa, Radio", correct: false },
			{ id: "d", text: "Havanna, Victor, Amerika, Rom", correct: false },
		],
		explanation:
			"H ist Hotel, V ist Victor, A ist Alfa, R ist Romeo. Whiskey ist der Buchstabe W, und Radio sowie Städtenamen stehen nicht in der Tafel.",
		ruleRef:
			"ITU-Vollzugsordnung für den Funkdienst, Anhang 14 (Buchstabiertafel)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-016",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Welches Wort der Buchstabiertafel steht für den Buchstaben J?",
		options: [
			{ id: "a", text: "Juliett", correct: true },
			{ id: "b", text: "Yankee", correct: false },
			{ id: "c", text: "Uniform", correct: false },
			{ id: "d", text: "Jadran", correct: false },
		],
		explanation:
			"J ist Juliett. Yankee ist Y und Uniform ist U, auch wenn beide mit einem j-Laut gesprochen werden.",
		ruleRef:
			"ITU-Vollzugsordnung für den Funkdienst, Anhang 14 (Buchstabiertafel)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-017",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Das Rufzeichen lautet 9A5306. Welche Buchstabierung ist richtig?",
		options: [
			{ id: "a", text: "Nove, Alfa, Panta, Tera, Nada, Soksi", correct: true },
			{ id: "b", text: "Nove, Alfa, Panta, Tera, Okto, Soksi", correct: false },
			{ id: "c", text: "Nove, Alfa, Sete, Tera, Nada, Soksi", correct: false },
			{ id: "d", text: "Nove, Alfa, Panta, Biso, Nada, Sete", correct: false },
		],
		explanation:
			"9 ist nove (neun), A ist Alfa, 5 ist panta (fünf), 3 ist tera (drei), 0 ist nada (null), 6 ist soksi (sechs). Okto ist 8 (acht), sete ist 7 (sieben) und biso ist 2 (zwei).",
		ruleRef:
			"ITU-Vollzugsordnung für den Funkdienst, Anhang 14 (Buchstabiertafel)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-018",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "multi",
		prompt: "Wann ist das Buchstabieren nötig? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "Wenn der Empfang schlecht ist", correct: true },
			{
				id: "b",
				text: "Wenn du einen schwierigen Namen, eine Abkürzung oder ein Rufzeichen sagst",
				correct: true,
			},
			{
				id: "c",
				text: "Nur in einem MAYDAY-Ruf, sonst nie",
				correct: false,
			},
			{
				id: "d",
				text: "Nie, denn Zahlen und Buchstaben versteht jeder",
				correct: false,
			},
		],
		explanation:
			"Du buchstabierst, wenn die Gefahr besteht, falsch verstanden zu werden: schlechte Verbindung, unbekannte Namen, Abkürzungen, Zahlen und Rufzeichen.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-019",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "In welcher Lage sendest du MAYDAY?",
		options: [
			{
				id: "a",
				text: "Ein Feuer breitet sich aus, und du machst dich bereit, das Boot zu verlassen",
				correct: true,
			},
			{
				id: "b",
				text: "Der Motor ist ausgefallen, aber das Boot liegt sicher vor Anker",
				correct: false,
			},
			{
				id: "c",
				text: "Du siehst einen Baumstamm im Kanal treiben",
				correct: false,
			},
			{
				id: "d",
				text: "Du brauchst einen Liegeplatz in einer Marina",
				correct: false,
			},
		],
		explanation:
			"MAYDAY gilt nur bei unmittelbarer Lebensgefahr für Menschen oder das Fahrzeug. Ein Motorschaden in sicherer Lage ist PAN PAN, ein Baumstamm ist SECURITE, und ein Liegeplatz ist ein Routineanruf.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-020",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "In welcher Reihenfolge beginnt ein MAYDAY-Ruf?",
		options: [
			{
				id: "a",
				text: "Dreimal MAYDAY, THIS IS (ovdje), dreimal der Name des Bootes",
				correct: true,
			},
			{
				id: "b",
				text: "Name des Bootes, Position, einmal MAYDAY",
				correct: false,
			},
			{
				id: "c",
				text: "Einmal MAYDAY, dann gleich die Position",
				correct: false,
			},
			{
				id: "d",
				text: "Allen Funkstellen, dann dreimal PAN PAN",
				correct: false,
			},
		],
		explanation:
			"Der Ruf beginnt mit dreimal MAYDAY, den Worten THIS IS (ovdje) und dreimal dem Namen (zusammen mit dem Rufzeichen). Erst danach folgt die Meldung mit der Position, der Gefahr und der benötigten Hilfe.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-021",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "multi",
		prompt: "Was muss eine Seenotmeldung enthalten? Wähle alle richtigen aus.",
		options: [
			{
				id: "a",
				text: "Den Namen oder das Rufzeichen des Fahrzeugs",
				correct: true,
			},
			{ id: "b", text: "Die Position", correct: true },
			{
				id: "c",
				text: "Die Art der Gefahr und die Hilfe, die du brauchst",
				correct: true,
			},
			{
				id: "d",
				text: "Die Nummer des Befähigungsnachweises für Bootsführung (uvjerenje o osposobljenosti za voditelja brodice)",
				correct: false,
			},
		],
		explanation:
			"Die Rettungskräfte brauchen: wer du bist, wo du bist, was passiert und welche Hilfe nötig ist. Die Zahl der Personen an Bord ist ebenfalls nützlich, die Nummer des Befähigungsnachweises nicht.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-022",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Du siehst eine rote Fallschirm-Leuchtrakete (crvena raketa s padobranom), und im Funk meldet sich niemand. Was sendest du auf Kanal 16?",
		options: [
			{
				id: "a",
				text: "MAYDAY RELAY mit der ungefähren Position",
				correct: true,
			},
			{ id: "b", text: "SECURITE", correct: false },
			{
				id: "c",
				text: "Nichts, das ist Aufgabe der Küstenfunkstelle (obalna radijska postaja)",
				correct: false,
			},
			{ id: "d", text: "SEELONCE FEENEE", correct: false },
		],
		explanation:
			"Eine rote Rakete ist ein Seenotsignal. Meldet sich das Fahrzeug nicht selbst, sendest du in seinem Namen MAYDAY RELAY und gibst die ungefähre Position und die Zeit an.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-023",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Was bedeutet SEELONCE MAYDAY?",
		options: [
			{
				id: "a",
				text: "Auf Kanal 16 herrscht Funkstille, erlaubt ist nur Verkehr, der die Seenot betrifft",
				correct: true,
			},
			{ id: "b", text: "Die Seenot ist beendet", correct: false },
			{
				id: "c",
				text: "Das Fahrzeug in Seenot antwortet nicht mehr",
				correct: false,
			},
			{
				id: "d",
				text: "Alle müssen auf Kanal 70 wechseln",
				correct: false,
			},
		],
		explanation:
			"Die Funkstelle, die den Einsatz leitet, bittet damit die anderen, Kanal 16 nicht zu stören. Das Ende der Funkstille wird mit SEELONCE FEENEE angekündigt.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-024",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Von einem Fahrzeug in deiner Nähe ist ein MAYDAY eingegangen. Was ist deine Pflicht?",
		options: [
			{
				id: "a",
				text: "Den Empfang bestätigen, zur Hilfe aufbrechen, die Ankunftszeit melden und das Hafenkapitanat (lučka kapetanija) informieren",
				correct: true,
			},
			{
				id: "b",
				text: "Den Ruf nur in das Schiffstagebuch (radio dnevnik) eintragen",
				correct: false,
			},
			{
				id: "c",
				text: "Das Funkgerät ausschalten, um nicht zu stören",
				correct: false,
			},
			{
				id: "d",
				text: "Nur helfen, wenn das Fahrzeug dich beim Namen ruft",
				correct: false,
			},
		],
		explanation:
			"Wer ein MAYDAY empfängt, muss helfen, wenn dadurch das eigene Fahrzeug und die Personen an Bord nicht gefährdet werden. Du meldest, dass du kommst und wie lange du brauchst, und informierst das Hafenkapitanat (lučka kapetanija) direkt oder über die Küstenfunkstelle (obalna radijska postaja).",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-025",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Das Boot hat das Ruder (kormilo) verloren, ist aber stabil, und niemand ist verletzt. Welches Signal nutzt du?",
		options: [
			{ id: "a", text: "MAYDAY", correct: false },
			{ id: "b", text: "PAN PAN", correct: true },
			{ id: "c", text: "SECURITE", correct: false },
			{
				id: "d",
				text: "Keines, du rufst die Marina auf Kanal 17",
				correct: false,
			},
		],
		explanation:
			"Der Verlust des Ruders ist ein ernstes Problem, bei dem du Hilfe brauchst, aber Menschen sind nicht in unmittelbarer Lebensgefahr. Das ist Dringlichkeit, also PAN PAN.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-026",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt: "Wie bittest du per Funk um ärztlichen Rat?",
		options: [
			{
				id: "a",
				text: "PAN PAN, dann MEDICO und die Beschreibung der Person und ihres Zustands",
				correct: true,
			},
			{ id: "b", text: "SECURITE MEDICO", correct: false },
			{ id: "c", text: "MAYDAY RELAY", correct: false },
			{
				id: "d",
				text: "Ein Routineanruf auf Kanal 17",
				correct: false,
			},
		],
		explanation:
			"Ärztlicher Rat gehört zur Dringlichkeit. Nach PAN PAN fügst du MEDICO hinzu und beschreibst kurz die Person (Geschlecht, Alter) und die Symptome.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-027",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Du siehst eine losgerissene Tonne im Fahrwasser treiben. Welches Signal nutzt du?",
		options: [
			{ id: "a", text: "SECURITE", correct: true },
			{ id: "b", text: "PAN PAN", correct: false },
			{ id: "c", text: "MAYDAY", correct: false },
		],
		explanation:
			"Ein treibender Gegenstand ist eine Gefahr für andere, aber niemand ist in Not. Das ist eine Warnung für die Sicherheit der Schifffahrt, also SECURITE.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-028",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "true-false",
		prompt:
			"SECURITE wird auf Kanal 16 angekündigt, die Mitteilung selbst folgt auf einem Arbeitskanal.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Auf Kanal 16 kündigst du nur die Warnung an und nennst den Arbeitskanal, damit 16 frei bleibt. Die Einzelheiten mit Position und Zeit gibst du auf dem Arbeitskanal durch.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-029",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: "Was bedeutet das Wort „OVER“ (prijem) am Ende eines Satzes?",
		options: [
			{
				id: "a",
				text: "Ich bin fertig, jetzt sprichst du",
				correct: true,
			},
			{
				id: "b",
				text: "Das Gespräch ist beendet, ich schalte das Funkgerät aus",
				correct: false,
			},
			{ id: "c", text: "Ich habe MAYDAY empfangen", correct: false },
			{ id: "d", text: "Wechsle auf einen anderen Kanal", correct: false },
		],
		explanation:
			"Auf einem Simplexkanal spricht nur eine Seite. OVER (prijem) gibt das Wort an die Gegenseite, und OUT (gotovo) beendet das Gespräch.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-030",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt:
			"Du rufst ein anderes Boot auf Kanal 16, und es meldet sich. Was folgt?",
		options: [
			{
				id: "a",
				text: "Du vereinbarst einen Arbeitskanal und setzt das Gespräch dort fort",
				correct: true,
			},
			{
				id: "b",
				text: "Du sprichst so lange wie nötig auf Kanal 16",
				correct: false,
			},
			{ id: "c", text: "Du wechselst auf Kanal 70", correct: false },
			{
				id: "d",
				text: "Du brichst die Verbindung ab und schickst eine SMS",
				correct: false,
			},
		],
		explanation:
			"Kanal 16 dient nur dem Verbindungsaufbau. Das Gespräch zieht sofort auf einen Arbeitskanal um (z. B. Schiff-Schiff-Kanal 72), und 70 ist für DSC, nicht für Sprechfunk.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-031",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Auf welchem Kanal arbeitet DSC (Digitaler Selektivruf, digitalno selektivno pozivanje)?",
		options: [
			{ id: "a", text: "70", correct: true },
			{ id: "b", text: "16", correct: false },
			{ id: "c", text: "10", correct: false },
			{ id: "d", text: "17", correct: false },
		],
		explanation:
			"DSC sendet digitale Rufe auf Kanal 70, der deshalb nicht für Sprechfunk da ist. Der Sprechverkehr nach einem DSC-Ruf läuft auf Kanal 16 oder einem Arbeitskanal.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-032",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "In welchem GMDSS-Seegebiet (područje) liegt das kroatische Meer?",
		options: [
			{
				id: "a",
				text: "A1, Reichweite der UKW-Küstenfunkstellen",
				correct: true,
			},
			{ id: "b", text: "A2, Reichweite der MF-Stationen", correct: false },
			{ id: "c", text: "A3, Satellitengebiet", correct: false },
			{ id: "d", text: "A4, Polargebiete", correct: false },
		],
		explanation:
			"Die kroatischen Küstenfunkstellen decken das Meer mit UKW und DSC ab, daher ist es das Seegebiet A1 (područje A1).",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-033",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Das Boot sinkt, und du drückst die DSC-DISTRESS-Taste. Was tust du gleich danach?",
		options: [
			{
				id: "a",
				text: "Du sprichst den MAYDAY-Ruf auf Kanal 16",
				correct: true,
			},
			{
				id: "b",
				text: "Du schaltest das Funkgerät aus, um die Batterie zu schonen",
				correct: false,
			},
			{
				id: "c",
				text: "Du wechselst auf Kanal 70 und wartest",
				correct: false,
			},
			{ id: "d", text: "Du sendest SECURITE", correct: false },
		],
		explanation:
			"Ein DSC-Ruf alarmiert nur die Funkstellen und sendet deine MMSI und deine Position. Die Einzelheiten gibst du per Sprechfunk durch: MAYDAY auf Kanal 16.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-034",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Wie viele Ziffern hat eine MMSI (Rufnummer des mobilen Seefunkdienstes), und wofür ist sie da?",
		options: [
			{
				id: "a",
				text: "Neun Ziffern, sie identifiziert eine DSC-Funkstelle; die ersten drei stehen für das Land",
				correct: true,
			},
			{
				id: "b",
				text: "Sechs Ziffern, das ist die Eintragungsnummer des Bootes",
				correct: false,
			},
			{
				id: "c",
				text: "Vier Ziffern nach 9A, das ist das Rufzeichen",
				correct: false,
			},
			{
				id: "d",
				text: "Zwölf Ziffern, das ist die Seriennummer des Geräts",
				correct: false,
			},
		],
		explanation:
			"Eine MMSI hat neun Ziffern und kennzeichnet eine Funkstelle im DSC-System eindeutig. Kroatische Nummern beginnen mit 238.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
];

export default questions;
