import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "meteorologija-001",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Aus welcher Richtung weht die Bora (bura)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "bura" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Aus Nordosten (NE)", correct: true },
			{ id: "b", text: "Aus Südosten (SE)", correct: false },
			{ id: "c", text: "Aus Nordwesten (NW)", correct: false },
			{ id: "d", text: "Aus Südwesten (SW)", correct: false },
		],
		explanation:
			"Die Bora (bura) weht aus Nordosten, vom Land und von den Bergen in Richtung Meer.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-002",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Aus welcher Richtung weht der Scirocco (jugo)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Aus Südosten (SE)", correct: true },
			{ id: "b", text: "Aus Süden (S)", correct: false },
			{ id: "c", text: "Aus Südwesten (SW)", correct: false },
			{ id: "d", text: "Aus Osten (E)", correct: false },
		],
		explanation:
			"Der Scirocco (jugo, auch šilok oder široko genannt) weht aus Südosten, von der offenen See entlang der Adria.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-003",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Aus welcher Richtung weht der Maestral?",
		options: [
			{ id: "a", text: "Aus Nordwesten (NW)", correct: true },
			{ id: "b", text: "Aus Nordosten (NE)", correct: false },
			{ id: "c", text: "Aus Westen (W)", correct: false },
			{ id: "d", text: "Aus Süden (S)", correct: false },
		],
		explanation:
			"Der Maestral weht aus Nordwesten, vom Meer in Richtung Land, meist im Sommer tagsüber.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-004",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Welcher Wind weht aus Südwesten (SW)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "lebic", direction: "SW" },
		},
		options: [
			{ id: "a", text: "Lebić", correct: true },
			{ id: "b", text: "Levanat", correct: false },
			{ id: "c", text: "Tramontana", correct: false },
			{ id: "d", text: "Maestral", correct: false },
		],
		explanation:
			"Der Libeccio (lebić, auch garbin genannt) weht aus Südwesten. Der Levante (levanat) kommt aus Osten, die Tramontana aus Norden, der Maestral aus Nordwesten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-005",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Welcher Wind weht aus Norden (N)?",
		options: [
			{ id: "a", text: "Tramontana", correct: true },
			{ id: "b", text: "Bura", correct: false },
			{ id: "c", text: "Oštro", correct: false },
			{ id: "d", text: "Ponente", correct: false },
		],
		explanation:
			"Die Tramontana weht aus Norden. Die Bora (bura) kommt aus Nordosten, der Ostro (oštro) aus Süden, der Ponente aus Westen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-006",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Welcher Wind weht aus Süden (S)?",
		options: [
			{ id: "a", text: "Oštro", correct: true },
			{ id: "b", text: "Jugo", correct: false },
			{ id: "c", text: "Lebić", correct: false },
			{ id: "d", text: "Levanat", correct: false },
		],
		explanation:
			"Der Ostro (oštro) weht genau aus Süden. Der Scirocco (jugo) kommt aus Südosten, der Libeccio (lebić) aus Südwesten, deshalb verwechselt man sie leicht.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-007",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "true-false",
		prompt:
			"Ein Wind wird nach der Richtung benannt, in die er weht (wohin er geht).",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Ein Wind wird nach der Richtung benannt, aus der er kommt. Ein Nordostwind, die Bora (bura), kommt aus Nordosten und weht nach Südwesten.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-008",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Aus welcher Richtung weht der Ponente (pulenat)?",
		options: [
			{ id: "a", text: "Aus Westen (W)", correct: true },
			{ id: "b", text: "Aus Osten (E)", correct: false },
			{ id: "c", text: "Aus Nordwesten (NW)", correct: false },
			{ id: "d", text: "Aus Südwesten (SW)", correct: false },
		],
		explanation:
			"Der Ponente oder Pulenat weht aus Westen. Sein Gegenteil ist der Levante (levanat) aus Osten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-009",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Welcher Wind gilt auf der Adria als der gefährlichste?",
		options: [
			{ id: "a", text: "Bura", correct: true },
			{ id: "b", text: "Maestral", correct: false },
			{ id: "c", text: "Ponente", correct: false },
			{ id: "d", text: "Oštro", correct: false },
		],
		explanation:
			"Die Bora (bura) kommt plötzlich, weht in starken Böen und kann innerhalb kurzer Zeit Orkanstärke erreichen. Deshalb ist sie für kleine Boote am gefährlichsten.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-010",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt:
			"Was ist das bekannteste Zeichen dafür, dass die Bora (bura) kommt?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "bura", show: "signs" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Eine Kappe aus weißen Wolken auf den Gipfeln der Küstengebirge",
				correct: true,
			},
			{ id: "b", text: "Dunst im Südosten am Horizont", correct: false },
			{ id: "c", text: "Der Luftdruck fällt schnell", correct: false },
			{ id: "d", text: "Ein warmer und feuchter Morgen", correct: false },
		],
		explanation:
			"Über dem Velebit, dem Biokovo und anderen Küstengebirgen bildet sich eine weiße Wolkenkappe. Wächst die Kappe, wird die Bora (bura) stärker. Dunst und fallender Luftdruck sind Zeichen für den Scirocco (jugo).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-011",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Wie ist die Bora (bura)?",
		options: [
			{
				id: "a",
				text: "Kalt, trocken und weht in starken Böen (refule)",
				correct: true,
			},
			{ id: "b", text: "Warm, feucht und weht gleichmäßig", correct: false },
			{ id: "c", text: "Schwach und weht nur nachts", correct: false },
			{
				id: "d",
				text: "Bringt lang anhaltenden Regen und hohe Wellen von der offenen See",
				correct: false,
			},
		],
		explanation:
			"Die Bora (bura) ist ein kalter, trockener Wind vom Land. Sie weht stoßweise, mit starken Böen, zwischen denen sie fast zum Stillstand kommen kann, und wirbelt Gischt auf.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-012",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Wie ist der Scirocco (jugo)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Warm und feucht, wird allmählich stärker, bringt Regen und hohe Wellen",
				correct: true,
			},
			{
				id: "b",
				text: "Kalt und trocken, kommt plötzlich in Böen",
				correct: false,
			},
			{
				id: "c",
				text: "Ein schwacher Sommerwind, der nur nachmittags weht",
				correct: false,
			},
			{ id: "d", text: "Ein kurzes Sommergewitter mit Donner", correct: false },
		],
		explanation:
			"Der Scirocco (jugo) weht vom Meer, deshalb ist er warm und feucht. Er wird langsam stärker, baut aber über längere Zeit hohe, lange Wellen auf und bringt Wolken und Regen.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-013",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Woran erkennst du, dass der Scirocco (jugo) kommt?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo", show: "signs" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Der Luftdruck fällt, im Südosten ist es dunstig, die Luft wird feuchter, es gibt immer mehr Wolken",
				correct: true,
			},
			{
				id: "b",
				text: "Der Luftdruck steigt, die Luft ist trocken und klar, auf den Bergen liegt eine weiße Kappe",
				correct: false,
			},
			{
				id: "c",
				text: "Ein klarer Morgen und Wind vom Meer gegen Mittag",
				correct: false,
			},
			{
				id: "d",
				text: "Plötzlicher Temperatursturz und Schnee an der Küste",
				correct: false,
			},
		],
		explanation:
			"Vor dem Scirocco (jugo) fällt der Luftdruck langsam, der Horizont im Südosten wird trüb, die Luftfeuchtigkeit steigt und die Wolken ballen sich zusammen. Der Meeresspiegel ist oft höher als sonst.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-014",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "multi",
		prompt:
			"Woran erkennst du, dass die Bora (bura) kommt? (Markiere alle richtigen Antworten.)",
		options: [
			{
				id: "a",
				text: "Eine Kappe aus weißen Wolken über den Küstengebirgen",
				correct: true,
			},
			{ id: "b", text: "Trockene und sehr klare Luft", correct: true },
			{ id: "c", text: "Der Luftdruck steigt", correct: true },
			{
				id: "d",
				text: "Der Luftdruck fällt und im Südosten ist es dunstig",
				correct: false,
			},
		],
		explanation:
			"Vor der Bora (bura) wird die Luft trocken und klar, der Luftdruck steigt und über den Bergen bildet sich eine Wolkenkappe. Fallender Luftdruck und Dunst im Südosten kündigen den Scirocco (jugo) an.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-015",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt:
			"Warum ist die Bora (bura) für ein kleines Boot gefährlicher als der Scirocco (jugo)?",
		options: [
			{
				id: "a",
				text: "Sie kommt plötzlich und weht in starken Böen, deshalb bleibt keine Zeit, Schutz zu suchen",
				correct: true,
			},
			{
				id: "b",
				text: "Sie dauert immer länger als der Scirocco",
				correct: false,
			},
			{ id: "c", text: "Sie bringt dichten Nebel", correct: false },
			{
				id: "d",
				text: "Sie weht nur nachts, wenn man nichts sieht",
				correct: false,
			},
		],
		explanation:
			"Der Scirocco (jugo) wird allmählich stärker, deshalb bleibt Zeit, in den Hafen zurückzukehren. Die Bora (bura) kann in wenigen Minuten aus ruhiger See gefährliche Windböen machen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-016",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "true-false",
		prompt:
			"Der Scirocco (jugo) wird meist allmählich stärker, deshalb bleibt Zeit, Schutz zu suchen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Der Scirocco (jugo) entwickelt sich langsam und weht gleichmäßig. Das gibt dir Zeit, aber warte nicht zu lange, denn die Wellen wachsen stundenlang.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-017",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt:
			"Du bist auf See und bemerkst Zeichen für die Bora (bura). Was tust du?",
		options: [
			{
				id: "a",
				text: "Du fährst sofort in den nächsten geschützten Hafen oder in die nächste Bucht",
				correct: true,
			},
			{
				id: "b",
				text: "Du wartest ab, wie stark sie weht",
				correct: false,
			},
			{
				id: "c",
				text: "Du fährst auf die offene See hinaus, um mehr Platz zu haben",
				correct: false,
			},
			{
				id: "d",
				text: "Du wirfst den Anker (sidro) dort, wo du bist, und wartest",
				correct: false,
			},
		],
		explanation:
			"Die Bora (bura) erreicht schnell große Stärke. Sobald du die Zeichen siehst, such Schutz im nächsten sicheren Hafen oder in der nächsten Bucht.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-018",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Wann weht der Maestral normalerweise?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "maestral", show: "day-cycle" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Im Sommer tagsüber: Er beginnt am Vormittag, ist am frühen Nachmittag am stärksten und lässt gegen Sonnenuntergang nach",
				correct: true,
			},
			{ id: "b", text: "Im Winter nachts", correct: false },
			{
				id: "c",
				text: "Den ganzen Tag und die ganze Nacht, mehrere Tage hintereinander",
				correct: false,
			},
			{ id: "d", text: "Nur vor einem Sturm", correct: false },
		],
		explanation:
			"Der Maestral entsteht, weil sich das Land tagsüber schneller erwärmt als das Meer. Deshalb weht er im Sommer tagsüber und schläft abends ein.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-019",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Was bedeutet ein regelmäßiger täglicher Maestral im Sommer?",
		options: [
			{ id: "a", text: "Das Wetter ist stabil und schön", correct: true },
			{ id: "b", text: "Die Bora (bura) kommt", correct: false },
			{ id: "c", text: "Der Scirocco (jugo) mit Regen kommt", correct: false },
			{
				id: "d",
				text: "In wenigen Stunden kommt eine Nevera",
				correct: false,
			},
		],
		explanation:
			"Der Maestral begleitet schönes, stabiles Sommerwetter. Bleibt er aus oder weht er ungewöhnlich, kann das Wetter umschlagen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-020",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Was ist eine Nevera?",
		options: [
			{
				id: "a",
				text: "Ein kurzer, heftiger Sommersturm mit Gewitter, starkem Wind und Platzregen",
				correct: true,
			},
			{
				id: "b",
				text: "Ein Winterwind, der wochenlang weht",
				correct: false,
			},
			{ id: "c", text: "Ein leichter Nachtwind vom Land", correct: false },
			{
				id: "d",
				text: "Nebel, der im Sommer aus dem Meer aufsteigt",
				correct: false,
			},
		],
		explanation:
			"Die Nevera, ein kurzer Sommersturm mit Gewitter, kommt plötzlich, meist von der westlichen Seite (von NW bis SW), dauert kurz und bringt starken Wind und Platzregen. Sie lässt sich schwer genau vorhersagen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-021",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Was kündigt eine Nevera an?",
		options: [
			{
				id: "a",
				text: "Hohe dunkle Wolken im Westen, Donner und plötzliche Windböen",
				correct: true,
			},
			{
				id: "b",
				text: "Eine weiße Wolkenkappe über dem Velebit",
				correct: false,
			},
			{
				id: "c",
				text: "Ein langsamer Anstieg des Luftdrucks über mehrere Tage",
				correct: false,
			},
			{
				id: "d",
				text: "Ein regelmäßiger Maestral gegen Mittag",
				correct: false,
			},
		],
		explanation:
			"Eine Nevera bringt eine Gewitterwolke (Kumulonimbus), die hoch aufragt und an der Basis dunkel ist. Wenn du sie siehst oder Donner hörst, fahr in Richtung Schutz.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-022",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt:
			"Warum ist der Libeccio (lebić) für Boote in Häfen und Buchten unangenehm?",
		options: [
			{
				id: "a",
				text: "Er weht von der offenen See und baut Wellen in Häfen und Buchten auf, die nach Südwesten offen sind",
				correct: true,
			},
			{ id: "b", text: "Er ist kalt und bringt Schnee", correct: false },
			{
				id: "c",
				text: "Er weht nur nachts und niemand rechnet mit ihm",
				correct: false,
			},
			{
				id: "d",
				text: "Er ist nie stärker als eine leichte Brise",
				correct: false,
			},
		],
		explanation:
			"Der Libeccio (lebić) weht aus Südwesten, von der offenen See. Häfen und Buchten, die nach Südwesten ausgerichtet und sonst vor der Bora (bura) und dem Scirocco (jugo) geschützt sind, werden dann unruhig.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-023",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Was ist der Burin?",
		options: [
			{
				id: "a",
				text: "Ein schwacher Nachtwind vom Land aufs Meer bei schönem Sommerwetter",
				correct: true,
			},
			{ id: "b", text: "Die stärkste Böe der Bora (bura)", correct: false },
			{ id: "c", text: "Ein Sommergewitter mit Hagel", correct: false },
			{ id: "d", text: "Ein Südwind, der Sand bringt", correct: false },
		],
		explanation:
			"Der Burin ist das nächtliche Gegenstück zum Maestral. Nachts kühlt das Land schneller ab als das Meer, deshalb weht ein schwacher Wind vom Land aufs Meer.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-024",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Womit wird der Luftdruck gemessen und in welcher Einheit?",
		options: [
			{
				id: "a",
				text: "Mit dem Barometer, in Hektopascal (hPa)",
				correct: true,
			},
			{ id: "b", text: "Mit dem Hygrometer, in Prozent", correct: false },
			{
				id: "c",
				text: "Mit dem Anemometer, in Knoten (čvor)",
				correct: false,
			},
			{
				id: "d",
				text: "Mit dem Thermometer, in Grad Celsius",
				correct: false,
			},
		],
		explanation:
			"Der Luftdruck wird mit dem Barometer gemessen (an Bord meist ein Aneroidbarometer) und in Hektopascal angegeben. Das Hygrometer misst die Luftfeuchtigkeit, das Anemometer den Wind, das Thermometer die Temperatur.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-025",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Wie heißt der Zustand, wenn die Sicht unter 1 km liegt?",
		options: [
			{ id: "a", text: "Nebel", correct: true },
			{ id: "b", text: "Dunst", correct: false },
			{ id: "c", text: "Nieselregen", correct: false },
			{ id: "d", text: "Dunstschleier über der Küste", correct: false },
		],
		explanation:
			"Bei einer Sicht unter 1 km sprechen wir von Nebel, bei 1 bis 10 km von Dunst.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-026",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "true-false",
		prompt:
			"Kühlt die Luft ab und bleibt die Menge an Wasserdampf darin gleich, steigt die relative Luftfeuchtigkeit.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Kältere Luft kann weniger Dampf aufnehmen, deshalb bedeutet dieselbe Dampfmenge eine höhere relative Luftfeuchtigkeit. Darum bilden sich nachts und früh am Morgen Tau und Nebel.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-027",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt:
			"Welches Wetter bringt ein Hochdruckgebiet (Antizyklone) normalerweise?",
		options: [
			{
				id: "a",
				text: "Schön und stabil, der Luftdruck ist hoch oder steigt",
				correct: true,
			},
			{
				id: "b",
				text: "Schlecht, mit Regen und starkem Wind",
				correct: false,
			},
			{ id: "c", text: "Immer dichten Nebel", correct: false },
			{ id: "d", text: "Jeden Nachmittag Gewitter", correct: false },
		],
		explanation:
			"Ein Hochdruckgebiet (Antizyklone) ist ein Gebiet mit hohem Luftdruck und bringt meist schönes Wetter. Ein Tiefdruckgebiet (Zyklone) ist ein Gebiet mit niedrigem Luftdruck und bringt Wolken, Regen und Wind.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-028",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt:
			"Wie strömt die Luft auf der Nordhalbkugel um ein Tiefdruckgebiet (Zyklone)?",
		options: [
			{ id: "a", text: "Gegen den Uhrzeigersinn", correct: true },
			{ id: "b", text: "Im Uhrzeigersinn", correct: false },
			{
				id: "c",
				text: "Geradewegs zur Mitte, ohne zu kreisen",
				correct: false,
			},
			{ id: "d", text: "Das hängt von der Jahreszeit ab", correct: false },
		],
		explanation:
			"Wegen der Erdrotation kreist die Luft auf der Nordhalbkugel gegen den Uhrzeigersinn um ein Tiefdruckgebiet (Zyklone) und im Uhrzeigersinn um ein Hochdruckgebiet (Antizyklone).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-029",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Das Barometer fällt in kurzer Zeit stark. Was erwartest du?",
		options: [
			{
				id: "a",
				text: "Eine Wetterverschlechterung und stärkeren Wind",
				correct: true,
			},
			{ id: "b", text: "Ruhiges, klares Wetter", correct: false },
			{
				id: "c",
				text: "Nichts, der Luftdruck hat nichts mit dem Wetter zu tun",
				correct: false,
			},
			{
				id: "d",
				text: "Nur einen Temperaturrückgang, ohne Wind",
				correct: false,
			},
		],
		explanation:
			"Ein plötzlicher Druckabfall bedeutet, dass sich ein Tiefdruckgebiet (Zyklone) oder ein Unwetter nähert. Je schneller der Druck fällt, desto stärker kann der Wind werden.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-030",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Welche Wolke bringt Gewitter und die Nevera?",
		options: [
			{ id: "a", text: "Kumulonimbus", correct: true },
			{ id: "b", text: "Zirrus", correct: false },
			{ id: "c", text: "Stratus", correct: false },
			{
				id: "d",
				text: "Eine kleine Kumuluswolke bei schönem Wetter",
				correct: false,
			},
		],
		explanation:
			"Der Kumulonimbus ist eine hohe Gewitterwolke, an der Basis dunkel, oft mit einem Amboss als Spitze. Er bringt Gewitter, Platzregen, manchmal Hagel und starke Windböen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-031",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Bis in welche Höhe reichen tiefe Wolken?",
		options: [
			{ id: "a", text: "Bis etwa 2 km", correct: true },
			{ id: "b", text: "Bis etwa 6 km", correct: false },
			{ id: "c", text: "Bis etwa 500 m", correct: false },
			{ id: "d", text: "Bis etwa 10 km", correct: false },
		],
		explanation:
			"Tiefe Wolken reichen bis etwa 2 km, mittelhohe von etwa 2 bis 7 km und hohe von etwa 5 bis 13 km.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-032",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Wie viele Stufen hat die Beaufortskala (Bofori)?",
		media: {
			visual: "beaufort-scale",
			props: { mode: "explore" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Von 0 bis 12", correct: true },
			{ id: "b", text: "Von 1 bis 10", correct: false },
			{ id: "c", text: "Von 0 bis 100", correct: false },
			{ id: "d", text: "Von 1 bis 5", correct: false },
		],
		explanation:
			"Die Beaufortskala (Bofori) beschreibt die Windstärke in 13 Stufen, von 0 (Windstille) bis 12 (Orkan).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-033",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt:
			"Der Wetterbericht meldet Wind der Stärke 6 Beaufort (Bofori). Wie schnell ist das ungefähr?",
		media: { visual: "beaufort-scale", props: { value: 6 } },
		options: [
			{ id: "a", text: "22 bis 27 Knoten (čvor)", correct: true },
			{ id: "b", text: "7 bis 10 Knoten", correct: false },
			{ id: "c", text: "34 bis 40 Knoten", correct: false },
			{ id: "d", text: "6 Knoten", correct: false },
		],
		explanation:
			"Stärke 6 ist ein starker Wind, 22 bis 27 Knoten (čvor). Beaufort-Stufen sind keine Knoten: Jede Stufe umfasst einen Bereich von Geschwindigkeiten.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-034",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Was ist Dünung (mrtvo more)?",
		options: [
			{
				id: "a",
				text: "Wellen, die bleiben, wenn der Wind aufhört, oder die vor einem Unwetter aus der Ferne kommen",
				correct: true,
			},
			{
				id: "b",
				text: "Wellen, die gerade der Wind erzeugt, der an diesem Ort weht",
				correct: false,
			},
			{ id: "c", text: "Völlig ruhiges Meer ohne Wellen", correct: false },
			{ id: "d", text: "Meer ohne Strömung", correct: false },
		],
		explanation:
			"Die Windsee (živo more, vom Wind erzeugte Wellen) wird vom Wind erzeugt, der an diesem Ort weht. Dünung (mrtvo more) sind lange, gerundete Wellen ohne Wind: Reste eines Unwetters oder Wellen, die es ankündigen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-035",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Was ist die Wellenhöhe?",
		options: [
			{
				id: "a",
				text: "Der senkrechte Abstand vom tiefsten Punkt des Wellentals bis zum Wellenkamm",
				correct: true,
			},
			{
				id: "b",
				text: "Der waagerechte Abstand zwischen zwei Wellenkämmen",
				correct: false,
			},
			{
				id: "c",
				text: "Die Zeit zwischen zwei Wellenkämmen am selben Ort",
				correct: false,
			},
			{ id: "d", text: "Die Wassertiefe unter der Welle", correct: false },
		],
		explanation:
			"Die Höhe ist der senkrechte Abstand zwischen Wellental und Wellenkamm, die Länge der waagerechte Abstand zwischen zwei Wellenkämmen und die Periode die Zeit zwischen zwei Wellenkämmen, die denselben Punkt passieren.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-036",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Wie sind Ebbe und Flut in der Adria?",
		options: [
			{
				id: "a",
				text: "Klein, der Unterschied im Wasserstand beträgt bis etwa einen Meter",
				correct: true,
			},
			{ id: "b", text: "Sehr groß, bis zu 12 Metern", correct: false },
			{
				id: "c",
				text: "In der Adria gibt es keine Ebbe und Flut",
				correct: false,
			},
			{ id: "d", text: "Eine Flut pro Woche", correct: false },
		],
		explanation:
			"In der Adria ist der Unterschied zwischen Hochwasser und Niedrigwasser klein, im Norden größer als im Süden. Auch Luftdruck und Wind beeinflussen den Meeresspiegel, besonders der Scirocco (jugo).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-037",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Wie verläuft die Hauptmeeresströmung in der Adria?",
		options: [
			{
				id: "a",
				text: "Sie tritt entlang der Ostküste (der albanischen und kroatischen) nach Nordwesten ein und verlässt die Adria entlang der italienischen Küste",
				correct: true,
			},
			{
				id: "b",
				text: "Sie tritt entlang der italienischen Küste ein und verlässt die Adria entlang der kroatischen",
				correct: false,
			},
			{
				id: "c",
				text: "Sie fließt nur von Norden nach Süden mitten durch das Meer",
				correct: false,
			},
			{
				id: "d",
				text: "In der Adria gibt es keine ständige Strömung",
				correct: false,
			},
		],
		explanation:
			"Die Strömung tritt durch die Straße von Otranto ein, verläuft entlang der Ostküste nach Nordwesten und kehrt entlang der italienischen Küste zurück. Sie kreist gegen den Uhrzeigersinn.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-038",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Wer erstellt den Seewetterbericht für die Adria?",
		options: [
			{
				id: "a",
				text: "Der Kroatische Meteorologische und Hydrologische Dienst (DHMZ), Seewetterzentrum Split (PMC)",
				correct: true,
			},
			{
				id: "b",
				text: "Jedes Hafenkapitanat (lučka kapetanija) für sich",
				correct: false,
			},
			{ id: "c", text: "Das Kroatische Schiffsregister", correct: false },
			{ id: "d", text: "Das Tourismusministerium", correct: false },
		],
		explanation:
			"Den Seewetterbericht erstellt der DHMZ, Seewetterzentrum Split. Die Hafenkapitanate (lučke kapetanije) veröffentlichen ihn, die Küstenfunkstellen (obalne radiopostaje) senden ihn.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-039",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Wie bekommst du unterwegs den Wetterbericht?",
		options: [
			{
				id: "a",
				text: "Über die Küstenfunkstellen (obalne radiopostaje) auf UKW, zu den veröffentlichten Zeiten, auf Kroatisch und Englisch",
				correct: true,
			},
			{
				id: "b",
				text: "Nur persönlich beim Hafenkapitanat (lučka kapetanija)",
				correct: false,
			},
			{
				id: "c",
				text: "Der Wetterbericht wird nur einmal pro Woche gesendet",
				correct: false,
			},
			{
				id: "d",
				text: "Auf UKW-Kanal 16 ununterbrochen",
				correct: false,
			},
		],
		explanation:
			"Die Küstenfunkstellen (Rijeka, Split, Dubrovnik) senden den Wetterbericht auf ihren UKW-Kanälen zu den veröffentlichten Zeiten. Für die mittlere Adria wird außerdem eine Bandansage laufend auf Kanal 67 wiederholt (ältere Lehrbücher nennen etwa alle zehn Minuten). Kanal 16 dient für Anrufe und Seenot, nicht für lange Nachrichten.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-040",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "true-false",
		prompt:
			"Vor dem Auslaufen kannst du den Wetterbericht auch am Anschlagbrett des Hafenkapitanats (lučka kapetanija) sehen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Die Hafenkapitanate (lučke kapetanije) und ihre Außenstellen (ispostave) veröffentlichen den Seewetterbericht am Anschlagbrett. Heute gibt es denselben Bericht auch im Internet (meteo.hr).",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
