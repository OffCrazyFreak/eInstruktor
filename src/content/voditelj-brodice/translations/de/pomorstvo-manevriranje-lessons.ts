import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Bootstypen und Bauweise",
		summary:
			"Pasara, gajeta, leut und andere: woran du sie erkennst und woraus sie gebaut werden.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Boote (brodice) lassen sich auf mehrere Arten einteilen:\n\n- nach **Verwendung**: für den persönlichen Gebrauch (osobne), gewerbliche (gospodarske), öffentliche (javne);\n- nach **Antrieb**: Ruder, Segel, Motor;\n- nach **Rumpfform**: Verdrängerboote (sie fahren durch das Wasser), Gleitboote (sie heben sich und gleiten über die Oberfläche), Katamarane;\n- nach **Typ**, und dazu gehören unsere traditionellen Boote.",
			},
			{
				type: "table",
				level: "B",
				caption: "Traditionelle Bootstypen",
				columns: ["Typ", "Woran du ihn erkennst"],
				rows: [
					[
						"Pasara",
						"gerade abgeschnittenes Heck (krma), der Spiegel (zrcalo); spitzer Bug (pramac); ein häufiges Boot für Ausflüge",
					],
					[
						"Gajeta",
						"spitzer Bug und spitzes Heck, breit und stabil; ein Fischerboot",
					],
					["Guc", "ähnlich wie die Gajeta, aber schmaler"],
					[
						"Leut",
						"spitzer Bug und spitzes Heck, am Bug ein vorspringender Schnabel (rilo)",
					],
					["Batana", "flacher Boden und flaches Heck; ein kleines Fischerboot"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Bootstypen: Tippe einen Typ an und vergleiche den Rumpf von der Seite und von oben",
				props: { type: "gajeta" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Dazu kommen **Gleitboote** (gliseri), **Wassermotorräder** (skuteri) und **Segelboote**.\n\n**Materialien:** meist **Glasfaserkunststoff** und **Holz**. Kleinere Boote werden aus **Gummi** gebaut (Schlauchboote, oft mit festem Boden und Luftschläuchen, die sogenannten Tubusi), und es gibt auch Aluminium, Stahl und wasserfestes Sperrholz.\n\nHolzboote können Planken haben, die Kante an Kante oder überlappend liegen, und Schlauchboote werden geklebt.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Die Pasara hat einen Spiegel, ein gerade abgeschnittenes Heck.",
					"Gajeta und Leut haben einen spitzen Bug und ein spitzes Heck.",
					"Die Batana hat einen flachen Boden.",
					"Die häufigsten Materialien: Glasfaserkunststoff und Holz.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-001" },
		],
		cheatSheet: [
			"Pasara: Spiegel am Heck.",
			"Gajeta: spitzer Bug und spitzes Heck, breit.",
			"Guc: schmalere Gajeta; Leut: vorspringender Schnabel am Bug.",
			"Batana: flacher Boden, flaches Heck.",
			"Materialien: Glasfaserkunststoff, Holz, Gummi, Aluminium.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Abmessungen und Stabilität",
		summary:
			"Länge, Breite, Höhe und Tiefgang, und warum ein Boot nicht falsch beladen sein darf.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Die wichtigsten Abmessungen",
				columns: ["Abmessung", "Was sie misst"],
				rows: [
					[
						"Rumpflänge",
						"vom äußersten vorderen bis zum äußersten hinteren Punkt des Rumpfes, ohne Ruder, Bugspriet und Heckplattformen",
					],
					["Breite", "größter Abstand zwischen den Bordseiten (bokovi)"],
					["Höhe", "vom Kiel bis zum Deck oder zum Rand der Bordseite"],
					[
						"Tiefgang (gaz)",
						"vom Kiel bis zur Wasserlinie, wie tief das Boot eintaucht",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "Länge, Breite, Höhe und Tiefgang an einem Boot",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Stabilität** ist die Fähigkeit eines Bootes (brodica), sich von selbst wieder aufzurichten, wenn eine Welle, der Wind oder eine plötzliche Kurve es zur Seite neigt.\n\nDer größte Feind der Stabilität eines kleinen Bootes sind **Personen, die sich auf einer Seite sammeln**, oder wenn alle gleichzeitig aufstehen. Dasselbe gilt für Ladung, die rutscht.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"So belädst du ein Boot:\n\n- verteile die Ladung gleichmäßig über Länge und Breite;\n- **schwere Dinge nach unten**, leichtere nach oben;\n- sichere die Ladung, damit sie sich nicht verschiebt;\n- nimm nicht mehr Personen und Ladung mit, als in der Eintragungsbescheinigung (upisni list) steht.\n\nGewerbliche Boote haben auf beiden Seiten eine **Lastwasserlinie** eingezeichnet. Liegt sie unter Wasser, ist das Boot überladen.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Eine Fahrt mit Schlagseite zu einer Seite oder mit einem Bug, der zu tief eingetaucht oder zu hoch angehoben ist, ist gefährlich, unbequem und verbraucht mehr Kraftstoff. Verteile die Personen vor dem Auslaufen so, dass das Boot gerade liegt.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Der Tiefgang ist der Abstand vom Kiel bis zur Wasserlinie.",
					"Schwere Dinge kommen nach unten und in die Mitte.",
					"Bei einem kleinen Boot ist es am gefährlichsten, wenn alle auf einer Seite sind.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-005" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-007" },
		],
		cheatSheet: [
			"Abmessungen: Länge, Breite, Höhe, Tiefgang.",
			"Stabilität: Das Boot richtet sich von selbst auf.",
			"Ladung unten, gleichmäßig, gesichert.",
			"Gewerbliche Boote: Lastwasserlinie auf beiden Seiten.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Taue und ihre Pflege",
		summary:
			"Woraus Taue bestehen, wie du sie pflegst und wann du sie wegwirfst.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Auf einem Boot (brodica) machst du mit Tauen fest, ankerst, schleppst und rettest. Heute bestehen fast alle Taue aus **Kunstfasern**: Sie sind stark, faulen nicht und nehmen nicht viel Wasser auf. Viele schwimmen auch, sodass sie nicht im Propeller landen.\n\n**Stahldrahtseile** siehst du auf Fischerbooten, Frachtbooten und Segelbooten. Taue aus Pflanzenfasern sind heute selten, weil sie faulen.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"So pflegst du ein Tau:\n\n- schütze es vor der **Sonne**, weil UV-Strahlen die Fasern schwächen;\n- spül es ab und trockne es, bevor du es verstaust;\n- zieh es nicht über scharfe Kanten;\n- leg es kreisförmig auf, damit es sich nicht verheddert.\n\nWenn du **gerissene Fäden**, eine abgenutzte Stelle oder eine harte, rissige Stelle siehst, ersetze das Tau.",
			},
			{
				type: "remember",
				level: "common",
				title: "Merke",
				items: [
					"Taue bestehen heute aus Kunstfasern.",
					"Sonne und Scheuern sind die größten Feinde eines Taus.",
					"Gerissene Fäden bedeuten: Tau ersetzen.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"Taue aus Kunstfasern: stark, faulen nicht.",
			"Stahldrahtseil: Fischer- und Frachtboote und Segelboote.",
			"Vor Sonne und scharfen Kanten schützen.",
			"Gerissene Fäden: Tau sofort ersetzen.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "Knoten, die du kennen musst",
		summary:
			"Palstek, Kreuzknoten, Schotstek, Webeleinstek, Ankerstek und Achtknoten: wie du sie knüpfst und wozu sie dienen.",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"In der Prüfung musst du wahrscheinlich einen oder zwei Knoten knüpfen, meist den **Palstek (pašnjak)**. Ein guter Seemannsknoten hält unter Last und lässt sich leicht lösen, wenn du ihn entlastest.\n\nZwei Namen, die du hören wirst: Das **laufende Ende** ist das Ende des Taus, mit dem du knüpfst, und das **stehende Ende** ist der Rest des Taus.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Palstek Schritt für Schritt",
				props: { knot: "pasnjak" },
			},
			{
				type: "example",
				level: "common",
				title: "Palstek in vier Schritten",
				markdown:
					"1. Mach am stehenden Ende eine kleine Schlaufe („Loch“). Der Teil zum laufenden Ende hin liegt über dem stehenden Ende.\n2. Führe das laufende Ende von unten nach oben durch das Loch.\n3. Führe das Ende hinter dem stehenden Ende herum.\n4. Führe das Ende durch dasselbe Loch wieder nach unten und zieh fest.\n\nMerkhilfe: Das Kaninchen kommt aus dem Loch, läuft um den Baum und geht zurück ins Loch.",
			},
			{
				type: "table",
				level: "common",
				caption: "Welcher Knoten wofür",
				columns: ["Knoten", "Wozu er dient"],
				rows: [
					[
						"Palstek",
						"feste Schlaufe am Ende eines Taus, die sich nicht zuzieht; zum Festmachen an einem Poller, zum Retten einer Person",
					],
					["Kreuzknoten (muški uzao)", "verbindet zwei Taue gleicher Dicke"],
					[
						"Schotstek (zastavni uzao)",
						"verbindet zwei Taue unterschiedlicher Dicke oder ein Tau mit der Schlaufe einer Flagge",
					],
					[
						"Webeleinstek (vrzni uzao)",
						"schnelle Befestigung an einem Pfosten, einer Reling oder einem Poller; zum Aufhängen von Fendern",
					],
					[
						"Ankerstek (sidreni uzao)",
						"ein Tau am Ring (Auge) des Ankers oder am Schäkel der Ankerkette befestigen",
					],
					[
						"Achtknoten (osmica)",
						"Verdickung am Ende, damit das Tau nicht durch einen Block oder ein Loch rutscht",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Vergleich: Kreuzknoten, Schotstek und Webeleinstek",
				props: { knot: "muski", compare: ["muski", "zastavni", "vrzni"] },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Den Kreuzknoten knüpfst du so: rechtes Ende über das linke, dann linkes über das rechte. Wenn du beide Male dasselbe Ende auf dieselbe Seite legst, entsteht ein „falscher Kreuzknoten“, der leicht nachgibt. Der Webeleinstek kann rutschen, wenn sich die Last ständig ändert; sichere ihn bei längerem Festmachen deshalb mit einem weiteren halben Schlag.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Schotstek Schritt für Schritt: Die Schlaufe machst du am dickeren Tau, das dünnere wird um sie herumgeführt",
				props: { knot: "zastavni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Webeleinstek Schritt für Schritt",
				props: { knot: "vrzni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Achtknoten Schritt für Schritt",
				props: { knot: "osmica" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Ankerstek Schritt für Schritt: Er hält auch, wenn das Tau ständig zieht und nachlässt",
				props: { knot: "sidreni" },
			},
			{
				type: "example",
				level: "common",
				title: "Ankerstek in vier Schritten",
				markdown:
					"1. Führe das laufende Ende **zweimal** durch den Ankerring oder den Schäkel der Kette. Lass den zweiten Törn etwas locker.\n2. Führe das Ende über das stehende Ende und **unter beiden Törns** hindurch. Das ist der erste halbe Schlag.\n3. Führe das Ende noch einmal um das stehende Ende und durch die Schlaufe, die du gerade gemacht hast. Das ist der zweite halbe Schlag.\n4. Zieh fest und binde das Ende mit einer dünnen Leine am stehenden Ende fest, denn den Anker löst du nicht jeden Tag.\n\nÜbe den Knoten an einem echten Tau, bis die Bewegungen in deinen Händen sitzen.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Am häufigsten werden der Kreuzknoten, der Palstek, der Webeleinstek und der Schotstek verlangt. Übe außerdem den Achtknoten, den Bojenknoten (plutačni uzao, für den Ring einer Boje), den Ankerstek und den Stopperstek (štipni uzao).",
			},
			{
				type: "remember",
				level: "common",
				title: "Merke",
				items: [
					"Palstek: eine Schlaufe, die sich nicht zuzieht.",
					"Kreuzknoten: zwei gleiche Taue. Schotstek: zwei verschiedene.",
					"Webeleinstek: schnell an Pfosten oder Fender. Ankerstek: Tau am Anker.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-010",
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-012",
			},
		],
		cheatSheet: [
			"Palstek: feste Schlaufe, der wichtigste Prüfungsknoten.",
			"Kreuzknoten: zwei Taue gleicher Dicke.",
			"Schotstek: zwei Taue unterschiedlicher Dicke.",
			"Webeleinstek: schnelle Befestigung an Pfosten oder Fender.",
			"Ankerstek: zwei Törns durch den Ankerring, zwei halbe Schläge, Ende festgebunden.",
			"Achtknoten: Das Ende rutscht nicht durch.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "Kräfte auf das Boot, Propeller und Ruder",
		summary:
			"Was dein Boot herumschiebt und wie der Propeller beim Rückwärtsfahren das Heck zur Seite versetzt.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Wenn du manövrierst, wirken zwei Arten von Kräften auf das Boot:\n\n- **äußere**: Wind, Strömung, Wellen und flaches Wasser;\n- **innere**, die du selbst steuerst: Propeller, Ruder, Anker und Taue.\n\nWer gut manövriert, nutzt die äußeren Kräfte, wenn sie helfen, und mindert sie, wenn sie stören.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Das **Ruder (kormilo)** wirkt, weil Wasser darüber strömt. Wenn du vorwärts fährst, trifft der Propellerstrahl auf das Ruder, und das Boot gehorcht gut. Wenn du **rückwärts** fährst, wirkt das Ruder kaum.\n\nEin klassisches Ruder lässt sich auf jede Seite bis etwa 35 Grad drehen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Radeffekt (izboj krme).** Ein Propeller, der sich bei Vorausfahrt nach rechts dreht, heißt **rechtsdrehend**. Wenn du mit ihm rückwärts fährst, wird das Heck (krma) nach **links** versetzt. Ein linksdrehender Propeller versetzt das Heck nach rechts.\n\nDeshalb legst du mit einem rechtsdrehenden Propeller leichter mit **Backbord** (lijevi bok) an: Eine kurze Rückwärtsfahrt am Ende stoppt das Boot und zieht das Heck ans Ufer.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption:
					"Wechsle Propeller und Fahrtrichtung und sieh, wohin das Heck geht.",
				props: { propeller: "desnokretni", gear: "krmom" },
			},
			{
				type: "example",
				level: "B",
				title: "Zwei Motoren",
				markdown:
					"Ein Boot mit zwei Propellern hat meist Propeller, die sich nach außen drehen, sodass sich der Radeffekt aufhebt. Drehung auf der Stelle nach links: **rechter Motor vorwärts, linker rückwärts**. Nach rechts umgekehrt.\n\nManche Boote haben auch ein **Bugstrahlruder**, einen kleinen Propeller im Bug (pramac), der den Bug nach links oder rechts drückt.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Äußere Kräfte: Wind, Strömung, Wellen, flaches Wasser.",
					"Rückwärtsfahrt: Das Ruder wirkt kaum.",
					"Ein rechtsdrehender Propeller versetzt das Heck beim Rückwärtsfahren nach links, deshalb legst du mit Backbord an.",
					"Drehung nach rechts mit zwei Motoren: linker vorwärts, rechter rückwärts.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-015" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-016" },
		],
		cheatSheet: [
			"Äußere Kräfte: Wind, Strömung, Wellen, flaches Wasser.",
			"Innere Kräfte: Propeller, Ruder, Anker, Taue.",
			"Rechtsdrehender Propeller rückwärts: Das Heck geht nach links.",
			"Leichteres Anlegen: mit der Seite entgegen der Drehrichtung des Propellers.",
			"Zwei Propeller, Drehung nach rechts: linker vorwärts, rechter rückwärts.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Anlegen und Festmachen",
		summary:
			"Wie du dich vorbereitest, dich dem Ufer näherst und das Boot mit drei Leinen oder mediterran (četverovez) festmachst.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Bereite vor dem Anlegen alles rechtzeitig vor: Häng die **Fender** an der Seite auf, an der du anlegst, leg die Festmacher am Bug (pramac) und am Heck (krma) bereit und sag der Besatzung, wer was tut. Niemand springt an Land, bevor das Boot steht.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Fahr **langsam** an, mit wenig Gas, denn langsam kannst du immer korrigieren, schnell nicht. Wann immer du kannst, fahr **mit dem Bug in den Wind** oder die Strömung an: So stehst du leichter auf der Stelle und hast die Kontrolle.\n\nWenn der Wind stark vom Ufer oder zum Ufer weht und du nicht sicher anfahren kannst, dreh dich am Anker und leg mit dem Heck an.",
			},
			{
				type: "table",
				level: "B",
				caption: "Leinen für das Festmachen längsseits",
				columns: ["Leine", "Wozu sie dient"],
				rows: [
					["Vorleine (pramčani konop)", "hält den Bug am Ufer"],
					["Achterleine (krmeni konop)", "hält das Heck am Ufer"],
					[
						"Spring (špring)",
						"verhindert, dass das Boot am Ufer vor oder zurück rutscht",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ein Boot kann festgemacht werden:\n\n- **längsseits** (vez bokom) am Ufer oder an einem anderen Fahrzeug;\n- **mediterran** (četverovez): Das Heck ist am Ufer festgemacht, der Bug am Anker oder an einer Festmacheboje (Muring). So haben mehr Fahrzeuge am selben Ufer Platz, und das ist der häufigste Liegeplatz in unseren Häfen und Marinas.\n\nBeim Ablegen nutzt du Motor, Ruder und Leinen zusammen. Mit einer Spring kannst du zum Beispiel den Bug oder das Heck vom Ufer wegdrücken.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption:
					"Wechsle zwischen dem Festmachen längsseits und dem mediterranen Festmachen.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Bereite Fender und Festmacher vor dem Anfahren vor.",
					"Fahr langsam an, wenn möglich mit dem Bug in den Wind.",
					"Längsseits: Vorleine, Achterleine und Spring.",
					"Mediterran: Heck am Ufer, Bug am Anker oder an der Muring.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-018" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-019" },
		],
		cheatSheet: [
			"Fender und Festmacher vor dem Anfahren bereit.",
			"Langsam anfahren, mit dem Bug in den Wind oder die Strömung.",
			"Drei Leinen: Vorleine, Achterleine, Spring.",
			"Mediterran: Heck am Ufer, Bug am Anker oder an der Muring.",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Ankern",
		summary:
			"Wo du ankern kannst, wie schwer der Anker sein muss, wie viel Kette du ausgibst und wie du prüfst, ob der Anker hält.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ein Anker (sidro) muss drei Dinge können: **sich gut eingraben**, **gut halten** und **sich leicht einholen lassen**.\n\nDeshalb ist der Grund wichtig:\n\n- **Schlick und Sand**: am besten, der Anker gräbt sich schön ein;\n- **Kies**: hält schlechter, nur bei ruhigem Wetter gut;\n- **Stein**: am schlechtesten, der Anker hält nicht oder klemmt sich fest.\n\nDie Art des Grundes siehst du in der Seekarte (die Buchstaben M, P, Š, K).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Wie viel Kette oder Tau?** Bei schönem Wetter gib **3- bis 4-mal** so viel aus wie die Wassertiefe. Wenn es weht, wenn du Wind erwartest oder über Nacht bleibst, gib noch mehr aus.\n\nBeispiel: Bei 5 m Wassertiefe sind das 15 bis 20 m Kette.\n\nDenk auch an den **Schwojkreis**: Das Boot dreht sich um den Anker in einem Kreis, dessen Radius der Abstand vom Anker bis zum Heck (krma) ist. In diesem Kreis dürfen keine anderen Fahrzeuge und keine Untiefen liegen.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Verschiebe die Tiefe und sieh, wie viel Kette du brauchst und wie sich das Boot um den Anker dreht.",
				props: { depth: 5 },
			},
			{
				type: "example",
				level: "B",
				title: "Ablauf beim Ankern",
				markdown:
					"1. Prüfe in der Seekarte Grund, Tiefe und Verbote (Kabel, Rohrleitungen).\n2. Fahr langsam zum Ankerplatz, **gegen den Wind oder die Strömung** (mit dem Bug in ihre Richtung).\n3. Stopp das Boot und **lass** den Anker **hinunter**, wirf ihn nicht.\n4. Lass dich vom Wind nach hinten treiben und gib Kette aus.\n5. Fahr leicht rückwärts, damit sich der Anker eingräbt.\n6. Merke dir zwei Punkte am Ufer und prüfe ab und zu, dass du dich nicht bewegst.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ankere nicht über **Kabeln und Rohrleitungen** (siehe die Lektion Zeichen auf der Karte), nicht in Fahrwassern und nicht an Stellen, an denen Ankern verboten ist. Ein Boot ankert in der Regel mit einem Anker, damit sich die Ketten nicht verheddern.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Bekannte Ankertypen sind der **Danforth** (flach, mit zwei breiten Flunken, gut in Sand und Schlick), der **Hall** (bewegliche Flunken, für größere Schiffe) und der **Draggen** (mačak; vier Arme, für kleine Boote).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Mindestgewicht des Ankers nach Rumpflänge (Pravilnik NN 13/20, Tabelle 4.1.1-1)",
				columns: ["Rumpflänge", "Hauptanker", "Hilfsanker"],
				rows: [
					["3 m", "5 kg", "3 kg"],
					["4 m", "6 kg", "3 kg"],
					["5 m", "7 kg", "4 kg"],
					["6 m", "8 kg", "4 kg"],
					["7 m", "9 kg", "4 kg"],
					["8 m", "10 kg", "5 kg"],
					["9 m", "11 kg", "5 kg"],
					["10 m", "13 kg", "6 kg"],
					["11 m", "15 kg", "7 kg"],
					["12 m", "18 kg", "9 kg"],
					["13 m", "21 kg", "10 kg"],
					["14 m", "24 kg", "12 kg"],
					["15 m", "27 kg", "13 kg"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Die Tabelle gilt für moderne Anker mit erhöhter Haltekraft. Für einen **traditionellen Anker** (zum Beispiel mit Stock) muss das Gewicht **25 % höher** sein. Die Vorschrift rechnet mit dem vorübergehenden Halten des Bootes vor Anker **im Hafen oder auf einem geschützten Ankerplatz**, nicht mit einem Unwetter weit vor der Küste.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Größere Verhältnisse von 5- bis 7-mal sind keine Prüfungszahl. Das Gewicht des Ankers richtet sich nicht nach der Regel „ein Kilogramm pro Meter Länge“, sondern nach der Tabelle im Pravilnik (NN 13/20).\n\nSand hält nur bei stabilem, ruhigem Wetter gut.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Bester Grund: Schlick und Sand. Schlechtester: Stein.",
					"Kette: 3- bis 4-mal die Tiefe, bei Wind mehr.",
					"Ankergewicht nach dem Pravilnik: bei 7 m Hauptanker 9 kg, Hilfsanker 4 kg.",
					"Anfahrt gegen Wind oder Strömung, der Anker wird hinuntergelassen, danach rückwärts.",
					"Nie über Kabeln und Rohrleitungen.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-022" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-023" },
		],
		cheatSheet: [
			"Grund: Schlick und Sand am besten, Stein am schlechtesten.",
			"Kette 3- bis 4-mal die Tiefe, mehr bei Wind.",
			"Ankergewicht: Tabelle im Pravilnik NN 13/20 (7 m: 9 kg), traditioneller Anker +25 %.",
			"Schwojkreis: Radius vom Anker bis zum Heck.",
			"Anfahrt mit dem Bug in den Wind oder die Strömung, Anker hinunterlassen.",
			"Verboten über Kabeln und Rohrleitungen.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Fahrt in Wellen und bei Unwetter",
		summary:
			"Wie du das Boot zur Welle stellst, wie du bei Seitenwellen in einen Hafen einläufst und was du tust, bevor dich ein Unwetter erwischt.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Das beste Unwetter ist das, das du im Hafen abwartest. Sieh vor dem Auslaufen in die Vorhersage, und wenn du Zeichen von Bora (bura, ein kalter, böiger Nordostwind vom Land) oder Nevera siehst, such sofort Schutz.\n\nWenn dich ein Unwetter doch erwischt:\n\n- alle ziehen **Rettungswesten** an;\n- verstaue und sichere alles, was sich bewegen kann;\n- schließe Öffnungen und Luken;\n- **verringere die Geschwindigkeit**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Wie nimmst du die Welle?** Nimm Welle und Wind **auf den Bug (pramac), in einem kleinen Winkel** (bis etwa 30 Grad links oder rechts vom Bug). Stell dazu die Geschwindigkeit so ein, dass der Bug nicht heftig in jede Welle schlägt.\n\n**Vermeide Wellen von der Seite (bok).** Eine Welle von der Seite neigt und kippt ein kleines Boot am leichtesten. Wenn die Welle von hinten kommt, pass auf, dass sie dich nicht quer zur Welle dreht.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Dreh die Welle auf Bug, Seite und Heck und sieh, was die Lektion zu jeder sagt.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Einlaufen in einen Hafen oder eine Marina bei Seitenwellen.** Auch dann lass Wind und Welle nicht in die Seite schlagen. Liegt die Einfahrt seitlich zur Welle, fahr nicht geradeaus, sondern im **Zickzack** (auf Kroatisch „bordižanje“), sodass du die Welle immer schräg nimmst.\n\nIm Hafen fährst du ein und aus mit der **kleinsten sicheren Geschwindigkeit** und achtest auf Leinen, die um andere Fahrzeuge und Bojen treiben, denn sie können sich um den Propeller wickeln.\n\nWenn du ohne Motor bleibst, hält ein **Treibanker** (ein „Fallschirm“ aus Stoff, vom Bug geworfen) den Bug zur Welle und bremst das Abtreiben.",
			},
			{
				type: "example",
				level: "B",
				title: "Praktischer Tipp (kein Prüfungsstoff)",
				markdown:
					"Erfahrene Skipper raten: Bereite Fender und Festmacher **vor** der Einfahrt vor, nicht in ihr. Warte die Ruhe zwischen Gruppen größerer Wellen ab und fahr dann ein. Halte genug Fahrt, damit das Boot dem Ruder gehorcht.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Versuche nicht, die Bora auf offener See „abzureiten“, sondern fahr in die nächste geschützte Bucht oder den nächsten Hafen (siehe die Lektion Bura und Jugo).",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Welle auf den Bug in kleinem Winkel, verringerte Geschwindigkeit.",
					"Welle von der Seite ist am gefährlichsten.",
					"Rettungswesten an, Ladung gesichert, Öffnungen geschlossen.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-027" },
		],
		cheatSheet: [
			"Vor dem Auslaufen: Vorhersage.",
			"Welle auf den Bug in kleinem Winkel, bei verringerter Geschwindigkeit.",
			"Wellen von der Seite vermeiden.",
			"Einlaufen mit Seitenwellen: im Zickzack, kleinste sichere Geschwindigkeit.",
			"Bei Zeichen von Bora sofort in den Schutz.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Person über Bord",
		summary:
			"Was du in den ersten Sekunden tust, wenn jemand vom Boot fällt, und wie du die Person sicher herausholst.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Wenn eine Person über Bord geht (čovjek u moru), ist in den ersten Sekunden der **Propeller** die größte Gefahr. Deshalb ist der erste Zug immer derselbe: Du musst das Heck (krma) von der Person wegbewegen, damit der Propeller sie nicht erfasst. Wie, steht im ersten Schritt der Abfolge.",
			},
			{
				type: "example",
				level: "B",
				title: "Abfolge",
				markdown:
					"1. Leg das Ruder (kormilo) sofort ganz auf die Seite, auf der die Person gefallen ist, und ruf „Person über Bord!“.\n2. **Wirf einen Rettungsring** oder irgendetwas, das schwimmt.\n3. Eine Person **schaut und zeigt mit der Hand**, wo die Person im Wasser ist, und lässt sie nicht aus den Augen.\n4. Markiere die Position (MOB-Taste am GPS, wenn du eines hast).\n5. Verringere die Geschwindigkeit und **fahr in einem Kreis zurück** zur Stelle, an der sie gefallen ist. Das ist die gewöhnliche Wende.\n6. Fahr langsam heran, wenn möglich mit dem Bug in Wind und Welle, sodass die Person neben dir an der Seite liegt.\n7. Bevor du sie erreichst, **stell den Motor ab oder schalte in die Neutralstellung (Leerlauf)**, damit der Propeller sie nicht verletzt.",
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Geh die Schritte durch und sieh, wie das Boot in einem Kreis zur Person im Wasser zurückkehrt.",
				props: { side: "desno" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Wenn du die Person aus den Augen verlierst oder sie nicht herausholen kannst, hol sofort Hilfe: **MAYDAY auf UKW-Kanal 16** oder ruf die **195** an (MRCC Rijeka, die Seenotleitung). Das Hafenkapitanat (kapetanija) übernimmt die Suche.\n\nGroße Schiffe fahren statt der gewöhnlichen Wende einen **Williamson-Turn**, denn sie brauchen viel Platz, um auf ihre eigene Spur zurückzukehren.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Fahr nie rückwärts auf die Person im Wasser zu. Hol sie von der Seite oder über die Heckstufen heraus.",
			},
			{
				type: "remember",
				level: "B",
				title: "Merke",
				items: [
					"Zuerst das Ruder auf die Seite, auf der die Person gefallen ist, damit der Propeller sie nicht erfasst.",
					"Wirf den Rettungsring und lass die Person nicht aus den Augen.",
					"Fahr im Kreis zurück, fahr langsam heran, stell den Motor vor dem Herausholen ab.",
					"Wenn du sie nicht findest: MAYDAY auf Kanal 16 oder 195.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-028" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-030" },
		],
		cheatSheet: [
			"Ruder sofort auf die Seite, auf der die Person gefallen ist.",
			"Rettungsring werfen, eine Person zeigt dauernd auf die Person im Wasser.",
			"Gewöhnliche Wende: Geschwindigkeit verringern, im Kreis zurückfahren.",
			"Motor in der Neutralstellung oder aus, bevor du die Person herausholst.",
			"Aus den Augen verloren: MAYDAY auf Kanal 16 oder 195.",
		],
		source: "original",
	},
];

export default lessons;
