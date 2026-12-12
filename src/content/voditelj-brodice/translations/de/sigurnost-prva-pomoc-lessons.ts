import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "oprema-brodice",
		area: "sigurnost-prva-pomoc",
		order: 1,
		title: "Pflichtausrüstung eines Bootes",
		summary:
			"Was ein Boot für den persönlichen Gebrauch mitführen muss und wie sich die Liste mit dem Abstand zur Küste ändert.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die Ausrüstung schreibt die Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama) vor. Wie viel von welchem Teil du brauchst, hängt vom **Verwendungszweck** des Bootes (brodica) und vom **Fahrtgebiet** (područje plovidbe) ab. Je weiter du von der Küste fährst, desto länger ist die Liste.\n\nDie Ausrüstung teilt sich in Rumpfausrüstung mit Anker (sidro), Leinen und Pollern, in Maschinenausrüstung, in Brandschutzausrüstung, in Rettungsmittel, in Signal- und Navigationsmittel und in Ausrüstung gegen Verschmutzung.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Auswahl aus der Liste für ein Boot für den persönlichen Gebrauch (brodica za osobne potrebe)",
				columns: ["Ausrüstung", "Wo sie verlangt wird"],
				rows: [
					[
						"Anker mit Ankerleine oder Ankerkette, Reserveleine oder Reservekette",
						"alle Gebiete",
					],
					[
						"Poller am Bug (pramac), bei Booten über 6 m auch ein Poller am Heck (krma)",
						"alle Gebiete",
					],
					[
						"3 Festmacheleinen (so lang wie das Boot, aber nicht kürzer als 5 m) und eine Schleppleine (4 Bootslängen)",
						"alle Gebiete",
					],
					[
						"Wasserdichte Taschenlampe, 2 Schachteln Streichhölzer oder ein Feuerzeug",
						"alle Gebiete",
					],
					["Eimer mit Schöpfkelle, Müllbehälter", "alle Gebiete"],
					[
						"Positionslichter",
						"alle Gebiete, nachts und bei verminderter Sicht (smanjena vidljivost)",
					],
					["2 Riemen", "IV, für ein Boot ohne Motor"],
					["Rettungsweste für jede Person", "IV bis III"],
					["Erste-Hilfe-Kasten", "IIIc bis III"],
					[
						"Radarreflektor",
						"ab IIIc, wenn das Boot schneller als 20 kn fährt; ein langsameres Boot braucht ihn in III, II und I",
					],
					["Reserveanker, Schallsignalgerät", "ab IIIb"],
					["Notsteuerung (Segelboot oder ein eingebauter Motor)", "ab IIIa"],
					["Rettungsring", "ab III"],
					[
						"GNSS, beleuchteter Kompass, Fernglas, aktuelle Seekarten, Kartenbesteck",
						"ab III",
					],
					[
						"Segelhandbuch für kleine Fahrzeuge (Peljar za male brodove), Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu)",
						"ab III",
					],
					[
						"Rettungsinsel oder Beiboot",
						"II und I (gewerbliches Boot, brodica za gospodarske namjene: III, II und I)",
					],
					[
						"UKW-DSC-Funkanlage (ein Boot, das vor dem 1. Juli 2006 gebaut wurde, darf ein gewöhnliches UKW-Gerät behalten, bis es eine neue Anlage einbaut)",
						"II und I",
					],
					["Rettungsweste mit Trillerpfeife und Licht", "II und I"],
					[
						"3 Fallschirmraketen, 3 Handfackeln, Rauchsignal (1 in II, 2 in I)",
						"II und I",
					],
					["Satelliten-EPIRB", "nur I"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ein Boot mit eingebautem Motor muss außerdem einen **Altölbehälter** und ein Ölbindemittel haben. Den **Kohlenmonoxid-Melder (CO)** verlangt die Tabelle mit dem Hinweis „siehe Punkte 4.1.23 bis 4.1.30“. Diese Punkte gelten für gewerbliche Boote: ein Holzboot mit einem Raum unter Deck für Fahrgäste oder Besatzung, ein Boot aus anderem Material mit einem Benzinmotor unter Deck und jedes Boot mit einer Kombüse unter Deck mit Gasanlage. Der Melder kommt in Schlafkabinen, in eine Kombüse mit Spüle und in eine geschlossene Toilette. Für ein Boot für den persönlichen Gebrauch verweist die Tabelle auf dieselben Punkte.\n\n**Feuerlöscher:** Ein Boot mit Wohnraum braucht einen tragbaren Feuerlöscher mit mindestens 1 kg Pulver, 3 kg CO2 oder 1,8 l Schaum. Ein offenes Boot mit einem Außenbord-Benzinmotor von mehr als 25 kW am Heckspiegel und einem tragbaren Kraftstofftank im Freien braucht einen Feuerlöscher mit mindestens 2 kg Pulver, 5 kg CO2 oder 1,8 l Schaum, in allen Gebieten.\n\n**Wassermotorrad (skuter):** ein Sicherheitsarmband (ein Motorstopp-Schalter an einer Leine um das Handgelenk), und alle darauf tragen **Rettungsweste und Helm**. Offene Boote und Schlauchboote, die schneller als **20 Knoten** (čvor) fahren, müssen ebenfalls ein Sicherheitsarmband haben, und der Skipper (voditelj) muss es an sich befestigt tragen.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Das ist eine Auswahl des Wichtigsten. Die genaue Liste für dein Boot hängt vom Fahrtgebiet sowie von der Art des Bootes und vom Motor ab. Den Feuerlöscher behandeln wir in der Lektion Brand an Bord.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Laut der Tabelle in der Verordnung (NN 13/20) hängt die Ausrüstung nicht von der Länge des Bootes ab, sondern vom **Fahrtgebiet**.",
			},
			{
				type: "remember",
				level: "B",
				title:
					"Empfehlenswert zusätzlich zur Pflicht (gute Praxis, keine Vorschrift)",
				items: [
					"Ein Reserveanker auch in IV und IIIc, wo die Vorschrift keinen verlangt.",
					"2 Riemen oder ein Hilfsmotor auch dann, wenn du einen Motor hast.",
					"Ein Bootshaken (čaklja, mezomarinero).",
					"Ein Kanister mit Reservekraftstoff.",
					"Genug Trinkwasser.",
					"Helm und Trillerpfeife.",
				],
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Eine Rettungsweste für jede Person an Bord.",
					"Taschenlampe, Anker und Leinen braucht man überall.",
					"Je weiter von der Küste, desto mehr Ausrüstung: Rettungsring und Navigation ab III, Raketen erst in II und I.",
					"Wassermotorrad und schnelle offene Boote: Sicherheitsarmband.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-001" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-004" },
		],
		cheatSheet: [
			"Die Ausrüstung hängt vom Verwendungszweck und vom Fahrtgebiet ab.",
			"Überall: Anker, 3 Festmacheleinen, Schleppleine, Taschenlampe, Streichhölzer, Eimer, Müllbehälter.",
			"Reserveanker und Schallsignalgerät ab IIIb; Rettungsinsel und UKW-DSC-Anlage in II und I (alte Boote von vor dem 1. Juli 2006 dürfen ein gewöhnliches UKW-Gerät behalten); EPIRB nur in I.",
			"Rettungsweste für jede Person; Erste-Hilfe-Kasten ab IIIc.",
			"Ab III: Rettungsring, GNSS, Kompass, Fernglas, Seekarten.",
			"Wassermotorrad: Sicherheitsarmband, Rettungsweste und Helm.",
		],
		source: "original",
	},
	{
		slug: "sredstva-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		order: 2,
		title: "Rettungsmittel",
		summary:
			"Rettungsweste, Rettungsring, Rettungsinsel: was persönlich ist, was gemeinsam genutzt wird und wie du es benutzt.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Zwei Gruppen von Mitteln",
				columns: ["Persönlich", "Gemeinsam"],
				rows: [
					["Rettungsweste", "Rettungsboot"],
					[
						"Rettungsring oder Rettungsgürtel",
						"Rettungsinsel (starr oder aufblasbar)",
					],
					["Überlebensanzug", "Bereitschaftsboot"],
					[
						"Wärmeschutzmittel (gegen Auskühlen)",
						"schnelles Bereitschaftsboot",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Eine **Rettungsweste** muss von zugelassener Bauart sein und zur Größe der Person passen, auch für Kinder. Eine aufblasbare Rettungsweste füllt sich, wenn du am **Zuggriff ziehst**, der eine Gasflasche (CO2) öffnet. Viele füllen sich auch von selbst, wenn sie ins Wasser kommen. Verliert sie Luft, füll sie durch Pusten in das Röhrchen nach.\n\nIn den Fahrtgebieten (područja plovidbe) II und I muss die Rettungsweste eine **Trillerpfeife und ein Licht** haben, das sich von selbst einschaltet. Dasselbe gilt für Boote (brodica), die schneller als 20 Knoten (čvor) fahren und nachts unterwegs sind.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Einen **Rettungsring** wirfst du einer Person im Meer so zu, dass er nahe bei ihr landet, nicht auf ihr. Hängt er an einer Leine, halte das freie Ende fest.\n\nWie viele Rettungsmittel ein Boot haben muss, bestimmt das Hafenkapitanat (lučka kapetanija), bei Yachten das Kroatische Schiffsregister (Hrvatski registar brodova, HRB).",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Persönlich: Rettungsweste, Rettungsring, Anzug, Wärmeschutz.",
					"Gemeinsam: Rettungsboot, Rettungsinsel, Bereitschaftsboot.",
					"Aufblasbare Rettungsweste: am Griff ziehen, durch Pusten nachfüllen.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-007" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-008" },
		],
		cheatSheet: [
			"Persönliche Mittel: Rettungsweste, Rettungsring, Anzug, Wärmeschutz.",
			"Gemeinsam: Rettungsboot und Rettungsinsel.",
			"Rettungsweste von zugelassener Bauart, in der richtigen Größe.",
			"II und I: Rettungsweste mit Trillerpfeife und Licht.",
		],
		source: "original",
	},
	{
		slug: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		order: 3,
		title: "Notsignale",
		summary:
			"Wie du der Welt zeigst, dass du in Not bist: Funk, Licht, Rauch, Schall und Arme.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ein Notsignal (signal pogibelji) gibst du, wenn **Menschenleben in ernster Gefahr** sind: Das Boot (brodica) sinkt, brennt oder ist auf Grund gelaufen, oder jemand ist ins Meer gefallen. Die Signale erkennt jeder auf See, und jeder, der sie sieht oder hört, muss helfen oder die Meldung weitergeben.",
			},
			{
				type: "table",
				level: "common",
				caption: "Internationale Notsignale",
				columns: ["Art", "Signal"],
				rows: [
					["Funk", "MAYDAY, dreimal gesprochen auf UKW-Kanal 16"],
					["Optisch", "rote Fallschirmrakete, rote Handfackel"],
					["Optisch", "orangefarbener Rauch aus einem Rauchsignalgerät"],
					["Optisch", "langsames Heben und Senken der ausgestreckten Arme"],
					["Optisch", "Feuer auf dem Boot mit dichtem Rauch"],
					[
						"Licht oder Schall",
						"SOS: dreimal kurz, dreimal lang, dreimal kurz",
					],
					["Schall", "ununterbrochenes Ertönen eines beliebigen Schallgeräts"],
					["Schall", "Schüsse in Abständen von etwa einer Minute"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Hör dir SOS an: dreimal kurz, dreimal lang, dreimal kurz.",
				props: { pattern: "sos" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Verwende für ein Feuersignal nie Benzin, denn es explodiert. Gib Notsignale nie zum Spaß oder zum Testen: Ein falscher Alarm löst eine Rettungsaktion aus und wird bestraft.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Auf einem Boot mit einer UKW-Funkanlage, die **DSC** (Digitaler Selektivruf) hat, meldest du die Seenot außerdem mit der roten Taste **DISTRESS** und sprichst danach MAYDAY auf Kanal 16. Das Verfahren steht in der Lektion DSC und GMDSS.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Gekreuzte Riemen stehen nicht auf der internationalen Liste der Notsignale (KVR, auf Englisch COLREG, Anlage IV), sind also kein offizielles Notsignal.",
			},
			{
				type: "remember",
				level: "common",
				title: "Merke",
				items: [
					"MAYDAY dreimal auf Kanal 16.",
					"Rote Rakete oder Fackel, orangefarbener Rauch.",
					"SOS: dreimal kurz, dreimal lang, dreimal kurz (... --- ...).",
					"Heben und Senken der ausgestreckten Arme, ununterbrochener Schall.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-011",
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-014",
			},
		],
		cheatSheet: [
			"Funk: MAYDAY ×3 auf Kanal 16; DSC-Taste DISTRESS.",
			"Optisch: rote Rakete oder Fackel, orangefarbener Rauch, Arme auf und ab.",
			"SOS mit Licht oder Schall: dreimal kurz, dreimal lang, dreimal kurz.",
			"Schall: ununterbrochenes Ertönen, Schüsse jede Minute.",
			"Feuer als Signal: nie Benzin.",
		],
		source: "original",
	},
	{
		slug: "sar-sluzba",
		area: "sigurnost-prva-pomoc",
		order: 4,
		title: "Suche und Rettung (SAR, MRCC)",
		summary: "Wer in Kroatien die Rettung auf See leitet und wie du sie rufst.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**SAR** (Search and Rescue, traganje i spašavanje) ist der Such- und Rettungsdienst auf See. In Kroatien ist er so aufgebaut:\n\n- **Stab** (stožer) des Dienstes mit Sitz in Zagreb;\n- **MRCC Rijeka** (Seenotleitung Rijeka), die nationale Zentrale, die alle Einsätze leitet und abstimmt;\n- **Unterzentralen**: acht Hafenkapitanate (lučke kapetanije: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik);\n- **Küstenbeobachtungseinheiten**: Außenstellen (ispostave) der Hafenkapitanate;\n- **Einheiten** für die Rettung: See-, Luft- und Landeinheiten.",
			},
			{
				type: "remember",
				level: "B",
				title: "So rufst du Hilfe",
				items: [
					"Telefon MRCC Rijeka: 195",
					"Allgemeine Notrufnummer: 112",
					"UKW-Kanal 16 oder ein DSC-Ruf auf Kanal 70",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die MRCC stimmt die Suche ab, ruft Einheiten und Fahrzeuge in der Nähe zu Hilfe und arbeitet mit den Diensten der Nachbarstaaten zusammen.\n\nDeine Pflicht: Melde jede Gefahr für die Schifffahrt (z. B. einen treibenden Container) und jede **Verschmutzung des Meeres** so schnell wie möglich mit der **genauen Position** und warte auf Anweisungen.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Die MRCC Rijeka rufst du unter **195** an, außerdem funktionieren 112 und UKW-Kanal 16.",
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-018" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-020" },
		],
		cheatSheet: [
			"MRCC Rijeka leitet Suche und Rettung auf See.",
			"Telefon 195, dazu 112 und UKW-Kanal 16.",
			"Unterzentralen: acht Hafenkapitanate.",
			"Gefahren und Verschmutzung mit genauer Position melden.",
		],
		source: "original",
	},
	{
		slug: "pozar",
		area: "sigurnost-prva-pomoc",
		order: 5,
		title: "Brand an Bord",
		summary:
			"Womit du löschst, wie du einen Feuerlöscher richtig benutzt und wann du das Boot verlässt.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Auf einem Boot (brodica) liegen Kraftstoff, Öl, Gas und elektrische Anlagen nah beieinander, deshalb breitet sich ein Feuer schnell aus. Lösche **sofort**, sobald du es bemerkst, mit allem, was du hast, und zuerst mit dem **tragbaren Feuerlöscher**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Löschmittel** können sein:\n\n- **bauartzugelassen**: tragbare Feuerlöscher oder fest eingebaute Anlagen mit **Pulver**, **Schaum** oder **CO2**; für kleine Boote ist meist der **Pulverlöscher** am besten;\n- **improvisiert**: Sand, eine Decke oder ein nasses Tuch, mit dem du die Flammen abdeckst.\n\nAuf dem Feuerlöscher steht, für welche Brandarten er gedacht ist und bis wann er gültig ist. Ist das Datum abgelaufen, bring den Feuerlöscher zur Wartung.",
			},
			{
				type: "example",
				level: "B",
				title: "So löschst du",
				markdown:
					"1. Stell den Motor ab und schließ die Kraftstoff- und Gaszufuhr.\n2. Dreh das Boot so, dass der Wind Flammen und Rauch von den Personen wegträgt.\n3. Richte den Strahl des Feuerlöschers auf den **Fuß der Flammen**, nicht auf die Spitze.\n4. Brennt der Maschinenraum, öffne die Luke nicht weit, denn du führst Luft zu. Lösche durch die Löschöffnung, falls das Boot eine hat.\n5. Gelingt es nicht: Rettungswesten anlegen, Notsignal geben und das Boot auf Anweisung des Skippers (voditelj) verlassen.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fire-wind",
				caption:
					"Dreh das Boot so, dass der Wind den Rauch von den Personen wegträgt, und sieh, wohin der Strahl geht.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Brennenden Kraftstoff oder brennendes Öl **löschst du nicht mit Wasser**: Wasser verteilt sie, und das Feuer breitet sich aus. Elektrische Anlagen löschst du nicht mit Wasser, solange sie unter Spannung stehen.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Sofort löschen, zuerst mit dem tragbaren Feuerlöscher.",
					"Für ein kleines Boot ist meist der Pulverlöscher am besten.",
					"Strahl auf den Fuß der Flammen.",
					"Kraftstoff und Strom nie mit Wasser löschen.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-022" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-024" },
		],
		cheatSheet: [
			"Sofort löschen, mit dem tragbaren Feuerlöscher.",
			"Löschmittel: Pulver, Schaum, CO2; improvisiert Sand und Decke.",
			"Motor aus, Kraftstoff zu, Flammen windab, weg von den Personen.",
			"Strahl auf den Fuß der Flammen; Kraftstoff nie mit Wasser löschen.",
			"Abgelaufener Feuerlöscher: Wartung.",
		],
		source: "original",
	},
	{
		slug: "prodor-nasukavanje-sudar",
		area: "sigurnost-prva-pomoc",
		order: 6,
		title: "Wassereinbruch, Grundberührung und Zusammenstoß",
		summary:
			"Was du tust, wenn Wasser eindringt, wenn du auf Grund läufst und wenn du mit einem anderen Fahrzeug zusammenstößt.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Wassereinbruch:** Schöpf das Wasser mit allen Mitteln aus (Pumpe, Eimer) und versuch, das Loch vorläufig zu schließen (Stopfen, Lappen, Kissen). Prüf, ob Ventile und Öffnungen, durch die Wasser eindringt, offen sind.\n\nKannst du das Boot (brodica) nicht retten, bring es aus dem Fahrwasser und versuch, es auf **geeignetem Grund auflaufen zu lassen**, aber achte vor allem auf die Menschen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Grundberührung:** Versuch nicht sofort, mit Vollgas rückwärts freizukommen, denn du kannst größeren Schaden anrichten. Stell zuerst fest:\n\n- wie der Grund beschaffen ist (Sand, Fels);\n- wie groß der Schaden ist und wie viel vom Rumpf auf Grund liegt;\n- ob Wasser ins Boot eindringt.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zusammenstoß:** Du darfst die Stelle nicht verlassen, bevor du festgestellt hast, dass die Menschen auf dem anderen Fahrzeug in Sicherheit sind. Ist dein Boot weniger beschädigt, hilfst du dem anderen. Zuerst werden **Menschen** gerettet, dann Sachwerte. Du musst unbedingt **Angaben austauschen**.\n\nFür die Rettung von Menschen **steht keine Vergütung zu**. Für die Rettung von Sachwerten steht eine **angemessene Vergütung** zu, höchstens bis zum Wert der geretteten Sachwerte.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Das **Verlassen des Bootes** ordnet der Skipper (voditelj) an, und zwar erst, wenn alles versucht wurde. Davor ziehen alle Rettungswesten an, es wird ein Notsignal gegeben, und man nimmt mit, was schwimmt und was sich tragen lässt. Melde ein Vorkommnis oder einen Seeunfall (nezgoda ili nesreća) danach dem Hafenkapitanat (lučka kapetanija).",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Wassereinbruch: Wasser ausschöpfen, Öffnung schließen.",
					"Grundberührung: zuerst Grund, Schaden und Wassereinbruch prüfen.",
					"Zusammenstoß: nicht wegfahren, helfen, Angaben austauschen.",
					"Menschen zuerst, Sachwerte danach. Für Menschen gibt es keine Vergütung.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-025" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-028" },
		],
		cheatSheet: [
			"Wassereinbruch: Wasser ausschöpfen, Loch schließen.",
			"Sinkendes Boot: aus dem Fahrwasser bringen und auf geeignetem Grund auflaufen lassen.",
			"Grundberührung: Grund, Schaden und Wassereinbruch prüfen.",
			"Zusammenstoß: bleiben, helfen, Angaben austauschen.",
			"Rettung von Menschen ohne Vergütung, von Sachwerten gegen angemessene Vergütung.",
		],
		source: "original",
	},
	{
		slug: "prezivljavanje-u-moru",
		area: "sigurnost-prva-pomoc",
		order: 7,
		title: "Überleben im Meer",
		summary: "Wie du Wärme und Kraft bewahrst, wenn du im Wasser landest.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Das Meer kühlt den Körper viel schneller als Luft derselben Temperatur. Im Wasser kämpfst du deshalb um zwei Dinge: **oben zu bleiben** und **keine Wärme zu verlieren**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Was du tun sollst:\n\n- **zieh sofort die Rettungsweste an** und blas sie auf;\n- atme in den ersten Momenten im kalten Wasser langsam und gerate nicht in Panik;\n- **zieh die Kleidung nicht aus**, denn auch nasse Kleidung hält Wärme; bedecke den Kopf, wenn du kannst;\n- **schwimm nicht ziellos**: Bewegung verbraucht Kraft und kühlt den Körper aus;\n- halte dich an allem fest, was schwimmt; schwimmt das Boot (brodica), bleib bei ihm, denn so wirst du leichter gesehen;\n- nimm eine Haltung ein, die Wärme spart: zieh die Knie an die Brust und kreuze die Arme vor der Brust;\n- in einer Gruppe drängen sich alle eng aneinander.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Unterkühlung (Hypothermie) kommt schrittweise: Zittern, dann Verwirrtheit und Schläfrigkeit. Deshalb sind die Rettungsweste und ein schneller Hilferuf wichtiger als alles andere.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Rettungsweste sofort anziehen.",
					"Die Kleidung bleibt an, der Kopf bedeckt.",
					"Beweg dich so wenig wie möglich und zieh dich zusammen; in einer Gruppe drängen sich alle aneinander.",
					"Bleib beim Boot, wenn es schwimmt.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-030" },
		],
		cheatSheet: [
			"Rettungsweste sofort.",
			"Kleidung anlassen, Kopf bedecken.",
			"Nicht ziellos schwimmen, Wärme bewahren.",
			"Knie an die Brust; in einer Gruppe eng zusammenrücken.",
			"Beim schwimmenden Boot bleiben.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-osnove",
		area: "sigurnost-prva-pomoc",
		order: 8,
		title: "Erste Hilfe an Bord: die Grundlagen",
		summary:
			"Woher auf einem Boot Verletzungen drohen, was im Kasten sein muss und wann du die Erste-Hilfe-Prüfung nicht ablegst.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Zuerst die gute Nachricht: Wenn du einen **Führerschein** hast (oder einen anderen Nachweis über abgelegte Erste Hilfe), musst du die Erste Hilfe in der Prüfung für B **nicht ablegen** (siehe die Lektion So kommst du zum Befähigungsnachweis).\n\nAn Bord eines Bootes (brodica) brauchst du das Wissen trotzdem, denn Hilfe ist weit weg.",
			},
			{
				type: "table",
				level: "B",
				caption: "Quellen von Verletzungen an Bord",
				columns: ["Art", "Beispiele"],
				rows: [
					["Thermisch", "heißer Auspuffkrümmer des Motors, Feuer, Sonne"],
					[
						"Mechanisch",
						"Stürze auf nassem Deck, Stöße gegen Ausrüstung, Finger in einer Leine oder im Propeller",
					],
					["Chemisch", "Batteriesäure, Verbrennungsgase, Kraftstoff"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ein **Erste-Hilfe-Kasten** muss in den Fahrtgebieten (područja plovidbe) an Bord sein, die die Lektion Pflichtausrüstung eines Bootes nennt; in I und II ist es ein Erste-Hilfe-Schrank. Bewahre ihn trocken auf, an einem Ort, den alle kennen. Prüfe die Haltbarkeitsdaten und ergänze, was du verbraucht hast.\n\nIm Notfall ruf **112** an oder, auf See, die **MRCC unter 195** und UKW-Kanal 16. Für ärztlichen Rat per Funk gibt es den Ruf PAN PAN MEDICO.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Der Führerschein befreit dich von der Erste-Hilfe-Prüfung.",
					"Verletzungen: thermisch, mechanisch, chemisch.",
					"Erste-Hilfe-Kasten: trocken, griffbereit, mit gültigen Haltbarkeitsdaten.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-032" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-033" },
		],
		cheatSheet: [
			"Führerschein = Nachweis über Erste Hilfe für die Prüfung.",
			"Quellen von Verletzungen: thermisch, mechanisch, chemisch.",
			"Erste-Hilfe-Kasten ab IIIc.",
			"Im Notfall: 112, auf See 195 und UKW 16.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-postupci",
		area: "sigurnost-prva-pomoc",
		order: 9,
		title: "Erste Hilfe: Wiederbelebung, Unterkühlung und Hitze",
		summary:
			"Die wichtigsten Maßnahmen, wenn jemand nicht atmet, auskühlt oder von der Hitze getroffen wird.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Die Person reagiert nicht.** Prüfe, ob der Ort sicher ist, sprich sie laut an und schüttle sie sanft an den Schultern. Reagiert sie nicht, ruf sofort **112** an (auf See 195) oder lass jemand anderen das tun. Dann leg ihren Kopf in den Nacken, heb das Kinn an und schau, hör und fühl höchstens 10 Sekunden, ob sie normal atmet.\n\n- **Atmet normal**: dreh sie in die **stabile Seitenlage** und beobachte sie ständig.\n- **Atmet nicht normal**: beginne sofort mit der **Wiederbelebung**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "first-aid-flow",
				caption: "Tippe auf Ja oder Nein und geh den Ablauf durch.",
			},
			{
				type: "example",
				level: "B",
				title: "Wiederbelebung einer erwachsenen Person",
				markdown:
					"1. Hände auf die Mitte der Brust, Ellbogen gestreckt.\n2. **30 Herzdruckmassagen**, schnell und kräftig (etwa 100 bis 120 pro Minute, 5 bis 6 cm tief).\n3. **2 Beatmungen** von Mund zu Mund.\n4. Wiederhole 30 : 2, bis Hilfe eintrifft oder die Person wieder atmet.\n\nBei Ertrinken gib zuerst **5 Beatmungen**, dann weiter 30 : 2. Ist ein automatisierter externer Defibrillator (AED) in der Nähe, schalte ihn ein und folge den Sprachanweisungen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Unterkühlung (Hypothermie):** Bring die Person aus dem Wind und aus dem Wasser, vorsichtig und ohne ruckartige Bewegungen. Zieh die nasse Kleidung aus, wickle sie in Decken oder eine Rettungsfolie und bedecke den Kopf. Ist sie bei Bewusstsein und kann schlucken, gib ihr ein warmes, süßes Getränk.\n\n**Erfrierungen:** Wärme die betroffenen Stellen langsam auf, reibe die Haut nicht und halte sie nicht an ein starkes Feuer.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Hitze:** Bei Sonnenstich und Hitzschlag ruf sofort 112 (auf See auch 195). Bring die Person in den Schatten und kühle sie mit nassen Handtüchern oder Meerwasser auf der Haut, bis Hilfe kommt.\n\n**Verbrennungen:** Kühle sie lange mit lauwarmem bis kaltem Wasser, nicht mit Eis, und decke sie mit sauberer Gaze ab. **Batteriesäure** auf der Haut oder im Auge: mit viel Wasser spülen.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Gib einer unterkühlten Person keinen Alkohol und reibe ihr Arme und Beine nicht. Das ist eine Zusammenfassung dessen, was du für die Prüfung brauchst.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Reagiert nicht, atmet aber: stabile Seitenlage.",
					"Atmet nicht: 112 und Wiederbelebung mit 30 Herzdruckmassagen : 2 Beatmungen.",
					"Ertrinken: zuerst 5 Beatmungen.",
					"Unterkühlung: trocken, warm, kein Alkohol, kein Reiben.",
					"Hitze: Schatten, Kühlen, Flüssigkeit.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-034" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-036" },
		],
		cheatSheet: [
			"Atmet nicht normal: 112 und 30 Herzdruckmassagen : 2 Beatmungen.",
			"Ertrinken: zuerst 5 Beatmungen.",
			"Atmet, aber bewusstlos: stabile Seitenlage.",
			"Unterkühlung: Nasses ausziehen, einwickeln, kein Alkohol.",
			"Hitzschlag: sofort 112, Schatten, Kühlen.",
		],
		source: "original",
	},
];

export default lessons;
