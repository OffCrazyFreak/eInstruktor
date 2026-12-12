import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "Pflichtausrüstung",
		aka: ["vorgeschriebene Ausrüstung"],
		definition:
			"Die Liste der Ausrüstung, die ein Boot an Bord haben muss. Was genau, hängt vom Verwendungszweck und vom Fahrtgebiet ab: Je weiter du von der Küste fährst, desto länger ist die Liste.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "Rettungsweste",
		aka: ["Weste", "Schwimmweste"],
		definition:
			"Ein persönliches Rettungsmittel, das dich über Wasser hält. Sie muss zugelassen sein und zu deiner Größe passen, in den Fahrtgebieten II und I muss sie Pfeife und Licht haben.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "aufblasbare Rettungsweste",
		aka: ["Automatikweste"],
		definition:
			"Eine Rettungsweste, die sich mit Gas (CO2) füllt, wenn du am Zuggriff ziehst; viele füllen sich im Wasser auch von selbst. Verliert sie Luft, bläst du sie am Röhrchen nach.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "Rettungsring",
		aka: ["Rettungsgürtel"],
		definition:
			"Ein persönliches Rettungsmittel, das du einer Person im Meer zuwirfst. Wirf ihn so, dass er nahe bei ihr landet, nicht auf ihr; hängt er an einer Leine, halte das freie Ende fest.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "Überlebensanzug",
		aka: ["Rettungsanzug"],
		definition:
			"Ein persönliches Rettungsmittel, das dir hilft, im Meer zu überleben, wo der Körper viel schneller auskühlt als an der Luft.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "Wärmeschutzmittel",
		aka: ["Thermoschutz", "Rettungsfolie"],
		definition:
			"Persönliche Mittel, die den Körper vor Auskühlung schützen, zum Beispiel eine Rettungsfolie. Eine unterkühlte Person wickelst du darin oder in Decken ein und bedeckst den Kopf.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "Trillerpfeife",
		aka: ["Signalpfeife"],
		definition:
			"Eine kleine Pfeife an der Rettungsweste, mit der du auf dich aufmerksam machst. In den Fahrtgebieten II und I braucht die Weste Pfeife und ein Licht, das sich selbst einschaltet.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "Rettungsinsel",
		aka: ["Floß"],
		definition:
			"Ein gemeinsames Rettungsmittel, starr oder aufblasbar. Ein Boot für den persönlichen Gebrauch braucht in den Fahrtgebieten II und I eine Rettungsinsel oder ein Beiboot.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "Verlassen des Bootes",
		aka: ["Boot verlassen"],
		definition:
			"Der letzte Schritt, erst wenn alles versucht wurde; er wird vom Skipper angeordnet. Davor ziehen alle Rettungswesten an, ein Notsignal wird gegeben und man nimmt mit, was schwimmt.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "Seenot",
		aka: ["Lebensgefahr"],
		definition:
			"Eine Lage, in der Menschenleben in ernster Gefahr sind: Das Boot sinkt, brennt oder ist auf Grund gelaufen, oder jemand ist ins Meer gefallen. Dann gibst du ein Notsignal.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "Notsignale",
		aka: ["Notzeichen"],
		definition:
			"Zeichen, die melden, dass Leben in Gefahr sind: MAYDAY auf Kanal 16, rote Rakete oder Handfackel, oranger Rauch, SOS und das Heben und Senken der Arme. Nie zum Spaß geben.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: ["Suche und Rettung", "Such- und Rettungsdienst"],
		definition:
			"Der Such- und Rettungsdienst auf See. In Kroatien leitet ihn die MRCC Rijeka, darunter arbeiten die Hafenkapitanate und weitere Rettungseinheiten.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "Seenotleitung"],
		definition:
			"Die nationale Zentrale, die alle Such- und Rettungseinsätze auf See leitet und abstimmt. Du rufst sie unter 195 an; außerdem funktionieren 112 und UKW-Kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["Seenotruf Kroatien"],
		definition:
			"Die Telefonnummer der MRCC Rijeka, der Rettungsleitstelle für die See. Ruf sie an, wenn du auf See in Not bist; außerdem funktionieren 112 und UKW-Kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["Notrufnummer"],
		definition:
			"Die allgemeine Notrufnummer. Ruf sie an, wenn jemand nicht reagiert oder nicht atmet; auf See ruf zusätzlich die MRCC unter 195 an.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "Erste-Hilfe-Kasten",
		aka: ["Erste-Hilfe-Schrank"],
		definition:
			"Ein Kasten mit Erste-Hilfe-Material, Pflicht ab dem Fahrtgebiet IIIc; in I und II ist es ein Schrank. Bewahre ihn trocken auf, an einem Ort, den alle kennen, und prüfe die Haltbarkeit.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "Feuerlöscher",
		aka: ["Löschgerät"],
		definition:
			"Ein tragbares Gerät zum Löschen eines Feuers; greif zuerst danach. Auf ihm steht, für welche Brandarten er gedacht ist und bis wann er gilt; ist das Datum abgelaufen, bring ihn zur Wartung.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "Löschmittel",
		aka: ["Pulver", "Schaum", "CO2"],
		definition:
			"Zugelassen sind Pulver, Schaum und CO2 (für kleine Boote meist Pulver), improvisiert sind Sand und eine Decke. Brennenden Kraftstoff und brennendes Öl löschst du nie mit Wasser.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "Wassereinbruch",
		aka: ["Wasser im Boot"],
		definition:
			"Wasser, das ins Boot eindringt. Schöpf es mit Pumpe oder Eimer aus, schließ das Loch vorläufig mit Stopfen, Lappen oder Kissen und prüf Ventile und Öffnungen.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "Grundberührung",
		aka: ["Auflaufen", "Strandung"],
		definition:
			"Wenn das Boot auf Grund sitzt. Versuch nicht sofort, mit Vollgas rückwärts freizukommen; stell zuerst fest, wie der Grund ist, wie groß der Schaden ist und ob Wasser eindringt.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "Seeunfall",
		aka: ["Unfall"],
		definition:
			"Ein schwereres Ereignis auf See, zum Beispiel Brand, Explosion, Zusammenstoß oder Grundberührung. Melde es sofort dem Hafenkapitanat; vor der Weiterfahrt ist eine außerordentliche Besichtigung nötig.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "Vorfall",
		aka: ["Vorkommnis", "Seebetriebsunfall"],
		definition:
			"Ein leichteres Ereignis auf See, zum Beispiel ein beschädigter Propeller, wenn das Boot den Hafen noch selbst erreicht. Melde es dem Hafenkapitanat spätestens 12 Stunden nach dem Ereignis oder nach Kenntnis davon.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "Unterkühlung",
		aka: ["Hypothermie"],
		definition:
			"Ein gefährlicher Verlust von Körperwärme, besonders im Meer: Zittern, dann Verwirrtheit und Schläfrigkeit. Zieh im Wasser sofort die Rettungsweste an, behalte die Kleidung an und bedecke den Kopf.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "Wiederbelebung",
		aka: ["Reanimation", "HLW"],
		definition:
			"Das Vorgehen, wenn eine Person nicht reagiert und nicht normal atmet: 112 rufen, dann 30 Herzdruckmassagen und 2 Beatmungen im Wechsel, bis Hilfe kommt. Bei Ertrinken beginne mit 5 Beatmungen.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "AED",
		aka: ["Defibrillator", "automatisierter externer Defibrillator"],
		definition:
			"Ein automatisierter externer Defibrillator, ein Gerät, das bei der Wiederbelebung hilft. Ist einer in der Nähe, schalte ihn ein und folge den Sprachanweisungen.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "stabile Seitenlage",
		aka: ["Seitenlage"],
		definition:
			"Die Lage, in die du eine Person drehst, die nicht reagiert, aber normal atmet. Danach beobachtest du sie ständig; atmet sie nicht mehr normal, beginnst du mit der Wiederbelebung.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "Hitzschlag",
		aka: ["Sonnenstich"],
		definition:
			"Gefährliche Überhitzung des Körpers bei Hitze. Ruf sofort 112 (auf See auch 195), bring die Person in den Schatten und kühle sie mit nassen Handtüchern oder Meerwasser, bis Hilfe kommt.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "Verbrennungen",
		aka: ["Verbrühungen"],
		definition:
			"Eine Verletzung durch Hitze, zum Beispiel am heißen Auspuffkrümmer des Motors. Kühle sie lange mit lauwarmem bis kaltem Wasser, nicht mit Eis, und decke sie mit sauberer Gaze ab.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["MARPOL-Übereinkommen"],
		definition:
			"Das internationale Übereinkommen zur Verhütung der Meeresverschmutzung durch Schiffe. Die Grundregel: Öl, Kraftstoff und Müll gehören nicht ins Meer.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "Altöl",
		aka: ["gebrauchtes Öl"],
		definition:
			"Gebrauchtes Öl aus dem Motor, dazu die Filter. Du sammelst es in einem Altölbehälter, den ein Boot mit eingebautem Motor haben muss, und gibst es an Land ab.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "Schwarzwasser",
		aka: ["Abwasser", "Fäkalien"],
		definition:
			"Sanitäres Abwasser vom Boot, zum Beispiel aus der Toilette. Es kommt nicht ins Meer, sondern wird im Tank gesammelt und an einer Anlage im Hafen oder in der Marina entleert.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "Ölaustritt",
		aka: ["Ölunfall"],
		definition:
			"Öl oder Kraftstoff, das ins Meer gelangt. Stoppe die Quelle, grenze den Ölfilm ein, nimm ihn mit Ölbindemittel auf und melde ihn sofort dem Hafenkapitanat oder ruf 195 an.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "Blutalkohol",
		aka: ["Alkoholgrenze", "Promille"],
		definition:
			"Schiffsführung, Besatzung und Skipper dürfen höchstens 0,5 g/kg Alkohol im Blut haben (Seegesetzbuch, Art. 134). Der Skipper kann bis zu 8 Tage vom Führen des Bootes ausgeschlossen werden.",
		lesson: "nezgode-i-nadzor",
	},
];

export default terms;
