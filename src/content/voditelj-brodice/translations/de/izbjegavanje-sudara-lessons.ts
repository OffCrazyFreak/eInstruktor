import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "osmatranje-i-rizik-sudara",
		area: "izbjegavanje-sudara",
		order: 1,
		title: "Ausguck und Kollisionsgefahr",
		summary: "Wie du Gefahr rechtzeitig bemerkst und richtig reagierst.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Die Regeln zur Verhütung von Zusammenstößen auf See (KVR, COLREG) gelten für alle Fahrzeuge auf See, vom Tretboot bis zum Tanker. Bevor sich die Frage stellt, wer Vorrang hat, gelten drei Grundpflichten: **halte Ausguck** (osmatranje), **fahre mit sicherer Geschwindigkeit** (sigurna brzina) und **beurteile, ob Kollisionsgefahr besteht** (rizik sudara).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Ausguck halten** heißt, ständig um dich herum zu schauen und zu hören und alles zu nutzen, was du hast (Radar, UKW-Funk). Die meisten Zusammenstöße kleiner Fahrzeuge passieren, weil jemand einfach nicht geschaut hat.\n\n**Sichere Geschwindigkeit** ist eine, bei der du rechtzeitig abdrehen oder anhalten kannst. Sie hängt von Sicht, Verkehr, Wind, Seegang und deinem Fahrzeug ab. Es gibt keine einzelne Zahl, die immer gilt.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Beobachte die Peilung zum anderen Fahrzeug: Ändert sie sich nicht, führen die Kurse zum selben Punkt.",
				props: { focus: "constant-bearing" },
			},
			{
				type: "remember",
				level: "common",
				title: "Woran du Kollisionsgefahr erkennst",
				items: [
					"Die Peilung zum Fahrzeug ändert sich nicht, und es kommt immer näher: Kollisionsgefahr.",
					"Die Seitenpeilung (pramčani kut) nimmt schnell ab: Das Fahrzeug passiert vor deinem Bug (pramac).",
					"Die Seitenpeilung nimmt schnell zu: Das Fahrzeug passiert hinter deinem Heck (krma).",
					"Im Zweifel geh davon aus, dass Kollisionsgefahr besteht.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Wenn du reagierst, dann **rechtzeitig und deutlich**. Dreh so weit ab, dass das andere Fahrzeug die Änderung sofort erkennt. Eine Folge kleiner Kursänderungen verwirrt. Wenn nötig, verringere die Geschwindigkeit oder stoppe.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-001",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-003",
			},
		],
		cheatSheet: [
			"Halte Ausguck mit Sehen, Hören und allen verfügbaren Mitteln.",
			"Die sichere Geschwindigkeit hängt von den Bedingungen ab, sie ist keine feste Zahl.",
			"Die Peilung ändert sich nicht und der Abstand sinkt: Kollisionsgefahr.",
			"Reagiere früh und deutlich, ohne eine Folge kleiner Änderungen.",
		],
		source: "original",
	},
	{
		slug: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		order: 2,
		title: "Entgegengesetzte Kurse",
		summary:
			"Zwei Maschinenfahrzeuge fahren aufeinander zu: Beide drehen nach Steuerbord.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Wenn zwei Maschinenfahrzeuge aufeinander zufahren, Bug auf Bug oder fast so, **drehen beide nach Steuerbord** (udesno). Sie fahren Backbord an Backbord (lijevim bokovima) aneinander vorbei.\n\nBei entgegengesetzten Kursen (susret u protukursu) hat keines Vorrang, beide müssen handeln.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Entgegengesetzte Kurse: Beide drehen nach Steuerbord.",
				props: { situation: "head-on" },
			},
			{
				type: "example",
				level: "common",
				title: "So sieht das nachts aus",
				markdown:
					"Ein großes Schiff kommt auf dich zu: Du siehst beide Seitenlichter (bočna svjetla), rot und grün, und zwei weiße Topplichter (jarbolna svjetla) genau übereinander. Beide Seitenlichter bedeuten, dass das Schiff dir direkt entgegenkommt, also dreh nach Steuerbord.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Entgegengesetzte Kurse = beide nach Steuerbord.",
					"Wenn du nicht weißt, ob die Kurse entgegengesetzt sind oder sich kreuzen, geh von entgegengesetzten Kursen aus.",
					"Die Kursänderung muss für das andere Fahrzeug deutlich zu sehen sein.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-008",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-009",
			},
		],
		cheatSheet: [
			"Bug auf Bug: Beide Maschinenfahrzeuge drehen nach Steuerbord.",
			"Nachts: Du siehst beide Seitenlichter.",
			"Im Zweifel geh von entgegengesetzten Kursen aus.",
		],
		source: "original",
	},
	{
		slug: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		order: 3,
		title: "Kreuzende Kurse",
		summary:
			"Wer ausweicht, wenn sich Kurse kreuzen, und was das Fahrzeug mit Vorrang tut.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Wenn sich die Kurse zweier Maschinenfahrzeuge kreuzen (križanje kurseva), **weicht das Fahrzeug aus, das das andere an seiner Steuerbordseite hat** (desna strana). Das andere Fahrzeug hat Vorrang.\n\nNachts erkennst du das leicht: Siehst du bei einem Fahrzeug auf deiner Steuerbordseite das **rote** (linke) Licht, weichst du aus.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Sieh dir an, wer bei kreuzenden Kursen ausweicht, und wähle dann andere Situationen zum Vergleich.",
				props: { situation: "crossing" },
			},
			{
				type: "table",
				level: "common",
				caption: "Zwei Rollen",
				columns: [
					"Ausweichpflichtiges Fahrzeug (plovilo koje ustupa)",
					"Kurshalter (plovilo s prednošću)",
				],
				rows: [
					[
						"das andere ist an deiner Steuerbordseite",
						"das andere ist an deiner Backbordseite (lijeva strana)",
					],
					["handelt früh und deutlich", "hält Kurs und Geschwindigkeit"],
					[
						"dreht nach Steuerbord ab und fährt hinter dem Heck (krma) des anderen vorbei",
						"beobachtet, was das andere tut",
					],
					[
						"kreuzt nicht vor dem Bug (pramac) des anderen",
						"wenn das andere nicht reagiert: fünf kurze Töne (pet kratkih)",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Vorrang zu haben bedeutet nicht, dass du ein Recht auf einen Zusammenstoß hast. Weicht das andere Fahrzeug nicht aus, gib **fünf kurze** Töne. Reagiert es weiter nicht, darfst auch du manövrieren, und wenn das andere Fahrzeug den Zusammenstoß allein nicht mehr vermeiden kann, **musst** du es. Dreh dann nicht nach Backbord auf das Fahrzeug zu, das an deiner Backbordseite ist.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Das andere an Steuerbord: Du weichst aus.",
					"Du siehst Rot: Du weichst aus. Du siehst Grün: Kurs halten, aber beobachten.",
					"Du weichst aus, indem du nach Steuerbord abdrehst und hinter dem Heck des anderen vorbeifährst.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-015",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-016",
			},
		],
		cheatSheet: [
			"Es weicht das Fahrzeug aus, das das andere an Steuerbord hat.",
			"Das Fahrzeug mit Vorrang hält Kurs und Geschwindigkeit.",
			"Du weichst nach Steuerbord aus, hinter dem Heck des anderen.",
			"Das andere reagiert nicht: fünf kurze Töne, danach weichst auch du aus.",
		],
		source: "original",
	},
	{
		slug: "pretjecanje",
		area: "izbjegavanje-sudara",
		order: 4,
		title: "Überholen",
		summary: "Wer überholt, weicht aus, ohne Ausnahme.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Du überholst (pretjecanje), wenn du dich einem anderen Fahrzeug von hinten näherst, aus einer Richtung von **mehr als 22,5° achterlicher als querab** (iza poprečnice). Nachts siehst du dann nur sein Hecklicht (krmeno svjetlo) und keines der Seitenlichter (bočna svjetla).\n\nDas überholende Fahrzeug (plovilo koje pretječe) **weicht immer aus**, egal ob es ein Maschinenfahrzeug, ein Segelfahrzeug oder etwas Drittes ist.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Überholsektor: achterlicher als querab des anderen Fahrzeugs.",
				props: { situation: "overtaking" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Auf offener See darfst du auf jeder Seite vorbeifahren, aber halte Abstand und **kreuze seinen Kurs nicht vor dem Bug** (pramac), bis du es ganz überholt hast. Du bleibst überholendes Fahrzeug, bis du vorbei und klar bist, auch wenn sich der Winkel inzwischen ändert.\n\nIm engen Fahrwasser (uski kanal) wird das Überholen mit Schallsignalen vereinbart.",
			},
			{
				type: "visual",
				level: "common",
				visual: "overtaking-zone",
				caption:
					"Bewege dein Boot (brodica) um das andere Fahrzeug und führe das Überholen dann zu Ende.",
				props: { mode: "pass" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Wer überholt, weicht aus.",
					"Ein überholendes Segelfahrzeug hat keinen Vorrang.",
					"Kreuze nicht den Kurs des Fahrzeugs, das du überholst.",
					"Im Zweifel geh davon aus, dass du überholst.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-020",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-021",
			},
		],
		cheatSheet: [
			"Überholen: Du näherst dich mehr als 22,5° achterlicher als querab.",
			"Das überholende Fahrzeug weicht immer aus.",
			"Fahr auf einer beliebigen Seite vorbei, kreuze nicht den Bug.",
		],
		source: "original",
	},
	{
		slug: "jedrilice-medusobno",
		area: "izbjegavanje-sudara",
		order: 5,
		title: "Segelfahrzeuge untereinander und gegenüber Maschinenfahrzeugen",
		summary:
			"Die Regeln für Wind von verschiedenen Seiten und für die Luvseite sowie das Verhältnis von Segelfahrzeug und Maschinenfahrzeug.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Für zwei Segelfahrzeuge unter Segeln hängt die Regel davon ab, von welcher Seite sie den Wind bekommen. Die Windseite bestimmst du am Großsegel: Der Wind kommt von der Seite, die dem Großsegel **gegenüberliegt**.",
			},
			{
				type: "table",
				level: "common",
				caption: "Zwei Segelfahrzeuge",
				columns: ["Situation", "Wer weicht aus"],
				rows: [
					[
						"Wind von verschiedenen Seiten",
						"das Fahrzeug, das den Wind von Backbord (s lijeve strane) hat",
					],
					[
						"Wind von derselben Seite",
						"das Fahrzeug auf der Luvseite (privjetrina), näher am Wind",
					],
					[
						"du siehst nicht, von welcher Seite das andere den Wind hat",
						"du, wenn du den Wind von Backbord hast",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Sieh dir an, welches Segelfahrzeug ausweicht, wenn der Wind von verschiedenen Seiten kommt, und vergleiche es mit Segelfahrzeugen, die den Wind von derselben Seite haben.",
				props: { situation: "sail-opposite-tacks" },
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Gleiche Seite: Das Segelfahrzeug, das näher am Wind ist, weicht aus.",
				props: { situation: "sail-same-tack" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Ein Maschinenfahrzeug weicht einem Segelfahrzeug aus**, das unter Segeln fährt. Zwei Ausnahmen: Ein überholendes Segelfahrzeug weicht aus, und im engen Fahrwasser (uski kanal) darf ein Segelfahrzeug kein großes Schiff behindern, das nur im Fahrwasser fahren kann.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Wind von verschiedenen Seiten: Es weicht aus, wer den Wind von Backbord hat.",
					"Gleiche Seite: Es weicht aus, wer auf der Luvseite ist.",
					"Ein Maschinenfahrzeug weicht einem Segelfahrzeug aus, außer das Segelfahrzeug überholt.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-023",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-024",
			},
		],
		cheatSheet: [
			"Wind von verschiedenen Seiten: Es weicht aus, wer den Wind von Backbord hat.",
			"Wind von derselben Seite: Es weicht aus, wer auf der Luvseite ist.",
			"Die Luvseite ist die Seite gegenüber dem Großsegel.",
			"Ein Maschinenfahrzeug weicht einem Segelfahrzeug unter Segeln aus.",
		],
		source: "original",
	},
	{
		slug: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		order: 6,
		title: "Wer wem ausweicht",
		summary:
			"Die Rangfolge der Fahrzeuge: Je schwerer sich ein Fahrzeug bewegen lässt, desto mehr Vorrang hat es.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Wenn sich Fahrzeuge verschiedener Art begegnen, gilt eine einfache Logik: **Es weicht aus, wer sich leichter bewegen kann.** Ein Maschinenfahrzeug ist am wendigsten und weicht deshalb fast allen aus.",
			},
			{
				type: "table",
				level: "common",
				caption: "Vom höchsten Vorrang zum niedrigsten",
				columns: ["Fahrzeug", "Wem es ausweicht"],
				rows: [
					[
						"Manövrierunfähig (nesposobno za manevar), manövrierbehindert (ograničeno u manevriranju)",
						"keinem von diesen auf der Liste",
					],
					["Fischendes Fahrzeug (ribar koji lovi)", "den zwei darüber"],
					["Segelfahrzeug unter Segeln", "den drei darüber"],
					["Maschinenfahrzeug", "allen darüber"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Ein **tiefgangbehindertes** Fahrzeug (ograničeno gazom; drei rote Lichter oder ein Zylinder) darfst du nicht behindern, außer dein eigenes Fahrzeug ist auch manövrierunfähig oder manövrierbehindert.\n\nÜberholen und enges Fahrwasser haben ihre eigenen Regeln, die auch hier gelten: Wer überholt, weicht aus.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Manövrierunfähig und manövrierbehindert stehen oben.",
					"Danach das fischende Fahrzeug, dann das Segelfahrzeug, dann das Maschinenfahrzeug.",
					"Behindere kein tiefgangbehindertes Fahrzeug.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-027",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-029",
			},
		],
		cheatSheet: [
			"Reihenfolge: manövrierunfähig und manövrierbehindert, fischendes Fahrzeug, Segelfahrzeug, Maschinenfahrzeug.",
			"Ein Maschinenfahrzeug weicht allen aus, die über ihm stehen.",
			"Behindere kein tiefgangbehindertes Fahrzeug.",
		],
		source: "original",
	},
	{
		slug: "uski-kanali-i-luke",
		area: "izbjegavanje-sudara",
		order: 7,
		title: "Enge Fahrwasser und Hafeneinfahrten",
		summary:
			"Der rechte Rand des Fahrwassers, große Schiffe und Vorrang beim Auslaufen aus dem Hafen.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Im engen Fahrwasser (uski kanal) halte dich so weit wie sicher möglich am **rechten Rand** (desni rub). Fahrzeuge unter 20 m Länge, Segelfahrzeuge und fischende Fahrzeuge dürfen ein Schiff nicht behindern, das nur innerhalb des Fahrwassers sicher fahren kann.\n\nQuere das Fahrwasser nicht, wenn du dadurch ein solches Schiff behinderst. Ankere nicht im Fahrwasser, wenn es nicht nötig ist.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Enges Fahrwasser: der rechte Rand und das Signal an einer Kurve.",
				props: { situation: "narrow-channel" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Vor einer Kurve, hinter die du nicht sehen kannst, gib **einen langen Ton** (dugi signal). Das Überholen im Fahrwasser vereinbarst du mit Schallsignalen, und ohne Zustimmung überholst du nicht.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"In der Prüfung wird gelehrt, dass **ein Fahrzeug, das aus dem Hafen ausläuft, Vorrang hat** vor einem, das einläuft. Diese Regel steht im Pravilnik o sigurnosti pomorske plovidbe (Verordnung über die Sicherheit der Seeschifffahrt; NN 52/25, Art. 46 Abs. 2): Fahrzeuge, die in einen Hafen einlaufen, dürfen auslaufende nicht behindern. Die KVR (COLREG) hat sie nicht. Die Ausnahme ist die Größe: Ein Fahrzeug mit einer Länge bis zu **20 m** muss im Hafen und in einem Halbkreis von **1 NM** um die Einfahrt einem größeren Fahrzeug aus dem Weg gehen (Art. 46 Abs. 1). Dein auslaufendes Boot (brodica) lässt also trotzdem eine große einlaufende Fähre vor. Das Fahrzeug mit Vorrang kann mit mindestens fünf kurzen, schnellen Tönen warnen.",
			},
			{
				type: "visual",
				level: "common",
				visual: "harbour-entry",
				caption: "Hafeneinfahrt: Die Fahrzeuggröße geht dem Auslaufen vor.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Fahrwasser: der rechte Rand.",
					"Unter 20 m: Behindere kein großes Schiff im Fahrwasser.",
					"Auslaufen aus dem Hafen hat Vorrang vor Einlaufen, aber ein Fahrzeug bis 20 m geht nahe der Einfahrt einem größeren immer aus dem Weg.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Verkehrstrennungsgebiete** (sheme odvojene plovidbe) sind Verkehrsspuren für große Schiffe, wie Autobahnen. Du fährst in Richtung der Spur, und musst du sie queren, fährst du einen Kurs möglichst im rechten Winkel dazu. Ein Fahrzeug unter 20 m Länge und ein Segelfahrzeug dürfen Schiffe in der Spur nicht behindern.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-032",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-034",
			},
		],
		cheatSheet: [
			"Im Fahrwasser fährst du am rechten Rand.",
			"Fahrzeuge unter 20 m und Segelfahrzeuge behindern große Schiffe im Fahrwasser nicht.",
			"Ein langer Ton vor einer Kurve.",
			"Auslaufen aus dem Hafen hat Vorrang (NN 52/25, Art. 46 Abs. 2); bis 20 m gehst du innerhalb von 1 NM um die Einfahrt einem größeren aus dem Weg (Abs. 1).",
		],
		source: "original",
	},
	{
		slug: "plovidba-u-smanjenoj-vidljivosti",
		area: "izbjegavanje-sudara",
		order: 8,
		title: "Fahren im Nebel",
		summary:
			"Wenn sich Fahrzeuge nicht sehen, hat keines Vorrang: Du fährst langsamer und weichst vorsichtig aus.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Bei Nebel, Regen oder Schnee sehen sich Fahrzeuge nicht. Dann hat **kein Fahrzeug Vorrang**. Jedes fährt mit einer sicheren Geschwindigkeit (sigurna brzina), die der Sicht angepasst ist, hat die Maschine für ein schnelles Manöver bereit und gibt Nebelsignale (signali za maglu).",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Du hörst ein Signal vorlicher als querab (ispred poprečnice): Fahr auf die kleinste Fahrt, mit der du noch steuern kannst, und stoppe nötigenfalls.",
					"Ein Fahrzeug nur auf dem Radar, vorlicher als querab: Dreh nicht nach Backbord ab (außer du überholst es).",
					"Ein Fahrzeug querab oder achterlicher als querab: Dreh nicht auf es zu ab.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "sound-signal-player",
				caption: "Erkenne, wer sich im Nebel meldet.",
				props: { set: "fog", mode: "quiz" },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Gerätst du mit einem kleinen Boot (brodica) in dichten Nebel, fahr langsamer, schalte die Lichter ein, mach dich mit Schallsignalen bemerkbar und halte dich von den Fahrwassern großer Schiffe fern.",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-037",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-036",
			},
		],
		cheatSheet: [
			"Im Nebel hat kein Fahrzeug Vorrang, alle weichen aus.",
			"Signal vorlicher als querab: langsamer werden oder stoppen.",
			"Radarkontakt voraus: Dreh nicht nach Backbord ab.",
		],
		source: "original",
	},
];

export default lessons;
