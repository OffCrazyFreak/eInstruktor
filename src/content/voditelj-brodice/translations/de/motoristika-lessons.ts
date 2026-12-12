import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-motora-i-taktovi",
		area: "motoristika",
		order: 1,
		title: "Motorarten und Takte",
		summary:
			"Benzin und Diesel, Zweitakt und Viertakt, Innenbord und Außenbord: worin sie sich unterscheiden und wie sie arbeiten.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die Motoren auf Booten (brodica) teilt man auf mehrere Arten ein:\n\n- nach Einbau: **Innenbordmotor** (im Rumpf) und **Außenbordmotor** (hängt am Heck)\n- nach Kraftstoff: **Benzinmotor** (Otto) und **Dieselmotor**\n- nach Arbeitsweise: **Zweitaktmotor** und **Viertaktmotor**\n- nach Zylinderzahl: Einzylinder- und Mehrzylindermotoren\n\nDu siehst immer öfter auch Elektromotoren, aber in der Prüfung wird nach Verbrennungsmotoren gefragt.",
			},
			{
				type: "table",
				level: "B",
				caption: "Benzin- und Dieselmotor",
				columns: ["", "Benzin (Otto)", "Diesel"],
				rows: [
					[
						"Kraftstoff",
						"Benzin (Zweitakter: Gemisch aus Benzin und Öl)",
						"Dieselkraftstoff (Gasöl)",
					],
					[
						"Wie das Gemisch entsteht",
						"Vergaser oder Einspritzung mischt Luft und Kraftstoff",
						"Es wird nur Luft angesaugt, der Kraftstoff wird später eingespritzt",
					],
					[
						"Zündung",
						"Zündfunke der Zündkerze nahe dem oberen Totpunkt",
						"Selbstzündung in stark erhitzter, verdichteter Luft",
					],
					[
						"Wichtige Teile",
						"Zündkerze, Vergaser oder Einspritzdüsen",
						"Hochdruckpumpe und Einspritzdüse, keine Zündkerze",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Beim Diesel verdichtet der Kolben reine Luft so stark, dass sie sich auf einige hundert Grad erhitzt (etwa 700 °C). Die Pumpe spritzt dann den Kraftstoff als feinen Nebel durch die Einspritzdüse ein, und er entzündet sich von selbst. Darum braucht ein Diesel keine Zündkerze.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Starte die Animation und verfolge Ventile und Kolben durch die vier Takte.",
				props: { mode: "four-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Der **Viertaktmotor** hat vier Takte:\n\n1. **Ansaugen**: Der Kolben geht nach unten, das Einlassventil ist offen, und das Gemisch strömt ein (beim Diesel nur Luft).\n2. **Verdichten**: Beide Ventile sind geschlossen, der Kolben geht nach oben und verdichtet.\n3. **Expansion (Arbeitstakt)**: Das Gemisch verbrennt, die Gase drücken den Kolben nach unten. Nur dieser Takt liefert Leistung.\n4. **Ausstoßen**: Das Auslassventil öffnet sich, der Kolben geht nach oben und schiebt die Gase hinaus.\n\nFür den ganzen Zyklus macht die Kurbelwelle zwei Umdrehungen.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Wechsle zum Zweitaktmotor und vergleiche.",
				props: { mode: "two-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Der **Zweitaktmotor** erledigt alles in zwei Takten, also in einer Umdrehung:\n\n1. **Ladungswechsel und Verdichten**: Frisches Gemisch strömt ein, die alten Gase strömen aus, der Kolben verdichtet.\n2. **Verbrennen und Arbeiten**: der Arbeitstakt.\n\nEr hat keine Ventile. Das Gemisch strömt durch **Kanäle** in der Zylinderwand ein und aus, die der Kolben öffnet und schließt.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Vier Takte: Ansaugen, Verdichten, Arbeiten, Ausstoßen.",
					"Zweitakt: Ladungswechsel und Verdichten, dann Verbrennen und Arbeiten. Keine Ventile, dafür Kanäle.",
					"Beim Benziner zündet die Zündkerze, der Diesel zündet von selbst durch die heiße, verdichtete Luft.",
					"Der einzige Takt, der Leistung liefert, ist das Arbeiten (Arbeitstakt).",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-001" },
			{ type: "check", level: "B", questionId: "motoristika-004" },
		],
		cheatSheet: [
			"Viertakt: Ansaugen, Verdichten, Arbeiten, Ausstoßen (zwei Umdrehungen der Welle).",
			"Zweitakt: zwei Takte, eine Umdrehung, Kanäle statt Ventile.",
			"Otto: Zündkerze und Zündfunke. Diesel: Einspritzdüse und Selbstzündung.",
			"Der Diesel hat weder Vergaser noch Zündkerze.",
		],
		source: "original",
	},
	{
		slug: "podmazivanje-i-hladenje",
		area: "motoristika",
		order: 2,
		title: "Schmierung und Kühlung",
		summary:
			"Wie Öl und Wasser den Motor schützen, und warum das Seewasserventil so wichtig ist.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Öl verringert die Reibung zwischen den beweglichen Teilen und führt einen Teil der Wärme ab. Ohne Öl frisst sich der Motor schnell fest.\n\n- **Zweitakt-Benziner**: Das Öl kommt zusammen mit dem Kraftstoff als **Gemisch**. Das Mischungsverhältnis hängt vom Motor ab. Neuere Motoren haben einen eigenen Öltank und dosieren das Öl selbst.\n- **Viertakter**: Das Öl steht in der **Ölwanne** (Kurbelgehäuse) am Boden des Motors, und die Ölpumpe drückt es durch Kanäle. Den Stand prüfst du mit dem **Ölmessstab**.\n\nDas Öl wird nach der Zahl der Betriebsstunden gewechselt, die der Hersteller vorschreibt.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Fällt der Öldruck plötzlich ab, **stelle den Motor sofort ab**. Ein Motor ohne Schmierung wird in kurzer Zeit beschädigt, und Öl, das irgendwo ausläuft, kann im Meer landen.",
			},
			{
				type: "table",
				level: "B",
				caption: "Kühlarten",
				columns: ["Art", "Funktionsweise", "Hinweis"],
				rows: [
					[
						"Luftkühlung",
						"Ein Lüfter und Rippen am Motor führen die Wärme ab",
						"Prüfe, ob der Lüfter frei ist",
					],
					[
						"Direkte Wasserkühlung",
						"Seewasser läuft durch den Motor und wieder hinaus",
						"Günstiger und häufiger",
					],
					[
						"Indirekte Wasserkühlung",
						"Süßwasser kreist durch den Motor, und dieses wird im Wärmetauscher vom Seewasser gekühlt",
						"Der Motor ist vor Salz geschützt",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "cooling-circuit",
				caption:
					"Wechsle zwischen direkter und indirekter Kühlung und verfolge, wohin welches Wasser fließt.",
				props: { mode: "direct" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Bei der Wasserkühlung tritt Seewasser durch das **Seewasserventil** am Rumpf ein. **Öffne** es vor dem Starten, sonst hat der Motor keine Kühlung. Nach dem Abstellen ist es ratsam, es zu **schließen**, denn Dichtungen können nachgeben, und das Boot (brodica) kann volllaufen.\n\nAm Außenbordmotor sieh seitlich am Gehäuse nach dem **Kontrollstrahl** des Wassers. Fehlt der Strahl, funktioniert die Kühlung nicht.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Der Zweitakt-Benziner wird durch das Gemisch aus Öl und Kraftstoff geschmiert.",
					"Der Viertakter hat Ölwanne und Ölpumpe, der Stand wird mit dem Messstab geprüft.",
					"Seewasserventil: vor dem Starten öffnen, nach dem Abstellen schließen.",
					"Kein Kontrollstrahl am Außenbordmotor: Die Kühlung funktioniert nicht.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-008" },
			{ type: "check", level: "B", questionId: "motoristika-011" },
		],
		cheatSheet: [
			"Zweitakt: Öl im Kraftstoff (Gemisch). Viertakt: Ölwanne, Pumpe, Messstab.",
			"Plötzlicher Öldruckabfall: Motor sofort abstellen.",
			"Kühlung: Luft, direkt mit Wasser (Seewasser), indirekt mit Wasser (Süßwasser und Wärmetauscher).",
			"Seewasserventil vor dem Starten öffnen, nach dem Abstellen schließen.",
		],
		source: "original",
	},
	{
		slug: "priprema-upucivanje-i-nadzor",
		area: "motoristika",
		order: 3,
		title: "Vorbereiten, Starten und Überwachen des Motors",
		summary:
			"Was du vor dem Start prüfst, wie du den Motor startest und abstellst und was dir die Instrumente sagen.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "remember",
				level: "B",
				title: "Vor dem Start prüfen",
				items: [
					"Ob genug Kraftstoff da ist, mit Reserve.",
					"Ob die Kraftstoffleitung vom Tank zum Motor offen und intakt ist.",
					"Den Ölstand (mit dem Messstab) oder beim Zweitakter das Gemisch.",
					"Kühlung: Seewasserventil offen oder Lüfter frei.",
					"Die Batterie, wenn der Motor mit dem Elektrostarter gestartet wird.",
					"Ob der Propeller frei ist (keine Leine und kein Netz darum).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Einen Benzinmotor in einem geschlossenen Raum darfst du erst starten, wenn du den Raum **mit dem Gebläse gelüftet** hast. Benzindämpfe sind schwerer als Luft, sammeln sich unten, und ein Funke kann sie entzünden. Der Einbau muss so sein, dass sich der Motor vor dem Lüften nicht starten lässt.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bilge-ventilation",
				caption:
					"Gehe die Schritte vor dem Start durch und sieh, wohin die Dämpfe abziehen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**So wird ein Motor gestartet (angelassen):**\n\n- kleiner Außenbordmotor: mit dem Seilzug oder mit dem Elektrostarter\n- kleiner Diesel: von Hand, mit Dekompressionshebel und Schwungrad\n- größere Motoren: mit dem Elektrostarter (aus der Batterie)\n- sehr große: mit Druckluft\n\nVor dem Start muss der Schalthebel in der **Neutralstellung (Leerlauf des Getriebes)** stehen. Befestige am Außenbordmotor die **Reißleine** (den Schalter) an dir: Wenn du fällst, geht der Motor aus.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Bis der Motor seine Betriebstemperatur erreicht hat, fahre ruhig, ohne hohe Drehzahl und volle Last. Zum Abstellen nimm das Gas auf Standgas zurück, lass den Motor kurz in Neutralstellung laufen und stelle ihn dann ab.",
			},
			{
				type: "table",
				level: "B",
				caption: "Instrumente zur Motorüberwachung",
				columns: ["Instrument", "Was es anzeigt"],
				rows: [
					["Manometer", "Den Öldruck"],
					["Thermometer", "Die Temperatur der Kühlflüssigkeit (und des Öls)"],
					["Drehzahlmesser", "Die Drehzahl des Motors pro Minute"],
					["Voltmeter", "Die Spannung der Batterie und der Ladung"],
					["Amperemeter", "Die Stärke des Lade- oder Verbrauchsstroms"],
					["Tankanzeige", "Wie viel Kraftstoff im Tank ist"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Sieh dir das Instrumentenbrett an und welche Anzeigen normal sind.",
				props: { mode: "instruments" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Den Motor überwachst du auch ohne Instrumente: mit dem **Gehör** (Veränderung des Geräuschs), mit den **Augen** (Rauch, Kontrollstrahl) und mit der **Hand** am austretenden Wasser (es darf nicht heiß sein).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Normal sind etwa 60 bis 80 °C und ein Öldruck von etwa 3 bar, je nach Motor. Für die Prüfung ist es nützlich zu wissen, was welches Instrument anzeigt und was eine plötzliche Änderung bedeutet.",
			},
			{ type: "check", level: "B", questionId: "motoristika-013" },
			{ type: "check", level: "B", questionId: "motoristika-016" },
		],
		cheatSheet: [
			"Vor dem Start: Kraftstoff, Zufuhr, Öl, Kühlung, Batterie, freier Propeller.",
			"Benzinmotor im geschlossenen Raum: zuerst mit dem Gebläse lüften.",
			"Gestartet wird in Neutralstellung, mit angehängter Reißleine.",
			"Das Manometer zeigt den Öldruck, das Thermometer die Temperatur, das Voltmeter die Spannung.",
			"Bis zur Betriebstemperatur fährst du ruhig.",
		],
		source: "original",
	},
	{
		slug: "kvarovi-i-dijagnostika",
		area: "motoristika",
		order: 4,
		title: "Störungen und Diagnose",
		summary:
			"Wie du eine Störung an ihren Zeichen erkennst, was du auf See selbst tun kannst und wie du bei Überhitzung oder Brand reagierst.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Eine Störung kündigt sich meist an. Achte auf:\n\n- Abfall der Spannung, der Drehzahl oder des **Öldrucks**\n- Anstieg der **Temperatur**\n- fehlenden Kontrollstrahl des Wassers\n- verändertes Geräusch, starke Vibrationen oder ungewöhnlichen Rauch",
			},
			{
				type: "table",
				level: "B",
				caption: "Zeichen, mögliche Ursache und was zu tun ist",
				columns: ["Zeichen", "Mögliche Ursache", "Was zu tun ist"],
				rows: [
					[
						"Benziner springt nicht an",
						"Kein Kraftstoff, Zufuhr geschlossen, verölte Zündkerze, Reißleine abgezogen",
						"Prüfe Kraftstoff und Zufuhr, reinige oder wechsle die Zündkerze, stecke die Reißleine wieder an",
					],
					[
						"Diesel springt nicht an oder geht aus",
						"Verschmutzter Kraftstoff- oder Luftfilter, Luft im Kraftstoff, schwache Batterie",
						"Reinige oder wechsle die Filter, prüfe die Batterie",
					],
					[
						"Temperatur steigt, kein Strahl",
						"Verschlissener Impeller (Gummirad der Pumpe), verstopfter Einlass (Tüte, Algen), geschlossenes Ventil",
						"Nimm das Gas auf Standgas zurück; kommt kein Strahl, stelle den Motor ab und prüfe Einlass und Impeller",
					],
					[
						"Öldruck fällt plötzlich",
						"Wenig Öl oder Pumpenschaden",
						"Stelle den Motor sofort ab",
					],
					[
						"Starke Vibrationen",
						"Etwas hat sich um den Propeller gewickelt oder der Propeller ist beschädigt",
						"Stelle den Motor ab und sieh dir den Propeller an",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Überhitzung:** Steigt die Temperatur weiter, auch nachdem du das Gas zurückgenommen hast, stelle den Motor ab und suche die Ursache.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Bevor du den Propeller oder den Motor mit der Hand anfasst, **stelle den Motor ab** und ziehe den Schlüssel oder die Reißleine ab. Ein Propeller, der sich versehentlich in Bewegung setzt, verletzt schwer.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Der Motor ist ausgegangen und startet nicht:** Achte zuerst darauf, dass dich Wind oder Strömung nicht auf die Küste oder einen Felsen treiben. Ist es flach genug, **ankere** (usidri se). Suche dann in Ruhe die Störung. Brauchst du Hilfe, melde dich über UKW-Funk mit der Meldung **PAN PAN** (Dringlichkeit). Sind Menschen in unmittelbarer Lebensgefahr, ist es **MAYDAY**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ersatzteile und Werkzeug",
				items: [
					"Benziner: Zündkerzen, Propellersicherung (Scherstift) und Werkzeug.",
					"Diesel: Einspritzdüsen, Luft-, Öl- und Kraftstofffilter und Werkzeug.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Brand im Motorraum:** Stelle den Motor ab, schließe die Kraftstoffzufuhr und öffne die Abdeckung nicht weit. Die weiteren Schritte und die Löschmittel stehen in der Lektion Brand an Bord.",
			},
			{ type: "check", level: "B", questionId: "motoristika-019" },
			{ type: "check", level: "B", questionId: "motoristika-022" },
		],
		cheatSheet: [
			"Zeichen einer Störung: Abfall von Öldruck, Spannung oder Drehzahl, steigende Temperatur, kein Strahl.",
			"Überhitzung: Gas zurücknehmen, Temperatur beobachten, Seewassereinlass prüfen.",
			"Öldruck fällt: Motor sofort abstellen.",
			"Motor steht: Lass dich nicht auf die Küste treiben, ankere, wenn nötig PAN PAN.",
			"Brennenden Kraftstoff löschst du nicht mit Wasser.",
		],
		source: "original",
	},
	{
		slug: "akumulator-i-instalacije",
		area: "motoristika",
		order: 5,
		title: "Batterie und Bordinstallationen",
		summary:
			"Batteriearten, Reihen- und Parallelschaltung, Wartung und Gefahren, und welche Installationen ein Boot hat.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Eine Batterie liefert nur **Gleichstrom**. Auf dem Boot (brodica) startet sie den Motor und versorgt UKW-Funk, Lichter und andere Geräte. Eine Zelle hat eine Spannung von **2 V**: Sechs Zellen ergeben **12 V**, zwölf Zellen **24 V**.",
			},
			{
				type: "table",
				level: "B",
				caption: "Batteriearten",
				columns: ["Art", "Elektrolyt", "Wartung"],
				rows: [
					[
						"Blei (am häufigsten)",
						"Verdünnte Schwefelsäure",
						"Elektrolytstand prüfen, destilliertes Wasser nachfüllen",
					],
					["Stahl (teurer)", "Verdünnte Kalilauge", "Ähnlich wie bei Blei"],
					[
						"Trocken verschlossen und Gel",
						"Gebunden, kann nicht auslaufen",
						"Nur saubere Anschlüsse",
					],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Beispiel: zwei Batterien mit je 12 V und 100 Ah",
				columns: ["Schaltung", "Was sich addiert", "Ergebnis"],
				rows: [
					["Reihenschaltung (Plus an Minus)", "Spannung", "24 V, 100 Ah"],
					[
						"Parallelschaltung (Plus an Plus, Minus an Minus)",
						"Kapazität und Strom",
						"12 V, 200 Ah",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "battery-wiring",
				caption: "Wechsle zwischen Reihen- und Parallelschaltung.",
			},
			{
				type: "remember",
				level: "B",
				title: "Wartung",
				items: [
					"Der Elektrolyt muss etwa 1 cm über den Platten stehen. Sinkt er, fülle destilliertes Wasser nach.",
					"Halte die Anschlüsse (Klemmen) sauber und fette sie mit Schutzfett ein.",
					"Befestige die Batterie fest, damit sie sich bei Wellengang nicht bewegt.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Eine Bleibatterie gibt beim Laden **explosives Gas** (Wasserstoff) ab. Stelle sie in einem belüfteten Raum auf, ohne Funken und Flamme. Der Elektrolyt greift Haut, Kleidung und Rumpf an. Klemme beim Abnehmen zuerst den **Minuspol** ab und beim Anschließen als Letzten an, damit du mit dem Schraubenschlüssel keinen Kurzschluss auslöst.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Bordinstallationen** sind alle Rohre und Leitungen auf dem Boot:\n\n- elektrische Leitungen\n- Kraftstoffzufuhr\n- Ölleitungen (z. B. die Hydraulik der Steuerung)\n- Kühlwasser des Motors\n- Trink- und Brauchwasser\n- Leitungen der Abwassertanks (Schwarzwasser) und der Bilge\n\nDer Boden im Motorraum sollte aus rutschfestem Blech sein. Wische jeden Fleck von Öl oder Kraftstoff sofort auf.",
			},
			{ type: "check", level: "B", questionId: "motoristika-025" },
			{ type: "check", level: "B", questionId: "motoristika-027" },
		],
		cheatSheet: [
			"Die Batterie liefert Gleichstrom; eine Zelle hat 2 V, 6 Zellen ergeben 12 V.",
			"Die Reihenschaltung addiert die Spannung, die Parallelschaltung die Kapazität (den Strom).",
			"Der Elektrolyt steht etwa 1 cm über den Platten, nachgefüllt wird destilliertes Wasser.",
			"Beim Laden entsteht explosives Gas: lüften, keine Funken.",
		],
		source: "original",
	},
	{
		slug: "tocenje-goriva",
		area: "motoristika",
		order: 6,
		title: "Sicheres Tanken",
		summary:
			"Die Reihenfolge der Schritte an der Bootstankstelle und was du mit verschüttetem Kraftstoff tust.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Tanken ist einer der gefährlichsten Momente auf dem Boot (brodica): Kraftstoffdämpfe, statische Elektrizität und ein einziger Funke können einen Brand oder eine Explosion auslösen. Darum gibt es eine feste Reihenfolge.",
			},
			{
				type: "example",
				level: "B",
				title: "Reihenfolge an der Tankstelle",
				markdown:
					"1. Lege an und **befestige das Boot fest**.\n2. **Stelle den Motor ab** und alle Geräte, die Funken schlagen können.\n3. **Lass die Passagiere aussteigen**, an Bord bleibt nur die Besatzung.\n4. **Rauchverbot** und kein offenes Feuer.\n5. Halte den **Feuerlöscher** bereit.\n6. **Schließe die Öffnungen** an Deck, damit keine Dämpfe ins Innere gelangen.\n7. Leite die **statische Elektrizität** ab (Erdungszange oder Zapfpistole ständig in Kontakt mit dem Tankstutzen).\n8. Tanke. Der Skipper bleibt die ganze Zeit **an der Zapfstelle**.\n9. **Lüfte** nach dem Tanken Motorraum und Tankraum mit dem Gebläse.\n10. Erst dann **starte den Motor** und **lass die Passagiere an Bord**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fuelling-order",
				caption:
					"Bring die Reihenfolge an der Tankstelle in Ordnung: Motor und Passagiere ändern ihren Zustand erst bei ihrem Schritt.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Verschütteten Kraftstoff **spüle niemals mit Wasser** ins Meer. Wische ihn mit einem trockenen Lappen oder einem Aufsaugmittel (z. B. Sägemehl) auf und entsorge ihn an der dafür gekennzeichneten Stelle.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Laufe immer mit **genug Kraftstoff und einer Reserve** aus, in einem Tank zugelassener Bauart. Eine praktische Regel, die viele auf dem Wasser anwenden: ein Drittel des Kraftstoffs für die Hinfahrt, ein Drittel für die Rückfahrt und ein Drittel als Reserve.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Passagiere steigen vor dem Tanken aus und erst wieder ein, wenn der Motor nach dem Lüften läuft.",
					"Motor aus, nicht rauchen, Feuerlöscher bereit, Öffnungen zu.",
					"Der Skipper bleibt immer an der Zapfstelle.",
					"Verschütteter Kraftstoff wird aufgewischt, nicht abgespült.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-029" },
			{ type: "check", level: "B", questionId: "motoristika-031" },
		],
		cheatSheet: [
			"Festmachen, Motor aus, Passagiere aussteigen lassen, nicht rauchen, Feuerlöscher bereit, Öffnungen schließen.",
			"Statische Elektrizität vor und während des Tankens ableiten.",
			"Nach dem Tanken lüften, dann den Motor starten, dann die Passagiere an Bord lassen.",
			"Verschütteter Kraftstoff: trockener Lappen oder Aufsaugmittel, niemals Wasser.",
		],
		source: "original",
	},
	{
		slug: "zastita-mora",
		area: "motoristika",
		order: 7,
		title: "Schutz des Meeres vor Verschmutzung",
		summary:
			"Was ins Meer darf und was nicht, wohin mit Öl, Müll und Abwasser und wie du auf ausgelaufenes Öl reagierst.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Die Regeln gegen Verschmutzung durch Fahrzeuge stammen aus dem internationalen Übereinkommen **MARPOL** und aus den kroatischen Vorschriften. Die Grundregel ist einfach: **Öl, Kraftstoff und Müll gehören nicht ins Meer.** „Öl“ ist der Sammelbegriff für Erdöl und alle seine Derivate, also auch für Kraftstoff.",
			},
			{
				type: "table",
				level: "B",
				caption: "Wohin mit Abfall",
				columns: ["Abfall", "Was damit tun"],
				rows: [
					["Altöl, Filter", "In einen Behälter für Altöl, an Land abgeben"],
					[
						"Ölhaltiges Wasser aus der Bilge",
						"Nicht ins Meer pumpen; Öl mit Aufsaugmittel aufnehmen, im Hafen abgeben",
					],
					[
						"Abwasser (Schwarzwasser)",
						"Wird im Tank gesammelt und an der Anlage im Hafen oder in der Marina entleert",
					],
					[
						"Müll, Plastik, Glas",
						"In einen Sack oder Eimer, an Land entsorgen",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Auf dem Boot (brodica) muss ein Behälter für Altöl sein.",
					"Bewahre Ölvorräte so auf, dass sie nicht ins Meer laufen können, auch wenn die Verpackung beschädigt wird.",
					"Plastik und Glas zersetzen sich im Meer erst nach Hunderten von Jahren.",
					"Melde jede Verschmutzung, die du siehst, dem Hafenkapitanat (lučka kapetanija).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Ölaustritt von deinem Boot:** Stoppe die Quelle, grenze den Fleck ein (z. B. mit einer Leine oder einer schwimmenden Ölsperre) und nimm mit Aufsaugmitteln auf, was du kannst. Informiere sofort das nächste **Hafenkapitanat** oder seine Außenstelle (ispostava) (oder rufe **195** an). Es folgt ein Verfahren wegen einer Ordnungswidrigkeit, und die Strafen sind hoch.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die **Ballasttanks** großer Schiffe nehmen in einem Hafen Meerwasser auf und geben es in einem anderen wieder ab. Mit diesem Wasser reisen auch fremde Arten von Organismen mit, deshalb darf Ballastwasser nur nach den Regeln getauscht und abgelassen werden. Auf dem Boot ist für dich wichtiger zu wissen, dass die **Abwassertanks** ein eigenes Ventil haben, das du auf See nicht öffnest.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Für Boote gilt: Die Verordnung über Boote (Pravilnik o brodicama, NN 13/20, 4.1.15 bis 4.1.18) verbietet das Einleiten von Öl, Sanitärabwasser und Müll ins Meer in jeder Entfernung. MARPOL Anlage V (das Mittelmeer ist ein Sondergebiet) erlaubt nur zerkleinerte Lebensmittelabfälle in 12 NM Entfernung oder weiter.",
			},
			{ type: "check", level: "B", questionId: "motoristika-033" },
			{ type: "check", level: "B", questionId: "motoristika-035" },
		],
		cheatSheet: [
			"Öl, Kraftstoff und Müll gehören nicht ins Meer (MARPOL).",
			"Ein Behälter für Altöl ist Pflicht.",
			"Abwasser kommt in den Tank und wird im Hafen entleert.",
			"Ölaustritt: Quelle stoppen, eingrenzen, aufsaugen, dem Hafenkapitanat melden oder unter 195.",
		],
		source: "original",
	},
];

export default lessons;
