import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "sigurnost-prva-pomoc-001",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Quanti giubbotti di salvataggio deve avere a bordo una barca per uso personale (brodica za osobne potrebe)?",
		options: [
			{
				id: "a",
				text: "Uno per ogni persona a bordo, anche per i bambini",
				correct: true,
			},
			{ id: "b", text: "Uno, per chi comanda", correct: false },
			{
				id: "c",
				text: "Due, qualunque sia il numero di persone",
				correct: false,
			},
			{ id: "d", text: "Solo per i bambini", correct: false },
		],
		explanation:
			"Ogni persona che è a bordo durante la navigazione, adulti e bambini, deve avere un giubbotto di salvataggio della taglia adatta.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), tabella delle dotazioni",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-002",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "true-false",
		prompt:
			"La torcia impermeabile a batteria è obbligatoria in tutte le aree di navigazione (područja plovidbe), anche in porto.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"La torcia impermeabile è nell'elenco delle dotazioni per tutte le aree, da IV a I.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), tabella delle dotazioni",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-003",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Da quale area di navigazione (područje plovidbe) una barca per uso personale (brodica za osobne potrebe) deve avere un ricevitore GNSS, una bussola e un binocolo?",
		options: [
			{ id: "a", text: "Dall'area III in poi", correct: true },
			{ id: "b", text: "Già nell'area IV", correct: false },
			{ id: "c", text: "Solo nell'area I", correct: false },
			{ id: "d", text: "Mai, è solo un consiglio", correct: false },
		],
		explanation:
			"Le dotazioni di navigazione (GNSS, bussola illuminata, binocolo, carte nautiche aggiornate) sono richieste quando navighi nell'area III o oltre.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), tabella delle dotazioni",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-004",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"In quali aree di navigazione (područja plovidbe) una barca per uso personale (brodica za osobne potrebe) deve avere razzi a paracadute e fuochi a mano?",
		options: [
			{ id: "a", text: "Nelle aree II e I", correct: true },
			{ id: "b", text: "In tutte le aree", correct: false },
			{ id: "c", text: "Solo nell'area IV", correct: false },
			{ id: "d", text: "Da IIIc in poi", correct: false },
		],
		explanation:
			"I mezzi pirotecnici di segnalazione (razzi, fuochi a mano, segnale fumogeno) sono prescritti solo per navigare nelle aree II e I.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), tabella delle dotazioni",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-005",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"A che cosa serve il cordino di sicurezza da polso (stacco di sicurezza) su una moto d'acqua (skuter) o su un gommone veloce?",
		options: [
			{
				id: "a",
				text: "Spegne il motore se chi è al timone cade dall'unità",
				correct: true,
			},
			{
				id: "b",
				text: "Accende la luce quando fa buio",
				correct: false,
			},
			{ id: "c", text: "Invia una richiesta di aiuto", correct: false },
			{
				id: "d",
				text: "Misura la velocità dell'unità",
				correct: false,
			},
		],
		explanation:
			"Il cordino da polso è collegato con una cima all'interruttore del motore. Quando chi guida cade, la cima sfila l'interruttore e il motore si ferma, così l'unità non parte da sola.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-006",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "multi",
		prompt:
			"Che cosa devono indossare le persone che viaggiano su una moto d'acqua (skuter)? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Giubbotto di salvataggio", correct: true },
			{ id: "b", text: "Casco di sicurezza", correct: true },
			{ id: "c", text: "Muta da sub", correct: false },
			{ id: "d", text: "Fuoco a mano", correct: false },
		],
		explanation:
			"Tutte le persone sulla moto d'acqua indossano giubbotto e casco di sicurezza, e chi guida ha il cordino di sicurezza agganciato a sé.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-007",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Quale di questi è un mezzo di salvataggio collettivo?",
		options: [
			{ id: "a", text: "Zattera di salvataggio", correct: true },
			{ id: "b", text: "Giubbotto di salvataggio", correct: false },
			{ id: "c", text: "Salvagente anulare", correct: false },
			{ id: "d", text: "Tuta di salvataggio", correct: false },
		],
		explanation:
			"La zattera e la lancia di salvataggio servono a più persone insieme, quindi sono mezzi collettivi. Giubbotto, salvagente anulare e tuta sono personali.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-008",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Come si gonfia un giubbotto gonfiabile?",
		options: [
			{
				id: "a",
				text: "Tirando la maniglia che apre la bomboletta di gas, e si rabbocca soffiando",
				correct: true,
			},
			{ id: "b", text: "Solo con una pompa della barca", correct: false },
			{
				id: "c",
				text: "È sempre gonfio e non serve fare nulla",
				correct: false,
			},
		],
		explanation:
			"La maniglia apre la bomboletta di CO2 e il giubbotto si riempie. Se perde un po' d'aria, lo rabbocchi soffiando nel tubicino.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-009",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt:
			"In quali aree il giubbotto deve avere un fischietto e una luce che si accende da sola?",
		options: [
			{
				id: "a",
				text: "Nelle aree II e I, e sulle barche più veloci di 20 kn di notte",
				correct: true,
			},
			{ id: "b", text: "Solo nei porti", correct: false },
			{
				id: "c",
				text: "In nessuna, è una dotazione aggiuntiva",
				correct: false,
			},
			{ id: "d", text: "Solo sulle barche a vela", correct: false },
		],
		explanation:
			"Il Regolamento richiede il giubbotto con fischietto e luce ad accensione automatica nelle aree II e I, e più vicino alla costa quando una barca più veloce di 20 kn naviga di notte.",
		ruleRef:
			"Regolamento su barche, piccole barche e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20), tabella delle dotazioni",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-010",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Di notte vedi un razzo rosso che scende lentamente appeso a un paracadute. Che cosa significa?",
		options: [
			{
				id: "a",
				text: "Segnale di soccorso, qualcuno ha bisogno di aiuto",
				correct: true,
			},
			{
				id: "b",
				text: "Fuochi d'artificio in un porto vicino",
				correct: false,
			},
			{ id: "c", text: "Pescatori che segnalano le reti", correct: false },
			{ id: "d", text: "Avviso di maltempo", correct: false },
		],
		explanation:
			"Il razzo rosso a paracadute è un segnale di soccorso internazionale. Segnalalo sul canale VHF 16 o al 195 e aiuta se puoi senza metterti in pericolo.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-011",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Com'è il segnale SOS dato con la luce o con il suono?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "sos" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Tre brevi, tre lunghi, tre brevi", correct: true },
			{ id: "b", text: "Tre lunghi, tre brevi, tre lunghi", correct: false },
			{ id: "c", text: "Cinque brevi", correct: false },
			{ id: "d", text: "Uno lungo ogni due minuti", correct: false },
		],
		explanation:
			"Nel codice Morse l'SOS è tre punti, tre linee, tre punti. Cinque brevi significano «non capisco le tue intenzioni», e uno lungo ogni due minuti è un segnale di nebbia.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-012",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Di che colore è il fumo usato come segnale di soccorso?",
		options: [
			{ id: "a", text: "Arancione", correct: true },
			{ id: "b", text: "Verde", correct: false },
			{ id: "c", text: "Blu", correct: false },
			{ id: "d", text: "Bianco", correct: false },
		],
		explanation:
			"Il segnale fumogeno di soccorso emette fumo arancione, ben visibile di giorno da una nave e dall'aria.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-013",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Una persona su una barca solleva e abbassa lentamente e ripetutamente le braccia allargate. Che cosa comunica?",
		options: [
			{
				id: "a",
				text: "Ha bisogno di aiuto, è un segnale di soccorso",
				correct: true,
			},
			{ id: "b", text: "Ti saluta", correct: false },
			{ id: "c", text: "Ti indica di evitarla", correct: false },
			{
				id: "d",
				text: "Ti chiede di rallentare per dei subacquei",
				correct: false,
			},
		],
		explanation:
			"Sollevare e abbassare lentamente le braccia allargate è un segnale di soccorso ufficiale. Non è un saluto con la mano.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-014",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "multi",
		prompt:
			"Quali di questi sono segnali di soccorso? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Fuoco a mano rosso", correct: true },
			{ id: "b", text: "Suono continuo con la sirena", correct: true },
			{ id: "c", text: "Un solo suono lungo", correct: false },
			{
				id: "d",
				text: "Spari a intervalli di circa un minuto",
				correct: true,
			},
		],
		explanation:
			"Il fuoco a mano, il suono continuo e gli spari ogni minuto sono segnali di soccorso. Un solo suono lungo è un avvertimento, per esempio quando ti avvicini a una curva dietro cui non vedi.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-015",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Per il fuoco con cui dai un segnale di soccorso puoi usare la benzina.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"La benzina prende fuoco in modo esplosivo e può incendiare tutta la barca. Per un fuoco di segnalazione usa qualcosa che brucia e produce fumo denso, ma mai la benzina.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-016",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Come si lancia un segnale di soccorso a voce via radio?",
		options: [
			{
				id: "a",
				text: "MAYDAY, pronunciato tre volte sul canale VHF 16",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE, una volta su un canale qualsiasi",
				correct: false,
			},
			{ id: "c", text: "PAN PAN sul canale 70", correct: false },
			{ id: "d", text: "HELP sul canale 10", correct: false },
		],
		explanation:
			"Il soccorso si segnala con la parola MAYDAY, tre volte, sul canale 16. PAN PAN è l'urgenza e SECURITE un avviso di sicurezza.",
		ruleRef: "COLREG, Allegato IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-017",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Puoi lanciare un segnale di soccorso quando ti è solo finito il carburante con il mare calmo e nessuno è in pericolo.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Il segnale di soccorso è per un grave pericolo per la vita. Per un guasto o un serbatoio vuoto senza pericolo immediato chiedi aiuto in altro modo, per esempio con una chiamata di urgenza (PAN PAN) o per telefono.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-018",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "A quale numero di telefono chiami l'MRCC Rijeka?",
		options: [
			{ id: "a", text: "195", correct: true },
			{ id: "b", text: "9155", correct: false },
			{ id: "c", text: "192", correct: false },
			{ id: "d", text: "1987", correct: false },
		],
		explanation: "L'MRCC Rijeka si raggiunge al numero 195.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-019",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "multi",
		prompt:
			"Come puoi chiamare in mare il servizio di ricerca e soccorso? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Per telefono al 195", correct: true },
			{ id: "b", text: "Per telefono al 112", correct: true },
			{ id: "c", text: "Tramite il canale VHF 16", correct: true },
			{
				id: "d",
				text: "Con un messaggio sui social network",
				correct: false,
			},
		],
		explanation:
			"L'aiuto si chiama al 195 (MRCC Rijeka), al 112 o sul canale VHF 16. I social network non sono un modo per segnalare un pericolo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-020",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt:
			"Quali sono le centrali secondarie del servizio di ricerca e soccorso in mare?",
		options: [
			{ id: "a", text: "Le capitanerie di porto", correct: true },
			{ id: "b", text: "La marina militare", correct: false },
			{ id: "c", text: "I posti di polizia", correct: false },
			{ id: "d", text: "Gli enti del turismo", correct: false },
		],
		explanation:
			"La centrale nazionale è l'MRCC Rijeka, le centrali secondarie sono otto capitanerie di porto. Le loro sedi distaccate sono le unità costiere di osservazione.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-021",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "true-false",
		prompt:
			"Quando noti una macchia d'olio in mare, devi segnalarla con la posizione esatta.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Chiunque navighi deve segnalare al più presto l'inquinamento o il pericolo notato, con la posizione esatta, e attendere istruzioni.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-022",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Su una barca è scoppiato un piccolo incendio. Che cosa fai per prima cosa?",
		options: [
			{
				id: "a",
				text: "Spegni subito, prima con l'estintore portatile",
				correct: true,
			},
			{
				id: "b",
				text: "Aspetti per vedere se si spegne da solo",
				correct: false,
			},
			{ id: "c", text: "Ti butti subito in mare", correct: false },
			{
				id: "d",
				text: "Dai gas perché il vento spenga le fiamme",
				correct: false,
			},
		],
		explanation:
			"L'incendio su una barca si spegne subito, finché è piccolo, con tutti i mezzi, e sempre con l'estintore portatile. L'aria in più dovuta alla velocità lo ravviva soltanto.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-023",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Quale estintore portatile è di solito il migliore per una barca piccola?",
		options: [
			{ id: "a", text: "Estintore a polvere", correct: true },
			{ id: "b", text: "Estintore ad acqua", correct: false },
			{ id: "c", text: "Un secchio di acqua di mare", correct: false },
		],
		explanation:
			"L'estintore a polvere spegne carburante, olio e impianti elettrici, quindi per le barche piccole è di solito la scelta migliore.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-024",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "true-false",
		prompt: "La benzina in fiamme si spegne meglio con l'acqua.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"La benzina galleggia sull'acqua, quindi l'acqua la sparge e l'incendio si allarga. Spegnila con polvere, schiuma o soffocandola.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-025",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Nella barca entra il mare. Che cosa fai?",
		options: [
			{
				id: "a",
				text: "Getti fuori l'acqua con ogni mezzo e chiudi l'apertura in modo provvisorio",
				correct: true,
			},
			{ id: "b", text: "Abbandoni subito la barca", correct: false },
			{
				id: "c",
				text: "Acceleri perché l'acqua esca da poppa",
				correct: false,
			},
			{
				id: "d",
				text: "Aspetti che l'acqua smetta di entrare da sola",
				correct: false,
			},
		],
		explanation:
			"Prima prova a salvare la barca: getta fuori l'acqua con la pompa e con il secchio e chiudi il buco. La barca si abbandona solo quando non ci riesci, per ordine di chi comanda.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-026",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "multi",
		prompt:
			"La barca si è incagliata. Che cosa accerti per prima cosa? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Com'è il fondo", correct: true },
			{ id: "b", text: "Se entra acqua nella barca", correct: true },
			{
				id: "c",
				text: "Quanto è grande il danno e quanta parte dello scafo poggia sul fondo",
				correct: true,
			},
			{
				id: "d",
				text: "Quanto carburante è stato consumato durante il viaggio",
				correct: false,
			},
		],
		explanation:
			"Solo quando conosci il fondo, il danno e sai se entra acqua, decidi se si può tirare via la barca dalla secca o se è più sicuro restare e chiedere aiuto.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-027",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"La barca affonda e non riesci a salvarla. Che cosa cerca di fare chi comanda?",
		options: [
			{
				id: "a",
				text: "Toglierla dal canale navigabile e farla incagliare su un fondale adatto, badando alle persone",
				correct: true,
			},
			{
				id: "b",
				text: "Lasciarla in mezzo al canale navigabile perché gli altri la vedano",
				correct: false,
			},
			{
				id: "c",
				text: "Accelerare verso il mare aperto",
				correct: false,
			},
		],
		explanation:
			"Una barca affondata nel canale navigabile è pericolosa per gli altri. Se è possibile, la si fa incagliare su un fondale adatto, ma il salvataggio delle persone ha la precedenza.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-028",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"La tua barca è entrata in collisione con un'altra. Quando puoi allontanarti dal luogo della collisione?",
		options: [
			{
				id: "a",
				text: "Quando hai accertato che le persone sull'altra barca sono al sicuro e hai scambiato i dati",
				correct: true,
			},
			{
				id: "b",
				text: "Subito, se la tua barca non è danneggiata",
				correct: false,
			},
			{
				id: "c",
				text: "Quando arriva la polizia, senza badare all'altra barca",
				correct: false,
			},
			{
				id: "d",
				text: "Quando l'altra barca se ne va per prima",
				correct: false,
			},
		],
		explanation:
			"Non puoi andartene finché non hai accertato che le persone sull'altra unità sono al sicuro. Aiuti per quanto puoi e scambi sempre i dati.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-029",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Spetta un compenso per il salvataggio?",
		options: [
			{
				id: "a",
				text: "Per il salvataggio di persone non spetta, per il salvataggio di beni spetta un compenso equo",
				correct: true,
			},
			{
				id: "b",
				text: "Spetta sempre, sia per le persone sia per i beni",
				correct: false,
			},
			{ id: "c", text: "Non spetta mai", correct: false },
			{
				id: "d",
				text: "Spetta solo per il salvataggio di persone",
				correct: false,
			},
		],
		explanation:
			"Salvare persone è un dovere e non dà diritto a compenso. Per i beni salvati spetta un compenso equo, al massimo fino al loro valore.",
		ruleRef: "Codice marittimo croato (Pomorski zakonik)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-030",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Se ti trovi in mare freddo con il giubbotto, come conservi meglio il calore?",
		options: [
			{
				id: "a",
				text: "Resti con i vestiti addosso, stai fermo, porti le ginocchia al petto",
				correct: true,
			},
			{
				id: "b",
				text: "Ti togli i vestiti per nuotare meglio",
				correct: false,
			},
			{ id: "c", text: "Nuoti veloce per scaldarti", correct: false },
			{
				id: "d",
				text: "Ti togli il giubbotto per muoverti più facilmente",
				correct: false,
			},
		],
		explanation:
			"Il movimento in acqua raffredda il corpo più in fretta. I vestiti e la posizione raccolta conservano il calore, e il giubbotto ti tiene a galla senza consumare energie.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-031",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "true-false",
		prompt:
			"Se la barca si è capovolta ma galleggia, è meglio restare vicino a lei che nuotare verso una costa lontana.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Chi soccorre vede la barca più facilmente di una testa in mare, e nuotare consuma energie e calore. Resta vicino alla barca e tieniti a lei.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-032",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt:
			"Che cosa vale all'esame per skipper (voditelj brodice) di categoria B come prova che non devi sostenere il primo soccorso?",
		options: [
			{
				id: "a",
				text: "La patente di guida o un altro documento che attesta il primo soccorso superato",
				correct: true,
			},
			{ id: "b", text: "La carta d'identità", correct: false },
			{
				id: "c",
				text: "Un attestato di corso di nuoto",
				correct: false,
			},
			{
				id: "d",
				text: "Niente, il primo soccorso lo sostengono tutte le persone",
				correct: false,
			},
		],
		explanation:
			"Chi ha una prova scritta di aver superato il primo soccorso presso un altro ente non lo sostiene di nuovo. In pratica si allega la copia della patente di guida.",
		ruleRef:
			"Regolamento sulle imbarcazioni e sugli yacht (Pravilnik o brodicama i jahtama, NN 27/05 e successive modifiche), art. 63",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-033",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt: "L'acido della batteria è una fonte di lesioni di che tipo?",
		options: [
			{ id: "a", text: "Chimica", correct: true },
			{ id: "b", text: "Meccanica", correct: false },
			{ id: "c", text: "Termica", correct: false },
		],
		explanation:
			"Le lesioni a bordo si dividono in termiche (collettore di scarico, incendio), meccaniche (cadute, urti) e chimiche (acido, gas di combustione).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-034",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Una persona adulta non reagisce e non respira normalmente. In che rapporto esegui la rianimazione?",
		options: [
			{
				id: "a",
				text: "30 compressioni sul torace, poi 2 ventilazioni",
				correct: true,
			},
			{ id: "b", text: "5 compressioni, poi 1 ventilazione", correct: false },
			{ id: "c", text: "15 ventilazioni, poi 2 compressioni", correct: false },
			{
				id: "d",
				text: "Solo ventilazioni, senza compressioni",
				correct: false,
			},
		],
		explanation:
			"Secondo le linee guida per la rianimazione degli adulti fai 30 compressioni al centro del petto, poi 2 ventilazioni, e ripeti finché non arriva aiuto.",
		ruleRef: "Linee guida del Consiglio europeo di rianimazione (ERC)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-035",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Una persona tirata fuori dal mare non è cosciente, ma respira normalmente. Che cosa fai?",
		options: [
			{
				id: "a",
				text: "La metti nella posizione laterale di sicurezza e controlli di continuo la respirazione",
				correct: true,
			},
			{
				id: "b",
				text: "Inizi le compressioni sul torace",
				correct: false,
			},
			{ id: "c", text: "La metti seduta e le dai da bere", correct: false },
			{
				id: "d",
				text: "La lasci sulla schiena e vai a cercare aiuto",
				correct: false,
			},
		],
		explanation:
			"La posizione laterale di sicurezza tiene aperte le vie aeree. La sorvegli, e se smette di respirare normalmente inizi la rianimazione.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-036",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "multi",
		prompt:
			"Che cosa fai con una persona in ipotermia che è cosciente? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Le togli i vestiti bagnati e la avvolgi in coperte",
				correct: true,
			},
			{
				id: "b",
				text: "Le dai una bevanda calda e zuccherata",
				correct: true,
			},
			{ id: "c", text: "Le dai alcol per scaldarsi", correct: false },
			{
				id: "d",
				text: "Le strofini con forza braccia e gambe",
				correct: false,
			},
		],
		explanation:
			"Una persona in ipotermia si scalda piano: all'asciutto, avvolta, con una bevanda calda se riesce a deglutire. Alcol e strofinamento dilatano i vasi sanguigni e accelerano la perdita di calore.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-037",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Una persona dell'equipaggio, dopo un'intera giornata al sole, ha mal di testa, è rossa in viso ed è confusa. Che cosa fai?",
		options: [
			{
				id: "a",
				text: "La sposti all'ombra, la raffreddi con asciugamani bagnati e chiami aiuto",
				correct: true,
			},
			{
				id: "b",
				text: "La copri con una coperta per scaldarla",
				correct: false,
			},
			{ id: "c", text: "La lasci riposare al sole", correct: false },
			{ id: "d", text: "Le dai alcol per rilassarsi", correct: false },
		],
		explanation:
			"Sono i segni di un colpo di calore. Chiama subito il 112 (in mare anche il 195), portala all'ombra e raffreddala finché arriva aiuto.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-038",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt: "Come inizi la rianimazione di una persona annegata?",
		options: [
			{
				id: "a",
				text: "Con 5 ventilazioni, poi 30 compressioni e 2 ventilazioni",
				correct: true,
			},
			{
				id: "b",
				text: "La giri a testa in giù perché esca l'acqua",
				correct: false,
			},
			{ id: "c", text: "Aspetti che tossisca l'acqua da sola", correct: false },
		],
		explanation:
			"Nell'annegamento il problema principale è la mancanza di ossigeno, perciò le linee guida raccomandano prima 5 ventilazioni. Non perdere tempo a far uscire l'acqua.",
		ruleRef: "Linee guida del Consiglio europeo di rianimazione (ERC)",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
