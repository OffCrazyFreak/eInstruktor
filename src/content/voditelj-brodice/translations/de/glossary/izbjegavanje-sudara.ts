import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "KVR",
		aka: ["Kollisionsverhütungsregeln"],
		definition:
			"Die internationalen Regeln zur Verhütung von Zusammenstößen auf See. Sie gelten für alle Fahrzeuge auf See, vom Tretboot bis zum Tanker.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "Ausguck",
		definition:
			"Ständig um dich herum sehen und hören und alles nutzen, was du hast, etwa Radar und UKW. Die meisten Zusammenstöße kleiner Fahrzeuge passieren, weil niemand hingeschaut hat.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "sichere Geschwindigkeit",
		definition:
			"Eine Geschwindigkeit, mit der du rechtzeitig abdrehen oder stoppen kannst. Es ist keine feste Zahl: Sie hängt von Sicht, Verkehr, Wind, Seegang und deinem Fahrzeug ab.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "Kollisionsgefahr",
		definition:
			"Die Gefahr, dass zwei Fahrzeuge zusammenstoßen. Sie besteht, wenn sich die Peilung zum anderen Fahrzeug nicht ändert, während es näher kommt. Im Zweifel geh von ihr aus.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "gleichbleibende Peilung",
		definition:
			"Die Peilung zum anderen Fahrzeug ändert sich nicht, während es näher kommt. Das zeigt, dass die Kurse zum selben Punkt führen, es besteht also Kollisionsgefahr.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "Manöver zur Vermeidung von Zusammenstößen",
		definition:
			"Was du tust, um einen Zusammenstoß zu vermeiden: rechtzeitig und deutlich handeln, so weit abdrehen, dass es das andere Fahrzeug sofort sieht, und bei Bedarf langsamer werden oder stoppen.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "enges Fahrwasser",
		definition:
			"Eine enge Fahrrinne, in der du dich am rechten Rand hältst. Fahrzeuge unter 20 m, Segelfahrzeuge und fischende Fahrzeuge dürfen kein Schiff behindern, das nur im Fahrwasser sicher fahren kann.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "Fahrwasser",
		definition:
			"Der Weg, den große Schiffe nutzen. Mit einem kleinen Boot hältst du dich davon fern, besonders bei Nebel.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "Verkehrstrennungsgebiet",
		aka: ["VTG"],
		definition:
			"Verkehrsspuren für große Schiffe, wie Autobahnen. Du fährst in Richtung der Spur und querst sie mit einem Kurs möglichst im rechten Winkel. Fahrzeuge unter 20 m und Segelfahrzeuge dürfen Schiffe nicht behindern.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "entgegengesetzte Kurse",
		definition:
			"Zwei Maschinenfahrzeuge fahren Bug auf Bug oder fast so aufeinander zu. Beide drehen nach Steuerbord und passieren Backbord an Backbord. Keines hat Vorrang.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "kreuzende Kurse",
		definition:
			"Die Kurse zweier Maschinenfahrzeuge kreuzen sich. Es weicht das Fahrzeug aus, das das andere an Steuerbord hat; das andere hält Kurs und Geschwindigkeit.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "Überholen",
		definition:
			"Du näherst dich einem anderen Fahrzeug von hinten, aus mehr als 22,5° achterlicher als querab. Wer überholt, weicht immer aus und kreuzt nicht den Bug des anderen.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "überholendes Fahrzeug",
		definition:
			"Ein Fahrzeug, das sich einem anderen von hinten nähert, aus mehr als 22,5° achterlicher als querab. Es weicht immer aus, ob Maschinen- oder Segelfahrzeug oder etwas anderes.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "ausweichpflichtiges Fahrzeug",
		aka: ["Ausweichpflichtiger"],
		definition:
			"Das Fahrzeug, das einen Zusammenstoß vermeiden muss. Es handelt früh und deutlich: dreht, wird langsamer oder stoppt und kreuzt nicht vor dem Bug des anderen. Meist dreht es nach Steuerbord.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "Kurshalter",
		definition:
			"Das Fahrzeug, das Kurs und Geschwindigkeit hält und das andere beobachtet. Weicht das andere nicht aus, gibt es fünf kurze Töne und darf manövrieren; kann das andere allein den Zusammenstoß nicht verhindern, muss es.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "Vorrang",
		definition:
			"Die Stellung des Fahrzeugs, das Kurs und Geschwindigkeit hält, während das andere ausweicht. Es ist kein Recht auf einen Zusammenstoß: Weicht das andere nicht aus, musst auch du handeln.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "Luvseite",
		definition:
			"Die Seite eines Segelfahrzeugs, von der der Wind kommt, gegenüber dem Großsegel. Bei Wind von derselben Seite weicht das Fahrzeug aus, das näher am Wind ist.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "Leeseite",
		definition:
			"Die dem Wind abgewandte Seite eines Segelfahrzeugs, die mit dem Großsegel. Bei Wind von derselben Seite hält das Fahrzeug weiter vom Wind den Kurs, das näher am Wind weicht aus.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "Wind von Backbord",
		definition:
			"Ein Segelfahrzeug hat den Wind von Backbord, wenn sein Großsegel rechts steht. Bei Wind von verschiedenen Seiten weicht es dem Fahrzeug aus, das den Wind von Steuerbord hat.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "Kreuzen vor dem Bug",
		aka: ["Bug nicht kreuzen"],
		definition:
			"Vor dem Bug des anderen Fahrzeugs hindurchfahren. Ein ausweichpflichtiges oder überholendes Fahrzeug darf das nicht: Es fährt hinter dem Heck des anderen vorbei.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "Radarkontakt",
		definition:
			"Ein Fahrzeug, das du bei Nebel nur auf dem Radar siehst. Liegt es vorlicher als querab, dreh nicht nach Backbord (außer du überholst es); liegt es querab oder achterlicher, dreh nicht auf es zu.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "Fahren im Nebel",
		aka: ["Fahren bei verminderter Sicht", "kein Vorrang bei Nebel"],
		definition:
			"Sehen sich Fahrzeuge nicht, hat keines Vorrang. Jedes fährt mit einer der Sicht angepassten sicheren Geschwindigkeit, hat die Maschine bereit und gibt Nebelsignale.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "Steuerfahrt",
		aka: ["kleinste Fahrt"],
		definition:
			"Die kleinste Fahrt, mit der du das Fahrzeug noch steuern kannst. Bei Nebel fährst du sie, wenn du ein Signal vorlicher als querab hörst, und stoppst nötigenfalls.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "Rangfolge",
		definition:
			"Die Leiter, wer wem ausweicht: manövrierunfähig und manövrierbehindert, fischendes Fahrzeug, Segelfahrzeug, Maschinenfahrzeug. Ein Fahrzeug weicht denen über sich aus.",
		lesson: "redoslijed-prednosti",
	},
];

export default terms;
