import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "unità",
		definition:
			"Parola generale per tutto ciò che galleggia e serve a navigare, dalla barca a remi alla nave. Barca, yacht e nave sono tipi di unità.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "barca",
		definition:
			"Unità per il mare con al massimo 12 passeggeri. Lo scafo è lungo più di 2,5 m e al massimo 15 m, oppure i motori danno insieme più di 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "yacht",
		definition:
			"Unità per sport e svago, più lunga di 15 m e pensata per soggiorni lunghi in mare, anche se è noleggiata. Oltre all'equipaggio può portare al massimo 12 passeggeri.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "nave",
		definition:
			"Unità più lunga di 15 m o autorizzata a più di 12 passeggeri, ad esempio una nave passeggeri, da carico o da pesca. Per la norma barca e yacht non sono navi.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "piccola barca",
		definition:
			"Unità solo per le acque interne, come fiumi e laghi, non per il mare. Anche il regolamento su imbarcazioni, piccole barche e yacht la riguarda.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "barca da diporto (uso personale)",
		definition:
			"Barca per sport e svago, senza scopo di guadagno. I poteri delle categorie A e B valgono per questo tipo di barca.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "barca per uso commerciale",
		definition:
			"Barca usata per guadagnare: trasporto di passeggeri o merci, pesca, lavoro o noleggio. Il contrassegno è il numero seguito dalle lettere del porto, ad es. 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "barca per servizio pubblico",
		definition:
			"Barca usata dallo Stato, ad esempio dalla polizia o dalla capitaneria. Il contrassegno inizia con RH, ad es. RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "unità a motore",
		definition:
			"Unità spinta da un motore. Anche una barca a vela con il motore in funzione è un'unità a motore, pure con le vele alzate.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "barca a vela",
		definition:
			"Unità che naviga solo a vela. Di notte mostra i fanali laterali e il fanale di poppa, ma non il fanale bianco di testa d'albero.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "barca a vela con il motore in funzione",
		definition:
			"Barca a vela spinta dal motore, anche con le vele alzate. Vale come unità a motore e accende il fanale di testa d'albero. Di giorno, a vele alzate, espone un cono nero con il vertice in basso.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "barca a remi",
		definition:
			"Barca spinta dai remi. Può portare i fanali di una barca a vela; se non lo fa, deve tenere pronta una luce bianca da mostrare in tempo.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "barca planante",
		definition:
			"Barca che il motore solleva così che scivola sulla superficie del mare. Uno scafo dislocante invece avanza dentro l'acqua.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "planata",
		definition:
			"Andatura in cui la barca si solleva e scivola sul mare. Barche a motore e moto d'acqua possono farla solo a più di 300 m dalla riva e dove non è vietata.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "moto d'acqua",
		aka: ["jet ski"],
		definition:
			"Barca sotto i 4 m con pompa a getto d'acqua, sulla quale si sta seduti, in piedi o in ginocchio. Può navigare solo nell'area di navigazione IIIc.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "pasara",
		definition:
			"Barca tradizionale con la poppa tagliata dritta (specchio di poppa) e la prua a punta. È una barca da gita molto comune.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "gajeta",
		definition:
			"Barca da pesca tradizionale, larga e stabile, a punta sia a prua sia a poppa.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "guc",
		definition:
			"Barca tradizionale simile alla gajeta, ma più stretta. La gajeta si riconosce dalla prua e dalla poppa a punta.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "leut",
		definition:
			"Barca tradizionale a punta a prua e a poppa, con un rostro ben evidente a prua.",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "batana",
		definition:
			"Piccola barca da pesca tradizionale. Si riconosce dal fondo piatto e dalla poppa piatta.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "rimorchiatore",
		definition:
			"Unità che trascina un'altra unità o un oggetto. Di notte mostra due fanali di testa d'albero in verticale, tre se il rimorchio supera 200 m, più il fanale giallo di rimorchio.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "rimorchio",
		definition:
			"Ciò che il rimorchiatore trascina. Mostra i fanali laterali e di poppa e, di giorno, un doppio cono se dalla poppa del rimorchiatore alla fine del rimorchio ci sono più di 200 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministero del Mare croato",
		aka: [
			"MMPI",
			"Ministero del Mare, dei Trasporti e delle Infrastrutture della Croazia",
		],
		definition:
			"Organo statale che emana le norme e organizza gli esami. L'esame per skipper si può sostenere presso di esso a Zagreb (Zagabria).",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "capitaneria di porto",
		definition:
			"Ufficio in otto porti (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). Iscrive e ispeziona le barche, vigila sulla navigazione e riceve le segnalazioni di incidenti.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "sede distaccata",
		aka: ["sede distaccata della capitaneria di porto"],
		definition:
			"Sede distaccata di una capitaneria di porto. Come la sede principale, iscrive e ispeziona le barche, vigila sulla navigazione e riceve le segnalazioni di incidenti.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "ispezione di sicurezza della navigazione",
		aka: ["controllo ispettivo per la sicurezza della navigazione"],
		definition:
			"Personale ispettivo della capitaneria di porto che controlla le barche in mare. Può ispezionare barca, dotazioni, documenti ed equipaggio, dare un termine per i difetti e vietare la navigazione.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "ente gestore del porto",
		aka: ["autorità portuale"],
		definition:
			"Ente che gestisce un porto, ad esempio un'autorità portuale o un concessionario. Fa rispettare l'ordine nel porto, mentre la capitaneria di porto vigila.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Servizio croato con sede a Split che posa e mantiene i segnalamenti marittimi. Gestisce anche le stazioni radio costiere Split radio, Rijeka radio e Dubrovnik radio.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Istituto idrografico croato",
		aka: ["HHI"],
		definition:
			"Istituto con sede a Split che pubblica le carte nautiche croate e i manuali per la navigazione.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["autorità croata di regolamentazione delle industrie di rete"],
		definition:
			"Autorità che rilascia la licenza per la stazione radio a bordo di un'unità. La licenza vale finché l'unità o la stazione non vengono cancellate.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Registro navale croato",
		aka: ["HRB"],
		definition:
			"Ente con sede a Split che ispeziona gli yacht e rilascia loro il certificato di idoneità alla navigazione.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Gazzetta ufficiale croata",
		definition:
			"Gazzetta ufficiale della Croazia, in cui si pubblicano leggi e regolamenti. NN 13/20 significa numero 13 del 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Codice marittimo croato",
		definition:
			"La principale legge croata su mare e navigazione. I regolamenti che dettagliano le regole di navigazione si basano su di essa.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Regolamento su barche e yacht (vecchio)",
		aka: ["Regolamento sulle imbarcazioni e sugli yacht"],
		definition:
			"Il vecchio regolamento (NN 27/05 e modifiche). Vale ancora la parte sull'equipaggio: categorie A, B e C, requisiti e programmi d'esame.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Regolamento su barche e yacht (2020)",
		aka: ["Regolamento su imbarcazioni, piccole barche e yacht"],
		definition:
			"Il regolamento attuale (NN 13/20, modificato da NN 52/20) per regole tecniche, aree di navigazione, iscrizione, visite e dotazioni. In vigore dal 01/02/2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Regolamento sul segnalamento delle vie navigabili",
		aka: ["Regolamento sul sistema di segnalamento delle vie navigabili"],
		definition:
			"Regolamento (NN 39/20) che stabilisce come si segnalano le vie navigabili. Ne deriva ad esempio la segnalazione dei ponti.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "certificato di competenza per skipper",
		definition:
			"La tua abilitazione a condurre una barca. Deve stare a bordo insieme al certificato di iscrizione, e navigare senza è un'infrazione.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "skipper",
		definition:
			"Persona che conduce una barca e ha il certificato di categoria A, B o C. La categoria decide quale barca può guidare e fino a dove.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "esame per skipper",
		aka: ["esame orale"],
		definition:
			"Esame orale davanti a una commissione di tre membri: una materia per la A, cinque per la B. All'esame non c'è una prova di guida in barca.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "commissione d'esame",
		definition:
			"Gruppo di tre membri che ti esamina all'esame orale. Ti comunica il risultato subito dopo l'esame.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "esame superato",
		aka: ["esame non superato"],
		definition:
			"Valutazione di ogni materia all'esame: superata o non superata. L'esame è superato solo se lo sono tutte le materie.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "certificato di iscrizione dell'imbarcazione",
		definition:
			"La carta d'identità della barca, con uso, lunghezza, motore, numero massimo di persone e area di navigazione. Deve stare a bordo durante la navigazione.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "iscrizione dell'imbarcazione",
		aka: ["registro delle imbarcazioni", "iscrizione"],
		definition:
			"Inserimento di una barca nel registro presso la capitaneria. È obbligatoria per una barca oltre 2,5 m o con motore sopra 5 kW se il proprietario risiede o ha sede in Croazia.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "porto di iscrizione",
		definition:
			"Porto in cui la barca è iscritta. Le sue lettere fanno parte del contrassegno della barca, ad esempio ST in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["numero identificativo nazionale dell'imbarcazione"],
		definition:
			"Numero identificativo nazionale di una barca. Fa parte del contrassegno della barca, ad esempio 123456 in ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "contrassegno dell'imbarcazione",
		definition:
			"Le lettere del porto di iscrizione e il NIB. Una barca da diporto ha ST 123456, una commerciale 123456 ST e una pubblica RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "polizza RC obbligatoria",
		aka: [
			"assicurazione RC",
			"polizza di assicurazione obbligatoria per la responsabilità civile",
		],
		definition:
			"Assicurazione che deve avere una barca con motore oltre 15 kW. Copre i danni che causi ad altri con la barca.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "area di navigazione",
		definition:
			"Parte di mare in cui una barca può navigare, misurata dalla costa più vicina: I tutti i mari, II fino a 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV porti e baie.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "acque marittime interne",
		aka: ["acque interne"],
		definition:
			"Porti, baie e mare tra la linea di bassa marea e la linea di base retta. Lì la Croazia ha sovranità.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "mare territoriale",
		definition:
			"Fascia di mare larga 12 NM dalla linea di base. La Croazia vi ha sovranità, e le unità straniere possono attraversarla con passaggio inoffensivo.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "stazza lorda",
		aka: ["GT"],
		definition:
			"Volume di un'unità ottenuto con la stazzatura. Non ha unità di misura e si scrive come un semplice numero.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "visita iniziale",
		definition:
			"Visita a terra prima che una barca sia iscritta nel registro. La capitaneria verifica così che la barca sia idonea alla navigazione.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "visita periodica",
		definition:
			"Visita a intervalli stabiliti. Fino a 20 anni di età: barche commerciali e pubbliche ogni 2 anni, barche da diporto oltre 7 m o oltre 15 kW con ad es. WC o cucina a gas ogni 5.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "visita occasionale",
		definition:
			"Visita fuori scadenza: dopo un incidente, una riparazione importante, una modifica o il passaggio all'uso commerciale, e quando c'è un dubbio sulla sicurezza. Dopo un incidente va fatta prima di riprendere la navigazione.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "categoria dello skipper",
		aka: ["categoria A", "categoria B", "categoria C"],
		definition:
			"Livello di abilitazione. A: da 15 anni, barca fino a 7 m e 15 kW, aree IIIa fino a IV. B: da 16 anni, aree III e IV, yacht fino a 18 m. C: da 18 anni, anche oltre 12 NM.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "passeggero",
		definition:
			"Ogni persona a bordo, tranne i bambini sotto un anno e chi vi lavora. Una barca può portare al massimo 12 passeggeri.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "zona economica esclusiva",
		aka: ["ZEE"],
		definition:
			"Mare oltre il limite esterno del mare territoriale, verso il largo. La Croazia vi ha diritti sovrani e giurisdizione, ma non sovranità.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "piattaforma continentale",
		definition:
			"Fondale marino e sottosuolo oltre il mare territoriale. La Croazia vi ha diritti sovrani e giurisdizione.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "passaggio inoffensivo",
		definition:
			"Diritto di un'unità straniera di attraversare il mare territoriale croato per la via più breve, senza fermarsi né ritardare. Può sostare solo per la normale navigazione, per pericolo, forza maggiore o per aiutare altri.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Regolamento sulla sicurezza della navigazione",
		aka: ["Regolamento sulla sicurezza della navigazione marittima"],
		definition:
			"Regolamento (NN 52/25, modificato da NN 40/26) sulla navigazione nelle acque croate. Fissa le distanze dalla riva, il limite di 8 nodi e le regole per i subacquei.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Regolamento sull'ordine nei porti",
		definition:
			"Regolamento (NN 72/21) che stabilisce cosa è vietato in porto, ad esempio nuotare, immergersi, accendere fuochi e ormeggiarsi ai segnalamenti.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "categoria di progettazione",
		definition:
			"Contrassegno di come è costruita un'unità (A, B, C, D), non la tua abilitazione. La D può andare solo nell'area IV, la C al massimo nell'area III. I limiti sono nel certificato di iscrizione.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default terms;
