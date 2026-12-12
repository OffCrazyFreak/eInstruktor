import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "propisi-001",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Welche Rumpflänge passt zum Begriff Boot (brodica)?",
		options: [
			{
				id: "a",
				text: "Mehr als 2,5 m und höchstens 15 m",
				correct: true,
			},
			{
				id: "b",
				text: "Mehr als 5 m und höchstens 24 m",
				correct: false,
			},
			{
				id: "c",
				text: "Jede Länge, wenn das Fahrzeug einen Motor hat",
				correct: false,
			},
			{
				id: "d",
				text: "Höchstens 12 m",
				correct: false,
			},
		],
		explanation:
			"Ein Boot (brodica) ist ein Fahrzeug für das Meer, das länger als 2,5 m und höchstens 15 m lang ist oder Motoren mit mehr als 5 kW hat. Es darf höchstens 12 Passagiere befördern.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-002",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Was ist eine Yacht (jahta)?",
		options: [
			{
				id: "a",
				text: "Jedes Fahrzeug mit Kajüte",
				correct: false,
			},
			{
				id: "b",
				text: "Ein Fahrzeug für Sport und Freizeit, länger als 15 m, das neben der Besatzung höchstens 12 Passagiere befördern darf",
				correct: true,
			},
			{
				id: "c",
				text: "Ein Segelfahrzeug, länger als 10 m",
				correct: false,
			},
			{
				id: "d",
				text: "Ein Fahrzeug, das für mehr als 12 Passagiere zugelassen ist",
				correct: false,
			},
		],
		explanation:
			"Eine Yacht (jahta) ist für Sport und Freizeit bestimmt, ist länger als 15 m und darf neben der Besatzung höchstens 12 Passagiere befördern, egal ob sie vermietet wird.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-003",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Ein 12 m langes Fahrzeug ist für die Beförderung von 40 Passagieren zugelassen. Was ist es nach den Vorschriften?",
		options: [
			{
				id: "a",
				text: "Ein Boot (brodica), weil es kürzer als 15 m ist",
				correct: false,
			},
			{
				id: "b",
				text: "Eine Yacht (jahta)",
				correct: false,
			},
			{
				id: "c",
				text: "Ein Schiff (brod), weil es mehr als 12 Passagiere befördern darf",
				correct: true,
			},
		],
		explanation:
			"Ein Schiff (brod) ist ein Fahrzeug, das länger als 15 m oder für mehr als 12 Passagiere zugelassen ist. Eine der beiden Bedingungen reicht, deshalb kann auch ein kürzeres Fahrzeug ein Schiff sein.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-004",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Wie viele Personen dürfen gleichzeitig mit einem Fahrzeug von höchstens 2,5 m Länge fahren?",
		options: [
			{
				id: "a",
				text: "Eine",
				correct: false,
			},
			{
				id: "b",
				text: "Zwei",
				correct: true,
			},
			{
				id: "c",
				text: "Drei",
				correct: false,
			},
			{
				id: "d",
				text: "So viele, wie hineinpassen",
				correct: false,
			},
		],
		explanation:
			"Mit einem Fahrzeug von 2,5 m Länge oder kürzer dürfen gleichzeitig höchstens zwei Personen fahren.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 6",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-005",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"Ein 2,3 m langes Schlauchboot mit einem Motor von 6 kW ist nach den Vorschriften ein Boot (brodica).",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: true,
			},
			{
				id: "f",
				text: "Falsch",
				correct: false,
			},
		],
		explanation:
			"Es ist kürzer als 2,5 m, aber die gesamte Motorleistung liegt über 5 kW, und das reicht, damit es ein Boot (brodica) ist.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 4",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-006",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Wer zählt nicht zu den Passagieren?",
		options: [
			{
				id: "a",
				text: "Ein Kind unter einem Jahr",
				correct: true,
			},
			{
				id: "b",
				text: "Ein Kind unter 12 Jahren",
				correct: false,
			},
			{
				id: "c",
				text: "Die Person, der das Boot (brodica) gehört, wenn sie nicht steuert",
				correct: false,
			},
			{
				id: "d",
				text: "Eine befreundete Person, die für die Fahrt nichts zahlt",
				correct: false,
			},
		],
		explanation:
			"Passagier ist jede Person an Bord, außer Kindern unter einem Jahr und Menschen, die auf dem Fahrzeug beschäftigt sind.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-007",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"Ein 4 m langes Kajak ist nach den Vorschriften ein Boot (brodica).",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Kanus, Kajaks, Gondeln, Tretboote und Paddelbretter sind ausdrücklich keine Boote (brodice), unabhängig von der Länge.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-008",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Ein Wassermotorrad mit Wasserstrahlantrieb (skuter) ist ein Boot (brodica), das kürzer ist als:",
		options: [
			{
				id: "a",
				text: "2,5 m",
				correct: false,
			},
			{
				id: "b",
				text: "4 m",
				correct: true,
			},
			{
				id: "c",
				text: "6 m",
				correct: false,
			},
			{
				id: "d",
				text: "7 m",
				correct: false,
			},
		],
		explanation:
			"Ein Wassermotorrad (skuter) ist ein Boot (brodica) von weniger als 4 m Länge mit Motor und Strahlpumpe, auf dem eine Person sitzt, steht oder kniet.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-009",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt:
			"Wie weit von der nächsten Küste reicht das Fahrtgebiet III (područje plovidbe III)?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "III",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "6 NM",
				correct: false,
			},
			{
				id: "b",
				text: "12 NM",
				correct: true,
			},
			{
				id: "c",
				text: "20 NM",
				correct: false,
			},
			{
				id: "d",
				text: "Bis zur Grenze des Küstenmeeres",
				correct: false,
			},
		],
		explanation:
			"Das Fahrtgebiet III (područje plovidbe III) reicht bis 12 NM von der nächsten Küste des Festlands oder einer Insel. Darin liegen die engeren Gebiete IIIa (6 NM), IIIb (3 NM) und IIIc (1 NM).",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-010",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Was ist die Grenze des Fahrtgebiets II (područje plovidbe II)?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "II",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Die ganze Adria",
				correct: false,
			},
			{
				id: "b",
				text: "20 NM von der nächsten Küste des Festlands oder einer Insel",
				correct: true,
			},
			{
				id: "c",
				text: "12 NM von der Festlandküste",
				correct: false,
			},
			{
				id: "d",
				text: "Die inneren Meeresgewässer der Republik Kroatien",
				correct: false,
			},
		],
		explanation:
			"Heute reicht das Fahrtgebiet II (područje plovidbe II) bis 20 NM von der nächsten Küste.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-011",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt:
			"Bis zu welcher Entfernung von der Küste reicht das Fahrtgebiet IIIb (područje plovidbe IIIb)?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "IIIb",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "1 NM",
				correct: false,
			},
			{
				id: "b",
				text: "3 NM",
				correct: true,
			},
			{
				id: "c",
				text: "6 NM",
				correct: false,
			},
			{
				id: "d",
				text: "12 NM",
				correct: false,
			},
		],
		explanation:
			"IIIa reicht bis 6 NM, IIIb bis 3 NM und IIIc bis 1 NM von der Küste des Festlands oder einer Insel.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-012",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Was umfasst das Fahrtgebiet IV (područje plovidbe IV)?",
		options: [
			{
				id: "a",
				text: "Das Meer bis 1 NM von der Küste",
				correct: false,
			},
			{
				id: "b",
				text: "Häfen, Buchten, Flussmündungen und Flüsse, soweit sie vom Meer aus befahrbar sind",
				correct: true,
			},
			{
				id: "c",
				text: "Nur Marinas",
				correct: false,
			},
			{
				id: "d",
				text: "Alle Seen und Flüsse in Kroatien",
				correct: false,
			},
		],
		explanation:
			"Das Fahrtgebiet IV (područje plovidbe IV) sind Häfen, Buchten, Flussmündungen und Flüsse bis zu der Grenze, bis zu der sie von der Meerseite aus befahrbar sind.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-013",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "single",
		prompt:
			"Welches Boot (brodica) darf ein Skipper (voditelj brodice) der Kategorie A führen?",
		options: [
			{
				id: "a",
				text: "Ein Boot für den persönlichen Gebrauch bis 7 m mit einem Motor bis 15 kW",
				correct: true,
			},
			{
				id: "b",
				text: "Ein Boot bis 12 m mit einem Motor bis 30 kW",
				correct: false,
			},
			{
				id: "c",
				text: "Jedes Boot, aber nur im Hafen",
				correct: false,
			},
			{
				id: "d",
				text: "Eine Yacht bis 18 m",
				correct: false,
			},
		],
		explanation:
			"Kategorie A umfasst Boote für den persönlichen Gebrauch (brodice za osobne potrebe) bis 7 m Länge mit einem Antriebsmotor bis 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), NN 27/05 und Änderungen, Art. 70",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-014",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "multi",
		prompt:
			"In welchen Gebieten darf ein Skipper (voditelj brodice) der Kategorie A fahren? Markiere alle richtigen Antworten.",
		media: {
			visual: "navigation-areas-map",
			props: {
				certificate: "A",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "IIIa",
				correct: true,
			},
			{
				id: "b",
				text: "IIIc",
				correct: true,
			},
			{
				id: "c",
				text: "IV",
				correct: true,
			},
			{
				id: "d",
				text: "III (bis 12 NM)",
				correct: false,
			},
		],
		explanation:
			"Kategorie A darf in die Gebiete IIIa, IIIb, IIIc und IV, also höchstens 6 NM von der Küste. Für das Gebiet III bis 12 NM braucht man B.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), NN 27/05 und Änderungen, Art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-015",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "true-false",
		prompt:
			"Eine 16 Jahre alte Person mit dem Befähigungsnachweis B (uvjerenje) darf ein Boot (brodica) mit einem Motor von 20 kW führen.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Skipper der Kategorie B (voditelj B) dürfen ein Boot mit einem Motor über 15 kW erst ab 18 Jahren führen. Bis dahin gilt die Grenze von 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), NN 27/05 und Änderungen, Art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-016",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Wie alt musst du sein, um den Befähigungsnachweis für Skipper (uvjerenje voditelja brodice) der Kategorie B zu bekommen?",
		options: [
			{
				id: "a",
				text: "Mindestens 15",
				correct: false,
			},
			{
				id: "b",
				text: "Mindestens 16",
				correct: true,
			},
			{
				id: "c",
				text: "Mindestens 18",
				correct: false,
			},
			{
				id: "d",
				text: "Mindestens 21",
				correct: false,
			},
		],
		explanation:
			"Für Kategorie B musst du mindestens 16 Jahre alt sein, für A 15 und für C 18 Jahre.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), NN 27/05 und Änderungen, Art. 52",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-017",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Bis zu welcher Länge darf ein Skipper (voditelj brodice) der Kategorie B eine Yacht (jahta) für den persönlichen Gebrauch führen?",
		options: [
			{
				id: "a",
				text: "Bis 15 m",
				correct: false,
			},
			{
				id: "b",
				text: "Bis 18 m",
				correct: true,
			},
			{
				id: "c",
				text: "Bis 24 m",
				correct: false,
			},
			{
				id: "d",
				text: "Darf keine Yacht führen",
				correct: false,
			},
		],
		explanation:
			"Der Befähigungsnachweis B (uvjerenje) erlaubt es, eine Yacht (jahta) bis 18 m für den persönlichen Gebrauch zu führen oder eine ohne Besatzung gemietete. Für Yachten ist die Grenze 18 m Länge.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), NN 27/05 und Änderungen, Art. 81 in Verbindung mit NN 13/20, Art. 48",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-018",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"In welchem Fahrtgebiet (područje plovidbe) darf ein Wassermotorrad mit Wasserstrahlantrieb (skuter) fahren?",
		options: [
			{
				id: "a",
				text: "Nur in IIIc",
				correct: true,
			},
			{
				id: "b",
				text: "Bis IIIa",
				correct: false,
			},
			{
				id: "c",
				text: "Im ganzen Gebiet III",
				correct: false,
			},
			{
				id: "d",
				text: "Nur in Häfen",
				correct: false,
			},
		],
		explanation:
			"Ein Wassermotorrad (skuter) darf nur im Gebiet IIIc fahren, bis 1 NM von der Küste, und zwar in den inneren Meeresgewässern und im Küstenmeer der Republik Kroatien.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-019",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Ein Boot (brodica) wurde in der Entwurfskategorie D gebaut. Wo darf es fahren?",
		options: [
			{
				id: "a",
				text: "Nur im Gebiet IV",
				correct: true,
			},
			{
				id: "b",
				text: "Bis zum Gebiet III",
				correct: false,
			},
			{
				id: "c",
				text: "Überall, wenn der Skipper die Kategorie B hat",
				correct: false,
			},
		],
		explanation:
			"Die Entwurfskategorie sagt, für welches Meer das Fahrzeug gebaut wurde. Kategorie D entspricht nur dem Gebiet IV, unabhängig vom Befähigungsnachweis des Skippers.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 37",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-020",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "multi",
		prompt:
			"Welche Dokumente müssen auf einem Boot für den persönlichen Gebrauch (brodica za osobne potrebe) während der Fahrt an Bord sein? Markiere alle richtigen Antworten.",
		options: [
			{
				id: "a",
				text: "Eintragungsbescheinigung des Bootes (upisni list brodice)",
				correct: true,
			},
			{
				id: "b",
				text: "Befähigungsnachweis des Skippers (uvjerenje o osposobljenosti voditelja brodice)",
				correct: true,
			},
			{
				id: "c",
				text: "Kaufbeleg des Bootes",
				correct: false,
			},
			{
				id: "d",
				text: "Baubescheinigung",
				correct: false,
			},
		],
		explanation:
			"Eintragungsbescheinigung (upisni list) und Befähigungsnachweis (uvjerenje) des Skippers müssen immer an Bord sein. Rechnung und Baubescheinigung braucht man für die Eintragung, nicht während der Fahrt.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-021",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Auf einem Boot (brodica) steht die Kennzeichnung „ST 123456“. Was für ein Boot ist das?",
		options: [
			{
				id: "a",
				text: "Ein in Split eingetragenes Boot für den persönlichen Gebrauch",
				correct: true,
			},
			{
				id: "b",
				text: "Ein in Split eingetragenes Boot für gewerbliche Zwecke",
				correct: false,
			},
			{
				id: "c",
				text: "Ein Boot für öffentliche Zwecke",
				correct: false,
			},
			{
				id: "d",
				text: "Ein ausländisches Boot mit vorübergehendem Aufenthalt",
				correct: false,
			},
		],
		explanation:
			"Bei einem Boot für den persönlichen Gebrauch (brodica za osobne potrebe) stehen die Buchstaben des Registerhafens (luka upisa) vor der NIB (nationale Identifikationsnummer des Bootes). Ein Boot für gewerbliche Zwecke hätte die Kennzeichnung „123456 ST“, ein Boot für öffentliche Zwecke „RH 123456 ST“.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-022",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Welches Boot (brodica) muss eine Police der Pflicht-Haftpflichtversicherung haben?",
		options: [
			{
				id: "a",
				text: "Jedes Boot, das länger als 5 m ist",
				correct: false,
			},
			{
				id: "b",
				text: "Ein Boot mit einem Motor mit einer Gesamtleistung von mehr als 15 kW",
				correct: true,
			},
			{
				id: "c",
				text: "Nur ein Boot für gewerbliche Zwecke",
				correct: false,
			},
			{
				id: "d",
				text: "Nur ein Boot, das im Gebiet III fährt",
				correct: false,
			},
		],
		explanation:
			"Alle inländischen und ausländischen Boote (brodice) mit einem Antriebsmotor über 15 kW müssen in kroatischen Gewässern eine gültige Haftpflichtversicherungspolice haben.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-023",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Welches Boot (brodica) muss in das Bootsregister (očevidnik brodica) eingetragen werden, wenn die Person, der es gehört, ihren Wohnsitz in Kroatien hat?",
		options: [
			{
				id: "a",
				text: "Nur ein Boot, das länger als 7 m ist",
				correct: false,
			},
			{
				id: "b",
				text: "Ein Boot, das länger als 2,5 m ist oder einen Motor über 5 kW hat",
				correct: true,
			},
			{
				id: "c",
				text: "Nur ein Boot mit eingebautem Motor",
				correct: false,
			},
			{
				id: "d",
				text: "Nur ein Boot, das vermietet wird",
				correct: false,
			},
		],
		explanation:
			"Die Eintragung ist Pflicht für ein Boot (brodica), das länger als 2,5 m ist oder eine Gesamtmotorleistung über 5 kW hat, wenn die Person, der es gehört, ihren Wohnsitz in Kroatien hat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-024",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Innerhalb welcher Frist musst du dem Hafenkapitanat (lučka kapetanija) einen Vorfall (pomorska nezgoda) melden?",
		options: [
			{
				id: "a",
				text: "Spätestens 12 Stunden nach dem Vorfall",
				correct: true,
			},
			{
				id: "b",
				text: "Spätestens 3 Tage",
				correct: false,
			},
			{
				id: "c",
				text: "Bis zum Ende der Saison",
				correct: false,
			},
			{
				id: "d",
				text: "Nur wenn jemand verletzt ist",
				correct: false,
			},
		],
		explanation:
			"Ein Vorfall (pomorska nezgoda) wird innerhalb von höchstens 12 Stunden nach dem Ereignis gemeldet oder ab dem Zeitpunkt, zu dem du davon erfährst. Einen schwereren Seeunfall (pomorska nesreća) meldest du sofort.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten), NN 13/20, Art. 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-025",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Ein Boot (brodica) hatte einen Seeunfall (pomorska nesreća). Was muss die Person, der es gehört, vor der Weiterfahrt tun?",
		options: [
			{
				id: "a",
				text: "Eine außerordentliche Prüfung (izvanredni pregled) beantragen",
				correct: true,
			},
			{
				id: "b",
				text: "Auf die nächste regelmäßige Prüfung (redovni pregled) warten",
				correct: false,
			},
			{
				id: "c",
				text: "Nur die Versicherung informieren",
				correct: false,
			},
			{
				id: "d",
				text: "Nichts, wenn das Boot noch fährt",
				correct: false,
			},
		],
		explanation:
			"Nach einem Seeunfall muss die Seetüchtigkeit erneut festgestellt werden. Deshalb beantragt die Person, der das Boot gehört, vor der Weiterfahrt eine außerordentliche Prüfung (izvanredni pregled).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-026",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Wie oft muss ein Boot für gewerbliche Zwecke (brodica za gospodarske namjene), das jünger als 20 Jahre ist, zur regelmäßigen Prüfung (redovni pregled)?",
		options: [
			{
				id: "a",
				text: "Jedes Jahr",
				correct: false,
			},
			{
				id: "b",
				text: "Alle 2 Jahre",
				correct: true,
			},
			{
				id: "c",
				text: "Alle 5 Jahre",
				correct: false,
			},
			{
				id: "d",
				text: "Nur bei einem Eigentumswechsel",
				correct: false,
			},
		],
		explanation:
			"Boote für gewerbliche und öffentliche Zwecke (gospodarske i javne brodice) bis 20 Jahre Alter haben die regelmäßige Prüfung (redovni pregled) alle 2 Jahre, an Land alle 4 Jahre.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-027",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt: "Wer prüft Yachten (jahte) und stellt ihre Seetüchtigkeit fest?",
		options: [
			{
				id: "a",
				text: "Das Kroatische Schiffsregister (Hrvatski registar brodova, HRB)",
				correct: true,
			},
			{
				id: "b",
				text: "Die Hafenbehörde (lučka uprava)",
				correct: false,
			},
			{
				id: "c",
				text: "Das Hydrographische Institut der Republik Kroatien (Hrvatski hidrografski institut)",
				correct: false,
			},
			{
				id: "d",
				text: "Plovput",
				correct: false,
			},
		],
		explanation:
			"Boote (brodice) prüft das Hafenkapitanat (lučka kapetanija) oder seine Außenstelle (ispostava), Yachten (jahte) das Kroatische Schiffsregister (Hrvatski registar brodova), das das Zeugnis über die Seetüchtigkeit der Yacht ausstellt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-028",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Wie nah darf sich ein 8 m langes Motorboot (motorna brodica) bei normaler Fahrt der Küste nähern?",
		options: [
			{
				id: "a",
				text: "20 m",
				correct: false,
			},
			{
				id: "b",
				text: "50 m",
				correct: true,
			},
			{
				id: "c",
				text: "150 m",
				correct: false,
			},
			{
				id: "d",
				text: "200 m",
				correct: false,
			},
		],
		explanation:
			"Fahrzeuge unter 15 m dürfen nicht näher als 50 m an der Küste fahren, Fahrzeuge von 15 bis 30 m nicht näher als 150 m und Fahrzeuge über 30 m nicht näher als 300 m. Näher darfst du nur zum Einlaufen oder Anlegen, mit verminderter Geschwindigkeit.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 49 Abs. 1 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-029",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Wo dürfen ein Gleitboot (gliser) oder ein Wassermotorrad (skuter) Gleitfahrt machen?",
		options: [
			{
				id: "a",
				text: "Weiter als 50 m von der Küste entfernt",
				correct: false,
			},
			{
				id: "b",
				text: "Weiter als 150 m von der Küste entfernt",
				correct: false,
			},
			{
				id: "c",
				text: "Weiter als 300 m von der Küste entfernt, wo Gleitfahrt nicht verboten ist",
				correct: true,
			},
			{
				id: "d",
				text: "Überall außerhalb des Hafens",
				correct: false,
			},
		],
		explanation:
			"Gleitfahrt ist nur weiter als 300 m von der Küste entfernt erlaubt und nur dort, wo das Hafenkapitanat (kapetanija) sie nicht verboten hat.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 50 Abs. 2 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-030",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Mit welcher Höchstgeschwindigkeit darfst du im Streifen bis 300 m von der Küste fahren, wenn nichts anderes vorgeschrieben ist?",
		options: [
			{
				id: "a",
				text: "3 Knoten",
				correct: false,
			},
			{
				id: "b",
				text: "5 Knoten",
				correct: false,
			},
			{
				id: "c",
				text: "8 Knoten",
				correct: true,
			},
			{
				id: "d",
				text: "10 Knoten",
				correct: false,
			},
		],
		explanation:
			"Im Streifen bis 300 m von der Küste höchstens 8 Knoten, mit besonderer Vorsicht (NN 52/25, Art. 50 Abs. 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 50 Abs. 1 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-031",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "single",
		prompt:
			"Wer überwacht ein Boot (brodica), seine Ausrüstung, die Dokumente und die Besatzung?",
		options: [
			{
				id: "a",
				text: "Das Hafenkapitanat (lučka kapetanija) und seine Außenstellen (ispostave)",
				correct: true,
			},
			{
				id: "b",
				text: "Der Tourismusverband (turistička zajednica)",
				correct: false,
			},
			{
				id: "c",
				text: "Die Marina, in der das Boot festgemacht ist",
				correct: false,
			},
			{
				id: "d",
				text: "Das Hydrographische Institut der Republik Kroatien (Hrvatski hidrografski institut)",
				correct: false,
			},
		],
		explanation:
			"Die Aufsicht über Boote (brodice) führen befugte Bedienstete und Inspektionspersonal der Hafenkapitanate (lučke kapetanije) und ihrer Außenstellen (ispostave).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-032",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Welche Tauchboje (balon) zieht eine tauchende Person an der Meeresoberfläche hinter sich her?",
		options: [
			{
				id: "a",
				text: "Eine blaue mit einem Durchmesser von mindestens 20 cm",
				correct: false,
			},
			{
				id: "b",
				text: "Eine gelbe oder orange mit einem Durchmesser von mindestens 30 cm",
				correct: true,
			},
			{
				id: "c",
				text: "Eine weiße mit rotem Streifen, in beliebiger Größe",
				correct: false,
			},
			{
				id: "d",
				text: "Eine grüne mit einem Durchmesser von mindestens 50 cm",
				correct: false,
			},
		],
		explanation:
			"Wer unter Wasser fischt oder eine andere Tätigkeit unter dem Meer ausübt, muss an der Oberfläche eine gelbe oder orange Tauchboje (balon) mit einem Durchmesser von mindestens 30 cm hinter sich herziehen (NN 72/21, Art. 51). Wenn du sie siehst, fahr langsamer und umfahre sie in weitem Bogen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-033",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "true-false",
		prompt:
			"Es ist gute Praxis, die Passagiere vor dem Tanken von Bord gehen zu lassen und sie erst wieder an Bord zu nehmen, wenn der Kraftstoff getankt ist.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: true,
			},
			{
				id: "f",
				text: "Falsch",
				correct: false,
			},
		],
		explanation:
			"Benzindämpfe entzünden sich leicht, deshalb ist es sicherer, wenn beim Tanken nur die Besatzung an Bord ist. Die heute geltende Vorschrift verlangt das nicht ausdrücklich: Der Pravilnik o redu u lukama (Verordnung über die Ordnung in den Häfen, NN 72/21, Art. 38) verweist für die Kraftstoffversorgung auf die Vorschriften über gefährliche Stoffe.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-034",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "single",
		prompt:
			"Ein Boot (brodica) von 9 m fährt 0,5 NM vom Hafeneingang entfernt und begegnet einer großen Fähre. Was gilt?",
		options: [
			{
				id: "a",
				text: "Das Boot muss der Fähre ausweichen",
				correct: true,
			},
			{
				id: "b",
				text: "Vorrang hat, wer von rechts kommt",
				correct: false,
			},
			{
				id: "c",
				text: "Die Fähre muss ausweichen, weil sie schneller ist",
				correct: false,
			},
			{
				id: "d",
				text: "Vorrang hat, wer zuerst hupt",
				correct: false,
			},
		],
		explanation:
			"Fahrzeuge bis 20 m Länge müssen in Häfen und in einem Halbkreis von 1 NM um den Hafeneingang größeren Fahrzeugen ausweichen (NN 52/25, Art. 46 Abs. 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 46 Abs. 1 (NN 52/25)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-035",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "multi",
		prompt: "Was ist im Hafen verboten? Markiere alle richtigen Antworten.",
		options: [
			{
				id: "a",
				text: "Ein Boot an einem Schifffahrtszeichen festmachen",
				correct: true,
			},
			{
				id: "b",
				text: "Baden oder Tauchen",
				correct: true,
			},
			{
				id: "c",
				text: "Mit verminderter Geschwindigkeit zum Liegeplatz fahren",
				correct: false,
			},
			{
				id: "d",
				text: "Den Propeller laufen lassen, wenn du nicht manövrierst",
				correct: true,
			},
		],
		explanation:
			"Im Hafen ist es verboten, sich an Anlagen für die Sicherheit der Schifffahrt festzumachen (Art. 45 Abs. 1 Nr. 3) und den Propeller laufen zu lassen, außer für ein nötiges Manöver (Nr. 11). Baden, Schwimmen und Tauchen im Hafen sind ausnahmslos verboten (Art. 49). Langsam zum Liegeplatz zu fahren ist genau das, was nötig ist.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Verordnung über die Bedingungen und die Art der Aufrechterhaltung der Ordnung in den Häfen), Art. 45 und 49 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-036",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Wie weit mindestens vom Ufer eines natürlichen Badeplatzes darfst du ankern?",
		options: [
			{
				id: "a",
				text: "50 m",
				correct: false,
			},
			{
				id: "b",
				text: "100 m",
				correct: false,
			},
			{
				id: "c",
				text: "150 m",
				correct: true,
			},
			{
				id: "d",
				text: "300 m",
				correct: false,
			},
		],
		explanation:
			"Art. 53 Abs. 9 NN 52/25 verbietet das Ankern näher als 150 m vom Ufer eines natürlichen Badeplatzes.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 53 Abs. 9 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-037",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "true-false",
		prompt:
			"Für Kategorie B ist der praktische Unterricht vor der Prüfung schon Pflicht.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Der praktische Unterricht für B ist durch die Reform erst angekündigt. Die Vorschrift ist noch nicht erlassen, deshalb gelten für A und B das Alter und die bestandene Prüfung.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-038",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "true-false",
		prompt:
			"Für die Prüfung zum Befähigungsnachweis (ispit za voditelja brodice) der Kategorie A oder B musst du zuerst einen Kurs abschließen.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Für A und B sind nur das Alter und die bestandene Prüfung Voraussetzung. Ein Kurs kann dir helfen, ist aber nicht Pflicht.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-039",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "single",
		prompt:
			"Wie läuft die Prüfung zum Befähigungsnachweis (ispit za voditelja brodice) ab?",
		options: [
			{
				id: "a",
				text: "Mündliche Prüfung vor einer dreiköpfigen Kommission",
				correct: true,
			},
			{
				id: "b",
				text: "Ein Computertest mit 20 Fragen",
				correct: false,
			},
			{
				id: "c",
				text: "Eine Fahrt mit dem Boot und einer prüfenden Person",
				correct: false,
			},
			{
				id: "d",
				text: "Ein schriftlicher Test, der per Post geschickt wird",
				correct: false,
			},
		],
		explanation:
			"Die Prüfung ist mündlich, vor einer dreiköpfigen Kommission, nach Fächern. Computerprüfung und praktische Fahrt sind vorerst nur angekündigt.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-040",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Wie weit vom Ufer eines natürlichen Badeplatzes dürfen Badegäste schwimmen?",
		options: [
			{
				id: "a",
				text: "Höchstens 50 m",
				correct: false,
			},
			{
				id: "b",
				text: "Höchstens 100 m",
				correct: true,
			},
			{
				id: "c",
				text: "Höchstens 150 m",
				correct: false,
			},
			{
				id: "d",
				text: "Höchstens 300 m",
				correct: false,
			},
		],
		explanation:
			"Badegästen ist es verboten, weiter als 100 m vom Ufer eines natürlichen Badeplatzes zu schwimmen (NN 72/21, Art. 53 Abs. 2). Eine Ausnahme ist das Schwimmen neben dem eigenen sicher geankerten Fahrzeug, dessen Propeller still steht.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Verordnung über die Bedingungen und die Art der Aufrechterhaltung der Ordnung in den Häfen), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-041",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Wo dürfen Badegäste an einem eingerichteten Badeplatz schwimmen?",
		options: [
			{
				id: "a",
				text: "Nur innerhalb des abgegrenzten Wasserbereichs des Badeplatzes",
				correct: true,
			},
			{
				id: "b",
				text: "Bis 100 m vom Ufer, auch außerhalb der Absperrung",
				correct: false,
			},
			{
				id: "c",
				text: "Bis 50 m von der Absperrung",
				correct: false,
			},
			{
				id: "d",
				text: "Überall, wo keine Boote sind",
				correct: false,
			},
		],
		explanation:
			"An einem eingerichteten Badeplatz dürfen Badegäste nur innerhalb des abgegrenzten Wasserbereichs schwimmen (NN 72/21, Art. 53 Abs. 1). Die Absperrung bilden Bojen und ein Seil.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Verordnung über die Bedingungen und die Art der Aufrechterhaltung der Ordnung in den Häfen), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-042",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Wer gut schwimmen kann, darf auch außerhalb der Absperrung eines eingerichteten Badeplatzes schwimmen.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Das Verbot gilt für alle Badegäste, egal wie gut sie schwimmen: Außerhalb des abgegrenzten Wasserbereichs eines eingerichteten Badeplatzes darf nicht geschwommen werden (NN 72/21, Art. 53 Abs. 1). Eine Ausnahme ist das Schwimmen neben dem eigenen sicher geankerten Fahrzeug, dessen Propeller still steht.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Verordnung über die Bedingungen und die Art der Aufrechterhaltung der Ordnung in den Häfen), Art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-043",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Ein Motorboot (motorna brodica) darf langsam durch einen eingerichteten Badeplatz fahren, wenn es auf die Badegäste achtet.",
		options: [
			{
				id: "t",
				text: "Richtig",
				correct: false,
			},
			{
				id: "f",
				text: "Falsch",
				correct: true,
			},
		],
		explanation:
			"Im Bereich eines eingerichteten Badeplatzes ist die Fahrt von Wasserfahrzeugen verboten (NN 72/21, Art. 50 Abs. 2). Erlaubt sind nur Tretboot und Paddelbrett (NN 52/25, Art. 49 Abs. 5).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (Verordnung über die Bedingungen und die Art der Aufrechterhaltung der Ordnung in den Häfen), Art. 50 Abs. 2 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-044",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Wie viel Alkohol im Blut darf ein Skipper (voditelj brodice) während der Fahrt höchstens haben?",
		options: [
			{
				id: "a",
				text: "Keinen, 0,0 g/kg",
				correct: false,
			},
			{
				id: "b",
				text: "Höchstens 0,5 g/kg",
				correct: true,
			},
			{
				id: "c",
				text: "Höchstens 0,8 g/kg",
				correct: false,
			},
			{
				id: "d",
				text: "Höchstens 1,0 g/kg",
				correct: false,
			},
		],
		explanation:
			"Schiffsführung (zapovjednik), Besatzungsmitglieder und Skipper (voditelj brodice) dürfen höchstens 0,5 g/kg Alkohol im Blut haben (Pomorski zakonik, Art. 134 Abs. 2). Drogen und andere Stoffe, die das Bewusstsein verändern, sind völlig verboten.",
		ruleRef: "Pomorski zakonik (Seegesetzbuch), Art. 134 Abs. 2",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
