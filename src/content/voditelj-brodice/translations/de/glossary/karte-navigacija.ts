import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "Seekarte",
		definition:
			"Ein Bild des Meeres von oben mit Küste, Tiefen, Gefahren, Leuchtfeuern und Zeichen. Die kroatischen Karten gibt der HHI in Split heraus, in Mercator-Projektion.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "Maßstab",
		definition:
			"Das Verhältnis zwischen Größe auf der Karte und in der Natur. Bei 1:200 000 ist ein Millimeter auf der Karte 200 m in der Natur. Eine kleinere Zahl hinter dem Doppelpunkt heißt größerer Maßstab.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "Hafenplan",
		aka: ["Plan"],
		definition:
			"Eine Karte im größten Maßstab, z. B. 1:10 000, auf der du jede Mole und jede Untiefe siehst. Die Abkürzung V pl bedeutet „siehe Plan“: Dafür gibt es eine detailliertere Darstellung.",
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Nachrichten für Seefahrer",
		definition:
			"Eine monatliche Veröffentlichung des HHI mit Berichtigungen für Karten und Handbücher: neue oder gelöschte Leuchtfeuer, neue Tonnen, Kabel, Wellenbrecher. Ohne sie ist eine Karte nicht zuverlässig.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "Segelhandbuch",
		definition:
			"Ein Handbuch des HHI mit Häfen, Buchten, Kanälen, Ankerplätzen, Einfahrtshinweisen, Winden, Strömungen und Versorgung. Ein Führer durch die Küste, keine Karte.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "Leuchtfeuerverzeichnis",
		definition:
			"Ein Handbuch des HHI, das zu jedem Leuchtfeuer Nummer, Position, Höhe, Farbe, Periode, Reichweite, Sektoren und Nebelsignal angibt.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Gezeitentafeln",
		definition:
			"Ein Handbuch des HHI, in dem du Zeit und Höhe von Hoch- und Niedrigwasser findest.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Nautischer Funkdienst",
		definition:
			"Ein Handbuch des HHI mit den Küstenfunkstellen, den Kanälen und Hinweisen zum UKW-Funkverkehr.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "Grundart",
		aka: ["Meeresgrund"],
		definition:
			"Woraus der Meeresgrund besteht, z. B. Schlick, Sand oder Steine. Die Karte zeigt sie als Buchstaben neben den Tiefen. Zum Ankern sind Schlick und Sand am besten, Steine am schlechtesten.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "Schlick",
		definition:
			"Weicher, schlammiger Meeresgrund, auf kroatischen Karten mit dem Buchstaben M bezeichnet. Zusammen mit Sand ist er der beste Grund zum Ankern.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "Sand",
		definition:
			"Sandiger Meeresgrund, auf kroatischen Karten der Buchstabe P. Auf internationalen Karten bedeutet P Kiesel, und Sand ist S. Mit Schlick der beste Grund zum Ankern.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "Kies",
		definition:
			"Meeresgrund aus kleinen, runden Steinen, auf kroatischen Karten mit dem Buchstaben Š bezeichnet.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "Steine",
		definition:
			"Steiniger Meeresgrund, auf der Karte der Buchstabe K. Von allen Grundarten ist er zum Ankern die schlechteste.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "Muscheln",
		definition:
			"Mit Muscheln bedeckter Meeresgrund. Auf kroatischen Karten steht Šk neben der Tiefe.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "Klippe",
		definition:
			"Ein Fels, der aus dem Meer ragt. Auf kroatischen Karten mit Hr bezeichnet, aber keine Grundart.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "gefährlicher Unterwasserfelsen",
		definition:
			"Ein Fels unter der Wasseroberfläche, von unbekannter Tiefe, gefährlich für die Schifffahrt. Auf der Karte ein gepunkteter Kreis mit kleinem Kreuz.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "geografische Breite",
		definition:
			"Wie weit du nördlich oder südlich vom Äquator bist, von 0° bis 90°, mit N oder S. In der Adria ist sie immer N. In einer Position steht sie zuerst.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "geografische Länge",
		definition:
			"Wie weit du östlich oder westlich von Greenwich bist, von 0° bis 180°, mit E oder W. In der Adria ist sie immer E. Auf ihrer Skala misst du nie eine Entfernung.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "Seemeile",
		aka: ["sm", "NM"],
		definition:
			"Die Einheit der Entfernung auf See: 1852 m, das ist eine Breitenminute. Sie hat 10 Kabellängen. Entfernungen liest du auf der Breitenskala ab.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "Kabellänge",
		definition:
			"Ein Zehntel einer Seemeile, etwa 185 m. Nicht zu verwechseln mit einem Strom- oder Seekabel. Auf der Karte liest du Entfernungen in Seemeilen und Kabellängen ab.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "Knoten (Geschwindigkeit)",
		aka: ["kn"],
		definition:
			"Die Einheit der Geschwindigkeit: eine Seemeile pro Stunde. Bei 5 Knoten legst du in 4 Stunden 20 NM zurück. Nicht zu verwechseln mit dem Knoten in einem Tau.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "Fahrt durchs Wasser",
		definition:
			"Die Geschwindigkeit des Boots relativ zum umgebenden Wasser. Die Logge misst sie am Wasserfluss am Rumpf. Eine Strömung ist darin nicht enthalten.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "Fahrt über Grund",
		definition:
			"Die Geschwindigkeit des Boots relativ zum Meeresgrund, wie das GPS sie zeigt. Die Strömung ist enthalten. Mit ihr rechnest du die Ankunftszeit.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "Echolot",
		definition:
			"Ein Gerät, das einen Ultraschallimpuls zum Grund sendet und die Laufzeit des Echos misst. Die Tiefe ist die halbe Laufzeit mal die Schallgeschwindigkeit im Wasser, etwa 1500 m/s.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "MOB-Taste",
		definition:
			"Eine Taste am GPS (wenn dein Gerät sie hat), mit der du die Position markierst, an der eine Person ins Wasser gefallen ist. Du drückst sie im Manöver Person über Bord.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "Stechzirkel",
		definition:
			"Ein Werkzeug mit zwei Schenkeln zum Messen von Entfernungen auf der Karte: Schenkel auf Start- und Zielpunkt setzen, dann den Abstand auf die Breitenskala übertragen.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "zwei Kursdreiecke",
		definition:
			"Zwei Werkzeuge, um einen Kurs von der Karte abzulesen: Eines deckt die Kurslinie ab, das andere wird ohne Drehen geschoben, bis seine Kante durch den Mittelpunkt der Rose geht. Den Winkel liest du am Rand der Rose ab.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "Kompassrose",
		aka: ["Rose"],
		definition:
			"Ein Kreis mit Winkeln von 0° bis 360°, auf der Karte und im Kompass. Auf der Karte liest du an ihr den Kurs ab; im Kompass schwimmt die Rose und richtet 0° nach Kompassnord aus.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "Windrose",
		definition:
			"Ein Kreis mit den Himmelsrichtungen, an dem bei jeder Richtung der Name des Windes steht, der von dort weht, z. B. Bura aus NE, Jugo aus SE.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "Kurs",
		definition:
			"Der Winkel zwischen Nordrichtung und Bug des Boots, von 0° bis 360° im Uhrzeigersinn. Du hältst ihn am Kompass und zeichnest ihn in die Karte.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "rechtweisender Kurs",
		aka: ["rwK"],
		definition:
			"Ein Kurs, gemessen vom geografischen Norden, so wie du ihn in die Karte zeichnest. Ziehst du die Missweisung ab, erhältst du den missweisenden Kurs.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "missweisender Kurs",
		aka: ["mwK"],
		definition:
			"Ein Kurs, gemessen vom magnetischen Norden: der rechtweisende Kurs ohne Missweisung. Ziehst du die Deviation ab, erhältst du den Kompasskurs.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "Kompasskurs",
		aka: ["KK"],
		definition:
			"Der Kurs, den du am Kompass hältst: der missweisende Kurs ohne Deviation. Vom Kompass zur Karte addierst du: rechtweisender Kurs = Kompasskurs + Deviation + Missweisung.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "Gegenkurs",
		definition:
			"Der Kurs in die Gegenrichtung, um 180° verschieden vom ursprünglichen: 180° addieren oder subtrahieren. Zur Insel Kurs 070°, zurück Kurs 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "Peilung",
		definition:
			"Der Winkel zwischen Nord und der Richtung zu einem Objekt, z. B. einem Leuchtturm, von 0° bis 360° im Uhrzeigersinn. Du misst ihn mit Kompass oder Radar.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "Kreuzpeilung",
		aka: ["gleichzeitige Peilung"],
		definition:
			"Eine Methode zur Positionsbestimmung: Du misst gleichzeitig die Peilungen zu zwei oder mehr Objekten und zeichnest jede als Linie vom Objekt. Wo sich die Linien schneiden, bist du.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "45°-und-90°-Regel",
		definition:
			"Liegt ein Objekt zuerst 45° zum Bug und später genau querab (90°), ist seine Entfernung dann gleich der Strecke, die du zwischen den beiden Beobachtungen zurückgelegt hast.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "Koppelort",
		definition:
			"Die Position, die du aus der letzten sicheren Position, dem Kurs und der zurückgelegten Strecke (Geschwindigkeit x Zeit) berechnest. Du musst sie berechnen können, wenn das GPS ausfällt.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "Besteckort",
		definition:
			"Der Koppelort, berichtigt um Wind und Strom, die das Boot vom Kurs versetzen.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "Missweisung",
		aka: ["Variation"],
		definition:
			"Ein Kompassfehler, der von der Erde kommt: Magnetischer und geografischer Norden liegen nicht am selben Ort. Der Betrag steht an der Rose. Ost ist plus, West minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "Deviation",
		aka: ["Ablenkung"],
		definition:
			"Ein Kompassfehler, der vom Boot selbst kommt: Motor, Eisen, Elektrik. Sie ändert sich mit dem Kurs. Ost ist plus, West minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "Deviationstabelle",
		definition:
			"Eine Tabelle, die die Deviation des Boots auf dem jeweiligen Kurs zeigt, weil sich die Deviation mit dem Kurs ändert. Handy oder Eisen neben dem Kompass erzeugen eine Deviation, die die Tabelle nicht kennt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "Kompasskessel",
		aka: ["Kessel"],
		definition:
			"Das Gehäuse des Kompasses aus nichtmagnetischem Material, gefüllt mit Flüssigkeit (destilliertes Wasser und Alkohol), in der die Rose mit Magnetstäbchen schwimmt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "kardanische Aufhängung",
		definition:
			"Die Aufhängung, in der der Kompasskessel hängt, damit die Rose waagerecht bleibt, wenn das Boot schaukelt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "Steuerstrich",
		definition:
			"Ein kleiner Strich am Kompasskessel, unter dem du auf der Rose den Kurs abliest, den du hältst.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "Abdrift",
		aka: ["Stromversetzung", "Versetzung"],
		definition:
			"Das seitliche Abtreiben des Boots vom Kurs durch Wind oder Strom. Von der Seite treiben sie dich ab, von vorn bremsen sie dich, von hinten beschleunigen sie dich.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "Richtung von Wind und Strom",
		definition:
			"Der Wind wird nach der Richtung benannt, aus der er weht, der Strom nach der Richtung, in die er setzt. Nordwind kommt aus Norden, ein nördlicher Strom setzt nach Norden.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "Himmelsrichtungen",
		aka: ["Norden", "Osten", "Süden", "Westen"],
		definition:
			"Die vier Hauptrichtungen: Norden N (0°), Osten E (90°), Süden S (180°) und Westen W (270°), im Uhrzeigersinn gezählt. Sie teilen den Kreis in vier Quadranten.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "Unterwasserkabel",
		definition:
			"Ein Kabel (Strom, Telefon) auf dem Meeresgrund. Auf der Karte ist es eine geschlängelte Magentalinie. Darüber sind Ankern und Schleppnetzfischen verboten.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "Unterwasser-Rohrleitung",
		definition:
			"Eine Leitung für Wasser, Gas oder Abwasser auf dem Meeresgrund. Auf der Karte eine gestrichelte Magentalinie mit Aufschrift, z. B. Oil oder Gas. Darüber ist Ankern verboten.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "Ankerverbotszeichen",
		definition:
			"Auf der Karte ein durchgestrichener Anker im gestrichelten Gebiet. An der Küste bedeutet dasselbe eine weiße Tafel mit schwarzem Anker auf dem Kopf, wo ein Kabel oder eine Leitung ins Meer führt.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "Logge",
		definition:
			"Ein Gerät, das den Wasserfluss am Rumpf misst und die Fahrt durchs Wasser anzeigt, nicht die über Grund.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"Ein Satellitensystem (Signale von etwa dreißig Satelliten), das dir Position, Zeit und Fahrt über Grund liefert. Es kann ausfallen, deshalb hab eine Papierkarte dabei.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "Radar",
		definition:
			"Ein Gerät, das Radiowellen aussendet und die Reflexion auffängt: Es zeigt Küste und Fahrzeuge, Peilung und Entfernung, auch bei Nebel und nachts. Am wertvollsten ist es bei schlechter Sicht.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "elektronische Karte",
		aka: ["ENC", "ECDIS"],
		definition:
			"Eine Karte auf dem Bildschirm, die deine Position in Echtzeit zeigt. Sie muss wie eine Papierkarte regelmäßig aktualisiert werden, und eine Papierkarte hast du trotzdem dabei.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "Mercator-Projektion",
		definition:
			"Eine Kartendarstellung, in der Meridiane und Breitenparallelen gerade Linien im rechten Winkel sind, sodass du einen gleichbleibenden Kurs als gerade Linie zeichnest. Die kroatischen Seekarten nutzen sie.",
		lesson: "pomorska-karta",
	},
];

export default terms;
