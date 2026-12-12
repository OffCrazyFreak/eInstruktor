import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "dozvole-pozivni-znak-dnevnik",
		area: "vhf-radio",
		order: 1,
		title: "Licenze, indicativo di chiamata e registro di stazione",
		summary:
			"Chi può usare una stazione VHF, quali documenti ti servono e come una barca si presenta via radio.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Chi deve avere il VHF:** le barche (brodice) per uso commerciale e pubblico devono avere una stazione VHF di tipo approvato e una batteria di riserva per essa. Una barca per uso personale non ne ha l'obbligo, ma se ne installi una, deve essere di tipo approvato.\n\n**Chi può usarla:** almeno chi ha il certificato di skipper (voditelj brodice) di categoria **B** (o C). Per questo la radiotelefonia (radiotelefonija) è una materia a parte nel tuo esame.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La **licenza di esercizio dell'apparato radiotelefonico (dozvola za radijsku postaju na plovilu)** è rilasciata da **HAKOM** (autorità croata di regolamentazione delle industrie di rete). Contiene il nome e la sigla dell'unità, l'indicativo di chiamata (pozivni znak), il proprietario e i canali consentiti. Vale senza scadenza, fino alla cancellazione dell'unità o della stazione. Il nuovo proprietario deve ottenere una nuova licenza.",
			},
			{
				type: "remember",
				level: "B",
				title: "Documenti a bordo durante la navigazione",
				items: [
					"Il certificato di iscrizione dell'imbarcazione (upisni list brodice).",
					"Il certificato di competenza per skipper (uvjerenje o osposobljenosti za voditelja brodice).",
					"La licenza di esercizio dell'apparato radiotelefonico, se hai un VHF.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Come si presentano le stazioni",
				columns: ["Identificativo", "Aspetto", "Esempio"],
				rows: [
					[
						"Indicativo di chiamata della barca",
						"9A e quattro cifre (9A indica la Croazia)",
						"9A2817",
					],
					[
						"Indicativo di chiamata della stazione costiera",
						"9A e l'iniziale della città",
						"9AS Split radio, 9AR Rijeka radio, 9AD Dubrovnik radio",
					],
					[
						"MMSI (per il DSC)",
						"Nove cifre, le prime tre indicano lo Stato (238 per la Croazia)",
						"238xxxxxx",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La Croazia ha tre stazioni radio costiere (obalna radijska postaja, abbreviazione **ORP**) gestite da **Plovput** (il servizio croato per i segnalamenti marittimi): Split radio, Rijeka radio e Dubrovnik radio. Una stazione costiera si presenta con il nome della città e la parola «radio».",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **registro di stazione (radio dnevnik)** è il libro in cui annoti l'accensione e lo spegnimento della stazione, i controlli di funzionamento e tutti i segnali di soccorso, urgenza e sicurezza che senti o trasmetti. Prima del primo utilizzo deve vidimarlo la capitaneria di porto (lučka kapetanija). Un'annotazione sbagliata si barra con una riga, in modo che resti leggibile, perché il registro vale come prova.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-001" },
			{ type: "check", level: "B", questionId: "vhf-radio-003" },
		],
		cheatSheet: [
			"La licenza dell'apparato radiotelefonico la rilascia HAKOM, vale fino alla cancellazione.",
			"Può usarla almeno chi ha il certificato di skipper B.",
			"Indicativo di chiamata della barca: 9A e quattro cifre.",
			"L'MMSI ha nove cifre, la Croazia inizia con 238.",
			"Il registro di stazione lo vidima la capitaneria; gli errori si barrano in modo leggibile.",
		],
		source: "original",
	},
	{
		slug: "vhf-uredaj",
		area: "vhf-radio",
		order: 2,
		title: "L'apparato VHF e i suoi tasti",
		summary:
			"Le parti della stazione, a cosa servono volume, squelch, dual watch e 1/25 W, e dove montare l'antenna.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Una stazione VHF di bordo ha quattro parti:\n\n- il **ricetrasmettitore** (riceve e trasmette)\n- il **microtelefono** (cornetta, microfono e tasto di trasmissione)\n- l'**antenna**\n- l'**alimentazione** (corrente continua, di solito una batteria da 12 V)\n\nSe la alimenti dalla rete elettrica, la corrente passa per un raddrizzatore che trasforma la corrente alternata in continua.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Prova i tasti sul pannello dell'apparato.",
				props: { mode: "controls" },
			},
			{
				type: "table",
				level: "B",
				caption: "I comandi principali",
				columns: ["Comando", "A cosa serve"],
				rows: [
					[
						"Volume",
						"Accende e spegne l'apparato e regola il volume. Dopo l'accensione l'apparato è sul canale 16.",
					],
					[
						"Squelch (silenziatore)",
						"Elimina il fruscio. Giralo solo quanto basta perché il fruscio sparisca.",
					],
					[
						"Dual watch (doppio ascolto)",
						"Ascolti il canale 16 e un altro canale nello stesso tempo.",
					],
					["16 (tasto rosso)", "Passaggio rapido al canale 16."],
					["1/25 W (L/H)", "Potenza di trasmissione bassa o alta."],
					["Dimmer", "Intensità della luce del display."],
					[
						"Tasto sul microfono (PTT)",
						"Premuto: parli e si accende Tx. Rilasciato: ascolti.",
					],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Lo squelch al massimo non lascia passare i segnali deboli e lontani, e potrebbero essere proprio chiamate di soccorso. Quando la ricezione è debole, abbassa lo squelch.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Potenza:** la potenza massima consentita per una stazione VHF di bordo è di **25 W**, e l'apparato deve poter passare a **1 W**. Gli apparati portatili di solito hanno da 1 a 5 W. Usa la potenza bassa per le conversazioni a breve distanza (marina, unità vicina), quella alta per le distanze maggiori e per soccorso, urgenza e sicurezza.\n\n**La portata** dipende soprattutto dall'altezza dell'antenna. Per una barca (brodica) di solito si indicano da 20 a 30 NM.",
			},
			{
				type: "remember",
				level: "B",
				title: "Dove montare la stazione e l'antenna",
				items: [
					"La stazione a portata di mano dalla postazione di comando.",
					"L'antenna (a stilo, trasmette e riceve in tutte le direzioni) il più in alto possibile.",
					"La stazione è collegata a massa, soprattutto su una barca di plastica.",
					"Lontano dagli apparecchi che producono disturbi.",
					"Il controllo di funzionamento non si fa mai sul canale 16.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-005" },
			{ type: "check", level: "B", questionId: "vhf-radio-007" },
		],
		cheatSheet: [
			"Parti: ricetrasmettitore, microtelefono, antenna, alimentazione (corrente continua).",
			"Squelch solo finché il fruscio sparisce, mai al massimo.",
			"Dual watch: canale 16 e canale di lavoro insieme.",
			"Potenza 25 W o 1 W; portatile da 1 a 5 W.",
			"Antenna il più in alto possibile; controllo di funzionamento mai sul canale 16.",
		],
		source: "original",
	},
	{
		slug: "kanali-i-bdijenje",
		area: "vhf-radio",
		order: 3,
		title: "Canali e servizio di ascolto",
		summary:
			"Perché il canale 16 è speciale, chi ascolta quale canale e in che ordine hanno la priorità i messaggi.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il VHF marittimo funziona nella banda **da 156 a 174 MHz**. I canali sono numerati **da 1 a 28** e **da 60 a 88**. Il canale **70** non è per la voce, serve per la chiamata digitale (DSC).\n\n**Il canale 16 (156,8 MHz)** è il canale internazionale per **soccorso, sicurezza e chiamata**. Le stazioni costiere (obalne postaje) lo ascoltano senza interruzione.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Simplex e duplex:**\n\n- **Simplex**: trasmissione e ricezione sulla stessa frequenza. Parla una parte, poi l'altra. Il collegamento nave-nave è sempre simplex.\n- **Duplex**: due frequenze, quindi parli come al telefono. Serve per il collegamento con una stazione costiera, per esempio il canale 23 Split radio (157,150 / 161,750 MHz).\n\nSecondo l'Appendice 18 ITU i canali duplex sono da 1 a 5, 7, da 18 a 28 (i canali 27 e 28 hanno dal 2019 anche le versioni simplex 1027 e 1028 per la voce), da 60 a 66 e da 78 a 86; i canali 6, da 8 a 17, da 67 a 77, 87 e 88 sono simplex.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-channels",
				caption:
					"Barra dei canali: la banda, il vuoto da 29 a 59, i canali 16 e 70, duplex e simplex.",
			},
			{
				type: "table",
				level: "B",
				caption: "Chi ascolta quale canale",
				columns: ["Stazione", "Canale", "Quando"],
				rows: [
					[
						"Stazioni radio costiere (obalne radijske postaje)",
						"16",
						"Senza interruzione",
					],
					[
						"Capitaneria di porto (lučka kapetanija)",
						"10",
						"Senza interruzione (24 h)",
					],
					[
						"Sede distaccata della capitaneria (ispostava)",
						"10",
						"In orario di lavoro",
					],
					[
						"Marine e porticcioli",
						"17",
						"Senza interruzione, potenza fino a 1 W",
					],
					[
						"Autorità portuali (centro operativo del porto)",
						"09",
						"Senza interruzione",
					],
					["Piloti", "12", "Di turno"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Regola del minuto:** la chiamata sul canale 16 può durare al massimo **un minuto**. Appena stabilisci il contatto, si passa a un canale di lavoro. Se conosci il canale di lavoro dell'altra parte, chiamala direttamente lì. La violazione è un illecito marittimo (pomorski prekršaj): segue una multa e può esserti ritirato anche il certificato.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In navigazione tieni il VHF acceso e ascolta il canale 16 (con il dual watch puoi seguire anche un altro canale). In porto puoi usare il VHF solo per le operazioni portuali, per le manovre e per soccorso, urgenza e sicurezza.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ordine di priorità dei messaggi",
				items: [
					"1. MAYDAY: soccorso.",
					"2. PAN PAN: urgenza (e PAN PAN MEDICO, consulto medico).",
					"3. SECURITE: sicurezza della navigazione.",
					"4. Tutto il resto (conversazioni di routine).",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Come nel capitolo Meteorologia, lezione Previsioni del tempo e avvisi: le stazioni radio costiere (Rijeka radio, Split radio, Dubrovnik radio) trasmettono le previsioni sui propri canali, e per l'Adriatico centrale anche sul canale **67**. Canali e orari (in UTC) sono nella tabella di quella lezione.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"L'Appendice 18 ITU ha 57 numeri di canale (da 1 a 28 e da 60 a 88). Senza il canale 70 (solo DSC) i canali per la voce sono 56, e senza i canali di guardia 75 e 76 ne restano 55. Per questo il numero totale dei canali si può contare come 57, 56 o 55. Per l'esame è importante conoscere le fasce da 1 a 28 e da 60 a 88 e sapere che il canale 70 non è per la voce.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-010" },
			{ type: "check", level: "B", questionId: "vhf-radio-012" },
		],
		cheatSheet: [
			"Canale 16 (156,8 MHz): soccorso, sicurezza, chiamata.",
			"Capitaneria 10, marine 17, autorità portuali 09, piloti 12.",
			"Chiamata sul 16 al massimo un minuto, poi un canale di lavoro.",
			"Il canale 70 è DSC, non è per la voce.",
			"Simplex: una frequenza, si parla a turno (nave-nave). Duplex: due, come il telefono (nave-costa).",
			"Priorità: MAYDAY, PAN PAN, SECURITE, tutto il resto.",
		],
		source: "original",
	},
	{
		slug: "sricanje",
		area: "vhf-radio",
		order: 4,
		title: "Compitare lettere e cifre",
		summary:
			"L'alfabeto fonetico internazionale: lettere e cifre come le scrive l'ITU, con la pronuncia delle lettere.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Quando il collegamento è disturbato o la parola è difficile, per esempio il nome di una barca (brodica) o di un'isola, o un indicativo di chiamata, la parola la **compiti**: sostituisci ogni lettera con una parola convenuta. Così nessuno confonde B e P o M e N. Si usa l'**alfabeto internazionale (ITU)**, e all'esame probabilmente compiterai il tuo nome o il nome di un'isola.",
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Tocca una lettera o una cifra e guarda come si pronuncia.",
				props: { mode: "letters" },
			},
			{
				type: "table",
				level: "B",
				caption: "Lettere: grafia ufficiale (ITU) e pronuncia",
				columns: ["Lettera", "Parola ITU", "Pronuncia"],
				rows: [
					["A", "Alfa", "AL-FA"],
					["B", "Bravo", "BRA-VO"],
					["C", "Charlie", "CIAR-LI"],
					["D", "Delta", "DEL-TA"],
					["E", "Echo", "EK-O"],
					["F", "Foxtrot", "FOKS-TROT"],
					["G", "Golf", "GOLF"],
					["H", "Hotel", "HO-TEL"],
					["I", "India", "IN-DI-A"],
					["J", "Juliett", "GIU-LI-ET"],
					["K", "Kilo", "KI-LO"],
					["L", "Lima", "LI-MA"],
					["M", "Mike", "MAIK"],
					["N", "November", "NO-VEM-BER"],
					["O", "Oscar", "OS-KA"],
					["P", "Papa", "PA-PA"],
					["Q", "Quebec", "KE-BEK"],
					["R", "Romeo", "RO-MI-O"],
					["S", "Sierra", "SI-ER-RA"],
					["T", "Tango", "TAN-GO"],
					["U", "Uniform", "IU-NI-FORM"],
					["V", "Victor", "VIK-TOR"],
					["W", "Whiskey", "UIS-KI"],
					["X", "X-ray", "EKS-REI"],
					["Y", "Yankee", "IAN-KI"],
					["Z", "Zulu", "ZU-LU"],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Cifre: grafia ufficiale (ITU)",
				columns: ["Cifra", "Parola ITU"],
				rows: [
					["0", "Nadazero"],
					["1", "Unaone"],
					["2", "Bissotwo"],
					["3", "Terrathree"],
					["4", "Kartefour"],
					["5", "Pantafive"],
					["6", "Soxisix"],
					["7", "Setteseven"],
					["8", "Oktoeight"],
					["9", "Novenine"],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Esempio: la barca Galeb, indicativo di chiamata 9A2817",
				markdown:
					"**Galeb:** Golf, Alfa, Lima, Echo, Bravo.\n\n**9A2817:** Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.\n\nPronuncia ogni cifra con la sua parola in codice, intera, come nella tabella. Le domande dell'esame spesso scrivono solo la prima parte della parola (nada, una, biso, tera, karte, panta, soksi, sete, okto, nove). L'importante è parlare piano e in modo chiaro.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Compita sempre con l'alfabeto internazionale, mai con parole inventate (Havana, Roma).",
					"L'isola di Vis: Victor, India, Sierra.",
					"La tabella non ha le lettere Č, Ć, Đ, Š e Ž: compita la lettera di base (per la Š dici Sierra) e, se serve, di' che ha il segno diacritico.",
					"Pronuncia le cifre con la loro parola in codice, piano e in modo chiaro.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Esercizio: compita i nomi delle isole.",
				props: {
					mode: "drill",
					words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"],
				},
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"In radio le lettere si scrivono e si imparano come nella tabella ufficiale ITU (Charlie, Juliett, Quebec); la terza colonna mostra come pronunciare ogni parola, più o meno (CIAR-LI, GIU-LI-ET, KE-BEK). La parola è la stessa, cambia solo la grafia.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-015" },
			{ type: "check", level: "B", questionId: "vhf-radio-017" },
		],
		cheatSheet: [
			"Compita quando il collegamento è disturbato o la parola è difficile.",
			"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
			"Cifre: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.",
			"Č, Ć, Đ, Š, Ž: compita la lettera di base e, se serve, di' che ha il segno diacritico.",
		],
		source: "original",
	},
	{
		slug: "mayday",
		area: "vhf-radio",
		order: 5,
		title: "MAYDAY: la chiamata di soccorso",
		summary:
			"Quando si trasmette MAYDAY, in che ordine vanno chiamata e messaggio, come confermare la ricezione e cos'è MAYDAY RELAY.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Trasmetti **MAYDAY** (si pronuncia: mei-dei) solo quando **persone o unità sono in pericolo immediato di vita**: un incendio che non riesci a spegnere, una via d'acqua, una collisione, un incaglio con danni, un'esplosione, l'abbandono dell'unità, una persona in mare che hai perso di vista o che non riesci a recuperare. La decisione spetta solo a chi comanda. Si trasmette sul **canale 16**, a piena potenza (25 W), a tutte le stazioni.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ordine",
				items: [
					"MAYDAY, MAYDAY, MAYDAY.",
					"THIS IS e tre volte il nome della barca (brodica), poi l'indicativo di chiamata (pozivni znak) e l'MMSI, se ce l'hai.",
					"MAYDAY e una volta il nome della barca e l'indicativo di chiamata.",
					"Posizione.",
					"Tipo di pericolo.",
					"Tipo di aiuto di cui hai bisogno.",
					"Numero di persone e altre informazioni importanti.",
					"OVER (tocca a te).",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Metti in ordine la chiamata MAYDAY.",
				props: { call: "mayday", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "Una chiamata MAYDAY completa",
				markdown:
					"*Canale 16, potenza 25 W.*\n\n«MAYDAY, MAYDAY, MAYDAY.\n\nTHIS IS Galeb, Galeb, Galeb, indicativo di chiamata Novenine Alfa Bissotwo Oktoeight Unaone Setteseven.\n\nMAYDAY, Galeb, indicativo di chiamata 9A2817.\n\nPosizione: 43 gradi 20 minuti nord, 016 gradi 18 minuti est, a sud dell'isola di Šolta (Solta).\n\nIncendio nel vano motore, non riusciamo a spegnerlo.\n\nAbbiamo bisogno di aiuto immediato, ci prepariamo ad abbandonare la barca.\n\nA bordo ci sono quattro persone, tutte con il giubbotto di salvataggio.\n\nOVER.»",
			},
			{
				type: "example",
				level: "B",
				title: "Se ricevi un MAYDAY",
				markdown:
					"Annota i dati, poi conferma la ricezione (vicino alla costa aspetta prima un attimo, per vedere se risponde una stazione costiera). Parti in aiuto, comunica all'unità in pericolo che stai arrivando e tra quanto tempo, e avvisa la capitaneria di porto (lučka kapetanija) direttamente o tramite una stazione costiera (obalna postaja). Puoi non partire solo se così metteresti in pericolo la tua unità e le persone a bordo, e devi poterlo dimostrare (registro di stazione o radio dnevnik, testimoni).\n\n**Conferma di ricezione:**\n\n«MAYDAY, Galeb, Galeb, Galeb.\n\nTHIS IS Luna, Luna, Luna.\n\nRECEIVED MAYDAY.\n\nSiamo a due miglia a nord di Galeb, ci dirigiamo verso Galeb, arriviamo tra circa 15 minuti.\n\nOVER.»",
			},
			{
				type: "example",
				level: "B",
				title: "MAYDAY RELAY",
				markdown:
					"**MAYDAY RELAY** (si pronuncia: mei-dei ri-lei) lo trasmette una stazione che ha visto o sentito un segnale di soccorso, quando l'unità in difficoltà non riesce a farsi sentire da sola (per esempio vedi un'unità che affonda e non ha la radio o non può trasmettere la chiamata). La chiamata va sul canale 16, con una posizione approssimativa. Se senti un MAYDAY che nessuno conferma entro circa 5 minuti, ritrasmettilo con un messaggio MAYDAY RELAY.\n\n«MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY.\n\nTHIS IS Luna, Luna, Luna, indicativo di chiamata 9A5306.\n\nAlle 14:20 abbiamo sentito un MAYDAY dalla barca a vela Bura, che sta affondando a circa due miglia a ovest di capo Ploča (rt Ploča). Nessuno ha confermato la chiamata.\n\nLuna si dirige verso quel punto.\n\nOVER.»",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Finché dura l'operazione, sul canale 16 sono vietate tutte le altre chiamate. La stazione che dirige l'operazione chiede il silenzio con le parole **SEELONCE MAYDAY** (si pronuncia: silons mei-dei) e alla fine lo revoca con **SEELONCE FEENEE** (si pronuncia: silons fi-ni). Solo allora il canale 16 torna disponibile per le chiamate normali.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Puoi segnalare il soccorso anche per telefono: **MRCC Rijeka al 195** (il centro di coordinamento del soccorso in mare) o al **112**.",
			},
			{ type: "check", level: "B", questionId: "vhf-radio-019" },
			{ type: "check", level: "B", questionId: "vhf-radio-022" },
		],
		cheatSheet: [
			"MAYDAY solo quando persone o unità sono in pericolo immediato di vita.",
			"Canale 16, 25 W: 3x MAYDAY, THIS IS, 3x nome, indicativo di chiamata.",
			"Messaggio: nome, posizione, pericolo, aiuto, numero di persone, OVER.",
			"MAYDAY RELAY: segnali il soccorso al posto di altri.",
			"SEELONCE MAYDAY: silenzio. SEELONCE FEENEE: fine del silenzio.",
			"Telefono: MRCC Rijeka 195 o 112.",
		],
		source: "original",
	},
	{
		slug: "pan-pan-i-securite",
		area: "vhf-radio",
		order: 6,
		title: "PAN PAN e SECURITE",
		summary:
			"Messaggi di urgenza e di sicurezza: quando li trasmetti, come suonano e come chiedere un consulto medico.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Tre livelli di chiamata",
				columns: ["Segnale", "Significato", "Esempi"],
				rows: [
					[
						"MAYDAY",
						"Soccorso: pericolo immediato di vita",
						"Un incendio che si estende, una via d'acqua, l'abbandono dell'unità",
					],
					[
						"PAN PAN",
						"Urgenza: un problema serio, ma senza pericolo immediato di vita",
						"Avaria del motore, perdita dell'elica o del timone (kormilo), un incendio di piccola entità, una ferita grave o una malattia",
					],
					[
						"SECURITE",
						"Sicurezza: un avviso agli altri",
						"Un tronco alla deriva, una barca (brodica) sciolta dagli ormeggi, una luce spenta, un maltempo più forte del previsto",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Trasmetti **PAN PAN** (si pronuncia: pan pan) sul canale 16, a tutte le stazioni o a una sola. L'ordine è come per la chiamata MAYDAY: tre volte il segnale, THIS IS, tre volte il nome, posizione, problema e aiuto di cui hai bisogno. Quando qualcuno risponde, si passa a un canale di lavoro, come nella regola del minuto (lezione Canali e servizio di ascolto).",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Metti in ordine la chiamata PAN PAN.",
				props: { call: "pan-pan", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN: avaria del motore",
				markdown:
					"*Canale 16.*\n\n«PAN PAN, PAN PAN, PAN PAN.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb, indicativo di chiamata 9A2817.\n\nPosizione: mezzo miglio a est di capo Ploča (rt Ploča).\n\nAvaria del motore, non riusciamo ad avviarlo. Siamo all'ancora, nessun pericolo immediato.\n\nAbbiamo bisogno di un rimorchio fino a Rogoznica.\n\nA bordo ci sono tre persone.\n\nOVER.»",
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN MEDICO: consulto medico",
				markdown:
					"«PAN PAN, PAN PAN, PAN PAN.\n\nSplit radio, Split radio, Split radio.\n\nTHIS IS Galeb, Galeb, Galeb, indicativo di chiamata 9A2817.\n\nMEDICO. Abbiamo bisogno di un consulto medico.\n\nUomo, 58 anni, forte dolore al petto e difficoltà respiratorie da 20 minuti. È cosciente.\n\nPosizione: porto di Maslinica, sull'isola di Šolta (Solta).\n\nOVER.»",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Metti in ordine la chiamata SECURITE.",
				props: { call: "securite", mode: "order" },
			},
			{
				type: "example",
				level: "B",
				title: "SECURITE: un tronco alla deriva",
				markdown:
					"**SECURITE** (si pronuncia: se-kiu-ri-te) lo annunci sul canale 16 e dici subito su quale canale di lavoro darai l'informazione. L'informazione vera e propria la dai su quel canale: cosa è stato avvistato, dove e quando.\n\n*Canale 16, annuncio:*\n\n«SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, ALL STATIONS, ALL STATIONS.\n\nTHIS IS Galeb, Galeb, Galeb.\n\nSegue avviso alla navigazione sul canale 72.\n\nOUT.»\n\n*Canale 72, informazione:*\n\n«SECURITE, SECURITE, SECURITE.\n\nALL STATIONS, THIS IS Galeb.\n\nAlle 10:15 avvistato un tronco alla deriva, lungo circa 5 m, nella posizione 43 gradi 25 minuti nord, 016 gradi 20 minuti est, a metà dello Splitski kanal. Pericolo per la navigazione.\n\nOUT.»",
			},
			{
				type: "visual",
				level: "B",
				visual: "pan-pan-scenarios",
				caption: "Quale segnale trasmetti? Classifica le situazioni.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"PAN PAN: un problema serio, le persone non sono in pericolo immediato.",
					"MEDICO si aggiunge a PAN PAN quando ti serve un consulto medico.",
					"SECURITE: un avviso, annuncio sul 16, informazione su un canale di lavoro.",
					"Sempre: chi sei, dove sei, cosa succede.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-025" },
			{ type: "check", level: "B", questionId: "vhf-radio-027" },
		],
		cheatSheet: [
			"PAN PAN: avaria del motore, perdita del timone o dell'elica, ferita grave.",
			"PAN PAN MEDICO: consulto medico, descrivi la persona e le sue condizioni.",
			"SECURITE: pericolo per la navigazione, annuncio sul 16, informazione su un canale di lavoro.",
			"Ordine come per MAYDAY: 3x segnale, THIS IS, 3x nome, posizione, problema.",
		],
		source: "original",
	},
	{
		slug: "rutinski-poziv",
		area: "vhf-radio",
		order: 7,
		title: "Chiamata di routine",
		summary:
			"Come chiamare una marina o un'altra barca, passare a un canale di lavoro e chiudere bene la conversazione.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Prima di premere il tasto, **ascolta** se il canale è libero. Parla piano, in modo chiaro e breve. Con la parola **OVER (prijem)** passi la parola all'altra parte e aspetti la risposta (il collegamento è simplex, vedi la lezione Canali e servizio di ascolto), e la conversazione la chiudi solo con **OUT (gotovo)**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Chiama una marina e concorda un ormeggio.",
				props: { call: "routine" },
			},
			{
				type: "example",
				level: "B",
				title: "Chiamata a una marina (canale 17, potenza bassa)",
				markdown:
					"**Galeb:** «Marina Kaštela, Marina Kaštela, THIS IS Galeb, Galeb. OVER.»\n\n**Marina:** «Galeb, THIS IS Marina Kaštela. OVER.»\n\n**Galeb:** «Arriviamo tra circa 20 minuti. La barca (brodica) è lunga 8 m, ci serve un ormeggio per una notte. OVER.»\n\n**Marina:** «Galeb, RECEIVED. Ormeggio al molo B, all'ingresso ti aspetta una persona del personale. OVER.»\n\n**Galeb:** «RECEIVED, molo B. Grazie, OUT.»",
			},
			{
				type: "example",
				level: "B",
				title: "Chiamata a un'altra barca sul canale 16",
				markdown:
					"*Canale 16, al massimo un minuto:*\n\n**Galeb:** «Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER.»\n\n**Luna:** «Galeb, THIS IS Luna. Passa al canale 72. OVER.»\n\n**Galeb:** «Canale 72. OVER.»\n\n*Le due barche passano al canale 72 e parlano lì.*\n\n**Galeb:** «Luna, THIS IS Galeb sul 72. OVER.»",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Il nome della stazione chiamata fino a tre volte, poi «THIS IS» (ovdje) e il tuo nome.",
					"Sul 16 ti limiti a chiamare, la conversazione si svolge su un canale di lavoro.",
					"OVER (prijem): il tuo turno è finito, parla l'altra parte.",
					"OUT (gotovo): la conversazione è conclusa.",
					"Per le stazioni vicine usa la potenza bassa (1 W).",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-029" },
			{ type: "check", level: "B", questionId: "vhf-radio-030" },
		],
		cheatSheet: [
			"Prima ascolta, poi chiama.",
			"Chiamata sul 16 al massimo un minuto, conversazione su un canale di lavoro.",
			"OVER (prijem) passa la parola, OUT (gotovo) chiude.",
			"Marina: canale 17, potenza bassa.",
		],
		source: "original",
	},
	{
		slug: "dsc-i-gmdss",
		area: "vhf-radio",
		order: 8,
		title: "DSC e GMDSS",
		summary:
			"Chiamata digitale sul canale 70, tasto rosso DISTRESS, aree GMDSS e radioboe.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il **GMDSS** (Sistema mondiale di soccorso e sicurezza in mare) è il sistema marittimo mondiale per soccorso e sicurezza. È in piena applicazione dal 01/02/1999 e collega le comunicazioni satellitari e terrestri, in modo che una chiamata di soccorso arrivi sempre da qualche parte.",
			},
			{
				type: "table",
				level: "B",
				caption: "Aree GMDSS (GMDSS područja)",
				columns: ["Area", "Copertura"],
				rows: [
					[
						"A1",
						"Portata di una stazione costiera (obalna postaja) VHF che ascolta senza interruzione sul DSC (canale 70)",
					],
					["A2", "Portata di una stazione costiera MF (fuori dall'A1)"],
					[
						"A3",
						"Fuori dall'A1 e dall'A2, nella portata di un servizio satellitare riconosciuto di cui dispone l'unità (Inmarsat circa da 70° N a 70° S)",
					],
					[
						"A4",
						"L'A4 è tutto ciò che sta fuori dall'A1, dall'A2 e dall'A3 (le aree polari oltre i 70° N e S). Una nave con un servizio satellitare riconosciuto che copre l'area polare (per esempio Iridium) lì si trova in A3.",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il mare croato è area **A1**, quindi basta il VHF. Il **DSC** (chiamata selettiva digitale, digitalno selektivno pozivanje) invia un breve messaggio digitale sul **canale 70**. Ogni stazione DSC ha il proprio numero **MMSI** (vedi la lezione Licenze, indicativo di chiamata e registro di stazione). Tipi di chiamata DSC:\n\n- **Distress**: soccorso\n- **Urgency**: urgenza\n- **Safety**: sicurezza\n- **Routine**: chiamata normale\n- **Ship's business**: comunicazioni di servizio della nave",
			},
			{
				type: "example",
				level: "B",
				title: "Una chiamata DSC di soccorso",
				markdown:
					"1. Solleva il coperchio del tasto rosso **DISTRESS**.\n2. Se hai tempo, scegli il tipo di pericolo (incendio, via d'acqua...).\n3. Tieni il tasto premuto per alcuni secondi, il tempo che serve al tuo apparato.\n4. L'apparato invia il tuo MMSI e la posizione (se è collegato un GPS).\n5. Subito dopo pronuncia a voce la chiamata MAYDAY sul **canale 16**.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Se un soccorso DSC è stato inviato per errore, non limitarti a spegnere l'apparato. Interrompi l'allarme sull'apparato e subito sul canale 16 comunica a tutte le stazioni il tuo nome, l'indicativo di chiamata e l'MMSI e che annulli un falso allarme. Così i soccorritori non partono inutilmente.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Quando ricevi una chiamata DSC, l'apparato emette un allarme. Guarda sul display di cosa si tratta. In caso di allarme di soccorso ascolta il canale 16, mentre una chiamata di routine la confermi con il DSC e passi al canale che la chiamata propone. In acque costiere sono le stazioni costiere le prime a reagire a un soccorso DSC.",
			},
			{
				type: "table",
				level: "B",
				caption: "Dispositivi per il ritrovamento",
				columns: ["Dispositivo", "Cosa fa"],
				rows: [
					[
						"EPIRB (radioboa di emergenza)",
						"Una radioboa galleggiante che via satellite (406 MHz) segnala il soccorso e la posizione",
					],
					[
						"SART (trasponditore radar)",
						"Un risponditore radar: sul radar dei soccorritori mostra una serie di punti che porta fino a te",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"La Croazia è area GMDSS A1 (portata del VHF).",
					"Il DSC funziona sul canale 70, dopo un soccorso DSC segue il MAYDAY a voce sul 16.",
					"MRCC Rijeka dirige la ricerca e il soccorso in mare in Croazia (tel. 195).",
					"Un falso allarme annullalo subito sul canale 16.",
				],
			},
			{ type: "check", level: "B", questionId: "vhf-radio-031" },
			{ type: "check", level: "B", questionId: "vhf-radio-033" },
		],
		cheatSheet: [
			"GMDSS dal 01/02/1999; la Croazia è area A1.",
			"DSC sul canale 70: Distress, Urgency, Safety, Routine, Ship's business.",
			"Tasto DISTRESS, poi MAYDAY a voce sul 16.",
			"L'EPIRB segnala via satellite, il SART si vede sul radar.",
		],
		source: "original",
	},
];

export default lessons;
