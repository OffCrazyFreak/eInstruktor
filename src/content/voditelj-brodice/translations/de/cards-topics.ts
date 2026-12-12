import type { IStudyCard } from "@/content/types";

// Page 6 of the owner's Q&A doc: the list of exam topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "Was sind die Kategorien A und B und was darfst du damit?",
		reworded: true,
		answer:
			"Kategorie A (ab 15 Jahren): ein Boot (brodica) für den persönlichen Gebrauch bis 7 m Länge mit einem Motor bis 15 kW, in den Fahrtgebieten (područja plovidbe) IIIa, IIIb, IIIc und IV, also höchstens 6 NM von der Küste.\nKategorie B (ab 16 Jahren): die Fahrtgebiete III und IV, also bis zu 12 NM von der Küste, und eine Yacht (jahta) bis 18 m für den persönlichen Gebrauch oder ohne Besatzung gechartert. B deckt alles ab, was A erlaubt.\nEin Boot mit einem Motor über 15 kW darfst du erst ab 18 Jahren steuern.",
		ref: "Thema 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt: "Was sind die Fahrtgrenzen und wie weit liegen sie von der Küste?",
		reworded: true,
		answer:
			"I: alle Meere. II: bis zu 20 NM von der nächsten Küste. III: bis zu 12 NM. IIIa: bis zu 6 NM. IIIb: bis zu 3 NM. IIIc: bis zu 1 NM. IV: Häfen, Buchten, Flussmündungen und Flüsse, soweit sie vom Meer aus befahrbar sind.\nDie Entfernung wird von der nächsten Küste des Festlands oder einer Insel gemessen. 1 NM sind 1852 m.",
		correction:
			"Heute gilt: Die Fahrtgebiete richten sich nach der Entfernung von der Küste (NN 13/20, Art. 37).",
		ref: "Thema 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Welche Knoten musst du kennen (Palstek (pašnjak), Kreuzknoten (muški), Schotstek (zastavni), Achtknoten (osmica), Webeleinstek (vrzni)) und wofür sind sie da?",
		reworded: true,
		answer:
			"Palstek: eine feste Schlaufe am Ende einer Leine, die sich nicht zuzieht, zum Festmachen an einem Poller und zum Retten einer Person.\nKreuzknoten: verbindet zwei Leinen gleicher Dicke.\nSchotstek: verbindet zwei Leinen unterschiedlicher Dicke.\nAchtknoten: ein Stopper am Ende, damit die Leine nicht durch einen Block oder ein Loch rutscht.\nWebeleinstek: ein schneller Festmacher an einem Pfosten, einer Reling oder einem Poller, auch zum Aufhängen von Fendern. Für längeres Festmachen sicherst du ihn mit einem zusätzlichen halben Schlag.\nIn der Prüfung musst du meistens den Palstek knüpfen.",
		ref: "Thema 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Was musst du über die Arbeit in der Seekarte wissen: Position, Kurs, Peilung (azimut), Entfernung und Zeichen?",
		reworded: true,
		answer:
			"Position: zuerst die Breite (N), dann die Länge (E), zum Beispiel 43° 25,6' N, 16° 38,7' E. Zwei Methoden: 1. Zwei gleichzeitige Peilungen auf zwei Objekte, die Position liegt im Schnittpunkt der Linien. 2. Der Bugwinkel: Du misst das Objekt unter 45° zum Bug und noch einmal, wenn es genau querab liegt (90°). Die Strecke zwischen diesen beiden Messungen (Weg = Geschwindigkeit x Zeit) ist gleich der Entfernung zum Objekt, wenn es querab liegt. Mit Radar ergeben Peilung und Entfernung zu einem einzigen Objekt die Position.\nDer Kurs ist der Winkel zwischen Nord und dem Bug, die Peilung ist der Winkel zwischen Nord und dem Objekt. Beide werden von 0° bis 360° im Uhrzeigersinn gezählt.\nKurs aus der Karte: Lege ein Kursdreieck auf die Kurslinie vom Ausgangspunkt zum Zielpunkt, schiebe das andere ohne Drehen daran entlang, bis seine Kante durch die Mitte der nächsten Kompassrose geht, und lies den Winkel am Rand der Rose ab. Damit du dich nicht um 180° irrst, stell dir den Bug in der Mitte der Rose vor, in Fahrtrichtung.\nDer Gegenkurs ist der Kurs plus oder minus 180° (45° ergibt 225°).\nSetze einen Schenkel des Stechzirkels auf den Ausgangspunkt, den anderen auf den Zielpunkt. Ändere den Abstand nicht und übertrage den Zirkel auf die Breitenskala am linken oder rechten Kartenrand, etwa auf Höhe der Route. Lies Meilen und Kabellängen ab.\nMiss nie auf der Längenskala, denn eine Längenminute ist kürzer als eine Meile.\n1 NM sind 1852 m und entsprechen 1 Breitenminute, und 1 Kabellänge ist ein Zehntel einer Meile. Weg ist Geschwindigkeit mal Zeit, und ein Knoten ist eine Meile pro Stunde.\nLeuchtturm: Der Eintrag nennt Farbe, Kennung, Wiederkehr, Höhe und Tragweite, zum Beispiel B C Bl(4) 10s 21m 15-10M. Du fährst im weißen Sektor.\nZeichen: Eine wellige violettrote (magenta) Linie ist ein Kabel, eine gestrichelte magentafarbene Linie mit Beschriftung (z. B. Oil, Gas) eine Rohrleitung (darüber ist Ankern verboten). Ein schwarzer aufrechter Anker ist ein Ankerplatz, ein durchgestrichener Anker bedeutet Ankerverbot, und ein Anker mit Flamme in einem gestrichelten magentafarbenen Rahmen ist ein Ankerplatz für Schiffe mit gefährlicher Ladung. Die Bodenart wird mit den Buchstaben M (Schlick), P (Sand), Š (Kies), K (Steine), Šk (Muscheln), Hr (Klippe) angegeben.\nEin Sektor, in dem das Feuer nicht zu sehen ist, wird mit Pot (verdeckter Sektor, zatamnjenje) gekennzeichnet, und rote Sektoren decken Untiefen und Klippen ab.\nEine Marina ist ein Segelboot in einem Kreis, und eine Lotsenstation ein Kreis mit einem senkrechten Strich. Auf Karten gibt es auch Zeichen für das Hafenkapitanat (lučka kapetanija), das Zollamt, eine Tankstelle und eine Festmachetonne.",
		ref: "Thema 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Welche elektronischen Geräte (GPS, Radar) nutzt du und wofür sind sie da?",
		reworded: true,
		answer:
			"Radar misst die Peilung (azimut) und die Entfernung eines Objekts und funktioniert bei Nebel und im Dunkeln.\nDas Echolot arbeitet mit dem Echo eines Ultraschallimpulses, der vom Grund zurückgeworfen wird.\nDie Logge misst die Fahrt durchs Wasser, das GPS die Fahrt über Grund.\nGPS (GNSS) liefert die Position direkt, aber den Koppelort (zbrojena pozicija) musst du berechnen können, wenn das GPS ausfällt: Kurs, Geschwindigkeit und Zeit seit dem letzten sicheren Punkt.\nElektronische Karten (ENC) werden genauso aktualisiert wie Papierkarten.",
		ref: "Thema 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Was musst du über das IALA-A-System wissen: Lateralzeichen (lateralne oznake) und Kardinalzeichen (kardinalne oznake), Einzelgefahrenzeichen (usamljena opasnost), Mitte-Fahrwasser-Zeichen (sigurne vode) und Sonderzeichen (posebne oznake)?",
		reworded: true,
		answer:
			"IALA-Region A (Adria): Rot ist links, Grün rechts, vom Meer aus in Richtung Hafen gesehen.\nLateral: links rot, Zylinder, rotes Licht. Rechts grün, Kegel mit Spitze nach oben, grünes Licht.\nKardinal: schwarz-gelb mit zwei schwarzen Kegeln. N Spitzen nach oben, S nach unten, E Basis an Basis, W Spitze an Spitze. Du fährst auf der Seite vorbei, nach der das Zeichen benannt ist. Das Licht ist weiß und blitzt schnell, und die Zahl der Blitze folgt der Uhr: E 3, S 6 und ein langer Blitz, W 9, N ununterbrochen.\nEinzelgefahr: schwarz-rot, zwei schwarze Kugeln, weißes Licht Fl(2).\nSichere Gewässer: rot-weiß senkrecht gestreift, rote Kugel.\nSonderzeichen: gelb, gelbes X, gelbes Licht.\nNeue Gefahr: blau-gelb gestreift, gelbes Kreuz.",
		ref: "Thema 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Wie erkennst du ein Boot (brodica) an seinen Lichtern (svjetla): Ist es in Fahrt (u plovidbi) und wie siehst du es?",
		reworded: true,
		answer:
			"Lies die Lichter in dieser Reihenfolge: 1. Bewegt sich das Fahrzeug? Vor Anker (usidreno) hat es nur ein weißes Rundumlicht (kružno svjetlo), ab 50 m zwei. 2. Wie du es siehst: welche Lichter und aus welcher Richtung. 3. Was für ein Fahrzeug es ist.\nDas Topplicht (jarbolno svjetlo) ist weiß und leuchtet 225°, das Hecklicht (krmeno svjetlo) ist weiß und leuchtet 135°, und die Seitenlichter (bočna svjetla) leuchten je 112,5°: rechts grün, links rot.\nVon vorn siehst du Topplicht, rot und grün. Von der Steuerbordseite (desni bok) Topplicht und grün, von der Backbordseite (lijevi bok) Topplicht und rot, von hinten nur das Hecklicht.\nDu siehst beide Seitenlichter zusammen: Das Fahrzeug fährt direkt auf dich zu. Du siehst nur das weiße Hecklicht: Du schaust von hinten auf das Fahrzeug.\nEin Motorboot kürzer als 7 m und nicht schneller als 7 kn darf nur ein weißes Rundumlicht führen (Seitenlichter, wenn es kann). Ein Maschinenfahrzeug kürzer als 12 m führt Seitenlichter und ein weißes Rundumlicht, bei 12 bis 50 m Topplicht, Seitenlichter und Hecklicht, und ab 50 m zwei Topplichter (das hintere höher).\nEin Segelfahrzeug unter Segeln führt Seitenlichter und Hecklicht, kein Topplicht. Unter 20 m darf es eine Dreifarbenlaterne (trobojna svjetiljka) im Masttopp führen. Wahlweise darf es im Masttopp ein rotes über einem grünen Rundumlicht dazusetzen, aber nicht zusammen mit der Dreifarbenlaterne.\nEin gelbes Licht über dem Hecklicht bedeutet, dass das Fahrzeug etwas schleppt.\nRundumlichter übereinander, von oben nach unten: zwei rote manövrierunfähig (nesposoban za manevar), rot-weiß-rot manövrierbehindert (ograničen manevriranjem), drei rote tiefgangbehindert (ograničen gazom), grün-weiß Trawler (koćar), rot-weiß fischendes Fahrzeug (ribar), weiß-rot Lotsenfahrzeug (peljarski brod). Ein Fahrzeug vor Anker hat vorn ein weißes Rundumlicht und ab 50 m achtern ein weiteres, tiefer. Ein Fahrzeug auf Grund (nasukano) führt die Ankerlichter und zwei rote Rundumlichter senkrecht übereinander.\nEin Schlepper führt zwei Topplichter senkrecht übereinander (drei, wenn der Anhang länger als 200 m ist), Seitenlichter, Hecklicht und ein gelbes Licht über dem Hecklicht.",
		ref: "Thema 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Was bedeuten Signalkörper (dnevne oznake), Bälle (kugle) und Kegel (stošci)?",
		reworded: true,
		answer:
			"Alle Signalkörper sind schwarz.\nBälle zählen die Not: ein Ball ist der Anker, zwei Bälle senkrecht übereinander bedeuten manövrierunfähig, drei Bälle auf Grund.\nBall, Rhombus (zwei Kegel Basis an Basis), Ball: manövrierbehindert. Zylinder (valjak): tiefgangbehindert.\nZwei Kegel Spitze an Spitze: Fischerei. Kegel mit Spitze nach unten: Segelfahrzeug mit laufender Maschine.\nEin Rhombus (zwei Kegel Basis an Basis) auf dem Schlepper und auf dem Anhang: Anhang länger als 200 m. Drei Bälle (an der Mastspitze und zwei seitlich): Das Schiff räumt Minen. Ein Lotsenfahrzeug (peljarski brod) zeigt tagsüber die Flagge H (zastava H, weiß-rot), nach der kroatischen Lotsenverordnung, nicht nach der KVR.",
		ref: "Thema 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Welche Schallsignale gibst du und welche gelten bei verminderter Sicht (smanjena vidljivost)?",
		reworded: true,
		answer:
			"Ein kurzer Ton (kratki signal) dauert etwa 1 s, ein langer Ton (dugi signal) 4 bis 6 s.\nWenn sich die Fahrzeuge sehen: 1 kurzer Ton bedeutet: Ich ändere meinen Kurs nach Steuerbord (udesno), 2 kurze nach Backbord (ulijevo), 3 kurze: Ich arbeite rückwärts, 5 oder mehr kurze: Ich verstehe deine Absicht nicht, Vorsicht. Ein langer Ton meldet, dass du hinter einer Krümmung oder einer Landspitze hervorkommst.\nBei verminderter Sicht wird das Signal mindestens alle 2 Minuten wiederholt: Maschinenfahrzeug in Fahrt 1 langer Ton, ein gestopptes Maschinenfahrzeug 2 lange Töne, Segelfahrzeug, fischendes Fahrzeug, Schlepper, manövrierunfähiges, manövrierbehindertes oder tiefgangbehindertes Fahrzeug: ein langer und 2 kurze Töne.\nEin Fahrzeug vor Anker läutet die Glocke etwa 5 s lang mindestens einmal pro Minute. Ein Fahrzeug auf Grund gibt 3 Glockenschläge, das Läuten und wieder 3 Schläge. Ein Fahrzeug kürzer als 12 m muss diese Signale nicht geben, muss aber ein anderes wirksames Schallsignal geben, in Abständen von höchstens 2 Minuten.\nÜberholen im engen Fahrwasser (uski kanal): 2 lange und 1 kurzer Ton bedeuten: Ich will dich an deiner Steuerbordseite überholen, 2 lange und 2 kurze an deiner Backbordseite. Die Zustimmung ist lang, kurz, lang, kurz. Ohne Zustimmung überholst du nicht.\nEin Lotsenfahrzeug darf zusätzlich zu seinem Signal 4 kurze Töne geben.",
		ref: "Thema 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Wer weicht wem aus, wenn Schiffe sich auf entgegengesetzten Kursen begegnen (susret u protukursu), kreuzen (križanje kurseva) oder überholen (pretjecanje)?",
		reworded: true,
		answer:
			"Entgegengesetzte Kurse: Beide Maschinenfahrzeuge drehen nach Steuerbord (udesno).\nKreuzende Kurse zweier Maschinenfahrzeuge: Ausweichpflichtig (plovilo koje se uklanja) ist das Fahrzeug, das das andere an seiner Steuerbordseite hat. Es dreht nach Steuerbord und passiert hinter dem Heck des anderen. Der Kurshalter (plovilo s prednošću) hält Kurs und Geschwindigkeit.\nÜberholen: Du überholst, wenn du dich mehr als 22,5° achterlicher als querab (iza poprečnice) näherst, und dann weichst immer du aus. Du darfst auf beiden Seiten vorbeifahren, aber kreuze nicht seinen Kurs vor dem Bug.\nEin Fahrzeug, das den Hafen verlässt, hat Vorrang vor einem, das einläuft. Innerhalb von 1 NM vor der Hafeneinfahrt weichen Fahrzeuge bis 20 m aber trotzdem den größeren aus.\nRangfolge: manövrierunfähig und manövrierbehindert, fischendes Fahrzeug, Segelfahrzeug unter Segeln, Maschinenfahrzeug. Ein Maschinenfahrzeug weicht allen aus, die in der Liste über ihm stehen.\nSegelfahrzeuge: Wenn sie den Wind auf verschiedenen Seiten haben, weicht das aus, bei dem der Wind von Backbord kommt. Wenn auf derselben Seite, weicht das Fahrzeug auf der Luvseite (privjetrina) aus.\nWeicht das ausweichpflichtige Fahrzeug nicht aus, gibt der Kurshalter fünf kurze Töne. Tut sich auch dann nichts, darf er selbst manövrieren, und wenn der Zusammenstoß nicht mehr allein durch das andere Fahrzeug zu vermeiden ist, muss er es. Dann ändert er den Kurs nicht nach Backbord auf ein Fahrzeug zu, das an seiner Backbordseite liegt.",
		correction:
			"Die Größe eines Fahrzeugs allein gibt keinen Vorrang: Es gilt die Rangfolge aus der Antwort, und im Fahrwasser behinderst du kein großes Schiff, das nur im Fahrwasser fahren kann.",
		ref: "Thema 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt:
			"Wie rufst du Hilfe herbei, SAR-Dienste (Suche und Rettung, traganje i spašavanje)?",
		answer:
			"Optisch: rote Fallschirmrakete oder Handfackel, orangefarbener Rauch, ein Feuer auf dem Boot mit dichtem Rauch, langsames Heben und Senken der ausgestreckten Arme, SOS mit Licht oder Ton, anhaltendes Ertönen des Nebelsignalgeräts, Knallsignale jede Minute.\nFunk: dreimal MAYDAY auf Kanal 16, und mit einem DSC-Gerät drückst du zuerst DISTRESS.\nTelefon: MRCC Rijeka 195, außerdem 112 und UKW-Kanal 16.\nMRCC Rijeka leitet Suche und Rettung auf See. Die Unterzentralen sind die Hafenkapitanate (lučke kapetanije) in Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče und Dubrovnik. Melde Gefahr und Verschmutzung mit der genauen Position und warte auf Anweisungen.",
		ref: "Thema 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Rettungsausrüstung hast du auf dem Boot (brodica)?",
		reworded: true,
		answer:
			"Persönliche Ausrüstung: Rettungsweste, Rettungsring, Überlebensanzug, Wärmeschutz. Gemeinsame: Rettungsboot und Rettungsinsel.\nDie Rettungsweste muss von zugelassener Bauart und passender Größe sein, eine für jede Person an Bord. In den Fahrtgebieten (područja) II und I gehören auch eine Trillerpfeife und ein Licht dazu, und dasselbe gilt für ein Boot, das schneller als 20 kn ist und nachts fährt.\nEinen Rettungsring brauchst du ab Fahrtgebiet III.",
		ref: "Thema 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Was tust du bei Brand (požar), Wassereinbruch (prodor vode), Grundberührung (nasukavanje) und Person über Bord (čovjek u moru, MOB)?",
		reworded: true,
		answer:
			"Brand: Lösche sofort mit einem tragbaren Feuerlöscher, stell den Motor ab und schließe Kraftstoff und Gas, dreh das Boot so, dass der Wind Flammen und Rauch von den Menschen wegträgt, richte den Strahl auf den Fuß der Flammen. Lösche brennenden Kraftstoff und elektrische Anlagen nie mit Wasser. Wenn du es nicht schaffst: Rettungswesten, Notzeichen (signal pogibelji), Verlassen des Bootes auf Anweisung des Skippers (voditelj).\nWassereinbruch: Schöpfe das Wasser mit einer Pumpe oder einem Eimer aus und dichte das Loch ab (Pfropfen, Lappen, Kissen). Wenn du das Boot nicht retten kannst, bring es aus dem Fahrwasser und setz es auf geeigneten Grund auf, und achte zuerst auf die Menschen.\nGrundberührung: Fahr nicht sofort mit Vollgas rückwärts. Prüfe zuerst den Grund, den Schaden und ob Wasser eindringt.\nPerson über Bord (MOB): Leg das Ruder sofort auf die Seite, auf der die Person gefallen ist, und ruf die anderen herbei, wirf einen Rettungsring, eine Person zeigt ständig dorthin, wo die Person im Wasser ist, markiere die Position, verringere die Geschwindigkeit und kehre im Kreis zurück. Nähere dich langsam mit dem Bug in Wind und Welle, und schalte vor dem Herausziehen den Motor in die Neutralstellung (ler) oder stell ihn ab. Wenn du die Person aus den Augen verlierst, MAYDAY auf Kanal 16 oder 195.",
		correction:
			"Person über Bord: Wenn du sie aus den Augen verlierst oder nicht herausziehen kannst, sende sofort MAYDAY auf Kanal 16 oder ruf 195 an (MRCC Rijeka).",
		ref: "Thema 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Was musst du über Winde und Wettererscheinungen wissen: Zyklone, Antizyklone, Kumulonimbus, Bura (Bora), Jugo (Scirocco), Tramontana (Nordwind)?",
		reworded: true,
		answer:
			"N Tramontana, NE Bura, E Levanat, SE Jugo, S Oštro, SW Lebić, W Ponente, NW Maestral.\nEin Wind wird nach der Richtung benannt, aus der er weht.\nBura (NE): kalt und trocken, weht vom Land plötzlich und in Böen (refule), kann Orkanstärke erreichen und ist der gefährlichste Wind der Adria. Angekündigt wird sie durch eine weiße Wolkenkappe über dem Küstengebirge, trockene, klare Luft und steigenden Luftdruck. Bei Bura liegt der Meeresspiegel niedriger (Ebbe). Sobald du die Zeichen siehst, fahr sofort in den nächsten Schutz.\nJugo (SE): warm und feucht, weht gleichmäßig vom Meer, wird allmählich stärker und baut große, lange Wellen auf, dazu Wolken und Regen. Angekündigt wird er durch fallenden Luftdruck, Dunst im Südosten und immer mehr Wolken. Bei Jugo liegt der Meeresspiegel höher (Flut).\nMaestral (NW, sommerliche Seebrise): ein angenehmer Sommerwind, setzt vormittags ein, ist am frühen Nachmittag am stärksten und lässt zum Sonnenuntergang nach. Ein regelmäßig wehender Maestral bedeutet beständiges schönes Wetter. Nachts wird er von einem schwachen Burin (Nachtwind vom Land) abgelöst.\nDie Nevera ist ein kurzer, starker Sommersturm aus dem Westen mit Gewitter. Sie wird von einem Kumulonimbus gebracht. Sobald du hohe dunkle Wolken im Westen siehst, fahr in den nächsten Hafen oder in die nächste Bucht. Lebić (SW) macht Häfen unruhig, die sich nach Südwesten öffnen.\nEine Antizyklone ist ein Hochdruckgebiet und bedeutet schönes Wetter. Eine Zyklone ist ein Tiefdruckgebiet und bedeutet schlechtes Wetter, und der Wind kreist gegen den Uhrzeigersinn. Ein plötzlicher Druckabfall bedeutet Unwetter.\nNebel liegt vor, wenn die Sicht unter 1 km beträgt, Dunst bei 1 bis 10 km.\nFlut und Ebbe entstehen durch die Anziehung von Mond und Sonne, und in der Adria beträgt der Unterschied bis zu etwa 1 m.\nVorhersage: DHMZ (Kroatischer Meteorologischer und Hydrologischer Dienst) und PMC Split (Seewetterzentrum). Frag vor dem Auslaufen das Hafenkapitanat (lučka kapetanija) oder meteo.hr, und höre auf See Rijeka Radio, Split Radio und Dubrovnik Radio auf UKW ab. Für die mittlere Adria läuft außerdem eine Bandansage, die auf Kanal 67 laufend wiederholt wird (ältere Lehrbücher nennen etwa alle zehn Minuten).",
		ref: "Thema 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt:
			"Was schreiben die Bestimmungen in den Häfen vor und was ist das Rechtsregime (pravni režim)?",
		reworded: true,
		answer:
			"Die Ordnung im Hafen setzt die Stelle durch, die den Hafen verwaltet (Hafenbehörde, Betreiber mit Konzession), und die Aufsicht hat das Hafenkapitanat (lučka kapetanija).\nIm Hafen ist verboten: baden, schwimmen und tauchen (ohne Ausnahme, ebenso an den Hafenzufahrten und in befahrenen Kanälen), schweißen und Feuer machen, an Anlagen für die Sicherheit der Schifffahrt und an Vorrichtungen festmachen, die nicht zum Festmachen bestimmt sind, sowie den Propeller laufen lassen, außer für ein nötiges Manöver (NN 72/21, Art. 45 und 49).\nGleitfahrt ist nur weiter als 300 m von der Küste erlaubt (NN 52/25, Art. 50).\nGute Praxis: Tanke erst, wenn die Fahrgäste von Bord gegangen sind, und nimm sie erst wieder an Bord, wenn der Kraftstoff getankt ist.\nFahrzeuge bis 20 m weichen im Hafen und innerhalb von 1 NM vor der Hafeneinfahrt den größeren aus.\nBis 300 m von der Küste und in engen Kanälen höchstens 8 kn (NN 52/25).\nDas Rechtsregime (Bild) betrifft höchstwahrscheinlich die Meeresgebiete aus dem Seegesetzbuch (Pomorski zakonik). Sie sind nicht im offiziellen Prüfungsprogramm für B enthalten, aber es ist gut, sie zu kennen:\nBinnengewässer sind Häfen, Buchten und das Meer zwischen der Niedrigwasserlinie und der geraden Basislinie. Das Küstenmeer ist ein 12 NM breiter Gürtel ab der Basislinie. In beiden hat Kroatien die Souveränität.\nEin fremdes Fahrzeug darf das Küstenmeer auf dem kürzesten üblichen Weg, ohne Unterbrechung und Verzögerung friedlich durchfahren. Es darf nur wegen der gewöhnlichen Schifffahrt, höherer Gewalt, Seenot oder um anderen zu helfen anhalten und ankern.\nDie Wirtschaftszone ist das Meer von der Außengrenze des Küstenmeers zur offenen See hin, und der Festlandsockel ist der Meeresboden und der Untergrund jenseits des Küstenmeers. In ihnen hat Kroatien souveräne Rechte und Hoheitsbefugnisse.",
		ref: "Thema 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Welche Regeln gelten für die Fahrt nahe der Küste, bei Schwimmenden, Tauchenden und Wassermotorrädern (skuter)?",
		reworded: true,
		answer:
			"Mindestabstand von der Küste: ein Fahrzeug kürzer als 15 m 50 m, von 15 bis 30 m 150 m, 30 m und länger 300 m. Näher darfst du nur beim Einlaufen in einen Hafen, beim Einfahren in einen Ankerplatz oder beim Anlegen heran, und dann musst du so weit verlangsamen, dass du schnell abdrehen oder anhalten kannst.\nGleitfahrt nur weiter als 300 m von der Küste. Bis 300 m von der Küste höchstens 8 kn.\nSchwimmende und Badebereich: Schwimmende bleiben innerhalb der Absperrung des Badebereichs, und an einem natürlichen Badestrand höchstens 100 m von der Küste. Ankere nicht näher als 150 m an der Küste eines natürlichen Badestrands, und halte mit einem Fahrzeug kürzer als 15 m 50 m Abstand zur Absperrung eines angelegten Badebereichs. In Häfen, an Hafenzufahrten und in befahrenen Kanälen sind Baden, Schwimmen und Tauchen verboten (NN 72/21, Art. 49).\nEine tauchende Person an der Oberfläche zieht eine gelbe oder orangefarbene Tauchboje von mindestens 30 cm hinter sich her (NN 72/21, Art. 51). Die Tauchstelle wird mit einer Boje in Orange oder Rot, mindestens 30 cm, oder mit einer Taucherflagge (orange mit weißer Diagonale oder Flagge A; NN 47/99, Art. 4) gekennzeichnet. Fahr langsam und halte mindestens 50 m Abstand zur Markierung, denn irgendwo darunter ist eine tauchende Person.\nEin Wassermotorrad ist nur im Fahrtgebiet IIIc erlaubt, und alle darauf tragen eine Rettungsweste und einen Helm, dazu ein Sicherheitsarmband.",
		correction:
			"Heute gilt NN 52/25: Der Abstand zur Küste hängt von der Länge des Fahrzeugs ab.",
		ref: "Thema 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Was musst du über die Nationalflagge, die Eintragung des Fahrzeugs (upis), die Registrierung, Prüfungen (pregledi), Kennzeichen und Namen sowie die Ausrüstung wissen?",
		reworded: true,
		answer:
			"Die Eintragung ist Pflicht für ein Boot (brodica) länger als 2,5 m oder mit einem Motor über 5 kW. Das Hafenkapitanat (kapetanija) stellt die Eintragungsbescheinigung (upisni list) aus, und sie und der Befähigungsnachweis (uvjerenje) des Skippers (voditelj) müssen immer an Bord sein.\nKennzeichen: ST 123456 für ein Boot für den persönlichen Gebrauch, 123456 ST für ein gewerbliches, RH 123456 ST für ein öffentliches. Ein Motor über 15 kW braucht eine Police der Pflichtversicherung.\nPrüfungen: die Erstprüfung vor der Eintragung, die regelmäßige Prüfung (gewerbliche und öffentliche Boote alle 2 Jahre, und an Land alle 4 Jahre; persönliche Boote länger als 7 m oder stärker als 15 kW alle 5 Jahre, wenn sie mindestens eines davon haben: eine Toilette, eine geschlossene Küche mit eingebautem Gasgerät, eine Bauart für mehrtägigen Aufenthalt auf See, einen unter Deck eingebauten Motor oder einen eingebauten Benzintank), die außerordentliche Prüfung nach einem Unfall, einer größeren Reparatur oder einem Umbau, beim Wechsel von privater zu gewerblicher Nutzung, bei einer Änderung des Fahrtgebiets, bei begründetem Zweifel an der Seetüchtigkeit und bei verschobener regulärer Prüfung. Boote älter als 20 Jahre kommen zur regelmäßigen Prüfung an Land.\nDie Ausrüstung hängt vom Verwendungszweck und vom Fahrtgebiet ab: ein Anker mit Tau oder Kette, 3 Festmacheleinen in der Länge des Bootes und nicht kürzer als 5 m, eine Schleppleine in der vierfachen Länge des Bootes, eine wasserdichte Taschenlampe, eine Rettungsweste für jede Person.\nFlagge: Ein kroatisches Boot führt die Flagge der Republik Kroatien am Flaggenstock am Heck (ein Segelboot an der Gaffel oder in Höhe der Gaffelspitze). Du musst sie tagsüber führen, von Sonnenaufgang bis Sonnenuntergang: im Hafen und vor Anker, in den Binnengewässern und im Küstenmeer und wenn du Kontakt mit anderen Fahrzeugen aufnimmst. Wer sie nicht führt, wird nach dem Seegesetzbuch (Pomorski zakonik) bestraft.\nEin ausländisches Boot in unseren Gewässern führt die Flagge seines Staates und die kroatische, außer bei friedlicher Durchfahrt. Üblich ist: die eigene am Heck, die kroatische vorn an einer erhöhten Stelle.\nSignalflaggen: eine starre Flagge A (mindestens 1 m) auf einem Fahrzeug bei Taucherarbeiten, H auf einem Lotsenfahrzeug. Mit den Flaggen des Signalbuchs wird ein Boot zu festlichen Anlässen geschmückt.",
		correction:
			"Heute gilt: Die Erstprüfung findet nur vor der Eintragung in das Register statt, und der Wechsel von privater zu gewerblicher Nutzung oder eine Änderung des Fahrtgebiets ist ein Grund für eine außerordentliche Prüfung (NN 13/20, Anhang 12, Punkte 4.1 und 4.3).",
		ref: "Thema 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Was musst du über Bootstypen (brodica), Stabilität, Tiefgang (gaz), Manövrieren und Ankern (sidrenje) wissen?",
		reworded: true,
		answer:
			"Typen: Die Pasara hat einen Spiegel am Heck, die Gajeta ist breit mit spitzem Bug und Heck, der Guc ist eine schmalere Gajeta, der Leut hat einen vorspringenden Schnabel am Bug, die Batana hat einen flachen Boden und ein flaches Heck.\nDie Maße sind Länge, Breite, Höhe und Tiefgang. Stabil ist ein Boot, das sich von selbst wieder aufrichtet. Halte die Ladung tief, gleichmäßig verteilt und gesichert.\nManövrieren: Ein rechtsdrehender Propeller versetzt das Heck bei Rückwärtsfahrt nach Backbord (ulijevo), deshalb legst du leichter mit der Backbordseite (lijevi bok) an. Bei Rückwärtsfahrt wirkt das Ruder kaum. Fahr langsam heran, mit dem Bug in den Wind oder gegen die Strömung, und benutze für das Festmachen längsseits (vez bokom) die Vorleine, die Achterleine und die Spring (špring).\nAnkern: Kette oder Tau das 3- bis 4-Fache der Wassertiefe bei schönem Wetter, mehr, wenn es weht oder du über Nacht bleibst. Der beste Grund ist Schlick und Sand.\nAnkergewicht nach der Verordnung (Pravilnik), Hauptanker und Hilfsanker: 5 m 7 und 4 kg, 6 m 8 und 4 kg, 7 m 9 und 4 kg, 8 m 10 und 5 kg, 10 m 13 und 6 kg. Ein Stockanker muss 25 % schwerer sein.\nUnwetter: Rettungswesten für alle, Ladung sichern, Öffnungen schließen, Geschwindigkeit verringern. Nimm die Wellen schräg auf den Bug, nie rechtwinklig, und vermeide Wellen von der Seite. Bei Anzeichen der Bura (Bora) fahr sofort in den Schutz.",
		correction:
			"Das Ankergewicht folgt nicht der Regel 1 kg pro Meter Bootslänge: Nach der Tabelle in der Verordnung (NN 13/20) braucht ein Boot von 7 m einen Hauptanker von 9 kg.",
		ref: "Thema 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Was musst du über Motorkunde, die Bordinstallation und Batterien (akumulatori) wissen?",
		reworded: true,
		answer:
			"Motoren: Innenbord- oder Außenbordmotor, Benzinmotor (Otto) oder Dieselmotor, Zweitakt- oder Viertaktmotor.\nDie Batterie liefert Gleichstrom. Eine Zelle hat 2 V, sechs Zellen ergeben 12 V. Eine Reihenschaltung addiert die Spannung, eine Parallelschaltung die Kapazität. Der Elektrolyt steht etwa 1 cm über den Platten, und du füllst destilliertes Wasser nach. Beim Laden entsteht explosives Gas, also lüfte und halte Funken fern. Neben Bleibatterien gibt es Stahlakkumulatoren sowie trockene, verschlossene und Gelbatterien.\nBordinstallationen sind alle Rohr- und Stromleitungen: Elektroleitungen, Kraftstoffzufuhr, Ölleitungen, Kühlwasser des Motors, Trink- und Sanitärwasser sowie die Leitungen der Abwassertanks und der Bilge. Der Boden im Motorraum sollte aus rutschfestem Blech sein, und du wischst jeden Öl- oder Kraftstofffleck sofort ab.\nSchutz des Meeres: Öl, Kraftstoff und Müll gehören nicht ins Meer (MARPOL). Ein Behälter für Altöl ist Pflicht, und Abwasser kommt in einen Tank und wird im Hafen entleert.",
		correction:
			"Für Boote (brodice) gilt: Die Verordnung (Pravilnik, NN 13/20) verbietet das Einleiten von Öl, sanitärem Abwasser und Müll in jeder Entfernung. MARPOL erlaubt nur zerkleinerte Speiseabfälle ab 12 NM Entfernung.",
		ref: "Thema 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Wie arbeitest du mit dem UKW-Funkgerät und DSC: Identifikation, Sendeleistung, Kanäle 16 und 70?",
		reworded: true,
		answer:
			"Eine Funkstelle hat einen Sendeempfänger, eine Sprechgarnitur, eine Antenne und eine Stromversorgung (Gleichstrom). Die Leistung beträgt höchstens 25 W, und das Gerät muss auf 1 W umschalten können. Handgeräte haben 1 bis 5 W.\nDer Frequenzbereich ist 156 bis 174 MHz, Kanäle 1 bis 28 und 60 bis 88. Kanal 16 ist für Seenot, Sicherheit und Anruf, und Kanal 70 ist nur für DSC und nicht für Sprache. Kroatien ist GMDSS-Seegebiet A1 (područje A1): die Reichweite einer UKW-Küstenfunkstelle (obalna postaja), mit der ständige DSC-Alarmierung möglich ist. Ein DSC-Ruf trägt eine MMSI mit neun Ziffern, die ersten drei sind das Land (238 für Kroatien). Das Rufzeichen (pozivni znak) eines Bootes besteht aus 9A und vier Ziffern, zum Beispiel 9A2817.\nEin Anruf auf 16 dauert höchstens eine Minute, dann wechselst du auf einen Arbeitskanal. Hör das Hafenkapitanat auf 10 ab, Marinas auf 17, Hafenbehörden auf 09 und den Lotsendienst auf 12.\nSimplex: Senden und Empfangen auf derselben Frequenz, erst spricht die eine Seite, dann die andere, und du gibst das Wort mit OVER (prijem) weiter. Schiff zu Schiff ist immer Simplex. Duplex: zwei Frequenzen, du sprichst wie am Telefon, für die Verbindung mit einer Küstenfunkstelle (zum Beispiel Kanal 23 Split Radio).\nWelcher Ruf: MAYDAY, wenn Menschen oder das Fahrzeug in unmittelbarer Lebensgefahr sind. PAN PAN, wenn das Problem ernst ist, aber keine unmittelbare Lebensgefahr besteht (Motorausfall, Verletzung). SECURITE, wenn du vor einer Gefahr für die Schifffahrt warnst. MAYDAY RELAY, wenn du die Seenot eines anderen meldest und das Fahrzeug in Not sich selbst nicht melden kann. Ein Routineruf für alles andere.\nBuchstabiere die Buchstaben nach der internationalen Buchstabiertafel (međunarodna tablica sricanja): Alfa, Bravo, Charlie...",
		ref: "Thema 21",
		source: "qa-doc-question",
	},
];

export default studyCards;
