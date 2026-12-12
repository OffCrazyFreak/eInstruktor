import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "radiotelefonia",
		aka: ["comunicazioni radio"],
		definition:
			"Comunicazione parlata via radio. Nell'esame croato di categoria B è una materia a parte, perché con le categorie B e C puoi usare una stazione VHF e con la A no.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "apparato VHF",
		aka: ["ricetrasmittente VHF", "stazione di nave", "VHF"],
		definition:
			"La radio di bordo per le comunicazioni vocali. Ha quattro parti: ricetrasmettitore, microtelefono, antenna e alimentazione, di solito una batteria da 12 V.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "stazione radio costiera",
		aka: ["ORP", "Split radio", "Rijeka radio", "Dubrovnik radio"],
		definition:
			"Stazione radio a terra che ascolta di continuo il canale 16. La Croazia ne ha tre, gestite da Plovput: Split radio, Rijeka radio e Dubrovnik radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "antenna VHF",
		aka: ["antenna"],
		definition:
			"Un'antenna a stilo trasmette e riceve in tutte le direzioni. Montala il più in alto possibile e metti a terra la stazione, soprattutto su una barca di plastica.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "portata VHF",
		aka: ["portata radio"],
		definition:
			"La distanza fino a cui arriva una stazione VHF. Dipende soprattutto dall'altezza dell'antenna; per una barca di solito si indicano da 20 a 30 NM.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "pulsante di trasmissione",
		aka: ["PTT", "pulsante del microfono"],
		definition:
			"Il pulsante sul microfono. Finché lo tieni premuto parli e si accende Tx; quando lo rilasci, ascolti.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "squelch",
		aka: ["silenziatore"],
		definition:
			"Il comando che elimina il fruscio. Giralo solo finché il fruscio sparisce; al massimo blocca le chiamate deboli e lontane, magari proprio quelle di soccorso.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "doppio ascolto",
		definition:
			"Funzione che ti fa ascoltare il canale 16 e un altro canale nello stesso momento. In navigazione segui un canale di lavoro senza perdere le chiamate sul 16.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "potenza di trasmissione",
		aka: ["1/25 W", "potenza", "L/H"],
		definition:
			"La potenza massima di una stazione VHF di bordo è 25 W e deve poter scendere a 1 W. La bassa per parlare da vicino, l'alta per le distanze e per soccorso, urgenza e sicurezza.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "simplex",
		aka: ["singola frequenza"],
		definition:
			"Trasmissione e ricezione sulla stessa frequenza: parla prima uno, poi l'altro. Il collegamento tra barche è sempre simplex.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "duplex",
		aka: ["due frequenze"],
		definition:
			"Trasmissione e ricezione su due frequenze, quindi parli come al telefono. Serve per collegarsi con una stazione costiera, per esempio il canale 23 per Split radio.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "canale 16",
		aka: ["156,8 MHz", "canale di soccorso"],
		definition:
			"Il canale internazionale (156,8 MHz) per soccorso, sicurezza e chiamata. Le stazioni costiere lo ascoltano di continuo e una chiamata su di esso dura al massimo un minuto.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "canale 70",
		aka: ["canale DSC"],
		definition:
			"Canale riservato alla chiamata selettiva digitale (DSC), non alla voce. La chiamata di soccorso passa da qui, poi dici MAYDAY a voce sul canale 16.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "canale di lavoro",
		aka: ["canale di conversazione"],
		definition:
			"Il canale su cui fai una normale conversazione dopo la chiamata sul canale 16. Il traffico di soccorso resta sul 16, a meno che la stazione che lo dirige non disponga altrimenti.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "regola del minuto",
		aka: ["un minuto sul canale 16"],
		definition:
			"Una normale chiamata sul canale 16 può durare al massimo un minuto, e appena il contatto è stabilito si passa a un canale di lavoro. Per il soccorso non vale.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "canale 09",
		aka: ["canale 9"],
		definition:
			"Il canale VHF su cui le autorità portuali, cioè il centro operativo del porto, ascoltano di continuo.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "canale 10",
		aka: ["canale della capitaneria"],
		definition:
			"Il canale VHF della capitaneria di porto, che lo ascolta di continuo (24 h). Un ufficio distaccato lo ascolta in orario di lavoro.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "canale 12",
		aka: ["canale del pilotaggio"],
		definition:
			"Il canale VHF del servizio di pilotaggio, che lo ascolta durante il servizio di guardia. La capitaneria usa il canale 10, le marine il canale 17.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "canale 17",
		aka: ["canale delle marine"],
		definition:
			"Il canale VHF di marine e porticcioli, che lo ascoltano di continuo. Per chiamare una marina usa bassa potenza, fino a 1 W.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "priorità dei messaggi",
		aka: ["ordine di priorità"],
		definition:
			"L'ordine di importanza alla radio: MAYDAY (soccorso), PAN PAN (urgenza), SECURITE (sicurezza) e solo dopo tutto il resto, le conversazioni di routine.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "indicativo di chiamata",
		aka: ["nominativo"],
		definition:
			"La sigla con cui una stazione si presenta. Una barca croata ha 9A e quattro cifre, per esempio 9A2817 (9A vuol dire Croazia); le stazioni costiere hanno 9A e l'iniziale della città.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["numero di identificazione del servizio mobile marittimo"],
		definition:
			"Il numero di nove cifre di una stazione, necessario per il DSC. Per una stazione di bordo le prime tre cifre indicano lo Stato; per la Croazia sono 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["chiamata selettiva digitale"],
		definition:
			"Chiamata selettiva digitale: un breve messaggio digitale sul canale 70. L'apparato invia il tuo MMSI e, se è collegato un GPS, la posizione.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "tasto DISTRESS",
		aka: ["tasto rosso"],
		definition:
			"Il tasto rosso sotto un coperchio su una stazione DSC. Tienilo premuto qualche secondo e subito dopo dici MAYDAY a voce sul canale 16.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "categorie di chiamata DSC",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"I tipi di chiamata DSC: Distress (soccorso), Urgency (urgenza), Safety (sicurezza), Routine (chiamata ordinaria) e Ship's business (servizio di bordo).",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "falso allarme",
		aka: ["allarme errato", "soccorso inviato per errore"],
		definition:
			"Una chiamata DSC di soccorso inviata per errore. Annulla l'allarme sull'apparato e subito sul canale 16 dì a tutte le stazioni il tuo nome, indicativo e MMSI e che lo annulli.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["sistema mondiale di soccorso e sicurezza in mare"],
		definition:
			"Il sistema mondiale per soccorso e sicurezza in mare, in uso completo dal 01/02/1999. Unisce collegamenti satellitari e terrestri, così una chiamata di soccorso arriva sempre a qualcuno.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "area marittima A1 (GMDSS)",
		aka: ["area A1", "A1"],
		definition:
			"L'area nel raggio di una stazione costiera VHF che ascolta di continuo il DSC (canale 70). Il mare croato è A1, quindi ti basta il VHF.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "aree marittime A2, A3 e A4 (GMDSS)",
		aka: ["A2", "A3", "A4"],
		definition:
			"A2 è il raggio di una stazione costiera MF fuori da A1. A3 è quello del servizio satellitare riconosciuto di bordo, fuori da A1 e A2. A4 è tutto il resto, di solito le zone polari.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["chiamata di soccorso"],
		definition:
			"La chiamata di soccorso. La invii solo se persone o barca sono in pericolo immediato di vita: tre volte MAYDAY sul canale 16, a piena potenza (25 W), a tutte le stazioni.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["rilancio della chiamata di soccorso"],
		definition:
			"La chiamata con cui segnali un soccorso per conto di altri, quando l'unità in difficoltà non può farlo da sola. La invii anche se un MAYDAY resta senza conferma per circa 5 minuti.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["chiamata di urgenza"],
		definition:
			"La chiamata di urgenza: un problema serio ma senza pericolo immediato per la vita, per esempio un guasto al motore o la perdita dell'elica o del timone. Si invia sul canale 16.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["consulto medico via radio"],
		definition:
			"PAN PAN con la parola MEDICO quando ti serve un consulto medico via radio. Nella chiamata descrivi la persona, le sue condizioni e la tua posizione.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["chiamata di sicurezza"],
		definition:
			"La chiamata di sicurezza: un avviso agli altri, per esempio per un tronco galleggiante. La annunci sul canale 16 e dici su quale canale di lavoro dai l'avviso.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["silenzio radio"],
		definition:
			"Le parole con cui la stazione che dirige l'intervento chiede silenzio sul canale 16 finché dura il soccorso. Tutte le altre chiamate sono allora vietate.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["fine del silenzio radio"],
		definition:
			"Le parole che revocano il silenzio sul canale 16 quando l'intervento è finito. Solo allora il canale 16 torna a servire per le chiamate ordinarie.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "OVER",
		aka: ["tocca a te"],
		definition:
			"La parola con cui passi la parola all'altra parte e aspetti la risposta: il tuo turno è finito, parla l'altro. La conversazione non è terminata.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "OUT",
		aka: ["fine della comunicazione"],
		definition:
			"La parola con cui chiudi la conversazione. Finché dura, ogni messaggio finisce con OVER, non con OUT.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "THIS IS",
		aka: ["qui"],
		definition:
			"Le parole della chiamata dopo le quali dici tre volte il nome della barca, poi l'indicativo (e il MMSI, se ce l'hai). Così l'altra parte sa chi chiama.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "conferma di ricezione",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"La risposta con cui confermi la ricezione di una chiamata di soccorso (RECEIVED MAYDAY), aggiungendo che vieni in aiuto e quanto ci metti.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "registro di stazione",
		aka: ["registro radio"],
		definition:
			"Il libro in cui annoti accensione e spegnimento della stazione, prove radio e tutti i segnali di soccorso, urgenza e sicurezza. La capitaneria di porto lo vidima.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "licenza della stazione radio di bordo",
		aka: ["licenza radio"],
		definition:
			"Il documento rilasciato da HAKOM, l'autorità croata per le reti. Riporta nome e contrassegno dell'unità, indicativo, proprietà e canali consentiti. Vale fino alla radiazione; chi la acquista ne chiede una nuova.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["radioboa di emergenza"],
		definition:
			"Una radioboa galleggiante che segnala soccorso e posizione via satellite (406 MHz). È obbligatoria solo nell'area di navigazione I.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["trasponditore radar"],
		definition:
			"Un trasponditore radar: sul radar di chi soccorre mostra una serie di punti che portano a te. Così chi soccorre ti trova più facilmente.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "alfabeto fonetico internazionale",
		aka: ["alfabeto NATO", "tabella ITU"],
		definition:
			"La tabella di parole per lettere e cifre (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...) con cui compitare quando il collegamento è disturbato o la parola è difficile.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "segno diacritico",
		definition:
			"Un segno sopra o attraverso una lettera (Č, Ć, Đ, Š, Ž). La tabella non ha queste lettere: compita la lettera di base e, se serve, dì che ha il segno diacritico.",
		lesson: "sricanje",
	},
];

export default terms;
