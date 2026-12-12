import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "dozvole-pozivni-znak-dnevnik",
		area: "vhf-radio",
		order: 1,
		title: "Funkzulassung, Rufzeichen und Schiffstagebuch",
		summary:
			"Wer eine UKW-Funkanlage bedienen darf, welche Papiere du brauchst und wie sich ein Boot über Funk meldet.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Wer ein UKW-Funkgerät haben muss:** Boote für gewerbliche und öffentliche Zwecke müssen eine UKW-Funkanlage zugelassenen Typs und dafür eine Ersatzbatterie haben. Ein Boot für den persönlichen Gebrauch muss keine haben, aber wenn du eine einbaust, muss sie von zugelassenem Typ sein.\n\n**Wer sie bedienen darf:** mindestens ein Skipper (voditelj brodice) der Kategorie **B** (oder C). Darum ist der Sprechfunk (radiotelefonija) ein eigenes Fach in deiner Prüfung.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die **Genehmigung der Schiffsfunkstelle (dozvola za radijsku postaju na plovilu)** stellt **HAKOM** aus, die Kroatische Regulierungsbehörde für Netzwerkindustrien. Darin stehen der Name und die Kennzeichnung des Fahrzeugs, das Rufzeichen (pozivni znak), der Eigentümer und die erlaubten Kanäle. Sie gilt unbefristet, bis das Fahrzeug oder die Funkstelle abgemeldet wird. Wer das Fahrzeug neu übernimmt, muss eine neue Genehmigung beantragen.",
			},
			{
				type: "remember",
				level: "B",
				title: "Papiere an Bord während der Fahrt",
				items: [
					"Die Eintragungsbescheinigung des Bootes (upisni list).",
					"Der Befähigungsnachweis für Bootsführung (uvjerenje o osposobljenosti za voditelja brodice).",
					"Die Genehmigung der Schiffsfunkstelle, wenn du ein UKW-Funkgerät hast.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Wie sich Funkstellen melden",
				columns: ["Kennung", "Aufbau", "Beispiel"],
				rows: [
					[
						"Rufzeichen des Bootes",
						"9A und vier Ziffern (9A steht für Kroatien)",
						"9A2817",
					],
					[
						"Rufzeichen der Küstenfunkstelle (obalna radijska postaja, ORP)",
						"9A und der Anfangsbuchstabe der Stadt",
						"9AS Split Radio, 9AR Rijeka Radio, 9AD Dubrovnik Radio",
					],
					[
						"MMSI (Rufnummer des mobilen Seefunkdienstes, für DSC)",
						"Neun Ziffern, die ersten drei stehen für das Land (238 für Kroatien)",
						"238xxxxxx",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kroatien hat drei Küstenfunkstellen (Abkürzung **ORP**), die von **Plovput** (der kroatischen Seezeichenverwaltung) betrieben werden: Split Radio, Rijeka Radio und Dubrovnik Radio. Eine Küstenfunkstelle meldet sich mit dem Namen der Stadt und dem Wort „Radio“.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Das **Schiffstagebuch (radio dnevnik)** für den Funk ist ein Buch, in das du einträgst, wann die Funkstelle ein- und ausgeschaltet wird, die Funkprüfungen und alle Seenot-, Dringlichkeits- und Sicherheitssignale, die du hörst oder sendest. Vor dem ersten Gebrauch muss es das Hafenkapitanat (lučka kapetanija) beglaubigen. Einen falschen Eintrag streichst du so durch, dass er lesbar bleibt, denn das Tagebuch gilt als Beweismittel.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-001" },
			{ type: "check", level: "B", questionId: "vhf-radio-003" },
		],
		cheatSheet: [
			"Die Genehmigung der Schiffsfunkstelle stellt HAKOM aus, sie gilt bis zur Abmeldung.",
			"Bedienen darf mindestens ein Skipper der Kategorie B.",
			"Rufzeichen des Bootes: 9A und vier Ziffern.",
			"Die MMSI hat neun Ziffern, Kroatien beginnt mit 238.",
			"Das Schiffstagebuch beglaubigt das Hafenkapitanat; Fehler werden lesbar durchgestrichen.",
		],
		source: "original",
	},
	{
		slug: "vhf-uredaj",
		area: "vhf-radio",
		order: 2,
		title: "Das UKW-Funkgerät und seine Tasten",
		summary:
			"Die Teile der Funkanlage, wozu Lautstärke, Rauschsperre, Zweikanalüberwachung und 1/25 W dienen und wohin die Antenne gehört.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Eine UKW-Seefunkanlage hat vier Teile:\n\n- den **Sende-Empfänger** (empfängt und sendet)\n- den **Handapparat** (Hörer, Mikrofon und Sprechtaste)\n- die **Antenne**\n- die **Stromversorgung** (Gleichstrom, meist eine 12-V-Batterie)\n\nSpeist du sie aus dem Landnetz, läuft der Strom über einen Gleichrichter, der Wechselstrom in Gleichstrom umwandelt.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Probiere die Tasten auf der Frontplatte des Geräts aus.",
				props: { mode: "controls" },
			},
			{
				type: "table",
				level: "B",
				caption: "Die wichtigsten Bedienelemente",
				columns: ["Bedienelement", "Wofür es da ist"],
				rows: [
					[
						"Lautstärke (Volume)",
						"Schaltet das Gerät ein und aus und stellt die Lautstärke ein. Nach dem Einschalten steht das Gerät auf Kanal 16.",
					],
					[
						"Rauschsperre (Squelch)",
						"Entfernt das Rauschen. Dreh sie nur so weit, bis das Rauschen verschwindet.",
					],
					[
						"Zweikanalüberwachung (Dual Watch)",
						"Du hörst Kanal 16 und einen weiteren Kanal gleichzeitig.",
					],
					["16 (rote Taste)", "Schneller Wechsel auf Kanal 16."],
					["1/25 W (L/H)", "Geringe oder hohe Sendeleistung."],
					["Dimmer", "Helligkeit des Displays."],
					[
						"Taste am Mikrofon (PTT)",
						"Gedrückt: Du sprichst und Tx leuchtet. Losgelassen: Du hörst.",
					],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Steht die Rauschsperre auf Maximum, kommen schwache und weit entfernte Signale nicht durch, und das können genau Notrufe sein. Ist der Empfang schwach, dreh die Rauschsperre zurück.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Sendeleistung:** Die höchste erlaubte Leistung einer UKW-Seefunkanlage ist **25 W**, und das Gerät muss auf **1 W** umschalten können. Handfunkgeräte haben meist 1 bis 5 W. Nutze die geringe Leistung für Gespräche auf kurze Entfernung (Marina, benachbartes Boot) und die hohe für größere Entfernungen und für Seenot, Dringlichkeit und Sicherheit.\n\n**Die Reichweite** hängt vor allem von der Höhe der Antenne ab. Für ein Boot werden meist 20 bis 30 Seemeilen genannt.",
			},
			{
				type: "remember",
				level: "B",
				title: "Wohin Funkgerät und Antenne gehören",
				items: [
					"Das Funkgerät in Reichweite des Steuerstands.",
					"Die Antenne (eine Stabantenne, sie sendet und empfängt in alle Richtungen) so hoch wie möglich.",
					"Das Funkgerät ist geerdet, besonders auf einem Kunststoffboot.",
					"Abstand zu Geräten, die Störungen verursachen.",
					"Eine Funkprüfung wird nie auf Kanal 16 gemacht.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-005" },
			{ type: "check", level: "B", questionId: "vhf-radio-007" },
		],
		cheatSheet: [
			"Teile: Sende-Empfänger, Handapparat, Antenne, Stromversorgung (Gleichstrom).",
			"Rauschsperre nur, bis das Rauschen verschwindet, nie auf Maximum.",
			"Zweikanalüberwachung: Kanal 16 und ein Arbeitskanal zusammen.",
			"Sendeleistung 25 W oder 1 W; Handgerät 1 bis 5 W.",
			"Antenne so hoch wie möglich; Funkprüfung nie auf Kanal 16.",
		],
		source: "original",
	},
	{
		slug: "kanali-i-bdijenje",
		area: "vhf-radio",
		order: 3,
		title: "Kanäle und Hörwache",
		summary:
			"Warum Kanal 16 besonders ist, wer welchen Kanal abhört und in welcher Reihenfolge Meldungen Vorrang haben.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Der UKW-Seefunk arbeitet im Bereich von **156 bis 174 MHz**. Die Kanäle sind mit **1 bis 28** und **60 bis 88** nummeriert. Kanal **70** ist nicht für Sprechfunk, er dient dem Digitalen Selektivruf (DSC).\n\n**Kanal 16 (156,8 MHz)** ist der internationale Kanal für **Seenot, Sicherheit und Anruf**. Küstenfunkstellen (obalne postaje) hören ihn ununterbrochen ab.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Simplex und Duplex:**\n\n- **Simplex**: Senden und Empfangen auf derselben Frequenz. Erst spricht die eine Seite, dann die andere. Die Verbindung Schiff-Schiff ist immer Simplex.\n- **Duplex**: zwei Frequenzen, du sprichst also wie am Telefon. Das dient der Verbindung mit einer Küstenfunkstelle, z. B. Kanal 23 Split Radio (157,150 / 161,750 MHz).\n\nNach ITU-Anhang 18 sind die Duplex-Kanäle 1 bis 5, 7, 18 bis 28 (die Kanäle 27 und 28 haben seit 2019 auch Simplex-Versionen 1027 und 1028 für Sprechfunk), 60 bis 66 und 78 bis 86; die Kanäle 6, 8 bis 17, 67 bis 77, 87 und 88 sind Simplex.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-channels",
				caption:
					"Kanalleiste: der Bereich, die Lücke von 29 bis 59, die Kanäle 16 und 70, Duplex und Simplex.",
			},
			{
				type: "table",
				level: "B",
				caption: "Wer welchen Kanal abhört",
				columns: ["Funkstelle", "Kanal", "Wann"],
				rows: [
					["Küstenfunkstellen", "16", "Ununterbrochen"],
					["Hafenkapitanat (lučka kapetanija)", "10", "Ununterbrochen (24 h)"],
					[
						"Außenstelle des Hafenkapitanats (ispostava)",
						"10",
						"Während der Dienstzeit",
					],
					[
						"Marinas und kleine Häfen",
						"17",
						"Ununterbrochen, Sendeleistung bis 1 W",
					],
					["Hafenbehörden (Hafenbetriebszentrale)", "09", "Ununterbrochen"],
					["Lotsen", "12", "Im Dienst"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Einminutenregel:** Ein Anruf auf Kanal 16 darf höchstens **eine Minute** dauern. Sobald die Verbindung steht, wechselst du auf einen Arbeitskanal. Kennst du den Arbeitskanal der Gegenseite, ruf sie direkt darauf an. Ein Verstoß ist eine Ordnungswidrigkeit im Seeverkehr (pomorski prekršaj): Es folgt eine Geldstrafe, und dir kann auch der Befähigungsnachweis entzogen werden.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Lass das UKW-Funkgerät während der Fahrt eingeschaltet und hör Kanal 16 ab (mit der Zweikanalüberwachung kannst du auch einen zweiten Kanal verfolgen). Im Hafen darfst du das UKW-Funkgerät nur für den Hafenbetrieb, für Manöver und für Seenot, Dringlichkeit und Sicherheit benutzen.",
			},
			{
				type: "remember",
				level: "B",
				title: "Vorrang der Meldungen",
				items: [
					"1. MAYDAY: Seenot.",
					"2. PAN PAN: Dringlichkeit (und PAN PAN MEDICO, ärztlicher Funkrat).",
					"3. SECURITE: Sicherheit der Schifffahrt.",
					"4. Alles andere (Routinegespräche).",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Genauso wie im Kapitel Wetterkunde (Meteorologie), Lektion Wettervorhersage und Warnungen: Die Küstenfunkstellen (Rijeka Radio, Split Radio, Dubrovnik Radio) senden den Wetterbericht auf ihren Kanälen, für die mittlere Adria auch auf Kanal **67**. Die Kanäle und Zeiten (in UTC) findest du in der Tabelle in dieser Lektion.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"ITU-Anhang 18 hat 57 Kanalnummern (1 bis 28 und 60 bis 88). Ohne Kanal 70 (nur DSC) sind es 56 Sprechkanäle, und ohne die Schutzkanäle 75 und 76 bleiben 55. Darum kann die Gesamtzahl der Kanäle als 57, 56 oder 55 gezählt werden. Für die Prüfung ist wichtig, die Bereiche 1 bis 28 und 60 bis 88 zu kennen und zu wissen, dass Kanal 70 nicht für Sprechfunk ist.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-010" },
			{ type: "check", level: "B", questionId: "vhf-radio-012" },
		],
		cheatSheet: [
			"Kanal 16 (156,8 MHz): Seenot, Sicherheit, Anruf.",
			"Hafenkapitanat 10, Marinas 17, Hafenbehörden 09, Lotsen 12.",
			"Anruf auf 16 höchstens eine Minute, dann ein Arbeitskanal.",
			"Kanal 70 ist DSC, nicht für Sprechfunk.",
			"Simplex: eine Frequenz, man spricht abwechselnd (Schiff-Schiff). Duplex: zwei, wie am Telefon (Schiff-Land).",
			"Vorrang: MAYDAY, PAN PAN, SECURITE, der Rest.",
		],
		source: "original",
	},
	{
		slug: "sricanje",
		area: "vhf-radio",
		order: 4,
		title: "Buchstaben und Ziffern buchstabieren",
		summary:
			"Die internationale Buchstabiertafel: Buchstaben und Ziffern, wie die ITU sie schreibt, mit Aussprachehilfe für die Buchstaben.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ist die Verbindung schlecht oder ein Wort schwierig (der Name eines Bootes oder einer Insel, ein Rufzeichen), **buchstabierst** du das Wort: Du ersetzt jeden Buchstaben durch ein vereinbartes Wort. So verwechselt niemand B und P oder M und N. Benutzt wird die **internationale (ITU-)Tafel**, und in der Prüfung wirst du wahrscheinlich deinen eigenen Namen oder den Namen einer Insel buchstabieren.",
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption:
					"Tippe auf einen Buchstaben oder eine Ziffer und sieh, wie sie ausgesprochen wird.",
				props: { mode: "letters" },
			},
			{
				type: "table",
				level: "B",
				caption: "Buchstaben: offizielle Schreibweise (ITU) und Aussprache",
				columns: ["Buchstabe", "ITU-Wort", "Aussprache"],
				rows: [
					["A", "Alfa", "AL-FAH"],
					["B", "Bravo", "BRAH-WOH"],
					["C", "Charlie", "TSCHAR-LI"],
					["D", "Delta", "DELL-TAH"],
					["E", "Echo", "ECK-OH"],
					["F", "Foxtrot", "FOKS-TROTT"],
					["G", "Golf", "GOLF"],
					["H", "Hotel", "HOH-TELL"],
					["I", "India", "IN-DI-AH"],
					["J", "Juliett", "DSCHU-LI-ETT"],
					["K", "Kilo", "KI-LOH"],
					["L", "Lima", "LI-MAH"],
					["M", "Mike", "MAIK"],
					["N", "November", "NO-WEM-BER"],
					["O", "Oscar", "OSS-KAH"],
					["P", "Papa", "PAH-PAH"],
					["Q", "Quebec", "KE-BECK"],
					["R", "Romeo", "ROH-MI-OH"],
					["S", "Sierra", "SI-ER-RAH"],
					["T", "Tango", "TANG-GO"],
					["U", "Uniform", "JU-NI-FORM"],
					["V", "Victor", "WIK-TAH"],
					["W", "Whiskey", "WISS-KI"],
					["X", "X-ray", "EKS-REI"],
					["Y", "Yankee", "JANG-KI"],
					["Z", "Zulu", "SU-LU"],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Ziffern: offizielle Schreibweise (ITU)",
				columns: ["Ziffer", "ITU-Wort"],
				rows: [
					["0", "Nadazero"],
					["1", "Unaone"],
					["2", "Bissotwo"],
					["3", "Terrathree"],
					["4", "Kartefour"],
					["5", "Pantafive"],
					["6", "Soxisix"],
					["7", "Setteseven"],
					["8", "Oktoeight"],
					["9", "Novenine"],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Beispiel: das Boot Galeb, Rufzeichen 9A2817",
				markdown:
					"**Galeb:** Golf, Alfa, Lima, Echo, Bravo.\n\n**9A2817:** Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.\n\nSprich jede Ziffer mit ihrem Code-Wort, vollständig, wie in der Tabelle. Prüfungsfragen schreiben oft nur den ersten Teil des Wortes (nada, una, biso, tera, karte, panta, soksi, sete, okto, nove). Wichtig ist, dass du langsam und deutlich sprichst.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Buchstabiere immer mit der internationalen Tafel, nie mit erfundenen Wörtern (Havana, Roma).",
					"Die Insel Vis: Victor, India, Sierra.",
					"Die Tafel hat keine Buchstaben Č, Ć, Đ, Š und Ž: Buchstabiere den Grundbuchstaben (für Š sagst du Sierra) und sag bei Bedarf, dass er ein diakritisches Zeichen hat.",
					"Sprich Ziffern mit ihrem Code-Wort, langsam und deutlich.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Übung: Buchstabiere die Namen von Inseln.",
				props: {
					mode: "drill",
					words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"],
				},
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Im Funk werden Buchstaben wie in der offiziellen ITU-Tafel geschrieben und gelernt (Charlie, Juliett, Quebec); die dritte Spalte zeigt, wie du jedes Wort ungefähr aussprichst (TSCHAR-LI, DSCHU-LI-ETT, KE-BECK), die Silben in Großbuchstaben. Das Wort ist dasselbe, nur die Schreibweise ist anders.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-015" },
			{ type: "check", level: "B", questionId: "vhf-radio-017" },
		],
		cheatSheet: [
			"Buchstabiere, wenn die Verbindung schlecht oder das Wort schwierig ist.",
			"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
			"Ziffern: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.",
			"Č, Ć, Đ, Š, Ž: Buchstabiere den Grundbuchstaben und sag bei Bedarf, dass er ein diakritisches Zeichen hat.",
		],
		source: "original",
	},
	{
		slug: "mayday",
		area: "vhf-radio",
		order: 5,
		title: "MAYDAY: der Seenotruf",
		summary:
			"Wann du MAYDAY sendest, in welcher Reihenfolge Ruf und Meldung gehen, wie du den Empfang bestätigst und was MAYDAY RELAY ist.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Du sendest **MAYDAY** (gesprochen: MEI-DEI) nur, wenn **Menschen oder das Fahrzeug in unmittelbarer Lebensgefahr** sind: ein Feuer, das du nicht löschen kannst, Wassereinbruch, eine Kollision, eine Strandung mit Schäden, eine Explosion, das Verlassen des Fahrzeugs, eine Person im Wasser, die du aus den Augen verloren hast oder nicht herausziehen kannst. Die Entscheidung trifft allein der Skipper. Gesendet wird auf **Kanal 16**, mit voller Leistung (25 W), an alle Funkstellen.",
			},
			{
				type: "remember",
				level: "B",
				title: "Reihenfolge",
				items: [
					"MAYDAY, MAYDAY, MAYDAY.",
					"THIS IS und dreimal der Name des Bootes, dann das Rufzeichen (pozivni znak) und die MMSI, wenn du eine hast.",
					"MAYDAY und einmal der Name des Bootes und das Rufzeichen.",
					"Position.",
					"Art der Gefahr.",
					"Art der Hilfe, die du brauchst.",
					"Zahl der Personen und andere wichtige Angaben.",
					"OVER (du bist dran).",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Bring den MAYDAY-Ruf in die richtige Reihenfolge.",
				props: { call: "mayday", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "Ein vollständiger MAYDAY-Ruf",
				markdown:
					"*Kanal 16, Sendeleistung 25 W.*\n\n„MAYDAY, MAYDAY, MAYDAY.\n\nTHIS IS Galeb, Galeb, Galeb, Rufzeichen Novenine Alfa Bissotwo Oktoeight Unaone Setteseven.\n\nMAYDAY, Galeb, Rufzeichen 9A2817.\n\nPosition: 43 Grad 20 Minuten Nord, 016 Grad 18 Minuten Ost, südlich der Insel Šolta.\n\nFeuer im Maschinenraum, wir können es nicht löschen.\n\nBenötigen sofortige Hilfe, bereiten uns darauf vor, das Boot zu verlassen.\n\nVier Personen an Bord, alle tragen Schwimmwesten.\n\nOVER.“",
			},
			{
				type: "example",
				level: "B",
				title: "Wenn du einen MAYDAY-Ruf empfängst",
				markdown:
					"Schreib die Angaben auf, dann bestätige den Empfang. In Küstennähe warte zuerst kurz, ob sich eine Küstenfunkstelle (obalna postaja) meldet. Fahr zur Hilfe, sag dem Fahrzeug in Seenot, dass du kommst und wie lange du brauchst, und informiere das Hafenkapitanat (lučka kapetanija) direkt oder über eine Küstenfunkstelle. Du musst nur dann nicht losfahren, wenn dadurch dein eigenes Fahrzeug und die Menschen darauf gefährdet würden, und das musst du nachweisen können, mit dem Schiffstagebuch (radio dnevnik) und mit Zeugen.\n\n**Empfangsbestätigung:**\n\n„MAYDAY, Galeb, Galeb, Galeb.\n\nTHIS IS Luna, Luna, Luna.\n\nRECEIVED MAYDAY.\n\nWir sind zwei Meilen nördlich von Galeb, halten auf Galeb zu, Ankunft in etwa 15 Minuten.\n\nOVER.“",
			},
			{
				type: "example",
				level: "B",
				title: "MAYDAY RELAY",
				markdown:
					"**MAYDAY RELAY** (gesprochen: MEI-DEI RI-LEI) sendet eine Funkstelle, die ein Notsignal gesehen oder gehört hat, wenn das Fahrzeug in Not sich nicht selbst melden kann (z. B. du siehst ein sinkendes Fahrzeug, und es hat kein Funkgerät oder kann keinen Ruf senden). Der Ruf geht auf Kanal 16, mit einer ungefähren Position. Hörst du einen MAYDAY-Ruf, den innerhalb von etwa 5 Minuten niemand bestätigt, gib ihn mit einer MAYDAY-RELAY-Meldung weiter.\n\n„MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY.\n\nTHIS IS Luna, Luna, Luna, Rufzeichen 9A5306.\n\nUm 14:20 Uhr haben wir einen MAYDAY-Ruf vom Segelboot Bura gehört, das etwa zwei Meilen westlich von Kap Ploča sinkt. Niemand hat den Ruf bestätigt.\n\nLuna hält auf diese Position zu.\n\nOVER.“",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Solange der Einsatz dauert, sind auf Kanal 16 alle anderen Rufe verboten. Die Funkstelle, die den Einsatz leitet, verlangt Funkstille mit den Worten **SEELONCE MAYDAY** (gesprochen: SI-LONGS MEI-DEI) und hebt sie am Ende mit **SEELONCE FEENEE** (gesprochen: SI-LONGS FI-NI) auf. Erst dann dient Kanal 16 wieder für normale Rufe.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Seenot kannst du auch telefonisch melden: **MRCC Rijeka (Seenotleitung Rijeka) unter 195** oder unter **112**.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-019" },
			{ type: "check", level: "B", questionId: "vhf-radio-022" },
		],
		cheatSheet: [
			"MAYDAY nur, wenn Menschen oder das Fahrzeug in unmittelbarer Lebensgefahr sind.",
			"Kanal 16, 25 W: 3x MAYDAY, THIS IS, 3x Name, Rufzeichen.",
			"Meldung: Name, Position, Gefahr, Hilfe, Zahl der Personen, OVER.",
			"MAYDAY RELAY: Du meldest die Seenot für jemand anderen.",
			"SEELONCE MAYDAY: Funkstille. SEELONCE FEENEE: Ende der Funkstille.",
			"Telefon: MRCC Rijeka 195 oder 112.",
		],
		source: "original",
	},
	{
		slug: "pan-pan-i-securite",
		area: "vhf-radio",
		order: 6,
		title: "PAN PAN und SECURITE",
		summary:
			"Dringlichkeits- und Sicherheitsmeldungen: wann du sie sendest, wie sie klingen und wie du ärztlichen Funkrat anforderst.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Drei Stufen von Funkrufen",
				columns: ["Signal", "Bedeutung", "Beispiele"],
				rows: [
					[
						"MAYDAY",
						"Seenot: unmittelbare Lebensgefahr",
						"Ein Feuer, das sich ausbreitet, Wassereinbruch, Verlassen des Fahrzeugs",
					],
					[
						"PAN PAN",
						"Dringlichkeit: ein ernstes Problem, aber keine unmittelbare Lebensgefahr",
						"Motorausfall, Verlust des Propellers oder des Ruders, ein kleiner Brand, schwere Verletzung oder Krankheit",
					],
					[
						"SECURITE",
						"Sicherheit: eine Warnung an andere",
						"Ein treibender Baumstamm, ein losgerissenes Boot, ein ausgefallenes Licht, ein Sturm, der stärker ist als vorhergesagt",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Du sendest **PAN PAN** (gesprochen: PAN-PAN) auf Kanal 16, an alle Funkstellen oder nur an eine. Die Reihenfolge ist wie bei einem MAYDAY-Ruf: dreimal das Signal, THIS IS, dreimal der Name, Position, das Problem und die Hilfe, die du brauchst. Meldet sich jemand, wechselst du auf einen Arbeitskanal, wie bei der Einminutenregel (Lektion Kanäle und Hörwache).",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Bring den PAN-PAN-Ruf in die richtige Reihenfolge.",
				props: { call: "pan-pan", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN: Motorausfall",
				markdown:
					"*Kanal 16.*\n\n„PAN PAN, PAN PAN, PAN PAN.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb, Rufzeichen 9A2817.\n\nPosition: eine halbe Meile östlich von Kap Ploča.\n\nMotorausfall, wir können ihn nicht starten. Wir liegen vor Anker, keine unmittelbare Gefahr.\n\nBenötigen Schlepphilfe nach Rogoznica.\n\nDrei Personen an Bord.\n\nOVER.“",
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN MEDICO: ärztlicher Funkrat",
				markdown:
					"„PAN PAN, PAN PAN, PAN PAN.\n\nSplit Radio, Split Radio, Split Radio.\n\nTHIS IS Galeb, Galeb, Galeb, Rufzeichen 9A2817.\n\nMEDICO. Wir benötigen ärztlichen Funkrat.\n\nMann, 58 Jahre alt, seit 20 Minuten starke Brustschmerzen und Atemnot. Er ist bei Bewusstsein.\n\nPosition: Hafen Maslinica auf Šolta.\n\nOVER.“",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Bring den SECURITE-Ruf in die richtige Reihenfolge.",
				props: { call: "securite", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "SECURITE: ein treibender Baumstamm",
				markdown:
					"**SECURITE** (gesprochen: SE-KÜ-RI-TEH) kündigst du auf Kanal 16 an und sagst sofort, auf welchem Arbeitskanal du die Information gibst. Die Information selbst gibst du auf diesem Kanal: was gesichtet wurde, wo und wann.\n\n*Kanal 16, Ankündigung:*\n\n„SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb.\n\nNavigationswarnung folgt auf Kanal 72.\n\nOUT.“\n\n*Kanal 72, Information:*\n\n„SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, THIS IS Galeb.\n\nUm 10:15 Uhr wurde ein treibender Baumstamm von etwa 5 Metern Länge gesichtet, auf der Position 43 Grad 25 Minuten Nord, 016 Grad 20 Minuten Ost, mitten im Splitski Kanal. Gefahr für die Schifffahrt.\n\nOUT.“",
			},
			{
				type: "visual",
				level: "B",
				visual: "pan-pan-scenarios",
				caption: "Welches Signal sendest du? Ordne die Situationen zu.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"PAN PAN: ein ernstes Problem, Menschen sind nicht in unmittelbarer Gefahr.",
					"MEDICO kommt zu PAN PAN, wenn du ärztlichen Funkrat brauchst.",
					"SECURITE: eine Warnung, Ankündigung auf 16, Information auf einem Arbeitskanal.",
					"Immer: wer du bist, wo du bist, was passiert.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-025" },
			{ type: "check", level: "B", questionId: "vhf-radio-027" },
		],
		cheatSheet: [
			"PAN PAN: Motorausfall, Verlust des Ruders oder Propellers, schwere Verletzung.",
			"PAN PAN MEDICO: ärztlicher Funkrat, beschreib die Person und den Zustand.",
			"SECURITE: Gefahr für die Schifffahrt, Ankündigung auf 16, Information auf einem Arbeitskanal.",
			"Reihenfolge wie bei MAYDAY: 3x Signal, THIS IS, 3x Name, Position, Problem.",
		],
		source: "original",
	},
	{
		slug: "rutinski-poziv",
		area: "vhf-radio",
		order: 7,
		title: "Routineanruf",
		summary:
			"Wie du eine Marina oder ein anderes Boot anrufst, auf einen Arbeitskanal wechselst und das Gespräch richtig beendest.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Bevor du die Taste drückst, **hör** nach, ob der Kanal frei ist. Sprich langsam, deutlich und kurz. Mit dem Wort **OVER (prijem)** gibst du das Wort an die Gegenseite ab und wartest auf die Antwort (die Verbindung ist Simplex, siehe Lektion Kanäle und Hörwache), und das Gespräch beendest du nur mit **OUT (gotovo)**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Ruf eine Marina an und vereinbare einen Liegeplatz.",
				props: { call: "routine" },
			},
			{
				type: "example",
				level: "B",
				title: "Anruf bei einer Marina (Kanal 17, geringe Sendeleistung)",
				markdown:
					"**Galeb:** „Marina Kaštela, Marina Kaštela, THIS IS Galeb, Galeb. OVER.“\n\n**Marina:** „Galeb, THIS IS Marina Kaštela. OVER.“\n\n**Galeb:** „Wir kommen in etwa 20 Minuten an. Das Boot ist 8 Meter lang, wir brauchen einen Liegeplatz für eine Nacht. OVER.“\n\n**Marina:** „Galeb, RECEIVED. Liegeplatz am Steg B, jemand von der Marina wartet an der Einfahrt. OVER.“\n\n**Galeb:** „RECEIVED, Steg B. Danke. OUT.“",
			},
			{
				type: "example",
				level: "B",
				title: "Anruf bei einem anderen Boot über Kanal 16",
				markdown:
					"*Kanal 16, höchstens eine Minute:*\n\n**Galeb:** „Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER.“\n\n**Luna:** „Galeb, THIS IS Luna. Wechsle auf Kanal 72. OVER.“\n\n**Galeb:** „Kanal 72. OVER.“\n\n*Beide Boote wechseln auf Kanal 72 und sprechen dort.*\n\n**Galeb:** „Luna, THIS IS Galeb auf 72. OVER.“",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Der Name der angerufenen Funkstelle bis zu dreimal, dann „THIS IS“ (ovdje) und dein eigener Name.",
					"Auf 16 rufst du nur an, das Gespräch läuft auf einem Arbeitskanal.",
					"OVER (prijem): Dein Teil ist zu Ende, die Gegenseite spricht.",
					"OUT (gotovo): Das Gespräch ist beendet.",
					"Für nahe Funkstellen nutze geringe Sendeleistung (1 W).",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-029" },
			{ type: "check", level: "B", questionId: "vhf-radio-030" },
		],
		cheatSheet: [
			"Erst hören, dann rufen.",
			"Anruf auf 16 höchstens eine Minute, Gespräch auf einem Arbeitskanal.",
			"OVER (prijem) gibt das Wort ab, OUT (gotovo) beendet das Gespräch.",
			"Marina: Kanal 17, geringe Sendeleistung.",
		],
		source: "original",
	},
	{
		slug: "dsc-i-gmdss",
		area: "vhf-radio",
		order: 8,
		title: "DSC und GMDSS",
		summary:
			"Digitaler Anruf auf Kanal 70, die rote DISTRESS-Taste, die GMDSS-Seegebiete und Funkbaken.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**GMDSS** (Weltweites Seenot- und Sicherheitsfunksystem) ist das weltweite Seefunksystem für Seenot und Sicherheit. Es ist seit dem 1. Februar 1999 voll in Betrieb und verbindet Satelliten- und Landverbindungen, sodass ein Notruf immer irgendwo ankommt.",
			},
			{
				type: "table",
				level: "B",
				caption: "GMDSS-Seegebiete (GMDSS područja)",
				columns: ["Seegebiet", "Abdeckung"],
				rows: [
					[
						"A1",
						"Reichweite einer UKW-Küstenfunkstelle (obalna postaja), die ununterbrochen DSC-Hörwache hält (Kanal 70)",
					],
					["A2", "Reichweite einer MF-Küstenfunkstelle (außerhalb von A1)"],
					[
						"A3",
						"Außerhalb von A1 und A2, in Reichweite eines anerkannten Satellitendienstes, den das Fahrzeug nutzt (Inmarsat etwa von 70° N bis 70° S)",
					],
					[
						"A4",
						"A4 ist alles außerhalb von A1, A2 und A3 (die Polargebiete oberhalb von 70° N und S). Ein Schiff mit einem anerkannten Satellitendienst, der das Polargebiet abdeckt (z. B. Iridium), liegt dort in A3.",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Das Meer vor Kroatien ist Seegebiet **A1**, ein UKW-Funkgerät reicht also aus. **DSC** (Digitaler Selektivruf, digitalno selektivno pozivanje) sendet eine kurze digitale Meldung auf **Kanal 70**. Jede DSC-Funkstelle hat eine eigene **MMSI**-Nummer (siehe Lektion Funkzulassung, Rufzeichen und Schiffstagebuch). Arten von DSC-Rufen:\n\n- **Distress**: Seenot\n- **Urgency**: Dringlichkeit\n- **Safety**: Sicherheit\n- **Routine**: ein normaler Anruf\n- **Ship's business**: Schiffsbetrieb",
			},
			{
				type: "example",
				level: "B",
				title: "Ein DSC-Notruf",
				markdown:
					"1. Hebe die Abdeckung der roten **DISTRESS**-Taste hoch.\n2. Wenn du Zeit hast, wähle die Art der Not (Feuer, Wassereinbruch ...).\n3. Halte die Taste einige Sekunden gedrückt, so lange, wie es dein Gerät verlangt.\n4. Das Gerät sendet deine MMSI und die Position (wenn ein GPS angeschlossen ist).\n5. Sprich direkt danach den MAYDAY-Ruf mit der Stimme auf **Kanal 16**.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Wurde ein DSC-Notalarm versehentlich gesendet, schalte das Gerät nicht einfach aus. Brich den Alarm am Gerät ab und melde sofort auf Kanal 16 allen Funkstellen deinen Namen, dein Rufzeichen und deine MMSI und dass du einen Fehlalarm widerrufst. So machen sich die Rettungskräfte nicht umsonst auf den Weg.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Wenn du einen DSC-Ruf empfängst, gibt das Gerät einen Alarm aus. Sieh auf dem Display nach, worum es geht. Bei einem Notalarm hör Kanal 16 ab; einen Routineanruf bestätigst du per DSC und wechselst auf den Kanal, den der Anruf vorschlägt. In Küstengewässern reagieren auf einen DSC-Notalarm zuerst die Küstenfunkstellen.",
			},
			{
				type: "table",
				level: "B",
				caption: "Geräte zum Auffinden",
				columns: ["Gerät", "Was es tut"],
				rows: [
					[
						"Seenotfunkbake (EPIRB)",
						"Eine schwimmende Funkbake, die über Satellit (406 MHz) Seenot und Position meldet",
					],
					[
						"Radartransponder (SART)",
						"Ein Radar-Antwortgerät: Auf dem Radar der Rettungskräfte zeigt es eine Punktreihe, die zu dir führt",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Kroatien ist GMDSS-Seegebiet A1 (UKW-Reichweite).",
					"DSC arbeitet auf Kanal 70, nach einem DSC-Notalarm folgt MAYDAY mit der Stimme auf 16.",
					"MRCC Rijeka (Seenotleitung Rijeka) leitet in Kroatien Suche und Rettung auf See (Tel. 195).",
					"Einen Fehlalarm widerrufst du sofort auf Kanal 16.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-031" },
			{ type: "check", level: "B", questionId: "vhf-radio-033" },
		],
		cheatSheet: [
			"GMDSS seit dem 1. Februar 1999; Kroatien ist Seegebiet A1.",
			"DSC auf Kanal 70: Distress, Urgency, Safety, Routine, Ship's business.",
			"DISTRESS-Taste, dann MAYDAY mit der Stimme auf 16.",
			"Die EPIRB meldet über Satellit, die SART zeigt sich auf dem Radar.",
		],
		source: "original",
	},
];

export default lessons;
