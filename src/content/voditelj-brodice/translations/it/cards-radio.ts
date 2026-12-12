import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: the radio communication list. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "Come usi l'apparato VHF?",
		reworded: true,
		answer:
			"Accendi l'apparato con il tasto Volume, dopo l'accensione è sul canale 16. Gira lo squelch (silenziatore) solo quanto basta perché il fruscio sparisca, mai fino in fondo, perché perdi le chiamate deboli e lontane.\nMentre parli tieni premuto il tasto PTT sul microfono, quando lo rilasci ascolti. Prima di chiamare ascolta se il canale è libero, parla piano, in modo chiaro e breve.\nPer conversazioni vicine usa 1 W, per soccorso, urgenza e sicurezza la piena potenza (25 W). In navigazione tieni il VHF acceso e ascolta il canale 16 (156,8 MHz). In porto puoi usare il VHF solo per le operazioni portuali, le manovre e per soccorso, urgenza e sicurezza.",
		ref: "Radio 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "Come invii un messaggio MAYDAY?",
		reworded: true,
		answer:
			"MAYDAY lo invii solo quando persone o unità sono in pericolo di vita immediato, per esempio quando una persona cade in mare e non riesci a recuperarla subito. Canale 16, potenza 25 W, la decisione spetta a chi comanda (voditelj).\nIn ordine: 1. MAYDAY tre volte. 2. THIS IS e tre volte il nome della barca, poi l'indicativo di chiamata. 3. MAYDAY e una volta nome e indicativo. 4. Posizione. 5. Tipo di pericolo. 6. Tipo di aiuto di cui hai bisogno. 7. Numero di persone e altre informazioni importanti. 8. OVER (prijem).\nPuoi segnalarlo anche per telefono: MRCC Rijeka 195 o 112. Se hai il DSC, premi prima il tasto rosso DISTRESS, poi subito MAYDAY a voce sul canale 16.\nMAYDAY RELAY lo invii quando noti il pericolo di altri e l'unità in difficoltà non può segnalarsi da sola. Se senti un MAYDAY che nessuno conferma entro circa 5 minuti, ritrasmettilo con un messaggio MAYDAY RELAY. Finché l'operazione è in corso, la stazione che la dirige chiede silenzio con SEELONCE MAYDAY e lo revoca con SEELONCE FEENEE.",
		correction:
			"Persona in mare (čovjek u moru): se la perdi di vista o non riesci a recuperarla, comunica subito MAYDAY sul canale 16 o chiama il 195 (MRCC Rijeka).",
		ref: "Radio 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "Come invii un messaggio PAN PAN?",
		reworded: true,
		answer:
			"PAN PAN è l'urgenza (žurnost): un problema serio ma senza pericolo di vita immediato, per esempio un guasto al motore, la perdita dell'elica o del timone, un piccolo incendio, una ferita grave o una malattia.\nVa sul canale 16 nello stesso ordine del MAYDAY: PAN PAN tre volte, ALL STATIONS tre volte, THIS IS e tre volte il nome della barca, indicativo di chiamata, posizione, problema e aiuto di cui hai bisogno. Quando qualcuno risponde, si passa a un canale di lavoro.\nSe ti serve un consulto medico, aggiungi MEDICO e descrivi la persona e le sue condizioni.",
		ref: "Radio 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "Come invii un messaggio SECURITE?",
		reworded: true,
		answer:
			"SECURITE è un avviso di pericolo per la navigazione, per esempio un tronco galleggiante o una luce spenta.\nL'annuncio va sul canale 16: SECURITE tre volte, ALL STATIONS tre volte, THIS IS e tre volte il nome della barca, poi dici su quale canale di lavoro dai l'informazione.\nL'informazione la dai su quel canale di lavoro: cosa è stato notato, dove (posizione) e quando, poi OUT (gotovo).",
		ref: "Radio 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "Come chiami un'altra nave nella comunicazione di routine?",
		reworded: true,
		answer:
			"Prima ascolta se il canale è libero. Di' il nome della stazione chiamata fino a tre volte, poi THIS IS e il tuo nome, poi OVER (prijem).\nUna chiamata sul canale 16 può durare al massimo un minuto, la conversazione prosegue sul canale di lavoro concordato. Chiamare più a lungo è un'infrazione marittima: sanzione pecuniaria, e ti può essere ritirato anche il certificato (uvjerenje). Per una marina usa il canale 17.\nOVER passa la parola all'altra parte, OUT (gotovo) chiude la conversazione. Per stazioni vicine usa la potenza bassa (1 W).\nEsempio: Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER. Luna risponde: Galeb, THIS IS Luna. Passa al canale 72. OVER.",
		ref: "Radio 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "Come compiti lettere e numeri (spelovanje)?",
		reworded: true,
		answer:
			"Compitare significa dire lettere e numeri con l'alfabeto fonetico internazionale (međunarodna tablica sricanja), quando il collegamento è scarso o la parola è difficile (nome della barca o di un'isola, indicativo di chiamata).\nLettere: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nCifre: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (le domande scrivono spesso solo la prima parte, per esempio nada, una, biso). Esempio: 9A2817 è Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Radio 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "Cos'è il GMDSS e quali aree marittime (područja) ha?",
		reworded: true,
		answer:
			"Il GMDSS è il sistema marittimo mondiale per soccorso e sicurezza, in piena applicazione dal 01/02/1999. Collega comunicazioni satellitari e terrestri.\nAree: A1 è la portata di una stazione radio costiera VHF con cui è possibile un allarme DSC permanente, A2 la portata di una stazione radio costiera MF, A3 è l'area fuori da A1 e A2 nella portata di un servizio satellitare riconosciuto che la nave ha (Inmarsat, circa da 70° nord a 70° sud), A4 è tutto ciò che sta fuori da A1, A2 e A3 (le aree polari oltre 70° N e S). Una nave con un servizio satellitare riconosciuto che copre l'area polare (per es. Iridium) lì è in A3. Il mare croato è area A1.\nOltre al DSC sul canale 70 ci sono EPIRB e SART.",
		ref: "Radio 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "Cos'è un EPIRB?",
		reworded: true,
		answer:
			"Un EPIRB è una radioboa di emergenza galleggiante che segnala via satellite (406 MHz) il pericolo e la posizione. Fa parte del GMDSS.",
		ref: "Radio 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "Cos'è un SART?",
		reworded: true,
		answer:
			"Un SART è un trasponditore radar. Sul radar di chi soccorre mostra una serie di punti che porta fino a te. Fa parte del GMDSS.",
		ref: "Radio 9",
		source: "qa-doc-question",
	},
];

export default studyCards;
