import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Tipi di barca e costruzione",
		summary:
			"Pasara, gajeta, leut e le altre: come riconoscerle e di cosa sono fatte.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le barche (brodice) si dividono in più modi:\n\n- per **uso**: personale (osobne), commerciale (gospodarske), pubblico (javne);\n- per **propulsione**: remi, vela, motore;\n- per **forma dello scafo**: a dislocamento (navigano attraverso l'acqua), plananti (si sollevano e scivolano sulla superficie), catamarani;\n- per **tipo**, e qui rientrano le nostre barche tradizionali.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tipi tradizionali di barca",
				columns: ["Tipo", "Come lo riconosci"],
				rows: [
					[
						"Pasara",
						"poppa tagliata dritta, lo specchio di poppa (zrcalo); prua a punta; barca molto usata per le gite",
					],
					["Gajeta", "prua e poppa a punta, larga e stabile; barca da pesca"],
					["Guc", "simile alla gajeta, ma più stretta"],
					[
						"Leut",
						"prua e poppa a punta, con un rostro in evidenza a prua (rilo)",
					],
					["Batana", "fondo piatto e poppa piatta; piccola barca da pesca"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Tipi di barca: tocca un tipo e confronta lo scafo visto di lato e dall'alto",
				props: { type: "gajeta" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ci sono poi i **motoscafi plananti** (gliseri), le **moto d'acqua** (skuteri) e le **barche a vela**.\n\n**Materiali:** per lo più **vetroresina** e **legno**. Le barche più piccole si fanno in **gomma** (gommoni, spesso con il fondo rigido e tubolari ad aria, in croato tubusi), e ci sono anche alluminio, acciaio e compensato marino.\n\nLe barche di legno possono avere tavole affiancate o sovrapposte, mentre i gommoni sono incollati.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"La pasara ha lo specchio di poppa, cioè la poppa tagliata dritta.",
					"Gajeta e leut hanno prua e poppa a punta.",
					"La batana ha il fondo piatto.",
					"I materiali più comuni: vetroresina e legno.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-001" },
		],
		cheatSheet: [
			"Pasara: specchio di poppa.",
			"Gajeta: prua e poppa a punta, larga.",
			"Guc: gajeta più stretta; leut: rostro in evidenza a prua.",
			"Batana: fondo piatto, poppa piatta.",
			"Materiali: vetroresina, legno, gomma, alluminio.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Dimensioni e stabilità",
		summary:
			"Lunghezza, larghezza, altezza e pescaggio, e perché una barca non deve essere caricata male.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Le dimensioni principali",
				columns: ["Dimensione", "Cosa misura"],
				rows: [
					[
						"Lunghezza dello scafo",
						"dal punto più estremo di prua al punto più estremo di poppa dello scafo, senza timone, bompresso e piattaforme di poppa",
					],
					["Larghezza", "la massima distanza tra i fianchi (bokovi)"],
					["Altezza", "dalla chiglia al ponte o al bordo del fianco"],
					[
						"Pescaggio (gaz)",
						"dalla chiglia alla linea di galleggiamento, cioè quanto la barca è immersa",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "Lunghezza, larghezza, altezza e pescaggio su una barca",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La **stabilità** è la capacità di una barca (brodica) di rimettersi da sola in posizione dritta quando un'onda, il vento o una virata brusca la inclina.\n\nIl peggior nemico della stabilità di una piccola barca sono le **persone che si spostano tutte da un lato** o che si alzano in piedi insieme. Lo stesso vale per un carico che scivola.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Come caricare:\n\n- distribuisci il carico in modo uniforme per lunghezza e larghezza;\n- **le cose pesanti in basso**, quelle leggere in alto;\n- fissa il carico perché non si sposti;\n- non imbarcare più persone né più carico di quanto indicato nel certificato di iscrizione (upisni list).\n\nLe barche per uso commerciale (gospodarske brodice) hanno su entrambi i fianchi disegnata la **linea di galleggiamento a pieno carico**. Se è sott'acqua, la barca è sovraccarica.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Navigare inclinati su un fianco, o con la prua troppo immersa o troppo sollevata, è pericoloso, scomodo e consuma più carburante. Prima di partire, distribuisci le persone in modo che la barca stia dritta.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Il pescaggio è la distanza dalla chiglia alla linea di galleggiamento.",
					"Le cose pesanti vanno in basso e al centro.",
					"Su una piccola barca la cosa più pericolosa è avere tutte le persone da un lato.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-005" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-007" },
		],
		cheatSheet: [
			"Dimensioni: lunghezza, larghezza, altezza, pescaggio.",
			"Stabilità: la barca si rimette da sola in posizione dritta.",
			"Carico in basso, ben distribuito, fissato.",
			"Barche per uso commerciale: linea di galleggiamento a pieno carico su entrambi i fianchi.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Le cime e come averne cura",
		summary: "Di cosa sono fatte le cime, come conservarle e quando buttarle.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Su una barca (brodica) con le cime ormeggi, getti l'ancora, rimorchi e soccorri. Oggi quasi tutte le cime sono di **fibre sintetiche**: sono resistenti, non marciscono e non assorbono molta acqua. Molte galleggiano, così non finiscono nell'elica.\n\n**I cavi d'acciaio** li vedi su barche da pesca e da carico e su barche a vela. Le cime di fibre vegetali oggi sono rare perché marciscono.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Come conservare una cima:\n\n- tienila al riparo dal **sole**, perché i raggi UV indeboliscono le fibre;\n- sciacquala e asciugala prima di riporla;\n- non trascinarla su spigoli taglienti;\n- avvolgila in cerchio perché non si ingarbugli.\n\nSe vedi **fili spezzati**, un tratto consumato o un punto duro e screpolato, sostituisci la cima.",
			},
			{
				type: "remember",
				level: "common",
				title: "Ricorda",
				items: [
					"Oggi le cime sono di fibre sintetiche.",
					"Sole e sfregamento sono i nemici principali di una cima.",
					"Fili spezzati significano: sostituisci la cima.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"Cime di fibre sintetiche: resistenti, non marciscono.",
			"Cavo d'acciaio: barche da pesca, da carico e a vela.",
			"Proteggi dal sole e dagli spigoli taglienti.",
			"Fili spezzati: sostituisci subito la cima.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "I nodi che devi conoscere",
		summary:
			"Gassa d'amante, nodo piano, nodo bandiera, nodo parlato, nodo di ancorotto e nodo Savoia: come si fanno e a cosa servono.",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"All'esame probabilmente dovrai fare uno o due nodi, quasi sempre la **gassa d'amante (pašnjak)**. Un buon nodo marinaresco tiene sotto carico e si scioglie facilmente quando lo scarichi.\n\nDue nomi che sentirai: il **corrente (slobodni kraj)** è l'estremità della cima con cui fai il nodo, il **dormiente (stojeći dio)** è il resto della cima.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Gassa d'amante passo dopo passo",
				props: { knot: "pasnjak" },
			},
			{
				type: "example",
				level: "common",
				title: "Gassa d'amante in quattro passi",
				markdown:
					"1. Sul dormiente fai un piccolo occhio (il «buco»). La parte verso il corrente passa sopra il dormiente.\n2. Passa il corrente nel buco dal basso verso l'alto.\n3. Fai passare il corrente dietro il dormiente.\n4. Rimetti il corrente nello stesso buco, verso il basso, e tira.\n\nTrucco per ricordarlo: il coniglio esce dalla tana, gira intorno all'albero e rientra nella tana.",
			},
			{
				type: "table",
				level: "common",
				caption: "Quale nodo per cosa",
				columns: ["Nodo", "A cosa serve"],
				rows: [
					[
						"Gassa d'amante",
						"occhio fisso all'estremità di una cima che non si stringe; per ormeggiare a una bitta, per soccorrere una persona",
					],
					["Nodo piano (muški uzao)", "unisce due cime dello stesso diametro"],
					[
						"Nodo bandiera (zastavni uzao)",
						"unisce due cime di diametro diverso, o una cima con l'asola di una bandiera",
					],
					[
						"Nodo parlato (vrzni uzao)",
						"ormeggio rapido a un palo, a una battagliola o a una bitta; per appendere i parabordi",
					],
					[
						"Nodo di ancorotto (sidreni uzao)",
						"legare una cima all'anello (occhio) dell'ancora o al grillo della catena dell'ancora",
					],
					[
						"Nodo Savoia (osmica)",
						"ingrossamento all'estremità perché la cima non scivoli via da un bozzello o da un foro",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Confronto: nodo piano, nodo bandiera e nodo parlato",
				props: { knot: "muski", compare: ["muski", "zastavni", "vrzni"] },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Il nodo piano si fa così: l'estremità destra sopra la sinistra, poi la sinistra sopra la destra. Se entrambe le volte porti la stessa estremità dallo stesso lato, ottieni un «nodo dell'asino» (in croato ženski uzao), che cede facilmente. Il nodo parlato può scivolare quando il carico cambia di continuo, quindi per un ormeggio più lungo assicuralo con un altro mezzo collo.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Nodo bandiera passo dopo passo: la volta la fai sulla cima più grossa, quella più sottile le gira intorno",
				props: { knot: "zastavni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Nodo parlato passo dopo passo",
				props: { knot: "vrzni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Nodo Savoia passo dopo passo",
				props: { knot: "osmica" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Nodo di ancorotto passo dopo passo: tiene anche quando la cima tira e molla di continuo",
				props: { knot: "sidreni" },
			},
			{
				type: "example",
				level: "common",
				title: "Nodo di ancorotto in quattro passi",
				markdown:
					"1. Passa il corrente **due volte** nell'anello dell'ancora o nel grillo della catena. Lascia la seconda volta un po' lenta.\n2. Porta il corrente sopra il dormiente e passalo **sotto entrambe le volte**. È il primo mezzo collo.\n3. Gira ancora una volta il corrente intorno al dormiente e passalo nell'occhio che hai appena fatto. È il secondo mezzo collo.\n4. Stringi e fissa il corrente al dormiente con una cimetta sottile, perché l'ancora non la sleghi ogni giorno.\n\nEsercita il nodo su una cima vera finché i movimenti non ti vengono da soli.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"I nodi più richiesti sono il nodo piano, la gassa d'amante, il nodo parlato e il nodo bandiera. Esercita inoltre il nodo Savoia, il nodo da gavitello (plutačni uzao, per l'anello di una boa), il nodo di ancorotto e il nodo di bozza (štipni uzao).",
			},
			{
				type: "remember",
				level: "common",
				title: "Ricorda",
				items: [
					"Gassa d'amante: un occhio che non si stringe.",
					"Nodo piano: due cime uguali. Nodo bandiera: due cime diverse.",
					"Nodo parlato: rapido su un palo o un parabordo. Nodo di ancorotto: cima all'ancora.",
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
			"Gassa d'amante: occhio fisso, il nodo più importante per l'esame.",
			"Nodo piano: due cime dello stesso diametro.",
			"Nodo bandiera: due cime di diametro diverso.",
			"Nodo parlato: ormeggio rapido a un palo o a un parabordo.",
			"Nodo di ancorotto: due volte nell'anello dell'ancora, due mezzi colli, estremità fissata.",
			"Nodo Savoia: l'estremità non scivola via.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "Forze sulla barca, elica e timone",
		summary:
			"Cosa spinge la tua barca e come l'elica, andando indietro, sposta la poppa di lato.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Quando manovri, sulla barca agiscono due tipi di forze:\n\n- **esterne**: vento, corrente, onde e acque basse;\n- **interne**, quelle che governi tu: elica, timone, ancora e cime.\n\nChi manovra bene sfrutta le forze esterne quando aiutano e le riduce quando disturbano.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **timone (kormilo)** funziona perché l'acqua scorre sopra di esso. Quando vai avanti, il getto dell'elica colpisce il timone e la barca ubbidisce bene. Quando vai **indietro (krmom)**, il timone non fa quasi più effetto.\n\nUn timone classico ruota fino a circa 35 gradi per lato.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Effetto evolutivo dell'elica (izboj krme).** Un'elica che in marcia avanti gira verso destra si chiama **destrorsa** (desnokretni). Se con essa vai indietro, la poppa (krma) si sposta a **sinistra**. Un'elica sinistrorsa sposta la poppa a destra.\n\nPer questo con un'elica destrorsa è più facile accostare con il **fianco sinistro (lijevi bok)**: una breve retromarcia alla fine ferma la barca e porta la poppa verso la banchina.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption: "Cambia elica e marcia e guarda dove va la poppa.",
				props: { propeller: "desnokretni", gear: "krmom" },
			},
			{
				type: "example",
				level: "B",
				title: "Due motori",
				markdown:
					"Una barca con due eliche di solito ha eliche che girano verso l'esterno, così l'effetto evolutivo si annulla. Rotazione sul posto verso sinistra: **motore destro avanti, sinistro indietro**. Verso destra è il contrario.\n\nAlcune barche hanno anche un'**elica di prua** (bow thruster), una piccola elica nella prua (pramac) che spinge la prua a sinistra o a destra.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Forze esterne: vento, corrente, onde, acque basse.",
					"Retromarcia: il timone funziona poco.",
					"Un'elica destrorsa in retromarcia sposta la poppa a sinistra, quindi accosti con il fianco sinistro.",
					"Rotazione a destra con due motori: sinistro avanti, destro indietro.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-015" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-016" },
		],
		cheatSheet: [
			"Forze esterne: vento, corrente, onde, acque basse.",
			"Forze interne: elica, timone, ancora, cime.",
			"Elica destrorsa in retromarcia: la poppa va a sinistra.",
			"Accostare è più facile con il fianco opposto al senso di rotazione dell'elica.",
			"Due eliche, rotazione a destra: sinistra avanti, destra indietro.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Attracco e ormeggio",
		summary:
			"Come prepararti, avvicinarti alla banchina e ormeggiare la barca con tre cime o alla mediterranea (četverovez).",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Prima di attraccare prepara tutto per tempo: appendi i **parabordi** sul lato da cui attracchi, sistema le cime a prua (pramac) e a poppa (krma) e assegna all'equipaggio i compiti. Nessuno salta a terra finché la barca non è ferma.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Avvicinati **piano**, con poco gas, perché piano puoi sempre correggere, veloce no. Quando puoi, avvicinati **con la prua al vento** o alla corrente: così stai fermo più facilmente e hai il controllo.\n\nSe il vento soffia forte dalla banchina o verso la banchina e non puoi avvicinarti in sicurezza, gira sull'ancora e attracca di poppa.",
			},
			{
				type: "table",
				level: "B",
				caption: "Cime per l'ormeggio di fianco",
				columns: ["Cima", "A cosa serve"],
				rows: [
					["Cima di prua (pramčani)", "tiene la prua alla banchina"],
					["Cima di poppa (krmeni)", "tiene la poppa alla banchina"],
					[
						"Spring (špring)",
						"impedisce alla barca di scivolare avanti o indietro lungo la banchina",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Una barca può essere ormeggiata:\n\n- **di fianco** (vez bokom) a una banchina o a un'altra unità;\n- **alla mediterranea** (četverovez): la poppa è ormeggiata alla banchina, la prua all'ancora o a un gavitello (mooring). Così più unità trovano posto lungo la stessa banchina, ed è l'ormeggio più comune nei nostri porti e nelle nostre marine.\n\nQuando salpi usa insieme motore, timone e cime. Con uno spring, per esempio, puoi allontanare la prua o la poppa dalla banchina.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption: "Passa dall'ormeggio di fianco a quello alla mediterranea.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Prepara parabordi e cime prima dell'avvicinamento.",
					"Avvicinati piano, se possibile con la prua al vento.",
					"Ormeggio di fianco: cima di prua, cima di poppa e spring.",
					"Alla mediterranea: poppa alla banchina, prua all'ancora o al gavitello (mooring).",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-018" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-019" },
		],
		cheatSheet: [
			"Parabordi e cime pronti prima dell'avvicinamento.",
			"Avvicinamento piano, con la prua al vento o alla corrente.",
			"Tre cime: cima di prua, cima di poppa, spring.",
			"Alla mediterranea: poppa alla banchina, prua all'ancora o al gavitello (mooring).",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Ancoraggio",
		summary:
			"Dove ancorare, quanto deve pesare l'ancora, quanta catena dare e come controllare che l'ancora tenga.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"L'ancora (sidro) deve fare tre cose: **mordere bene il fondo**, **tenere bene** e **recuperarsi facilmente**.\n\nPer questo il fondo è importante:\n\n- **fango e sabbia**: il migliore, l'ancora morde bene;\n- **ghiaia**: tiene peggio, va bene solo con tempo calmo;\n- **pietre**: il peggiore, l'ancora non tiene o si incastra.\n\nIl tipo di fondo lo vedi sulla carta nautica (le lettere M, P, Š, K).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Quanta catena o cima?** Con bel tempo dai **da 3 a 4 volte** la profondità. Quando soffia vento, quando te lo aspetti o se resti per la notte, dai ancora di più.\n\nEsempio: con 5 m di profondità sono da 15 a 20 m di catena.\n\nPensa anche al **cerchio di brandeggio (krug zaokreta)**: la barca ruota intorno all'ancora in un cerchio il cui raggio va dall'ancora alla poppa (krma). In quel cerchio non ci devono essere altre unità né bassi fondali.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Sposta la profondità e vedi quanta catena ti serve e come la barca ruota intorno all'ancora.",
				props: { depth: 5 },
			},
			{
				type: "example",
				level: "B",
				title: "Procedura di ancoraggio",
				markdown:
					"1. Sulla carta controlla il fondo, la profondità e i divieti (cavi, condotte).\n2. Avvicinati piano al punto di ancoraggio **contro vento o contro corrente** (con la prua verso di essi).\n3. Ferma la barca e **cala** l'ancora, non lanciarla.\n4. Lasciati spingere indietro dal vento e dai catena.\n5. Vai piano in retromarcia perché l'ancora morda.\n6. Memorizza due punti a terra e controlla ogni tanto di non spostarti.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Non ancorare sopra **cavi e condotte** (vedi la lezione Segni sulla carta), nei canali navigabili (plovni put) né dove l'ancoraggio è vietato. Di regola una barca getta un'ancora sola, perché le catene non si ingarbuglino.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"I tipi di ancora più noti sono la **Danforth** (piatta, con due ampie marre, buona su sabbia e fango), la **Hall** (bracci mobili, per unità più grandi) e il **grappino (mačak)** (quattro bracci, per piccole barche).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Massa minima dell'ancora in base alla lunghezza dello scafo (Pravilnik NN 13/20, il regolamento croato, tabella 4.1.1-1)",
				columns: [
					"Lunghezza dello scafo",
					"Ancora principale",
					"Ancora ausiliaria",
				],
				rows: [
					["3 m", "5 kg", "3 kg"],
					["4 m", "6 kg", "3 kg"],
					["5 m", "7 kg", "4 kg"],
					["6 m", "8 kg", "4 kg"],
					["7 m", "9 kg", "4 kg"],
					["8 m", "10 kg", "5 kg"],
					["9 m", "11 kg", "5 kg"],
					["10 m", "13 kg", "6 kg"],
					["11 m", "15 kg", "7 kg"],
					["12 m", "18 kg", "9 kg"],
					["13 m", "21 kg", "10 kg"],
					["14 m", "24 kg", "12 kg"],
					["15 m", "27 kg", "13 kg"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La tabella vale per le ancore moderne con maggiore forza di tenuta. Per un'**ancora tradizionale** (per esempio con ceppo) la massa deve essere **maggiore del 25%**. Il regolamento calcola il fermo temporaneo della barca all'ancora **in porto o in un ancoraggio protetto**, non una tempesta lontano dalla costa.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Rapporti maggiori, da 5 a 7 volte, non sono un numero d'esame. La massa dell'ancora non segue la regola «un chilogrammo per metro di lunghezza», ma la tabella del Pravilnik (NN 13/20).\n\nLa sabbia tiene bene solo con tempo stabile e calmo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Il fondo migliore: fango e sabbia. Il peggiore: pietre.",
					"Catena: da 3 a 4 volte la profondità, di più con il vento.",
					"Massa dell'ancora secondo il Pravilnik: per 7 m ancora principale 9 kg, ausiliaria 4 kg.",
					"Avvicinamento contro vento o contro corrente, l'ancora si cala, poi retromarcia.",
					"Mai sopra cavi e condotte.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-022" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-023" },
		],
		cheatSheet: [
			"Fondo: fango e sabbia il migliore, pietre il peggiore.",
			"Catena da 3 a 4 volte la profondità, di più con il vento.",
			"Massa dell'ancora: tabella nel Pravilnik NN 13/20 (7 m: 9 kg), ancora tradizionale +25%.",
			"Cerchio di brandeggio: raggio dall'ancora alla poppa.",
			"Avvicinamento con la prua al vento o alla corrente, calare l'ancora.",
			"Vietato sopra cavi e condotte.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Navigare con onde e maltempo",
		summary:
			"Come posizionare la barca rispetto all'onda, come entrare in porto con onda al traverso e cosa fare prima che il maltempo ti sorprenda.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il miglior maltempo è quello che aspetti in porto. Prima di uscire guarda le previsioni e, quando vedi i segni della bora (bura) o della nevera, cerca subito riparo.\n\nSe il maltempo ti sorprende comunque:\n\n- tutti indossano i **giubbotti di salvataggio**;\n- riponi e fissa tutto ciò che può spostarsi;\n- chiudi aperture e boccaporti;\n- **riduci la velocità**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Come prendere l'onda?** Prendi onda e vento **sulla prua (pramac), con un angolo piccolo** (fino a circa 30 gradi a sinistra o a destra della prua). Regola inoltre la velocità in modo che la prua non batta con violenza su ogni onda.\n\n**Evita l'onda al traverso (bok).** L'onda al traverso inclina e ribalta più facilmente una piccola barca. Quando l'onda arriva da poppa, fai attenzione che non ti giri di traverso rispetto all'onda.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Gira l'onda su prua, fianco e poppa e guarda cosa dice la lezione per ognuna.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Entrata in un porto o in una marina con onda al traverso.** Anche allora non lasciare che vento e onda colpiscano il fianco. Se l'ingresso è al traverso rispetto all'onda, non andare dritto ma **a zigzag** (in croato «bordižanje»), così prendi sempre l'onda di sbieco.\n\nIn porto entri ed esci con la **velocità minima sicura** e fai attenzione alle cime che galleggiano intorno alle altre unità e alle boe, perché possono avvolgersi all'elica.\n\nSe resti senza motore, l'**ancora galleggiante (zavlačno sidro)**, un «paracadute» di tela gettato da prua, tiene la prua verso l'onda e rallenta lo scarroccio.",
			},
			{
				type: "example",
				level: "B",
				title: "Consiglio pratico (non è materia d'esame)",
				markdown:
					"Chi naviga da tempo consiglia: prepara parabordi e cime **prima** dell'ingresso, non durante. Aspetta la calma tra una serie di onde più grandi e poi entra. Mantieni abbastanza velocità perché la barca risponda al timone.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Non cercare di «tenere duro» con la bora in mare aperto, ma vai nella baia protetta o nel porto più vicino (vedi la lezione Bora (bura) e scirocco (jugo)).",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Onda sulla prua con angolo piccolo, velocità ridotta.",
					"L'onda al traverso è la più pericolosa.",
					"Giubbotti di salvataggio addosso, carico fissato, aperture chiuse.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-027" },
		],
		cheatSheet: [
			"Prima di uscire: previsioni.",
			"Onda sulla prua con angolo piccolo, a velocità ridotta.",
			"Evita l'onda al traverso.",
			"Entrata in porto con onda al traverso: a zigzag, velocità minima sicura.",
			"Ai segni della bora subito al riparo.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Persona in mare",
		summary:
			"Cosa fare nei primi secondi quando qualcuno cade dalla barca e come recuperare la persona in sicurezza.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Quando qualcuno cade in mare (čovjek u moru), nei primi secondi il pericolo maggiore è l'**elica**. Per questo la prima mossa è sempre la stessa: devi allontanare la poppa (krma) dalla persona, perché l'elica non la prenda. Come, lo dice il primo passo della sequenza.",
			},
			{
				type: "example",
				level: "B",
				title: "Sequenza",
				markdown:
					"1. Metti subito il timone (kormilo) tutto dal lato della caduta e grida «Persona in mare!».\n2. **Lancia un salvagente anulare** o qualsiasi cosa che galleggi.\n3. Una persona **guarda e indica con la mano** dove si trova la persona in mare e non la perde mai di vista.\n4. Segna la posizione (tasto MOB sul GPS, se ce l'hai).\n5. Riduci la velocità e **torna indietro girando in cerchio** fino al punto della caduta. È la normale virata.\n6. Avvicinati piano, se possibile con la prua al vento e all'onda, in modo che la persona si trovi lungo il fianco accanto a te.\n7. Prima di raggiungerla, **spegni il motore o mettilo in folle (ler)**, perché l'elica non la ferisca.",
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Segui i passi e guarda come la barca torna in cerchio dalla persona in mare.",
				props: { side: "desno" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Se perdi di vista la persona o non riesci a recuperarla, chiedi subito aiuto: **MAYDAY sul canale VHF 16** o chiama il **195** (MRCC Rijeka, il centro di coordinamento del soccorso marittimo). La capitaneria (kapetanija) prende in carico la ricerca.\n\nLe navi grandi, invece della normale virata, fanno la **manovra di Williamson**, perché hanno bisogno di molto spazio per tornare sulla propria rotta.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Non andare mai in retromarcia verso la persona in mare. Recuperala dal fianco o dalla scaletta di poppa.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Prima il timone dal lato della caduta, perché l'elica non prenda la persona.",
					"Lancia il salvagente e non perdere mai di vista la persona.",
					"Torna in cerchio, avvicinati piano, spegni il motore prima del recupero.",
					"Se non la trovi: MAYDAY sul canale 16 o 195.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-028" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-030" },
		],
		cheatSheet: [
			"Timone subito dal lato della caduta.",
			"Lancia il salvagente, una persona indica sempre la persona in mare.",
			"Normale virata: riduci la velocità, torna indietro in cerchio.",
			"Motore in folle o spento prima del recupero.",
			"Persona persa di vista: MAYDAY sul canale 16 o 195.",
		],
		source: "original",
	},
];

export default lessons;
