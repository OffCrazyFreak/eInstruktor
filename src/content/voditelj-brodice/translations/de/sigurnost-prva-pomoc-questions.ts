import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "sigurnost-prva-pomoc-001",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Wie viele Rettungswesten muss ein Boot für den persönlichen Gebrauch (brodica za osobne potrebe) mitführen?",
		options: [
			{
				id: "a",
				text: "Eine für jede Person an Bord, Kinder eingeschlossen",
				correct: true,
			},
			{ id: "b", text: "Eine, für die Person am Steuer", correct: false },
			{
				id: "c",
				text: "Zwei, unabhängig von der Personenzahl",
				correct: false,
			},
			{ id: "d", text: "Nur für Kinder", correct: false },
		],
		explanation:
			"Jede Person, die während der Fahrt an Bord ist, muss eine Rettungsweste haben, Erwachsene und Kinder, in passender Größe.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), Ausrüstungstabelle",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-002",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "true-false",
		prompt:
			"Eine wasserdichte Taschenlampe ist in allen Fahrtgebieten (područja plovidbe) Pflicht, auch im Hafen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Die wasserdichte Taschenlampe steht in der Ausrüstungsliste für alle Gebiete, von IV bis I.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), Ausrüstungstabelle",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-003",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Ab welchem Fahrtgebiet (područje plovidbe) muss ein Boot für den persönlichen Gebrauch (brodica za osobne potrebe) einen GNSS-Empfänger, einen Kompass und ein Fernglas haben?",
		options: [
			{ id: "a", text: "Ab Gebiet III", correct: true },
			{ id: "b", text: "Schon in Gebiet IV", correct: false },
			{ id: "c", text: "Nur in Gebiet I", correct: false },
			{ id: "d", text: "Nie, das ist nur eine Empfehlung", correct: false },
		],
		explanation:
			"Die Navigationsausrüstung (GNSS, beleuchteter Kompass, Fernglas, aktuelle Seekarten) ist vorgeschrieben, wenn du in Gebiet III oder weiter hinaus fährst.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), Ausrüstungstabelle",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-004",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"In welchen Fahrtgebieten (područja plovidbe) muss ein Boot für den persönlichen Gebrauch (brodica za osobne potrebe) Fallschirmraketen und Handfackeln haben?",
		options: [
			{ id: "a", text: "In den Gebieten II und I", correct: true },
			{ id: "b", text: "In allen Gebieten", correct: false },
			{ id: "c", text: "Nur in Gebiet IV", correct: false },
			{ id: "d", text: "Ab IIIc", correct: false },
		],
		explanation:
			"Pyrotechnische Signalmittel (Raketen, Fackeln, Rauchsignal) sind erst für die Fahrt in den Gebieten II und I vorgeschrieben.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), Ausrüstungstabelle",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-005",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Wozu dient das Sicherheitsarmband (Motorstoppleine) auf einem Wassermotorrad (skuter) oder einem schnellen Schlauchboot?",
		options: [
			{
				id: "a",
				text: "Es stoppt den Motor, wenn die Person am Steuer vom Fahrzeug fällt",
				correct: true,
			},
			{
				id: "b",
				text: "Es schaltet das Licht ein, wenn es dunkel wird",
				correct: false,
			},
			{ id: "c", text: "Es sendet einen Hilferuf", correct: false },
			{
				id: "d",
				text: "Es misst die Geschwindigkeit des Fahrzeugs",
				correct: false,
			},
		],
		explanation:
			"Das Armband ist über eine Leine mit dem Motorschalter verbunden. Fällt die Person am Steuer ins Wasser, zieht die Leine den Schalter heraus und der Motor stoppt, sodass das Fahrzeug nicht ohne sie davonfährt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-006",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "multi",
		prompt:
			"Was müssen Personen am Körper tragen, die auf einem Wassermotorrad (skuter) mitfahren? Wähle alle richtigen Antworten aus.",
		options: [
			{ id: "a", text: "Eine Rettungsweste", correct: true },
			{ id: "b", text: "Einen Schutzhelm", correct: true },
			{ id: "c", text: "Einen Tauchanzug", correct: false },
			{ id: "d", text: "Eine Handfackel", correct: false },
		],
		explanation:
			"Alle auf dem Wassermotorrad tragen eine Rettungsweste und einen Schutzhelm, und die Person am Steuer hat das Sicherheitsarmband befestigt.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-007",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Welches dieser Mittel ist ein Gemeinschafts-Rettungsmittel?",
		options: [
			{ id: "a", text: "Rettungsinsel", correct: true },
			{ id: "b", text: "Rettungsweste", correct: false },
			{ id: "c", text: "Rettungsring", correct: false },
			{ id: "d", text: "Rettungsanzug", correct: false },
		],
		explanation:
			"Rettungsinsel und Rettungsboot dienen mehreren Personen gleichzeitig, deshalb sind sie Gemeinschaftsmittel. Weste, Ring und Anzug sind persönliche Mittel.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-008",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Wie wird eine aufblasbare Rettungsweste aufgeblasen?",
		options: [
			{
				id: "a",
				text: "Durch Ziehen am Griff, der die Gasflasche öffnet; nachgefüllt wird mit dem Mund",
				correct: true,
			},
			{ id: "b", text: "Nur mit einer Pumpe an Bord", correct: false },
			{
				id: "c",
				text: "Sie ist ständig aufgeblasen und man muss nichts tun",
				correct: false,
			},
		],
		explanation:
			"Der Griff öffnet die CO2-Flasche und die Weste füllt sich. Hat sie etwas Luft verloren, bläst du sie über das Röhrchen mit dem Mund nach.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-009",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt:
			"In welchen Fahrtgebieten (područja plovidbe) muss die Rettungsweste eine Pfeife und ein Licht haben, das sich von selbst einschaltet?",
		options: [
			{
				id: "a",
				text: "In den Gebieten II und I und auf Booten, die nachts schneller als 20 Knoten fahren",
				correct: true,
			},
			{ id: "b", text: "Nur in Häfen", correct: false },
			{ id: "c", text: "Nirgends, das ist Zusatzausrüstung", correct: false },
			{ id: "d", text: "Nur auf Segelbooten", correct: false },
		],
		explanation:
			"Die Verordnung verlangt eine Weste mit Pfeife und selbsteinschaltendem Licht in den Gebieten II und I und, näher an der Küste, wenn ein Boot nachts schneller als 20 Knoten fährt.",
		ruleRef:
			"Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), Ausrüstungstabelle",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-010",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Nachts siehst du eine rote Rakete, die langsam an einem Fallschirm sinkt. Was bedeutet das?",
		options: [
			{ id: "a", text: "Notsignal, jemand braucht Hilfe", correct: true },
			{ id: "b", text: "Feuerwerk in einem nahen Hafen", correct: false },
			{ id: "c", text: "Fischende markieren ihre Netze", correct: false },
			{ id: "d", text: "Warnung vor Unwetter", correct: false },
		],
		explanation:
			"Eine rote Rakete mit Fallschirm ist das internationale Notsignal (signal pogibelji). Melde es auf UKW-Kanal 16 oder unter 195 und hilf, wenn du es ohne Gefahr für dich kannst.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-011",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Wie wird das Signal SOS mit Licht oder Ton gegeben?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "sos" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Dreimal kurz, dreimal lang, dreimal kurz",
				correct: true,
			},
			{
				id: "b",
				text: "Dreimal lang, dreimal kurz, dreimal lang",
				correct: false,
			},
			{ id: "c", text: "Fünfmal kurz", correct: false },
			{
				id: "d",
				text: "Alle zwei Minuten einmal lang",
				correct: false,
			},
		],
		explanation:
			"SOS ist im Morsealphabet dreimal Punkt, dreimal Strich, dreimal Punkt. Fünfmal kurz bedeutet „Ich verstehe deine Absicht nicht“, und einmal lang alle zwei Minuten ist das Signal bei Nebel.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-012",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Welche Farbe hat der Rauch, der als Notsignal dient?",
		options: [
			{ id: "a", text: "Orange", correct: true },
			{ id: "b", text: "Grün", correct: false },
			{ id: "c", text: "Blau", correct: false },
			{ id: "d", text: "Weiß", correct: false },
		],
		explanation:
			"Der Rauchtopf für das Notsignal gibt orangefarbenen Rauch ab, der tagsüber von Schiffen und aus der Luft gut zu sehen ist.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-013",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Eine Person auf einem Boot hebt und senkt langsam und wiederholt die ausgestreckten Arme. Was teilt sie damit mit?",
		options: [
			{
				id: "a",
				text: "Sie braucht Hilfe, das ist ein Notsignal",
				correct: true,
			},
			{ id: "b", text: "Sie grüßt dich", correct: false },
			{
				id: "c",
				text: "Die Person zeigt dir, dass du um sie herumfahren sollst",
				correct: false,
			},
			{
				id: "d",
				text: "Sie verlangt, dass du wegen Tauchender langsamer fährst",
				correct: false,
			},
		],
		explanation:
			"Das langsame Heben und Senken der ausgestreckten Arme ist ein offizielles Notsignal. Es ist kein Winken zum Gruß.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-014",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "multi",
		prompt:
			"Welche dieser Signale sind Notsignale? Wähle alle richtigen Antworten aus.",
		options: [
			{ id: "a", text: "Rote Handfackel", correct: true },
			{
				id: "b",
				text: "Ununterbrochenes Ertönen der Sirene",
				correct: true,
			},
			{ id: "c", text: "Ein langer Ton", correct: false },
			{
				id: "d",
				text: "Schüsse im Abstand von etwa einer Minute",
				correct: true,
			},
		],
		explanation:
			"Handfackel, Dauerton und Schüsse jede Minute sind Notsignale. Ein langer Ton ist eine Warnung, zum Beispiel wenn du dich einer Biegung näherst, hinter die du nicht sehen kannst.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-015",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Für ein Feuer, mit dem du ein Notsignal gibst, darfst du Benzin verwenden.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Benzin entflammt explosionsartig und kann das ganze Boot in Brand setzen. Nimm für ein Signalfeuer etwas, das brennt und dichten Rauch gibt, aber niemals Benzin.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-016",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Wie wird ein Notsignal per Sprechfunk gegeben?",
		options: [
			{
				id: "a",
				text: "MAYDAY, dreimal gesprochen auf UKW-Kanal 16",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE, einmal auf einem beliebigen Kanal",
				correct: false,
			},
			{ id: "c", text: "PAN PAN auf Kanal 70", correct: false },
			{ id: "d", text: "HELP auf Kanal 10", correct: false },
		],
		explanation:
			"Seenot (pogibelj) meldest du mit dem Wort MAYDAY, dreimal, auf Kanal 16. PAN PAN ist eine Dringlichkeitsmeldung, SECURITE eine Sicherheitsmeldung.",
		ruleRef: "KVR (COLREG), Anlage IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-017",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Du darfst ein Notsignal geben, wenn dir bei ruhiger See nur der Kraftstoff ausgeht und niemand in Gefahr ist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Ein Notsignal ist für ernste Lebensgefahr da. Bei einem Defekt oder leerem Tank ohne unmittelbare Gefahr holst du dir auf andere Weise Hilfe, zum Beispiel mit einem Dringlichkeitsruf (PAN PAN) oder per Telefon.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-018",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Welche Telefonnummer wählst du für MRCC Rijeka?",
		options: [
			{ id: "a", text: "195", correct: true },
			{ id: "b", text: "9155", correct: false },
			{ id: "c", text: "192", correct: false },
			{ id: "d", text: "1987", correct: false },
		],
		explanation: "MRCC Rijeka (Seenotleitung Rijeka) erreichst du unter 195.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-019",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "multi",
		prompt:
			"Wie kannst du auf See den Such- und Rettungsdienst rufen? Wähle alle richtigen Antworten aus.",
		options: [
			{ id: "a", text: "Per Telefon unter 195", correct: true },
			{ id: "b", text: "Per Telefon unter 112", correct: true },
			{ id: "c", text: "Über UKW-Kanal 16", correct: true },
			{
				id: "d",
				text: "Mit einer Nachricht in sozialen Netzwerken",
				correct: false,
			},
		],
		explanation:
			"Hilfe rufst du unter 195 (MRCC Rijeka), unter 112 oder auf UKW-Kanal 16. Soziale Netzwerke sind kein Weg, um eine Notlage zu melden.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-020",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt:
			"Wer sind die Unterzentralen des Such- und Rettungsdienstes auf See?",
		options: [
			{
				id: "a",
				text: "Die Hafenkapitanate (lučke kapetanije)",
				correct: true,
			},
			{ id: "b", text: "Die Marine", correct: false },
			{ id: "c", text: "Die Polizeistationen", correct: false },
			{ id: "d", text: "Die Tourismusverbände", correct: false },
		],
		explanation:
			"Die nationale Zentrale ist MRCC Rijeka, die Unterzentralen sind die acht Hafenkapitanate. Ihre Außenstellen sind Küstenbeobachtungseinheiten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-021",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "true-false",
		prompt:
			"Wenn du einen Ölfleck auf dem Meer bemerkst, musst du ihn mit genauer Position melden.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Alle, die am Schiffsverkehr teilnehmen, müssen eine bemerkte Verschmutzung oder Gefahr so schnell wie möglich mit genauer Position melden und auf Anweisungen warten.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-022",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Auf dem Boot ist ein kleiner Brand ausgebrochen. Was tust du zuerst?",
		options: [
			{
				id: "a",
				text: "Du löschst sofort, zuerst mit dem tragbaren Feuerlöscher",
				correct: true,
			},
			{
				id: "b",
				text: "Du wartest ab, ob er von selbst ausgeht",
				correct: false,
			},
			{ id: "c", text: "Du springst sofort ins Wasser", correct: false },
			{
				id: "d",
				text: "Du gibst Gas, damit der Fahrtwind die Flammen löscht",
				correct: false,
			},
		],
		explanation:
			"Ein Brand an Bord wird sofort gelöscht, solange er klein ist, mit allen Mitteln, auf jeden Fall mit dem tragbaren Feuerlöscher. Zusätzliche Luft durch die Fahrt facht ihn nur an.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-023",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Welcher tragbare Feuerlöscher ist für ein kleines Boot meist der beste?",
		options: [
			{ id: "a", text: "Ein Pulverlöscher", correct: true },
			{ id: "b", text: "Ein Wasserlöscher", correct: false },
			{ id: "c", text: "Ein Eimer Meerwasser", correct: false },
		],
		explanation:
			"Ein Pulverlöscher löscht Kraftstoff, Öl und elektrische Anlagen, deshalb ist er für kleine Boote meist die beste Wahl.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-024",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "true-false",
		prompt: "Brennendes Benzin löscht man am besten mit Wasser.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Benzin schwimmt auf dem Wasser, deshalb verteilt das Wasser es nur und der Brand breitet sich aus. Lösche es mit Pulver, Schaum oder durch Ersticken.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-025",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "In das Boot dringt Meerwasser ein. Was tust du?",
		options: [
			{
				id: "a",
				text: "Du schöpfst das Wasser mit allen Mitteln aus und verschließt die Öffnung vorläufig",
				correct: true,
			},
			{ id: "b", text: "Du verlässt sofort das Boot", correct: false },
			{
				id: "c",
				text: "Du gibst Gas, damit das Wasser über das Heck abläuft",
				correct: false,
			},
			{
				id: "d",
				text: "Du wartest, bis kein Wasser mehr von selbst eindringt",
				correct: false,
			},
		],
		explanation:
			"Versuche zuerst, das Boot zu retten: Schöpfe das Wasser mit Pumpe und Eimer aus und verschließe das Loch. Das Boot verlässt du erst, wenn das nicht gelingt, auf Anweisung der Person am Steuer.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-026",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "multi",
		prompt:
			"Das Boot ist aufgelaufen. Was stellst du zuerst fest? Wähle alle richtigen Antworten aus.",
		options: [
			{ id: "a", text: "Wie der Grund beschaffen ist", correct: true },
			{ id: "b", text: "Ob Wasser ins Boot eindringt", correct: true },
			{
				id: "c",
				text: "Wie groß der Schaden ist und wie viel vom Rumpf auf dem Grund aufliegt",
				correct: true,
			},
			{
				id: "d",
				text: "Wie viel Kraftstoff unterwegs verbraucht wurde",
				correct: false,
			},
		],
		explanation:
			"Erst wenn du Grund, Schaden und Wassereinbruch kennst, entscheidest du, ob du das Boot von der Untiefe ziehen darfst oder ob es sicherer ist, zu bleiben und Hilfe zu rufen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-027",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"Das Boot sinkt und du kannst es nicht retten. Was versucht die Person am Steuer zu tun?",
		options: [
			{
				id: "a",
				text: "Es aus dem Fahrwasser bringen und auf geeignetem Untergrund auflaufen lassen, dabei auf die Menschen achten",
				correct: true,
			},
			{
				id: "b",
				text: "Es mitten im Fahrwasser lassen, damit andere es sehen",
				correct: false,
			},
			{ id: "c", text: "Schneller aufs offene Meer fahren", correct: false },
		],
		explanation:
			"Ein gesunkenes Boot im Fahrwasser ist für andere gefährlich. Wenn möglich, wird es auf geeignetem Grund auf Grund gesetzt, aber die Rettung von Menschen geht vor.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-028",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"Dein Boot ist mit einem anderen zusammengestoßen. Wann darfst du die Unfallstelle verlassen?",
		options: [
			{
				id: "a",
				text: "Wenn du festgestellt hast, dass die Menschen auf dem anderen Boot in Sicherheit sind, und die Daten ausgetauscht hast",
				correct: true,
			},
			{
				id: "b",
				text: "Sofort, wenn dein Boot nicht beschädigt ist",
				correct: false,
			},
			{
				id: "c",
				text: "Wenn die Polizei kommt, egal wie es dem anderen Boot geht",
				correct: false,
			},
			{
				id: "d",
				text: "Wenn das andere Boot als Erstes wegfährt",
				correct: false,
			},
		],
		explanation:
			"Du darfst erst wegfahren, wenn du festgestellt hast, dass die Menschen auf dem anderen Fahrzeug in Sicherheit sind. Du hilfst, so gut du kannst, und tauschst auf jeden Fall die Daten aus.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-029",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Steht für eine Rettung eine Vergütung zu?",
		options: [
			{
				id: "a",
				text: "Für die Rettung von Menschen nicht, für die Rettung von Sachen steht eine angemessene Vergütung zu",
				correct: true,
			},
			{
				id: "b",
				text: "Immer, für Menschen und für Sachen",
				correct: false,
			},
			{ id: "c", text: "Nie", correct: false },
			{
				id: "d",
				text: "Nur für die Rettung von Menschen",
				correct: false,
			},
		],
		explanation:
			"Menschen zu retten ist eine Pflicht, und dafür gibt es keine Vergütung. Für gerettete Sachen steht eine angemessene Vergütung zu, höchstens bis zu deren Wert.",
		ruleRef: "Seegesetzbuch (Pomorski zakonik)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-030",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Wenn du mit Rettungsweste im kalten Meer treibst, wie bewahrst du deine Körperwärme am besten?",
		options: [
			{
				id: "a",
				text: "Du bleibst in der Kleidung, bewegst dich nicht und ziehst die Knie an die Brust",
				correct: true,
			},
			{
				id: "b",
				text: "Du ziehst die Kleidung aus, um leichter zu schwimmen",
				correct: false,
			},
			{
				id: "c",
				text: "Du schwimmst schnell, um warm zu werden",
				correct: false,
			},
			{
				id: "d",
				text: "Du ziehst die Weste aus, um dich leichter zu bewegen",
				correct: false,
			},
		],
		explanation:
			"Bewegung im Wasser kühlt den Körper schneller aus. Kleidung und die zusammengezogene Haltung bewahren die Wärme, und die Weste hält dich ohne Kraftaufwand an der Oberfläche.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-031",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "true-false",
		prompt:
			"Wenn ein Boot gekentert ist, aber schwimmt, ist es besser, bei ihm zu bleiben, als zu einem weit entfernten Ufer zu schwimmen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Ein Boot sehen Rettungskräfte leichter als einen Kopf im Meer, und Schwimmen kostet Kraft und Wärme. Bleib beim Boot und halte dich daran fest.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-032",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt:
			"Was gilt bei der Prüfung zum Skipper (voditelj brodice) B als Nachweis, dass du die Erste-Hilfe-Prüfung nicht ablegen musst?",
		options: [
			{
				id: "a",
				text: "Ein Führerschein oder ein anderes Dokument über eine bestandene Erste-Hilfe-Prüfung",
				correct: true,
			},
			{ id: "b", text: "Der Personalausweis", correct: false },
			{
				id: "c",
				text: "Eine Bescheinigung über einen Schwimmkurs",
				correct: false,
			},
			{
				id: "d",
				text: "Nichts, die Erste-Hilfe-Prüfung legen alle ab",
				correct: false,
			},
		],
		explanation:
			"Wer bei einer anderen Stelle einen schriftlichen Nachweis über die bestandene Erste Hilfe hat, legt sie nicht noch einmal ab. In der Praxis legst du eine Kopie des Führerscheins bei.",
		ruleRef:
			"Verordnung über Boote und Yachten (Pravilnik o brodicama i jahtama, NN 27/05 und Änderungen), Art. 63",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-033",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt: "Welche Art von Verletzungsquelle ist die Säure aus der Batterie?",
		options: [
			{ id: "a", text: "Eine chemische", correct: true },
			{ id: "b", text: "Eine mechanische", correct: false },
			{ id: "c", text: "Eine thermische", correct: false },
		],
		explanation:
			"Verletzungen auf dem Boot teilen wir in thermische (Auspuffkrümmer, Brand), mechanische (Stürze, Stöße) und chemische (Säure, Verbrennungsgase).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-034",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Eine erwachsene Person reagiert nicht und atmet nicht normal. In welchem Verhältnis führst du die Wiederbelebung durch?",
		options: [
			{
				id: "a",
				text: "30 Herzdruckmassagen, dann 2 Beatmungen",
				correct: true,
			},
			{
				id: "b",
				text: "5 Herzdruckmassagen, dann 1 Beatmung",
				correct: false,
			},
			{
				id: "c",
				text: "15 Beatmungen, dann 2 Herzdruckmassagen",
				correct: false,
			},
			{
				id: "d",
				text: "Nur Beatmungen, ohne Herzdruckmassagen",
				correct: false,
			},
		],
		explanation:
			"Nach den Leitlinien zur Wiederbelebung Erwachsener machst du 30 Herzdruckmassagen auf die Mitte des Brustkorbs, dann 2 Beatmungen, und wiederholst das, bis Hilfe eintrifft.",
		ruleRef: "Leitlinien des Europäischen Rats für Wiederbelebung (ERC)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-035",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Eine aus dem Meer gezogene Person ist nicht bei Bewusstsein, atmet aber normal. Was tust du?",
		options: [
			{
				id: "a",
				text: "Du bringst sie in die stabile Seitenlage und überwachst ständig die Atmung",
				correct: true,
			},
			{
				id: "b",
				text: "Du beginnst mit Herzdruckmassagen",
				correct: false,
			},
			{
				id: "c",
				text: "Du setzt sie auf und gibst ihr Wasser",
				correct: false,
			},
			{
				id: "d",
				text: "Du lässt sie auf dem Rücken liegen und holst Hilfe",
				correct: false,
			},
		],
		explanation:
			"Die stabile Seitenlage hält den Atemweg offen. Du beobachtest die Person, und wenn sie nicht mehr normal atmet, beginnst du mit der Wiederbelebung.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-036",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "multi",
		prompt:
			"Was tust du mit einer unterkühlten Person, die bei Bewusstsein ist? Wähle alle richtigen Antworten aus.",
		options: [
			{
				id: "a",
				text: "Du ziehst ihr die nasse Kleidung aus und wickelst sie in Decken",
				correct: true,
			},
			{
				id: "b",
				text: "Du gibst ihr ein warmes, süßes Getränk",
				correct: true,
			},
			{
				id: "c",
				text: "Du gibst ihr Alkohol, damit sie warm wird",
				correct: false,
			},
			{
				id: "d",
				text: "Du reibst ihr kräftig Arme und Beine",
				correct: false,
			},
		],
		explanation:
			"Eine unterkühlte Person wärmst du langsam auf: trocken, eingewickelt, mit einem warmen Getränk, wenn sie schlucken kann. Alkohol und Reiben erweitern die Blutgefäße und beschleunigen den Wärmeverlust.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-037",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Eine Person aus der Besatzung hat nach einem ganzen Tag in der Sonne Kopfschmerzen, ist gerötet und verwirrt. Was tust du?",
		options: [
			{
				id: "a",
				text: "Du bringst sie in den Schatten, kühlst sie mit nassen Handtüchern und rufst Hilfe",
				correct: true,
			},
			{
				id: "b",
				text: "Du deckst sie mit einer Decke zu, damit ihr warm wird",
				correct: false,
			},
			{
				id: "c",
				text: "Du lässt sie in der Sonne ausruhen",
				correct: false,
			},
			{
				id: "d",
				text: "Du gibst ihr Alkohol zur Entspannung",
				correct: false,
			},
		],
		explanation:
			"Das sind Anzeichen eines Hitzschlags. Ruf sofort 112 (auf See auch 195), bring die Person in den Schatten und kühle sie, bis Hilfe kommt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-038",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt: "Wie beginnst du die Wiederbelebung einer ertrunkenen Person?",
		options: [
			{
				id: "a",
				text: "Mit 5 Beatmungen, dann 30 Herzdruckmassagen und 2 Beatmungen",
				correct: true,
			},
			{
				id: "b",
				text: "Du drehst sie auf den Kopf, damit das Wasser herausläuft",
				correct: false,
			},
			{
				id: "c",
				text: "Du wartest, bis sie das Wasser von selbst aushustet",
				correct: false,
			},
		],
		explanation:
			"Beim Ertrinken ist das Hauptproblem der Sauerstoffmangel, deshalb empfehlen die Leitlinien zuerst 5 Beatmungen. Verliere keine Zeit damit, das Wasser herauszubekommen.",
		ruleRef: "Leitlinien des Europäischen Rats für Wiederbelebung (ERC)",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
