import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Regolamento sulle imbarcazioni e sugli yacht (Pravilnik o brodicama i jahtama), Allegato 7, area 5";
const ITU =
	"Regolamento delle radiocomunicazioni ITU (procedure di soccorso, urgenza e sicurezza)";

const questions: IQuestion[] = [
	{
		id: "vhf-radio-001",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"Chi rilascia la licenza di esercizio dell'apparato radiotelefonico (dozvola za radijsku postaju na plovilu)?",
		options: [
			{ id: "a", text: "HAKOM", correct: true },
			{
				id: "b",
				text: "Capitaneria di porto (lučka kapetanija)",
				correct: false,
			},
			{ id: "c", text: "Plovput", correct: false },
			{
				id: "d",
				text: "Istituto idrografico croato (Hrvatski hidrografski institut)",
				correct: false,
			},
		],
		explanation:
			"La licenza la rilascia HAKOM (autorità croata di regolamentazione delle industrie di rete). Contiene l'indicativo di chiamata (pozivni znak), i dati dell'unità e del proprietario e i canali consentiti.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-002",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"Che aspetto ha l'indicativo di chiamata (pozivni znak) di una barca (brodica) croata?",
		options: [
			{ id: "a", text: "9A e quattro cifre", correct: true },
			{
				id: "b",
				text: "HR e il nome del porto di iscrizione (luka upisa)",
				correct: false,
			},
			{
				id: "c",
				text: "Nove cifre che iniziano con 238",
				correct: false,
			},
			{
				id: "d",
				text: "Due lettere del porto di iscrizione e il NIB",
				correct: false,
			},
		],
		explanation:
			"L'indicativo di chiamata inizia con 9A, la sigla della Croazia. Le nove cifre con 238 sono l'MMSI, mentre le lettere del porto e il NIB sono il contrassegno dell'imbarcazione (oznaka brodice) sullo scafo.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-003",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "multi",
		prompt:
			"La barca (brodica) ha una stazione VHF. Quali documenti devono essere a bordo durante la navigazione? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Certificato di iscrizione dell'imbarcazione (upisni list brodice)",
				correct: true,
			},
			{
				id: "b",
				text: "Certificato di competenza per skipper (uvjerenje o osposobljenosti za voditelja brodice)",
				correct: true,
			},
			{
				id: "c",
				text: "Licenza di esercizio dell'apparato radiotelefonico (dozvola za radijsku postaju na plovilu)",
				correct: true,
			},
			{
				id: "d",
				text: "Ricevuta d'acquisto dell'apparato VHF",
				correct: false,
			},
		],
		explanation:
			"In navigazione ti servono il certificato di iscrizione (upisni list), il tuo certificato di competenza (uvjerenje) e, se hai un VHF, la licenza dell'apparato radiotelefonico (dozvola za radijsku postaju). La ricevuta non è un documento per la navigazione.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-004",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "true-false",
		prompt:
			"Un'annotazione sbagliata nel registro di stazione (radio dnevnik) va barrata con una riga, in modo che resti leggibile.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Il registro di stazione è una prova davanti alla capitaneria di porto (lučka kapetanija) e al tribunale. Non si cancella e non si strappa nulla: l'errore si barra con una riga e resta visibile.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-005",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Come si regola correttamente lo squelch (silenziatore)?",
		options: [
			{
				id: "a",
				text: "Al massimo, così non c'è alcun fruscio",
				correct: false,
			},
			{
				id: "b",
				text: "Solo quanto basta perché il fruscio sparisca",
				correct: true,
			},
			{ id: "c", text: "Sempre a zero", correct: false },
			{
				id: "d",
				text: "Lo squelch serve per il volume, quindi come preferisci",
				correct: false,
			},
		],
		explanation:
			"Con lo squelch al massimo si tagliano anche i segnali deboli e lontani, e potrebbero essere chiamate di soccorso. Regolalo solo quanto basta perché il fruscio non dia più fastidio.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-006",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "A cosa serve il tasto Dual watch (doppio ascolto)?",
		options: [
			{
				id: "a",
				text: "Ascolti nello stesso tempo il canale 16 e un altro canale",
				correct: true,
			},
			{
				id: "b",
				text: "Aumenta la potenza di trasmissione a 50 W",
				correct: false,
			},
			{
				id: "c",
				text: "Registra le conversazioni per il registro di stazione",
				correct: false,
			},
			{ id: "d", text: "Attiva due microfoni", correct: false },
		],
		explanation:
			"Il dual watch controlla a turno il canale 16 e un secondo canale scelto, per esempio quello della capitaneria di porto (lučka kapetanija). Così non perdi nessuna chiamata di soccorso.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-007",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt:
			"Qual è la potenza massima consentita per una stazione VHF di bordo?",
		options: [
			{ id: "a", text: "1 W", correct: false },
			{ id: "b", text: "5 W", correct: false },
			{ id: "c", text: "25 W", correct: true },
			{ id: "d", text: "100 W", correct: false },
		],
		explanation:
			"Una stazione di bordo può avere al massimo 25 W e deve poter passare a 1 W. Gli apparati portatili di solito hanno da 1 a 5 W.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-008",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "true-false",
		prompt:
			"Il controllo di funzionamento della stazione VHF puoi farlo sul canale 16.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Il canale 16 è riservato a soccorso, sicurezza e chiamata. Le chiamate di prova su di esso sono vietate.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-009",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Dove conviene montare l'antenna VHF?",
		options: [
			{
				id: "a",
				text: "Il più in alto possibile sulla barca (brodica)",
				correct: true,
			},
			{
				id: "b",
				text: "In cabina, per proteggerla dal sale",
				correct: false,
			},
			{
				id: "c",
				text: "Vicino al motore, accanto alla batteria",
				correct: false,
			},
			{
				id: "d",
				text: "A prua, il più in basso possibile vicino all'acqua",
				correct: false,
			},
		],
		explanation:
			"Le onde VHF viaggiano quasi in linea retta, quindi la portata dipende dall'altezza dell'antenna. Più l'antenna è alta, maggiore è la portata.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-010",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "A cosa serve il canale VHF 16?",
		options: [
			{
				id: "a",
				text: "Per soccorso, sicurezza e chiamata",
				correct: true,
			},
			{ id: "b", text: "Per parlare con la marina", correct: false },
			{
				id: "c",
				text: "Per la chiamata digitale (DSC)",
				correct: false,
			},
			{ id: "d", text: "Per le previsioni del tempo", correct: false },
		],
		explanation:
			"Il canale 16 (156,8 MHz) è il canale internazionale per soccorso, sicurezza e chiamata. Le marine sono sul 17, il DSC sul 70.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-011",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Su quale canale ascoltano le capitanerie di porto (lučke kapetanije)?",
		options: [
			{ id: "a", text: "10", correct: true },
			{ id: "b", text: "17", correct: false },
			{ id: "c", text: "70", correct: false },
			{ id: "d", text: "12", correct: false },
		],
		explanation:
			"Le capitanerie di porto (lučke kapetanije) ascoltano il canale 10 senza interruzione, le sedi distaccate (ispostave) in orario di lavoro. Il canale 17 è per le marine, il 12 per i piloti e il 70 per il DSC.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-012",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Quanto può durare al massimo una chiamata sul canale 16?",
		options: [
			{ id: "a", text: "Un minuto", correct: true },
			{ id: "b", text: "Cinque minuti", correct: false },
			{
				id: "c",
				text: "Finché l'altra parte non risponde",
				correct: false,
			},
			{ id: "d", text: "Non ci sono limiti", correct: false },
		],
		explanation:
			"Una chiamata sul 16 può durare al massimo un minuto, poi la conversazione prosegue su un canale di lavoro. La violazione è un illecito marittimo (pomorski prekršaj).",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-013",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Qual è l'ordine di priorità corretto dei messaggi?",
		options: [
			{ id: "a", text: "MAYDAY, PAN PAN, SECURITE", correct: true },
			{ id: "b", text: "PAN PAN, MAYDAY, SECURITE", correct: false },
			{ id: "c", text: "SECURITE, PAN PAN, MAYDAY", correct: false },
			{ id: "d", text: "MAYDAY, SECURITE, PAN PAN", correct: false },
		],
		explanation:
			"Il soccorso (MAYDAY) ha la priorità più alta, poi l'urgenza (PAN PAN) e poi la sicurezza (SECURITE). Le conversazioni di routine vengono per ultime.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-014",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Stai entrando in una marina. Su quale canale è la marina e quale potenza usi?",
		options: [
			{
				id: "a",
				text: "Canale 17, potenza bassa (1 W)",
				correct: true,
			},
			{
				id: "b",
				text: "Canale 16, piena potenza (25 W)",
				correct: false,
			},
			{ id: "c", text: "Canale 70, piena potenza", correct: false },
			{ id: "d", text: "Canale 10, potenza bassa", correct: false },
		],
		explanation:
			"Marine e porticcioli ascoltano sul canale 17. La distanza è piccola, quindi usi 1 W e non disturbi le altre stazioni.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-015",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Come si compita il nome dell'isola HVAR?",
		options: [
			{ id: "a", text: "Hotel, Victor, Alfa, Romeo", correct: true },
			{ id: "b", text: "Hotel, Whiskey, Alfa, Romeo", correct: false },
			{ id: "c", text: "Hotel, Victor, Alfa, Radio", correct: false },
			{
				id: "d",
				text: "Havana, Victor, America, Roma",
				correct: false,
			},
		],
		explanation:
			"H è Hotel, V è Victor, A è Alfa, R è Romeo. Whiskey è la lettera W, mentre Radio e i nomi di città non sono nella tabella.",
		ruleRef:
			"Regolamento delle radiocomunicazioni ITU, Appendice 14 (alfabeto fonetico internazionale)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-016",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Quale parola della tabella di compitazione indica la lettera J?",
		options: [
			{
				id: "a",
				text: "Juliett (pronuncia GIU-LI-ET)",
				correct: true,
			},
			{
				id: "b",
				text: "Yankee (pronuncia IAN-KI)",
				correct: false,
			},
			{
				id: "c",
				text: "Uniform (pronuncia IU-NI-FORM)",
				correct: false,
			},
			{ id: "d", text: "Jadran", correct: false },
		],
		explanation:
			"J è Juliett (pronuncia GIU-LI-ET). Yankee è la Y e Uniform è la U, anche se entrambe iniziano con un suono simile a «i».",
		ruleRef:
			"Regolamento delle radiocomunicazioni ITU, Appendice 14 (alfabeto fonetico internazionale)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-017",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt:
			"L'indicativo di chiamata (pozivni znak) è 9A5306. Quale compitazione è corretta?",
		options: [
			{ id: "a", text: "Nove, Alfa, Panta, Tera, Nada, Soksi", correct: true },
			{ id: "b", text: "Nove, Alfa, Panta, Tera, Okto, Soksi", correct: false },
			{ id: "c", text: "Nove, Alfa, Sete, Tera, Nada, Soksi", correct: false },
			{ id: "d", text: "Nove, Alfa, Panta, Biso, Nada, Sete", correct: false },
		],
		explanation:
			"9 è nove, A è Alfa, 5 è panta, 3 è tera, 0 è nada, 6 è soksi. Okto è 8, sete è 7 e biso è 2.",
		ruleRef:
			"Regolamento delle radiocomunicazioni ITU, Appendice 14 (alfabeto fonetico internazionale)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-018",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "multi",
		prompt: "Quando serve compitare? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Quando la ricezione è scarsa", correct: true },
			{
				id: "b",
				text: "Quando pronunci un nome difficile, una sigla o un indicativo di chiamata",
				correct: true,
			},
			{
				id: "c",
				text: "Solo in una chiamata MAYDAY, mai altrimenti",
				correct: false,
			},
			{
				id: "d",
				text: "Mai, perché tutti capiscono numeri e lettere",
				correct: false,
			},
		],
		explanation:
			"Compiti quando c'è il rischio di essere capiti male: collegamento disturbato, nomi sconosciuti, sigle, numeri e indicativi di chiamata.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-019",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "In quale situazione trasmetti MAYDAY?",
		options: [
			{
				id: "a",
				text: "Un incendio si estende e ti prepari ad abbandonare la barca (brodica)",
				correct: true,
			},
			{
				id: "b",
				text: "Il motore si è guastato, ma la barca è ancorata in sicurezza",
				correct: false,
			},
			{
				id: "c",
				text: "Vedi un tronco che galleggia nel canale",
				correct: false,
			},
			{
				id: "d",
				text: "Ti serve un ormeggio in marina",
				correct: false,
			},
		],
		explanation:
			"MAYDAY è solo per il pericolo immediato di vita per le persone o per l'unità. Un guasto al motore in sicurezza è PAN PAN, un tronco è SECURITE e un ormeggio è una chiamata di routine.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-020",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Con quale ordine inizia una chiamata MAYDAY?",
		options: [
			{
				id: "a",
				text: "Tre volte MAYDAY, THIS IS (ovdje), tre volte il nome della barca (brodica)",
				correct: true,
			},
			{
				id: "b",
				text: "Il nome della barca, la posizione, una volta MAYDAY",
				correct: false,
			},
			{
				id: "c",
				text: "Una volta MAYDAY, poi subito la posizione",
				correct: false,
			},
			{
				id: "d",
				text: "A tutte le stazioni, poi tre volte PAN PAN",
				correct: false,
			},
		],
		explanation:
			"La chiamata inizia con tre volte MAYDAY, le parole THIS IS (ovdje) e tre volte il nome (con l'indicativo di chiamata). Solo dopo viene il messaggio con la posizione, il pericolo e l'aiuto richiesto.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-021",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "multi",
		prompt:
			"Cosa deve contenere un messaggio di soccorso? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Il nome o l'indicativo di chiamata dell'unità",
				correct: true,
			},
			{ id: "b", text: "La posizione", correct: true },
			{
				id: "c",
				text: "Il tipo di pericolo e l'aiuto di cui hai bisogno",
				correct: true,
			},
			{
				id: "d",
				text: "Il numero del certificato di competenza per skipper (uvjerenje o osposobljenosti za voditelja brodice)",
				correct: false,
			},
		],
		explanation:
			"I soccorritori hanno bisogno di sapere chi sei, dove sei, cosa succede e quale aiuto serve. Anche il numero di persone a bordo è utile, il numero del certificato no.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-022",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Vedi un razzo a paracadute rosso (crvena raketa s padobranom) e nessuno si fa sentire alla radio. Cosa trasmetti sul canale 16?",
		options: [
			{
				id: "a",
				text: "MAYDAY RELAY con la posizione approssimativa",
				correct: true,
			},
			{ id: "b", text: "SECURITE", correct: false },
			{
				id: "c",
				text: "Niente, è compito della stazione costiera (obalna radijska postaja)",
				correct: false,
			},
			{ id: "d", text: "SEELONCE FEENEE", correct: false },
		],
		explanation:
			"Un razzo rosso è un segnale di soccorso. Se l'unità non si fa sentire da sola, trasmetti tu MAYDAY RELAY a suo nome e indichi la posizione approssimativa e l'ora.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-023",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Cosa significa SEELONCE MAYDAY?",
		options: [
			{
				id: "a",
				text: "Sul canale 16 c'è silenzio radio, è consentito solo il traffico legato al soccorso",
				correct: true,
			},
			{ id: "b", text: "Il soccorso è terminato", correct: false },
			{
				id: "c",
				text: "L'unità in pericolo ha smesso di rispondere",
				correct: false,
			},
			{
				id: "d",
				text: "Tutti devono passare al canale 70",
				correct: false,
			},
		],
		explanation:
			"La stazione che dirige l'operazione chiede così agli altri di non disturbare il canale 16. La fine del silenzio si annuncia con SEELONCE FEENEE.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-024",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Da un'unità vicina a te è arrivato un MAYDAY. Qual è il tuo obbligo?",
		options: [
			{
				id: "a",
				text: "Confermare la ricezione, partire in aiuto, comunicare l'ora di arrivo e avvisare la capitaneria di porto (lučka kapetanija)",
				correct: true,
			},
			{
				id: "b",
				text: "Annotare la chiamata solo nel registro di stazione (radio dnevnik)",
				correct: false,
			},
			{
				id: "c",
				text: "Spegnere la radio per non disturbare",
				correct: false,
			},
			{
				id: "d",
				text: "Aiutare solo se l'unità ti chiama per nome",
				correct: false,
			},
		],
		explanation:
			"Chi riceve un MAYDAY deve aiutare, se così non mette in pericolo la propria unità e le persone a bordo. Comunichi che stai arrivando e tra quanto tempo, e avvisi la capitaneria di porto (lučka kapetanija) direttamente o tramite la stazione costiera (obalna radijska postaja).",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-025",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"La barca (brodica) è rimasta senza timone (kormilo), ma è stabile e nessuno è ferito. Quale segnale usi?",
		options: [
			{ id: "a", text: "MAYDAY", correct: false },
			{ id: "b", text: "PAN PAN", correct: true },
			{ id: "c", text: "SECURITE", correct: false },
			{
				id: "d",
				text: "Nessuno, chiami la marina sul 17",
				correct: false,
			},
		],
		explanation:
			"La perdita del timone è un problema serio per cui ti serve aiuto, ma le persone non sono in pericolo immediato di vita. È urgenza, quindi PAN PAN.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-026",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt: "Come chiedi un consulto medico via radio?",
		options: [
			{
				id: "a",
				text: "PAN PAN, poi MEDICO e la descrizione della persona e delle sue condizioni",
				correct: true,
			},
			{ id: "b", text: "SECURITE MEDICO", correct: false },
			{ id: "c", text: "MAYDAY RELAY", correct: false },
			{
				id: "d",
				text: "Una chiamata di routine sul canale 17",
				correct: false,
			},
		],
		explanation:
			"Il consulto medico rientra nell'urgenza. Dopo PAN PAN aggiungi MEDICO e descrivi in breve la persona (sesso, età) e i sintomi.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-027",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Vedi una boa staccata che galleggia nel canale navigabile (plovni put). Quale segnale usi?",
		options: [
			{ id: "a", text: "SECURITE", correct: true },
			{ id: "b", text: "PAN PAN", correct: false },
			{ id: "c", text: "MAYDAY", correct: false },
		],
		explanation:
			"Un oggetto galleggiante è un pericolo per gli altri, ma nessuno è in difficoltà. È un avviso per la sicurezza della navigazione, quindi SECURITE.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-028",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "true-false",
		prompt:
			"SECURITE si annuncia sul canale 16, mentre l'informazione vera e propria si dà su un canale di lavoro.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Sul canale 16 annunci solo l'avviso e dici il canale di lavoro, perché il 16 resti libero. I dettagli con posizione e ora li dai sul canale di lavoro.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-029",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: "Cosa significa la parola «OVER» (prijem) alla fine di una frase?",
		options: [
			{
				id: "a",
				text: "Ho finito, ora parli tu",
				correct: true,
			},
			{
				id: "b",
				text: "La conversazione è finita, spengo la radio",
				correct: false,
			},
			{ id: "c", text: "Ho ricevuto un MAYDAY", correct: false },
			{ id: "d", text: "Passa a un altro canale", correct: false },
		],
		explanation:
			"Su un canale simplex parla una sola parte. OVER (prijem) passa la parola all'altra parte, mentre OUT (gotovo) chiude la conversazione.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-030",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt:
			"Chiami un'altra barca (brodica) sul canale 16 e risponde. Cosa segue?",
		options: [
			{
				id: "a",
				text: "Concordate un canale di lavoro e proseguite la conversazione lì",
				correct: true,
			},
			{
				id: "b",
				text: "Parlate sul canale 16 quanto serve",
				correct: false,
			},
			{ id: "c", text: "Passate al canale 70", correct: false },
			{
				id: "d",
				text: "Interrompete il collegamento e mandate un SMS",
				correct: false,
			},
		],
		explanation:
			"Il canale 16 serve solo a stabilire il contatto. La conversazione si sposta subito su un canale di lavoro (per esempio il canale nave-nave 72), mentre il 70 è per il DSC, non per la voce.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-031",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Su quale canale funziona il DSC (chiamata selettiva digitale, digitalno selektivno pozivanje)?",
		options: [
			{ id: "a", text: "70", correct: true },
			{ id: "b", text: "16", correct: false },
			{ id: "c", text: "10", correct: false },
			{ id: "d", text: "17", correct: false },
		],
		explanation:
			"Il DSC invia chiamate digitali sul canale 70, che per questo non è per la voce. La voce dopo una chiamata DSC va sul canale 16 o su un canale di lavoro.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-032",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "In quale area GMDSS (područje) si trova il mare croato?",
		options: [
			{
				id: "a",
				text: "A1, portata delle stazioni costiere VHF",
				correct: true,
			},
			{ id: "b", text: "A2, portata delle stazioni MF", correct: false },
			{ id: "c", text: "A3, area satellitare", correct: false },
			{ id: "d", text: "A4, aree polari", correct: false },
		],
		explanation:
			"Le stazioni costiere croate coprono il mare croato con VHF e DSC, quindi è l'area A1 (područje A1).",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-033",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"La barca (brodica) sta affondando e premi il tasto DSC DISTRESS. Cosa fai subito dopo?",
		options: [
			{
				id: "a",
				text: "Pronunci la chiamata MAYDAY sul canale 16",
				correct: true,
			},
			{
				id: "b",
				text: "Spegni la radio per risparmiare la batteria",
				correct: false,
			},
			{
				id: "c",
				text: "Passi al canale 70 e aspetti",
				correct: false,
			},
			{ id: "d", text: "Invii SECURITE", correct: false },
		],
		explanation:
			"La chiamata DSC allerta soltanto le stazioni e invia il tuo MMSI e la posizione. I dettagli li dai a voce: MAYDAY sul canale 16.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-034",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Quante cifre ha un MMSI (numero di identificazione del servizio mobile marittimo) e a cosa serve?",
		options: [
			{
				id: "a",
				text: "Nove cifre, identifica una stazione DSC; le prime tre indicano lo Stato",
				correct: true,
			},
			{
				id: "b",
				text: "Sei cifre, è il numero di iscrizione della barca (brodica)",
				correct: false,
			},
			{
				id: "c",
				text: "Quattro cifre dopo 9A, è l'indicativo di chiamata",
				correct: false,
			},
			{
				id: "d",
				text: "Dodici cifre, è il numero di serie dell'apparato",
				correct: false,
			},
		],
		explanation:
			"L'MMSI ha nove cifre e identifica in modo univoco una stazione radio nel sistema DSC. I numeri croati iniziano con 238.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
];

export default questions;
