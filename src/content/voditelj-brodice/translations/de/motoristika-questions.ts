import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Pravilnik o brodicama i jahtama (Verordnung über Boote und Yachten), Anhang 7, Bereich 2";

const questions: IQuestion[] = [
	{
		id: "motoristika-001",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "In welcher Reihenfolge laufen die Takte eines Viertaktmotors ab?",
		options: [
			{
				id: "a",
				text: "Ansaugen, Verdichten, Expansion, Ausstoßen",
				correct: true,
			},
			{
				id: "b",
				text: "Verdichten, Ansaugen, Ausstoßen, Expansion",
				correct: false,
			},
			{
				id: "c",
				text: "Ansaugen, Expansion, Verdichten, Ausstoßen",
				correct: false,
			},
			{
				id: "d",
				text: "Ausstoßen, Ansaugen, Expansion, Verdichten",
				correct: false,
			},
		],
		explanation:
			"Der Motor saugt zuerst das Gemisch (oder Luft) an und verdichtet es. Nach der Verbrennung drücken die Gase den Kolben nach unten (Arbeitstakt), danach werden sie über den Auspuff ausgestoßen.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-002",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Wie wird der Kraftstoff in einem Dieselmotor gezündet?",
		options: [
			{ id: "a", text: "Durch den Funken einer Zündkerze", correct: false },
			{
				id: "b",
				text: "Er entzündet sich von selbst in der stark erhitzten, verdichteten Luft",
				correct: true,
			},
			{
				id: "c",
				text: "Durch die Flamme eines Heizers, der ständig brennt",
				correct: false,
			},
			{
				id: "d",
				text: "Der Vergaser entzündet ihn, bevor er in den Zylinder gelangt",
				correct: false,
			},
		],
		explanation:
			"Ein Diesel verdichtet reine Luft, bis sie sehr heiß wird. Die Einspritzdüse spritzt den Kraftstoff in diese heiße Luft, und er entzündet sich von selbst. Deshalb hat ein Diesel keine Zündkerze.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-003",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "true-false",
		prompt:
			"Ein Dieselmotor hat eine Zündkerze und einen Vergaser, genau wie ein Benzinmotor.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Ein Diesel hat weder Vergaser noch Zündkerze. Stattdessen hat er eine Hochdruckpumpe und eine Einspritzdüse.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-004",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Wodurch unterscheidet sich ein Zweitaktmotor von einem Viertaktmotor?",
		options: [
			{
				id: "a",
				text: "Er hat zwei Zylinder statt vier",
				correct: false,
			},
			{
				id: "b",
				text: "Er schließt seinen Zyklus in einer Umdrehung ab und hat Kanäle statt Ventile",
				correct: true,
			},
			{ id: "c", text: "Er läuft nur mit Dieselkraftstoff", correct: false },
			{ id: "d", text: "Er hat doppelt so viele Ventile", correct: false },
		],
		explanation:
			"Die Zahl der Takte hat nichts mit der Zahl der Zylinder zu tun. Ein Zweitaktmotor erledigt alles in zwei Takten, und das Gemisch strömt durch Kanäle im Zylinder ein und aus, die der Kolben öffnet.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-005",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Die Animation zeigt den Kolben auf dem Weg nach oben, beide Ventile sind vor der Verbrennung geschlossen. Welcher Takt ist das?",
		media: {
			visual: "four-stroke-engine",
			props: { mode: "four-stroke", stroke: "compression", paused: true },
		},
		options: [
			{ id: "a", text: "Ansaugen", correct: false },
			{ id: "b", text: "Verdichten", correct: true },
			{ id: "c", text: "Expansion", correct: false },
			{ id: "d", text: "Ausstoßen", correct: false },
		],
		explanation:
			"Beim Verdichten sind beide Ventile geschlossen, und der Kolben bewegt sich nach oben und verdichtet das Gemisch oder die Luft. Beim Ausstoßen bewegt sich der Kolben ebenfalls nach oben, aber das Auslassventil ist offen.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-006",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Welcher Takt eines Viertaktmotors liefert als einziger Leistung?",
		options: [
			{ id: "a", text: "Ansaugen", correct: false },
			{ id: "b", text: "Verdichten", correct: false },
			{ id: "c", text: "Expansion", correct: true },
			{ id: "d", text: "Ausstoßen", correct: false },
		],
		explanation:
			"Bei der Expansion drücken die Verbrennungsgase den Kolben nach unten und drehen so die Welle. Die anderen drei Takte verbrauchen einen Teil dieser Energie.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-007",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "multi",
		prompt:
			"Welche Teile gehören zu einem Dieselmotor? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "Kraftstoff-Hochdruckpumpe", correct: true },
			{ id: "b", text: "Einspritzdüse", correct: true },
			{ id: "c", text: "Zündkerze", correct: false },
			{ id: "d", text: "Vergaser", correct: false },
		],
		explanation:
			"Beim Diesel spritzt die Hochdruckpumpe den Kraftstoff durch die Einspritzdüse ein. Zündkerze und Vergaser hat ein Benzinmotor.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-008",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Wie wird ein klassischer Zweitakt-Benzin-Außenbordmotor geschmiert?",
		options: [
			{
				id: "a",
				text: "Mit Öl aus dem Kurbelgehäuse, das eine Ölpumpe umwälzt",
				correct: false,
			},
			{
				id: "b",
				text: "Mit Öl, das im vom Hersteller vorgeschriebenen Verhältnis dem Kraftstoff beigemischt ist",
				correct: true,
			},
			{
				id: "c",
				text: "Mit Meerwasser, das durch den Motor läuft",
				correct: false,
			},
			{
				id: "d",
				text: "Mit Fett, das einmal im Jahr aufgetragen wird",
				correct: false,
			},
		],
		explanation:
			"Ein Zweitakt-Benzinmotor verbraucht ein Gemisch aus Benzin und Öl, das Öl schmiert ihn also, während der Kraftstoff durch den Motor strömt. Ein Kurbelgehäuse mit Pumpe hat der Viertaktmotor.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-009",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Womit prüfst du den Ölstand in einem Viertaktmotor?",
		options: [
			{ id: "a", text: "Mit dem Ölpeilstab", correct: true },
			{ id: "b", text: "Mit dem Amperemeter", correct: false },
			{ id: "c", text: "Mit der Kraftstoffanzeige", correct: false },
		],
		explanation:
			"Das Öl steht im Kurbelgehäuse, und den Stand zeigt der Peilstab mit Markierungen für den niedrigsten und den höchsten Stand.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-010",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Was ist indirekte Wasserkühlung?",
		options: [
			{
				id: "a",
				text: "Meerwasser läuft durch den Motor und wieder hinaus",
				correct: false,
			},
			{
				id: "b",
				text: "Süßwasser kreist durch den Motor und wird im Wärmetauscher vom Meerwasser gekühlt",
				correct: true,
			},
			{
				id: "c",
				text: "Ein Gebläse und Rippen kühlen den Motor",
				correct: false,
			},
			{
				id: "d",
				text: "Das Öl aus dem Kurbelgehäuse kühlt den Motor",
				correct: false,
			},
		],
		explanation:
			"Bei der indirekten Kühlung hat der Motor einen geschlossenen Süßwasserkreislauf. Das Meerwasser kühlt diesen Kreislauf nur im Wärmetauscher, sodass kein Salz in den Motor gelangt.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-011",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Was machst du mit dem Seeventil für das Kühlwasser eines Innenbordmotors?",
		options: [
			{
				id: "a",
				text: "Du öffnest es vor dem Start, und nach dem Abstellen ist es ratsam, es zu schließen",
				correct: true,
			},
			{
				id: "b",
				text: "Du hältst es immer geschlossen, der Motor öffnet dem Wasser selbst den Weg",
				correct: false,
			},
			{
				id: "c",
				text: "Du öffnest es erst, wenn der Motor warm ist",
				correct: false,
			},
			{ id: "d", text: "Du öffnest es nur bei der Wartung", correct: false },
		],
		explanation:
			"Ohne geöffnetes Ventil hat der Motor keine Kühlung und überhitzt. Wenn du es nach dem Abstellen schließt, sinkt das Risiko, dass Meerwasser ins Boot eindringt, falls ein Schlauch oder eine Dichtung nachgibt.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-012",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "true-false",
		prompt:
			"Wenn aus dem Außenbordmotor kein Kontrollstrahl Wasser austritt, funktioniert die Kühlung wahrscheinlich nicht.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Der Kontrollstrahl zeigt, dass die Pumpe Wasser durch den Motor fördert. Fehlt er, nimm Gas weg und prüfe den Einlass, bevor der Motor überhitzt.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-013",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "multi",
		prompt:
			"Was prüfst du vor dem Starten des Motors? Wähle alle richtigen aus.",
		options: [
			{
				id: "a",
				text: "Die Kraftstoffmenge und die Kraftstoffzufuhr zum Motor",
				correct: true,
			},
			{ id: "b", text: "Den Ölstand und das Kühlsystem", correct: true },
			{ id: "c", text: "Ob der Propeller frei ist", correct: true },
			{
				id: "d",
				text: "Ob das Getriebe auf Vorwärtsfahrt steht",
				correct: false,
			},
		],
		explanation:
			"Vor dem Start prüfst du Kraftstoff, Öl, Kühlung, Batterie und den freien Propeller. Das Getriebe muss in Neutralstellung (Leerlauf) stehen, nicht im Gang.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-014",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Ein Benzinmotor ist in einem geschlossenen Raum eingebaut. Was musst du vor dem Starten tun?",
		options: [
			{
				id: "a",
				text: "Den Motorraum mit dem Gebläse lüften",
				correct: true,
			},
			{ id: "b", text: "Das Seeventil schließen", correct: false },
			{
				id: "c",
				text: "Etwas Kraftstoff in den Ansaugstutzen gießen",
				correct: false,
			},
			{
				id: "d",
				text: "Nichts Besonderes, den Schlüssel zu drehen reicht",
				correct: false,
			},
		],
		explanation:
			"Benzindämpfe sind schwerer als Luft und sammeln sich unten. Der Funke beim Starten kann sie entzünden, deshalb wird der Raum zuerst mit dem Gebläse gelüftet.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-015",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Was zeigt das Manometer am Motorinstrument an?",
		options: [
			{ id: "a", text: "Die Kühlwassertemperatur", correct: false },
			{ id: "b", text: "Den Öldruck", correct: true },
			{ id: "c", text: "Die Batteriespannung", correct: false },
			{ id: "d", text: "Die Drehzahl", correct: false },
		],
		explanation:
			"Das Manometer misst den Schmieröldruck. Die Temperatur zeigt das Thermometer an, die Spannung das Voltmeter und die Drehzahl der Drehzahlmesser.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-016",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Ein kalter Motor ist gerade gestartet. Wie fährst du, bis er warm ist?",
		options: [
			{
				id: "a",
				text: "Mit Vollgas, damit er schneller warm wird",
				correct: false,
			},
			{
				id: "b",
				text: "Ruhig, ohne hohe Drehzahl und ohne volle Last",
				correct: true,
			},
			{
				id: "c",
				text: "Du darfst überhaupt nicht losfahren, bis eine halbe Stunde vergangen ist",
				correct: false,
			},
		],
		explanation:
			"Ein kalter Motor ist noch nicht gut geschmiert, und die Teile haben noch nicht ihre Betriebstemperatur. Ruhiges Fahren wärmt ihn ohne unnötigen Verschleiß auf.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-017",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Wozu dient die Reißleine (Motorstopp-Schalter) am Außenbordmotor?",
		options: [
			{
				id: "a",
				text: "Sie stoppt den Motor, wenn die Person am Steuer stürzt oder sich vom Steuerstand entfernt",
				correct: true,
			},
			{
				id: "b",
				text: "Sie hält den Motor beim Fahren in flachem Wasser hochgeklappt",
				correct: false,
			},
			{
				id: "c",
				text: "Sie erdet den Motor beim Tanken",
				correct: false,
			},
			{
				id: "d",
				text: "Sie dient als Ersatzseil zum Anreißen",
				correct: false,
			},
		],
		explanation:
			"Die Leine wird an der Person am Steuer befestigt. Fällt sie ins Wasser oder weg vom Steuerstand, zieht die Leine den Schalter heraus und der Motor geht aus, sodass das Boot nicht ohne Besatzung davonrast.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-018",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "multi",
		prompt:
			"Welche Anzeichen deuten auf eine Störung am Motor hin? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "Plötzlicher Abfall des Öldrucks", correct: true },
			{ id: "b", text: "Stetiger Anstieg der Temperatur", correct: true },
			{ id: "c", text: "Spannungsabfall am Voltmeter", correct: true },
			{
				id: "d",
				text: "Gleichmäßiges Geräusch und stetiger Kontrollstrahl",
				correct: false,
			},
		],
		explanation:
			"Ein Abfall von Öldruck, Spannung oder Drehzahl und ein Anstieg der Temperatur bedeuten, dass etwas nicht richtig arbeitet. Gleichmäßiges Geräusch und ein stetiger Strahl zeigen, dass alles in Ordnung ist.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-019",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Die Motortemperatur steigt. Was ist der erste richtige Schritt?",
		options: [
			{
				id: "a",
				text: "Gas geben, damit der Fahrtwind den Motor besser kühlt",
				correct: false,
			},
			{
				id: "b",
				text: "Gas wegnehmen und die Temperatur beobachten, dann den Meerwassereinlass prüfen",
				correct: true,
			},
			{
				id: "c",
				text: "Kaltes Meerwasser über den Motor gießen",
				correct: false,
			},
			{
				id: "d",
				text: "Nichts tun, bis ein Alarm ertönt",
				correct: false,
			},
		],
		explanation:
			"Weniger Last bedeutet weniger Wärme. Häufige Ursachen für Überhitzung sind ein verschlissener Impeller, ein verstopfter Meerwassereinlass (Plastiktüte, Algen) oder ein geschlossenes Ventil.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-020",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Der Öldruck fällt plötzlich fast auf null. Was machst du?",
		options: [
			{ id: "a", text: "Du stellst den Motor sofort ab", correct: true },
			{
				id: "b",
				text: "Du fährst bis zum Hafen weiter und prüfst dort",
				correct: false,
			},
			{
				id: "c",
				text: "Du gibst Gas, damit die Pumpe das Öl stärker fördert",
				correct: false,
			},
		],
		explanation:
			"Ohne Öldruck laufen die Motorteile ungeschmiert und werden schnell beschädigt. Stell den Motor ab, prüfe den Ölstand und suche nach einem Leck.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-021",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Ein älterer Zweitakt-Benzinmotor springt schlecht an und setzt aus. Was prüfst du zuerst?",
		options: [
			{
				id: "a",
				text: "Die Zündkerze, weil sie beim Zweitakter leicht verölt und verrußt",
				correct: true,
			},
			{ id: "b", text: "Die Einspritzdüse", correct: false },
			{
				id: "c",
				text: "Den Elektrolytstand in der Batterie",
				correct: false,
			},
			{ id: "d", text: "Den Filter des Ballasttanks", correct: false },
		],
		explanation:
			"Beim Zweitaktmotor kann das Öl aus dem Gemisch die Zündkerze verölen, sodass sie keinen guten Funken liefert. Eine Einspritzdüse gehört zum Dieselmotor, nicht zum Benzinmotor.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-022",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Dein Motor ist nahe der Küste ausgegangen und lässt sich nicht starten, und der Wind treibt dich auf die Felsen zu. Die Wassertiefe beträgt 6 m. Was kommt zuerst?",
		options: [
			{
				id: "a",
				text: "Den Anker (sidro) werfen, damit du nicht an die Küste getrieben wirst, und dann die Störung suchen oder Hilfe holen",
				correct: true,
			},
			{
				id: "b",
				text: "Den Motor zerlegen, bis du den Fehler findest",
				correct: false,
			},
			{
				id: "c",
				text: "Ins Wasser springen und das Boot schieben",
				correct: false,
			},
			{
				id: "d",
				text: "Warten, bis der Wind von selbst nachlässt",
				correct: false,
			},
		],
		explanation:
			"Die größte Gefahr ist das Auflaufen, deshalb stoppst du das Boot zuerst mit dem Anker. Erst dann suchst du in Ruhe den Fehler und rufst bei Bedarf über UKW-Funk Hilfe (PAN PAN).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-023",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Im Motorraum brennt Kraftstoff. Was darfst du nicht tun?",
		options: [
			{ id: "a", text: "Die Kraftstoffzufuhr schließen", correct: false },
			{ id: "b", text: "Das Feuer mit Wasser löschen", correct: true },
			{
				id: "c",
				text: "Einen CO₂- oder Pulverlöscher verwenden",
				correct: false,
			},
			{ id: "d", text: "Den Motor abstellen", correct: false },
		],
		explanation:
			"Kraftstoff schwimmt auf Wasser, das Wasser verteilt ihn also und das Feuer breitet sich aus. Stell den Motor ab, schließe die Kraftstoffzufuhr und die Öffnungen und lösche dann mit einem CO₂- oder Pulverlöscher.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-024",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "Welchen Strom liefert eine Batterie?",
		options: [
			{ id: "a", text: "Nur Gleichstrom", correct: true },
			{ id: "b", text: "Nur Wechselstrom", correct: false },
			{
				id: "c",
				text: "Gleich- oder Wechselstrom, je nach Schalter",
				correct: false,
			},
		],
		explanation:
			"Die Batterie liefert ausschließlich Gleichstrom. Deshalb werden das UKW-Funkgerät und die anderen Geräte an Bord mit Gleichstrom versorgt.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-025",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Du schaltest zwei 12-V-Batterien in Reihe (Plus der einen an Minus der anderen). Wie hoch ist die Spannung?",
		options: [
			{ id: "a", text: "12 V", correct: false },
			{ id: "b", text: "24 V", correct: true },
			{ id: "c", text: "6 V", correct: false },
			{ id: "d", text: "48 V", correct: false },
		],
		explanation:
			"Die Reihenschaltung addiert die Spannung: 12 V + 12 V = 24 V. Die Parallelschaltung behält 12 V und addiert die Kapazität.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-026",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Der Elektrolytstand in einer Bleibatterie ist gesunken. Womit füllst du nach?",
		options: [
			{ id: "a", text: "Mit destilliertem Wasser", correct: true },
			{ id: "b", text: "Mit Meerwasser", correct: false },
			{ id: "c", text: "Mit Leitungswasser", correct: false },
			{ id: "d", text: "Mit neuer Schwefelsäure", correct: false },
		],
		explanation:
			"Aus dem Elektrolyten verdunstet Wasser, die Säure bleibt zurück. Deshalb füllst du destilliertes Wasser nach, bis der Stand etwa 1 cm über den Platten liegt.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-027",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "true-false",
		prompt:
			"Eine Bleibatterie kann beim Laden explosives Gas abgeben und sollte deshalb in einem belüfteten Raum stehen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Beim Laden entsteht Wasserstoff, der mit Luft ein explosives Gemisch bildet. Lüften und das Vermeiden von Funken verhindern die Explosion.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-028",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Was gilt für die Fahrgäste, während du tankst?",
		options: [
			{
				id: "a",
				text: "Sie gehen von Bord, und nur die Besatzung bleibt an Bord",
				correct: true,
			},
			{
				id: "b",
				text: "Sie bleiben an Bord, dürfen aber nicht rauchen",
				correct: false,
			},
			{
				id: "c",
				text: "Sie bleiben in der Kajüte bei geschlossener Tür",
				correct: false,
			},
		],
		explanation:
			"Bei einem Brand oder einer Explosion sollen möglichst wenige Personen an Bord sein. Die Fahrgäste kommen erst zurück, wenn das Tanken beendet und der Motorraum gelüftet ist.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-029",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "multi",
		prompt: "Was musst du vor dem Tanken tun? Wähle alle richtigen aus.",
		options: [
			{ id: "a", text: "Den Motor abstellen", correct: true },
			{ id: "b", text: "Den Feuerlöscher bereithalten", correct: true },
			{ id: "c", text: "Die Öffnungen an Deck schließen", correct: true },
			{
				id: "d",
				text: "Das Gebläse im Motorraum einschalten und den Motor im Leerlauf lassen",
				correct: false,
			},
		],
		explanation:
			"Der Motor muss aus sein, der Feuerlöscher bereitstehen und die Öffnungen geschlossen, damit keine Dämpfe ins Bootsinnere gelangen. Der Motor wird erst nach dem Tanken und Lüften gestartet.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-030",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt:
			"Etwas Kraftstoff ist auf das Deck verschüttet worden. Was machst du?",
		options: [
			{ id: "a", text: "Ich spüle ihn mit Wasser ins Meer", correct: false },
			{
				id: "b",
				text: "Ich wische ihn mit einem trockenen Tuch oder Bindemittel auf und lege es an die gekennzeichnete Stelle",
				correct: true,
			},
			{ id: "c", text: "Ich lasse ihn verdunsten", correct: false },
			{
				id: "d",
				text: "Ich streue Spülmittel darauf und spüle nach",
				correct: false,
			},
		],
		explanation:
			"Abspülen würde den Kraftstoff nur ins Meer verlagern. Du nimmst ihn mit Bindemittel auf und entsorgst ihn als Abfall, und die Dämpfe ziehen durch Lüften ab.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-031",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt:
			"Der Kraftstoff ist getankt. In welcher Reihenfolge machst du weiter?",
		options: [
			{
				id: "a",
				text: "Motorraum lüften, Motor starten, Fahrgäste an Bord nehmen",
				correct: true,
			},
			{
				id: "b",
				text: "Fahrgäste an Bord nehmen, Motor starten, nebenbei lüften",
				correct: false,
			},
			{
				id: "c",
				text: "Motor starten, Fahrgäste an Bord nehmen, Lüften ist nicht nötig",
				correct: false,
			},
		],
		explanation:
			"Die Dämpfe müssen vor dem ersten Funken beim Starten verschwinden. Die Fahrgäste kommen zuletzt an Bord, wenn sicher ist, dass der Motor problemlos läuft.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-032",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Was machst du an Bord mit dem Altöl aus dem Motor?",
		options: [
			{
				id: "a",
				text: "Ich sammle es in einem Behälter und gebe es an Land ab",
				correct: true,
			},
			{
				id: "b",
				text: "Ich gieße es weit von der Küste entfernt ins Meer",
				correct: false,
			},
			{
				id: "c",
				text: "Ich mische es dem Kraftstoff bei und verbrauche es",
				correct: false,
			},
			{ id: "d", text: "Ich gieße es in die Bilge", correct: false },
		],
		explanation:
			"An Bord muss es einen Behälter für Altöl geben. Öl und alle Erdölprodukte dürfen nicht ins Meer, weder nah noch fern der Küste.",
		ruleRef: `MARPOL Anlage I; ${DODATAK_7}`,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-033",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Aus deinem Boot ist Öl ins Meer gelaufen. Was ist richtig?",
		options: [
			{
				id: "a",
				text: "Wegfahren, bevor es jemand bemerkt",
				correct: false,
			},
			{
				id: "b",
				text: "Die Quelle stoppen, den Ölfleck eingrenzen und aufsaugen und das Hafenkapitanat (lučka kapetanija) benachrichtigen",
				correct: true,
			},
			{
				id: "c",
				text: "Spülmittel auf den Fleck streuen, damit er untergeht",
				correct: false,
			},
			{
				id: "d",
				text: "Den Fleck zerteilen, indem du mit dem Motor hindurchfährst",
				correct: false,
			},
		],
		explanation:
			"Als Skipper musst du sofort verhindern, dass sich das Öl ausbreitet, und den Austritt dem Hafenkapitanat melden, das die Beseitigung organisiert. Spülmittel entfernt das Öl nicht, es verteilt es nur auf dem Meer.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-034",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "true-false",
		prompt:
			"Ölhaltiges Wasser aus der Bilge darfst du ins Meer pumpen, wenn du weit genug von der Küste entfernt bist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Öl darf unabhängig von der Entfernung nicht ins Meer. Nimm das Öl aus der Bilge mit Bindemittel auf und gib es im Hafen ab.",
		ruleRef: "MARPOL Anlage I",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-035",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Wohin kommt das Schwarzwasser eines Boots mit Tank?",
		options: [
			{
				id: "a",
				text: "Es wird im Tank gesammelt und an einer Absaugstation im Hafen oder in der Marina entleert",
				correct: true,
			},
			{
				id: "b",
				text: "Es wird ins Meer abgelassen, sobald der Tank halb voll ist",
				correct: false,
			},
			{
				id: "c",
				text: "Es wird mit dem Kraftstoff gemischt und im Motor verbrannt",
				correct: false,
			},
		],
		explanation:
			"Der Tank speichert das Abwasser, bis du es an Land abgibst. Das Einleiten von sanitärem Abwasser ins Meer ist nicht erlaubt.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Verordnung über Boote, kleine Fahrzeuge und Yachten, NN 13/20), 4.1.16",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
