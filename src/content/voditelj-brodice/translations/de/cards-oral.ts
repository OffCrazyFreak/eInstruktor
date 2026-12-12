import type { IStudyCard } from "@/content/types";

// Page 7 of the Q&A doc: oral questions that candidates reported. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Welche Lichter führt ein Schiff nachts?",
		reworded: true,
		answer:
			"Das Topplicht (jarbolno svjetlo) ist weiß und leuchtet über 225°, das Hecklicht (krmeno svjetlo) ist weiß und leuchtet über 135°, und die Seitenlichter (bočna svjetla) leuchten über je 112,5°: rechts grün, links rot.\nVon vorn siehst du Topplicht, Rot und Grün. Von Steuerbord (desni bok) siehst du Topplicht und Grün, von Backbord (lijevi bok) Topplicht und Rot, von achtern nur das Hecklicht.\nSiehst du beide Seitenlichter zusammen: Das Fahrzeug fährt direkt auf dich zu. Siehst du nur das weiße Hecklicht: Du siehst es von hinten.\nEin Motorboot (brodica) unter 7 m und nicht schneller als 7 kn darf nur ein weißes Rundumlicht (kružno svjetlo) führen (Seitenlichter, wenn möglich). Ein Maschinenfahrzeug unter 12 m führt Seitenlichter und ein weißes Rundumlicht, eines von 12 bis 50 m Topplicht, Seitenlichter und Hecklicht, und eines ab 50 m zwei Topplichter (das hintere höher).\nEin Segelfahrzeug unter Segeln führt Seitenlichter und Hecklicht, kein Topplicht. Unter 20 m darf es eine Dreifarbenlaterne (trobojna svjetiljka) im Masttopp führen.\nEin gelbes Schlepplicht (žuto svjetlo) über dem Hecklicht bedeutet, dass das Fahrzeug etwas schleppt.\nRundumlichter übereinander, von oben nach unten: zwei rote: manövrierunfähig (nesposoban za manevar); Rot-Weiß-Rot: manövrierbehindert (ograničen manevriranjem); drei rote: tiefgangbehindert (ograničen gazom); Grün-Weiß: Trawler (koćar); Rot-Weiß: fischendes Fahrzeug (ribar); Weiß-Rot: Lotsenfahrzeug (peljar). Ein Fahrzeug vor Anker (usidreno) zeigt vorn ein weißes Rundumlicht und ab 50 m achtern ein weiteres, tiefer. Ein Fahrzeug auf Grund (nasukano) führt die Ankerlichter (svjetla sidrenja) und zwei rote Rundumlichter senkrecht übereinander.\nEin Schlepper führt zwei Topplichter senkrecht übereinander (drei, wenn der Anhang länger als 200 m ist), Seitenlichter, Hecklicht und ein gelbes Licht über dem Hecklicht.",
		ref: "Mündlich 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Wie vermeidest du auf See einen Zusammenstoß, und wer hat Vorrang: ein Segelfahrzeug, ein Schiff oder ein Schlepper?",
		reworded: true,
		answer:
			"Reihenfolge des Vorrangs (prednost): manövrierunfähiges Fahrzeug (nesposoban za manevar) und manövrierbehindertes Fahrzeug (ograničen manevriranjem), fischendes Fahrzeug (ribar) beim Fischen, Segelfahrzeug unter Segeln, Maschinenfahrzeug. Ein Maschinenfahrzeug weicht allen aus, die in dieser Reihenfolge über ihm stehen.\nEin Schlepper führt zwei Topplichter senkrecht übereinander und ein gelbes Licht über dem Hecklicht. Kann er wegen des Anhangs nicht manövrieren, zeigt er Rot-Weiß-Rot (manövrierbehindert), und dann weichen ihm fischende Fahrzeuge, Segelfahrzeuge und Maschinenfahrzeuge aus.\nEin Maschinenfahrzeug weicht einem Segelfahrzeug unter Segeln aus, außer wenn das Segelfahrzeug überholt (Überholen: pretjecanje).\nEin tiefgangbehindertes Fahrzeug (ograničen gazom; drei rote Lichter oder ein Zylinder, valjak) darfst du nicht behindern.\nKreuzende Kurse (križanje kurseva) zweier Maschinenfahrzeuge: Ausweichpflichtig ist das Fahrzeug, das das andere an seiner Steuerbordseite hat. Entgegengesetzte Kurse (susret u protukursu): Beide weichen nach Steuerbord aus. Überholen: Das überholende Fahrzeug weicht aus.\nZwei Segelfahrzeuge: Haben sie den Wind auf verschiedenen Seiten, weicht das aus, das den Wind von Backbord hat. Haben sie ihn auf derselben Seite, weicht das Fahrzeug auf der Luvseite (privjetrina) aus.\nEin Fahrzeug, das aus dem Hafen ausläuft, hat Vorrang vor einem, das einläuft. Innerhalb von 1 NM vor der Hafeneinfahrt weichen Fahrzeuge bis 20 m aber trotzdem größeren aus.",
		ref: "Mündlich 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Wie nah darfst du ans Ufer heranfahren?",
		answer:
			"Es hängt von der Länge des Fahrzeugs ab: kürzer als 15 m nicht näher als 50 m, von 15 bis 30 m nicht näher als 150 m, ab 30 m nicht näher als 300 m.\nGleitfahrt nur jenseits von 300 m. Am Zaun einer eingerichteten Badezone hält ein Fahrzeug unter 15 m 50 m Abstand, und vor einem natürlichen Badestrand darfst du nicht näher als 150 m ankern.\nNäher darfst du nur beim Einlaufen in einen Hafen, bei der Einfahrt in einen Ankerplatz oder beim Anlegen, und dabei fährst du langsamer. Bis 300 m vom Ufer höchstens 8 kn.",
		correction:
			"Heute gilt NN 52/25: Der Abstand vom Ufer hängt von der Länge des Fahrzeugs ab, und bis 300 m vom Ufer sind höchstens 8 kn erlaubt.",
		ref: "Mündlich 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was bedeutet das Ankerzeichen, wenn der Anker auf dem Kopf steht?",
		answer:
			"An Land steht an jedem Ende einer Unterwasseranlage (eines Kabels oder einer Rohrleitung) eine weiße Tafel mit einem schwarzen Anker, der auf dem Kopf steht. Sie bedeutet: nicht ankern.\nAuf der Seekarte wird dasselbe durch eine wellenförmige magentafarbene Linie (Kabel) und eine gestrichelte magentafarbene Linie mit Beschriftung (Rohrleitung) gezeigt: Darüber sind Ankern und Schleppnetzfischerei verboten.\nWeitere Ankersymbole auf der Karte: Ein schwarzer aufrechter Anker ist ein Ankerplatz, ein durchgestrichener Anker ein Ankerverbot, ein Anker im gestrichelten Rahmen ein Ankerplatz für Schiffe mit gefährlicher Ladung.",
		ref: "Mündlich 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "Was zeigt eine orange oder gelbe Boje im Wasser an?",
		answer:
			"Darunter taucht eine Person und zieht an der Oberfläche eine gelbe oder orange Tauchboje (ronilačka oznaka, balon) von mindestens 30 cm hinter sich her (NN 72/21, Art. 51). Freizeittauchende kennzeichnen die Tauchstelle mit einer orangen oder roten Boje von mindestens 30 cm oder mit einer Tauchflagge (ein oranges Rechteck mit weißer Diagonale oder die Flagge A; NN 47/99, Art. 4). Nachts hat die Boje ein Blinklicht, das mindestens 300 m weit zu sehen ist.\nFahr langsamer und halte mindestens 50 m Abstand zur Markierung: Die tauchende Person ist irgendwo darunter, nicht unbedingt genau unter der Boje.",
		ref: "Mündlich 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Wie liest du die Angabe zu einem Leuchtturm: Farbe des Lichts, Tragweite und Höhe über dem Meer?",
		answer:
			"Die Reihenfolge der Angabe ist Farbe, Kennung (ritam), Wiederkehr (s), Höhe (m) und Tragweite (M). Farben, mit den Buchstaben der kroatischen Karten: B weiß, C rot, Z grün, Ž gelb.\nKennungen: F Festfeuer, Fl (Bl) Blitz, Oc (Pk) unterbrochenes Feuer, Iso (Izo) Gleichtaktfeuer (Licht und Dunkelheit gleich lang), LFl (DBl) Langblitz (langer Blitz) von mindestens 2 s, Q (K) schnelle und VQ (VK) sehr schnelle Blitze.\nBeispiel: B C Bl(4) 10s 21m 15-10M. Das Licht ist weiß und rot (in verschiedenen Sektoren), blitzt in Gruppen zu vier, die Gruppe wiederholt sich alle 10 s, das Licht liegt 21 m über dem Meer, und das weiße ist 15 Seemeilen weit zu sehen, das rote 10 Seemeilen.\nZweites Beispiel: B Izo 4s 12m 6M ist ein weißes Licht mit gleich langer Hell- und Dunkelphase, Wiederkehr 4 s, 12 m über dem Meer, Tragweite 6 Seemeilen.\nFahr im weißen Sektor. Ändert das Licht die Farbe, ändere den Kurs und fahr zurück ins Weiße. Pot ist der verdeckte Sektor (zatamnjenje), in dem das Licht nicht zu sehen ist.",
		ref: "Mündlich 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Welcher Wind weht auf der Windrose aus welcher Richtung?",
		reworded: true,
		answer:
			"N Tramontana (kalter Nordwind), NE Bora (bura), E Levante (levanat), SE Jugo (Scirocco), S Ostro (oštro), SW Lebić (Libeccio), W Ponente, NW Maestral.\nEin Wind wird nach der Richtung benannt, aus der er weht.\nDie Bora ist kalt und trocken und kommt vom Land, der Jugo ist warm und feucht und kommt vom Meer, der Maestral ist ein sommerlicher Wind vom Meer und ein Zeichen für schönes Wetter.\nDie Kompassrose auf der Seekarte dient für Kurs und Peilung (azimut): 0° ist Norden, 90° Osten, 180° Süden, 270° Westen, im Uhrzeigersinn.",
		ref: "Mündlich 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Welche Art Meeresboden eignet sich am besten zum Ankern, und welchen Anker nimmst du?",
		answer:
			"Schlick und Sand sind der beste Grund, weil sich der Anker gut eingräbt (Sand hält nur bei ruhigem Wetter gut). Kies hält schlechter, nur bei ruhigem Wetter gut. Steiniger Grund ist am schlechtesten: Der Anker hält nicht oder verklemmt sich. Die Grundart (vrsta dna) siehst du auf der Karte an den Buchstaben M, P, Š, K (Schlick, Sand, Kies, Steine).\nDer Danforth-Anker ist ein flacher Anker mit zwei breiten Flunken, gut in Sand und Schlick. Der Hall-Anker hat bewegliche Flunken und kommt auf größere Schiffe. Der Draggen (mačak) hat vier Arme und kommt auf kleine Boote.\nGib bei schönem Wetter das 3- bis 4-Fache der Wassertiefe an Kette oder Leine, bei Wind mehr.",
		ref: "Mündlich 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Wie viele Leinen musst du an Bord haben?",
		answer:
			"In allen Fahrtgebieten (područja plovidbe) mindestens 3 Festmacher (jeder so lang wie das Boot und nicht kürzer als 5 m) und eine Schleppleine von 4 Bootslängen, dazu ein Anker mit Ankerleine oder Kette.\nFür das Festmachen längsseits (vez bokom) nimmst du Vorleine (pramčani konop), Achterleine (krmeni konop) und Spring (špring).",
		correction:
			"Heute gilt: Die Leine ist so lang wie das Boot, aber nicht kürzer als 5 m.",
		ref: "Mündlich 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Was ist die vorgeschriebene Ausrüstung an Bord, und was ist zusätzlich empfehlenswert?",
		answer:
			"Pflichtausrüstung (obavezna oprema) überall: ein Anker mit Ankerleine oder Kette und eine Reserveleine oder Reservekette, ein Poller am Bug (bei mehr als 6 m auch am Heck), 3 Festmacher, so lang wie das Boot und nicht kürzer als 5 m, eine Schleppleine von 4 Bootslängen, eine wasserdichte Taschenlampe, 2 Schachteln Streichhölzer oder ein Feuerzeug, ein Eimer mit Schöpfer, ein Abfallbehälter und nachts die Navigationslichter. Mit Innenbordmotor ein Altölbehälter und ein Bindemittel, und in IV ohne Motor 2 Riemen. Eine Rettungsweste für jede Person.\nErste-Hilfe-Kasten von IIIc bis III. Radarreflektor ab IIIc, wenn das Boot schneller als 20 kn ist; ein langsameres braucht ihn in III, II und I. Ab IIIb ein Reserveanker und ein Schallsignalgerät. Ab IIIa Notsteuerung (Segelfahrzeug oder ein Innenbordmotor). Ab III Rettungsring, GNSS, beleuchteter Kompass, Fernglas, aktuelle Seekarten, Kartenbesteck, das Segelhandbuch für kleine Schiffe (Peljar za male brodove) und das Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu).\nRettungsinsel: ein Boot für den persönlichen Gebrauch (osobna brodica) in II und I, ein gewerbliches Boot (gospodarska brodica) in III, II und I.\nErst in II und I: UKW-Anlage mit DSC (ein Boot, das vor dem 1. Juli 2006 gebaut wurde, darf ein gewöhnliches UKW-Funkgerät haben, bis es eine neue Anlage einbaut), eine Rettungsweste mit Trillerpfeife und Licht, 3 Fallschirmraketen, 3 Handfackeln und ein Rauchsignal. Nur in I: EPIRB (Seenotfunkbake).\nDie Tabelle verlangt einen CO-Melder, mit Verweis auf die Punkte 4.1.23 bis 4.1.30, auch für Boote für den persönlichen Gebrauch. Diese Punkte sind für gewerbliche Boote geschrieben: ein hölzernes mit Unterkunftsraum unter Deck für Fahrgäste oder Besatzung, eines aus anderem Material mit Benzinmotor unter Deck und jedes mit einer Gaskombüse unter Deck. Der Melder kommt in Schlafkabinen, in eine Kombüse mit Spüle und in eine geschlossene Toilette. Ein Boot mit Unterkunftsraum braucht einen Feuerlöscher mit mindestens 1 kg Pulver, 3 kg CO2 oder 1,8 l Schaum, und ein offenes Boot mit einem Außenbord-Benzinmotor von mehr als 25 kW am Spiegel und einem tragbaren Tank im Freien einen Feuerlöscher mit mindestens 2 kg Pulver, 5 kg CO2 oder 1,8 l Schaum, in allen Fahrtgebieten. Wassermotorrad (skuter): Sicherheitsarmband, und alle darauf tragen Rettungsweste und Helm. Offene Boote und Schlauchboote, die schneller als 20 kn sind, brauchen ebenfalls das Armband.\nWünschenswert zusätzlich zum Vorgeschriebenen (gute Praxis, keine Vorschrift): ein Reserveanker auch in IV und IIIc, 2 Riemen oder ein Hilfsmotor, ein Bootshaken (čaklja, mezomarinero), ein Kanister mit Reservekraftstoff, genug Trinkwasser, ein Helm und eine Trillerpfeife.",
		correction:
			"Heute hängt die Ausrüstung vom Fahrtgebiet ab (NN 13/20 und NN 52/20), nicht von der Länge des Bootes.",
		ref: "Mündlich 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Welche Arbeitskanäle gibt es für den Sprechfunk?",
		answer:
			"Die Kanäle sind 1 bis 28 und 60 bis 88, und Kanal 70 ist nur für DSC.\nKanal 16 (156,8 MHz): Not-, Sicherheits- und Anrufkanal; Küstenfunkstellen (obalne postaje) hören ihn ununterbrochen ab.\nHafenkapitanat (lučka kapetanija) 10, Marinas 17 (Sendeleistung bis 1 W), Hafenbehörden 09, Lotsen 12.\nDen Arbeitskanal vereinbarst du mit einem Anruf auf 16, und ein Anruf auf 16 darf höchstens eine Minute dauern.",
		ref: "Mündlich 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie meldest du eine Gefahr per Funk richtig?",
		answer:
			"MAYDAY sendest du nur, wenn Menschen oder das Fahrzeug in unmittelbarer Lebensgefahr sind, zum Beispiel wenn eine Person ins Meer fällt und du sie nicht sofort herausziehen kannst. Kanal 16, Sendeleistung 25 W, die Entscheidung trifft der Skipper (voditelj).\nIn dieser Reihenfolge: 1. MAYDAY dreimal. 2. HIER IST (ovdje) und dreimal der Bootsname, dann das Rufzeichen (pozivni znak). 3. MAYDAY und einmal Name und Rufzeichen. 4. Position. 5. Art der Gefahr. 6. Art der Hilfe, die du brauchst. 7. Zahl der Personen und andere wichtige Angaben. 8. Empfang (OVER).\nDu kannst die Seenot auch telefonisch melden: unter 195 (MRCC Rijeka) oder 112. Hast du DSC, drücke zuerst die rote DISTRESS-Taste und sprich gleich danach MAYDAY auf Kanal 16.\nMAYDAY RELAY sendest du, wenn du die Seenot eines anderen bemerkst und das Fahrzeug in Not sich nicht selbst melden kann. Solange der Einsatz läuft, fordert die Station, die ihn leitet, mit SEELONCE MAYDAY Funkstille und hebt sie mit SEELONCE FEENEE wieder auf.\nBeispiel: MAYDAY, MAYDAY, MAYDAY. HIER IST Boot Galeb, Galeb, Galeb, Rufzeichen Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, Boot Galeb, 9A2817. Position 43 Grad 20 Minuten Nord, 016 Grad 18 Minuten Ost. Feuer im Motorraum, wir können es nicht löschen. Wir brauchen sofortige Hilfe. Vier Personen an Bord. OVER.",
		correction:
			"Person über Bord (čovjek u moru): Verlierst du sie aus den Augen oder kannst du sie nicht herausziehen, sende sofort MAYDAY auf Kanal 16 oder ruf 195 an (MRCC Rijeka).",
		ref: "Mündlich 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "Wie bestimmst du den Kurs aus der Seekarte mit den Kursdreiecken?",
		reworded: true,
		answer:
			"Der Kurs ist der Winkel zwischen Nord und dem Bug, die Peilung (azimut) ist der Winkel zwischen Nord und einem Objekt. Beide werden von 0° bis 360° im Uhrzeigersinn gezählt.\nKurs aus der Karte: Lege ein Kursdreieck an die Kurslinie vom Start- zum Zielpunkt, schiebe es mit dem zweiten, ohne es zu drehen, bis seine Kante durch den Mittelpunkt der nächsten Kompassrose geht, und lies dann am Rand der Rose den Winkel ab. Um dich nicht um 180° zu irren, stell dir den Bug im Mittelpunkt der Rose vor, in die Richtung, in die du fährst.\nDer Gegenkurs ist der Kurs plus oder minus 180° (45° ergibt 225°).",
		ref: "Mündlich 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Wie berechnest du eine Entfernung auf der Seekarte?",
		reworded: true,
		answer:
			"Setze eine Spitze des Stechzirkels auf den Startpunkt, die andere auf den Zielpunkt. Ändere den Abstand nicht und trage den Zirkel auf die Breitenskala am linken oder rechten Kartenrand, etwa auf Höhe der Route. Lies Seemeilen und Kabellängen ab.\nMiss nie auf der Längenskala, weil eine Längenminute kürzer ist als eine Seemeile.\n1 NM (nautička milja) sind 1852 m und entsprechen 1 Breitenminute, und 1 Kabellänge ist ein Zehntel einer Seemeile. Die Strecke ist Geschwindigkeit mal Zeit, und ein Knoten (čvor) ist eine Seemeile pro Stunde.",
		ref: "Mündlich 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Wirst du in der Prüfung gebeten, einen Knoten zu machen, und welchen?",
		reworded: true,
		answer:
			"Die Prüfenden können einen Knoten verlangen, du knüpfst also wahrscheinlich einen oder zwei, am häufigsten den Palstek (pašnjak). Am häufigsten sind Kreuzknoten (muški uzao), Schotstek (zastavni uzao), Webeleinstek (vrzni uzao), Palstek, Achtknoten (osmica) und Ankerstek (sidreni uzao).\nDer Palstek ist eine feste Schlaufe am Ende einer Leine, die sich nicht zuzieht, zum Festmachen an einem Poller und zum Retten einer Person.\nSo knüpfst du ihn: Mach im stehenden Ende eine kleine Schlaufe, führe das laufende Ende von unten durch die Schlaufe, führe es von hinten um das stehende Ende und dann wieder durch dieselbe Schlaufe zurück, und zieh fest. Merkhilfe: Der Hase kommt aus dem Loch, läuft um den Baum und geht zurück ins Loch.",
		ref: "Mündlich 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was ist eine Peilung (azimut)?",
		answer:
			"Die Peilung ist der Winkel zwischen der Richtung Nord und der Richtung zu einem Objekt, zum Beispiel einem Leuchtturm. Sie wird von 0° bis 360° im Uhrzeigersinn gezählt.\nDer Kurs ist der Winkel zwischen Nord und dem Bug des Bootes.",
		ref: "Mündlich 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Wie bestimmst du eine Peilung (azimut)?",
		reworded: true,
		answer:
			"Eine Peilung ist der Winkel von Nord bis zum Objekt. Auf der Karte liest du sie genauso ab wie einen Kurs: Übertrage die Linie mit den zwei Kursdreiecken zum Mittelpunkt der nächsten Kompassrose und lies den Winkel am Rand der Rose ab.\nKorrigiere eine Kompasspeilung zuerst um Deviation (devijacija) und Missweisung (varijacija) und trage sie erst dann ein, und zwar als Linie vom Objekt aus. Zwei gleichzeitige Peilungen zu zwei Objekten (Kreuzpeilung, istovremeni azimuti) ergeben die Position im Schnittpunkt der Linien, und am besten ist es, wenn sich die Linien annähernd im rechten Winkel schneiden.\nEine zweite Methode ist der Bugwinkel (pramčani kut): Du peilst das Objekt bei 45° zum Bug und noch einmal, wenn es querab liegt (90°). Die zurückgelegte Strecke zwischen den beiden Messungen entspricht dem Abstand zum Objekt, wenn es querab liegt.",
		ref: "Mündlich 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Wasser dringt ins Boot ein und draußen herrscht ein Unwetter. Was machst du?",
		answer:
			"Alle ziehen sofort Rettungswesten an. Schöpfe das Wasser mit einer Pumpe oder einem Eimer aus und dichte das Leck ab (Pfropfen, Lappen, Kissen), prüfe die offenen Ventile.\nMelde über UKW auf Kanal 16 MAYDAY mit Position, Gefahr, der Hilfe, die du brauchst, und der Zahl der Personen. Hast du DSC, drücke DISTRESS. Du kannst auch MRCC Rijeka unter 195 oder 112 anrufen.\nKannst du das Boot nicht retten, bring es aus dem Fahrwasser und lass es auf geeignetem Grund auflaufen. Das Verlassen ordnet der Skipper (voditelj) an, und du nimmst alles mit, was schwimmt.",
		ref: "Mündlich 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt:
			"Die Situation ist folgende: Der Motor geht kaputt und bleibt stehen. Was machst du?",
		answer:
			"Achte zuerst darauf, dass Wind oder Strömung dich nicht auf das Ufer oder eine Klippe treiben, und wenn es flach genug ist, wirf Anker. Suche dann in Ruhe den Fehler: Prüfe der Reihe nach Kraftstoff, Kraftstoffzufuhr, Öl, Kühlung, Batterie und ob der Propeller frei ist.\nKannst du den Motor nicht starten und besteht keine unmittelbare Gefahr für Menschen, sende PAN PAN auf Kanal 16: Position, Defekt und die gewünschte Hilfe (zum Beispiel Schlepphilfe), Zahl der Personen.\nIst es für den Anker zu tief und treiben dich die Wellen, hält ein Treibanker (zavlačno sidro) den Bug zu den Wellen und bremst das Abtreiben.",
		ref: "Mündlich 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Lies den Namen einer Insel vor, aber mit der internationalen Buchstabiertafel",
		answer:
			"Du buchstabierst mit der internationalen Tafel (međunarodna tablica sricanja): A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nDie Insel Vis: Victor, India, Sierra.\nČ, Ć, Đ, Š und Ž stehen nicht in der Tafel: Buchstabiere den Grundbuchstaben und sage bei Bedarf, dass er ein diakritisches Zeichen (kvačica) trägt.",
		ref: "Mündlich 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Was machst du mit Altöl aus dem Motor? Wo gibst du es ab?",
		answer:
			"Altöl und Filter kommen in den Altölbehälter an Bord, und du gibst sie an Land ab. Der Altölbehälter ist bei einem Innenbordmotor Pflicht.\nPumpe ölhaltiges Bilgenwasser nicht ins Meer: Binde das Öl auf und gib es im Hafen ab.\nLäuft Öl ins Meer: Stoppe die Quelle, grenze den Ölfleck ein, nimm ihn mit Bindemitteln auf und melde es sofort dem Hafenkapitanat (lučka kapetanija) oder unter 195.",
		ref: "Mündlich 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "Wie läuft das Tanken ab?",
		answer:
			"1. Lege an und mach das Boot fest. 2. Stelle den Motor und alles ab, was Funken schlagen kann. 3. Lass die Fahrgäste von Bord gehen, an Bord bleibt nur die Besatzung. 4. Verbiete Rauchen und offenes Feuer. 5. Halte den Feuerlöscher bereit. 6. Schließe die Öffnungen an Deck. 7. Leite statische Elektrizität ab. 8. Tanke, und der Skipper (voditelj) bleibt die ganze Zeit an der Tankstelle. 9. Lüfte nach dem Tanken den Motorraum und den Tankraum. 10. Erst dann starte den Motor und nimm die Fahrgäste an Bord.\nVerschütteten Kraftstoff spül nie mit Wasser weg: Wisch ihn mit einem trockenen Tuch oder einem Bindemittel auf.",
		ref: "Mündlich 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "Was befindet sich am Steuerstand eines Bootes?",
		answer:
			"Um das Steuer herum: Steuerrad, Schalthebel (vor dem Starten in Neutralstellung), Reißleine (Notstopp-Vorrichtung) am Außenbordmotor, die Motorinstrumente und die UKW-Funkanlage in Griffweite vom Steuerstand.\nInstrumente: Öldruckanzeige, Temperaturanzeige, Drehzahlmesser, Voltmeter, Amperemeter und Tankanzeige. Normal sind etwa 3 bar Öldruck und 60 bis 80 °C, je nach Motor.\nAb Fahrtgebiet (područje plovidbe) IIIa muss ein Segelfahrzeug oder ein Boot mit einem Innenbordmotor außerdem eine Notsteueranlage haben.\nDazu ein Magnetkompass mit nichtmagnetischem Kessel, kardanischer Aufhängung, Steuerstrich und Beleuchtung. Halte Mobiltelefon und Eisen vom Kompass fern.",
		ref: "Mündlich 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
