import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "Betonnung",
		definition:
			"Das System der Zeichen auf See: Tonnen, Baken, Lichter und Leuchttürme. Sie zeigen dir das Fahrwasser, Gefahren und Orientierungspunkte.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"Der internationale Verband der Leuchtturmverwaltungen. Er stimmt die Regeln für die Zeichen auf See ab. Die Welt ist in zwei Regionen aufgeteilt, A und B.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA-Region A",
		definition:
			"Der Teil der Welt (Europa, Adria), in dem die linke Seite des Fahrwassers rot und die rechte grün ist. Die Adria liegt in Region A.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA-Region B",
		definition:
			"Der Teil der Welt (Nord- und Südamerika, Japan, Korea, Philippinen), in dem die Farben umgekehrt sind: links grün, rechts rot. In der Adria gilt sie nicht.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "Seezeichen",
		aka: ["Schifffahrtszeichen", "Zeichen"],
		definition:
			"Ein Zeichen auf See (Tonne, Bake, Licht), das das Fahrwasser, eine Gefahr oder einen Orientierungspunkt zeigt. Es gibt sechs Arten: Lateral-, Kardinal-, Einzelgefahren-, Sicherwasser- und Sonderzeichen sowie neue Gefahr.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "Tonne",
		definition:
			"Ein schwimmendes, am Grund verankertes Zeichen. Neben Tonnen gibt es Zeichen auf Säulen oder Spieren und Leuchttürme.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "Lateralzeichen",
		definition:
			"Ein Zeichen, das die linke oder rechte Seite eines Fahrwassers, einer Durchfahrt oder einer Hafeneinfahrt markiert. Die Seiten gelten für die Betonnungsrichtung, von See zum Hafen.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "linkes Zeichen",
		aka: ["Backbordzeichen", "rote Tonne"],
		definition:
			"Das Lateralzeichen auf der linken Seite des Fahrwassers: rot, mit rotem Zylinder als Toppzeichen und rotem Licht. Beim Einlaufen lässt du es links liegen.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "rechtes Zeichen",
		aka: ["Steuerbordzeichen", "grüne Tonne"],
		definition:
			"Das Lateralzeichen auf der rechten Seite des Fahrwassers: grün, mit grünem Kegel (Spitze oben) als Toppzeichen und grünem Licht. Beim Einlaufen lässt du es rechts liegen.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "Betonnungsrichtung",
		definition:
			"Die Richtung von See zum Hafen. Sie bestimmt, was links und was rechts ist: Beim Einlaufen ist Rot links, beim Auslaufen umgekehrt.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "Zylinder (Toppzeichen)",
		definition:
			"Ein Toppzeichen in Form eines Zylinders. Ein roter Zylinder sitzt auf dem linken Lateralzeichen.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "Kegel (Toppzeichen)",
		definition:
			"Ein Toppzeichen in Form eines Kegels. Ein grüner Kegel mit der Spitze nach oben sitzt auf dem rechten Lateralzeichen, Kardinalzeichen tragen zwei schwarze Kegel.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "Toppzeichen",
		definition:
			"Eine Form oben auf einem Zeichen (Zylinder, Kegel, Kugel, X, Kreuz), die dir tagsüber zeigt, um welche Art von Zeichen es sich handelt.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "Fahrwasserteilung",
		aka: ["bevorzugtes Fahrwasser"],
		definition:
			"Eine Stelle, an der sich ein Fahrwasser teilt. Rot mit grünem Band: Hauptfahrwasser rechts. Grün mit rotem Band: Hauptfahrwasser links. Die Kennung ist Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "Kardinalzeichen",
		definition:
			"Ein schwarz-gelbes Zeichen neben einer Gefahr, das dir sagt, auf welcher Seite das sichere Wasser liegt. Sein Name ist die Seite der Vorbeifahrt, oben trägt es zwei schwarze Kegel.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "Nordtonne",
		aka: ["Kardinalzeichen Nord"],
		definition:
			"Schwarz über Gelb, beide Kegel mit der Spitze nach oben. Du fährst nördlich daran vorbei. Das Licht ist weiß und blitzt schnell ohne Pause (Q oder VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "Osttonne",
		aka: ["Kardinalzeichen Ost"],
		definition:
			"Schwarz, gelbes Band, Schwarz; die Kegel Basis an Basis. Du fährst östlich daran vorbei. Das Licht ist weiß mit drei Blitzen, wie 3 auf dem Zifferblatt (VQ(3) 5s oder Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "Südtonne",
		aka: ["Kardinalzeichen Süd"],
		definition:
			"Gelb über Schwarz, beide Kegel mit der Spitze nach unten. Du fährst südlich daran vorbei. Das Licht ist weiß mit sechs Blitzen und einem langen Blitz, wie 6 auf dem Zifferblatt.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "Westtonne",
		aka: ["Kardinalzeichen West"],
		definition:
			"Gelb, schwarzes Band, Gelb; die Kegel Spitze an Spitze. Du fährst westlich daran vorbei. Das Licht ist weiß mit neun Blitzen, wie 9 auf dem Zifferblatt (VQ(9) 10s oder Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "Einzelgefahrenzeichen",
		aka: ["Einzelgefahr", "Einzelgefahrzeichen", "zwei schwarze Kugeln"],
		definition:
			"Ein Zeichen auf einer kleinen Gefahr, umgeben von befahrbarem Wasser: schwarz mit roten Bändern und zwei schwarzen Kugeln oben. Das Licht ist weiß Fl(2). Fahre nicht dicht daran vorbei.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "Sicherwasserzeichen",
		aka: ["Sicherwasser", "Mitte-Fahrwasser-Zeichen"],
		definition:
			"Ein Zeichen mit senkrechten roten und weißen Streifen und roter Kugel oben: Das Wasser rundherum ist sicher. Das Licht ist weiß: Iso, Oc, ein langer Blitz alle 10 s oder Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "Sonderzeichen",
		aka: ["gelbes X"],
		definition:
			"Ein gelbes Zeichen beliebiger Form mit gelbem X oben, für ein Gebiet mit besonderem Zweck. Das Licht ist gelb, mit einer Kennung, die nicht mit den weißen Lichtern anderer Zeichen verwechselt werden kann.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "neue Gefahr",
		aka: ["gelbes aufrechtes Kreuz"],
		definition:
			"Ein Zeichen für eine Gefahr, die noch nicht in den Karten steht, oft ein frisches Wrack: blau-gelbe senkrechte Streifen und ein aufrechtes gelbes Kreuz oben. Umfahre es in weitem Bogen.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "Leuchtturm",
		definition:
			"Ein Turm mit einem Licht, das du nachts an Farbe und Kennung erkennst. Wenn du zwei Leuchttürme verwechselst, glaubst du, du bist an einem Ort, an dem du nicht bist.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "Kennung",
		aka: ["Feuerkennung"],
		definition:
			"Farbe und Rhythmus, an denen du ein Licht nachts erkennst. Auf der Karte steht der Eintrag in dieser Reihenfolge: Farbe, Kennung, Wiederkehr, Höhe, Tragweite.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "Lichteintrag",
		aka: ["Eintrag"],
		definition:
			"Eine Folge aus Buchstaben und Zahlen neben einem Licht auf der Karte. B C Bl(2) 8s 14m 12-9M heißt: weiß und rot, Blitze in Zweiergruppen, alle 8 s, 14 m hoch, Tragweite 12 und 9 Seemeilen.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "Lichtfarben auf der Karte",
		definition:
			"Die Buchstaben neben einem Licht auf kroatischen Karten: B weiß, C rot, Z grün, Ž gelb. B C heißt z. B. ein weißes und ein rotes Licht in verschiedenen Sektoren.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "Festfeuer",
		aka: ["F"],
		definition:
			"Ein Licht, das ohne Unterbrechung leuchtet. Auf der Karte wird es mit dem Buchstaben F angegeben.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "Blitz",
		aka: ["Blz", "Fl"],
		definition:
			"Eine Kennung, bei der das Licht kürzer ist als die Dunkelheit, weniger als 50 Blitze pro Minute. International Fl (kroatische Karten schreiben Bl), z. B. ist Fl(4) eine Gruppe von vier Blitzen.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "langer Blitz",
		aka: ["Blink", "Blk", "LFl"],
		definition:
			"Ein Blitz, der mindestens 2 s dauert. International LFl (kroatische Karten schreiben DBl). Die Südtonne und das Sicherwasserzeichen verwenden ihn.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "Unterbrochenes Feuer",
		aka: ["Ubr", "Oc"],
		definition:
			"Eine Kennung, bei der das Licht länger dauert als die Dunkelheit. International Oc (kroatische Karten schreiben Pk). Nicht mit dem Blitz verwechseln, bei dem es mehr Dunkelheit gibt.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "Gleichtaktfeuer",
		aka: ["Glt", "Iso"],
		definition:
			"Eine Kennung, bei der Licht und Dunkelheit gleich lang dauern. International Iso (kroatische Karten schreiben Izo).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "Funkelfeuer",
		aka: ["Fkl", "Q"],
		definition:
			"Blitze, die sich 50- bis 79-mal pro Minute wiederholen. International Q (kroatische Karten schreiben K). Die Lichter der Kardinalzeichen blitzen schnell.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "sehr schnelles Funkelfeuer",
		aka: ["VQ"],
		definition:
			"Blitze, die sich 80- bis 159-mal pro Minute wiederholen, also schneller als schnelle Blitze. International VQ (kroatische Karten schreiben VK).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "Morsefeuer",
		aka: ["Mo(A)"],
		definition:
			"Ein Licht, das den Morsebuchstaben A blinkt (kurz, lang). Es ist eine der Kennungen eines Sicherwasserzeichens, neben Iso, Oc oder einem langen Blitz alle 10 s.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "Blitzgruppe",
		aka: ["Gruppenblitzfeuer", "Fl(2)", "Fl(2+1)"],
		definition:
			"Blitze in einer Gruppe: Die Zahl in Klammern sagt, wie viele hintereinander kommen, z. B. Fl(2) sind zwei Blitze. Fl(2+1) ist zwei Blitze, dann einer: die Kennung einer Fahrwasserteilung.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "Wiederkehr",
		aka: ["Periode"],
		definition:
			"Die Zeit in Sekunden, nach der sich die Kennung wiederholt. Der Eintrag 8s heißt, dass sich die Blitzgruppe alle 8 Sekunden wiederholt.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "Feuerhöhe",
		aka: ["Höhe"],
		definition:
			"Wie hoch das Licht über dem Meer liegt, in Metern. Der Eintrag 14m heißt, dass das Licht 14 m über dem Meer liegt.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "Tragweite",
		aka: ["Reichweite"],
		definition:
			"Die Entfernung in Seemeilen (M), aus der das Licht zu sehen ist. Der Eintrag 12-9M heißt, dass Weiß 12 Seemeilen weit zu sehen ist und Rot 9.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "farbiger Sektor",
		definition:
			"Ein Teil des Kreises um ein Licht, in dem es eine andere Farbe hat, meist Rot. Ein roter Sektor deckt meist Untiefen und Klippen ab. Sieh auf der Karte nach, was darin liegt und wo der sichere Weg ist.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "weißer Sektor",
		definition:
			"Der Sektor, in dem das Licht weiß ist; meist zeigt er die sichere Ansteuerung. Wechselt das Licht die Farbe, verlässt du ihn: Prüf deine Position auf der Karte und fahr bei Bedarf zurück ins Weiße.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "verdeckter Sektor",
		definition:
			"Ein Sektor, in dem das Licht gar nicht zu sehen ist. Auf kroatischen Karten ist er mit der Abkürzung Pot gekennzeichnet.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "Racon",
		aka: ["Radarantwortbake"],
		definition:
			"Eine Radarantwortbake auf einem Zeichen: Trifft ein Radarsignal sie, erscheint auf dem Radarschirm ein Morsezeichen. Auf einer neuen Gefahr kann es der Buchstabe D sein.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "Hafenlichter",
		definition:
			"Die Lichter auf den Molen an einer Hafeneinfahrt. Von See gesehen ist das Licht auf der linken Mole rot und das auf der rechten grün, und du fährst zwischen ihnen ein.",
		lesson: "lateralne-oznake",
	},
];

export default terms;
