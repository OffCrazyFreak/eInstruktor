import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-i-sektori-svjetala",
		area: "svjetla-znakovi",
		order: 1,
		title: "Arten von Lichtern und ihre Sektoren",
		summary:
			"Welche Lichter es gibt, welche Farbe sie haben und wohin sie leuchten.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Nachts siehst du den Rumpf eines anderen Fahrzeugs nicht, du siehst nur seine Lichter (svjetla). Aus ihnen musst du drei Dinge ablesen: **was** das Fahrzeug ist, **wohin** es fährt und **ob du etwas tun musst**.\n\nLichter werden von Sonnenuntergang bis Sonnenaufgang eingeschaltet. Sie brennen auch tagsüber, wenn die Sicht schlecht ist, zum Beispiel bei Nebel oder starkem Regen.",
			},
			{
				type: "table",
				level: "common",
				caption: "Grundlegende Lichter",
				columns: ["Licht", "Farbe", "Sektor", "Wohin es leuchtet"],
				rows: [
					[
						"Topplicht (jarbolno svjetlo)",
						"weiß",
						"225°",
						"nach vorn und zu den Seiten, bis etwas achterlicher als querab (iza poprečnice)",
					],
					[
						"Seitenlicht Steuerbord (bočno desno)",
						"grün",
						"112,5°",
						"von vorn nach Steuerbord (desni bok), bis etwas achterlicher als querab",
					],
					[
						"Seitenlicht Backbord (bočno lijevo)",
						"rot",
						"112,5°",
						"von vorn nach Backbord (lijevi bok), bis etwas achterlicher als querab",
					],
					["Hecklicht (krmeno svjetlo)", "weiß", "135°", "nach hinten"],
					[
						"Schlepplicht (žuto svjetlo za tegljenje)",
						"gelb",
						"135°",
						"nach hinten, über dem Hecklicht",
					],
					[
						"Rundumlicht (kružno svjetlo)",
						"weiß, rot, grün oder gelb",
						"360°",
						"in alle Richtungen",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Dreh dich um das Fahrzeug und schau, welche Lichter du aus welcher Richtung siehst.",
				props: { focus: "sectors", vessel: "power-12-50m" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Zusammen ergeben diese Lichter einen vollen Kreis, sodass du aus jeder Richtung mindestens ein Licht siehst.\n\nDie Grenze liegt 22,5° achterlicher als querab (die Querab-Linie ist die Linie im rechten Winkel zur Längsachse des Fahrzeugs, genau seitlich). Hinter dieser Grenze siehst du nur das Hecklicht.",
			},
			{
				type: "remember",
				level: "common",
				title: "Merke dir",
				items: [
					"Steuerbord ist grün, Backbord ist rot.",
					"Du siehst beide Seitenlichter zusammen: Das Fahrzeug fährt direkt auf dich zu.",
					"Du siehst nur das weiße Hecklicht: Du schaust von achtern auf das Fahrzeug, es entfernt sich von dir oder du holst es ein.",
					"Gelb über dem Hecklicht: Das Fahrzeug schleppt etwas.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-006",
			},
			{
				type: "table",
				level: "B",
				caption: "Mindesttragweite der Lichter in Seemeilen (nautička milja)",
				columns: [
					"Länge des Fahrzeugs",
					"Topplicht",
					"Seitenlichter",
					"Hecklicht",
					"Rundumlicht",
				],
				rows: [
					["50 m und mehr", "6", "3", "3", "3"],
					["12 bis 50 m", "5 (3, wenn kürzer als 20 m)", "2", "2", "2"],
					["kürzer als 12 m", "2", "1", "2", "2"],
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-007",
			},
		],
		cheatSheet: [
			"Topplicht weiß 225°, Hecklicht weiß 135°, Seitenlichter je 112,5°.",
			"Steuerbord grün, Backbord rot.",
			"Lichter brennen von Sonnenuntergang bis Sonnenaufgang und bei verminderter Sicht.",
			"Das gelbe Schlepplicht steht über dem Hecklicht.",
		],
		source: "original",
	},
	{
		slug: "svjetla-motornih-plovila",
		area: "svjetla-znakovi",
		order: 2,
		title: "Lichter von Maschinenfahrzeugen",
		summary: "Welche Lichter ein Maschinenfahrzeug je nach Länge führt.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ein Maschinenfahrzeug ist jedes Fahrzeug, das ein Motor antreibt. Ein Segelfahrzeug mit laufender Maschine ist ebenfalls ein Maschinenfahrzeug, auch wenn die Segel gesetzt sind (siehe Lektion „Segelfahrzeuge und Ruderboote“).\n\nJe länger das Fahrzeug ist, desto mehr Lichter hat es.",
			},
			{
				type: "table",
				level: "common",
				caption: "Maschinenfahrzeuge in Fahrt (u plovidbi)",
				columns: ["Fahrzeug", "Lichter"],
				rows: [
					[
						"Kürzer als 7 m und nicht schneller als 7 kn",
						"weißes Rundumlicht (kružno svjetlo); Seitenlichter (bočna svjetla), wenn möglich",
					],
					[
						"Kürzer als 12 m",
						"Seitenlichter und weißes Rundumlicht (oder Topplicht (jarbolno svjetlo), Seitenlichter und Hecklicht (krmeno svjetlo))",
					],
					["12 bis 50 m", "Topplicht, Seitenlichter und Hecklicht"],
					[
						"50 m und mehr",
						"zwei Topplichter (das hintere höher), Seitenlichter und Hecklicht",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Ändere die Länge des Fahrzeugs und vergleiche die Lichter von vorn, von der Seite und von achtern.",
				props: { focus: "power-driven", vessel: "power-over-50m" },
			},
			{
				type: "example",
				level: "common",
				title: "Was du aus welcher Richtung siehst",
				markdown:
					"Von vorn: Topplicht, rot und grün.\n\nVon der Steuerbordseite: Topplicht und grün.\n\nVon der Backbordseite: Topplicht und rot.\n\nVon achtern: nur das Hecklicht.",
			},
			{
				type: "text",
				level: "A",
				markdown:
					"Mit der Kategorie A fährst du ein Boot (brodica) bis 7 m und 15 kW. Wenn dein Boot schneller als 7 kn fahren kann, und mit so einem Motor kann es das meistens, reicht ein weißes Rundumlicht allein nicht aus. Du brauchst auch die Seitenlichter.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Ein weißes Topplicht bedeutet Maschine.",
					"Bis 12 m darfst du Topplicht und Hecklicht durch ein einziges weißes Rundumlicht ersetzen.",
					"Über 50 m zwei Topplichter: Stehen sie genau übereinander, fährt das Schiff direkt auf dich zu.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-010",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ein Luftkissenfahrzeug (lebdjelica), das ohne Wasserverdrängung fährt (über dem Wasser), zeigt zusätzlich zu den Lichtern eines Maschinenfahrzeugs ein **gelbes Funkellicht (bljeskajuće svjetlo) als Rundumlicht**.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-015",
			},
		],
		cheatSheet: [
			"Unter 7 m und bis 7 kn: weißes Rundumlicht.",
			"Unter 12 m: Seitenlichter und weißes Rundumlicht.",
			"12 bis 50 m: Topplicht, Seitenlichter, Hecklicht.",
			"Über 50 m: zwei Topplichter, das hintere höher.",
		],
		source: "original",
	},
	{
		slug: "svjetla-jedrilica-i-vesla",
		area: "svjetla-znakovi",
		order: 3,
		title: "Segelfahrzeuge und Ruderboote",
		summary:
			"Lichter von Segelfahrzeugen, die Dreifarbenlaterne und was ein Segelfahrzeug mit Maschine ist.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ein Segelfahrzeug, das nur unter Segeln fährt, **führt kein weißes Topplicht (jarbolno svjetlo)**. Seine Lichter stehen in der Tabelle unten.\n\nDie **Dreifarbenlaterne (trobojna svjetiljka)** oben im Mast fasst die Seitenlichter (bočna svjetla) und das Hecklicht (krmeno svjetlo) in einem Licht zusammen. So ist sie über die Wellen besser zu sehen. Solange die Dreifarbenlaterne brennt, dürfen die anderen Seitenlichter und das Hecklicht nicht brennen.",
			},
			{
				type: "table",
				level: "common",
				caption: "Segelfahrzeuge und Ruder",
				columns: ["Fahrzeug", "Lichter"],
				rows: [
					["Segelfahrzeug beliebiger Länge", "Seitenlichter und Hecklicht"],
					[
						"Segelfahrzeug kürzer als 20 m",
						"Seitenlichter und Hecklicht oder Dreifarbenlaterne oben im Mast",
					],
					[
						"Segelfahrzeug, zusätzlich nach Wunsch",
						"rotes über grünem Rundumlicht oben im Mast (nicht zusammen mit der Dreifarbenlaterne)",
					],
					[
						"Segelfahrzeug kürzer als 7 m",
						"Seitenlichter und Hecklicht, wenn möglich; sonst eine weiße Laterne bereithalten",
					],
					[
						"Ruderboot",
						"wie ein Segelfahrzeug oder eine weiße Laterne bereithalten",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Vergleiche ein Segelfahrzeug unter Segeln mit einem Segelfahrzeug mit Maschine.",
				props: { focus: "sailing", vessel: "sailing-under-20m" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Wenn ein Segelfahrzeug die Maschine startet, wird es zum **Maschinenfahrzeug**. Es zeigt das Topplicht, und tagsüber setzt es einen schwarzen Kegel mit der Spitze nach unten. Es verliert auch den Vorrang (prednost), den ein Segelfahrzeug gegenüber Maschinenfahrzeugen hat.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Segelfahrzeug unter Segeln: kein weißes Topplicht.",
					"Dreifarbenlaterne: nur bis 20 m und ohne die anderen Seitenlichter und das Hecklicht.",
					"Segelfahrzeug mit laufender Maschine = Maschinenfahrzeug.",
					"Ruderboot: Lichter eines Segelfahrzeugs oder weiße Laterne bereithalten.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-021",
			},
		],
		cheatSheet: [
			"Segelfahrzeug unter Segeln: Seitenlichter und Hecklicht, kein Topplicht.",
			"Unter 20 m darf es die Dreifarbenlaterne oben im Mast führen.",
			"Mit Maschine: Lichter eines Maschinenfahrzeugs und Kegel mit der Spitze nach unten.",
			"Ruderboote und kleine Segelfahrzeuge: Lichter eines Segelfahrzeugs oder weiße Laterne bereithalten.",
		],
		source: "original",
	},
	{
		slug: "svjetla-posebnih-plovila",
		area: "svjetla-znakovi",
		order: 4,
		title:
			"Fischende Fahrzeuge, Schlepper, Fahrzeuge vor Anker und besondere Fahrzeuge",
		summary:
			"Rundumlichter übereinander, die dir sagen, was das Fahrzeug macht.",
		level: "common",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Fahrzeuge, die etwas arbeiten oder in Not sind, führen **Rundumlichter (kružna svjetla) übereinander**. Du liest sie von oben nach unten.\n\nWenn so ein Fahrzeug Fahrt durchs Wasser macht, zeigt es zusätzlich die normalen Lichter: Seitenlichter (bočna svjetla) und Hecklicht (krmeno svjetlo), manche auch das Topplicht (jarbolno svjetlo).",
			},
			{
				type: "table",
				level: "common",
				caption: "Rundumlichter, von oben nach unten",
				columns: ["Fahrzeug", "Lichter"],
				rows: [
					[
						"Vor Anker (usidreno)",
						"weiß vorn; ab 50 m ein weiteres weißes achtern, tiefer",
					],
					["Manövrierunfähig (nesposobno za manevar)", "rot, rot"],
					[
						"Auf Grund (nasukano)",
						"Ankerlichter (svjetla sidrenja) und rot, rot",
					],
					[
						"Manövrierbehindert (ograničene sposobnosti manevriranja)",
						"rot, weiß, rot",
					],
					["Tiefgangbehindert (ograničeno gazom)", "rot, rot, rot"],
					["Trawler (koćar)", "grün, weiß"],
					["Andere Fischerei", "rot, weiß"],
					["Lotsenfahrzeug (peljarski brod) im Dienst", "weiß, rot"],
					["Minenräumen", "drei grüne (Mastspitze und zwei an den Seiten)"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Wähle den Zustand des Fahrzeugs und sieh dir seine Lichter bei Nacht an.",
				props: { focus: "special", vessel: "trawler" },
			},
			{
				type: "remember",
				level: "common",
				title: "Kleine Eselsbrücken",
				items: [
					"Weiß oben, rot unten: Lotsenfahrzeug.",
					"Rot oben, weiß unten: fischendes Fahrzeug.",
					"Grün oben, weiß unten: Trawler.",
					"Zwei rote: kann nicht ausweichen. Drei rote: großer Tiefgang.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Ein **Schlepper** führt zwei Topplichter übereinander, drei, wenn der Anhang länger als 200 m ist. Dazu kommen Seitenlichter, Hecklicht und das gelbe Schlepplicht (žuto svjetlo za tegljenje, siehe Lektion „Arten von Lichtern und ihre Sektoren“). Das geschleppte Objekt führt Seitenlichter und Hecklicht.\n\nEin Schiff von 100 m und mehr muss vor Anker auch die Arbeitslichter an Deck einschalten.",
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Schlepper bei Nacht: Wechsle die Länge des Anhangs und sieh, wie viele Topplichter es sind.",
				props: { vessel: "towing", tow: "long", view: "bow", focus: "special" },
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-026",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Nähere dich einem Fahrzeug beim Minenräumen nicht auf weniger als **1000 m**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Fahrzeuge kürzer als 12 m müssen die Lichter für manövrierunfähige und manövrierbehinderte Fahrzeuge nicht führen. Eine Ausnahme sind Taucherarbeiten: Ein Fahrzeug bei Taucherarbeiten muss zeigen, dass du es umfahren musst.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-030",
			},
		],
		cheatSheet: [
			"Anker: weißes Rundumlicht, ab 50 m zwei.",
			"Zwei rote: manövrierunfähig; zusammen mit den Ankerlichtern: auf Grund.",
			"Rot, weiß, rot: manövrierbehindert. Drei rote: tiefgangbehindert.",
			"Grün-weiß Trawler, rot-weiß fischendes Fahrzeug, weiß-rot Lotsenfahrzeug.",
			"Schlepper: zwei Topplichter (drei über 200 m) und gelb über dem Hecklicht.",
		],
		source: "original",
	},
	{
		slug: "dnevni-znakovi",
		area: "svjetla-znakovi",
		order: 5,
		title: "Tagsignale",
		summary: "Schwarze Körper, die tagsüber die besonderen Lichter ersetzen.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Tagsüber sind Lichter schlecht zu sehen, darum zeigen Fahrzeuge **schwarze Körper**: Ball (kugla), Kegel (stožac), Zylinder (valjak) und Rhombus (dvostruki stožac). Sie werden dort gesetzt, wo man sie am besten sieht, meistens im Mast.\n\nDie meisten Signale folgen den Nachtlichtern. Wo nachts ein rotes Licht brennt, hängt tagsüber oft ein Ball.",
			},
			{
				type: "visual",
				level: "common",
				visual: "day-shapes",
				caption:
					"Stelle die Signale für den vorgegebenen Zustand des Fahrzeugs am Mast zusammen.",
				props: { mode: "builder" },
			},
			{
				type: "table",
				level: "common",
				caption: "Tagsignale",
				columns: ["Zustand des Fahrzeugs", "Signal"],
				rows: [
					["Vor Anker (usidreno)", "ein Ball im vorderen Teil des Fahrzeugs"],
					["Manövrierunfähig", "zwei Bälle übereinander"],
					["Auf Grund (nasukano)", "drei Bälle übereinander"],
					[
						"Manövrierbehindert",
						"Ball, Rhombus (zwei Kegel, Basis an Basis), Ball",
					],
					["Tiefgangbehindert", "Zylinder"],
					["Fischerei", "zwei Kegel, Spitze an Spitze"],
					[
						"Segelfahrzeug mit laufender Maschine",
						"Kegel mit der Spitze nach unten",
					],
					[
						"Schleppen, Anhang länger als 200 m",
						"Rhombus, am Schlepper und am Anhang",
					],
					["Minenräumen", "drei Bälle (Mastspitze und zwei an den Seiten)"],
					[
						"Lotsenfahrzeug (peljarski brod)",
						"Flagge H (weiß-rot) aus dem Internationalen Signalbuch",
					],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Die Flagge H auf einem Lotsenfahrzeug verlangt nicht die KVR (COLREG), sondern die kroatische Verordnung über die Seelotsung, Pravilnik o pomorskom peljarenju (NN 52/25, Art. 17 Abs. 1): Ein Lotsenfahrzeug setzt tagsüber die Flagge „H“. Im Internationalen Signalbuch bedeutet H: „Ich habe einen Lotsen an Bord.“",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Bälle zählen die Not: einer Anker, zwei kann nicht ausweichen, drei auf Grund.",
					"Kegel mit der Spitze nach unten: Segelfahrzeug mit Maschine.",
					"Stundenglas (Kegel, Spitzen zusammen): fischendes Fahrzeug.",
					"Zylinder: tiefgangbehindert.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-035",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-037",
			},
		],
		cheatSheet: [
			"Alle Tagsignale sind schwarz.",
			"Ein Ball Anker, zwei Bälle manövrierunfähig, drei Bälle auf Grund.",
			"Kegel mit der Spitze nach unten: Segelfahrzeug mit Maschine.",
			"Kegel Spitze an Spitze: Fischerei; Zylinder: Tiefgang.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-manevru",
		area: "svjetla-znakovi",
		order: 6,
		title: "Schallsignale, wenn sich die Fahrzeuge sehen",
		summary:
			"Kurze und lange Töne für Kursänderung, Rückwärtsfahrt, Überholen und Krümmungen.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Wenn sich die Fahrzeuge sehen, melden sie einander mit der Pfeife (zviždaljka), was sie tun. Ein **kurzer Ton** (kratki signal) dauert etwa 1 Sekunde, ein **langer Ton** (dugi signal) 4 bis 6 Sekunden.",
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Höre dir jedes Signal an und rate, was es bedeutet.",
				props: { set: "manoeuvre" },
			},
			{
				type: "table",
				level: "common",
				caption: "Signale beim Manövrieren",
				columns: ["Signal", "Bedeutung"],
				rows: [
					[
						"1 kurzer Ton",
						"Ich ändere meinen Kurs nach Steuerbord (desni bok)",
					],
					["2 kurze Töne", "Ich ändere meinen Kurs nach Backbord (lijevi bok)"],
					["3 kurze Töne", "Ich arbeite rückwärts"],
					[
						"5 oder mehr kurze Töne",
						"Ich verstehe deine Absicht nicht, pass auf",
					],
					[
						"1 langer Ton",
						"Ich komme hinter einer Krümmung oder einem Kap hervor; die Antwort ist ebenfalls 1 langer Ton",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Im engen Fahrwasser (uski kanal) muss das Überholen (pretjecanje) abgesprochen werden. Das Fahrzeug achtern fragt, das Fahrzeug davor antwortet:\n\n- 2 lange Töne und 1 kurzer Ton: Ich will dich an deiner Steuerbordseite überholen.\n- 2 lange Töne und 2 kurze Töne: Ich will dich an deiner Backbordseite überholen.\n- lang, kurz, lang, kurz: Ich bin einverstanden.\n\nOhne Zustimmung überholst du nicht. Neben der Pfeife kannst du dich auch über UKW absprechen.",
			},
			{
				type: "visual",
				level: "common",
				visual: "manoeuvre-signals",
				caption:
					"Wähle, was das Fahrzeug achtern fragt und wie das Fahrzeug davor antwortet.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Die Zahl der kurzen Töne: einer Steuerbord, zwei Backbord, drei rückwärts.",
					"Fünf kurze Töne bedeuten Zweifel und Warnung.",
					"Ein langer Ton bei Krümmungen und Kaps.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-041",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-042",
			},
		],
		cheatSheet: [
			"Kurz etwa 1 s, lang 4 bis 6 s.",
			"1 kurzer Ton Steuerbord, 2 kurze Töne Backbord, 3 kurze Töne rückwärts.",
			"5 kurze Töne: Ich verstehe nicht, Vorsicht.",
			"Überholen im engen Fahrwasser: 2 lange Töne + 1 oder 2 kurze Töne; Zustimmung lang-kurz-lang-kurz.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		order: 7,
		title: "Schallsignale bei Nebel",
		summary:
			"Wie du dich meldest, wenn du nichts siehst, und wie du die anderen erkennst.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Bei Nebel sehen sich die Fahrzeuge nicht, darum melden sie sich mit Schall. Die Signale werden in Abständen von **höchstens 2 Minuten** wiederholt. Fahrzeuge vor Anker (usidreno) und auf Grund (nasukano) läuten die Glocke (zvono) mindestens **einmal pro Minute**.",
			},
			{
				type: "table",
				level: "common",
				caption: "Signale bei verminderter Sicht (smanjena vidljivost)",
				columns: ["Fahrzeug", "Signal"],
				rows: [
					["Maschinenfahrzeug, macht Fahrt durchs Wasser", "1 langer Ton"],
					["Maschinenfahrzeug, in Fahrt, steht aber still", "2 lange Töne"],
					[
						"Segelfahrzeug, fischendes Fahrzeug, Schlepper, manövrierunfähiges, manövrierbehindertes oder tiefgangbehindertes Fahrzeug",
						"1 langer Ton und 2 kurze Töne",
					],
					[
						"Vor Anker",
						"schnelles Läuten der Glocke etwa 5 s; ab 100 m zusätzlich Gong achtern",
					],
					["Auf Grund", "3 Glockenschläge, Läuten, 3 Glockenschläge"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Signale bei Nebel: Wer meldet sich?",
				props: { set: "fog" },
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Der lange Ton bei Nebel dauert **4 bis 6 Sekunden**, genau wie beim Manövrieren.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Ein langer Ton: Maschinenfahrzeug, das Fahrt macht.",
					"Zwei lange Töne: Maschinenfahrzeug, das stillsteht.",
					"Ein langer und zwei kurze Töne: Fahrzeug, das nur schwer ausweichen kann.",
					"Glocke: Anker. Drei Schläge davor und danach: auf Grund.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-047",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ein Fahrzeug von 12 m und mehr muss eine Pfeife (Sirene) haben, ab 20 m auch eine Glocke und ab 100 m auch einen Gong. Ein Fahrzeug kürzer als 12 m muss die vorgeschriebenen Signale nicht geben, muss aber ein anderes wirksames Schallsignal geben, in Abständen von höchstens 2 Minuten.\n\nEin geschlepptes Objekt mit Besatzung meldet sich mit 1 langen und 3 kurzen Tönen, gleich nach dem Signal des Schleppers. Ein Lotsenfahrzeug darf zusätzlich zu seinem Signal 4 kurze Töne als Erkennungszeichen geben.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-050",
			},
		],
		cheatSheet: [
			"Signal in Abständen bis 2 Minuten, Anker mindestens einmal pro Minute.",
			"1 langer Ton bei Fahrt, 2 lange Töne bei Stillstand.",
			"Lang und 2 kurze: Segelfahrzeug, fischendes Fahrzeug, Schlepper, behinderte Fahrzeuge.",
			"Glocke 5 s: Anker; drei Schläge davor und danach: auf Grund.",
		],
		source: "original",
	},
];

export default lessons;
