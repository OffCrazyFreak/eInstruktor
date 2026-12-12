import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "Innenbordmotor",
		definition:
			"Ein Motor im Rumpf des Bootes, im Gegensatz zum Außenbordmotor, der am Heck hängt.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "Außenbordmotor",
		definition:
			"Ein Motor, der außen am Heck des Bootes hängt. Kleine werden mit dem Seilzug oder dem Elektrostarter gestartet.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "Benzinmotor",
		aka: ["Ottomotor"],
		definition:
			"Ein Motor, der das Gemisch aus Luft und Kraftstoff mit dem Funken der Zündkerze nahe dem oberen Totpunkt zündet. Vergaser oder Einspritzung mischen es.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "Dieselmotor",
		aka: ["Diesel"],
		definition:
			"Ein Motor, in dem der Kolben reine Luft verdichtet und der eingespritzte Kraftstoff sich von selbst entzündet. Er hat keine Zündkerze und keinen Vergaser.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "Viertaktmotor",
		definition:
			"Ein Motor, der seinen Zyklus in vier Takten abschließt: Ansaugen, Verdichten, Expansion und Ausstoßen. Dabei dreht sich die Kurbelwelle zweimal, und der Motor hat Ventile.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "Zweitaktmotor",
		definition:
			"Ein Motor, der alles in zwei Takten erledigt, also in einer Umdrehung. Er hat Kanäle im Zylinder statt Ventile, und ein Benziner wird mit einem Öl-Kraftstoff-Gemisch geschmiert.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "Takt",
		definition:
			"Ein Schritt im Arbeitszyklus eines Motors. Ein Viertaktmotor hat Ansaugen, Verdichten, Expansion und Ausstoßen, ein Zweitaktmotor erledigt alles in zwei Takten.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "Expansion",
		aka: ["Arbeitstakt"],
		definition:
			"Der dritte Takt eines Viertaktmotors: Das Gemisch verbrennt und die Gase drücken den Kolben nach unten. Nur dieser Takt liefert Leistung.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "Ansaugen",
		definition:
			"Der erste Takt eines Viertaktmotors: Der Kolben geht nach unten, das Einlassventil ist offen und das Gemisch strömt ein, beim Diesel nur Luft.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "Verdichten",
		definition:
			"Der zweite Takt eines Viertaktmotors: Beide Ventile sind geschlossen, und der Kolben geht nach oben und verdichtet das Gemisch, beim Diesel nur Luft.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "Ausstoßen",
		definition:
			"Der vierte Takt eines Viertaktmotors: Das Auslassventil öffnet sich, und der Kolben geht nach oben und stößt die Gase aus.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "Selbstzündung",
		definition:
			"So zündet ein Diesel: Der eingespritzte Kraftstoff entzündet sich von selbst in Luft, die durch die Verdichtung stark erhitzt ist, auf etwa 700 °C. Darum braucht er keine Zündkerze.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "Zündkerze",
		definition:
			"Das Teil des Benzinmotors, das das Gemisch mit einem Funken nahe dem oberen Totpunkt zündet. Ein Diesel hat keine. Springt der Motor nicht an, prüfe, ob sie verölt ist.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "Vergaser",
		definition:
			"Das Teil des Benzinmotors, das Luft und Kraftstoff zu einem Gemisch mischt. Ein Dieselmotor hat keinen.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "Einspritzdüse",
		definition:
			"Das Teil des Diesels, durch das die Pumpe den Kraftstoff als feinen Nebel in den Zylinder einspritzt. Ein Diesel hat keine Zündkerze, der Kraftstoff entzündet sich in der heißen Luft von selbst.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "Ölwanne",
		aka: ["Kurbelgehäuse"],
		definition:
			"Der Raum am Boden eines Viertaktmotors, in dem das Öl steht und von der Ölpumpe durch Kanäle gedrückt wird. Den Ölstand prüfst du mit dem Ölmessstab.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "Ölmessstab",
		definition:
			"Der Stab, mit dem du den Ölstand im Kurbelgehäuse eines Viertaktmotors prüfst. Prüfe den Ölstand vor dem Start.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "Schmierung",
		definition:
			"Öl verringert die Reibung zwischen beweglichen Teilen und führt etwas Wärme ab. Ein Zweitakt-Benziner wird durch ein Gemisch geschmiert, ein Viertakter mit Öl aus dem Kurbelgehäuse.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "Gemisch",
		aka: ["Zweitaktgemisch"],
		definition:
			"Kraftstoff, der mit dem Öl vermischt ist, das einen Zweitakt-Benzinmotor schmiert. Das Verhältnis hängt vom Motor ab.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "Kühlung",
		definition:
			"Das Abführen der Wärme aus dem Motor auf drei Arten: mit Luft, direkt mit Seewasser oder mit Frischwasser über einen Wärmetauscher. Ohne Kühlung überhitzt der Motor.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "Luftkühlung",
		definition:
			"Eine Kühlung, bei der ein Lüfter und Rippen am Motor die Wärme abführen. Prüfe, dass der Lüfter frei ist.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "direkte Wasserkühlung",
		aka: ["Seewasserkühlung"],
		definition:
			"Seewasser strömt durch den Motor und wieder hinaus. Sie ist billiger und häufiger als die indirekte Kühlung, schützt den Motor aber nicht vor Salz.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "indirekte Wasserkühlung",
		definition:
			"Frischwasser zirkuliert durch den Motor und wird in einem Wärmetauscher vom Seewasser gekühlt. Der Motor ist vor Salz geschützt.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "Seewassereinlass",
		definition:
			"Die Öffnung im Rumpf, durch die Seewasser zur Kühlung eintritt. Wird sie von einer Tüte oder Algen verstopft, steigt die Temperatur und der Kontrollstrahl bleibt aus.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "Seewasserventil",
		definition:
			"Das Ventil am Rumpf, durch das Seewasser zur Kühlung eintritt. Öffne es vor dem Start, und nach dem Abstellen ist es ratsam, es zu schließen.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "Impeller",
		definition:
			"Das Gummirad der Kühlwasserpumpe. Ist es abgenutzt, steigt die Temperatur und der Kontrollstrahl bleibt aus, dann stelle den Motor ab und prüfe Einlass und Impeller.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "Wärmetauscher",
		aka: ["Kühler"],
		definition:
			"Das Teil der indirekten Kühlung, in dem Seewasser das Frischwasser kühlt, das durch den Motor zirkuliert.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "Kontrollstrahl",
		definition:
			"Der Wasserstrahl seitlich am Außenbordmotor zeigt, dass die Pumpe Wasser durch den Motor drückt. Fehlt er, nimm Gas weg und prüfe den Einlass. Achte auch auf die Temperatur, sie kann trotz Strahl zu hoch sein.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "Manometer",
		aka: ["Öldruckanzeige"],
		definition:
			"Das Instrument, das den Öldruck im Motor anzeigt. Fällt der Öldruck plötzlich ab, stelle den Motor sofort ab.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "Thermometer",
		aka: ["Temperaturanzeige"],
		definition:
			"Ein Instrument, das die Temperatur misst. Am Motor zeigt es die Temperatur der Kühlflüssigkeit (und des Öls), in der Meteorologie die Lufttemperatur in °C.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "Drehzahlmesser",
		definition:
			"Das Instrument auf der Tafel, das die Umdrehungen des Motors pro Minute anzeigt. Fahre nicht mit hoher Drehzahl, bevor der Motor warm ist.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "Tankanzeige",
		aka: ["Kraftstoffanzeige"],
		definition:
			"Das Instrument, das anzeigt, wie viel Kraftstoff im Tank ist. Lauf mit genug Kraftstoff und einer Reserve aus.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "Voltmeter",
		definition:
			"Das Instrument, das die Spannung der Batterie und des Ladens anzeigt. Eine Batterie mit sechs Zellen liefert 12 V.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "Amperemeter",
		definition:
			"Das Instrument, das den Ladestrom oder den Verbrauchsstrom der Batterie anzeigt.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "Neutralstellung",
		aka: ["Leerlauf"],
		definition:
			"Die Neutralstellung des Schalthebels, in der der Motor den Propeller nicht antreibt. Du startest den Motor in Neutralstellung und lässt ihn vor dem Abstellen kurz darin laufen.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "Standgas",
		aka: ["Leerlaufdrehzahl"],
		definition:
			"Der langsame Lauf des Motors bei reduziertem Gas. Gehe beim Abstellen auf Standgas zurück, lass den Motor kurz in Neutralstellung laufen und stelle ihn dann ab.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "Gashebel",
		aka: ["Gas"],
		definition:
			"Der Hebel, mit dem du Leistung und Drehzahl des Motors erhöhst oder verringerst. Überhitzt der Motor, nimm zuerst das Gas auf Standgas zurück.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "Getriebe",
		definition:
			"Die Einheit, mit deren Hebel du die Fahrtrichtung wählst. Vor dem Start des Motors muss der Hebel in Neutralstellung stehen.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "Schwungrad",
		definition:
			"Das schwere Rad am Motor, dessen Masse ihn gleichmäßig weiterdrehen lässt. Bei einem kleinen, von Hand gestarteten Diesel wird es mit dem Dekompressionshebel benutzt.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "Dekompressionshebel",
		definition:
			"Der Hebel an einem kleinen Diesel, der die Kompression im Zylinder verringert, damit sich der Motor beim Start leichter von Hand durchdrehen lässt. Er wird zusammen mit dem Schwungrad benutzt.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "Elektrostarter",
		aka: ["Anlasser"],
		definition:
			"Der Elektromotor, der den Motor beim Start durchdreht und seinen Strom aus der Batterie nimmt. Größere Motoren und einige kleine Außenborder nutzen ihn.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "Seilzugstarter",
		definition:
			"Eine Art, kleine Außenbordmotoren zu starten: Du ziehst am Seil, und der Motor dreht durch. Die andere Möglichkeit ist der Elektrostarter.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "Reißleine",
		aka: ["Motorstoppleine"],
		definition:
			"Die Leine, die einen Außenbordmotor über einen Schalter mit dir verbindet. Fällst du, geht der Motor aus. Hänge sie dir vor dem Start an.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "Gebläse",
		aka: ["Lüfter"],
		definition:
			"Der Lüfter, mit dem du vor dem Start eines Benzinmotors in einem geschlossenen Raum die Benzindämpfe hinausbläst. Bei der Luftkühlung kühlt ein Lüfter den Motor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "Benzindämpfe",
		aka: ["Kraftstoffdämpfe"],
		definition:
			"Benzindämpfe sind schwerer als Luft, sammeln sich am Boden, und ein Funke kann sie entzünden. Darum lüftest du vor dem Start eines Benzinmotors den geschlossenen Raum zuerst.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "Überhitzung",
		definition:
			"Der Zustand, in dem die Motortemperatur auch nach dem Zurücknehmen des Gases weiter steigt. Stelle den Motor ab und suche die Ursache, etwa einen abgenutzten Impeller oder einen verstopften Einlass.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "Batterie",
		aka: ["Akkumulator", "Akku"],
		definition:
			"Die Einheit, die Gleichstrom zum Starten des Motors und für UKW-Funk und Lichter liefert. Eine Zelle hat 2 V, sechs Zellen ergeben 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "Elektrolyt",
		definition:
			"Die Flüssigkeit in der Batterie, bei der Bleibatterie verdünnte Schwefelsäure. Sie soll etwa 1 cm über den Platten stehen und greift Haut, Kleidung und Rumpf an.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "Gleichstrom",
		aka: ["DC"],
		definition:
			"Elektrischer Strom, der immer in dieselbe Richtung fließt, wie ihn eine Batterie liefert. Auf einem Boot startet er den Motor und versorgt UKW-Funk und Lichter.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "Reihenschaltung",
		definition:
			"Das Verbinden von Batterien Plus an Minus, bei dem sich die Spannung addiert. Zwei Batterien mit 12 V und 100 Ah ergeben so 24 V und 100 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "Parallelschaltung",
		definition:
			"Das Verbinden von Batterien Plus an Plus und Minus an Minus, bei dem sich Kapazität und Strom addieren. Zwei Batterien mit 12 V und 100 Ah ergeben 12 V und 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "Minuspol",
		aka: ["negativer Pol"],
		definition:
			"Der negative Pol der Batterie. Beim Ausbauen klemmst du ihn zuerst ab und beim Anschließen zuletzt an, damit du mit dem Schlüssel keinen Kurzschluss machst.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "Bootsinstallationen",
		definition:
			"Alle Rohre und Leitungen an Bord: elektrische Leitungen, Kraftstoffzufuhr, Ölleitungen, Kühlwasser, Trink- und Sanitärwasser sowie die Leitungen von Abwassertanks und Bilge.",
		lesson: "akumulator-i-instalacije",
	},
];

export default terms;
