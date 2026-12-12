import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "balisaza-i-iala",
		area: "plovne-oznake",
		order: 1,
		title: "Segnalamento marittimo e IALA",
		summary:
			"Perché in mare ci sono i segnali, chi li posa e che cosa significa la regione A dell'IALA.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Il **segnalamento marittimo** (balisaža) è il sistema dei segnali in mare: boe, pali, luci e fari. Ti mostrano il canale navigabile, i pericoli e i punti di riferimento.\n\nLe regole per i segnali sono coordinate dall'**IALA**, l'associazione internazionale delle autorità dei fari. In Croazia i segnali sono posati e mantenuti da **Plovput** (il servizio croato per i segnalamenti marittimi) con sede a Split (Spalato).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Il mondo è diviso in due **regioni**. Si differenziano solo per il colore del lato di sinistra e di quello di dritta del canale navigabile.\n\n- **Regione A** (Europa, Adriatico): a sinistra **rosso**, a dritta **verde**.\n- **Regione B** (Americhe, Giappone, Corea, Filippine): il contrario.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"I segnali laterali (lateralne oznake) e i segnali cardinali (kardinalne oznake) sono tipi di segnale, non regioni.",
			},
			{
				type: "table",
				level: "common",
				caption: "Solo una panoramica: che cosa studierai",
				columns: ["Segnale", "Dove lo studi"],
				rows: [
					["Laterale", "lezione Segnali laterali"],
					["Cardinale", "lezione Segnali cardinali"],
					[
						"Pericolo isolato (usamljena opasnost)",
						"lezione Pericolo isolato, acque sicure e segnali speciali",
					],
					[
						"Acque sicure (sigurne vode)",
						"lezione Pericolo isolato, acque sicure e segnali speciali",
					],
					[
						"Speciale (posebna)",
						"lezione Pericolo isolato, acque sicure e segnali speciali",
					],
					[
						"Nuovo pericolo (nova opasnost)",
						"lezione Pericolo isolato, acque sicure e segnali speciali",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Tocca un segnale e guarda i colori, il miraglio, la luce e il lato di passaggio.",
				props: { focus: "all" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"L'Adriatico è nella regione A dell'IALA: a sinistra rosso, a dritta verde.",
					"A e B sono regioni, non tipi di segnale.",
					"I segnali in Croazia li posa Plovput, le carte nautiche le pubblica l'HHI (Hrvatski hidrografski institut, l'istituto idrografico croato).",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-003" },
		],
		cheatSheet: [
			"Segnalamento marittimo: il sistema dei segnali in mare.",
			"IALA regione A (Adriatico): rosso a sinistra, verde a dritta.",
			"Plovput posa e mantiene i segnali.",
			"Sei tipi: laterali, cardinali, pericolo isolato, acque sicure, speciali, nuovo pericolo.",
		],
		source: "original",
	},
	{
		slug: "lateralne-oznake",
		area: "plovne-oznake",
		order: 2,
		title: "Segnali laterali",
		summary:
			"Rosso a sinistra, verde a dritta: forme, miraglio, luci dei porti e biforcazioni del canale.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"I segnali laterali (lateralne oznake) segnano il **lato di sinistra e quello di dritta** di canali, passaggi e ingressi ai porti.\n\nI lati valgono per il **senso convenzionale del segnalamento** (smjer označavanja), cioè dal mare verso il porto. Quando entri, lasci il rosso a sinistra e il verde a dritta. Quando esci, è il contrario.",
			},
			{
				type: "table",
				level: "common",
				caption: "Segnali laterali nella regione A",
				columns: ["", "Lato di sinistra", "Lato di dritta"],
				rows: [
					["Colore", "rosso", "verde"],
					[
						"Forma",
						"cilindrica, a pilone o ad asta",
						"conica, a pilone o ad asta",
					],
					["Miraglio", "cilindro rosso", "cono verde, vertice in alto"],
					["Luce", "rossa", "verde"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Inverti il senso di navigazione e guarda come cambia il lato del passaggio.",
				props: { focus: "lateral" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Le **luci dei porti** seguono la stessa regola. Guardando dal mare verso l'ingresso, sul molo di sinistra c'è la luce **rossa**, su quello di dritta la luce **verde**. Entri passando in mezzo.",
			},
			{
				type: "example",
				level: "common",
				title: "Un trucco per ricordare",
				markdown:
					"Torni dal mare verso il porto: il rosso è alla tua sinistra, il verde alla tua dritta. All'uscita dal porto inverti tutto.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Biforcazione del canale** (račvanje kanala): dove un canale si divide, il segnale indica quale ramo è il principale.\n\n- Rosso con una larga fascia verde: lascialo a sinistra, il **canale principale è a dritta**.\n- Verde con una larga fascia rossa: lascialo a dritta, il **canale principale è a sinistra**.\n\nLa loro luce ha la caratteristica **Fl(2+1)**: due lampi, poi uno. I normali segnali laterali possono avere qualsiasi caratteristica tranne questa.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Secondo il Pravilnik o sustavu obilježavanja plovnih putova (regolamento sul sistema di segnalamento delle vie navigabili, NN 39/20, art. 33) e l'Elenco dei fari (Popis svjetala) dell'HHI, i **ponti** si segnalano così: il lato di sinistra del passaggio con un pannello quadrato rosso e una luce rossa, il lato di dritta con un triangolo equilatero verde (vertice in alto) e una luce verde, il passaggio più sicuro con un pannello rotondo a strisce verticali rosse e bianche e una luce bianca. Sinistra e dritta si stabiliscono come per i segnali laterali: arrivando dal mare aperto.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Entrata: rosso a sinistra, verde a dritta.",
					"Uscita: il contrario.",
					"Segnale di sinistra: cilindro rosso. Di dritta: cono verde.",
					"Luci dei porti viste dal mare: rosso a sinistra, verde a dritta.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-005" },
			{ type: "check", level: "B", questionId: "plovne-oznake-011" },
		],
		cheatSheet: [
			"Senso del segnalamento: dal mare verso il porto.",
			"Sinistra: rosso, cilindro, luce rossa.",
			"Dritta: verde, cono con il vertice in alto, luce verde.",
			"Biforcazione: il colore di base indica il lato, Fl(2+1), canale principale sul lato opposto.",
		],
		source: "original",
	},
	{
		slug: "kardinalne-oznake",
		area: "plovne-oznake",
		order: 3,
		title: "Segnali cardinali",
		summary:
			"Segnali gialli e neri N, E, S e W: colori, coni, luci e lato di passaggio.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Un segnale cardinale (kardinalna oznaka) sta accanto a un pericolo (una secca, uno scoglio) e ti dice **da quale lato c'è acqua sicura**.\n\nIl nome del segnale è il lato da cui passi: accanto a un segnale **nord** (sjeverna oznaka) passi a **nord** di esso, accanto a uno sud a sud, lo stesso vale per est e ovest. Il quadrante nord sta tra NW e NE, gli altri seguono in senso orario.",
			},
			{
				type: "visual",
				level: "common",
				visual: "cardinal-quadrant",
				caption:
					"Guida la barca intorno al pericolo e guarda quale segnale compare.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "I quattro segnali cardinali",
				columns: ["Segnale", "Coni in cima", "Colori dall'alto"],
				rows: [
					["Nord (N)", "entrambi con il vertice in alto", "nero sopra giallo"],
					["Est (E)", "base contro base", "nero, fascia gialla, nero"],
					["Sud (S)", "entrambi con il vertice in basso", "giallo sopra nero"],
					[
						"Ovest (W)",
						"vertice contro vertice",
						"giallo, fascia nera, giallo",
					],
				],
			},
			{
				type: "example",
				level: "common",
				title: "Trucco: i coni indicano il nero",
				markdown:
					"Dove puntano i vertici dei coni, lì c'è il nero. Nord: vertici in alto, nero in alto. Sud: vertici in basso, nero in basso. Ovest: vertici verso il centro, fascia nera al centro. Est: vertici verso l'esterno, nero in alto e in basso.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Le **luci** dei segnali cardinali sono sempre **bianche** e lampeggiano in modo rapido (**Q** o **VQ**, vedi la lezione Fari e caratteristica della luce). Il numero di lampi segue il quadrante di un orologio.",
			},
			{
				type: "table",
				level: "B",
				caption: "Luci dei segnali cardinali",
				columns: ["Segnale", "Sull'orologio", "Luce"],
				rows: [
					["Nord", "12", "continua Q o VQ"],
					["Est", "3", "VQ(3) 5s o Q(3) 10s"],
					["Sud", "6", "VQ(6)+LFl 10s o Q(6)+LFl 15s"],
					["Ovest", "9", "VQ(9) 10s o Q(9) 15s"],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Passi dal lato che dà il nome al segnale.",
					"I vertici dei coni indicano dov'è il nero.",
					"Luce bianca: 3 lampi est, 6 più un lampo lungo sud, 9 ovest, nord senza interruzione.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-020" },
			{ type: "check", level: "B", questionId: "plovne-oznake-022" },
		],
		cheatSheet: [
			"Gialli e neri, due coni neri in cima.",
			"Nome = lato di passaggio (a N passi a nord).",
			"N vertici in alto, S in basso, E base contro base, W vertice contro vertice.",
			"Luce bianca secondo l'orologio: N continua, E 3, S 6 + lampo lungo, W 9.",
		],
		source: "original",
	},
	{
		slug: "ostale-oznake",
		area: "plovne-oznake",
		order: 4,
		title: "Pericolo isolato, acque sicure e segnali speciali",
		summary:
			"I segnali che non sono né laterali né cardinali e come li distingui di giorno e di notte.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "common",
				caption: "Altri segnali di giorno",
				columns: ["Segnale", "Aspetto", "Miraglio", "Significato"],
				rows: [
					[
						"Pericolo isolato (usamljena opasnost)",
						"nero con una o più fasce rosse",
						"due sfere nere",
						"un piccolo pericolo circondato da acque navigabili",
					],
					[
						"Acque sicure (sigurne vode)",
						"strisce verticali rosse e bianche",
						"una sfera rossa",
						"l'acqua intorno al segnale è sicura",
					],
					[
						"Segnale speciale (posebna oznaka)",
						"giallo, di qualsiasi forma",
						"X gialla",
						"zona con uno scopo speciale",
					],
					[
						"Nuovo pericolo (nova opasnost)",
						"strisce verticali blu e gialle",
						"croce gialla diritta",
						"un pericolo non ancora riportato sulle carte nautiche",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Confronta i miragli: due sfere, una sfera, una X e una croce.",
				props: { focus: "other" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Un **pericolo isolato** puoi aggirarlo da qualsiasi lato, ma non passargli vicino. Un **nuovo pericolo** aggiralo con un ampio giro: non è ancora riportato sulle carte nautiche e spesso è un relitto recente.",
			},
			{
				type: "table",
				level: "B",
				caption: "Altri segnali di notte",
				columns: ["Segnale", "Luce"],
				rows: [
					["Pericolo isolato", "bianca, Fl(2)"],
					[
						"Acque sicure",
						"bianca: Iso, Oc, un lampo lungo ogni 10 s o Morse A",
					],
					[
						"Segnale speciale",
						"gialla, con una caratteristica che non può essere confusa con le luci bianche di altri segnali",
					],
					[
						"Nuovo pericolo",
						"alternativamente blu e gialla (1 s ciascuna, pausa di 0,5 s); per decisione della capitaneria (kapetanija) e racon Morse D",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Due sfere nere: pericolo isolato (di notte bianca Fl(2)).",
					"Strisce verticali rosse e bianche e una sfera rossa: acque sicure.",
					"Giallo con una X gialla: segnale speciale.",
					"Blu e giallo con una croce gialla: nuovo pericolo.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-029" },
			{ type: "check", level: "B", questionId: "plovne-oznake-032" },
		],
		cheatSheet: [
			"Pericolo isolato: nero e rosso, due sfere nere, bianca Fl(2).",
			"Acque sicure: strisce verticali rosse e bianche, sfera rossa, Iso, Oc, LFl 10s o Mo(A).",
			"Speciale: gialla, X gialla, luce gialla.",
			"Nuovo pericolo: strisce blu e gialle, croce gialla, luce blu e gialla.",
		],
		source: "original",
	},
	{
		slug: "karakteristike-svjetla",
		area: "plovne-oznake",
		order: 5,
		title: "Fari e caratteristica della luce",
		summary:
			"Come leggere l'indicazione di una luce sulla carta nautica: colore, caratteristica, periodo, altezza, portata e settori.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ogni luce in mare ha la sua **caratteristica** (ritam) che ti permette di riconoscerla di notte. Se scambi due fari, credi di essere in un posto in cui non sei. Per questo devi saper leggere l'indicazione della luce sulla carta nautica.\n\nSulle carte croate i colori si scrivono con lettere croate, la caratteristica spesso con l'abbreviazione internazionale.",
			},
			{
				type: "table",
				level: "B",
				caption: "Colori e caratteristiche",
				columns: ["Sigla", "Significato"],
				rows: [
					["B / C / Z / Ž", "bianco / rosso / verde / giallo"],
					["F", "luce fissa, senza interruzione"],
					[
						"Fl (HHI: Bl)",
						"lampo: luce più breve del buio, meno di 50 al minuto",
					],
					["Fl(4)", "un gruppo di quattro lampi"],
					["LFl (HHI: DBl)", "lampo lungo, almeno 2 s"],
					["Oc (HHI: Pk)", "intermittente: luce più lunga del buio"],
					["Iso (HHI: Izo)", "isofase: luce e buio di uguale durata"],
					[
						"Q / VQ (HHI: K / VK)",
						"lampi scintillanti (da 50 a 79 al minuto) / scintillanti rapidi (da 80 a 159 al minuto)",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Leggiamo: B C Bl(2) 8s 14m 12-9M",
				markdown:
					"- **B C**: la luce è bianca e rossa (in settori diversi)\n- **Bl(2)**: lampeggia in gruppi di due\n- **8s**: il gruppo si ripete ogni 8 secondi\n- **14m**: la luce è a 14 m sul livello del mare\n- **12-9M**: il bianco si vede a 12 miglia, il rosso a 9 miglia",
			},
			{
				type: "visual",
				level: "B",
				visual: "light-characteristic-reader",
				caption:
					"Scrivi o scegli l'indicazione di una luce e guarda come si accende.",
				props: { code: "B C Bl(2) 8s 14m 12-9M", showSectors: true },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Settori:** molte luci non hanno lo stesso colore in tutte le direzioni. I settori colorati, di solito rossi, coprono secche e scogli. Un settore in cui la luce non si vede è detto settore oscurato (zatamnjenje) ed è indicato con «Pot».\n\nNaviga nel **settore bianco**. Se la luce cambia colore, cambia rotta e torna nel bianco.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Ordine dell'indicazione: colore, caratteristica, periodo, altezza, portata.",
					"Iso: luce e buio uguali. Oc: più luce. Fl: più buio.",
					"Se ci sono più portate, seguono nell'ordine i colori all'inizio dell'indicazione.",
					"Settore rosso: esci e rientra nel bianco.",
				],
			},
			{ type: "check", level: "B", questionId: "plovne-oznake-035" },
			{ type: "check", level: "B", questionId: "plovne-oznake-038" },
		],
		cheatSheet: [
			"B bianco, C rosso, Z verde, Ž giallo.",
			"Fl/Bl lampo, Oc/Pk intermittente, Iso/Izo isofase, LFl/DBl lampo lungo (da 2 s in su), Q/K scintillante, VQ/VK scintillante rapida.",
			"Indicazione: colore, caratteristica, periodo (s), altezza (m), portata (M).",
			"Naviga nel settore bianco, «Pot» è un settore in cui non c'è luce.",
		],
		source: "original",
	},
];

export default lessons;
