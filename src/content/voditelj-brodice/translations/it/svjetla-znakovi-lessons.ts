import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-i-sektori-svjetala",
		area: "svjetla-znakovi",
		order: 1,
		title: "Tipi di fanali e i loro settori",
		summary:
			"Quali fanali esistono, di che colore sono e verso dove illuminano.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Di notte non vedi lo scafo di un'altra unità, vedi solo i suoi fanali (svjetla). Da quelli devi capire tre cose: **che cos'è** quell'unità, **dove va** e **se devi fare qualcosa tu**.\n\nI fanali si accendono dal tramonto all'alba. Si accendono anche di giorno quando la visibilità è scarsa, per esempio con nebbia o pioggia forte.",
			},
			{
				type: "table",
				level: "common",
				caption: "Fanali principali",
				columns: ["Fanale", "Colore", "Settore", "Dove illumina"],
				rows: [
					[
						"Fanale di testa d'albero (jarbolno svjetlo)",
						"bianco",
						"225°",
						"davanti e di lato, fino a poco a poppavia del traverso (iza poprečnice)",
					],
					[
						"Fanale laterale di dritta (bočno desno)",
						"verde",
						"112,5°",
						"da prua verso dritta (desni bok), fino a poco a poppavia del traverso",
					],
					[
						"Fanale laterale di sinistra (bočno lijevo)",
						"rosso",
						"112,5°",
						"da prua verso sinistra (lijevi bok), fino a poco a poppavia del traverso",
					],
					["Fanale di poppa (krmeno svjetlo)", "bianco", "135°", "indietro"],
					[
						"Fanale di rimorchio (žuto svjetlo za tegljenje)",
						"giallo",
						"135°",
						"indietro, sopra il fanale di poppa",
					],
					[
						"Fanale visibile per tutto l'orizzonte (kružno svjetlo)",
						"bianco, rosso, verde o giallo",
						"360°",
						"in tutte le direzioni",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Gira attorno all'unità e guarda quali fanali vedi da quale direzione.",
				props: { focus: "sectors", vessel: "power-12-50m" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Insieme questi fanali coprono un cerchio completo, quindi da ogni direzione vedi almeno un fanale.\n\nIl limite è 22,5° a poppavia del traverso (il traverso è la linea perpendicolare all'asse longitudinale dell'unità, esattamente di lato). Oltre questo limite vedi solo il fanale di poppa.",
			},
			{
				type: "remember",
				level: "common",
				title: "Ricorda",
				items: [
					"La dritta è verde, la sinistra è rossa.",
					"Vedi insieme i due fanali laterali: l'unità viene proprio verso di te.",
					"Vedi solo il fanale di poppa bianco: guardi l'unità da dietro, si sta allontanando oppure la stai raggiungendo.",
					"Giallo sopra il fanale di poppa: l'unità sta rimorchiando qualcosa.",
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
				caption:
					"Portata minima dei fanali in miglia nautiche (nautička milja)",
				columns: [
					"Lunghezza dell'unità",
					"Testa d'albero",
					"Laterali",
					"Poppa",
					"Tutto l'orizzonte",
				],
				rows: [
					["50 m e oltre", "6", "3", "3", "3"],
					["da 12 a 50 m", "5 (3 se è più corta di 20 m)", "2", "2", "2"],
					["più corta di 12 m", "2", "1", "2", "2"],
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-007",
			},
		],
		cheatSheet: [
			"Testa d'albero bianco 225°, poppa bianco 135°, laterali 112,5° ciascuno.",
			"Dritta verde, sinistra rossa.",
			"I fanali restano accesi dal tramonto all'alba e con visibilità ridotta.",
			"Il fanale giallo di rimorchio sta sopra il fanale di poppa.",
		],
		source: "original",
	},
	{
		slug: "svjetla-motornih-plovila",
		area: "svjetla-znakovi",
		order: 2,
		title: "Fanali delle unità a motore",
		summary: "Quali fanali porta un'unità a motore a seconda della lunghezza.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Un'unità a motore è ogni unità spinta da un motore. Anche una barca a vela con il motore in funzione è un'unità a motore, pure con le vele alzate (vedi la lezione «Barche a vela e barche a remi»).\n\nPiù l'unità è lunga, più fanali ha.",
			},
			{
				type: "table",
				level: "common",
				caption: "Unità a motore in navigazione (u plovidbi)",
				columns: ["Unità", "Fanali"],
				rows: [
					[
						"Più corta di 7 m e non più veloce di 7 kn",
						"fanale bianco visibile per tutto l'orizzonte (kružno svjetlo); fanali laterali (bočna svjetla) se possibile",
					],
					[
						"Più corta di 12 m",
						"fanali laterali e fanale bianco visibile per tutto l'orizzonte (oppure fanale di testa d'albero (jarbolno svjetlo), fanali laterali e fanale di poppa (krmeno svjetlo))",
					],
					[
						"Da 12 a 50 m",
						"fanale di testa d'albero, fanali laterali e fanale di poppa",
					],
					[
						"50 m e oltre",
						"due fanali di testa d'albero (quello di poppa più alto), fanali laterali e fanale di poppa",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Cambia la lunghezza dell'unità e confronta i fanali visti da prua, di lato e da poppa.",
				props: { focus: "power-driven", vessel: "power-over-50m" },
			},
			{
				type: "example",
				level: "common",
				title: "Che cosa vedi da quale direzione",
				markdown:
					"Da prua: fanale di testa d'albero, rosso e verde.\n\nDa dritta: fanale di testa d'albero e verde.\n\nDa sinistra: fanale di testa d'albero e rosso.\n\nDa poppa: solo il fanale di poppa.",
			},
			{
				type: "text",
				level: "A",
				markdown:
					"Con la categoria A guidi una barca (brodica) fino a 7 m e 15 kW. Se la tua barca può andare a più di 7 kn, e con un motore così di solito può, il solo fanale bianco visibile per tutto l'orizzonte non basta. Servono anche i fanali laterali.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Un fanale bianco di testa d'albero significa motore.",
					"Fino a 12 m puoi sostituire il fanale di testa d'albero e quello di poppa con un unico fanale bianco visibile per tutto l'orizzonte.",
					"Oltre 50 m due fanali di testa d'albero: se sono sulla stessa verticale, la nave viene proprio verso di te.",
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
					"Un'unità a cuscino d'aria (lebdjelica) che naviga senza dislocare acqua (sopra l'acqua) mostra, oltre ai fanali di un'unità a motore, anche un **fanale giallo a lampi (bljeskajuće svjetlo) visibile per tutto l'orizzonte**.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-015",
			},
		],
		cheatSheet: [
			"Sotto i 7 m e fino a 7 kn: fanale bianco visibile per tutto l'orizzonte.",
			"Sotto i 12 m: fanali laterali e fanale bianco visibile per tutto l'orizzonte.",
			"Da 12 a 50 m: testa d'albero, laterali, poppa.",
			"Oltre 50 m: due fanali di testa d'albero, quello di poppa più alto.",
		],
		source: "original",
	},
	{
		slug: "svjetla-jedrilica-i-vesla",
		area: "svjetla-znakovi",
		order: 3,
		title: "Barche a vela e barche a remi",
		summary:
			"Fanali delle barche a vela, il fanale combinato e che cos'è una barca a vela con il motore.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Una barca a vela che naviga solo a vela **non ha il fanale bianco di testa d'albero (jarbolno svjetlo)**. I suoi fanali sono nella tabella qui sotto.\n\nIl **fanale combinato (trobojna svjetiljka)** in cima all'albero riunisce in un solo fanale i fanali laterali (bočna svjetla) e quello di poppa (krmeno svjetlo). Così si vede meglio sopra le onde. Finché il fanale combinato è acceso, gli altri fanali laterali e quello di poppa devono restare spenti.",
			},
			{
				type: "table",
				level: "common",
				caption: "Barche a vela e a remi",
				columns: ["Unità", "Fanali"],
				rows: [
					[
						"Barca a vela di qualsiasi lunghezza",
						"fanali laterali e fanale di poppa",
					],
					[
						"Barca a vela più corta di 20 m",
						"fanali laterali e fanale di poppa, oppure fanale combinato in cima all'albero",
					],
					[
						"Barca a vela, in più a scelta",
						"fanale rosso sopra uno verde, entrambi visibili per tutto l'orizzonte, in cima all'albero (non insieme al fanale combinato)",
					],
					[
						"Barca a vela più corta di 7 m",
						"fanali laterali e fanale di poppa se possibile; altrimenti una lanterna bianca a portata di mano",
					],
					[
						"Barca a remi",
						"come una barca a vela, oppure una lanterna bianca a portata di mano",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Confronta una barca a vela che naviga a vela con una barca a vela con il motore.",
				props: { focus: "sailing", vessel: "sailing-under-20m" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Quando una barca a vela accende il motore, diventa **un'unità a motore**. Accende il fanale di testa d'albero e di giorno espone un cono nero con il vertice in basso. Perde anche la precedenza (prednost) che una barca a vela ha sulle unità a motore.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Barca a vela che naviga a vela: nessun fanale bianco di testa d'albero.",
					"Fanale combinato: solo fino a 20 m e senza gli altri fanali laterali e di poppa.",
					"Barca a vela con il motore in funzione = unità a motore.",
					"Barca a remi: fanali di barca a vela o lanterna bianca a portata di mano.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-021",
			},
		],
		cheatSheet: [
			"Barca a vela che naviga a vela: fanali laterali e di poppa, senza testa d'albero.",
			"Sotto i 20 m può portare il fanale combinato in cima all'albero.",
			"Con il motore: fanali di un'unità a motore e cono con il vertice in basso.",
			"Remi e piccole barche a vela: fanali di barca a vela o lanterna bianca a portata di mano.",
		],
		source: "original",
	},
	{
		slug: "svjetla-posebnih-plovila",
		area: "svjetla-znakovi",
		order: 4,
		title: "Pescherecci, rimorchiatori, ancoraggio e unità speciali",
		summary:
			"Fanali visibili per tutto l'orizzonte, uno sopra l'altro, che ti dicono che cosa sta facendo l'unità.",
		level: "common",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Le unità che stanno lavorando o sono in difficoltà portano **fanali visibili per tutto l'orizzonte (kružna svjetla), uno sopra l'altro**. Li leggi dall'alto verso il basso.\n\nSe un'unità del genere ha abbrivo (si muove nell'acqua), accende in più i fanali normali: fanali laterali (bočna svjetla) e fanale di poppa (krmeno svjetlo), alcune anche il fanale di testa d'albero (jarbolno svjetlo).",
			},
			{
				type: "table",
				level: "common",
				caption:
					"Fanali visibili per tutto l'orizzonte, dall'alto verso il basso",
				columns: ["Unità", "Fanali"],
				rows: [
					[
						"All'ancora (usidreno)",
						"bianco a prua; da 50 m un altro bianco a poppa, più in basso",
					],
					["Che non può governare (nesposobno za manevar)", "rosso, rosso"],
					[
						"Incagliata (nasukano)",
						"fanali di ancoraggio (svjetla sidrenja) e rosso, rosso",
					],
					[
						"Con manovrabilità limitata (ograničene sposobnosti manevriranja)",
						"rosso, bianco, rosso",
					],
					[
						"Condizionata dalla sua immersione (ograničeno gazom)",
						"rosso, rosso, rosso",
					],
					["Peschereccio a strascico (koćar)", "verde, bianco"],
					["Altra pesca", "rosso, bianco"],
					["Unità pilota (peljarski brod) in servizio", "bianco, rosso"],
					["Dragaggio di mine", "tre verdi (cima dell'albero e due ai lati)"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption: "Scegli lo stato dell'unità e guarda i suoi fanali di notte.",
				props: { focus: "special", vessel: "trawler" },
			},
			{
				type: "remember",
				level: "common",
				title: "Piccoli trucchi",
				items: [
					"Bianco sopra, rosso sotto: unità pilota.",
					"Rosso sopra, bianco sotto: peschereccio.",
					"Verde sopra, bianco sotto: peschereccio a strascico.",
					"Due rossi: non può spostarsi. Tre rossi: grande immersione.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Un **rimorchiatore** porta due fanali di testa d'albero uno sopra l'altro, tre se il rimorchio è più lungo di 200 m. In più ha i fanali laterali, il fanale di poppa e il fanale giallo di rimorchio (žuto svjetlo za tegljenje, vedi la lezione «Tipi di fanali e i loro settori»). L'oggetto rimorchiato porta i fanali laterali e il fanale di poppa.\n\nUna nave all'ancora lunga 100 m o più deve accendere anche i fanali di lavoro sul ponte.",
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Rimorchiatore di notte: cambia la lunghezza del rimorchio e guarda quanti fanali di testa d'albero ci sono.",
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
					"Non avvicinarti a meno di **1000 m** a un'unità impegnata nel dragaggio di mine.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Le unità più corte di 12 m non devono portare i fanali dell'unità che non può governare né quelli dell'unità con manovrabilità limitata. L'eccezione sono le immersioni: l'unità con persone in immersione deve mostrare che devi aggirarla.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-030",
			},
		],
		cheatSheet: [
			"Ancora: bianco visibile per tutto l'orizzonte, da 50 m due.",
			"Due rossi: unità che non può governare; con i fanali di ancoraggio: incagliata.",
			"Rosso, bianco, rosso: manovrabilità limitata. Tre rossi: condizionata dalla sua immersione.",
			"Verde-bianco peschereccio a strascico, rosso-bianco peschereccio, bianco-rosso unità pilota.",
			"Rimorchiatore: due fanali di testa d'albero (tre oltre 200 m) e giallo sopra il fanale di poppa.",
		],
		source: "original",
	},
	{
		slug: "dnevni-znakovi",
		area: "svjetla-znakovi",
		order: 5,
		title: "Segnali diurni",
		summary: "Forme nere che di giorno sostituiscono i fanali speciali.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Di giorno i fanali si vedono poco, perciò le unità espongono **forme nere**: pallone (kugla), cono (stožac), cilindro (valjak) e segnale biconico (dvostruki stožac). Si issano dove si vedono meglio, di solito sull'albero.\n\nLa maggior parte dei segnali segue i fanali notturni. Dove di notte c'è un fanale rosso, di giorno spesso c'è un pallone.",
			},
			{
				type: "visual",
				level: "common",
				visual: "day-shapes",
				caption:
					"Componi sull'albero i segnali per lo stato dell'unità indicato.",
				props: { mode: "builder" },
			},
			{
				type: "table",
				level: "common",
				caption: "Segnali diurni",
				columns: ["Stato dell'unità", "Segnale"],
				rows: [
					["All'ancora (usidreno)", "un pallone nella parte di prua"],
					["Che non può governare", "due palloni, uno sopra l'altro"],
					["Incagliata (nasukano)", "tre palloni, uno sopra l'altro"],
					[
						"Con manovrabilità limitata",
						"pallone, segnale biconico (due coni uniti per le basi), pallone",
					],
					["Condizionata dalla sua immersione", "cilindro"],
					["Pesca", "due coni uniti per i vertici"],
					[
						"Barca a vela con il motore in funzione",
						"cono con il vertice in basso",
					],
					[
						"Rimorchio, rimorchio più lungo di 200 m",
						"segnale biconico (due coni uniti per le basi), sul rimorchiatore e sul rimorchio",
					],
					["Dragaggio di mine", "tre palloni (cima dell'albero e due ai lati)"],
					[
						"Unità pilota (peljarski brod)",
						"bandiera H (bianco-rossa) del Codice internazionale dei segnali",
					],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"La bandiera H sull'unità pilota non è richiesta dal COLREG, ma dal regolamento croato sul pilotaggio marittimo (Pravilnik o pomorskom peljarenju, NN 52/25, art. 17, comma 1): di giorno l'unità pilota espone la bandiera «H». Nel Codice internazionale dei segnali H significa «Ho un pilota a bordo».",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"I palloni contano la difficoltà: uno ancora, due non può spostarsi, tre incagliata.",
					"Cono con il vertice in basso: barca a vela con il motore.",
					"Clessidra (coni uniti per i vertici): peschereccio.",
					"Cilindro: condizionata dalla sua immersione.",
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
			"Tutti i segnali diurni sono neri.",
			"Un pallone: ancora; due palloni: non può governare; tre palloni: incagliata.",
			"Cono con il vertice in basso: barca a vela con il motore.",
			"Coni uniti per i vertici: pesca; cilindro: immersione.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-manevru",
		area: "svjetla-znakovi",
		order: 6,
		title: "Segnali sonori quando le unità si vedono",
		summary:
			"Suoni brevi e prolungati per accostare, andare indietro, sorpassare e per le curve.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Quando le unità si vedono, si dicono con il fischio (zviždaljka) o la sirena che cosa stanno facendo. Un **suono breve** (kratki signal) dura circa 1 secondo, un **suono prolungato** (dugi signal) da 4 a 6 secondi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Ascolta ogni segnale e indovina che cosa significa.",
				props: { set: "manoeuvre" },
			},
			{
				type: "table",
				level: "common",
				caption: "Segnali in manovra",
				columns: ["Segnale", "Significato"],
				rows: [
					["1 suono breve", "sto accostando a dritta (desni bok)"],
					["2 suoni brevi", "sto accostando a sinistra (lijevi bok)"],
					["3 suoni brevi", "vado indietro con le macchine"],
					[
						"5 o più suoni brevi",
						"non capisco le tue intenzioni, fai attenzione",
					],
					[
						"1 suono prolungato",
						"sto arrivando da dietro una curva o un promontorio; la risposta è anch'essa 1 suono prolungato",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"In un canale stretto (uski kanal) il sorpasso (pretjecanje) va concordato. L'unità che sta dietro chiede, quella davanti risponde:\n\n- 2 suoni prolungati e 1 breve: voglio passare sul tuo lato dritto.\n- 2 suoni prolungati e 2 brevi: voglio passare sul tuo lato sinistro.\n- prolungato, breve, prolungato, breve: sono d'accordo.\n\nSenza consenso non sorpassi. Oltre al segnale sonoro puoi metterti d'accordo anche via VHF.",
			},
			{
				type: "visual",
				level: "common",
				visual: "manoeuvre-signals",
				caption:
					"Scegli che cosa chiede l'unità che sta dietro e come risponde quella davanti.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Il numero dei suoni brevi: uno a dritta, due a sinistra, tre indietro.",
					"Cinque suoni brevi significano dubbio e avvertimento.",
					"Un suono prolungato alle curve e ai promontori.",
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
			"Breve circa 1 s, prolungato da 4 a 6 s.",
			"1 suono breve a dritta, 2 a sinistra, 3 indietro.",
			"5 suoni brevi: non capisco, attenzione.",
			"Sorpasso in canale: 2 suoni prolungati + 1 o 2 brevi; consenso: prolungato-breve-prolungato-breve.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		order: 7,
		title: "Segnali sonori con la nebbia",
		summary:
			"Come ti fai sentire quando non vedi nulla e come riconosci le altre unità.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Con la nebbia le unità non si vedono, quindi si segnalano con il suono. I segnali si ripetono a intervalli **non superiori a 2 minuti**. Le unità all'ancora (usidreno) e incagliate (nasukano) suonano la campana (zvono) almeno **una volta al minuto**.",
			},
			{
				type: "table",
				level: "common",
				caption: "Segnali con visibilità ridotta (smanjena vidljivost)",
				columns: ["Unità", "Segnale"],
				rows: [
					["Unità a motore, si muove nell'acqua", "1 suono prolungato"],
					["Unità a motore, in navigazione ma ferma", "2 suoni prolungati"],
					[
						"Barca a vela, peschereccio, rimorchiatore, unità che non può governare, con manovrabilità limitata o condizionata dalla sua immersione",
						"1 suono prolungato e 2 brevi",
					],
					[
						"All'ancora",
						"suono rapido di campana per circa 5 s; da 100 m anche un gong a poppa",
					],
					[
						"Incagliata",
						"3 colpi di campana, suono rapido di campana, 3 colpi di campana",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Segnali con la nebbia: chi si sta segnalando?",
				props: { set: "fog" },
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Il suono prolungato con la nebbia dura **da 4 a 6 secondi**, come in manovra.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Un suono prolungato: unità a motore in marcia.",
					"Due suoni prolungati: unità a motore ferma.",
					"Un suono prolungato e due brevi: unità che fatica a lasciare libera la rotta.",
					"Campana: ancora. Tre colpi prima e dopo: incagliata.",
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
					"Un'unità di 12 m o più deve avere un fischio (sirena), da 20 m anche una campana e da 100 m anche un gong. Un'unità più corta di 12 m non deve dare i segnali prescritti, ma deve dare un altro segnale sonoro efficace, al massimo ogni 2 minuti.\n\nUn oggetto rimorchiato con equipaggio si segnala con 1 suono prolungato e 3 brevi, subito dopo il segnale del rimorchiatore. Un'unità pilota può dare, oltre al suo segnale, 4 suoni brevi come segnale di riconoscimento.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-050",
			},
		],
		cheatSheet: [
			"Segnale a intervalli fino a 2 minuti, ancora almeno una volta al minuto.",
			"1 suono prolungato in marcia, 2 suoni prolungati da ferma.",
			"Prolungato e 2 brevi: barca a vela, peschereccio, rimorchiatore, unità con manovrabilità limitata.",
			"Campana 5 s: ancora; tre colpi prima e dopo: incagliata.",
		],
		source: "original",
	},
];

export default lessons;
