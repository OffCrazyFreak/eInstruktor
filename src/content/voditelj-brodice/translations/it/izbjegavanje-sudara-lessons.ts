import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "osmatranje-i-rizik-sudara",
		area: "izbjegavanje-sudara",
		order: 1,
		title: "Servizio di vedetta e rischio di abbordaggio",
		summary:
			"Come accorgerti in tempo di un pericolo e come reagire nel modo giusto.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Le regole per evitare le collisioni (COLREG, in italiano RIPAM) valgono per tutte le unità in mare, dal pedalò alla petroliera. Prima di chiedersi chi ha la precedenza, ci sono tre obblighi di base: **tenere la vedetta** (osmatranje), **navigare a velocità di sicurezza** (sigurna brzina) e **valutare se c'è rischio di abbordaggio** (rizik sudara).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Tenere la vedetta** significa guardare e ascoltare di continuo intorno a te, e usare tutto ciò che hai a disposizione (radar, VHF). La maggior parte delle collisioni tra unità piccole avviene perché qualcuno semplicemente non guardava.\n\nLa **velocità di sicurezza** è quella con cui puoi accostare o fermarti in tempo. Dipende da visibilità, traffico, vento, mare e dalla tua unità. Non esiste un numero unico che valga sempre.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Osserva il rilevamento dell'altra unità: se non cambia, le rotte portano nello stesso punto.",
				props: { focus: "constant-bearing" },
			},
			{
				type: "remember",
				level: "common",
				title: "Come riconoscere il rischio",
				items: [
					"Il rilevamento dell'unità non cambia e lei si avvicina sempre di più: rischio di abbordaggio.",
					"Il rilevamento polare (pramčani kut) diminuisce in fretta: l'unità passa davanti alla tua prua.",
					"Il rilevamento polare aumenta in fretta: l'unità passa dietro la tua poppa.",
					"Nel dubbio, considera che il rischio esista.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Quando reagisci, fallo **per tempo e in modo chiaro**. Accosta abbastanza perché l'altra unità veda subito il cambiamento. Una serie di piccole accostate crea confusione. Se serve, riduci la velocità o fermati.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-001",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-003",
			},
		],
		cheatSheet: [
			"Tieni la vedetta con la vista, l'udito e tutti i mezzi disponibili.",
			"La velocità di sicurezza dipende dalle condizioni, non è un numero fisso.",
			"Il rilevamento non cambia e la distanza cala: rischio di abbordaggio.",
			"Reagisci presto e in modo chiaro, senza una serie di piccoli cambiamenti.",
		],
		source: "original",
	},
	{
		slug: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		order: 2,
		title: "Rotte opposte",
		summary:
			"Due unità a motore navigano una verso l'altra: entrambe accostano a dritta.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Quando due unità a motore navigano una verso l'altra, prua contro prua o quasi, **entrambe accostano a dritta** (udesno). Si incrociano passando sinistra contro sinistra (lijevim bokovima).\n\nIn una situazione di rotte opposte (susret u protukursu) nessuna ha la precedenza, devono agire entrambe.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Rotte opposte: entrambe accostano a dritta.",
				props: { situation: "head-on" },
			},
			{
				type: "example",
				level: "common",
				title: "Come si presenta di notte",
				markdown:
					"Ti viene incontro una grande nave: vedi entrambi i fanali laterali (bočna svjetla), rosso e verde, e due fanali di testa d'albero (jarbolna svjetla) bianchi, esattamente uno sopra l'altro. I due fanali laterali significano che la nave ti viene incontro in rotta opposta, quindi accosta a dritta.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Rotte opposte = entrambe a dritta.",
					"Se non sai se le rotte sono opposte o incrociate, considerale opposte.",
					"L'accostata deve essere ben visibile all'altra unità.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-008",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-009",
			},
		],
		cheatSheet: [
			"Prua contro prua: entrambe le unità a motore accostano a dritta.",
			"Di notte: vedi entrambi i fanali laterali.",
			"Nel dubbio, considera le rotte opposte.",
		],
		source: "original",
	},
	{
		slug: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		order: 3,
		title: "Rotte incrociate",
		summary:
			"Chi lascia libera la rotta quando le rotte si incrociano e che cosa fa l'unità che ha la precedenza.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Quando le rotte di due unità a motore si incrociano (križanje kurseva), **dà la precedenza l'unità che ha l'altra sulla propria dritta** (desna strana). L'altra unità ha la precedenza.\n\nDi notte lo riconosci facilmente: se sull'unità alla tua dritta vedi il fanale **rosso** (quello di sinistra), sei tu a spostarti.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Guarda chi dà la precedenza quando le rotte si incrociano, poi scegli altre situazioni e confrontale.",
				props: { situation: "crossing" },
			},
			{
				type: "table",
				level: "common",
				caption: "Due ruoli",
				columns: [
					"Unità che lascia libera la rotta (plovilo koje ustupa)",
					"Unità che mantiene rotta e velocità (plovilo s prednošću)",
				],
				rows: [
					[
						"l'altra unità è alla tua dritta",
						"l'altra unità è alla tua sinistra (lijeva strana)",
					],
					["agisce presto e in modo chiaro", "mantiene rotta e velocità"],
					[
						"accosta a dritta e passa a poppa dell'altra unità",
						"tiene d'occhio che cosa fa l'altra unità",
					],
					[
						"non passa davanti alla prua dell'altra unità",
						"se l'altra unità non reagisce: cinque suoni brevi (pet kratkih)",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Avere la precedenza non significa avere il diritto di provocare una collisione. Se l'altra unità non lascia libera la rotta, emetti **cinque suoni brevi**. Se continua a non reagire, puoi manovrare anche tu, e quando l'altra unità da sola non può più evitare la collisione, **devi** farlo. In quel caso non accostare a sinistra verso l'unità che hai sulla tua sinistra.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"L'altra unità alla dritta: la precedenza la dai tu.",
					"Vedi rosso: ti sposti tu. Vedi verde: mantieni la rotta, ma osserva.",
					"Dai la precedenza accostando a dritta e passando a poppa dell'altra unità.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-015",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-016",
			},
		],
		cheatSheet: [
			"Dà la precedenza l'unità che ha l'altra sulla propria dritta.",
			"L'unità con la precedenza mantiene rotta e velocità.",
			"Dai la precedenza a dritta, passando a poppa dell'altra unità.",
			"L'altra unità non reagisce: cinque suoni brevi, poi evita anche tu.",
		],
		source: "original",
	},
	{
		slug: "pretjecanje",
		area: "izbjegavanje-sudara",
		order: 4,
		title: "Sorpasso",
		summary: "Chi sorpassa dà la precedenza, senza eccezioni.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Stai sorpassando (pretjecanje) quando ti avvicini a un'altra unità da dietro, da una direzione **a più di 22,5° a poppavia del suo traverso** (iza poprečnice). Di notte vedi allora solo il suo fanale di poppa (krmeno svjetlo), nessuno dei fanali laterali.\n\nL'unità che sorpassa **dà sempre la precedenza**, che sia a motore, a vela o di un altro tipo.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Settore di sorpasso: a poppavia del traverso dell'altra unità.",
				props: { situation: "overtaking" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"In mare aperto puoi passare da qualsiasi lato, ma mantieni la distanza e **non tagliare la rotta davanti alla sua prua** finché non l'hai superata del tutto. Resti l'unità che sorpassa finché non hai passato l'altra unità e preso le distanze, anche se nel frattempo l'angolo cambia.\n\nIn un canale stretto (uski kanal) il sorpasso si concorda con i segnali sonori.",
			},
			{
				type: "visual",
				level: "common",
				visual: "overtaking-zone",
				caption:
					"Sposta la tua barca (brodica) intorno all'altra unità, poi porta il sorpasso a termine.",
				props: { mode: "pass" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Chi sorpassa dà la precedenza.",
					"Una barca a vela che sorpassa non ha la precedenza.",
					"Non tagliare la rotta all'unità che stai sorpassando.",
					"Nel dubbio, considera di essere tu a sorpassare.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-020",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-021",
			},
		],
		cheatSheet: [
			"Sorpasso: ti avvicini a più di 22,5° a poppavia del traverso.",
			"L'unità che sorpassa dà sempre la precedenza.",
			"Passa da qualsiasi lato, non tagliare la prua.",
		],
		source: "original",
	},
	{
		slug: "jedrilice-medusobno",
		area: "izbjegavanje-sudara",
		order: 5,
		title: "Barche a vela tra loro e rispetto alle unità a motore",
		summary:
			"Le regole per il vento da lati diversi e per il lato sopravvento, e il rapporto tra barca a vela e unità a motore.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Per due barche a vela che navigano a vela, la regola dipende dal lato da cui prendono il vento. Il lato del vento lo stabilisci dalla randa: il vento arriva dal lato **opposto** a quello in cui si trova la randa.",
			},
			{
				type: "table",
				level: "common",
				caption: "Due barche a vela",
				columns: ["Situazione", "Chi dà la precedenza"],
				rows: [
					[
						"vento da lati diversi",
						"quella che prende il vento da sinistra (s lijeve strane)",
					],
					[
						"vento dallo stesso lato",
						"quella sopravvento (privjetrina), più vicina al vento",
					],
					[
						"non vedi da quale lato l'altra prende il vento",
						"tu, se prendi il vento da sinistra",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Guarda quale barca a vela dà la precedenza quando il vento arriva da lati diversi, poi confrontala con barche a vela che lo prendono dallo stesso lato.",
				props: { situation: "sail-opposite-tacks" },
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Stesso lato: dà la precedenza la barca a vela più vicina al vento.",
				props: { situation: "sail-same-tack" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**L'unità a motore dà la precedenza alla barca a vela** che naviga a vela. Due eccezioni: la barca a vela che sorpassa deve dare la precedenza, e in un canale stretto la barca a vela non deve ostacolare una nave grande che può navigare solo nel canale.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Lati diversi: dà la precedenza quella con il vento da sinistra.",
					"Stesso lato: dà la precedenza quella sopravvento.",
					"L'unità a motore dà la precedenza alla barca a vela, tranne quando la barca a vela sorpassa.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-023",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-024",
			},
		],
		cheatSheet: [
			"Vento da lati diversi: dà la precedenza quella con il vento da sinistra.",
			"Vento dallo stesso lato: dà la precedenza quella sopravvento.",
			"Il lato sopravvento è il lato opposto alla randa.",
			"L'unità a motore dà la precedenza alla barca a vela che naviga a vela.",
		],
		source: "original",
	},
	{
		slug: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		order: 6,
		title: "Chi dà la precedenza a chi",
		summary:
			"La scala delle unità: più un'unità fatica a spostarsi, più precedenza ha.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Quando si incontrano unità di tipo diverso vale una logica semplice: **dà la precedenza quella che si sposta più facilmente**. L'unità a motore è la più manovrabile, quindi dà la precedenza quasi a tutte.",
			},
			{
				type: "table",
				level: "common",
				caption: "Dalla precedenza maggiore alla minore",
				columns: ["Unità", "A chi dà la precedenza"],
				rows: [
					[
						"Unità che non può governare (nesposobno za manevar), unità con manovrabilità limitata (ograničeno u manevriranju)",
						"a nessuna di quelle dell'elenco",
					],
					["Unità intenta alla pesca (ribar koji lovi)", "alle due sopra"],
					["Barca a vela che naviga a vela", "alle tre sopra"],
					["Unità a motore", "a tutte quelle sopra"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Un'unità **condizionata dalla sua immersione** (ograničeno gazom; tre luci rosse o un cilindro) non devi ostacolarla, a meno che la tua unità non sia a sua volta un'unità che non può governare o con manovrabilità limitata.\n\nSorpasso e canali stretti hanno le loro regole, che valgono anche qui: chi sorpassa dà la precedenza.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"In cima: unità che non può governare e unità con manovrabilità limitata.",
					"Poi l'unità intenta alla pesca, poi la barca a vela, poi l'unità a motore.",
					"Non ostacolare un'unità condizionata dalla sua immersione.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-027",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-029",
			},
		],
		cheatSheet: [
			"Ordine: non può governare e manovrabilità limitata, pesca, barca a vela, unità a motore.",
			"L'unità a motore dà la precedenza a tutte quelle sopra di sé.",
			"Non ostacolare un'unità condizionata dalla sua immersione.",
		],
		source: "original",
	},
	{
		slug: "uski-kanali-i-luke",
		area: "izbjegavanje-sudara",
		order: 7,
		title: "Canali stretti e ingressi nei porti",
		summary:
			"Il lato destro del canale, le navi grandi e la precedenza all'uscita dal porto.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"In un canale stretto (uski kanal) tieniti vicino al **limite destro** (desni rub), per quanto è sicuro. Le unità più corte di 20 m, le barche a vela e le unità intente alla pesca non devono ostacolare una nave che può navigare in sicurezza solo dentro il canale.\n\nNon attraversare il canale se così ostacoli una nave di questo tipo. Non ancorare nel canale, se non è necessario.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Canale stretto: limite destro e segnale in curva.",
				props: { situation: "narrow-channel" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Prima di una curva dietro cui non vedi, emetti **un suono prolungato** (dugi signal). Il sorpasso in un canale lo concordi con i segnali sonori, e senza consenso non sorpassi.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"All'esame si insegna che **l'unità che esce dal porto ha la precedenza** su quella che entra. Questa regola è nel Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima; NN 52/25, art. 46, comma 2): le unità che entrano in porto non devono ostacolare quelle che escono. Il COLREG non la prevede. L'eccezione è la dimensione: un'unità lunga fino a **20 m** deve lasciare il passo a un'unità più grande in porto e in un semicerchio di **1 NM** dall'ingresso (art. 46, comma 1), quindi la tua barca (brodica) in uscita lascia comunque passare un grande traghetto in entrata. L'unità che ha la precedenza può avvertire con almeno cinque suoni brevi e rapidi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "harbour-entry",
				caption:
					"Ingresso in porto: la dimensione dell'unità prevale sull'uscita.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Canale: limite destro.",
					"Sotto i 20 m: non ostacolare un'unità grande nel canale.",
					"L'uscita dal porto ha la precedenza sull'entrata, ma un'unità fino a 20 m vicino all'ingresso lascia sempre passare una più grande.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Gli **schemi di separazione del traffico** (sheme odvojene plovidbe) sono corsie per le navi grandi, come autostrade. Navighi nel senso della corsia e, se devi attraversarla, la attraversi con una rotta il più possibile ad angolo retto. Un'unità più corta di 20 m e una barca a vela non devono ostacolare le navi nella corsia.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-032",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-034",
			},
		],
		cheatSheet: [
			"In un canale navighi lungo il limite destro.",
			"Le unità sotto i 20 m e le barche a vela non ostacolano le navi grandi nel canale.",
			"Un suono prolungato prima di una curva.",
			"L'uscita dal porto ha la precedenza (NN 52/25, art. 46, comma 2); fino a 20 m lasci passare un'unità più grande entro 1 NM dall'ingresso (comma 1).",
		],
		source: "original",
	},
	{
		slug: "plovidba-u-smanjenoj-vidljivosti",
		area: "izbjegavanje-sudara",
		order: 8,
		title: "Navigare con la nebbia",
		summary:
			"Quando le unità non si vedono, nessuna ha la precedenza: rallenti ed eviti con prudenza.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Con nebbia, pioggia o neve le unità non si vedono. Allora **nessuna unità ha la precedenza**. Ognuna naviga a una velocità di sicurezza adatta alla visibilità, tiene il motore pronto per una manovra rapida ed emette i segnali da nebbia (signali za maglu).",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Senti un segnale a proravia del traverso (ispred poprečnice): riduci alla velocità minima con cui governi ancora e, se serve, fermati.",
					"Un'unità rilevata solo dal radar, a proravia del traverso: non accostare a sinistra (tranne se la stai sorpassando).",
					"Un'unità al traverso o a poppavia del traverso: non accostare verso di essa.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "sound-signal-player",
				caption: "Riconosci chi si fa sentire nella nebbia.",
				props: { set: "fog", mode: "quiz" },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Se entri in una nebbia fitta con una barca piccola (brodica), rallenta, accendi le luci, fatti sentire con i segnali sonori e stai lontano dalle rotte delle navi grandi.",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-037",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-036",
			},
		],
		cheatSheet: [
			"Con la nebbia nessuna unità ha la precedenza: tutte evitano.",
			"Segnale a proravia del traverso: rallenta o fermati.",
			"Contatto radar a prua: non accostare a sinistra.",
		],
		source: "original",
	},
];

export default lessons;
