import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "Backbord",
		aka: ["linke Seite", "Backbordseite"],
		definition:
			"Die linke Seite des Boots, wenn du nach vorne zum Bug schaust. Auf dieser Seite sitzt das rote Seitenlicht.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "Steuerbord",
		aka: ["rechte Seite", "Steuerbordseite"],
		definition:
			"Die rechte Seite des Boots, wenn du nach vorne zum Bug schaust. Auf dieser Seite sitzt das grüne Seitenlicht.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "Bug",
		definition:
			"Der vordere Teil des Boots. Beim Anlegen fährst du möglichst mit dem Bug in den Wind an und nimmst Wellen in einem kleinen Winkel auf den Bug.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "Heck",
		definition:
			"Der hintere Teil des Boots. Das Hecklicht ist weiß und leuchtet nach hinten, und die Achterleine hält das Heck am Ufer.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "Bordseite",
		aka: ["Schiffsseite"],
		definition:
			"Die linke oder rechte Seite des Rumpfs zwischen Bug und Heck. Ein Boot liegt mit der Bordseite am Ufer, und eine Welle von der Seite ist am gefährlichsten.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "Querab-Linie",
		aka: ["Querlinie"],
		definition:
			"Eine gedachte Linie im rechten Winkel zur Längsachse des Fahrzeugs, genau seitlich. Die Seitenlichter scheinen bis 22,5° achterlich davon, überholt wird ab mehr als 22,5° dahinter.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "achterlicher als querab",
		definition:
			"Alles, was weiter achtern liegt als querab. Wer aus mehr als 22,5° achterlicher als querab kommt, überholt und weicht aus; nachts sieht man von dort nur das Hecklicht.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "Längsachse",
		definition:
			"Eine gedachte Linie vom Bug zum Heck durch die Mitte des Fahrzeugs. Die Querab-Linie steht im rechten Winkel dazu.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "Tiefgang",
		definition:
			"Wie tief das Boot im Wasser liegt: der Abstand vom Kiel bis zur Wasserlinie.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "Rumpflänge",
		definition:
			"Der Abstand vom vordersten Punkt des Bugs bis zum hintersten Punkt des Hecks am Rumpf, ohne Ruder, Bugspriet und Heckplattformen.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "Breite",
		definition:
			"Der größte Abstand zwischen den Bordseiten des Boots. Mit Länge, Höhe und Tiefgang ist sie eine der vier Hauptabmessungen.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "Ruder",
		definition:
			"Das Teil, mit dem du lenkst. Es wirkt, weil Wasser darüberströmt, und bei Rückwärtsfahrt wirkt es kaum. Ein klassisches Ruder dreht sich bis etwa 35° zu jeder Seite.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "Propeller",
		aka: ["Schraube"],
		definition:
			"Das drehende Teil, das das Boot antreibt. Bei Vorausfahrt trifft sein Strahl auf das Ruder. Wenn jemand über Bord geht, ist er in den ersten Sekunden die größte Gefahr.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "rechtsdrehender Propeller",
		definition:
			"Ein Propeller, der sich bei Vorausfahrt nach rechts dreht. Fährst du damit rückwärts, wird das Heck nach links versetzt, ein linksdrehender Propeller versetzt es nach rechts.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "Radeffekt",
		definition:
			"Das seitliche Ausschwenken des Hecks bei Rückwärtsfahrt, verursacht vom Propeller. Ein rechtsdrehender Propeller versetzt das Heck nach links, darum legst du leichter mit Backbord an.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "Bugstrahlruder",
		definition:
			"Ein kleiner Propeller im Bug, der den Bug nach links oder rechts drückt. Manche Boote haben eins.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "Fender",
		definition:
			"Ein Puffer, der an der Bordwand hängt und den Kontakt mit Ufer oder anderem Fahrzeug abfedert. Häng Fender vor dem Anlegen auf der Seite auf, an der du anlegst.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "Tau",
		aka: ["Leine"],
		definition:
			"Ein dickes Tau zum Festmachen, Ankern, Schleppen und Retten. Fast alle sind heute aus Kunstfasern; schütze sie vor Sonne und scharfen Kanten.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "Poller",
		aka: ["Beting"],
		definition:
			"Ein fester Pfosten am Bug, am Heck oder am Ufer, an dem du ein Tau festmachst. Mit dem Palstek machst du das Boot an einem Poller fest.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "Bilge",
		definition:
			"Der tiefste Teil des Rumpfs, in dem sich Wasser sammelt. Pump ölhaltiges Bilgewasser nie ins Meer: Binde das Öl mit einem Ölbindemittel und gib es im Hafen ab.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "Spiegel",
		definition:
			"Das gerade abgeschnittene Heck eines Boots. Die Pasara hat einen, Gajeta und Leut haben ein spitzes Heck.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "Lastwasserlinie",
		definition:
			"Eine Linie, die an beiden Seiten gewerblicher Boote eingezeichnet ist. Liegt sie unter Wasser, ist das Boot überladen.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "Stabilität",
		definition:
			"Die Fähigkeit eines Boots, sich von selbst wieder aufzurichten, wenn Welle, Wind oder eine scharfe Wende es neigen. Menschen auf einer Seite sind der größte Feind der Stabilität eines kleinen Boots.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "äußere Kräfte",
		definition:
			"Kräfte, die du nicht steuerst: Wind, Strömung, Wellen und flaches Wasser. Nutze sie, wenn sie helfen, und verringere sie, wenn sie stören.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "innere Kräfte",
		definition:
			"Kräfte, die du beim Manövrieren steuerst: Propeller, Ruder, Anker und Leinen.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "Knoten (Seil)",
		aka: ["Stek"],
		definition:
			"Eine Art, ein Tau zu verknoten. Ein guter Seemannsknoten hält unter Last und lässt sich leicht lösen, wenn du ihn entlastest.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "Palstek",
		definition:
			"Eine feste Schlaufe am Tauende, die sich nicht zuzieht. Er dient zum Festmachen an einem Poller und zum Retten einer Person und wird in der Prüfung am häufigsten verlangt.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "Kreuzknoten",
		definition:
			"Ein Knoten, der zwei Taue gleicher Dicke verbindet. Du knüpfst ihn, indem du das rechte Ende über das linke legst und dann das linke über das rechte.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "Altweiberknoten",
		definition:
			"Ein falsch geknüpfter Kreuzknoten, bei dem du beide Male dasselbe Ende auf dieselbe Seite legst. Er rutscht leicht, vermeide ihn also.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "Schotstek",
		definition:
			"Ein Knoten, der zwei Taue unterschiedlicher Dicke oder ein Tau mit der Schlaufe einer Flagge verbindet. Die Schlaufe legst du im dickeren Tau, das dünnere umschlingt sie.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "Webeleinstek",
		definition:
			"Eine schnelle Befestigung an Pfosten, Reling oder Poller, auch zum Aufhängen von Fendern. Bei wechselnder Last kann er rutschen, sichere ihn bei längerem Liegen mit einem weiteren halben Schlag.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "Ankerstek",
		aka: ["Fischerstek"],
		definition:
			"Ein Knoten, mit dem du ein Tau am Ankerring oder am Schäkel der Ankerkette befestigst. Er hält auch, wenn das Tau ständig zieht und nachlässt, und hat zwei Törns und zwei halbe Schläge.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "Achtknoten",
		definition:
			"Ein Knoten ganz am Tauende, der es verdickt, sodass das Ende nicht durch einen Block, ein Loch oder eine Öse rutscht.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "Bojenknoten",
		definition:
			"Ein Knoten, mit dem du ein Tau am Ring einer Boje befestigst. Übe ihn zusammen mit den häufigsten Prüfungsknoten: Palstek, Kreuzknoten, Webeleinstek und Schotstek.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "halber Schlag",
		definition:
			"Das Tauende geht um das stehende Ende und durch die Schlaufe, die es gerade gebildet hat. Ein halber Schlag sichert einen Webeleinstek, und ein Ankerstek hat zwei.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "laufendes Ende",
		definition:
			"Das Ende des Taus, mit dem du knüpfst. Der Rest des Taus ist das stehende Ende.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "stehendes Ende",
		definition:
			"Der Rest des Taus neben dem laufenden Ende. Beim Palstek machst du darin die kleine Schlaufe.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "Schlaufe",
		aka: ["Auge"],
		definition:
			"Eine geschlossene Schlaufe im Tau. Der Palstek ergibt eine feste Schlaufe, die sich nicht zuzieht.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "Festmacher",
		aka: ["Festmacheleine"],
		definition:
			"Ein Tau, mit dem das Boot am Ufer oder an einem anderen Fahrzeug festgemacht wird. Der Pravilnik verlangt mindestens drei, jedes so lang wie das Boot und nicht kürzer als 5 m.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "Vorleine",
		definition:
			"Die Festmacheleine, die den Bug am Ufer hält. Mit Achterleine und Spring sind das die drei Leinen fürs Längsseitsliegen.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "Achterleine",
		definition:
			"Die Festmacheleine, die das Heck am Ufer hält. Mit Vorleine und Spring sind das die drei Leinen fürs Längsseitsliegen.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "Spring",
		definition:
			"Die Leine fürs Längsseitsliegen, die verhindert, dass das Boot am Ufer vor- oder zurückrutscht. Beim Ablegen kannst du mit ihr Bug oder Heck vom Ufer wegdrücken.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "Längsseitsliegen",
		aka: ["längsseits festmachen"],
		definition:
			"Ein Liegeplatz, an dem das Boot mit der Bordseite am Ufer oder an einem anderen Fahrzeug liegt. Du brauchst drei Leinen: Vorleine, Achterleine und Spring.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "mediterranes Festmachen",
		definition:
			"Ein Liegeplatz, bei dem das Heck am Ufer festgemacht ist und der Bug am Anker oder an einer Festmacheboje (Muring) hängt. So haben mehr Fahrzeuge am selben Ufer Platz, darum ist er in unseren Häfen der häufigste.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "Muring",
		aka: ["Muringleine", "Muringtonne"],
		definition:
			"Eine Boje mit Leine, an der der Bug beim mediterranen Festmachen statt am Anker hängt. Das Heck liegt dabei am Ufer fest.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "Anker",
		definition:
			"Ein Gerät, das sich in den Grund gräbt und das Boot an Ort und Stelle hält. Es muss sich gut eingraben, gut halten und sich leicht einholen lassen.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "Ankerkette",
		definition:
			"Die Kette, die den Anker mit dem Boot verbindet. Bei schönem Wetter gibst du das 3- bis 4-Fache der Wassertiefe aus, bei Wind mehr.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "Ankerring",
		definition:
			"Der Ring am Anker, an dem du das Tau befestigst. Beim Ankerstek führst du das laufende Ende zweimal hindurch.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "Schäkel",
		definition:
			"Ein Verbindungsglied der Ankerkette. Wie am Ankerring bindest du daran ein Tau mit dem Ankerstek fest.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "Ankergewicht",
		definition:
			"Das Mindestgewicht des Ankers, das der Pravilnik für die Rumpflänge verlangt; bei 7 m sind es 9 kg für den Hauptanker und 4 kg für den Hilfsanker.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "traditioneller Anker",
		aka: ["Stockanker"],
		definition:
			"Ein Anker älterer Bauart, zum Beispiel mit Stock. Sein Gewicht muss 25 % höher sein als in der Tabelle für moderne Anker.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "Danforth-Anker",
		definition:
			"Ein flacher Anker mit zwei breiten Flunken. Er hält gut in Sand und Schlick.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "Hall-Anker",
		definition:
			"Ein bekannter Anker mit beweglichen Flunken, der auf größeren Schiffen verwendet wird.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "Draggen",
		definition:
			"Ein bekannter Anker mit vier Armen, der auf kleinen Booten verwendet wird.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "Treibanker",
		definition:
			"Ein fallschirmartiges Stoffteil, das du vom Bug wirfst, wenn du ohne Motor bleibst. Es hält den Bug zur Welle und bremst das Abtreiben.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "Schwojkreis",
		definition:
			"Der Kreis, in dem sich das Boot um den Anker dreht, mit dem Radius vom Anker bis zum Heck. Darin dürfen keine anderen Fahrzeuge und keine Untiefen liegen.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "sich eingraben",
		aka: ["halten"],
		definition:
			"Wenn sich der Anker so in den Grund eingräbt, dass er hält. Am besten gräbt er sich in Schlick und Sand ein, auf Stein hält er nicht oder klemmt sich fest.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "mit dem Bug in den Wind",
		definition:
			"Anfahren oder Liegen mit dem Bug zum Wind oder zur Strömung. So stehst du leichter auf der Stelle und hast beim Anlegen die Kontrolle.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "Rückwärtsfahrt",
		aka: ["rückwärts fahren"],
		definition:
			"Fahrt nach hinten. Das Ruder wirkt dann kaum, und ein rechtsdrehender Propeller versetzt das Heck nach links.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "Zickzackkurs",
		aka: ["Zickzack"],
		definition:
			"Fahren auf wechselnden schrägen Kursen statt geradeaus. Du nutzt es, wenn die Hafeneinfahrt seitlich zur Welle liegt, damit du die Welle immer schräg nimmst.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "Person über Bord",
		aka: ["MOB"],
		definition:
			"Eine Person, die vom Boot gefallen ist. Leg das Ruder sofort ganz auf die Seite des Sturzes, wirf einen Rettungsring und lass die Person nicht aus den Augen, dann fahr im Kreis zurück.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "Williamson-Turn",
		definition:
			"Eine Wende, mit der große Schiffe auf ihre eigene Spur zurückkehren, wenn jemand über Bord ging, weil sie für einen gewöhnlichen Kreis viel Platz brauchen. Ein Boot fährt die gewöhnliche Wende im Kreis.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["koordinierte Weltzeit"],
		definition:
			"Die Weltzeit, in der Vorhersagen angegeben werden. Im Sommer ist unsere Zeit UTC plus 2 Stunden, im Winter UTC plus 1 Stunde.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "Umdrehungen pro Minute",
		aka: ["U/min"],
		definition:
			"Die Anzahl der Motorumdrehungen in einer Minute, abgekürzt U/min. Der Drehzahlmesser an den Instrumenten zeigt sie an.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "Kilowatt",
		aka: ["kW"],
		definition:
			"Eine Einheit für die Motorleistung. Ein Fahrzeug unter 2,5 m gilt trotzdem als Boot, wenn seine Motoren zusammen mehr als 5 kW haben.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "Hektopascal",
		aka: ["hPa"],
		definition:
			"Eine Einheit für den Luftdruck. Das Barometer zeigt den Druck in hPa an, und ein plötzlicher Druckabfall kündigt Wetterverschlechterung und starken Wind an.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "Volt",
		aka: ["V"],
		definition:
			"Eine Einheit für die elektrische Spannung. Eine Batteriezelle hat 2 V, sechs Zellen ergeben 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "Amperestunde",
		aka: ["Ah"],
		definition:
			"Eine Einheit für die Batteriekapazität. Die Reihenschaltung addiert die Spannung, die Parallelschaltung die Kapazität: Zwei Batterien mit 12 V und 100 Ah ergeben 24 V und 100 Ah oder 12 V und 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "Megahertz",
		aka: ["MHz"],
		definition:
			"Eine Einheit für die Funkfrequenz. Der Seefunk-UKW arbeitet von 156 bis 174 MHz, und Kanal 16 liegt bei 156,8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "Grad",
		aka: ["°"],
		definition:
			"Eine Einheit für Winkel, Kurs und Position auf der Karte. Ein Grad hat 60 Minuten, ein Vollkreis 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "Bogenminute",
		aka: ["Minute"],
		definition:
			"Ein Sechzigstel Grad. Eine Breitenminute ist eine Seemeile, 1852 m. In einer Position schreibst du sie mit einer Dezimalstelle, zum Beispiel 43° 25,6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "Grad Celsius",
		aka: ["°C"],
		definition:
			"Eine Einheit für die Temperatur. Das Thermometer zeigt die Lufttemperatur in °C an, und im Dieselmotor erhitzt sich die verdichtete Luft auf etwa 700 °C.",
		lesson: "elementi-vremena",
	},
];

export default terms;
