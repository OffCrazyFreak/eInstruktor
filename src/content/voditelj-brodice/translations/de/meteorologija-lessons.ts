import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vjetrovi-jadrana",
		area: "meteorologija",
		order: 1,
		title: "Die Windrose der Adria",
		summary: "Acht Winde, ihre Namen und die Richtungen, aus denen sie wehen.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Auf der Adria hat jede Hauptrichtung ihren eigenen Wind mit eigenem Namen. Ein Wind wird immer nach der Richtung benannt, **aus der er kommt**. Die **Bura** (Bora) kommt aus Nordosten und weht nach Südwesten.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Tippe auf der Karte einen Wind an und sieh, woher er weht und wie er ist.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "Acht Winde",
				columns: ["Richtung", "Wind", "Weitere Namen"],
				rows: [
					["N (Norden)", "Tramontana", ""],
					["NE (Nordosten)", "Bura", ""],
					["E (Osten)", "Levanat", "Levant"],
					["SE (Südosten)", "Jugo", "Šilok, Široko"],
					["S (Süden)", "Oštro", ""],
					["SW (Südwesten)", "Lebić", "Garbin"],
					["W (Westen)", "Ponente", "Pulenat"],
					["NW (Nordwesten)", "Maestral", ""],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Ein Wind heißt nach der Richtung, aus der er weht.",
					"Bura NE, Jugo SE, Maestral NW.",
					"Lebić SW, Oštro S, Tramontana N.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-004",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-007",
			},
		],
		cheatSheet: [
			"Ein Wind wird nach der Richtung benannt, aus der er kommt.",
			"N Tramontana, NE Bura, E Levanat, SE Jugo.",
			"S Oštro, SW Lebić, W Ponente, NW Maestral.",
		],
		source: "original",
	},
	{
		slug: "bura-i-jugo",
		area: "meteorologija",
		order: 2,
		title: "Bura und Jugo",
		summary:
			"Die zwei wichtigsten Adriawinde und wie du sie rechtzeitig erkennst.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Die **Bura** (Bora) ist ein kalter, trockener Wind vom Land. Sie fällt in starken Böen (refuli) von den Bergen zum Meer herab und hebt Gischt auf. Sie kann fast ohne Vorwarnung kommen und in kurzer Zeit Orkanstärke erreichen. Sie gilt als **gefährlichster Wind der Adria**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Der **Jugo** (Scirocco) ist ein warmer, feuchter Wind vom Meer. Er weht gleichmäßig, wird allmählich stärker und bringt Wolken und Regen. Weil er der ganzen Adria entlang weht, baut er große, lange Wellen auf, besonders auf dem offenen Meer und im Süden.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Vergleiche Bura und Jugo: Richtung, Anzeichen und wo du Schutz findest.",
				props: { compare: ["bura", "jugo"], show: "signs" },
			},
			{
				type: "table",
				level: "common",
				caption: "So erkennst du sie",
				columns: ["", "Bura", "Jugo"],
				rows: [
					["Richtung", "NE, vom Land", "SE, vom Meer"],
					["Luft", "kalt, trocken, klar", "warm, feucht, diesig"],
					["Luftdruck", "steigt", "fällt"],
					[
						"Himmel",
						"weiße Wolkenkappe über den Küstenbergen",
						"Dunst im Südosten, immer mehr Wolken",
					],
					["Meer", "Wasserstand niedriger (Ebbe)", "Wasserstand höher (Flut)"],
					["Beginn", "plötzlich, in Böen", "allmählich, gleichmäßig"],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Sobald du Anzeichen der Bura siehst, **fahre sofort zum nächsten sicheren Hafen oder in die nächste Bucht**. Beim Jugo hast du mehr Zeit, aber die Wellen wachsen über Stunden, also warte auch dann nicht bis zum letzten Moment.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Bura: kalt, trocken, plötzlich und in Böen.",
					"Wolkenkappe über den Bergen: Die Bura kommt.",
					"Jugo: warm, feucht, allmählich, Wellen und Regen.",
					"Luftdruck fällt und Dunst im Südosten: Der Jugo kommt.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-015",
			},
		],
		cheatSheet: [
			"Die Bura ist am gefährlichsten: plötzlich, Böen (refuli), kalt und trocken.",
			"Anzeichen der Bura: Wolkenkappe, trockene Luft, Luftdruck steigt.",
			"Jugo: warm und feucht, wird allmählich stärker, große Wellen.",
			"Anzeichen des Jugo: Luftdruck fällt, Dunst im SE, mehr Feuchtigkeit.",
			"Du siehst Anzeichen der Bura: sofort in den Schutz.",
		],
		source: "original",
	},
	{
		slug: "maestral-nevera-i-ostali",
		area: "meteorologija",
		order: 3,
		title: "Maestral, Nevera und andere Winde",
		summary:
			"Der sommerliche Tageswind, plötzliche Gewitterstürme und Winde, die wir seltener erwähnen.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Der **Maestral** ist ein angenehmer Sommerwind aus Nordwesten. Tagsüber erwärmt sich das Land schneller als das Meer, deshalb strömt die Luft vom Meer zur Küste. Der Maestral beginnt meist am Vormittag, ist am frühen Nachmittag am stärksten und lässt zum Sonnenuntergang nach. In engen Kanälen, zum Beispiel im Hvarski kanal und im Pelješki kanal, kann er recht kräftig werden.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Verschiebe die Uhrzeit und sieh, wie der Maestral im Tagesverlauf stärker und schwächer wird.",
				props: { highlight: "maestral", show: "day-cycle" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Ein regelmäßiger Maestral ist ein Zeichen für **beständiges schönes Wetter**. Nachts wird er vom schwachen **Burin** abgelöst, einem Wind vom Land, denn das Land kühlt nachts schneller ab als das Meer.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Die **Nevera** ist ein kurzer, starker Sommersturm. Sie kommt plötzlich, meist von der Westseite (von NW bis SW), mit Gewitter, Platzregen und starken Windböen. Sie ist schwer genau vorherzusagen. Wenn du hohe dunkle Wolken im Westen siehst oder Donner hörst, fahre zum nächsten Hafen oder in die nächste Bucht.",
			},
			{
				type: "table",
				level: "common",
				caption: "Weitere Winde",
				columns: ["Wind", "Was du wissen musst"],
				rows: [
					["Tramontana (N)", "kalter Wind aus Norden, ähnlich der Bura"],
					[
						"Levanat (E)",
						"Ostwind; hat oft die Merkmale der Bura, kann bei einem Tiefdruckgebiet Regen bringen und ist manchmal ein warmer Schönwetterwind",
					],
					["Oštro (S)", "warmer, feuchter Wind aus Süden, ähnlich dem Jugo"],
					[
						"Lebić (SW)",
						"vom offenen Meer; Häfen und Buchten, die nach Südwesten offen sind, liegen unruhig",
					],
					[
						"Ponente (W)",
						"bei uns ein seltener Westwind; er kommt schnell, hält nur kurz an und kann gefährlich sein",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Maestral: im Sommer tagsüber, vom Meer, Zeichen für schönes Wetter.",
					"Burin: schwacher nächtlicher Wind vom Land.",
					"Nevera: plötzlich, kurz, stark, aus Westen.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-018",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-021",
			},
		],
		cheatSheet: [
			"Maestral NW: im Sommer tagsüber, am stärksten am frühen Nachmittag.",
			"Ein regelmäßiger Maestral bedeutet beständiges Wetter.",
			"Nevera: kurzer starker Sturm aus Westen, sofort in den Schutz.",
			"Lebić SW: gefährlich für Häfen, die nach Südwesten offen sind.",
		],
		source: "original",
	},
	{
		slug: "elementi-vremena",
		area: "meteorologija",
		order: 4,
		title: "Wetterelemente und Instrumente",
		summary:
			"Temperatur, Luftdruck, Feuchtigkeit, Sicht und womit wir sie messen.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Das **Wetter** ist der aktuelle Zustand der Atmosphäre über einem Ort. Wir beschreiben es mit den Wetterelementen: Temperatur, Luftdruck, Luftfeuchtigkeit, Sicht, Bewölkung, Niederschlag, Wind und Seegang. Die ersten drei sind am wichtigsten, denn aus ihren Änderungen entsteht alles andere.\n\nDas Wetter findet in der **Troposphäre** statt, der untersten Schicht der Atmosphäre, die etwa zehn Kilometer dick ist.",
			},
			{
				type: "table",
				level: "B",
				caption: "Was womit gemessen wird",
				columns: ["Element", "Instrument", "Einheit"],
				rows: [
					["Lufttemperatur", "Thermometer", "°C"],
					["Luftdruck", "Barometer (Aneroid)", "hPa"],
					["Luftfeuchtigkeit", "Hygrometer", "% (relative Luftfeuchtigkeit)"],
					[
						"Windgeschwindigkeit",
						"Anemometer",
						"Knoten, m/s oder Beaufort (Bofori)",
					],
					["Sicht", "Schätzung mit dem Auge", "km, bei Nebel m"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Eine Sicht unter 1 km ist **Nebel**, von 1 bis 10 km **Dunst**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Wenn sich die Luft abkühlt und gleich viel Wasserdampf enthält, **steigt die relative Luftfeuchtigkeit**. Deshalb bilden sich nachts Tau und Nebel.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Das Barometer misst den Luftdruck in hPa.",
					"Das Hygrometer misst die Feuchtigkeit in Prozent.",
					"Unter 1 km Nebel, 1 bis 10 km Dunst.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-026",
			},
		],
		cheatSheet: [
			"Die wichtigsten Elemente: Temperatur, Luftdruck, Feuchtigkeit.",
			"Barometer hPa, Hygrometer %, Thermometer °C, Anemometer Wind.",
			"Nebel unter 1 km, Dunst 1 bis 10 km.",
		],
		source: "original",
	},
	{
		slug: "tlak-ciklone-anticiklone",
		area: "meteorologija",
		order: 5,
		title: "Luftdruck, Tief- und Hochdruckgebiete",
		summary: "Warum der Wind weht und was das Barometer über das Wetter sagt.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Wind** ist die Luftströmung aus einem Gebiet mit höherem in ein Gebiet mit niedrigerem Luftdruck. Druckunterschiede entstehen, weil sich das Land schnell erwärmt und schnell abkühlt, das Meer aber langsam. Ohne Druckunterschied gibt es auch keinen Wind.",
			},
			{
				type: "visual",
				level: "B",
				visual: "pressure-systems",
				caption: "Luftdruck, Wind und Barometer.",
			},
			{
				type: "table",
				level: "B",
				caption: "Zwei Drucksysteme",
				columns: [
					"",
					"Hochdruckgebiet (Antizyklone)",
					"Tiefdruckgebiet (Zyklone)",
				],
				rows: [
					["Druck", "hoch", "niedrig"],
					["Wetter", "meist schön", "Wolken, Regen, Wind"],
					[
						"Drehsinn (Nordhalbkugel)",
						"im Uhrzeigersinn",
						"gegen den Uhrzeigersinn",
					],
					["Barometer bei Annäherung", "steigt", "fällt"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Der Drehsinn kommt von der Erdrotation (Coriolis-Kraft). An Bord ist es am nützlichsten, zu beobachten, **wie sich der Luftdruck ändert**, und nicht, wie hoch er ist. Notiere den Barometerstand alle paar Stunden.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ein plötzlicher Druckabfall in kurzer Zeit kündigt eine Wetterverschlechterung und starken Wind an. Je schneller der Druck fällt, desto näher und stärker ist das Unwetter.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Wind weht von hohem zu niedrigem Luftdruck.",
					"Hochdruckgebiet: schönes Wetter, Tiefdruckgebiet: schlechtes Wetter.",
					"Ein Tiefdruckgebiet dreht sich auf der Nordhalbkugel gegen den Uhrzeigersinn.",
					"Plötzlicher Druckabfall: Unwetter.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-029",
			},
		],
		cheatSheet: [
			"Wind strömt von höherem zu niedrigerem Luftdruck.",
			"Hochdruckgebiet: hoher Druck, schönes Wetter.",
			"Tiefdruckgebiet: niedriger Druck, schlechtes Wetter, dreht gegen den Uhrzeigersinn.",
			"Beobachte die Druckänderung; ein plötzlicher Abfall bedeutet Unwetter.",
		],
		source: "original",
	},
	{
		slug: "oblaci-magla-oborine",
		area: "meteorologija",
		order: 6,
		title: "Wolken, Nebel und Niederschlag",
		summary:
			"Wolkenarten, die Gewitterwolke und warum Nebel die Fahrt erschwert.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Eine **Wolke** ist eine sichtbare Ansammlung winziger Tröpfchen oder Eiskristalle in der Luft. Die Grundformen sind **Zirrus** (dünn, hoch, wie Strähnen), **Stratus** (graue Schicht über dem Himmel), **Kumulus** (weiße Ballen wie Watte) und **Kumulonimbus** (hohe Gewitterwolke).",
			},
			{
				type: "table",
				level: "B",
				caption: "Wolkenhöhen",
				columns: ["Stufe", "Höhe"],
				rows: [
					["Tiefe", "bis etwa 2 km"],
					["Mittelhohe", "etwa 2 bis 7 km"],
					["Hohe", "etwa 5 bis 13 km"],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Der **Kumulonimbus** wächst hoch hinauf, ist an der Basis dunkel und hat oben oft die Form eines Ambosses. Er bringt Gewitter, Platzregen, manchmal Hagel und starke Windböen. Das ist die Wolke der Nevera.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Nebel** ist eine Wolke direkt an der Meeresoberfläche. Er verringert die Sicht und erschwert die Navigation. **Niederschlag** (Regen, Nieselregen, Schnee, Hagel) verringert die Sicht ebenfalls. Dann schaltest du die Lichter ein, fährst langsamer und gibst Nebelsignale.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Kumulonimbus: Gewitter und Nevera.",
					"Tiefe Wolken bis 2 km, mittelhohe etwa 2 bis 7, hohe etwa 5 bis 13 (die Grenzen überlappen sich).",
					"Nebel und Niederschlag: Lichter, weniger Fahrt, Signale.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-030",
			},
		],
		cheatSheet: [
			"Formen: Zirrus, Stratus, Kumulus, Kumulonimbus.",
			"Der Kumulonimbus bringt Gewitter und Nevera.",
			"Tiefe bis 2 km, mittelhohe etwa 2 bis 7 km, hohe etwa 5 bis 13 km.",
		],
		source: "original",
	},
	{
		slug: "beaufort-i-valovi",
		area: "meteorologija",
		order: 7,
		title: "Beaufortskala und Wellen",
		summary:
			"Wie die Windstärke angegeben wird und wie wir Wellen beschreiben.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die Windstärke wird in **Knoten** oder in Stufen der **Beaufortskala** (Beaufortova ljestvica, kurz Bofori) angegeben, von 0 bis 12. Vorhersagen für die Adria verwenden oft Beaufort-Stufen, also musst du wissen, was jede Stufe bedeutet.",
			},
			{
				type: "visual",
				level: "B",
				visual: "beaufort-scale",
				caption:
					"Bewege den Schieberegler und sieh, wie sich das Meer verändert.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "B",
				caption: "Beaufortskala",
				columns: ["Bf", "Bezeichnung", "Knoten"],
				rows: [
					["0", "Windstille", "weniger als 1"],
					["1", "leiser Zug", "1 bis 3"],
					["2", "leichte Brise", "4 bis 6"],
					["3", "schwache Brise", "7 bis 10"],
					["4", "mäßige Brise", "11 bis 16"],
					["5", "frische Brise", "17 bis 21"],
					["6", "starker Wind", "22 bis 27"],
					["7", "steifer Wind", "28 bis 33"],
					["8", "stürmischer Wind", "34 bis 40"],
					["9", "Sturm", "41 bis 47"],
					["10", "schwerer Sturm", "48 bis 55"],
					["11", "orkanartiger Sturm", "56 bis 63"],
					["12", "Orkan", "64 und mehr"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Eine Welle beschreibst du mit drei Maßen: Die **Wellenhöhe** ist der senkrechte Abstand vom Wellental zum Wellenberg, die **Wellenlänge** ist der waagrechte Abstand zwischen zwei Wellenbergen, und die **Wellenperiode** ist die Zeit zwischen zwei Wellenbergen, die denselben Punkt passieren.\n\n**Windsee** erzeugt der Wind, der gerade weht. **Dünung** sind lange, abgerundete Wellen ohne Wind: der Rest eines Unwetters oder die Ankündigung eines Unwetters aus der Ferne.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Schon bei etwa 4 Beaufort bilden sich auf dem Meer weiße Schaumkronen, und ein kleines offenes Boot wird nass und instabil. Wenn du noch keine Erfahrung hast, prüfe vor dem Auslaufen die Vorhersage und lauf nicht aus, wenn starker Wind angekündigt ist.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Die Skala hat Stufen von 0 bis 12.",
					"Jede Stufe ist ein Geschwindigkeitsbereich, keine einzelne Zahl.",
					"Windsee vom Wind, Dünung ohne Wind.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-034",
			},
		],
		cheatSheet: [
			"Beaufort 0 bis 12; 6 Bf sind 22 bis 27 Knoten.",
			"Wellenhöhe, Wellenlänge und Wellenperiode beschreiben eine Welle.",
			"Windsee erzeugt der Wind, Dünung bleibt ohne Wind zurück.",
		],
		source: "original",
	},
	{
		slug: "struje-plima-oseka",
		area: "meteorologija",
		order: 8,
		title: "Meeresströmungen, Flut und Ebbe",
		summary:
			"Wie die Adriatische Strömung fließt und warum die Flut bei uns klein ist.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die **Adriatische Strömung** ist ein Teil der Mittelmeerströmung. Sie tritt durch die Straße von Otranto (Otrantska vrata) ein, zieht an der Ostküste (Albanien, Montenegro, Kroatien) nach Nordwesten und kehrt an der italienischen Küste zurück. Sie kreist **gegen den Uhrzeigersinn**. Meist ist sie schwach, in Kanälen und Meerengen wird sie stärker.",
			},
			{
				type: "visual",
				level: "B",
				visual: "adriatic-current",
				caption:
					"Verfolge die Strömung Schritt für Schritt: Einstrom, Ostküste, italienische Küste.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Flut** ist das periodische Steigen, **Ebbe** das Sinken des Meeresspiegels. Ursache ist die Anziehung von Mond und Sonne, wobei der Mond stärker wirkt. Auf der Adria sind Flut und Ebbe klein und gemischt: meist zwei Fluten und zwei Ebben am Tag, manchmal nur eine.\n\nDer Unterschied des Wasserstands beträgt im Süden etwa 20 bis 30 cm, im Norden 30 bis 50 cm (höchstens etwa einen Meter). Auf einigen Ozeanen erreicht er sogar mehr als 10 Meter.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Auch **Luftdruck und Wind** beeinflussen den Meeresspiegel. Bei Jugo und niedrigem Luftdruck steht das Meer höher, bei Bura und hohem Luftdruck niedriger.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Die Strömung tritt an unserer Küste nach Nordwesten ein und verlässt die Adria an der italienischen Küste.",
					"Flut und Ebbe sind auf der Adria klein.",
					"Der Jugo hebt, die Bura senkt den Meeresspiegel.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-037",
			},
		],
		cheatSheet: [
			"Die Adriatische Strömung kreist gegen den Uhrzeigersinn.",
			"Flut und Ebbe entstehen durch die Anziehung von Mond und Sonne.",
			"Auf der Adria beträgt der Unterschied etwa 20 bis 30 cm (Süden) bis etwa 30 bis 50 cm (Norden).",
		],
		source: "original",
	},
	{
		slug: "prognoza-i-upozorenja",
		area: "meteorologija",
		order: 9,
		title: "Wettervorhersage und Warnungen",
		summary: "Wer den Seewetterbericht erstellt und wo du ihn auf See hörst.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Den Seewetterbericht für die Adria erstellt mehrmals täglich der **Kroatische Meteorologische und Hydrologische Dienst (Državni hidrometeorološki zavod, DHMZ), Seewetterzentrum Split (Pomorski meteorološki centar, PMC)**. Der Bericht enthält auch Warnungen vor starkem Wind und Unwetter.\n\nVor dem Auslaufen findest du den Bericht am Aushang des Hafenkapitanats (lučka kapetanija) oder im Internet (meteo.hr). Auf See hörst du ihn über die Küstenfunkstellen (Rijeka, Split, Dubrovnik) auf deren UKW-Kanälen, viermal täglich zu den veröffentlichten Zeiten, auf Kroatisch und Englisch. Außerdem läuft für die mittlere Adria eine Bandansage des Wetterberichts, die auf dem UKW-Kanal **67** laufend wiederholt wird, auf Kroatisch, Englisch, Deutsch und Italienisch (ältere Lehrbücher nennen etwa alle zehn Minuten).",
			},
			{
				type: "table",
				level: "B",
				caption: "Regelmäßige Sendungen der Küstenfunkstellen (Zeit in UTC)",
				columns: ["Station", "UKW-Kanäle", "Zeiten (UTC)"],
				rows: [
					[
						"Rijeka radio",
						"04, 19, 20, 23, 24, 81, 85",
						"05:30, 12:30, 19:30, 00:30",
					],
					[
						"Split radio",
						"07, 21, 23, 28, 81, 84",
						"05:45, 12:45, 19:45, 00:45",
					],
					["Dubrovnik radio", "04, 07, 28, 85", "06:20, 13:20, 20:20, 01:20"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die Zeiten sind in **UTC** (koordinierte Weltzeit). Im Sommer ist unsere Ortszeit UTC plus 2 Stunden, im Winter UTC plus 1 Stunde. Kanäle und Zeiten können sich ändern.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Den Bericht erstellt der DHMZ, Seewetterzentrum Split.",
					"Auf See: Küstenfunkstellen auf UKW, Kroatisch und Englisch.",
					"Die Zeiten sind in UTC.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-038",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-039",
			},
		],
		cheatSheet: [
			"Seewetterbericht: DHMZ, PMC Split.",
			"Vor dem Auslaufen: Hafenkapitanat oder meteo.hr.",
			"Auf See: Rijeka, Split und Dubrovnik Radio auf UKW.",
			"Die Zeiten sind in UTC.",
		],
		source: "original",
	},
];

export default lessons;
