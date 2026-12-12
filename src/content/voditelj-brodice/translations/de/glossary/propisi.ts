import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "Fahrzeug",
		aka: ["Wasserfahrzeug"],
		definition:
			"Sammelwort für alles, was schwimmt und zum Fahren auf dem Wasser dient, vom Ruderboot bis zum Schiff. Boot, Yacht und Schiff sind Arten von Fahrzeugen.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "Boot im Rechtssinn",
		definition:
			"Seefahrzeug für höchstens 12 Fahrgäste. Der Rumpf ist länger als 2,5 m und höchstens 15 m lang, oder die Motoren haben zusammen mehr als 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "Yacht",
		definition:
			"Fahrzeug für Sport und Freizeit, länger als 15 m und für längere Aufenthalte auf See gedacht, auch wenn es vermietet wird. Neben der Besatzung darf es höchstens 12 Fahrgäste befördern.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "Schiff",
		definition:
			"Fahrzeug, länger als 15 m oder für mehr als 12 Fahrgäste zugelassen, zum Beispiel ein Fahrgast-, Fracht- oder Fischereischiff. In den Vorschriften sind Boot und Yacht keine Schiffe.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "kleines Fahrzeug",
		definition:
			"Fahrzeug nur für Binnengewässer wie Flüsse und Seen, nicht für das Meer. Die Verordnung über Boote, kleine Fahrzeuge und Yachten gilt auch für kleine Fahrzeuge.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "Boot für den persönlichen Gebrauch",
		aka: ["Sportboot"],
		definition:
			"Boot für Sport und Freizeit, ohne Erwerbszweck. Die Befugnisse der Kategorien A und B gelten für diese Bootsart.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "Boot für gewerbliche Zwecke",
		definition:
			"Boot, mit dem Geld verdient wird: Personen- oder Frachttransport, Fischerei, Arbeits- oder Mietboot. Die Kennzeichnung ist die Nummer vor den Hafenbuchstaben, z. B. 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "Boot für öffentliche Zwecke",
		definition:
			"Boot, das der Staat nutzt, zum Beispiel die Polizei oder das Hafenkapitanat. Die Kennzeichnung beginnt mit RH, z. B. RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "Maschinenfahrzeug",
		definition:
			"Fahrzeug, das ein Motor antreibt. Auch ein Segelboot mit laufendem Motor ist ein Maschinenfahrzeug, selbst mit gesetzten Segeln.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "Segelfahrzeug",
		aka: ["Segelboot"],
		definition:
			"Fahrzeug, das nur unter Segeln fährt. Nachts zeigt es Seitenlichter und Hecklicht, aber kein weißes Topplicht.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "Segelfahrzeug mit laufender Maschine",
		aka: ["Motorsegler"],
		definition:
			"Segelboot, das der Motor antreibt, auch mit gesetzten Segeln. Es gilt als Maschinenfahrzeug und zeigt das Topplicht, tagsüber unter Segeln einen schwarzen Kegel mit der Spitze nach unten.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "Ruderboot",
		aka: ["Fahrzeug unter Rudern"],
		definition:
			"Boot, das mit Riemen gerudert wird. Es darf die Lichter eines Segelfahrzeugs führen; tut es das nicht, muss es eine weiße Lampe bereithalten und rechtzeitig zeigen.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "Gleitboot",
		definition:
			"Boot, das der Motor so anhebt, dass es über die Wasseroberfläche gleitet. Ein Verdrängerrumpf dagegen fährt durch das Wasser.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "Gleitfahrt",
		definition:
			"Fahren, bei dem sich das Boot hebt und über das Meer gleitet. Motorboote und Wassermotorräder dürfen das nur weiter als 300 m vom Ufer entfernt und dort, wo es nicht verboten ist.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "Wassermotorrad",
		aka: ["Jetski", "Wasserscooter"],
		definition:
			"Boot unter 4 m mit Wasserstrahlpumpe, auf dem man sitzt, steht oder kniet. Es darf nur im Fahrtgebiet IIIc fahren.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "Pasara",
		definition:
			"Traditionelles Boot mit gerade abgeschnittenem Heck (Spiegel) und spitzem Bug. Ein häufiges Ausflugsboot.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "Gajeta",
		definition:
			"Breites, stabiles traditionelles Fischerboot, das vorn und hinten spitz zuläuft.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "Guc",
		definition:
			"Traditionelles Boot, ähnlich der Gajeta, aber schmaler. Die Gajeta erkennst du an Bug und Heck, die beide spitz sind.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "Leut",
		definition:
			"Traditionelles Boot, vorn und hinten spitz, mit einem auffallend vorstehenden Schnabel am Bug.",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "Batana",
		definition:
			"Kleines traditionelles Fischerboot. Du erkennst es am flachen Boden und am flachen Heck.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "schleppendes Fahrzeug",
		aka: ["Schlepper"],
		definition:
			"Fahrzeug, das ein anderes Fahrzeug oder Objekt zieht. Nachts zeigt es zwei Topplichter übereinander, drei bei einem Anhang über 200 m, dazu das gelbe Schlepplicht.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "Anhang",
		aka: ["Schleppzug"],
		definition:
			"Das, was ein Schlepper zieht. Es zeigt Seitenlichter und Hecklicht, tagsüber auch einen Doppelkegel, wenn es vom Heck des Schleppers bis zum Ende des Anhangs über 200 m sind.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministerium für Meer, Verkehr und Infrastruktur",
		aka: ["MMPI"],
		definition:
			"Staatliche Stelle, die die Vorschriften erlässt und die Prüfungen organisiert. Die Prüfung für Bootsführung kannst du dort in Zagreb ablegen.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "Hafenkapitanat",
		aka: ["Hafenamt"],
		definition:
			"Amt in acht Häfen (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). Es trägt Boote ein, prüft sie, überwacht die Schifffahrt und nimmt Unfallmeldungen an.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "Außenstelle",
		aka: ["Außenstelle des Hafenkapitanats"],
		definition:
			"Außenstelle eines Hafenkapitanats. Wie das Hauptamt trägt sie Boote ein, prüft sie, überwacht die Schifffahrt und nimmt Unfallmeldungen an.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "Sicherheitsinspektion der Schifffahrt",
		definition:
			"Kontrollperson des Hafenkapitanats, die auf See Boote überwacht. Sie darf Boot, Ausrüstung, Papiere und Besatzung prüfen, Fristen für Mängel setzen und die Weiterfahrt verbieten.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "Hafenverwaltung",
		definition:
			"Stelle, die einen Hafen betreibt, etwa eine Hafenbehörde oder ein Konzessionsnehmer. Sie sorgt für Ordnung im Hafen, das Hafenkapitanat überwacht sie dabei.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Kroatische Stelle in Split, die die Seezeichen setzt und wartet. Sie betreibt auch die Küstenfunkstellen Split radio, Rijeka radio und Dubrovnik radio.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Kroatisches Hydrographisches Institut",
		aka: ["HHI", "Hydrographisches Institut der Republik Kroatien"],
		definition:
			"Institut in Split, das die kroatischen Seekarten und die Handbücher für die Schifffahrt herausgibt.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["Kroatische Regulierungsbehörde für Netzwerkindustrien"],
		definition:
			"Behörde, die die Genehmigung für eine Funkstelle auf einem Fahrzeug ausstellt. Sie gilt, bis das Fahrzeug oder die Funkstelle abgemeldet wird.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Kroatisches Schiffsregister",
		aka: ["HRB"],
		definition:
			"Einrichtung in Split, die Yachten prüft und ihnen den Nachweis der Fahrtauglichkeit ausstellt.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Amtsblatt",
		definition:
			"Amtsblatt der Republik Kroatien, in dem Gesetze und Verordnungen erscheinen. NN 13/20 heißt Ausgabe 13 aus dem Jahr 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Seegesetzbuch",
		definition:
			"Das wichtigste kroatische Gesetz für Meer und Schifffahrt. Die Verordnungen mit den Fahrregeln bauen darauf auf.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Verordnung über Boote und Yachten (alt)",
		definition:
			"Die alte Verordnung (NN 27/05 mit Änderungen). Der Teil über die Besatzung gilt weiter: Kategorien A, B und C sowie Prüfungsbedingungen und -programme.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Verordnung über Boote und Yachten (2020)",
		aka: ["Verordnung über Boote, kleine Fahrzeuge und Yachten"],
		definition:
			"Die gültige Verordnung (NN 13/20, geändert durch NN 52/20) für technische Regeln, Fahrtgebiete, Eintragung, Prüfungen und Ausrüstung. Gilt seit 01.02.2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Wasserstraßen-Kennzeichnungsverordnung",
		aka: ["Verordnung über das System der Kennzeichnung von Wasserstraßen"],
		definition:
			"Verordnung (NN 39/20), die regelt, wie Wasserstraßen gekennzeichnet werden. Daraus stammt zum Beispiel die Kennzeichnung von Brücken.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "Befähigungsnachweis für Bootsführung",
		aka: ["Küstenpatent", "Bootsführerschein"],
		definition:
			"Dein Nachweis, ein Boot führen zu dürfen. Er muss mit dem Eintragungsschein an Bord sein, Fahren ohne ihn ist eine Ordnungswidrigkeit.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "Skipper",
		aka: ["Bootsführung"],
		definition:
			"Person am Steuer eines Boots mit Befähigungsnachweis der Kategorie A, B oder C. Die Kategorie bestimmt, welches Boot und wie weit draußen sie fahren darf.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "Prüfung zum Befähigungsnachweis",
		aka: ["mündliche Prüfung"],
		definition:
			"Mündliche Prüfung vor einer dreiköpfigen Kommission: ein Fach für A, fünf Fächer für B. Eine Fahrprüfung mit dem Boot gibt es dabei nicht.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "Prüfungskommission",
		definition:
			"Dreiköpfige Gruppe, die dich in der mündlichen Prüfung prüft. Das Ergebnis sagt sie dir gleich nach der Prüfung.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "bestanden",
		aka: ["nicht bestanden"],
		definition:
			"Bewertung für ein Fach in der Prüfung: bestanden oder nicht bestanden. Die Prüfung ist nur bestanden, wenn alle Fächer bestanden sind.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "Eintragungsbescheinigung des Bootes",
		aka: ["Eintragungsschein"],
		definition:
			"Der Ausweis des Boots mit Zweck, Länge, Motor, höchster Personenzahl und Fahrtgebiet. Er muss beim Fahren an Bord sein.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "Eintragung des Bootes",
		aka: ["Bootsregister", "Eintragung"],
		definition:
			"Aufnahme eines Boots ins Register beim Hafenkapitanat. Sie ist Pflicht für ein Boot über 2,5 m oder mit Motor über 5 kW, wenn der Eigentümer in Kroatien wohnt oder seinen Sitz hat.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "Registerhafen",
		definition:
			"Hafen, in dem das Boot eingetragen ist. Seine Buchstaben sind Teil der Bootskennzeichnung, zum Beispiel ST in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["nationale Identifikationsnummer des Bootes"],
		definition:
			"Nationale Identifikationsnummer eines Boots. Sie ist Teil der Bootskennzeichnung, zum Beispiel 123456 in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "Bootskennzeichen",
		definition:
			"Die Buchstaben des Registerhafens und die NIB. Ein privates Boot hat ST 123456, ein gewerbliches 123456 ST, ein öffentliches RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "Haftpflicht-Pflichtversicherungspolice",
		aka: ["Haftpflichtversicherung"],
		definition:
			"Versicherung, die ein Boot mit Motor über 15 kW haben muss. Sie deckt Schäden, die du mit dem Boot anderen zufügst.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "Fahrtgebiet",
		definition:
			"Teil des Meeres, in dem ein Boot fahren darf, gemessen von der nächsten Küste: I alle Meere, II bis 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV Häfen und Buchten.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "Innere Meeresgewässer",
		definition:
			"Häfen, Buchten und das Meer zwischen der Niedrigwasserlinie und der geraden Basislinie. Dort hat Kroatien Souveränität.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "Küstenmeer",
		definition:
			"Meeresstreifen von 12 NM Breite, gemessen von der Basislinie. Kroatien hat dort Souveränität, fremde Fahrzeuge dürfen es in friedlicher Durchfahrt queren.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "Bruttoraumzahl",
		aka: ["BRZ"],
		definition:
			"Raumgehalt eines Fahrzeugs, durch Vermessung ermittelt. Sie hat keine Maßeinheit und wird nur als Zahl geschrieben.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "Erstprüfung",
		definition:
			"Prüfung an Land, bevor ein Boot ins Register eingetragen wird. Das Hafenkapitanat stellt so fest, ob das Boot fahrtauglich ist.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "regelmäßige Prüfung",
		definition:
			"Prüfung in festen Abständen. Bis 20 Jahre Alter: gewerbliche und öffentliche Boote alle 2 Jahre, private über 7 m oder über 15 kW mit z. B. Toilette oder Gasherd alle 5.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "außerordentliche Prüfung",
		definition:
			"Prüfung außerhalb der Fristen: nach einem Unfall, einer größeren Reparatur, einem Umbau oder dem Wechsel zu gewerblicher Nutzung und bei Zweifeln an der Sicherheit. Nach einem Unfall kommt sie vor der Weiterfahrt.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "Skipper-Kategorie",
		aka: ["Kategorie A", "Kategorie B", "Kategorie C"],
		definition:
			"Stufe der Befugnisse. A: ab 15 Jahren, Boot bis 7 m und 15 kW, Gebiete IIIa bis IV. B: ab 16, Gebiete III und IV, Yachten bis 18 m. C: ab 18, auch jenseits von 12 NM.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "Fahrgast",
		definition:
			"Jede Person an Bord außer Kindern unter einem Jahr und Personen, die dort arbeiten. Ein Boot darf höchstens 12 Fahrgäste befördern.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "Ausschließliche Wirtschaftszone",
		aka: ["AWZ"],
		definition:
			"Meer jenseits der Außengrenze des Küstenmeers, zur offenen See hin. Kroatien hat dort souveräne Rechte und Hoheitsbefugnisse, aber keine Souveränität.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "Festlandsockel",
		definition:
			"Meeresboden und Untergrund außerhalb des Küstenmeers. Kroatien hat dort souveräne Rechte und Hoheitsbefugnisse.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "friedliche Durchfahrt",
		definition:
			"Recht eines fremden Fahrzeugs, das kroatische Küstenmeer auf dem kürzesten üblichen Weg ohne Halt und Verzögerung zu queren. Anhalten darf es nur bei gewöhnlicher Fahrt, in Not, bei höherer Gewalt oder um zu helfen.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Verordnung über die Sicherheit der Seeschifffahrt",
		definition:
			"Verordnung (NN 52/25, geändert durch NN 40/26) über das Fahren in kroatischen Gewässern. Sie regelt Abstände zur Küste, das Tempolimit von 8 kn und die Regeln für Tauchende.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Verordnung über die Ordnung in Häfen",
		definition:
			"Verordnung (NN 72/21), die regelt, was im Hafen verboten ist, zum Beispiel Baden, Tauchen, Feuer und das Festmachen an Seezeichen.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "Entwurfskategorie",
		definition:
			"Kennzeichen dafür, wie ein Fahrzeug gebaut ist (A, B, C, D), nicht dein Befähigungsnachweis. D darf nur ins Gebiet IV, C höchstens bis Gebiet III. Die Grenzen stehen im Eintragungsschein.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default terms;
