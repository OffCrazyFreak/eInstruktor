import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "propisi-001",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Quale lunghezza dello scafo corrisponde al termine barca (brodica)?",
		options: [
			{ id: "a", text: "Più di 2,5 m e al massimo 15 m", correct: true },
			{ id: "b", text: "Più di 5 m e al massimo 24 m", correct: false },
			{
				id: "c",
				text: "Qualsiasi lunghezza, se l'unità ha un motore",
				correct: false,
			},
			{ id: "d", text: "Al massimo 12 m", correct: false },
		],
		explanation:
			"Una barca (brodica) è un'unità per il mare più lunga di 2,5 m e lunga al massimo 15 m, oppure con motori più potenti di 5 kW, che può trasportare al massimo 12 passeggeri.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-002",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Cos'è uno yacht (jahta)?",
		options: [
			{ id: "a", text: "Ogni unità con una cabina", correct: false },
			{
				id: "b",
				text: "Un'unità per sport e svago più lunga di 15 m che può trasportare, oltre all'equipaggio, al massimo 12 passeggeri",
				correct: true,
			},
			{ id: "c", text: "Una barca a vela più lunga di 10 m", correct: false },
			{
				id: "d",
				text: "Un'unità autorizzata per più di 12 passeggeri",
				correct: false,
			},
		],
		explanation:
			"Uno yacht (jahta) è destinato a sport e svago, è più lungo di 15 m e può trasportare, oltre all'equipaggio, al massimo 12 passeggeri, anche quando è a noleggio.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-003",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Un'unità lunga 12 m è autorizzata a trasportare 40 passeggeri. Cos'è per la norma?",
		options: [
			{
				id: "a",
				text: "Una barca (brodica), perché è più corta di 15 m",
				correct: false,
			},
			{ id: "b", text: "Uno yacht (jahta)", correct: false },
			{
				id: "c",
				text: "Una nave (brod), perché può trasportare più di 12 passeggeri",
				correct: true,
			},
		],
		explanation:
			"Una nave (brod) è un'unità più lunga di 15 m o autorizzata per più di 12 passeggeri. Basta una di queste due condizioni, quindi anche un'unità più corta può essere una nave.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-004",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Quante persone possono essere trasportate contemporaneamente da un'unità lunga al massimo 2,5 m?",
		options: [
			{ id: "a", text: "Una", correct: false },
			{ id: "b", text: "Due", correct: true },
			{ id: "c", text: "Tre", correct: false },
			{ id: "d", text: "Quante ne stanno", correct: false },
		],
		explanation:
			"Un'unità lunga 2,5 m o meno può trasportare contemporaneamente al massimo due persone.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 6",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-005",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"Un gommone lungo 2,3 m con un motore da 6 kW è, per la norma, una barca (brodica).",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"È più corto di 2,5 m, ma la potenza totale del motore supera i 5 kW, e questo basta perché sia una barca (brodica).",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 4",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-006",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Chi non rientra tra i passeggeri?",
		options: [
			{ id: "a", text: "Un bambino sotto un anno", correct: true },
			{ id: "b", text: "Un bambino sotto i 12 anni", correct: false },
			{
				id: "c",
				text: "Chi possiede la barca (brodica) quando non la conduce",
				correct: false,
			},
			{
				id: "d",
				text: "Una persona amica che non paga il viaggio",
				correct: false,
			},
		],
		explanation:
			"Passeggero è ogni persona a bordo, tranne i bambini sotto un anno e chi lavora a bordo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-007",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt: "Un kayak lungo 4 m è, per la norma, una barca (brodica).",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Canoe, kayak, gondole, pedalò e tavole non sono espressamente barche (brodice), qualunque sia la lunghezza.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 4",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-008",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Un'unità personale a propulsione a getto d'acqua (moto d'acqua, skuter) è una barca (brodica) più corta di:",
		options: [
			{ id: "a", text: "2,5 m", correct: false },
			{ id: "b", text: "4 m", correct: true },
			{ id: "c", text: "6 m", correct: false },
			{ id: "d", text: "7 m", correct: false },
		],
		explanation:
			"La moto d'acqua è una barca più corta di 4 m con motore e pompa a getto, sulla quale la persona sta seduta, in piedi o in ginocchio.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-009",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt:
			"Fino a che distanza dalla costa più vicina si estende l'area di navigazione III?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "III" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "6 NM", correct: false },
			{ id: "b", text: "12 NM", correct: true },
			{ id: "c", text: "20 NM", correct: false },
			{ id: "d", text: "Fino al limite del mare territoriale", correct: false },
		],
		explanation:
			"L'area III arriva fino a 12 NM dalla costa più vicina, di terraferma o di un'isola. Al suo interno ci sono le aree più strette IIIa (6 NM), IIIb (3 NM) e IIIc (1 NM).",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-010",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Qual è il limite dell'area di navigazione II?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "II" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Tutto il Mare Adriatico", correct: false },
			{
				id: "b",
				text: "20 NM dalla costa più vicina, di terraferma o di un'isola",
				correct: true,
			},
			{ id: "c", text: "12 NM dalla costa di terraferma", correct: false },
			{ id: "d", text: "Le acque interne della Croazia", correct: false },
		],
		explanation: "Oggi l'area II arriva fino a 20 NM dalla costa più vicina.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-011",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Fino a che distanza dalla costa arriva l'area IIIb?",
		media: {
			visual: "navigation-areas-map",
			props: { highlight: "IIIb" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "1 NM", correct: false },
			{ id: "b", text: "3 NM", correct: true },
			{ id: "c", text: "6 NM", correct: false },
			{ id: "d", text: "12 NM", correct: false },
		],
		explanation:
			"La IIIa arriva a 6 NM, la IIIb a 3 NM e la IIIc a 1 NM dalla costa di terraferma o di un'isola.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-012",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Cosa comprende l'area di navigazione IV?",
		options: [
			{ id: "a", text: "Il mare fino a 1 NM dalla costa", correct: false },
			{
				id: "b",
				text: "Porti, baie, foci dei fiumi e fiumi fin dove sono navigabili dal mare",
				correct: true,
			},
			{ id: "c", text: "Solo i porti turistici", correct: false },
			{
				id: "d",
				text: "Tutti i laghi e i fiumi della Croazia",
				correct: false,
			},
		],
		explanation:
			"L'area IV sono porti, baie, foci dei fiumi e fiumi fino al limite in cui sono navigabili dal lato mare.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-013",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "single",
		prompt:
			"Quale barca (brodica) può condurre chi ha la categoria A di skipper (voditelj brodice)?",
		options: [
			{
				id: "a",
				text: "Una barca per uso personale fino a 7 m con motore fino a 15 kW",
				correct: true,
			},
			{
				id: "b",
				text: "Una barca fino a 12 m con motore fino a 30 kW",
				correct: false,
			},
			{
				id: "c",
				text: "Qualsiasi barca, ma solo in porto",
				correct: false,
			},
			{ id: "d", text: "Uno yacht fino a 18 m", correct: false },
		],
		explanation:
			"La categoria A copre le barche per uso personale lunghe fino a 7 m con motore di propulsione fino a 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), NN 27/05 e modifiche, art. 70",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-014",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "multi",
		prompt:
			"In quali aree può navigare chi ha la categoria A? Seleziona tutte le risposte corrette.",
		media: {
			visual: "navigation-areas-map",
			props: { certificate: "A" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "IIIa", correct: true },
			{ id: "b", text: "IIIc", correct: true },
			{ id: "c", text: "IV", correct: true },
			{ id: "d", text: "III (fino a 12 NM)", correct: false },
		],
		explanation:
			"La categoria A ammette le aree IIIa, IIIb, IIIc e IV, quindi al massimo 6 NM dalla costa. Per l'area III fino a 12 NM serve la B.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), NN 27/05 e modifiche, art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-015",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "true-false",
		prompt:
			"Una persona di 16 anni con certificato B può condurre una barca (brodica) con un motore da 20 kW.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Una barca con motore più potente di 15 kW può essere condotta con la categoria B solo dai 18 anni compiuti. Fino ad allora il limite è 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), NN 27/05 e modifiche, art. 70",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-016",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Quanti anni servono per il certificato di skipper (voditelj brodice) di categoria B?",
		options: [
			{ id: "a", text: "Almeno 15", correct: false },
			{ id: "b", text: "Almeno 16", correct: true },
			{ id: "c", text: "Almeno 18", correct: false },
			{ id: "d", text: "Almeno 21", correct: false },
		],
		explanation:
			"Per la categoria B servono almeno 16 anni, per la A 15 e per la C 18 anni.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), NN 27/05 e modifiche, art. 52",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-017",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Fino a che lunghezza può comandare uno yacht (jahta) per uso personale chi ha la categoria B?",
		options: [
			{ id: "a", text: "Fino a 15 m", correct: false },
			{ id: "b", text: "Fino a 18 m", correct: true },
			{ id: "c", text: "Fino a 24 m", correct: false },
			{ id: "d", text: "Non può comandare uno yacht", correct: false },
		],
		explanation:
			"Il certificato B permette di comandare uno yacht fino a 18 m per uso personale o a noleggio senza equipaggio. Per gli yacht il limite è 18 m di lunghezza.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), NN 27/05 e modifiche, art. 81 in relazione a NN 13/20, art. 48",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-018",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"In quale area di navigazione può navigare una moto d'acqua (unità personale a propulsione a getto d'acqua, skuter)?",
		options: [
			{ id: "a", text: "Solo nella IIIc", correct: true },
			{ id: "b", text: "Fino alla IIIa", correct: false },
			{ id: "c", text: "In tutta l'area III", correct: false },
			{ id: "d", text: "Solo nei porti", correct: false },
		],
		explanation:
			"La moto d'acqua è ammessa solo nell'area IIIc, fino a 1 NM dalla costa, e solo nelle acque interne e nel mare territoriale della Croazia.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-019",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Una barca (brodica) è costruita nella categoria di progettazione D. Dove può navigare?",
		options: [
			{ id: "a", text: "Solo nell'area IV", correct: true },
			{ id: "b", text: "Fino all'area III", correct: false },
			{
				id: "c",
				text: "Dappertutto, se chi la conduce ha la categoria B",
				correct: false,
			},
		],
		explanation:
			"La categoria di progettazione dice per quale mare è stata costruita l'unità. La categoria D corrisponde solo all'area IV, a prescindere dall'abilitazione di chi conduce.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 37",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-020",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "multi",
		prompt:
			"Quali documenti devono essere a bordo di una barca (brodica) per uso personale mentre naviga? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Certificato di iscrizione della barca (upisni list)",
				correct: true,
			},
			{
				id: "b",
				text: "Certificato di competenza (uvjerenje o osposobljenosti) per skipper",
				correct: true,
			},
			{ id: "c", text: "Fattura d'acquisto della barca", correct: false },
			{
				id: "d",
				text: "Certificato di costruzione (svjedodžba o gradnji)",
				correct: false,
			},
		],
		explanation:
			"Il certificato di iscrizione e il certificato di competenza devono sempre essere a bordo. La fattura e il certificato di costruzione servono per l'iscrizione, non in navigazione.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-021",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Su una barca (brodica) c'è scritto il contrassegno «ST 123456». Che barca è?",
		options: [
			{
				id: "a",
				text: "Una barca per uso personale iscritta a Split (Spalato)",
				correct: true,
			},
			{
				id: "b",
				text: "Una barca per uso commerciale iscritta a Split (Spalato)",
				correct: false,
			},
			{ id: "c", text: "Una barca pubblica", correct: false },
			{
				id: "d",
				text: "Una barca straniera in soggiorno temporaneo",
				correct: false,
			},
		],
		explanation:
			"In una barca per uso personale le lettere del porto di iscrizione stanno prima del NIB. Una barca per uso commerciale avrebbe il contrassegno «123456 ST», una pubblica «RH 123456 ST».",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-022",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Quale barca (brodica) deve avere una polizza di assicurazione obbligatoria per la responsabilità civile?",
		options: [
			{ id: "a", text: "Ogni barca più lunga di 5 m", correct: false },
			{
				id: "b",
				text: "Una barca con motore di potenza totale superiore a 15 kW",
				correct: true,
			},
			{
				id: "c",
				text: "Solo una barca per uso commerciale",
				correct: false,
			},
			{
				id: "d",
				text: "Solo una barca che naviga nell'area III",
				correct: false,
			},
		],
		explanation:
			"Tutte le barche croate e straniere con motore di propulsione più potente di 15 kW nelle acque croate devono avere una polizza di responsabilità civile valida.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-023",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Quale barca (brodica) deve iscrivere nel registro delle imbarcazioni (očevidnik brodica) chi la possiede e ha la residenza in Croazia?",
		options: [
			{ id: "a", text: "Solo una barca più lunga di 7 m", correct: false },
			{
				id: "b",
				text: "Una barca più lunga di 2,5 m o con motore più potente di 5 kW",
				correct: true,
			},
			{
				id: "c",
				text: "Solo una barca con motore installato a bordo",
				correct: false,
			},
			{ id: "d", text: "Solo una barca che dà a noleggio", correct: false },
		],
		explanation:
			"L'iscrizione è obbligatoria per una barca più lunga di 2,5 m o con potenza totale dei motori superiore a 5 kW, quando chi la possiede risiede in Croazia.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-024",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Entro quanto tempo devi segnalare alla capitaneria di porto (lučka kapetanija) un incidente marittimo (nezgoda)?",
		options: [
			{ id: "a", text: "Al più tardi 12 ore dopo l'incidente", correct: true },
			{ id: "b", text: "Al più tardi 3 giorni", correct: false },
			{ id: "c", text: "Entro la fine della stagione", correct: false },
			{ id: "d", text: "Solo se qualcuno è ferito", correct: false },
		],
		explanation:
			"L'incidente va segnalato entro non più di 12 ore dall'evento o dal momento in cui lo si viene a sapere. Un sinistro più grave (nesreća) lo segnali subito.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, art. 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-025",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Una barca (brodica) ha avuto un sinistro marittimo (pomorska nesreća). Cosa deve fare chi la possiede prima di navigare ancora?",
		options: [
			{
				id: "a",
				text: "Chiedere una visita occasionale (izvanredni pregled)",
				correct: true,
			},
			{
				id: "b",
				text: "Aspettare la prossima visita periodica",
				correct: false,
			},
			{ id: "c", text: "Solo informare l'assicurazione", correct: false },
			{
				id: "d",
				text: "Niente, se la barca naviga ancora",
				correct: false,
			},
		],
		explanation:
			"Dopo un sinistro l'idoneità alla navigazione va accertata di nuovo. Per questo, prima di navigare ancora, chi possiede la barca chiede una visita occasionale.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-026",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Ogni quanto va alla visita periodica (redovni pregled) una barca (brodica) per uso commerciale con meno di 20 anni?",
		options: [
			{ id: "a", text: "Ogni anno", correct: false },
			{ id: "b", text: "Ogni 2 anni", correct: true },
			{ id: "c", text: "Ogni 5 anni", correct: false },
			{ id: "d", text: "Solo quando cambia chi la possiede", correct: false },
		],
		explanation:
			"Le barche per uso commerciale e pubbliche fino a 20 anni di età hanno la visita periodica ogni 2 anni, e a secco ogni 4 anni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-027",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Chi visita gli yacht (jahte) e accerta la loro idoneità alla navigazione?",
		options: [
			{
				id: "a",
				text: "Il Registro navale croato (Hrvatski registar brodova, HRB)",
				correct: true,
			},
			{
				id: "b",
				text: "L'ente gestore del porto (lučka uprava)",
				correct: false,
			},
			{
				id: "c",
				text: "L'Istituto idrografico croato (Hrvatski hidrografski institut)",
				correct: false,
			},
			{
				id: "d",
				text: "Plovput (servizio croato per i segnalamenti marittimi)",
				correct: false,
			},
		],
		explanation:
			"Le barche le visita la capitaneria di porto o una sua sede distaccata (ispostava), gli yacht il Registro navale croato, che rilascia il certificato di idoneità dello yacht alla navigazione.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-028",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Quanto può avvicinarsi al massimo alla costa una barca (brodica) a motore lunga 8 m in normale navigazione?",
		options: [
			{ id: "a", text: "20 m", correct: false },
			{ id: "b", text: "50 m", correct: true },
			{ id: "c", text: "150 m", correct: false },
			{ id: "d", text: "200 m", correct: false },
		],
		explanation:
			"Le unità più corte di 15 m non devono navigare più vicino di 50 m dalla costa, quelle da 15 m a 30 m più vicino di 150 m, quelle più lunghe di 30 m più vicino di 300 m. Puoi avvicinarti di più solo per entrare in porto o ormeggiare, con velocità ridotta.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 49 comma 1 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-029",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Dove può planare uno scafo planante (gliser) o una moto d'acqua (skuter)?",
		options: [
			{ id: "a", text: "Oltre 50 m dalla costa", correct: false },
			{ id: "b", text: "Oltre 150 m dalla costa", correct: false },
			{
				id: "c",
				text: "Oltre 300 m dalla costa, dove la planata non è vietata",
				correct: true,
			},
			{ id: "d", text: "Dappertutto fuori dal porto", correct: false },
		],
		explanation:
			"Si può planare solo oltre 300 m dalla costa e solo dove la capitaneria non lo ha vietato.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 50 comma 2 (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-030",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Quale velocità massima puoi tenere nella fascia fino a 300 m dalla costa, se non è prescritto altrimenti?",
		options: [
			{ id: "a", text: "3 kn", correct: false },
			{ id: "b", text: "5 kn", correct: false },
			{ id: "c", text: "8 kn", correct: true },
			{ id: "d", text: "10 kn", correct: false },
		],
		explanation:
			"Nella fascia fino a 300 m dalla costa al massimo 8 kn, con particolare attenzione (NN 52/25, art. 50 comma 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 50 comma 1 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-031",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "single",
		prompt:
			"Chi svolge il controllo su una barca (brodica), sulle sue dotazioni, sui documenti e sull'equipaggio?",
		options: [
			{
				id: "a",
				text: "La capitaneria di porto (lučka kapetanija) e le sue sedi distaccate",
				correct: true,
			},
			{
				id: "b",
				text: "L'ente del turismo locale (turistička zajednica)",
				correct: false,
			},
			{
				id: "c",
				text: "Il porto turistico in cui la barca è ormeggiata",
				correct: false,
			},
			{
				id: "d",
				text: "L'Istituto idrografico croato (Hrvatski hidrografski institut)",
				correct: false,
			},
		],
		explanation:
			"Il controllo sulle barche lo svolgono i funzionari autorizzati e il controllo ispettivo delle capitanerie e delle sedi distaccate.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-032",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Che boa trascina in superficie chi si immerge?",
		options: [
			{
				id: "a",
				text: "Blu, con diametro di almeno 20 cm",
				correct: false,
			},
			{
				id: "b",
				text: "Gialla o arancione, con diametro di almeno 30 cm",
				correct: true,
			},
			{
				id: "c",
				text: "Bianca con una striscia rossa, di qualsiasi dimensione",
				correct: false,
			},
			{
				id: "d",
				text: "Verde, con diametro di almeno 50 cm",
				correct: false,
			},
		],
		explanation:
			"Chi fa pesca subacquea o un'altra attività sott'acqua deve trascinare in superficie una boa gialla o arancione con diametro di almeno 30 cm (NN 72/21, art. 51). Quando la vedi, rallenta e girale intorno al largo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-033",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "true-false",
		prompt:
			"È buona pratica far scendere i passeggeri prima del rifornimento di carburante e farli salire solo a rifornimento finito.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"I vapori di benzina si infiammano facilmente, quindi è più sicuro che durante il rifornimento a bordo ci sia solo l'equipaggio. La norma in vigore oggi non lo chiede espressamente: il Pravilnik o redu u lukama (regolamento sull'ordine nei porti; NN 72/21, art. 38) per il rifornimento di carburante rimanda alle norme sulle sostanze pericolose.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-034",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "single",
		prompt:
			"Una barca (brodica) di 9 m naviga a 0,5 NM dall'ingresso del porto e incrocia un grande traghetto. Cosa vale?",
		options: [
			{
				id: "a",
				text: "La barca deve dare strada al traghetto",
				correct: true,
			},
			{
				id: "b",
				text: "Ha la precedenza chi è a dritta",
				correct: false,
			},
			{
				id: "c",
				text: "Il traghetto deve dare strada perché è più veloce",
				correct: false,
			},
			{
				id: "d",
				text: "Ha la precedenza chi suona per primo",
				correct: false,
			},
		],
		explanation:
			"Le unità lunghe fino a 20 m nei porti e nel semicerchio di 1 NM dall'ingresso del porto devono dare strada alle unità più grandi (NN 52/25, art. 46 comma 1).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 46 comma 1 (NN 52/25)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-035",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "multi",
		prompt: "Cosa è vietato in porto? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Ormeggiare la barca (brodica) a un segnale di navigazione",
				correct: true,
			},
			{ id: "b", text: "Fare il bagno o immergersi", correct: true },
			{
				id: "c",
				text: "Navigare a velocità ridotta verso l'ormeggio",
				correct: false,
			},
			{
				id: "d",
				text: "Tenere l'elica in funzione quando non fai manovra",
				correct: true,
			},
		],
		explanation:
			"In porto è vietato ormeggiarsi a impianti per la sicurezza della navigazione (art. 45 comma 1 punto 3) e tenere l'elica in funzione se non per una manovra necessaria (punto 11). Fare il bagno, nuotare e immergersi in porto è vietato senza eccezioni (art. 49). Andare piano verso l'ormeggio è proprio quello che serve.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (regolamento sulle condizioni e sul modo di mantenere l'ordine nei porti), art. 45 e 49 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-036",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Quanto lontano al minimo dalla costa di una zona di balneazione naturale puoi ancorarti?",
		options: [
			{ id: "a", text: "50 m", correct: false },
			{ id: "b", text: "100 m", correct: false },
			{ id: "c", text: "150 m", correct: true },
			{ id: "d", text: "300 m", correct: false },
		],
		explanation:
			"L'art. 53 comma 9 di NN 52/25 vieta di ancorarsi più vicino di 150 m dalla costa di una zona di balneazione naturale.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 53 comma 9 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-037",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "true-false",
		prompt:
			"Per la categoria B le lezioni pratiche prima dell'esame sono già obbligatorie.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Le lezioni pratiche per la B sono solo annunciate dalla riforma. La norma non è ancora stata emanata, quindi per A e B valgono l'età e l'esame superato.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-038",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "true-false",
		prompt:
			"Per l'esame di skipper (voditelj brodice) di categoria A o B devi prima completare un corso.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Per A e B le condizioni sono solo l'età e l'esame superato. Un corso può aiutarti, ma non è obbligatorio.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-039",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "single",
		prompt: "Com'è l'esame di skipper (voditelj brodice)?",
		options: [
			{
				id: "a",
				text: "Un esame orale davanti a una commissione di tre membri",
				correct: true,
			},
			{ id: "b", text: "Un test al computer con 20 domande", correct: false },
			{
				id: "c",
				text: "Una prova di guida in barca con la commissione",
				correct: false,
			},
			{
				id: "d",
				text: "Un test scritto da spedire per posta",
				correct: false,
			},
		],
		explanation:
			"L'esame è orale, davanti a una commissione di tre membri, per materie. L'esame al computer e la guida pratica per ora sono solo annunciati.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-040",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"A che distanza dalla costa di una zona di balneazione naturale può nuotare chi fa il bagno?",
		options: [
			{ id: "a", text: "Al massimo 50 m", correct: false },
			{ id: "b", text: "Al massimo 100 m", correct: true },
			{ id: "c", text: "Al massimo 150 m", correct: false },
			{ id: "d", text: "Al massimo 300 m", correct: false },
		],
		explanation:
			"A chi fa il bagno è vietato nuotare a più di 100 m dalla costa di una zona di balneazione naturale (NN 72/21, art. 53 comma 2). L'eccezione è nuotare accanto alla propria unità ancorata in sicurezza, con l'elica ferma.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (regolamento sulle condizioni e sul modo di mantenere l'ordine nei porti), art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-041",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Dove può nuotare chi fa il bagno in una zona di balneazione attrezzata?",
		options: [
			{
				id: "a",
				text: "Solo dentro lo specchio d'acqua recintato della zona di balneazione",
				correct: true,
			},
			{
				id: "b",
				text: "Fino a 100 m dalla costa, anche fuori dal recinto",
				correct: false,
			},
			{ id: "c", text: "Fino a 50 m dal recinto", correct: false },
			{
				id: "d",
				text: "Dappertutto dove non ci sono barche",
				correct: false,
			},
		],
		explanation:
			"In una zona di balneazione attrezzata si può nuotare solo dentro lo specchio d'acqua recintato (NN 72/21, art. 53 comma 1). Il recinto è fatto di boe e cima.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (regolamento sulle condizioni e sul modo di mantenere l'ordine nei porti), art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-042",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Chi fa il bagno può nuotare fuori dal recinto di una zona di balneazione attrezzata se nuota bene.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Il divieto vale per tutti, per quanto bene si nuoti: fuori dallo specchio d'acqua recintato di una zona di balneazione attrezzata non si può nuotare (NN 72/21, art. 53 comma 1). L'eccezione è nuotare accanto alla propria unità ancorata in sicurezza, con l'elica ferma.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (regolamento sulle condizioni e sul modo di mantenere l'ordine nei porti), art. 53 (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-043",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Una barca (brodica) a motore può attraversare piano una zona di balneazione attrezzata se fa attenzione a chi fa il bagno.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Nell'area di una zona di balneazione attrezzata la navigazione delle unità è vietata (NN 72/21, art. 50 comma 2). Sono ammessi solo il pedalò e la tavola da pagaia (SUP) (NN 52/25, art. 49 comma 5).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama (regolamento sulle condizioni e sul modo di mantenere l'ordine nei porti), art. 50 comma 2 (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-044",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Quanto alcol può avere al massimo nel sangue chi conduce una barca (brodica) durante la navigazione?",
		options: [
			{ id: "a", text: "Zero, 0,0 g/kg", correct: false },
			{ id: "b", text: "Al massimo 0,5 g/kg", correct: true },
			{ id: "c", text: "Al massimo 0,8 g/kg", correct: false },
			{ id: "d", text: "Al massimo 1,0 g/kg", correct: false },
		],
		explanation:
			"Chi comanda l'unità, chi fa parte dell'equipaggio e chi conduce la barca possono avere nel sangue al massimo 0,5 g/kg di alcol (Pomorski zakonik, art. 134 comma 2). Droghe e altre sostanze che alterano lo stato di coscienza sono vietate del tutto.",
		ruleRef: "Pomorski zakonik (Codice marittimo croato), art. 134 comma 2",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
