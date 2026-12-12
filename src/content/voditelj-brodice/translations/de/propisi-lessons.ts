import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Welche Vorschriften gelten und wer sie durchsetzt",
		summary:
			"Welche Verordnungen Boote und Skipper regeln und wer auf See darauf achtet, dass sie eingehalten werden.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die Regeln für die Schifffahrt kommen aus dem **Seegesetzbuch (Pomorski zakonik)** und den Verordnungen, die es ausführen.\n\nFür Boote sind heute zwei Verordnungen wichtig:\n\n- **Pravilnik o brodicama, čamcima i jahtama** (Verordnung über Boote, kleine Fahrzeuge und Yachten; NN 13/20, geändert durch NN 52/20): gilt seit 1. Februar 2020 für die technischen Regeln, die Fahrtgebiete (područja plovidbe), die Eintragung, die technischen Prüfungen (pregledi) und die Ausrüstung.\n- **Der alte Pravilnik o brodicama i jahtama** (Verordnung über Boote und Yachten; NN 27/05 und Änderungen): der Teil über die Besatzung gilt weiter, also die Kategorien A, B und C sowie die Bedingungen und Programme der Prüfungen. Dieser Teil gilt, bis eine neue Vorschrift über die Befähigungen erlassen wird.\n\nIn dieser Verordnung ist ein **čamac** (Kleinfahrzeug) ein eingetragenes Fahrzeug für Binnengewässer, zum Beispiel Flüsse und Seen (Art. 4), und auf See gelten Boot (brodica) und Yacht (jahta). Im Alltag und in den Lichterregeln heißt auch ein Ruderboot oder ein Beiboot čamac.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Wer setzt die Regeln durch?**\n\n- Das **Ministerium für Meer, Verkehr und Infrastruktur (Ministarstvo mora, prometa i infrastrukture)** erlässt die Vorschriften und organisiert die Prüfungen.\n- Die **Hafenkapitanate (lučke kapetanije)** (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče und Dubrovnik) und ihre **Außenstellen (ispostave)** tragen Boote ein, prüfen sie, üben die Aufsicht aus und nehmen Meldungen über Unfälle entgegen.\n- Die **Inspektion für Schifffahrtssicherheit** des Hafenkapitanats übt die Aufsicht auf See aus (siehe die Lektion Unfälle, Meldung und Aufsicht).\n- Das **Kroatische Schiffsregister (Hrvatski registar brodova, HRB)** in Split prüft Yachten.\n\nJedes Hafenkapitanat ist für seinen Küstenabschnitt zuständig.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Technische Regeln für Boote: Verordnung über Boote, kleine Fahrzeuge und Yachten (NN 13/20).",
					"Die Kategorien A, B und C stehen weiterhin in der alten Verordnung über Boote und Yachten.",
					"Boote beaufsichtigt das Hafenkapitanat oder seine Außenstelle, Yachten prüft das HRB.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Meeresgebiete (Seegesetzbuch)",
				columns: ["Gebiet", "Was es ist", "Rechte Kroatiens"],
				rows: [
					[
						"Binnengewässer",
						"Häfen, Buchten und das Meer zwischen der Niedrigwasserlinie und der geraden Basislinie (Art. 7)",
						"Souveränität",
					],
					[
						"Küstenmeer",
						"ein 12 NM breiter Streifen ab der Basislinie, eingezeichnet in der HHI-Seekarte Jadransko more (Adriatisches Meer) (Art. 18 und 19)",
						"Souveränität",
					],
					[
						"Ausschließliche Wirtschaftszone",
						"das Meer von der äußeren Grenze des Küstenmeers in Richtung hohe See (Art. 32)",
						"souveräne Rechte und Hoheitsbefugnisse (Art. 6)",
					],
					[
						"Festlandsockel",
						"der Meeresboden und der Untergrund jenseits des Küstenmeers (Art. 42)",
						"souveräne Rechte und Hoheitsbefugnisse (Art. 6)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Friedliche Durchfahrt:** Ein fremdes Fahrzeug darf unser Küstenmeer auf dem kürzesten üblichen Weg durchfahren, ohne Unterbrechung und Verzögerung. Anhalten und ankern darf es nur wegen der gewöhnlichen Schifffahrt, höherer Gewalt, Seenot oder um anderen zu helfen (Art. 20 und 21).\n\nDie Fahrtgebiete von Booten (I bis IV) sind etwas anderes: Sie messen den Abstand von der Küste, siehe die Lektion zu den Fahrtgebieten.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Das offizielle Prüfungsprogramm für Kategorie B (Punkt 3.1) fragt nur nach Dokumenten, Eintragung, Befähigung der Besatzung und Zuständigkeit der Hafenkapitanate; die Meeresgebiete stehen im Programm für die Yachtführung (zapovjednik jahte). Der heutige Name ist Ausschließliche Wirtschaftszone (ZERP, die ökologische und Fischereischutzzone, ist der alte Name).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Die angekündigte Prüfungsreform (ein Computerteil der Prüfung und verpflichtender praktischer Unterricht für B) ist noch nicht beschlossen und gilt nicht: Bis die Verordnung erlassen ist, gilt die jetzige Form der Prüfung (HRT, 22. Juni 2026: Die öffentliche Konsultation steht noch aus). Mehr in der Lektion So kommst du zum Befähigungsnachweis.",
			},
			{ type: "check", level: "B", questionId: "propisi-031" },
		],
		cheatSheet: [
			"Technische Regeln: Verordnung über Boote, kleine Fahrzeuge und Yachten (NN 13/20).",
			"Besatzung und Prüfungen: Teil der alten Verordnung über Boote und Yachten.",
			"Aufsicht: Hafenkapitanate und Außenstellen; Yachten prüft das HRB.",
			"Die Prüfungsreform ist angekündigt, gilt aber noch nicht.",
			"Binnengewässer und Küstenmeer (12 NM): Souveränität Kroatiens; Wirtschaftszone und Festlandsockel: souveräne Rechte.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Schiff, Yacht, Boot",
		summary:
			"Wodurch sich Schiff, Yacht und Boot unterscheiden und was die Vorschrift sonst noch mit einem eigenen Namen belegt.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Welche Regeln für dich gelten, hängt davon ab, womit du fährst. Darum musst du zuerst die Begriffe kennen.\n\nEin **Boot (brodica)** ist ein Fahrzeug für die See, das höchstens 12 Fahrgäste befördern darf und dessen Rumpf länger als 2,5 m und höchstens 15 m lang ist. Auch ein kleineres Fahrzeug ist ein Boot, wenn seine Motoren zusammen mehr als 5 kW haben.",
			},
			{
				type: "table",
				level: "B",
				caption: "Drei Grundbegriffe",
				columns: ["Begriff", "Länge", "Fahrgäste", "Zweck"],
				rows: [
					[
						"Boot",
						"mehr als 2,5 m, höchstens 15 m (oder mehr als 5 kW)",
						"höchstens 12",
						"persönlicher, gewerblicher oder öffentlicher Zweck",
					],
					[
						"Yacht (jahta)",
						"mehr als 15 m",
						"höchstens 12 außer der Besatzung",
						"Sport und Freizeit, auch wenn sie vermietet wird",
					],
					[
						"Schiff (brod)",
						"mehr als 15 m",
						"oder für mehr als 12 zugelassen",
						"alles andere, was weder Boot noch Yacht ist",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Noch ein paar Begriffe, die die Prüfung gern abfragt:\n\n- **Gleitboot (gliser)**: ein Boot, das durch seinen Motor über die Wasseroberfläche gleitet.\n- **Wassermotorrad mit Wasserstrahlantrieb** (skuter, Jet-Ski): ein Boot kürzer als 4 m mit Strahlpumpe, auf dem man sitzt, steht oder kniet.\n- **Fahrgast**: jede Person an Bord, außer Kindern unter einem Jahr und Personen, die an Bord arbeiten.\n- **Bruttoraumzahl (BRZ; im Kroatischen BT)**: der Rauminhalt des Fahrzeugs, durch Vermessung bestimmt. Sie hat keine Maßeinheit.\n\nAls Boote gelten **nicht**: Kanus, Kajaks, Gondeln, Tretboote, Windsurfbretter und Surfbretter, Fahrzeuge nur für Wettkämpfe und Beiboote eines anderen Schiffes.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Nach dem Zweck kann ein Boot sein:\n\n- **für den persönlichen Gebrauch (za osobne potrebe)**: Sport und Freizeit, ohne Verdienst;\n- **für gewerbliche Zwecke (za gospodarske namjene)**: Beförderung von Fahrgästen oder Fracht, Fischerei-, Arbeits- und Mietboote;\n- **öffentlich**: vom Staat genutzt, z. B. von der Polizei oder vom Hafenkapitanat.",
			},
			{
				type: "example",
				level: "B",
				title: "Ist das ein Boot?",
				markdown:
					"Ein kleines Schlauchboot, 2 m lang, hat einen Außenbordmotor mit 3 kW. Es ist kürzer als 2,5 m und der Motor hat nicht mehr als 5 kW, also ist es nach der Vorschrift **kein Boot**.\n\nMit einem Fahrzeug bis 2,5 m Länge dürfen gleichzeitig höchstens **zwei Personen** fahren.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Boot: mehr als 2,5 m und höchstens 15 m, oder mehr als 5 kW; höchstens 12 Fahrgäste.",
					"Yacht: mehr als 15 m, für Sport und Freizeit, höchstens 12 Fahrgäste außer der Besatzung.",
					"Schiff: mehr als 15 m oder für mehr als 12 Fahrgäste zugelassen.",
					"Ein Wassermotorrad ist ein Boot kürzer als 4 m mit Strahlantrieb.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-001" },
			{ type: "check", level: "B", questionId: "propisi-005" },
		],
		cheatSheet: [
			"Boot: 2,5 bis 15 m (oder mehr als 5 kW), höchstens 12 Fahrgäste.",
			"Yacht: mehr als 15 m, Sport und Freizeit, höchstens 12 Fahrgäste.",
			"Schiff: mehr als 15 m oder mehr als 12 Fahrgäste.",
			"Fahrzeug bis 2,5 m: höchstens zwei Personen.",
			"Ein Kind unter einem Jahr zählt nicht als Fahrgast.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Fahrtgebiete und Befugnisse für A, B und C",
		summary:
			"Wie weit du dich von der Küste entfernen darfst und was dir die jeweilige Skipper-Kategorie erlaubt.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Das Meer ist in **Fahrtgebiete (područja plovidbe)** eingeteilt, je nachdem, wie weit du von der **nächsten Küste des Festlands oder einer Insel** entfernt bist. Der Abstand wird in Seemeilen gemessen (NM, 1 NM = 1852 m).\n\nJe kleiner die Zahl, desto weiter darfst du fahren. Gebiet I ist die ganze Welt, Gebiet IV sind Häfen und Buchten.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption:
					"Zieh das Boot von der Küste weg und sieh, in welchem Gebiet du bist.",
				props: { rings: ["1", "3", "6", "12", "20"], showCertificate: true },
			},
			{
				type: "table",
				level: "common",
				caption: "Fahrtgebiete",
				columns: ["Gebiet", "Grenze"],
				rows: [
					["I", "alle Meere"],
					["II", "bis 20 NM von der nächsten Küste"],
					["III", "bis 12 NM von der nächsten Küste"],
					["IIIa", "bis 6 NM von der Küste"],
					["IIIb", "bis 3 NM von der Küste"],
					["IIIc", "bis 1 NM von der Küste"],
					[
						"IV",
						"Häfen, Buchten, Flussmündungen und Flüsse, soweit sie vom Meer aus befahrbar sind",
					],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"**Kategorie A** (ab 15 Jahren) darf ein Boot **für den persönlichen Gebrauch (za osobne potrebe)** führen, das **bis 7 m** lang ist und einen Motor **bis 15 kW** hat, in den Gebieten **IIIa, IIIb, IIIc und IV**. Also höchstens 6 NM von der Küste.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kategorie B** (ab 16 Jahren) darf ein Boot für den persönlichen Gebrauch in den Gebieten **III und IV** (bis 12 NM von der Küste) führen und eine **Yacht bis 18 m** für den persönlichen Gebrauch oder ohne Besatzung vermietet befehligen. B umfasst alles, was A erlaubt.\n\nAchtung: Ein Boot mit einem Motor, der stärker ist als **15 kW**, darfst du erst führen, wenn du **18 Jahre** alt bist.\n\nEin **Wassermotorrad (skuter)** ist nur im Gebiet **IIIc** erlaubt, und zwar in den Binnengewässern und im Küstenmeer Kroatiens.\n\nDie **Konstruktionskategorie** eines Fahrzeugs (A, B, C, D) ist ein Baukennzeichen, nicht dein Bootsführerschein. Ein Boot der Konstruktionskategorie D darf nur ins Gebiet IV, Kategorie C höchstens bis III. Die Einschränkungen für dein Boot stehen in der Eintragungsbescheinigung (upisni list).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Kategorie C** verlangt 18 Jahre, ein ärztliches Attest und eine verpflichtende Ausbildung. Sie wird gebraucht für Fahrten jenseits von 12 NM (Gebiete I und II) und für einen Teil der gewerblichen Boote, z. B. die Beförderung von Fahrgästen im Gebiet III. Ein Ruderboot für den persönlichen Gebrauch darf jede Person über 12 Jahre führen.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Die Gebiete werden nach dem Abstand von der nächsten Küste eingeteilt: II bis 20 NM, III bis 12 NM (Verordnung NN 13/20, Art. 37). Bei Yachten liegt die Grenze der Kategorie B bei 18 m Länge.",
			},
			{
				type: "remember",
				level: "common",
				title: "Merke",
				items: [
					"II: 20 NM, III: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV: Häfen und Buchten.",
					"A: ab 15 Jahren, bis 7 m und 15 kW, IIIa bis IV.",
					"B: ab 16 Jahren, III und IV, Yachten bis 18 m; über 15 kW erst ab 18 Jahren.",
				],
			},
			{ type: "check", level: "common", questionId: "propisi-009" },
			{ type: "check", level: "A", questionId: "propisi-013" },
		],
		cheatSheet: [
			"II 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV Häfen und Buchten.",
			"A: 15 Jahre, Boot bis 7 m und 15 kW, Gebiete IIIa, IIIb, IIIc, IV.",
			"B: 16 Jahre, Gebiete III und IV, Yachten bis 18 m für den persönlichen Gebrauch.",
			"Motor stärker als 15 kW: B und vollendete 18 Jahre.",
			"Wassermotorrad: nur IIIc.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "Dokumente, Eintragung und Kennzeichnung eines Bootes",
		summary:
			"Was du an Bord haben musst, wann ein Boot eingetragen wird und wie du sein Kennzeichen liest.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Bei der Fahrt müssen immer an Bord sein:\n\n1. **Die Eintragungsbescheinigung des Bootes (upisni list brodice)**: der Personalausweis des Bootes. Das Hafenkapitanat (lučka kapetanija) stellt sie aus, wenn es das Boot einträgt und bei einer technischen Prüfung feststellt, dass es seetüchtig ist.\n2. **Der Befähigungsnachweis (uvjerenje o osposobljenosti)** für Skipper (dein Bootsführerschein).\n\nWenn das Boot eine UKW-Funkanlage (VHF) hat, brauchst du auch die Genehmigung für die Funkstelle (mehr in den Lektionen zu UKW).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In der Eintragungsbescheinigung steht unter anderem: Kennzeichen und Name des Bootes, Eigentümer, Zweck, Länge, Motor und Leistung, größte Personenzahl, Fahrtgebiet und das Datum, bis zu dem die technische Prüfung (pregled) gültig ist. Dort stehen auch Einschränkungen, z. B. Fahrt nur bei schönem Wetter.\n\n**Die Eintragung ist Pflicht** für ein Boot länger als 2,5 m oder mit einem Motor stärker als 5 kW, wenn der Eigentümer eine Person mit Wohnsitz oder Sitz in Kroatien ist.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Kennzeichen des Bootes (ST ist der Registerhafen, die Zahl ist die NIB)",
				columns: ["Zweck", "Beispiel für ein Kennzeichen"],
				rows: [
					["Persönlicher Gebrauch", "ST 123456"],
					["Gewerbliche Zwecke", "123456 ST"],
					["Öffentliches Boot", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die **NIB** ist die nationale Identifikationsnummer des Bootes. Bei Booten für den persönlichen Gebrauch stehen die Buchstaben des Registerhafens vor der Zahl, bei gewerblichen danach.\n\nEin Boot mit einem Motor stärker als **15 kW** muss eine gültige **Police der Pflicht-Haftpflichtversicherung** haben.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Flagge:** Ein kroatisches Boot führt die Flagge der Republik Kroatien am **Flaggenstock am Heck**. Auf einem Segelboot kommt sie an die Gaffel oder bis auf die Höhe des Segels, die der Gaffelspitze entspricht. Du musst sie **tagsüber, von Sonnenaufgang bis Sonnenuntergang** führen: im Hafen und auf dem Ankerplatz, in den Binnengewässern und im Küstenmeer und wenn du mit anderen Fahrzeugen Kontakt aufnimmst.\n\nEin **ausländisches Boot** führt im kroatischen Küstenmeer und in den Binnengewässern die Flagge seines Staates und die kroatische Flagge, außer bei friedlicher Durchfahrt (Seegesetzbuch, Pomorski zakonik, Art. 66). Üblich ist, die eigene Flagge am Heck und die kroatische vorn an einer erhöhten Stelle zu führen. Dasselbe gilt für dich: In fremden Gewässern führst du deren Flagge.\n\nMit den Flaggen des Signalbuchs wird ein Boot zu festlichen Anlässen **über die Toppen geflaggt**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Der Pravilnik o načinu vijanja zastave (Verordnung über die Art des Flaggenführens; NN 126/07, Art. 2 und 4) wurde für Schiffe und Yachten geschrieben. Für Boote gibt es keinen eigenen Artikel. Art. 1003(2) des Seegesetzbuchs bestraft den Skipper eines Bootes kroatischer Staatszugehörigkeit, der die Flagge nicht auf die vorgeschriebene Weise führt (Art. 180(2)), also gilt die Art des Flaggenführens für Yachten auch für Boote. Den Geltungsbereich von Art. 4 der Verordnung (Flagge tagsüber) nennt das Seegesetzbuch für Boote nicht.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ohne Eintragungsbescheinigung oder ohne Befähigungsnachweis zu fahren ist eine Ordnungswidrigkeit. Es folgt eine Geldbuße, und der Befähigungsnachweis kann dir auch entzogen werden.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Immer an Bord: Eintragungsbescheinigung und Befähigungsnachweis des Skippers.",
					"ST 123456 ist ein Boot für den persönlichen Gebrauch, 123456 ST ein gewerbliches.",
					"Motor stärker als 15 kW: Pflicht-Haftpflichtversicherung.",
					"Die Flagge Kroatiens am Flaggenstock am Heck, tagsüber Pflicht im Hafen und in unseren Gewässern.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-020" },
			{ type: "check", level: "B", questionId: "propisi-021" },
		],
		cheatSheet: [
			"Eintragungsbescheinigung + Befähigungsnachweis des Skippers immer an Bord.",
			"Eintragung: Boot länger als 2,5 m oder stärker als 5 kW.",
			"Persönlicher Gebrauch: ST 123456; gewerblich: 123456 ST; öffentlich: RH 123456 ST.",
			"Mehr als 15 kW: Police der Pflichtversicherung.",
			"Flagge Kroatiens am Flaggenstock am Heck, von Sonnenaufgang bis Sonnenuntergang; ein ausländisches Boot führt seine eigene und die kroatische.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "Bootsuntersuchungen",
		summary:
			"Erstprüfung, regelmäßige und außerordentliche Prüfung: wann welche fällig ist und wer sie durchführt.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Bei einer technischen Prüfung (pregled) stellt das Hafenkapitanat (lučka kapetanija) fest, ob das Boot **seetüchtig** ist. Die Prüfung führt das Hafenkapitanat oder seine Außenstelle gegen eine Gebühr durch. Yachten prüft das **Kroatische Schiffsregister (Hrvatski registar brodova, HRB)** und stellt ihnen ein Zeugnis über die Seetüchtigkeit der Yacht aus.",
			},
			{
				type: "table",
				level: "B",
				caption: "Drei Arten von Prüfungen",
				columns: ["Prüfung", "Wann"],
				rows: [
					["Erstprüfung (osnovni pregled)", "vor der Eintragung"],
					[
						"Regelmäßige Prüfung (redovni pregled)",
						"in vorgeschriebenen Abständen, je nach Zweck, Länge und Alter des Bootes",
					],
					[
						"Außerordentliche Prüfung (izvanredni pregled)",
						"nach einem Unfall, einer größeren Reparatur oder Änderung, eines Wechsels von privater zu gewerblicher Nutzung oder einer Änderung des Fahrtgebiets, wenn eine regelmäßige Prüfung verschoben wurde oder Zweifel an der Sicherheit besteht",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Regelmäßige Prüfung** für Boote bis 20 Jahre Alter:\n\n- gewerbliche und öffentliche Boote: **alle 2 Jahre**, an Land alle 4 Jahre;\n- Boote für den persönlichen Gebrauch, länger als **7 m** oder mit einem Motor stärker als **15 kW**: **alle 5 Jahre**, wenn sie mindestens eines davon haben: eine Toilette, eine geschlossene Kombüse mit fest eingebautem Gasgerät, eine Ausführung für mehrtägigen Aufenthalt auf See, einen Motor unter Deck oder einen fest eingebauten Benzintank (NN 52/20, Anhang 12, Punkt 4.2.3).\n\nBei Booten älter als 20 Jahre wird jede regelmäßige Prüfung **an Land** durchgeführt.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Die Erstprüfung ist vor der Eintragung.",
					"Gewerbliche und öffentliche Boote: regelmäßige Prüfung alle 2 Jahre.",
					"Nach einem Unfall: außerordentliche Prüfung vor der Weiterfahrt.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-026" },
		],
		cheatSheet: [
			"Erstprüfung: vor der Eintragung.",
			"Regelmäßig: gewerbliche und öffentliche Boote alle 2 Jahre, Boote für den persönlichen Gebrauch (größer als 7 m oder 15 kW, mit mindestens einem von: Toilette, geschlossene Kombüse mit Gas, Ausführung für mehrere Tage, Motor unter Deck, fest eingebauter Benzintank) alle 5.",
			"Boote älter als 20 Jahre: jede regelmäßige Prüfung an Land.",
			"Außerordentlich: nach einem Unfall, einer Änderung oder dem Wechsel zu gewerblicher Nutzung.",
			"Yachten prüft das HRB.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Unfälle, Meldung und Aufsicht",
		summary:
			"Was du dem Hafenkapitanat melden musst, in welcher Frist und was eine Inspektion auf See darf.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ein **Seeunfall oder Vorfall** ist z. B. ein Brand, eine Explosion, ein Zusammenstoß, eine Grundberührung, ein Schaden am Rumpf bei schlechtem Wetter, ein Motorschaden, wegen dem du einen Schlepper brauchst, oder eine Verschmutzung des Meeres.\n\n- Melde einen **Unfall (nesreća)**, das schwerere Ereignis, dem Hafenkapitanat (lučka kapetanija) oder seiner Außenstelle (ispostava) **sofort**, ohne Verzögerung.\n- Melde einen **Vorfall (nezgoda)** spätestens **12 Stunden** nach dem Ereignis oder nach dem Moment, in dem du davon erfährst.\n\nDie Pflicht gilt für den Skipper, aber auch für jede Person, die von dem Ereignis erfährt. Die Meldung erfolgt auf einem Formular von der Website des Ministeriums.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Nach einem Unfall muss der Eigentümer vor der Weiterfahrt eine **außerordentliche Prüfung (izvanredni pregled)** beantragen. Das Hafenkapitanat prüft dann, ob das Boot seetüchtig ist, und untersucht, ob jemand gegen die Vorschriften verstoßen hat.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Aufsicht auf See:** Eine Inspektion des Hafenkapitanats darf das Boot, die Ausrüstung, die Dokumente und die Besatzung kontrollieren. Findet sie Mängel, setzt sie dir eine Frist, sie zu beheben. Ist das Boot für Menschen oder die Umwelt gefährlich, kann sie die Weiterfahrt verbieten und die Eintragungsbescheinigung (upisni list) einziehen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Alkohol und Drogen:** Schiffsführung, Besatzung und Skipper dürfen nicht unter dem Einfluss von Alkohol oder anderen Substanzen stehen, die das Bewusstsein verändern, und im Blut **höchstens 0,5 g/kg Alkohol** haben (Seegesetzbuch, Pomorski zakonik, Art. 134). Stellt die Inspektion das fest, wird ein Besatzungsmitglied vom Dienst und der Skipper vom Führen des Bootes ausgeschlossen, für bis zu 8 Tage.",
			},
			{
				type: "example",
				level: "B",
				title: "Beispiel",
				markdown:
					"Am Abend ist dein Propeller gegen einen Felsen gestoßen und wurde beschädigt, aber das Boot hat es von allein in den Hafen geschafft. Das ist ein Vorfall: Melde ihn spätestens 12 Stunden später dem Hafenkapitanat und fahr nicht aus, bevor das Boot die außerordentliche Prüfung durchlaufen hat.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Unfall: sofort melden. Vorfall: spätestens nach 12 Stunden.",
					"Vor der Weiterfahrt: außerordentliche Prüfung.",
					"Eine Inspektion kann die Weiterfahrt verbieten und die Eintragungsbescheinigung einziehen.",
					"Alkohol im Blut: höchstens 0,5 g/kg.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-024" },
			{ type: "check", level: "B", questionId: "propisi-044" },
		],
		cheatSheet: [
			"Ein Unfall wird sofort gemeldet, ein Vorfall innerhalb von 12 Stunden.",
			"Melden muss der Skipper und jede Person, die von dem Ereignis erfährt.",
			"Nach einem Unfall ist die außerordentliche Prüfung Pflicht.",
			"Die Inspektion des Hafenkapitanats kontrolliert Boot, Ausrüstung, Dokumente und Besatzung.",
			"Alkohol im Blut von Skipper und Besatzung: höchstens 0,5 g/kg (Art. 134 des Seegesetzbuchs).",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Fahrt entlang der Küste und Badebereiche",
		summary:
			"Wie nah du ans Ufer darfst, wo du gleiten darfst und wie du dich bei Tauchenden verhältst.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Im Sommer sind viele Badende, Tauchende und kleine Fahrzeuge in Ufernähe. Darum verlangt die Vorschrift je nach Länge des Fahrzeugs einen Mindestabstand vom Ufer.",
			},
			{
				type: "table",
				level: "B",
				caption: "Mindestabstand vom Ufer",
				columns: ["Fahrzeug", "Nicht näher als"],
				rows: [
					["Fahrzeuge ab 30 m Länge, Wasserflugzeuge (vom Ufer)", "300 m"],
					["Fahrzeuge von 15 m bis 30 m (vom Ufer)", "150 m"],
					["Fahrzeuge kürzer als 15 m (vom Ufer)", "50 m"],
					["Gleitfahrt (Gleitboote, Wassermotorräder)", "nur weiter als 300 m"],
					[
						"Zaun eines ausgewiesenen Badebereichs (vom Zaun)",
						"50 m (kürzer als 15 m), 100 m (15 m bis 30 m und Wasserflugzeuge), 300 m (ab 30 m Länge)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Näher darfst du nur, wenn du in einen Hafen einläufst, auf einen Ankerplatz fährst oder anlegst, und dann musst du so weit langsamer werden, dass du schnell abdrehen oder anhalten kannst. Ruderboote, Kajaks, Kanus, Tretboote und Boards dürfen auch näher als 50 m heran.\n\n**Geschwindigkeit:** Wenn nichts anderes vorgeschrieben ist, fährst du im Streifen bis **300 m** vom Ufer, in engen Kanälen sowie auf den Zufahrten zu Häfen und Ankerplätzen höchstens **8 Knoten**, mit besonderer Aufmerksamkeit (NN 52/25, Art. 50 Abs. 1). An manchen Stellen (z. B. Pelješki kanal, Mali Ždrelac) gelten besondere Beschränkungen.\n\n**Ankern:** Ankere nicht näher als **150 m** am Ufer eines natürlichen Badebereichs und nicht näher als **50 m** am Zaun eines ausgewiesenen Badebereichs (NN 52/25, Art. 53 Abs. 9).\n\n**Festmachen am Ufer:** Kein Teil des Fahrzeugs, auch keine ausgebrachte Ankerkette und keine Leine, darf **70 m oder mehr** vom Ufer entfernt sein. Gemessen wird vom äußersten Punkt von Bug oder Heck bis zu der Stelle, an der die Kette oder die Leine ins Wasser eintaucht (Art. 53 Abs. 7; die Änderung NN 40/26 hat die Grenze von 50 m auf 70 m angehoben).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Wassermotorräder (skuteri, Jet-Skis)** sind Boote, daher gelten für sie dieselben Regeln zum Abstand vom Ufer und zur Gleitfahrt wie für andere Boote (Verordnung NN 52/25, Art. 49 und 50).\n\n**Badende** dürfen nur innerhalb eines abgesperrten ausgewiesenen Badebereichs schwimmen (Zaun aus Bojen und Leine), in einem natürlichen Badebereich höchstens 100 m vom Ufer. Ausnahme ist das Schwimmen neben dem eigenen sicher geankerten Fahrzeug, dessen Propeller gestoppt ist (Verordnung NN 72/21, Art. 53). Im Bereich eines ausgewiesenen Badebereichs ist die Fahrt von Fahrzeugen verboten, erlaubt sind nur ein Tretboot und ein Paddleboard (Verordnung NN 72/21, Art. 50 Abs. 2; NN 52/25, Art. 49 Abs. 5). Für Fahrzeuge gilt auch die allgemeine Pflicht: Du darfst niemanden gefährden (Art. 49 Abs. 8 der Verordnung NN 52/25), also fahr bei Badenden langsam und halte Abstand.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Vorsicht bei alten Lernunterlagen.** Ältere Unterlagen (zum Beispiel von 2013) lehren andere Regeln: Yachten 150 m, andere Boote 50 m vom Ufer. Heute zählt die Länge des Fahrzeugs (kürzer als 15 m: 50 m, 15 bis 30 m: 150 m, ab 30 m: 300 m) und höchstens 8 Knoten bis 300 m vom Ufer (Verordnung NN 52/25, Art. 49 und 50). Nennt dir eine Prüfperson die alte Zahl, antworte nach der geltenden Vorschrift und sag, dass sie sich geändert hat.",
			},
			{
				type: "visual",
				level: "B",
				visual: "coast-distance",
				caption: "Zieh den Regler und sieh, wie nah du ans Ufer darfst.",
				props: { length: 12 },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Eine **tauchende Person** schleppt an der Oberfläche eine **gelbe oder orangefarbene Tauchboje (balon)** mit mindestens 30 cm Durchmesser (NN 72/21, Art. 51). Wenn du sie siehst, werde langsamer und umfahre sie in einem weiten Bogen: Die tauchende Person ist irgendwo darunter, nicht unbedingt genau unter der Boje.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Tauchende und Flaggen:** Freizeittauchende markieren die Tauchstelle mit einer Boje in **Orange oder Rot** mit mindestens 30 cm Durchmesser oder mit einer Tauchflagge (ein oranges Rechteck mit weißer Diagonale oder Flagge **A** (zastava A) des Signalbuchs; NN 47/99, Art. 4). Nachts hat die Boje ein Blitzlicht, das mindestens 300 m weit sichtbar ist.\n\nHalte von einer Tauchmarkierung mindestens **50 m** Abstand (NN 52/25, Art. 49 Abs. 12). Ein Schiff bei Taucherarbeiten zeigt eine starre Flagge **A**, mindestens 1 m hoch (Art. 30 Abs. 5).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Es gilt der Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt; NN 52/25, geändert durch NN 40/26).",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Fahrzeug kürzer als 15 m: mindestens 50 m vom Ufer.",
					"Gleitfahrt nur weiter als 300 m.",
					"Bis 300 m vom Ufer höchstens 8 Knoten.",
					"Tauchboje: gelb oder orange, mindestens 30 cm.",
					"Von einer Tauchmarkierung oder Flagge A mindestens 50 m Abstand halten.",
					"Badende: innerhalb des Zauns des Badebereichs, in einem natürlichen Badebereich bis 100 m vom Ufer.",
					"Durch einen ausgewiesenen Badebereich fährst du nicht, außer mit Tretboot und Paddleboard.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-028" },
			{ type: "check", level: "B", questionId: "propisi-030" },
			{ type: "check", level: "B", questionId: "propisi-040" },
			{ type: "check", level: "B", questionId: "propisi-042" },
			{ type: "check", level: "B", questionId: "propisi-043" },
		],
		cheatSheet: [
			"Vom Ufer: kürzer als 15 m: 50 m, 15 bis 30 m: 150 m, ab 30 m: 300 m.",
			"Zaun eines ausgewiesenen Badebereichs: mit einem Fahrzeug kürzer als 15 m nicht näher als 50 m, weder in Fahrt noch vor Anker.",
			"Badende schwimmen nur innerhalb des Zauns des Badebereichs, in einem natürlichen bis 100 m vom Ufer.",
			"Natürlicher Badebereich: nicht näher als 150 m vom Ufer ankern.",
			"Gleitfahrt nur weiter als 300 m vom Ufer.",
			"Geschwindigkeit: bis 300 m vom Ufer höchstens 8 kn.",
			"Tauchende: gelbe oder orangefarbene Boje, mindestens 30 cm.",
			"Tauchmarkierung oder Flagge A: nicht näher als 50 m.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Ordnung in Häfen und Kanälen",
		summary:
			"Was im Hafen verboten ist, wann du tankst und wer an der Hafeneinfahrt wem ausweicht.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Für die Ordnung im Hafen sorgt die **Hafenverwaltung**, also die Stelle, die den Hafen verwaltet (lučka uprava, Konzessionär). Die Aufsicht über die Ordnung auf See und in Häfen hat das **Hafenkapitanat (lučka kapetanija)**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In einem Hafen ist unter anderem **verboten** (Pravilnik o redu u lukama, Verordnung über die Ordnung in Häfen, NN 72/21, Art. 45 Abs. 1):\n\n- fremde Liegeplätze und Anker zu versetzen, zu verändern oder zu entfernen, außer um einen Schaden zu verhindern oder wegen der Ankunft und Abfahrt von Fahrzeugen;\n- sich an Einrichtungen der Schifffahrtssicherheit und an Einrichtungen, die nicht zum Festmachen dienen, festzumachen und darauf zu gehen;\n- am Ufer, auf dem Fahrzeug oder an Festmacheeinrichtungen zu schweißen und Feuer zu machen;\n- den Rumpf zu reinigen, abzukratzen und zu streichen;\n- den Propeller laufen zu lassen, außer für ein nötiges Manöver.\n\nEinige dieser Tätigkeiten (fremde Liegeplätze versetzen, Schweißen und Feuer, Abkratzen und Streichen, größere Reparaturen, Propellerbetrieb) kann die Hafenverwaltung mit Zustimmung des Hafenkapitanats erlauben (Art. 45 Abs. 3).\n\n**Baden, Schwimmen und Tauchen** sind in Häfen, auf Hafenzufahrten sowie in engen Durchfahrten und Kanälen, die befahren werden, verboten (Art. 49), und dafür gibt es keine Genehmigung.\n\n**Gleitfahrt** und Geschwindigkeit auf der Zufahrt zu einem Hafen regelt die allgemeine Vorschrift, siehe die Lektion Fahrt entlang der Küste und Badebereiche.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Tanken:** Die heute geltende Vorschrift verlangt nicht, dass Fahrgäste aussteigen, aber es ist gute Praxis: Lass die Fahrgäste vor dem Tanken von Bord gehen und nimm sie erst wieder an Bord, wenn getankt ist.\n\n**An der Hafeneinfahrt:** Wer wem den Weg freigibt, lernst du in der Lektion Enge Fahrwasser und Hafeneinfahrten. Ein Kanal oder eine Meerenge wird auf dem **kürzesten Weg** überquert, im rechten Winkel zu seiner Richtung. In der Vorschrift steht diese Regel nicht (die KVR (COLREG) verlangen sie für Verkehrstrennungsgebiete (sheme odvojene plovidbe)), also halte sie als gute Praxis ein.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Gute Praxis: erst tanken, wenn die Fahrgäste von Bord sind.",
					"Ein Fahrzeug bis 20 m weicht innerhalb von 1 NM von der Hafeneinfahrt einem größeren aus.",
					"Ein einlaufendes Fahrzeug behindert ein auslaufendes nicht.",
					"Im Hafen gibt es kein Baden und Tauchen, kein Feuer und kein Festmachen an Seezeichen.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-033" },
			{ type: "check", level: "B", questionId: "propisi-034" },
		],
		cheatSheet: [
			"Ordnung im Hafen: die Hafenverwaltung; Aufsicht: das Hafenkapitanat.",
			"Im Hafen verboten: Baden und Tauchen (ohne Ausnahme), Feuer, Festmachen an Seezeichen, Propeller laufen lassen außerhalb eines Manövers.",
			"Gleitfahrt nur weiter als 300 m; bis 300 m vom Ufer und auf der Zufahrt zu einem Hafen höchstens 8 kn.",
			"Gute Praxis: tanken ohne Fahrgäste an Bord.",
			"Bis 20 m: größeren Fahrzeugen innerhalb von 1 NM von der Hafeneinfahrt ausweichen.",
			"Einen Kanal im rechten Winkel auf dem kürzesten Weg überqueren.",
		],
		source: "original",
	},
];

export default lessons;
