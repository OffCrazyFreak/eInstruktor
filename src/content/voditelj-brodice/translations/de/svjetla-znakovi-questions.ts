import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "svjetla-znakovi-001",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Welchen Bogen des Horizonts leuchtet das Topplicht aus?",
		options: [
			{ id: "a", text: "112,5 Grad", correct: false },
			{ id: "b", text: "135 Grad", correct: false },
			{ id: "c", text: "225 Grad", correct: true },
			{ id: "d", text: "360 Grad", correct: false },
		],
		explanation:
			"Das Topplicht (jarbolno svjetlo) ist weiß und leuchtet über 225 Grad: von recht voraus bis 22,5 Grad achterlicher als querab (iza poprečnice) auf beiden Seiten. So deckt es denselben Bogen ab wie beide Seitenlichter (bočna svjetla) zusammen.",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-002",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Welche Farbe hat das Seitenlicht auf der rechten Seite eines Fahrzeugs?",
		options: [
			{ id: "a", text: "Grün", correct: true },
			{ id: "b", text: "Rot", correct: false },
			{ id: "c", text: "Weiß", correct: false },
			{ id: "d", text: "Gelb", correct: false },
		],
		explanation:
			"Rechts ist grün, links ist rot. Jedes Seitenlicht (bočno svjetlo) leuchtet über 112,5 Grad, von recht voraus bis etwas achterlicher als querab (iza poprečnice).",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-003",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Welchen Bogen des Horizonts leuchtet das Hecklicht aus?",
		options: [
			{ id: "a", text: "112,5 Grad", correct: false },
			{ id: "b", text: "135 Grad", correct: true },
			{ id: "c", text: "180 Grad", correct: false },
			{ id: "d", text: "225 Grad", correct: false },
		],
		explanation:
			"Das Hecklicht (krmeno svjetlo) ist weiß und leuchtet über 135 Grad nach achtern. Zusammen mit dem Topplicht (jarbolno svjetlo, 225 Grad) ergibt es einen vollen Kreis von 360 Grad.",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-004",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "true-false",
		prompt:
			"Positionslichter werden nur nachts eingeschaltet und tagsüber nie.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Lichter (svjetla) werden von Sonnenuntergang bis Sonnenaufgang gezeigt, aber auch tagsüber bei verminderter Sicht (smanjena vidljivost), zum Beispiel bei Nebel oder starkem Regen.",
		ruleRef: "KVR (COLREG), Regel 20",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-005",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Wie sieht das Schlepplicht aus?",
		options: [
			{
				id: "a",
				text: "Gelb, 135 Grad, über dem Hecklicht",
				correct: true,
			},
			{ id: "b", text: "Weiß, 225 Grad, am Mast", correct: false },
			{ id: "c", text: "Gelbes Rundumlicht, im Masttopp", correct: false },
			{
				id: "d",
				text: "Rot, 135 Grad, unter dem Hecklicht",
				correct: false,
			},
		],
		explanation:
			"Das Schlepplicht (žuto svjetlo za tegljenje) hat denselben Bogen wie das Hecklicht (krmeno svjetlo), ist aber gelb und steht senkrecht darüber. So siehst du von achtern sofort, dass das Fahrzeug etwas zieht.",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-006",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Nachts siehst du vor dir ein rotes und ein grünes Licht nebeneinander und darüber ein weißes. Was bedeutet das?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{ id: "a", text: "Das Fahrzeug fährt direkt auf dich zu", correct: true },
			{
				id: "b",
				text: "Das Fahrzeug zeigt dir sein Heck und entfernt sich",
				correct: false,
			},
			{ id: "c", text: "Das Fahrzeug liegt vor Anker", correct: false },
			{
				id: "d",
				text: "Das Fahrzeug fährt seitlich von links nach rechts vorbei",
				correct: false,
			},
		],
		explanation:
			"Beide Seitenlichter (bočna svjetla) siehst du gleichzeitig nur, wenn du das Fahrzeug genau von vorn ansiehst, also genau auf den Bug (pramac). Das weiße Licht darüber ist das Topplicht (jarbolno svjetlo) eines Maschinenfahrzeugs, es kommt dir also entgegen.",
		ruleRef: "KVR (COLREG), Regel 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-007",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Vor dir siehst du nur ein grünes Licht und darüber das weiße Topplicht. Wie bewegt sich dieses Fahrzeug?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "starboard" },
		},
		options: [
			{ id: "a", text: "Es fährt direkt auf dich zu", correct: false },
			{
				id: "b",
				text: "Du siehst seine Steuerbordseite, es fährt von deiner linken zur rechten Seite",
				correct: true,
			},
			{
				id: "c",
				text: "Du siehst seine Backbordseite, es fährt von deiner rechten zur linken Seite",
				correct: false,
			},
			{
				id: "d",
				text: "Es entfernt sich von dir, sein Heck zeigt zu dir",
				correct: false,
			},
		],
		explanation:
			"Grün sitzt an Steuerbord (desni bok), also zeigt dir das Fahrzeug seine Steuerbordseite. Wenn du auf jemandes Steuerbordseite schaust, ist sein Bug (pramac) zu deiner rechten Seite gedreht, es fährt also von links nach rechts vorbei.",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-008",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "B",
		type: "single",
		prompt:
			"Wie groß ist die vorgeschriebene Mindesttragweite des Topplichts auf einem Schiff von 50 m und länger?",
		options: [
			{ id: "a", text: "2 Seemeilen", correct: false },
			{ id: "b", text: "3 Seemeilen", correct: false },
			{ id: "c", text: "6 Seemeilen", correct: true },
			{ id: "d", text: "12 Seemeilen", correct: false },
		],
		explanation:
			"Auf einem Schiff von 50 m und länger muss das Topplicht (jarbolno svjetlo) auf 6 Seemeilen sichtbar sein, die Seitenlichter (bočna svjetla), das Hecklicht (krmeno svjetlo) und die Rundumlichter (kružna svjetla) auf 3 Seemeilen. Kleinere Fahrzeuge haben kleinere Tragweiten.",
		ruleRef: "KVR (COLREG), Regel 22",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-009",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Welche Lichter muss ein Motorboot unter 7 m haben, dessen Höchstgeschwindigkeit nicht über 7 kn liegt?",
		options: [
			{
				id: "a",
				text: "Ein weißes Rundumlicht, und Seitenlichter, wenn möglich",
				correct: true,
			},
			{
				id: "b",
				text: "Topplicht, Seitenlichter und Hecklicht",
				correct: false,
			},
			{ id: "c", text: "Nur Seitenlichter", correct: false },
			{ id: "d", text: "Es muss gar keine Lichter haben", correct: false },
		],
		explanation:
			"Für die kleinsten und langsamen Motorboote (brodica) reicht ein weißes Rundumlicht (kružno svjetlo). Wenn sie eingebaut werden können, werden auch Seitenlichter (bočna svjetla) empfohlen.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-010",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ein 10 m langes Motorboot fährt nachts. Welche Lichter darf es statt Topplicht und Hecklicht zeigen?",
		options: [
			{
				id: "a",
				text: "Ein weißes Rundumlicht, zusätzlich zu den Seitenlichtern",
				correct: true,
			},
			{
				id: "b",
				text: "Zwei weiße Rundumlichter übereinander",
				correct: false,
			},
			{
				id: "c",
				text: "Nur das rote und das grüne Seitenlicht",
				correct: false,
			},
			{ id: "d", text: "Ein gelbes Rundumlicht", correct: false },
		],
		explanation:
			"Ein Maschinenfahrzeug unter 12 m darf Topplicht (jarbolno svjetlo) und Hecklicht (krmeno svjetlo) durch ein weißes Rundumlicht (kružno svjetlo) ersetzen. Die Seitenlichter (bočna svjetla) müssen weiter brennen.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-011",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt: "Welche Lichter zeigt ein 30 m langes Motorschiff in Fahrt?",
		options: [
			{
				id: "a",
				text: "Topplicht, Seitenlichter und Hecklicht",
				correct: true,
			},
			{
				id: "b",
				text: "Zwei Topplichter, Seitenlichter und Hecklicht",
				correct: false,
			},
			{ id: "c", text: "Nur ein weißes Rundumlicht", correct: false },
			{
				id: "d",
				text: "Seitenlichter und ein gelbes Schlepplicht",
				correct: false,
			},
		],
		explanation:
			"Ein Motorschiff unter 50 m braucht ein Topplicht (jarbolno svjetlo), zwei Seitenlichter (bočna svjetla) und ein Hecklicht (krmeno svjetlo). Ein zweites Topplicht darf es führen, muss aber nicht.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-012",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ein Schiff von 50 m und länger führt zwei Topplichter. Wie sind sie angeordnet?",
		options: [
			{
				id: "a",
				text: "Das vordere ist niedriger, das hintere ist höher",
				correct: true,
			},
			{
				id: "b",
				text: "Das vordere ist höher, das hintere ist niedriger",
				correct: false,
			},
			{
				id: "c",
				text: "Beide sind auf gleicher Höhe, nebeneinander",
				correct: false,
			},
			{
				id: "d",
				text: "Eines am Bug, das andere am Heck unter Deck",
				correct: false,
			},
		],
		explanation:
			"Das hintere Topplicht (jarbolno svjetlo) ist höher als das vordere. Wenn die beiden Lichter genau übereinander stehen, kommt dir das Schiff direkt entgegen, und wenn sie auseinanderrücken, siehst du, auf welche Seite es abdreht.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-013",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Du siehst ein Fahrzeug genau von achtern. Welche seiner Lichter siehst du?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Nur das weiße Hecklicht", correct: true },
			{ id: "b", text: "Hecklicht und beide Seitenlichter", correct: false },
			{ id: "c", text: "Topplicht und Hecklicht", correct: false },
			{ id: "d", text: "Ein rotes und ein grünes Licht", correct: false },
		],
		explanation:
			"Seitenlichter (bočna svjetla) und Topplicht (jarbolno svjetlo) leuchten nicht nach achtern. Von hinten siehst du nur das Hecklicht (krmeno svjetlo), außer das Fahrzeug schleppt, dann brennt darüber auch ein gelbes Licht.",
		ruleRef: "KVR (COLREG), Regel 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-014",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "true-false",
		prompt:
			"Ein Boot unter 7 m, das 20 kn fahren kann, darf nachts nur ein weißes Rundumlicht zeigen.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Nur ein weißes Rundumlicht (kružno svjetlo) ist für ein Boot (brodica) unter 7 m erlaubt, das nicht schneller als 7 kn fahren kann. Ein schnelleres Boot muss auch Seitenlichter (bočna svjetla) haben.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-015",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "multi",
		prompt:
			"Ein 80 m langes Motorschiff kommt dir genau entgegen. Welche seiner Lichter siehst du? (Wähle alle richtigen Antworten.)",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-over-50m", view: "bow" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Zwei weiße Topplichter, genau übereinander",
				correct: true,
			},
			{ id: "b", text: "Rotes Seitenlicht", correct: true },
			{ id: "c", text: "Grünes Seitenlicht", correct: true },
			{ id: "d", text: "Weißes Hecklicht", correct: false },
		],
		explanation:
			"Von vorn siehst du beide Topplichter (jarbolno svjetlo) in einer senkrechten Linie und beide Seitenlichter (bočna svjetla). Das Hecklicht (krmeno svjetlo) leuchtet nur nach achtern.",
		ruleRef: "KVR (COLREG), Regeln 21 und 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-016",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "B",
		type: "single",
		prompt:
			"Welches zusätzliche Licht zeigt ein Luftkissenfahrzeug, wenn es kein Wasser verdrängt?",
		options: [
			{ id: "a", text: "Ein gelbes Rundum-Funkellicht", correct: true },
			{ id: "b", text: "Ein blaues Rundum-Funkellicht", correct: false },
			{ id: "c", text: "Zwei rote Rundumlichter", correct: false },
			{ id: "d", text: "Ein grünes Rundumlicht am Bug", correct: false },
		],
		explanation:
			"Zu den normalen Lichtern eines Maschinenfahrzeugs zeigt ein Luftkissenfahrzeug (lebdjelica) ein gelbes Rundum-Funkellicht (žuto bljeskajuće kružno svjetlo). Regel 23(b) schreibt es vor, wenn das Fahrzeug kein Wasser verdrängt.",
		ruleRef: "KVR (COLREG), Regel 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-017",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Ein 12 m langes Segelfahrzeug fährt nachts nur unter Segeln. Welche Lichter zeigt es?",
		options: [
			{
				id: "a",
				text: "Seitenlichter und Hecklicht, oder stattdessen eine Dreifarbenlaterne im Masttopp",
				correct: true,
			},
			{
				id: "b",
				text: "Topplicht, Seitenlichter und Hecklicht",
				correct: false,
			},
			{ id: "c", text: "Nur ein weißes Rundumlicht", correct: false },
			{ id: "d", text: "Rot über einem weißen Rundumlicht", correct: false },
		],
		explanation:
			"Ein Segelfahrzeug unter Segeln hat kein weißes Topplicht (jarbolno svjetlo). Ein Segelfahrzeug unter 20 m darf Seitenlichter (bočna svjetla) und Hecklicht (krmeno svjetlo) zu einer Dreifarbenlaterne (trobojna svjetiljka) im Masttopp zusammenfassen.",
		ruleRef: "KVR (COLREG), Regel 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-018",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Welches Segelfahrzeug darf eine Dreifarbenlaterne im Masttopp führen?",
		options: [
			{ id: "a", text: "Eines unter 7 m", correct: false },
			{ id: "b", text: "Eines unter 12 m", correct: false },
			{ id: "c", text: "Eines unter 20 m", correct: true },
			{ id: "d", text: "Eines unter 50 m", correct: false },
		],
		explanation:
			"Eine Dreifarbenlaterne (trobojna svjetiljka) ist für Segelfahrzeuge unter 20 m erlaubt. Solange sie brennt, darf das Segelfahrzeug keine anderen Seitenlichter (bočna svjetla) und kein Hecklicht (krmeno svjetlo) einschalten.",
		ruleRef: "KVR (COLREG), Regel 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-019",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "true-false",
		prompt:
			"Ein Segelfahrzeug, das mit gesetzten Segeln und laufendem Motor fährt, gilt als Maschinenfahrzeug.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Sobald der Motor das Fahrzeug antreibt, ist es ein Maschinenfahrzeug, unabhängig von den Segeln. Nachts führt es die Lichter eines Maschinenfahrzeugs, tagsüber einen Kegel (stožac) mit der Spitze nach unten.",
		ruleRef: "KVR (COLREG), Regeln 3 und 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-020",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Was muss ein 4 m langes Ruderboot haben, wenn es nachts auf dem Wasser ist und keine Lichter eines Segelfahrzeugs zeigt?",
		options: [
			{
				id: "a",
				text: "Eine bereitgehaltene Laterne mit weißem Licht, die es rechtzeitig anmacht",
				correct: true,
			},
			{ id: "b", text: "Eine Dreifarbenlaterne im Masttopp", correct: false },
			{ id: "c", text: "Zwei rote Rundumlichter", correct: false },
			{
				id: "d",
				text: "Nichts, Ruderboote fallen nicht unter die Regeln",
				correct: false,
			},
		],
		explanation:
			"Ein Ruderboot darf die Lichter eines Segelfahrzeugs führen. Tut es das nicht, muss es eine weiße Laterne bereithalten. Mach sie rechtzeitig an, damit es nicht zu einem Zusammenstoß kommt.",
		ruleRef: "KVR (COLREG), Regel 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-021",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Auf einem Segelfahrzeug siehst du ein rotes und ein grünes Seitenlicht und ein weißes Licht an der Vorderseite des Mastes. Was bedeutet das?",
		options: [
			{
				id: "a",
				text: "Das Segelfahrzeug fährt unter Motor und verhält sich wie ein Maschinenfahrzeug",
				correct: true,
			},
			{ id: "b", text: "Das Segelfahrzeug liegt vor Anker", correct: false },
			{
				id: "c",
				text: "Das Segelfahrzeug fährt nur unter Segeln",
				correct: false,
			},
			{
				id: "d",
				text: "Das Segelfahrzeug ist manövrierunfähig",
				correct: false,
			},
		],
		explanation:
			"Ein weißes Topplicht (jarbolno svjetlo) hat nur ein Maschinenfahrzeug. Wenn ein Segelfahrzeug es einschaltet, läuft sein Motor, und für das Fahrzeug gelten die Regeln für Maschinenfahrzeuge.",
		ruleRef: "KVR (COLREG), Regeln 23 und 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-022",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Welches Licht zeigt ein 20 m langes Boot vor Anker?",
		options: [
			{
				id: "a",
				text: "Ein weißes Rundumlicht im Bugbereich",
				correct: true,
			},
			{ id: "b", text: "Seitenlichter und Hecklicht", correct: false },
			{ id: "c", text: "Zwei rote Rundumlichter", correct: false },
			{ id: "d", text: "Topplicht und Hecklicht", correct: false },
		],
		explanation:
			"Ein Fahrzeug vor Anker (usidreno) unter 50 m zeigt ein weißes Rundumlicht (kružno svjetlo) dort, wo es am besten zu sehen ist. Die Seitenlichter (bočna svjetla) sind aus, weil das Fahrzeug nicht fährt.",
		ruleRef: "KVR (COLREG), Regel 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-023",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Du siehst zwei rote Rundumlichter übereinander. Was meldet dieses Fahrzeug?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "not-under-command", view: "beam" },
		},
		options: [
			{ id: "a", text: "Es ist manövrierunfähig", correct: true },
			{ id: "b", text: "Es ist tiefgangbehindert", correct: false },
			{ id: "c", text: "Es fischt", correct: false },
			{ id: "d", text: "Es ist ein Lotsenfahrzeug im Dienst", correct: false },
		],
		explanation:
			"Zwei rote Rundumlichter (kružna svjetla) bedeuten, dass das Fahrzeug nicht ausweichen kann (Ausfall von Ruder oder Maschine und Ähnliches). Du musst ihm ausweichen.",
		ruleRef: "KVR (COLREG), Regel 27",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-024",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Was bedeuten drei Rundumlichter übereinander: rot, weiß, rot?",
		options: [
			{
				id: "a",
				text: "Manövrierbehindertes Fahrzeug",
				correct: true,
			},
			{ id: "b", text: "Fahrzeug beim Minenräumen", correct: false },
			{ id: "c", text: "Fahrzeug auf Grund", correct: false },
			{ id: "d", text: "Schlepper mit langem Anhang", correct: false },
		],
		explanation:
			"Rot, weiß, rot führt ein Fahrzeug, das wegen seiner Arbeit nicht leicht abdrehen kann, zum Beispiel ein Bagger, ein Kabelleger oder ein Schiff, das ein anderes Schiff während der Fahrt versorgt.",
		ruleRef: "KVR (COLREG), Regel 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-025",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Was zeigt ein Fahrzeug, das mit dem Schleppnetz fischt?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "trawler", view: "beam" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Grünes Rundumlicht über einem weißen Rundumlicht",
				correct: true,
			},
			{
				id: "b",
				text: "Rotes Rundumlicht über einem weißen Rundumlicht",
				correct: false,
			},
			{
				id: "c",
				text: "Weißes Rundumlicht über einem roten Rundumlicht",
				correct: false,
			},
			{ id: "d", text: "Zwei grüne Rundumlichter", correct: false },
		],
		explanation:
			"Ein fischender Trawler (koćar) zeigt grün über weiß. Wenn er Fahrt durchs Wasser macht, führt er zusätzlich Seitenlichter (bočna svjetla) und ein Hecklicht (krmeno svjetlo).",
		ruleRef: "NN 52/25, Art. 29 Abs. 2 (KVR/COLREG, Regel 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-026",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Du siehst ein rotes Rundumlicht über einem weißen Rundumlicht. Wer ist das?",
		options: [
			{
				id: "a",
				text: "Ein Fischereifahrzeug, das fischt, aber nicht mit dem Schleppnetz",
				correct: true,
			},
			{ id: "b", text: "Ein Lotsenfahrzeug im Dienst", correct: false },
			{ id: "c", text: "Ein Trawler", correct: false },
			{ id: "d", text: "Ein Schiff über 50 m vor Anker", correct: false },
		],
		explanation:
			"Rot über weiß führt ein Fahrzeug, das fischt, aber nicht trawlt, zum Beispiel mit Stellnetzen oder Langleinen. Die umgekehrte Reihenfolge, weiß über rot, hat das Lotsenfahrzeug.",
		ruleRef: "NN 52/25, Art. 29 Abs. 3 (KVR/COLREG, Regel 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-027",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Welche Lichter führt ein Lotsenfahrzeug im Dienst?",
		options: [
			{
				id: "a",
				text: "Weißes Rundumlicht über einem roten Rundumlicht",
				correct: true,
			},
			{
				id: "b",
				text: "Rotes Rundumlicht über einem weißen Rundumlicht",
				correct: false,
			},
			{
				id: "c",
				text: "Grünes Rundumlicht über einem weißen Rundumlicht",
				correct: false,
			},
			{
				id: "d",
				text: "Drei weiße Rundumlichter übereinander",
				correct: false,
			},
		],
		explanation:
			"Das Lotsenfahrzeug (peljarski brod) hat weiß oben und rot unten. In Fahrt (u plovidbi) kommen Seitenlichter (bočna svjetla) und ein Hecklicht (krmeno svjetlo) dazu, vor Anker auch das Ankerlicht (svjetlo usidrenog plovila).",
		ruleRef: "KVR (COLREG), Regel 29",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-028",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Was bedeuten drei rote Rundumlichter übereinander?",
		options: [
			{ id: "a", text: "Tiefgangbehindertes Fahrzeug", correct: true },
			{ id: "b", text: "Fahrzeug auf Grund", correct: false },
			{ id: "c", text: "Manövrierunfähiges Fahrzeug", correct: false },
			{ id: "d", text: "Fahrzeug beim Minenräumen", correct: false },
		],
		explanation:
			"Drei rote Lichter führt ein großes Schiff, das wegen seines Tiefgangs (gaz) in einem schmalen Fahrwasser bleiben muss. Du darfst ihm die Durchfahrt nicht erschweren.",
		ruleRef: "KVR (COLREG), Regel 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-029",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ein Schlepper zieht einen Anhang von mehr als 200 m. Wie viele Topplichter hat er übereinander?",
		options: [
			{ id: "a", text: "Eines", correct: false },
			{ id: "b", text: "Zwei", correct: false },
			{ id: "c", text: "Drei", correct: true },
			{ id: "d", text: "Vier", correct: false },
		],
		explanation:
			"Ein Schlepper hat zwei Topplichter (jarbolno svjetlo) übereinander, und drei, wenn der Anhang länger als 200 m ist (vom Heck des Schleppers bis zum Heck des letzten geschleppten Objekts). Dazu führt er Seitenlichter (bočna svjetla), ein Hecklicht (krmeno svjetlo) und das gelbe Schlepplicht (žuto svjetlo za tegljenje).",
		ruleRef: "KVR (COLREG), Regel 24",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-030",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Welche Lichter zeigt ein 40 m langes Schiff auf Grund?",
		options: [
			{
				id: "a",
				text: "Das weiße Rundumlicht eines Schiffes vor Anker und zwei rote Rundumlichter übereinander",
				correct: true,
			},
			{
				id: "b",
				text: "Nur zwei rote Rundumlichter übereinander",
				correct: false,
			},
			{ id: "c", text: "Drei rote Rundumlichter übereinander", correct: false },
			{
				id: "d",
				text: "Seitenlichter, Hecklicht und zwei rote Rundumlichter",
				correct: false,
			},
		],
		explanation:
			"Ein Schiff auf Grund (nasukano) fährt nicht und kann sich nicht wegbewegen. Deshalb zeigt es das Licht eines Schiffes vor Anker (usidreno) und dazu zwei rote Rundumlichter (kružna svjetla), wie ein manövrierunfähiges Fahrzeug (nesposobno za manevar).",
		ruleRef: "KVR (COLREG), Regel 30",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-031",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ein Schiff zeigt drei grüne Rundumlichter (eines im Masttopp und zwei an den Seiten). Wie nahe darfst du ihm höchstens kommen?",
		options: [
			{ id: "a", text: "Nicht näher als 1000 m", correct: true },
			{ id: "b", text: "Nicht näher als 100 m", correct: false },
			{ id: "c", text: "Nicht näher als 50 m", correct: false },
			{
				id: "d",
				text: "Du darfst bis an die Bordwand heranfahren, wenn du es über UKW fragst",
				correct: false,
			},
		],
		explanation:
			"Drei grüne Lichter führt ein Schiff, das Minen räumt. Es ist gefährlich, näher als 1000 m an es heranzufahren.",
		ruleRef: "KVR (COLREG), Regel 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-032",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Tagsüber siehst du ein Schiff mit einem schwarzen Ball im Bugbereich. Was bedeutet das?",
		media: { visual: "day-shapes", props: { state: "anchored" } },
		options: [
			{ id: "a", text: "Das Schiff liegt vor Anker", correct: true },
			{ id: "b", text: "Das Schiff ist auf Grund gelaufen", correct: false },
			{ id: "c", text: "Das Schiff ist manövrierunfähig", correct: false },
			{ id: "d", text: "Das Schiff fischt", correct: false },
		],
		explanation:
			"Ein Ball (kugla) bedeutet tagsüber dasselbe wie nachts das weiße Rundumlicht (kružno svjetlo) eines Schiffes vor Anker.",
		ruleRef: "KVR (COLREG), Regel 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-033",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Was bedeuten drei schwarze Bälle übereinander?",
		media: { visual: "day-shapes", props: { state: "aground" } },
		options: [
			{ id: "a", text: "Das Schiff ist auf Grund gelaufen", correct: true },
			{ id: "b", text: "Das Schiff liegt vor Anker", correct: false },
			{ id: "c", text: "Das Schiff ist tiefgangbehindert", correct: false },
			{ id: "d", text: "Das Schiff ist manövrierunfähig", correct: false },
		],
		explanation:
			"Ein Ball (kugla) steht für den Anker (sidro), zwei Bälle für Manövrierunfähigkeit und drei Bälle übereinander dafür, dass das Schiff auf Grund gelaufen ist (nasukanje).",
		ruleRef: "KVR (COLREG), Regel 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-034",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Welches Tagzeichen führt ein Segelfahrzeug, das unter Segeln und mit Motor fährt?",
		media: {
			visual: "day-shapes",
			props: { state: "motor-sailing" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Einen schwarzen Kegel mit der Spitze nach unten",
				correct: true,
			},
			{
				id: "b",
				text: "Einen schwarzen Kegel mit der Spitze nach oben",
				correct: false,
			},
			{ id: "c", text: "Einen schwarzen Ball", correct: false },
			{ id: "d", text: "Einen schwarzen Zylinder", correct: false },
		],
		explanation:
			"Der Kegel (stožac) mit der Spitze nach unten zeigt den anderen, dass es ein Segelfahrzeug mit laufender Maschine ist, für das die Regeln für Maschinenfahrzeuge gelten.",
		ruleRef: "KVR (COLREG), Regel 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-035",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Zwei schwarze Kegel, Spitze an Spitze, einer über dem anderen, bedeuten:",
		options: [
			{ id: "a", text: "Das Fahrzeug fischt", correct: true },
			{
				id: "b",
				text: "Das Fahrzeug schleppt einen Anhang, der länger als 200 m ist",
				correct: false,
			},
			{ id: "c", text: "Das Fahrzeug ist tiefgangbehindert", correct: false },
			{ id: "d", text: "Das Fahrzeug liegt vor Anker", correct: false },
		],
		explanation:
			"Zwei Kegel (stošci), Spitze an Spitze (die Form eines Stundenglases, pješčani sat), sind das Zeichen für Fischerei.",
		ruleRef: "NN 52/25, Art. 29 Abs. 2 und 3 (KVR/COLREG, Regel 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-036",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Welches Tagzeichen führt ein tiefgangbehindertes Schiff?",
		options: [
			{ id: "a", text: "Einen schwarzen Zylinder", correct: true },
			{ id: "b", text: "Drei schwarze Bälle", correct: false },
			{
				id: "c",
				text: "Einen Ball, einen Rhombus und einen Ball",
				correct: false,
			},
			{ id: "d", text: "Einen Kegel mit der Spitze nach oben", correct: false },
		],
		explanation:
			"Ein Zylinder (valjak, auch cilindar genannt) ersetzt tagsüber die drei roten Lichter eines tiefgangbehinderten Schiffes.",
		ruleRef: "KVR (COLREG), Regel 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-037",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Ein Ball, ein Rhombus (zwei Kegel, Basis an Basis) und ein Ball, übereinander, bedeuten:",
		media: {
			visual: "day-shapes",
			props: { state: "restricted-manoeuvrability" },
		},
		options: [
			{
				id: "a",
				text: "Manövrierbehindertes Fahrzeug",
				correct: true,
			},
			{ id: "b", text: "Fahrzeug auf Grund", correct: false },
			{ id: "c", text: "Fahrzeug beim Minenräumen", correct: false },
			{ id: "d", text: "Geschlepptes Objekt", correct: false },
		],
		explanation:
			"Die Anordnung Ball (kugla), Rhombus (romb), Ball entspricht den Nachtlichtern rot, weiß, rot. Der Ball steht für das rote Licht, der Rhombus für das weiße.",
		ruleRef: "KVR (COLREG), Regel 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-038",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "true-false",
		prompt:
			"Tagzeichen sind schwarz und werden dort gesetzt, wo sie am besten zu sehen sind.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Alle Tagzeichen, also Ball (kugla), Kegel (stožac), Zylinder (valjak) und Doppelkegel, sind schwarz. Schwarz ist tagsüber vor Himmel und Meer am besten zu sehen.",
		ruleRef: "KVR (COLREG), Anlage I",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-039",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Das Fahrzeug, das du siehst, gibt einen kurzen Ton ab. Was meldet es dir?",
		media: { visual: "sound-signal-player", props: { pattern: "short" } },
		options: [
			{
				id: "a",
				text: "Ich ändere meinen Kurs nach Steuerbord",
				correct: true,
			},
			{ id: "b", text: "Ich ändere meinen Kurs nach Backbord", correct: false },
			{ id: "c", text: "Ich arbeite rückwärts", correct: false },
			{ id: "d", text: "Ich verstehe deine Absicht nicht", correct: false },
		],
		explanation:
			"Ein kurzer Ton (jedan kratki) bedeutet Steuerbord (udesno), zwei kurze Töne Backbord (ulijevo), drei kurze Töne Rückwärtsfahrt.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-040",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Was bedeuten drei kurze Töne?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "short-short-short" },
		},
		options: [
			{ id: "a", text: "Ich arbeite rückwärts", correct: true },
			{ id: "b", text: "Ich ändere meinen Kurs nach Backbord", correct: false },
			{ id: "c", text: "Ich stehe still", correct: false },
			{ id: "d", text: "Ich brauche Hilfe", correct: false },
		],
		explanation:
			"Drei kurze Töne (tri kratka) bedeuten, dass die Maschine rückwärts arbeitet, das Fahrzeug also langsamer wird oder rückwärts fährt.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-041",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Was bedeuten fünf oder mehr kurze, rasch aufeinanderfolgende Töne?",
		media: { visual: "sound-signal-player", props: { pattern: "five-short" } },
		options: [
			{
				id: "a",
				text: "Ich verstehe deine Absicht nicht oder ich bezweifle, dass du genug tust, um einen Zusammenstoß zu vermeiden",
				correct: true,
			},
			{
				id: "b",
				text: "Ich bin mit deinem Überholen einverstanden",
				correct: false,
			},
			{ id: "c", text: "Ich liege vor Anker", correct: false },
			{ id: "d", text: "Ich ändere meinen Kurs nach Backbord", correct: false },
		],
		explanation:
			"Fünf kurze Töne (pet kratkih) sind das Signal für Zweifel und Warnung. Es wird von einem Fahrzeug gegeben, das nicht weiß, was das andere Fahrzeug vorhat, oder glaubt, dass es nicht genug ausweicht.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-042",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Im engen Fahrwasser gibt das Fahrzeug hinter dir zwei lange und zwei kurze Töne ab. Was verlangt es?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-long-short-short" },
		},
		options: [
			{
				id: "a",
				text: "Es will dich an deiner Backbordseite überholen",
				correct: true,
			},
			{
				id: "b",
				text: "Es will dich an deiner Steuerbordseite überholen",
				correct: false,
			},
			{
				id: "c",
				text: "Es ist damit einverstanden, dass du es überholst",
				correct: false,
			},
			{
				id: "d",
				text: "Es hat einen Defekt und braucht Hilfe",
				correct: false,
			},
		],
		explanation:
			"Zwei lange und ein kurzer Ton (dva duga i jedan kratki) bedeuten Überholen (pretjecanje) an deiner Steuerbordseite (desna strana), zwei lange und zwei kurze an deiner Backbordseite. Die Zahl der kurzen Töne entspricht den Signalen für Kursänderungen: einer für Steuerbord, zwei für Backbord.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-043",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Wie zeigt ein Fahrzeug, das im engen Fahrwasser überholt wird, dass es einverstanden ist?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-short-long-short" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Lang, kurz, lang, kurz", correct: true },
			{ id: "b", text: "Ein langer Ton", correct: false },
			{ id: "c", text: "Fünf kurze Töne", correct: false },
			{ id: "d", text: "Zwei kurze Töne", correct: false },
		],
		explanation:
			"Die Zustimmung (pristanak) ist lang, kurz, lang, kurz. Wenn es nicht antwortet oder mit fünf kurzen Tönen antwortet, überholst du nicht.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-044",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Wie lange dauert ein langer Ton ungefähr?",
		options: [
			{ id: "a", text: "1 Sekunde", correct: false },
			{ id: "b", text: "2 bis 3 Sekunden", correct: false },
			{ id: "c", text: "4 bis 6 Sekunden", correct: true },
			{ id: "d", text: "10 Sekunden", correct: false },
		],
		explanation:
			"Ein kurzer Ton (kratki signal) dauert etwa 1 Sekunde, ein langer Ton (dugi signal) 4 bis 6 Sekunden.",
		ruleRef: "KVR (COLREG), Regel 32",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-045",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Du näherst dich einer Kanalbiegung oder einer Landspitze, hinter die du nicht sehen kannst. Welches Signal gibst du?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Einen langen Ton, und das Fahrzeug auf der anderen Seite antwortet mit einem langen Ton",
				correct: true,
			},
			{ id: "b", text: "Fünf kurze Töne", correct: false },
			{ id: "c", text: "Einen kurzen Ton", correct: false },
			{
				id: "d",
				text: "Keines, Signale werden nur gegeben, wenn sich die Fahrzeuge sehen",
				correct: false,
			},
		],
		explanation:
			"Ein langer Ton (dugi signal) warnt die Fahrzeuge hinter der Biegung, dass du kommst. Wer ihn von der anderen Seite hört, antwortet ebenfalls mit einem langen Ton.",
		ruleRef: "KVR (COLREG), Regel 34",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-046",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Welches Signal gibt ein Maschinenfahrzeug bei verminderter Sicht, das Fahrt durchs Wasser macht?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-making-way" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Einen langen Ton, mindestens alle 2 Minuten",
				correct: true,
			},
			{ id: "b", text: "Zwei lange Töne, jede Minute", correct: false },
			{
				id: "c",
				text: "Einen langen und zwei kurze Töne, alle 5 Minuten",
				correct: false,
			},
			{
				id: "d",
				text: "Die Glocke 5 Sekunden lang, jede Minute",
				correct: false,
			},
		],
		explanation:
			"Ein Maschinenfahrzeug, das Fahrt durchs Wasser macht, gibt einen langen Ton (dugi signal) ab, und der Abstand zwischen den Signalen darf nicht länger als 2 Minuten sein.",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-047",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Bei verminderter Sicht hörst du zwei lange Töne. Wer gibt sie ab?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-stopped" },
		},
		options: [
			{
				id: "a",
				text: "Ein Maschinenfahrzeug in Fahrt, das aber keine Fahrt durchs Wasser macht",
				correct: true,
			},
			{ id: "b", text: "Ein Fahrzeug vor Anker", correct: false },
			{ id: "c", text: "Ein Segelfahrzeug", correct: false },
			{
				id: "d",
				text: "Ein Maschinenfahrzeug, das Fahrt durchs Wasser macht",
				correct: false,
			},
		],
		explanation:
			"Zwei lange Töne (dva duga) gibt ein Maschinenfahrzeug ab, das in Fahrt (u plovidbi) ist (nicht vor Anker und nicht festgemacht), aber auf der Stelle steht, zum Beispiel mit abgeschaltetem Motor.",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-048",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Wie macht sich ein Fahrzeug vor Anker bei verminderter Sicht bemerkbar?",
		options: [
			{
				id: "a",
				text: "Mit raschem Läuten der Glocke, etwa 5 Sekunden lang, mindestens einmal pro Minute",
				correct: true,
			},
			{ id: "b", text: "Mit einem langen Ton alle 2 Minuten", correct: false },
			{
				id: "c",
				text: "Mit fünf kurzen Tönen alle 30 Sekunden",
				correct: false,
			},
			{
				id: "d",
				text: "Gar nicht, ein Fahrzeug vor Anker stört niemanden",
				correct: false,
			},
		],
		explanation:
			"Ein Fahrzeug vor Anker (usidreno) läutet die Glocke (zvono) am Bug (pramac) etwa 5 Sekunden lang, und der Abstand darf nicht länger als 1 Minute sein. Ein Schiff von 100 m und länger schlägt unmittelbar danach auch einen Gong am Heck (krma).",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-049",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Wodurch unterscheidet sich ein Fahrzeug auf Grund bei verminderter Sicht von einem Fahrzeug vor Anker?",
		options: [
			{
				id: "a",
				text: "Es gibt vor und nach dem raschen Läuten drei einzelne Glockenschläge ab",
				correct: true,
			},
			{ id: "b", text: "Es läutet doppelt so lange", correct: false },
			{
				id: "c",
				text: "Es gibt statt der Glocke fünf kurze Töne mit der Pfeife ab",
				correct: false,
			},
			{
				id: "d",
				text: "Es gibt keinen Unterschied, beide geben dasselbe Signal",
				correct: false,
			},
		],
		explanation:
			"Ein Fahrzeug auf Grund (nasukano) gibt dasselbe Signal wie ein Fahrzeug vor Anker, rahmt es aber mit drei deutlichen, getrennten Glockenschlägen (udarca zvona) vor und nach dem Läuten ein.",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-050",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "multi",
		prompt:
			"Wer gibt bei verminderter Sicht einen langen und zwei kurze Töne ab? (Wähle alle richtigen Antworten.)",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-long-short-short" },
		},
		options: [
			{ id: "a", text: "Ein Segelfahrzeug in Fahrt", correct: true },
			{ id: "b", text: "Ein Fahrzeug beim Fischen", correct: true },
			{
				id: "c",
				text: "Eine Motoryacht, die Fahrt durchs Wasser macht",
				correct: false,
			},
			{ id: "d", text: "Ein manövrierunfähiges Fahrzeug", correct: true },
		],
		explanation:
			"Einen langen und zwei kurze Töne (jedan dugi i dva kratka) geben Fahrzeuge ab, die schwerer ausweichen können: Segelfahrzeug, fischendes Fahrzeug, Schlepper, manövrierunfähiges, manövrierbehindertes und tiefgangbehindertes Fahrzeug. Eine gewöhnliche Motoryacht gibt nur einen langen Ton ab.",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-051",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "B",
		type: "single",
		prompt:
			"Was verlangen die Regeln von einem Fahrzeug unter 12 m bei verminderter Sicht?",
		options: [
			{
				id: "a",
				text: "Es muss die vorgeschriebenen Signale nicht geben, muss aber ein anderes wirksames Schallsignal mindestens alle 2 Minuten geben",
				correct: true,
			},
			{ id: "b", text: "Es muss kein Schallsignal geben", correct: false },
			{ id: "c", text: "Es muss Glocke und Gong haben", correct: false },
			{
				id: "d",
				text: "Es darf bei verminderter Sicht nur mit Begleitung fahren",
				correct: false,
			},
		],
		explanation:
			"Kleine Fahrzeuge haben oft keine laute Pfeife (sirena) und keine Glocke (zvono). Deshalb dürfen sie ein anderes Mittel benutzen, zum Beispiel eine Pfeife (zviždaljka) oder ein Horn, müssen sich aber mindestens alle 2 Minuten melden.",
		ruleRef: "KVR (COLREG), Regel 35",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
