import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "izbjegavanje-sudara-001",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Woran erkennst du am leichtesten, dass bei einem sich nähernden Fahrzeug Kollisionsgefahr besteht?",
		media: {
			visual: "collision-situations",
			props: { focus: "constant-bearing" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Die Richtung, in der du es siehst (die Peilung, azimut), ändert sich nicht, und es kommt immer näher",
				correct: true,
			},
			{ id: "b", text: "Das Fahrzeug ist größer als deins", correct: false },
			{
				id: "c",
				text: "Das Fahrzeug bewegt sich schnell auf dein Heck zu",
				correct: false,
			},
			{
				id: "d",
				text: "Das Fahrzeug hat die Seitenlichter an",
				correct: false,
			},
		],
		explanation:
			"Siehst du das Fahrzeug ständig in derselben Richtung, während der Abstand kleiner wird, führen die Kurse von dir und ihm zum selben Punkt. Dann besteht Kollisionsgefahr.",
		ruleRef: "KVR (COLREG), Regel 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-002",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Ein Fahrzeug ist an deiner Steuerbordseite, und der Winkel, unter dem du es zu deinem Bug siehst, wird schnell kleiner (es wandert zu deinem Bug hin). Was bedeutet das?",
		options: [
			{ id: "a", text: "Es fährt vor deinem Bug vorbei", correct: true },
			{ id: "b", text: "Es fährt hinter deinem Heck vorbei", correct: false },
			{ id: "c", text: "Ein Zusammenstoß ist sicher", correct: false },
			{ id: "d", text: "Das Fahrzeug steht still", correct: false },
		],
		explanation:
			"Wird der Winkel zum Bug (pramčani kut) schnell kleiner, wandert das andere Fahrzeug zu deinem Bug hin und fährt vor dir vorbei. Wird er schnell größer, fährt es hinter deinem Heck vorbei. Ändert er sich nicht, besteht Kollisionsgefahr.",
		ruleRef: "KVR (COLREG), Regel 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-003",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Ein Fahrzeug, das einen Zusammenstoß vermeidet, soll eine Reihe kleiner Kursänderungen machen, um andere nicht zu verwirren.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Kleine Änderungen bemerkt das andere Fahrzeug nicht. Das Manöver muss rechtzeitig und so groß sein, dass man es sofort sieht, und eine Reihe kleiner Änderungen soll vermieden werden.",
		ruleRef: "KVR (COLREG), Regel 8",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-004",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "Was ist eine sichere Geschwindigkeit?",
		options: [
			{
				id: "a",
				text: "Eine Geschwindigkeit, mit der du einen Zusammenstoß rechtzeitig vermeiden und auf einer den Umständen angemessenen Strecke anhalten kannst",
				correct: true,
			},
			{ id: "b", text: "Immer höchstens 5 Knoten", correct: false },
			{
				id: "c",
				text: "Die höchste Geschwindigkeit, die der Motor leisten kann",
				correct: false,
			},
			{
				id: "d",
				text: "Die Geschwindigkeit, die das Hafenkapitanat (lučka kapetanija) für die ganze Adria vorschreibt",
				correct: false,
			},
		],
		explanation:
			"Eine sichere Geschwindigkeit (sigurna brzina) ist keine feste Zahl. Sie hängt von Sicht, Verkehr, Wind, See und deinem Fahrzeug ab und muss dir genug Zeit und Platz lassen, um einen Zusammenstoß zu vermeiden.",
		ruleRef: "KVR (COLREG), Regel 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-005",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "multi",
		prompt:
			"Wovon hängt die sichere Geschwindigkeit ab? (Wähle alle richtigen Antworten aus.)",
		options: [
			{ id: "a", text: "Von der Sicht", correct: true },
			{ id: "b", text: "Von der Verkehrsdichte", correct: true },
			{ id: "c", text: "Von der Farbe des Rumpfes", correct: false },
			{ id: "d", text: "Von Wind, See und Strömungen", correct: true },
		],
		explanation:
			"Bei der Wahl der sicheren Geschwindigkeit achtest du auf die Sicht, den Verkehr, den Zustand von Wind, See und Strömungen und darauf, wie schnell dein Fahrzeug anhalten oder abdrehen kann.",
		ruleRef: "KVR (COLREG), Regel 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-006",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Ausguck halten heißt nur, um dich zu schauen; zuzuhören ist nicht nötig.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Ausguck (osmatranje) hältst du mit Sehen und Hören und mit allen anderen Mitteln, die du hast (zum Beispiel Radar). Im Nebel ist das Gehör oft wichtiger als das Sehen.",
		ruleRef: "KVR (COLREG), Regel 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-007",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Du weißt nicht sicher, ob Kollisionsgefahr besteht. Wie gehst du vor?",
		options: [
			{
				id: "a",
				text: "Du nimmst an, dass die Gefahr besteht, und handelst entsprechend",
				correct: true,
			},
			{ id: "b", text: "Du wartest, bis es sich klärt", correct: false },
			{
				id: "c",
				text: "Du beschleunigst, um schnell vorbeizukommen",
				correct: false,
			},
			{
				id: "d",
				text: "Du überlässt die Entscheidung dem anderen Fahrzeug",
				correct: false,
			},
		],
		explanation:
			"Die Regeln sagen, dass im Zweifel Gefahr angenommen wird. Besser früh und unnötig abdrehen als zu spät.",
		ruleRef: "KVR (COLREG), Regel 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-008",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Zwei Maschinenfahrzeuge fahren aufeinander zu, Bug auf Bug. Was tun sie?",
		media: { visual: "collision-situations", props: { situation: "head-on" } },
		options: [
			{
				id: "a",
				text: "Beide ändern den Kurs nach Steuerbord",
				correct: true,
			},
			{
				id: "b",
				text: "Beide ändern den Kurs nach Backbord",
				correct: false,
			},
			{
				id: "c",
				text: "Das kleinere Fahrzeug dreht ab, das größere behält den Kurs",
				correct: false,
			},
			{ id: "d", text: "Das langsamere hält an", correct: false },
		],
		explanation:
			"Bei entgegengesetzten Kursen (susret u protukursu) hat kein Fahrzeug Vorrang. Beide Fahrzeuge drehen nach Steuerbord (udesno) ab und passieren sich Backbord an Backbord.",
		ruleRef: "KVR (COLREG), Regel 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-009",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Nachts siehst du genau vor dir das rote und das grüne Seitenlicht und darüber ein weißes Topplicht. Du bist ein Maschinenfahrzeug. Was tust du?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{
				id: "a",
				text: "Du drehst rechtzeitig und deutlich nach Steuerbord ab",
				correct: true,
			},
			{
				id: "b",
				text: "Du behältst den Kurs, weil du Vorrang hast",
				correct: false,
			},
			{ id: "c", text: "Du drehst nach Backbord ab", correct: false },
			{
				id: "d",
				text: "Du schaltest die Lichter aus, damit man dich besser sieht",
				correct: false,
			},
		],
		explanation:
			"Beide Seitenlichter und das Topplicht bedeuten, dass dir ein Fahrzeug entgegenkommt. Das ist eine Begegnung auf entgegengesetzten Kursen, also drehst du nach Steuerbord ab.",
		ruleRef: "KVR (COLREG), Regel 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-010",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Wie muss eine Kursänderung sein, mit der du einen Zusammenstoß vermeidest?",
		options: [
			{
				id: "a",
				text: "Rechtzeitig und so groß, dass das andere Fahrzeug sie sofort bemerkt",
				correct: true,
			},
			{
				id: "b",
				text: "So klein wie möglich, damit du nicht viel Zeit verlierst",
				correct: false,
			},
			{
				id: "c",
				text: "Im letzten Moment, damit das andere Fahrzeug nicht mehr reagieren kann",
				correct: false,
			},
			{
				id: "d",
				text: "Schrittweise, ein Grad pro Minute",
				correct: false,
			},
		],
		explanation:
			"Das andere Fahrzeug muss klar sehen, was du tust. Darum ist die Änderung früh, entschlossen und groß, und keine Reihe kleiner Drehungen.",
		ruleRef: "KVR (COLREG), Regel 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-011",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "true-false",
		prompt:
			"Bei einer Begegnung von zwei Maschinenfahrzeugen darfst du nach Backbord abdrehen, wenn es für dich einfacher ist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Dreht eines nach Backbord und das andere nach Steuerbord ab, fahren sie wieder aufeinander zu. Darum gibt es nur eine Regel: Beide drehen nach Steuerbord ab.",
		ruleRef: "KVR (COLREG), Regel 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-012",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Die Kurse von zwei Maschinenfahrzeugen kreuzen sich, und es besteht Kollisionsgefahr. Wer weicht aus?",
		media: { visual: "collision-situations", props: { situation: "crossing" } },
		options: [
			{
				id: "a",
				text: "Das Fahrzeug, das das andere an seiner Steuerbordseite sieht",
				correct: true,
			},
			{
				id: "b",
				text: "Das Fahrzeug, das das andere an seiner Backbordseite sieht",
				correct: false,
			},
			{ id: "c", text: "Das kleinere Fahrzeug", correct: false },
			{ id: "d", text: "Das schnellere Fahrzeug", correct: false },
		],
		explanation:
			"Das Fahrzeug, das das andere an seiner Steuerbordseite (desna strana) hat, weicht aus. Das Fahrzeug, das das andere an seiner Backbordseite (lijeva strana) hat, ist Kurshalter und behält Kurs und Geschwindigkeit bei.",
		ruleRef: "KVR (COLREG), Regel 15",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-013",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Du steuerst ein Motorboot. Ein anderes Maschinenfahrzeug kommt dir von Backbord entgegen, und die Kurse kreuzen sich. Was tust du?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "stand-on" },
		},
		options: [
			{
				id: "a",
				text: "Du behältst Kurs und Geschwindigkeit bei und beobachtest es aufmerksam",
				correct: true,
			},
			{
				id: "b",
				text: "Du drehst sofort nach Backbord ab",
				correct: false,
			},
			{ id: "c", text: "Du hältst sofort an", correct: false },
			{
				id: "d",
				text: "Du beschleunigst, um vor ihm durchzufahren",
				correct: false,
			},
		],
		explanation:
			"Du hast Vorrang, also bleibst du berechenbar: gleicher Kurs, gleiche Geschwindigkeit. Du behältst es im Auge und kannst reagieren, wenn es nicht ausweicht.",
		ruleRef: "KVR (COLREG), Regel 17",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-014",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Wie weichst du am besten einem Fahrzeug aus, das dir von Steuerbord entgegenkommt?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "give-way" },
		},
		options: [
			{
				id: "a",
				text: "Du drehst nach Steuerbord ab und fährst hinter seinem Heck vorbei",
				correct: true,
			},
			{
				id: "b",
				text: "Du beschleunigst und fährst vor seinem Bug vorbei",
				correct: false,
			},
			{
				id: "c",
				text: "Du drehst nach Backbord ab, und die Fahrzeuge fahren parallel zueinander",
				correct: false,
			},
			{
				id: "d",
				text: "Du gibst fünf kurze Töne und fährst weiter",
				correct: false,
			},
		],
		explanation:
			"Das ausweichpflichtige Fahrzeug (plovilo koje se uklanja) soll vermeiden, vor dem Bug des anderen Fahrzeugs vorbeizufahren. Am klarsten ist es, nach Steuerbord abzudrehen und hinter seinem Heck vorbeizufahren oder abzubremsen und es passieren zu lassen.",
		ruleRef: "KVR (COLREG), Regeln 15 und 16",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-015",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Nachts siehst du an Steuerbord ein rotes Seitenlicht und ein Topplicht, und die Peilung zu ihnen ändert sich nicht. Dein Fahrzeug und das andere sind Maschinenfahrzeuge. Wer weicht aus?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "port" },
		},
		options: [
			{ id: "a", text: "Du", correct: true },
			{ id: "b", text: "Das andere Fahrzeug", correct: false },
			{
				id: "c",
				text: "Niemand, beide behalten den Kurs bei",
				correct: false,
			},
			{ id: "d", text: "Beide drehen nach Backbord ab", correct: false },
		],
		explanation:
			"Du siehst sein rotes Licht, das Backbordlicht, und es ist an deiner Steuerbordseite. Darum bist du ausweichpflichtig. Einfache Regel: Siehst du Rot, weichst du aus.",
		ruleRef: "KVR (COLREG), Regel 15",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-016",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Du hast Vorrang, aber das Fahrzeug, das ausweichen müsste, unternimmt nichts und kommt immer näher. Was tust du zuerst?",
		options: [
			{
				id: "a",
				text: "Du gibst mindestens fünf kurze Schallsignale",
				correct: true,
			},
			{
				id: "b",
				text: "Du drehst nach Backbord auf es zu",
				correct: false,
			},
			{
				id: "c",
				text: "Du beschleunigst, um vor ihm durchzufahren",
				correct: false,
			},
			{
				id: "d",
				text: "Du tust nichts, du hast ja Vorrang",
				correct: false,
			},
		],
		explanation:
			"Fünf kurze Töne warnen, dass du an seiner Absicht zweifelst. Reagiert es weiter nicht, darfst auch du manövrieren, und wenn der Zusammenstoß nicht mehr allein durch das andere Fahrzeug zu vermeiden ist, musst du es.",
		ruleRef: "KVR (COLREG), Regeln 17 und 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-017",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "multi",
		prompt:
			"Ein Fahrzeug mit Vorrang sieht, dass das andere nicht ausweicht. Was ist richtig? (Wähle alle richtigen Antworten aus.)",
		options: [
			{
				id: "a",
				text: "Ein Signal aus mindestens fünf kurzen Tönen geben",
				correct: true,
			},
			{
				id: "b",
				text: "Manövrieren, wenn der Zusammenstoß nicht mehr allein durch das andere Fahrzeug zu vermeiden ist",
				correct: true,
			},
			{
				id: "c",
				text: "Nach Backbord abdrehen, auf das Fahrzeug zu, das an seiner Backbordseite ist",
				correct: false,
			},
			{
				id: "d",
				text: "Beschleunigen und vor seinem Bug vorbeifahren",
				correct: false,
			},
		],
		explanation:
			"Ein Fahrzeug mit Vorrang warnt und vermeidet im äußersten Notfall den Zusammenstoß selbst. Es darf nicht nach Backbord auf das Fahrzeug zu abdrehen, das an seiner Backbordseite ist, weil es ihm direkt in den Weg fahren würde.",
		ruleRef: "KVR (COLREG), Regel 17",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-018",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Wann gilt, dass du ein anderes Fahrzeug überholst?",
		media: {
			visual: "collision-situations",
			props: { situation: "overtaking" },
		},
		options: [
			{
				id: "a",
				text: "Wenn du dich ihm aus einer Richtung von mehr als 22,5° achterlicher als querab näherst",
				correct: true,
			},
			{
				id: "b",
				text: "Wenn du schneller bist als es, aus jeder Richtung",
				correct: false,
			},
			{
				id: "c",
				text: "Wenn du dich ihm genau von der Seite näherst",
				correct: false,
			},
			{ id: "d", text: "Nur im engen Fahrwasser", correct: false },
		],
		explanation:
			"Du überholst (pretjecanje), wenn du aus dem Sektor seines Hecklichts (krmeno svjetlo) kommst, mehr als 22,5° achterlicher als querab (iza poprečnice). Nachts siehst du dann nur sein Hecklicht.",
		ruleRef: "KVR (COLREG), Regel 13",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-019",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Wer weicht beim Überholen aus?",
		options: [
			{ id: "a", text: "Das überholende Fahrzeug", correct: true },
			{ id: "b", text: "Das überholte Fahrzeug", correct: false },
			{ id: "c", text: "Das kleinere Fahrzeug", correct: false },
			{ id: "d", text: "Immer das Maschinenfahrzeug", correct: false },
		],
		explanation:
			"Das überholende Fahrzeug weicht immer aus, unabhängig von der Fahrzeugart. Das Fahrzeug vorn behält Kurs und Geschwindigkeit bei.",
		ruleRef: "KVR (COLREG), Regel 13",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-020",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "true-false",
		prompt:
			"Ein Segelfahrzeug, das ein Motorboot überholt, hat Vorrang, weil es ein Segelfahrzeug ist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Die Regel zum Überholen ist stärker als der Vorrang des Segelfahrzeugs. Ein überholendes Segelfahrzeug muss wie jedes andere Fahrzeug ausweichen.",
		ruleRef: "KVR (COLREG), Regeln 13 und 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-021",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Nachts siehst du vor dir nur ein einzelnes weißes Hecklicht und näherst dich ihm langsam. In welcher Situation bist du?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
		},
		options: [
			{
				id: "a",
				text: "Du überholst es und du weichst aus",
				correct: true,
			},
			{
				id: "b",
				text: "Entgegengesetzte Kurse, beide drehen nach Steuerbord ab",
				correct: false,
			},
			{
				id: "c",
				text: "Kreuzende Kurse, bei denen du Vorrang hast",
				correct: false,
			},
			{
				id: "d",
				text: "Es ist ein Fahrzeug vor Anker, also gelten keine Regeln",
				correct: false,
			},
		],
		explanation:
			"Nur ein Hecklicht bedeutet, dass du das Fahrzeug von hinten siehst. Näherst du dich ihm, überholst du und weichst aus. Pass auf: Ein Fahrzeug vor Anker zeigt ein weißes Rundumlicht und sieht ähnlich aus, also beobachte, ob sich der Abstand ändert.",
		ruleRef: "KVR (COLREG), Regel 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-022",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Auf offener See überholst du ein langsameres Fahrzeug. Auf welcher Seite darfst du vorbeifahren?",
		options: [
			{
				id: "a",
				text: "Auf jeder Seite, aber du darfst ihm nicht den Kurs vor dem Bug schneiden",
				correct: true,
			},
			{ id: "b", text: "Nur auf seiner Backbordseite", correct: false },
			{ id: "c", text: "Nur auf seiner Steuerbordseite", correct: false },
			{
				id: "d",
				text: "Auf keiner, auf offener See ist Überholen verboten",
				correct: false,
			},
		],
		explanation:
			"Auf offener See wählst du die Seite nach dem Verkehr um dich herum. Halte sicheren Abstand und fahre ihm nicht vor den Bug, bis du ganz an ihm vorbei bist.",
		ruleRef: "KVR (COLREG), Regel 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-023",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Zwei Segelfahrzeuge bekommen den Wind von verschiedenen Seiten. Welches weicht aus?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-opposite-tacks" },
		},
		options: [
			{
				id: "a",
				text: "Das Fahrzeug, das den Wind von Backbord bekommt",
				correct: true,
			},
			{
				id: "b",
				text: "Das Fahrzeug, das den Wind von Steuerbord bekommt",
				correct: false,
			},
			{ id: "c", text: "Das kleinere Fahrzeug", correct: false },
			{
				id: "d",
				text: "Das Fahrzeug, das näher an der Küste ist",
				correct: false,
			},
		],
		explanation:
			"Bekommen die Fahrzeuge den Wind von verschiedenen Seiten, weicht das Segelfahrzeug aus, das den Wind von Backbord bekommt.",
		ruleRef: "KVR (COLREG), Regel 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-024",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Zwei Segelfahrzeuge bekommen den Wind von derselben Seite. Welches weicht aus?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-same-tack" },
		},
		options: [
			{
				id: "a",
				text: "Das Fahrzeug in Luv (näher am Wind)",
				correct: true,
			},
			{ id: "b", text: "Das Fahrzeug in Lee", correct: false },
			{ id: "c", text: "Das schnellere Fahrzeug", correct: false },
			{ id: "d", text: "Keines, beide behalten den Kurs bei", correct: false },
		],
		explanation:
			"Das Segelfahrzeug in Luv (privjetrina) bekommt den Wind zuerst und manövriert leichter, also weicht es aus. Das Segelfahrzeug in Lee (zavjetrina) hat Vorrang.",
		ruleRef: "KVR (COLREG), Regel 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-025",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Wie bestimmst du, welche Seite eines Segelfahrzeugs die Luvseite ist?",
		options: [
			{
				id: "a",
				text: "Es ist die Seite gegenüber der, auf der das Großsegel steht",
				correct: true,
			},
			{ id: "b", text: "Es ist immer die Steuerbordseite", correct: false },
			{
				id: "c",
				text: "Es ist die Seite, auf der das Großsegel steht",
				correct: false,
			},
			{
				id: "d",
				text: "Es ist die Seite, die der Küste zugewandt ist",
				correct: false,
			},
		],
		explanation:
			"Der Wind drückt das Großsegel auf die Seite, die der Seite gegenüberliegt, von der er weht. Darum ist die Luvseite die Seite gegenüber der, auf der das Großsegel steht.",
		ruleRef: "KVR (COLREG), Regel 12",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-026",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Ein Motorboot und ein Segelfahrzeug unter Segeln kreuzen ihre Kurse. Wer weicht aus?",
		media: {
			visual: "collision-situations",
			props: { situation: "power-vs-sail" },
		},
		options: [
			{ id: "a", text: "Das Motorboot", correct: true },
			{ id: "b", text: "Das Segelfahrzeug", correct: false },
			{
				id: "c",
				text: "Das Fahrzeug, das das andere an seiner Steuerbordseite sieht",
				correct: false,
			},
			{ id: "d", text: "Das kleinere Fahrzeug", correct: false },
		],
		explanation:
			"Ein Maschinenfahrzeug weicht einem Segelfahrzeug unter Segeln aus. Ausnahmen sind das Überholen (wer überholt, weicht aus) und das enge Fahrwasser, wo ein Segelfahrzeug ein großes Schiff nicht behindern darf.",
		ruleRef: "KVR (COLREG), Regel 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-027",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Ein Segelfahrzeug unter Segeln und ein fischendes Fahrzeug, das mit dem Netz fischt, nähern sich einander. Wer weicht aus?",
		options: [
			{ id: "a", text: "Das Segelfahrzeug", correct: true },
			{ id: "b", text: "Das fischende Fahrzeug", correct: false },
			{ id: "c", text: "Beide drehen nach Steuerbord ab", correct: false },
			{ id: "d", text: "Das schnellere Fahrzeug", correct: false },
		],
		explanation:
			"Ein fischendes Fahrzeug kann nur schwer manövrieren, weil es an seine Netze gebunden ist. Darum weicht das Segelfahrzeug ihm aus.",
		ruleRef: "KVR (COLREG), Regel 18",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-028",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Eine Motoryacht und ein Schiff mit zwei roten Rundumlichtern. Wer weicht aus?",
		options: [
			{ id: "a", text: "Die Motoryacht", correct: true },
			{
				id: "b",
				text: "Das Schiff mit den zwei roten Lichtern",
				correct: false,
			},
			{
				id: "c",
				text: "Das Fahrzeug, das auf der Backbordseite ist",
				correct: false,
			},
			{ id: "d", text: "Beide drehen nach Backbord ab", correct: false },
		],
		explanation:
			"Zwei rote Lichter bedeuten, dass das Schiff manövrierunfähig ist (nesposoban za manevar). Ein solches Schiff kann nicht ausweichen, darum weichen alle ihm aus.",
		ruleRef: "KVR (COLREG), Regel 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-029",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Ein Schlepper mit Anhang zeigt Rot, Weiß, Rot, weil er wegen des Anhangs nicht leicht ausweichen kann. Ein Segelfahrzeug nähert sich ihm. Wer weicht aus?",
		options: [
			{ id: "a", text: "Das Segelfahrzeug", correct: true },
			{ id: "b", text: "Der Schlepper", correct: false },
			{ id: "c", text: "Beide drehen nach Steuerbord ab", correct: false },
			{ id: "d", text: "Das schnellere Fahrzeug", correct: false },
		],
		explanation:
			"Ein manövrierbehindertes Fahrzeug (ograničeno u manevriranju) hat Vorrang auch vor einem Segelfahrzeug. Ein Schlepper ist nur dann manövrierbehindert, wenn der Anhang seine Fähigkeit, vom Kurs abzuweichen, erheblich einschränkt (Regel 3(g)(vi)). Sonst ist er ein Maschinenfahrzeug, und dann hat das Segelfahrzeug Vorrang.",
		ruleRef: "KVR (COLREG), Regeln 18 und 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-030",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Wie lautet die Reihenfolge, von dem Fahrzeug, dem alle ausweichen, bis zu dem, das am meisten ausweicht?",
		options: [
			{
				id: "a",
				text: "Manövrierunfähig und manövrierbehindert, fischendes Fahrzeug, Segelfahrzeug, Maschinenfahrzeug",
				correct: true,
			},
			{
				id: "b",
				text: "Maschinenfahrzeug, Segelfahrzeug, fischendes Fahrzeug, manövrierunfähig",
				correct: false,
			},
			{
				id: "c",
				text: "Segelfahrzeug, Maschinenfahrzeug, fischendes Fahrzeug, manövrierunfähig",
				correct: false,
			},
			{
				id: "d",
				text: "Fischendes Fahrzeug, Segelfahrzeug, manövrierunfähig, Maschinenfahrzeug",
				correct: false,
			},
		],
		explanation:
			"Je schwerer sich ein Fahrzeug bewegen kann, desto weiter oben steht es in der Liste. Ein Maschinenfahrzeug bewegt sich am leichtesten, darum weicht es allen über ihm aus. Ein durch seinen Tiefgang behindertes Fahrzeug (ograničeno gazom) darf nicht behindert werden.",
		ruleRef: "KVR (COLREG), Regel 18",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-031",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt: "Auf welcher Seite eines engen Fahrwassers fährst du?",
		media: {
			visual: "collision-situations",
			props: { situation: "narrow-channel" },
		},
		options: [
			{
				id: "a",
				text: "So dicht am rechten Rand des Fahrwassers, wie es sicher ist",
				correct: true,
			},
			{ id: "b", text: "In der Mitte des Fahrwassers", correct: false },
			{ id: "c", text: "So dicht wie möglich am linken Rand", correct: false },
			{ id: "d", text: "Egal, es hängt vom Wind ab", correct: false },
		],
		explanation:
			"Im engen Fahrwasser (uski kanal) hältst du dich so weit rechts, wie es sicher und möglich ist. So hat jedes Fahrzeug aus der Gegenrichtung seine eigene Seite.",
		ruleRef: "KVR (COLREG), Regel 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-032",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"Du fährst mit einem 8 m langen Boot durch ein enges Fahrwasser. Dir entgegen kommt ein großes Schiff, das nur innerhalb des Fahrwassers sicher fahren kann. Was gilt?",
		options: [
			{
				id: "a",
				text: "Du darfst seine Durchfahrt nicht behindern, du gehst ihm rechtzeitig aus dem Weg",
				correct: true,
			},
			{
				id: "b",
				text: "Es muss dir ausweichen, weil es größer ist",
				correct: false,
			},
			{
				id: "c",
				text: "Beide halten in der Mitte des Fahrwassers an",
				correct: false,
			},
			{
				id: "d",
				text: "Vorrang hat, wer zuerst in das Fahrwasser eingefahren ist",
				correct: false,
			},
		],
		explanation:
			"Fahrzeuge unter 20 m Länge und Segelfahrzeuge dürfen ein Fahrzeug nicht behindern, das nur innerhalb des Fahrwassers sicher fahren kann.",
		ruleRef: "KVR (COLREG), Regel 9",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-033",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "B",
		type: "single",
		prompt: "Du musst ein Verkehrstrennungsgebiet queren. Wie machst du das?",
		options: [
			{
				id: "a",
				text: "Möglichst im rechten Winkel zur Verkehrsrichtung",
				correct: true,
			},
			{
				id: "b",
				text: "In einem spitzen Winkel, um möglichst lange mit dem Verkehr zu fahren",
				correct: false,
			},
			{
				id: "c",
				text: "Du fährst an der Trennzone entlang, bis du eine Lücke findest",
				correct: false,
			},
			{
				id: "d",
				text: "Das Queren eines Verkehrstrennungsgebiets ist verboten",
				correct: false,
			},
		],
		explanation:
			"Du querst mit einem Kurs, der möglichst im rechten Winkel zur Verkehrsrichtung liegt. So bist du am kürzesten im Verkehrsstreifen, und die anderen sehen dich klar.",
		ruleRef: "KVR (COLREG), Regel 10",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-034",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"Am Hafeneingang begegnen sich zwei Boote von 8 m, eines läuft aus, das andere ein. Welches hat Vorrang?",
		options: [
			{
				id: "a",
				text: "Das auslaufende Fahrzeug hat Vorrang",
				correct: true,
			},
			{
				id: "b",
				text: "Das einlaufende Fahrzeug hat Vorrang",
				correct: false,
			},
			{ id: "c", text: "Das kleinere Fahrzeug hat Vorrang", correct: false },
			{
				id: "d",
				text: "Beide halten an und warten auf den Lotsendienst des Hafens",
				correct: false,
			},
		],
		explanation:
			"Diese Regel steht in der Verordnung über die Sicherheit der Seeschifffahrt (Pravilnik o sigurnosti pomorske plovidbe, Art. 46 Abs. 2), nicht in der KVR: Das einlaufende Fahrzeug darf das auslaufende nicht behindern. Ist ein Fahrzeug länger als 20 m und das andere bis 20 m lang, gilt Abs. 1: Das kleinere weicht im Hafen und bis zu 1 NM vom Eingang entfernt dem größeren aus, unabhängig davon, wer ausläuft.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt), Art. 46 Abs. 1 und 2 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-035",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "true-false",
		prompt:
			"Im engen Fahrwasser darfst du ankern, wann immer das Meer ruhig ist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Im engen Fahrwasser soll das Ankern vermieden werden, wann immer die Umstände es erlauben, weil ein Fahrzeug vor Anker anderen den Weg versperrt.",
		ruleRef: "KVR (COLREG), Regel 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-036",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Im Nebel siehst du auf dem Radar ein Fahrzeug vorn rechts, vorlicher als querab, und es nähert sich. Welches Manöver solltest du vermeiden?",
		options: [
			{ id: "a", text: "Abdrehen nach Backbord", correct: true },
			{ id: "b", text: "Abdrehen nach Steuerbord", correct: false },
			{ id: "c", text: "Die Geschwindigkeit verringern", correct: false },
			{ id: "d", text: "Nebelsignale geben", correct: false },
		],
		explanation:
			"Erfasst du ein Fahrzeug nur auf dem Radar und liegt es vorlicher als querab (ispred poprečnice), drehst du nicht nach Backbord ab (außer du überholst es). Ein Abdrehen nach Backbord könnte dich direkt vor es bringen.",
		ruleRef: "KVR (COLREG), Regel 19",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-037",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Im Nebel hörst du irgendwo vor dir ein Nebelsignal, das Fahrzeug siehst du nicht. Was tust du?",
		options: [
			{
				id: "a",
				text: "Du verringerst die Geschwindigkeit auf das Minimum, mit dem du noch steuern kannst, und hältst bei Bedarf an",
				correct: true,
			},
			{
				id: "b",
				text: "Du beschleunigst, um den Bereich möglichst schnell zu verlassen",
				correct: false,
			},
			{ id: "c", text: "Du drehst scharf nach Backbord ab", correct: false },
			{
				id: "d",
				text: "Du fährst mit gleicher Geschwindigkeit weiter und verstärkst dein Signal",
				correct: false,
			},
		],
		explanation:
			"Du weißt nicht, wo es ist und wohin es fährt. Darum verringerst du die Geschwindigkeit auf das Minimum, mit dem du noch steuern kannst, hältst bei Bedarf ganz an und fährst vorsichtig, bis die Gefahr vorbei ist.",
		ruleRef: "KVR (COLREG), Regel 19",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-038",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "true-false",
		prompt:
			"Wenn sich Fahrzeuge im Nebel nicht sehen, hat keines Vorrang: Jedes muss selbst Maßnahmen ergreifen, um einen Zusammenstoß zu vermeiden.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Die Vorrangregeln (kreuzende Kurse, entgegengesetzte Kurse, Überholen, Segelfahrzeuge) gelten, wenn sich die Fahrzeuge sehen. Im Nebel beurteilt jedes Fahrzeug die Gefahr selbst und handelt rechtzeitig.",
		ruleRef: "KVR (COLREG), Regel 19",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
