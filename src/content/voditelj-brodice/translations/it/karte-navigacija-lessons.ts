import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "pomorska-karta",
		area: "karte-navigacija",
		order: 1,
		title: "La carta nautica",
		summary:
			"Che cos'è una carta nautica e come leggi scala, colori, profondità e natura del fondo.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Una carta nautica è un'immagine del mare vista dall'alto. Vi vedi la costa, le profondità, i pericoli, le luci e i segnali.\n\nIn Croazia le carte sono pubblicate dall'**Istituto idrografico croato (Hrvatski hidrografski institut, HHI)** di Split (Spalato). Le carte usano la **proiezione di Mercatore**: meridiani e paralleli sono linee rette ad angolo retto, quindi una rotta costante la tracci come una linea retta.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"La **scala** dice quanto la realtà è rimpicciolita. Con 1:200 000 un millimetro sulla carta è 200.000 mm, cioè 200 m nella realtà.\n\nPiù il numero dopo i due punti è piccolo, più la carta è **a grande scala**: copre un'area minore, ma ha più dettagli. Dalla scala più piccola a quella più grande si va dalle carte generali alle carte di navigazione, alle carte costiere e ai piani nautici (planovi luka).",
			},
			{
				type: "example",
				level: "common",
				title: "Quale carta scegliere?",
				markdown:
					"Per attraversare un canale basta una carta costiera, per es. 1:100 000. Per entrare in un porto sconosciuto prendi un piano nautico, per es. 1:10 000, perché vi vedi ogni molo e ogni secca.\n\nL'abbreviazione **V pl** significa «vedi piano» (vidi plan): per quel luogo esiste una rappresentazione più dettagliata.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-scale",
				caption:
					"Tocca una scala e guarda a quanto corrisponde 1 cm sulla carta.",
				props: { scale: "100000" },
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Carta d'esempio: tocca una parte e guarda che cosa significa",
				props: { view: "colours" },
			},
			{
				type: "table",
				level: "common",
				caption: "Colori e numeri sulla carta",
				columns: ["Che cosa vedi", "Che cosa significa"],
				rows: [
					["Area gialla", "Terraferma"],
					["Mare blu", "Acqua meno profonda"],
					["Mare bianco", "Acqua più profonda"],
					[
						"Cerchio punteggiato con una crocetta",
						"Scoglio sommerso di profondità sconosciuta, pericoloso per la navigazione",
					],
					["Numero in mare", "Profondità in metri"],
					["Numero sulla terraferma", "Altezza sul livello del mare in metri"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Le lettere accanto alle profondità: natura del fondo",
				props: { view: "bottom" },
			},
			{
				type: "table",
				level: "common",
				caption: "Lettere in mare: natura del fondo",
				columns: ["Lettera", "Fondo"],
				rows: [
					["M", "fango (mulj)"],
					["P", "sabbia (pijesak)"],
					["Š", "ghiaia (šljunak)"],
					["K", "pietre (kamen)"],
					["Šk", "conchiglie (školjke)"],
					["Kor", "coralli (koralji)"],
					["T", "erba marina (trava)"],
					["Hr", "scoglio (hrid)"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Dove finisce esattamente il blu dipende dalla carta: di solito è l'isobata dei 10 m, su alcune carte quella dei 20 m. Per questo leggi sempre i numeri delle profondità, non solo il colore.\n\nLe lettere della natura del fondo sono croate. Sulle carte internazionali P significa ciottoli e la sabbia è S. Hr è lo scoglio (hrid), una roccia che sporge dall'acqua, e non una natura del fondo.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Una carta non corretta secondo gli **Avvisi ai naviganti (Oglasi za pomorce, OZP)** non è affidabile per navigare. Una luce nuova, una boa nuova o un nuovo cavo sulla vecchia carta non esistono.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Numero più piccolo dopo l'1: significa una carta a scala più grande, con più dettagli.",
					"I numeri in mare sono profondità, i numeri sulla terraferma altezze, entrambi in metri. L'unità delle profondità è scritta nell'intestazione della carta.",
					"Per ancorare vanno meglio fango (M) e sabbia (P), peggio le pietre (K).",
					"Tieni sempre la carta corretta secondo gli OZP.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-002" },
			{ type: "check", level: "common", questionId: "karte-navigacija-005" },
		],
		cheatSheet: [
			"Le carte sono pubblicate dall'HHI Split, proiezione di Mercatore.",
			"1:200 000 significa 1 mm sulla carta = 200 m nella realtà.",
			"Blu poco profondo, bianco più profondo, cerchio punteggiato con una crocetta: scoglio sommerso pericoloso.",
			"M fango, P sabbia, Š ghiaia, K pietre, Šk conchiglie, Hr scoglio.",
			"Una carta non corretta non va usata per navigare (correzioni dagli OZP).",
		],
		source: "original",
	},
	{
		slug: "znakovi-na-karti",
		area: "karte-navigacija",
		order: 2,
		title: "Simboli sulla carta",
		summary:
			"Cavi, condotte, ancoraggi e divieti di ancoraggio sulla carta e sulla costa.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Sul fondo del mare ci sono cavi (elettricità, telefono) e condotte (acqua, gas, fognature). L'ancora può agganciarli e spezzarli, e tu puoi perdere l'ancora.\n\nPer questo la carta mostra dove si trovano e dove puoi o non puoi ancorare.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption:
					"Carta d'esempio: tocca un simbolo e guarda che cosa significa",
				props: { view: "symbols" },
			},
			{
				type: "table",
				level: "common",
				caption: "I simboli che devi riconoscere",
				columns: ["Simbolo", "Significato"],
				rows: [
					["Linea sinuosa rosso-violetta (magenta)", "Cavo sottomarino"],
					[
						"Linea magenta tratteggiata con una scritta (per es. Oil, Gas)",
						"Condotta sottomarina",
					],
					["Ancora barrata in un'area tratteggiata", "Ancoraggio vietato"],
					["Ancora nera verticale", "Ancoraggio"],
					[
						"Ancora e simbolo di fiamma in un riquadro tratteggiato, magenta",
						"Ancoraggio per navi con merci pericolose",
					],
					[
						"Ancora in un riquadro tratteggiato, senza fiamma",
						"Ancoraggio (area)",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Anche sulla costa c'è un segnale. Dove un cavo sottomarino, una condotta o uno scarico entra in mare c'è un **pannello bianco con un'ancora nera capovolta**. Si vede dal mare e significa: qui non ancorare e non ormeggiare a riva.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Altri simboli** sulla carta: **marina** (barca a vela in un cerchio), **stazione dei piloti** (cerchio con una linea verticale), ancoraggio per navi grandi e per piccole unità, boa d'ormeggio, capitaneria di porto (lučka kapetanija), dogana, distributore di carburante, schemi di separazione del traffico e limite della zona di pesca o dell'area vietata.\n\nSimboli internazionali (INT 1): marina F 11.1, punto d'imbarco del pilota T 1.1, ancoraggio N 12.1, ancoraggio vietato N 20.\n\nSopra cavi e condotte l'ancoraggio è vietato.",
			},
			{
				type: "example",
				level: "common",
				title: "Una situazione in baia",
				markdown:
					"Entri in una baia e su un promontorio vedi un pannello bianco con l'ancora capovolta. Sulla carta una linea sinuosa magenta attraversa la baia. Ancora lontano da quella linea, nella parte della baia senza installazioni.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Sopra cavi e condotte sono vietati l'ancoraggio e la pesca a strascico.",
					"L'ancora capovolta su un pannello bianco e l'ancora barrata sulla carta significano divieto di ancoraggio.",
					"L'ancora nera verticale sulla carta è un ancoraggio.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-010" },
		],
		cheatSheet: [
			"Linea sinuosa magenta: cavo. Linea magenta tratteggiata con una scritta: condotta.",
			"Sopra le installazioni: divieto di ancoraggio e di pesca a strascico.",
			"Pannello bianco con ancora nera capovolta sulla costa: non ancorare.",
			"Ancora nera: ancoraggio, ancora barrata: divieto, ancora con fiamma in un riquadro: merci pericolose.",
			"Marina: barca a vela in un cerchio. Stazione dei piloti: cerchio con una linea verticale.",
		],
		source: "original",
	},
	{
		slug: "koordinate-i-udaljenost",
		area: "karte-navigacija",
		order: 3,
		title: "Coordinate, distanza e velocità",
		summary:
			"Latitudine e longitudine, miglio nautico, misura con il compasso e calcolo della velocità.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ogni punto in mare è descritto da due numeri.\n\nLa **latitudine** (geografska širina) dice quanto sei a nord o a sud dell'equatore (da 0° a 90°, N o S). La **longitudine** (geografska dužina) dice quanto sei a est o a ovest di Greenwich (da 0° a 180°, E o W).\n\nNel Mare Adriatico la latitudine è sempre N e la longitudine sempre E.",
			},
			{
				type: "example",
				level: "common",
				title: "Come si scrive una posizione",
				markdown:
					"43° 25,6' N, 16° 38,7' E\n\nPrima la latitudine, poi la longitudine. Un grado ha 60 primi, e i primi si scrivono con un decimale (decimi di primo).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"La carta ha il nord in alto. La **scala delle latitudini** è lungo il bordo sinistro e destro, la **scala delle longitudini** lungo il bordo superiore e inferiore.\n\nLa distanza si misura in **miglia nautiche (NM)**. Un miglio è un primo di latitudine.",
			},
			{
				type: "table",
				level: "common",
				caption: "Unità di misura nella navigazione",
				columns: ["Unità", "Valore"],
				rows: [
					["1 miglio nautico", "1852 m = 1 primo di latitudine"],
					["1 cavo (kabel)", "un decimo di miglio, circa 185 m"],
					["1 nodo (čvor)", "1 miglio all'ora"],
					["Profondità e altezza", "in metri"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Misurare la distanza:** appoggi una punta del compasso sul punto di partenza e l'altra su quello di arrivo. Senza cambiare l'apertura, porti il compasso sulla **scala delle latitudini**, all'incirca all'altezza della tua rotta. Leggi miglia e cavi.\n\nSulla scala delle longitudini non misuri mai la distanza: il primo di longitudine è più corto del miglio.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-dividers",
				caption: "Compasso: dalla rotta alla scala delle latitudini",
			},
			{
				type: "example",
				level: "common",
				title: "Velocità, distanza e tempo",
				markdown:
					"Distanza = velocità x tempo.\n\n- 20 NM in 4 ore: la velocità è 20 / 4 = **5 nodi**.\n- 12 NM a 4 nodi: il tempo è 12 / 4 = **3 ore**.\n- 3 ore a 7 nodi: la distanza è 3 x 7 = **21 NM**.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"1 NM = 1852 m = 1 primo di latitudine = 10 cavi.",
					"La distanza la leggi sulla scala laterale delle latitudini, mai su quella delle longitudini.",
					"Il nodo è un miglio all'ora.",
					"Posizione: prima la latitudine (N), poi la longitudine (E).",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-014" },
			{ type: "check", level: "common", questionId: "karte-navigacija-017" },
		],
		cheatSheet: [
			"Latitudine N/S dall'equatore, longitudine E/W da Greenwich.",
			"1 NM = 1852 m = 1' di latitudine = 10 cavi.",
			"Compasso sulla scala delle latitudini (bordo sinistro o destro).",
			"Velocità = distanza / tempo, in nodi.",
		],
		source: "original",
	},
	{
		slug: "kurs-i-azimut",
		area: "karte-navigacija",
		order: 4,
		title: "Rotta, rilevamento e rosa",
		summary:
			"Come leggi sulla carta la rotta e il rilevamento (azimut) e perché vento e corrente prendono il nome dalla direzione in modo opposto.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"La **rotta** (kurs) è l'angolo tra la direzione del nord (meridiano) e la prua della barca. Il **rilevamento** (azimut) è l'angolo tra la direzione del nord e la direzione verso un oggetto, per es. un faro.\n\nEntrambi si contano da 0° a 360° in senso orario.",
			},
			{
				type: "table",
				level: "common",
				caption: "Direzioni principali e quadranti",
				columns: ["Angolo", "Direzione", "Quadrante"],
				rows: [
					["0° (360°)", "nord (N)", "I: da 0° a 90°"],
					["90°", "est (E)", "II: da 90° a 180°"],
					["180°", "sud (S)", "III: da 180° a 270°"],
					["270°", "ovest (W)", "IV: da 270° a 360°"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "compass-course-calculator",
				caption:
					"Sposta la prua e guarda come cambiano la rotta e il quadrante.",
				props: { mode: "course" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Leggi la rotta sulla carta con due squadrette.** Con una copri la linea di rotta dal punto di partenza a quello di arrivo. Con l'altra la fai scorrere, senza ruotarla, finché il bordo passa per il centro della rosa più vicina. Sul bordo della rosa leggi l'angolo.\n\nPer non sbagliare di 180°, immagina la prua al centro della rosa, rivolta verso dove navighi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-triangles",
				caption:
					"Fai scorrere la prima squadretta lungo la seconda, senza ruotarla, fino al centro della rosa.",
				props: { course: 70 },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Il **vento** prende il nome dalla direzione **da cui soffia**, la **corrente** dalla direzione **verso cui scorre**. Un vento di nord arriva da nord, mentre una corrente di nord va verso nord.\n\nUn vento o una corrente di prua ti rallentano, di poppa ti accelerano, al traverso ti spostano di lato.",
			},
			{
				type: "visual",
				level: "common",
				visual: "wind-current-arrows",
				caption:
					"Prova le direzioni: il vento prende il nome da dove soffia, la corrente da dove va.",
				props: { wind: "N", current: "N" },
			},
			{
				type: "example",
				level: "common",
				title: "Rotta inversa",
				markdown:
					"Per raggiungere l'isola navighi con rotta 070°. Per tornare navighi nella direzione opposta: 70 + 180 = **250°**. Se la somma è maggiore di 360, sottrai 360.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Rotta: dal nord alla prua. Rilevamento: dal nord all'oggetto.",
					"0° N, 90° E, 180° S, 270° W, in senso orario.",
					"Vento: da dove soffia. Corrente: verso dove scorre.",
					"Rotta inversa: aggiungi o sottrai 180°.",
				],
			},
			{ type: "check", level: "common", questionId: "karte-navigacija-021" },
			{ type: "check", level: "common", questionId: "karte-navigacija-023" },
		],
		cheatSheet: [
			"Rotta e rilevamento: da 0° a 360° dal nord, in senso orario.",
			"Rotta dalla carta: due squadrette fino al centro della rosa.",
			"Il vento prende il nome da dove soffia, la corrente da dove va (differenza di 180°).",
			"Il vento al traverso fa scarrocciare, di prua rallenta, di poppa accelera.",
		],
		source: "original",
	},
	{
		slug: "magnetski-kompas",
		area: "karte-navigacija",
		order: 5,
		title: "La bussola magnetica",
		summary:
			"Le parti della bussola, declinazione, deviazione e il calcolo dalla prora vera alla prora bussola.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"La bussola magnetica serve a mantenere la rotta. In un **mortaio** (kotao) di materiale non magnetico, immersa in un liquido (acqua distillata e alcol), galleggia la rosa con aghi magnetici che tengono lo 0° rivolto verso il nord della bussola.\n\nIl mortaio è appeso a una **sospensione cardanica** (kardanski ovjes), così la rosa resta orizzontale quando la barca ondeggia. Sul mortaio c'è la **linea di fede** (pramčanica), il segno sotto cui leggi la rotta. La bussola ha un'illuminazione per la notte e un coperchio di protezione.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La bussola non indica esattamente il nord vero della carta. Gli errori sono due:\n\n- La **declinazione magnetica** (varijacija) dipende dalla Terra: il nord magnetico e il nord vero non sono nello stesso posto. Il valore e la variazione annuale sono scritti accanto alla rosa sulla carta.\n- La **deviazione magnetica** (devijacija) dipende dalla barca stessa: motore, ferro, impianto elettrico. Cambia con la prora, perciò per ogni unità esiste una **tabella delle deviazioni** (tablica devijacije).\n\nUn errore a est (E) è positivo, uno a ovest (W) negativo.",
			},
			{
				type: "table",
				level: "B",
				caption: "Le tre prore",
				columns: ["Prora", "A che cosa si riferisce"],
				rows: [
					["Prora vera (Kp)", "nord vero, la tracci sulla carta"],
					["Prora magnetica (Km)", "nord magnetico: Kp senza la declinazione"],
					[
						"Prora bussola (Kk)",
						"quella che tieni sulla bussola: Km senza la deviazione",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Dalla carta alla bussola",
				markdown:
					"Kp = 120°, declinazione +4° (E), deviazione +1° (E).\n\n1. Km = Kp - declinazione = 120 - 4 = **116°**\n2. Kk = Km - deviazione = 116 - 1 = **115°**\n\nAl contrario, dalla bussola alla carta, sommi: Kp = Kk + deviazione + declinazione.",
			},
			{
				type: "visual",
				level: "B",
				visual: "compass-course-calculator",
				caption:
					"Cambia declinazione e deviazione e guarda come cambia la prora bussola.",
				props: {
					mode: "variation-deviation",
					trueCourse: 90,
					variation: 3,
					deviation: -2,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Non lasciare vicino alla bussola cellulare, altoparlanti, attrezzi o altro ferro. Ogni oggetto simile crea una nuova deviazione che la tabella non conosce.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Declinazione: magnetismo terrestre, è scritta accanto alla rosa sulla carta.",
					"Deviazione: magnetismo della barca, cambia con la prora.",
					"Est più, ovest meno.",
					"Dalla carta alla bussola sottrai, dalla bussola alla carta sommi.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-029" },
			{ type: "check", level: "B", questionId: "karte-navigacija-028" },
		],
		cheatSheet: [
			"Mortaio amagnetico, sospensione cardanica, linea di fede, illuminazione.",
			"Declinazione dalla Terra, deviazione dalla barca.",
			"Kp = Kk + deviazione + declinazione (E più, W meno).",
			"Cellulare e ferro lontani dalla bussola.",
		],
		source: "original",
	},
	{
		slug: "odredivanje-pozicije",
		area: "karte-navigacija",
		order: 6,
		title: "Determinare la posizione",
		summary:
			"La posizione da due rilevamenti (azimut), rilevamento e distanza, la regola dei 45° e dei 90°, punto stimato e punto stimato con scarroccio e deriva.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Vicino alla costa ricavi la posizione da oggetti che vedi e che sono segnati sulla carta: un faro, un promontorio, un campanile.\n\n**Rilevamenti simultanei:** misuri i rilevamenti (azimut) di due o più oggetti nello stesso momento. Tracci ogni rilevamento come una linea che parte dall'oggetto. Dove le linee si incrociano, lì ti trovi.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Due rilevamenti, un solo punto di incrocio.",
				props: { mode: "fix" },
			},
			{
				type: "remember",
				level: "B",
				title: "Per un punto affidabile",
				items: [
					"Correggi prima il rilevamento bussola con deviazione e declinazione, poi traccia.",
					"Scegli oggetti le cui linee si incrociano il più possibile ad angolo retto.",
					"Con tre rilevamenti ottieni un piccolo triangolo, e la posizione è al suo interno.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Rilevamento e distanza:** se hai il radar, basta un solo oggetto noto. Il radar dà la distanza, la bussola o il radar il rilevamento. È il metodo più rapido.\n\n**Rilevamenti a intervalli di tempo:** quando vedi un solo oggetto, lo rilevi due volte e usi la distanza che percorri nel frattempo.",
			},
			{
				type: "example",
				level: "B",
				title: "Regola dei 45° e dei 90°",
				markdown:
					"Alle 14:00 il faro è con rilevamento polare di 45° (pramčani kut). Alle 14:20 è esattamente al traverso (90°). Navighi a 9 nodi.\n\nIn 20 minuti, un terzo d'ora, percorri 9 x 1/3 = 3 NM. Questa è la distanza dal faro quando ce l'hai al traverso: **3 NM**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Sposta la barca da 45° a 90°.",
				props: { mode: "rule" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Punto stimato (zbrojena pozicija):** dall'ultima posizione sicura tracci la rotta e la distanza percorsa (velocità x tempo). Il **punto stimato con scarroccio e deriva (procijenjena pozicija)** è il punto stimato corretto per vento e corrente.\n\nIl GPS ti dà la posizione direttamente, ma devi saper calcolare il punto stimato quando il GPS si guasta.",
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-033" },
		],
		cheatSheet: [
			"Due rilevamenti simultanei: la posizione è dove si incrociano.",
			"Radar: rilevamento e distanza su un solo oggetto.",
			"45° poi 90°: la distanza percorsa = la distanza al traverso.",
			"Punto stimato: rotta, velocità, tempo. Con scarroccio e deriva: in più vento e corrente.",
		],
		source: "original",
	},
	{
		slug: "elektronicka-pomagala",
		area: "karte-navigacija",
		order: 7,
		title: "Strumenti elettronici",
		summary: "Radar, ecoscandaglio, solcometro, GPS e carte elettroniche.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Che cosa fa ogni strumento",
				columns: ["Strumento", "Come funziona", "Che cosa ti dà"],
				rows: [
					[
						"Radar",
						"invia onde radio e riceve il riflesso",
						"l'immagine della costa e delle unità, rilevamento e distanza, anche con la nebbia e di notte",
					],
					[
						"Ecoscandaglio (dubinomjer, ehosonder)",
						"impulso ultrasonico fino al fondo e ritorno",
						"la profondità sotto la sonda",
					],
					[
						"Solcometro (brzinomjer, log)",
						"misura il flusso dell'acqua lungo lo scafo",
						"la velocità nell'acqua",
					],
					[
						"GPS (GNSS)",
						"segnali di una trentina di satelliti",
						"posizione, ora, velocità sul fondo",
					],
					[
						"Carta elettronica (ENC, ECDIS)",
						"carta su uno schermo",
						"la tua posizione sulla carta in tempo reale",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **radar** vale di più quando la visibilità è scarsa, per evitare le collisioni.\n\n**Ecoscandaglio:** dividi per due il tempo di viaggio dell'impulso e moltiplica per la velocità del suono nell'acqua, circa 1500 m/s.",
			},
			{
				type: "example",
				level: "B",
				title: "Velocità nell'acqua e velocità sul fondo",
				markdown:
					"Il solcometro indica 7 nodi e la corrente ti spinge da poppa a 2 nodi: il GPS indica 7 + 2 = **9 nodi** sul fondo. Quando la corrente ti viene di prua, la sottrai. Per l'orario di arrivo calcola con la velocità sul fondo.",
			},
			{
				type: "visual",
				level: "B",
				visual: "speed-over-ground",
				caption:
					"Sposta la corrente di prua, di poppa o al traverso e confronta log e GPS.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"L'elettronica può guastarsi (batteria, fusibile, segnale). Tieni sempre a bordo la carta cartacea e impara a determinare la posizione senza GPS. Anche le carte elettroniche vanno aggiornate regolarmente.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Radar: distanza e direzione degli oggetti intorno a te, l'aiuto principale con la nebbia.",
					"Ecoscandaglio: tempo dell'eco / 2 x circa 1500 m/s.",
					"Solcometro: velocità nell'acqua. GPS: velocità sul fondo.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-037" },
		],
		cheatSheet: [
			"Il radar misura rilevamento e distanza, funziona con la nebbia.",
			"L'ecoscandaglio lavora sull'eco degli ultrasuoni.",
			"Solcometro: velocità nell'acqua, GPS: velocità sul fondo.",
			"Le carte ENC si aggiornano come quelle cartacee.",
		],
		source: "original",
	},
	{
		slug: "nauticke-publikacije",
		area: "karte-navigacija",
		order: 8,
		title: "Pubblicazioni nautiche",
		summary:
			"Portolano (Peljar), Elenco dei fari (Popis svjetala), Radioservizi (Radio-služba), Tavole di marea (Tablice morskih mijena) e Avvisi ai naviganti (Oglasi za pomorce).",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Oltre alle carte, l'HHI pubblica manuali per la navigazione. La carta per la tua zona la scegli dal **Catalogo delle carte nautiche** (Katalog pomorskih karata). Ogni carta ha un proprio numero, stampato nell'angolo in alto a sinistra e in basso a destra.",
			},
			{
				type: "table",
				level: "B",
				caption: "Che cosa cerchi dove",
				columns: ["Pubblicazione", "Che cosa contiene"],
				rows: [
					[
						"Portolano (Peljar del Mare Adriatico, per piccole imbarcazioni)",
						"porti, baie, canali, ancoraggi, istruzioni per l'ingresso, venti, correnti, rifornimenti",
					],
					[
						"Elenco dei fari e dei segnali da nebbia (Popis svjetala i signala za maglu)",
						"per ogni luce: numero, posizione, altezza, colore, periodo, portata, settori, segnale da nebbia",
					],
					[
						"Radioservizi (Radio-služba)",
						"stazioni radio costiere, canali, istruzioni per il traffico VHF",
					],
					[
						"Tavole di marea (Tablice morskih mijena)",
						"orario e altezza dell'alta e della bassa marea",
					],
					[
						"Avvisi ai naviganti (Oglasi za pomorce, OZP)",
						"correzioni di carte e manuali, temporanee e permanenti",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Gli **OZP** escono regolarmente, ogni mese. Segnalano luci nuove o spente, cambi della caratteristica di una luce, nuove boe, cavi e frangiflutti (lukobrani). In base a essi correggi carte e manuali.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Portolano: guida a porti e ancoraggi.",
					"Elenco dei fari: tutto su ogni luce.",
					"OZP: correzioni, ogni mese.",
				],
			},
			{ type: "check", level: "B", questionId: "karte-navigacija-039" },
		],
		cheatSheet: [
			"Tutte le pubblicazioni sono dell'HHI Split.",
			"Portolano: porti, ancoraggi, istruzioni.",
			"Elenco dei fari e dei segnali da nebbia: dati sulle luci.",
			"OZP: correzioni mensili delle carte.",
		],
		source: "original",
	},
];

export default lessons;
