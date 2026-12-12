import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "Sprechfunk",
		aka: ["Funkverkehr"],
		definition:
			"Gesprochene Verständigung per Funk. In der kroatischen Prüfung für Kategorie B ist sie ein eigenes Fach, denn mit B und C darfst du eine UKW-Anlage bedienen, mit A nicht.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "UKW-Seefunkanlage",
		aka: ["UKW-Funkgerät", "Seefunkstelle", "UKW"],
		definition:
			"Das Funkgerät des Bootes für Sprechfunk. Es hat vier Teile: Sende-Empfänger, Handapparat, Antenne und Stromversorgung, meist eine 12-V-Batterie.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "Küstenfunkstelle",
		aka: ["ORP", "Split Radio", "Rijeka Radio", "Dubrovnik Radio"],
		definition:
			"Eine Funkstelle an Land, die Kanal 16 ununterbrochen abhört. Kroatien hat drei, betrieben von Plovput: Split Radio, Rijeka Radio und Dubrovnik Radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "UKW-Antenne",
		aka: ["Antenne"],
		definition:
			"Eine Stabantenne sendet und empfängt in alle Richtungen. Bring sie so hoch wie möglich an und erde die Anlage, besonders auf einem Kunststoffboot.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "UKW-Reichweite",
		aka: ["Reichweite"],
		definition:
			"Die Entfernung, bis zu der eine UKW-Anlage reicht. Sie hängt vor allem von der Höhe der Antenne ab; für ein Boot werden meist 20 bis 30 NM genannt.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "Sprechtaste",
		aka: ["PTT"],
		definition:
			"Die Taste am Mikrofon. Solange du sie gedrückt hältst, sprichst du und Tx leuchtet; lässt du los, hörst du zu.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "Rauschsperre",
		aka: ["Squelch"],
		definition:
			"Der Regler, der das Rauschen unterdrückt. Dreh ihn nur so weit, bis das Rauschen verschwindet; auf Maximum lässt er schwache, weit entfernte Rufe nicht durch, und das können gerade Notrufe sein.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "Zweikanalüberwachung",
		definition:
			"Eine Funktion, mit der du Kanal 16 und einen weiteren Kanal gleichzeitig abhörst. Unterwegs verfolgst du so einen Arbeitskanal und verpasst keine Rufe auf 16.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "Sendeleistung",
		aka: ["1/25 W", "L/H"],
		definition:
			"Die höchste Leistung einer UKW-Seefunkanlage ist 25 W, sie muss auch auf 1 W umschalten können. Geringe Leistung für Gespräche in der Nähe, hohe für große Entfernungen und für Not, Dringlichkeit und Sicherheit.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "Simplex",
		aka: ["Gleichwellenbetrieb"],
		definition:
			"Senden und Empfangen auf derselben Frequenz, also spricht erst die eine Seite, dann die andere. Die Verbindung Schiff-Schiff ist immer Simplex.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "Duplex",
		aka: ["Zweifrequenzbetrieb"],
		definition:
			"Senden und Empfangen auf zwei Frequenzen, du sprichst also wie am Telefon. Duplex dient der Verbindung mit einer Küstenfunkstelle, zum Beispiel Kanal 23 für Split Radio.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "Kanal 16",
		aka: ["156,8 MHz", "Notkanal"],
		definition:
			"Der internationale Kanal (156,8 MHz) für Not, Sicherheit und Anruf. Küstenfunkstellen hören ihn ununterbrochen ab, ein Anruf darauf darf höchstens eine Minute dauern.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "Kanal 70",
		aka: ["DSC-Kanal"],
		definition:
			"Ein Kanal nur für den Digitalen Selektivruf (DSC), nicht für Sprechfunk. Der Notruf geht darüber, danach sprichst du MAYDAY mit der Stimme auf Kanal 16.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "Arbeitskanal",
		aka: ["Gesprächskanal"],
		definition:
			"Der Kanal, auf dem du nach dem Anruf auf Kanal 16 ein normales Gespräch führst. Notverkehr bleibt auf 16, außer die leitende Funkstelle bestimmt es anders.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "Einminutenregel",
		aka: ["eine Minute auf Kanal 16"],
		definition:
			"Ein normaler Anruf auf Kanal 16 darf höchstens eine Minute dauern, und sobald die Verbindung steht, wechselst du auf einen Arbeitskanal. Für Notfälle gilt das nicht.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "Kanal 09",
		aka: ["Kanal 9"],
		definition:
			"Der UKW-Kanal, auf dem die Hafenbehörden, also die Hafenleitzentrale, ununterbrochen mithören.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "Kanal 10",
		aka: ["Kanal des Hafenkapitanats"],
		definition:
			"Der UKW-Kanal des Hafenkapitanats, das ihn ununterbrochen (24 h) abhört. Eine Außenstelle hört in den Arbeitszeiten mit.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "Kanal 12",
		aka: ["Kanal des Lotsendienstes"],
		definition:
			"Der UKW-Kanal des Lotsendienstes, der ihn im Bereitschaftsdienst abhört. Das Hafenkapitanat nutzt Kanal 10, die Marinas Kanal 17.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "Kanal 17",
		aka: ["Marinakanal"],
		definition:
			"Der UKW-Kanal der Marinas und kleinen Häfen, die ihn ununterbrochen abhören. Für einen Anruf bei einer Marina nutze geringe Leistung, bis 1 W.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "Vorrang der Meldungen",
		aka: ["Reihenfolge der Meldungen"],
		definition:
			"Die Rangfolge auf dem Funk: MAYDAY (Seenot), PAN PAN (Dringlichkeit), SECURITE (Sicherheit) und erst danach alles andere, Routinegespräche.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "Rufzeichen",
		aka: ["Rufname"],
		definition:
			"Die Kennung, mit der sich eine Funkstelle meldet. Ein kroatisches Boot hat 9A und vier Ziffern, zum Beispiel 9A2817 (9A steht für Kroatien); Küstenfunkstellen haben 9A und den Anfangsbuchstaben der Stadt.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["Rufnummer des mobilen Seefunkdienstes"],
		definition:
			"Die neunstellige Nummer einer Funkstelle, nötig für DSC. Bei einer Schiffsfunkstelle zeigen die ersten drei Ziffern das Land an, für Kroatien 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["Digitaler Selektivruf"],
		definition:
			"Digitaler Selektivruf: eine kurze digitale Nachricht auf Kanal 70. Das Gerät sendet deine MMSI und, wenn ein GPS angeschlossen ist, die Position.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "DISTRESS-Taste",
		aka: ["rote Taste"],
		definition:
			"Die rote Taste unter einer Klappe an einer DSC-Anlage. Halte sie einige Sekunden gedrückt und sprich gleich danach MAYDAY mit der Stimme auf Kanal 16.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "DSC-Rufkategorien",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"Die Arten des DSC-Rufs: Distress (Seenot), Urgency (Dringlichkeit), Safety (Sicherheit), Routine (normaler Anruf) und Ship's business (Schiffsbetrieb).",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "Fehlalarm",
		aka: ["falscher Alarm", "versehentlicher Notruf"],
		definition:
			"Ein versehentlich gesendeter DSC-Notruf. Brich den Alarm am Gerät ab und melde sofort auf Kanal 16 allen Stationen deinen Namen, dein Rufzeichen, deine MMSI und dass du den Alarm aufhebst.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["Weltweites Seenot- und Sicherheitsfunksystem"],
		definition:
			"Das weltweite Seenot- und Sicherheitssystem, seit dem 01.02.1999 voll in Betrieb. Es verbindet Satelliten- und Landfunk, damit ein Notruf immer irgendwo ankommt.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "GMDSS-Seegebiet A1",
		aka: ["Seegebiet A1", "A1"],
		definition:
			"Das Gebiet in Reichweite einer UKW-Küstenfunkstelle, die ununterbrochen den DSC-Kanal 70 abhört. Das Meer vor Kroatien ist A1, UKW genügt dir also.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "GMDSS-Seegebiete A2, A3 und A4",
		aka: ["A2", "A3", "A4"],
		definition:
			"A2 ist die Reichweite einer MF-Küstenfunkstelle außerhalb von A1. A3 ist die des anerkannten Satellitendienstes an Bord, außerhalb von A1 und A2. A4 ist alles andere, meist die Polargebiete.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["Seenotruf"],
		definition:
			"Der Notruf. Du sendest ihn nur bei unmittelbarer Lebensgefahr für Menschen oder das Schiff: dreimal MAYDAY auf Kanal 16, mit voller Leistung (25 W), an alle Stationen.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["Weiterleitung eines Notrufs"],
		definition:
			"Der Ruf, mit dem du eine Seenot für jemand anderen meldest, wenn das Schiff in Not es nicht selbst kann. Du sendest ihn auch, wenn ein MAYDAY etwa 5 Minuten lang niemand bestätigt.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["Dringlichkeitsmeldung"],
		definition:
			"Der Dringlichkeitsruf: ein ernstes Problem, aber keine unmittelbare Lebensgefahr, zum Beispiel Motorausfall oder Verlust von Propeller oder Ruder. Er wird auf Kanal 16 gesendet.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["ärztlicher Funkrat", "Medico-Gespräch"],
		definition:
			"PAN PAN mit dem Wort MEDICO, wenn du ärztlichen Rat per Funk brauchst. Im Ruf beschreibst du die Person, ihren Zustand und deine Position.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["Sicherheitsmeldung"],
		definition:
			"Der Sicherheitsruf: eine Warnung an andere, zum Beispiel vor einem treibenden Baumstamm. Du kündigst ihn auf Kanal 16 an und nennst den Arbeitskanal, auf dem du die Meldung gibst.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["Funkstille"],
		definition:
			"Die Worte, mit denen die Station, die den Einsatz leitet, auf Kanal 16 Funkstille verlangt, solange die Seenot dauert. Alle anderen Rufe sind dann verboten.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["Ende der Funkstille"],
		definition:
			"Die Worte, die die Funkstille auf Kanal 16 aufheben, wenn der Einsatz vorbei ist. Erst dann dient Kanal 16 wieder für normale Rufe.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "OVER",
		aka: ["du bist dran"],
		definition:
			"Das Wort, mit dem du das Wort an die Gegenseite abgibst und auf Antwort wartest: Dein Teil ist zu Ende, die andere Seite spricht. Das Gespräch ist damit nicht beendet.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "OUT",
		aka: ["Gespräch beendet"],
		definition:
			"Das Wort, mit dem du das Gespräch beendest. Solange es läuft, schließt du jede Meldung mit OVER ab, nicht mit OUT.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "THIS IS",
		aka: ["hier ist"],
		definition:
			"Die Worte im Ruf, nach denen du dreimal den Namen deines Bootes nennst, dann das Rufzeichen (und die MMSI, falls du eine hast). So weiß die Gegenseite, wer ruft.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "Empfangsbestätigung",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"Die Antwort, mit der du den Empfang eines Notrufs bestätigst (RECEIVED MAYDAY), dazu, dass du zu Hilfe kommst und wie lange du brauchst.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "Schiffstagebuch",
		aka: ["Funktagebuch"],
		definition:
			"Das Buch, in das du das Ein- und Ausschalten der Anlage, Funkproben und alle Not-, Dringlichkeits- und Sicherheitssignale einträgst. Das Hafenkapitanat beglaubigt es.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "Funkzulassung",
		aka: ["Genehmigung der Schiffsfunkstelle"],
		definition:
			"Das Dokument, das HAKOM (kroatische Regulierungsbehörde) ausstellt. Darin stehen Name und Kennzeichen des Fahrzeugs, Rufzeichen, Besitz und erlaubte Kanäle. Es gilt bis zur Abmeldung; wer übernimmt, braucht ein neues.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["Seenotfunkbake", "Seenotfunkboje"],
		definition:
			"Eine schwimmende Funkbake, die über Satellit (406 MHz) Seenot und Position meldet. Sie ist nur im Fahrtgebiet I Pflicht.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["Radartransponder"],
		definition:
			"Ein Radartransponder: Auf dem Radar der Rettungskräfte zeigt er eine Punktreihe, die zu dir führt. So finden dich die Rettungskräfte leichter.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "Buchstabiertafel",
		aka: ["internationales Buchstabieralphabet", "ITU-Tafel", "NATO-Alphabet"],
		definition:
			"Die Tafel mit Wörtern für Buchstaben und Ziffern (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...), mit der du buchstabierst, wenn die Verbindung schlecht oder ein Wort schwierig ist.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "diakritisches Zeichen",
		aka: ["Hatschek"],
		definition:
			"Ein Zeichen über einem Buchstaben oder durch ihn hindurch (Č, Ć, Đ, Š, Ž). Die Buchstabiertafel hat diese Buchstaben nicht, du buchstabierst den Grundbuchstaben und sagst bei Bedarf, dass er ein Zeichen hat.",
		lesson: "sricanje",
	},
];

export default terms;
