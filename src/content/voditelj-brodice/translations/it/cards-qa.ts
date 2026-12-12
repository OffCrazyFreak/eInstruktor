import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Cosa sono le carte nautiche e quali tipi esistono?",
		reworded: true,
		answer:
			"In marineria usiamo carte nautiche in proiezione di Mercatore. Possono essere generali, di rotta (kursne), costiere e piani nautici (pianetti; karte planovi). Le carte costiere hanno di solito scale da 1:50 000 a 1:250 000, i piani nautici più spesso da 1:5000 a 1:25 000.",
		ref: "I.1",
		source: "qa-doc",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Cosa fai su una carta nautica?",
		reworded: true,
		answer:
			"Sulla carta fai quattro cose. 1. Rotta (kurs): è l'angolo tra il nord e la prua (pramac); la leggi sulla carta con le squadrette, partendo dalla rosa dei venti più vicina. 2. Rilevamento (azimut) e rilevamento polare (pramčani kut): il rilevamento è l'angolo tra il nord e un oggetto, il rilevamento polare lo misuri dalla prua verso l'oggetto. 3. Distanza: con il compasso riporta la distanza sulla scala delle latitudini (1 NM è 1 primo di latitudine). 4. Coordinate: prima la latitudine (N), poi la longitudine (E).",
		ref: "I.2",
		source: "qa-doc",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "Come determini e riporti sulla carta il punto nave?",
		reworded: true,
		answer:
			"Il punto nave lo determini e lo riporti in due modi. 1. Due rilevamenti simultanei (istovremeni azimuti) su due oggetti a terra: la posizione sta nell'intersezione delle due linee. 2. Rilevamento polare (pramčani kut): misuri l'oggetto a 45° dalla prua e poi di nuovo quando è esattamente al traverso (po boku), cioè a 90°; la distanza percorsa tra le due misure è uguale alla distanza dall'oggetto quando è al traverso. Con il radar la posizione è data da rilevamento e distanza rispetto a un oggetto.",
		ref: "I.3",
		source: "qa-doc",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Quali manuali di navigazione devi conoscere?",
		reworded: true,
		answer:
			"Sono i portolani (peljari) e l'Elenco dei fari e dei segnali da nebbia (Popis svjetala i signala za maglu).\nI portolani sono manuali di navigazione, guide nautiche, pubblicazioni (libri) che descrivono con grande precisione la configurazione della costa e delle isole, indicano le profondità nei porti e nelle marine, la direzione di correnti e venti, l'aspetto dei fari e tutte le particolarità di ogni tratto di costa.\nL'Elenco dei fari è una pubblicazione ufficiale (libro) in cui sono elencate in ordine tutte le luci marittime (fari a terra, cioè sulla costa e sulle isole, con la loro caratteristica completa; navi faro e boe luminose che galleggiano sulla superficie del mare) e inoltre tutti i segnali sonori da nebbia.",
		ref: "I.4",
		source: "qa-doc",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Cos'è la bussola e quali tipi esistono?",
		reworded: true,
		answer:
			"La bussola è uno strumento per misurare gli angoli orizzontali.\nIn navigazione serve a indicare la rotta e il rilevamento (azimut). Esistono bussole magnetiche e girobussole.",
		ref: "I.5",
		source: "qa-doc",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt: "Quali strumenti elettronici usi sulla barca e a cosa servono?",
		reworded: true,
		answer:
			"6.1. Radar è un'abbreviazione nata dalle parole inglesi Radio Detection and Ranging, cioè rilevamento e determinazione della distanza con le onde radio. È un apparecchio elettronico per rilevare un oggetto, ad esempio una nave, misurarne la distanza e la velocità, e guidarla al buio e con la nebbia. Si compone di un trasmettitore di un fascio stretto e orientato di onde radio ultracorte e di un ricevitore. Quando il fascio emesso incontra un oggetto, viene riflesso e sullo schermo a tubo catodico del ricevitore fa comparire la sagoma dell'oggetto, dandone una stima della distanza.\n6.2. Gli ecoscandagli si dividono in manuali ed elettronici. Quello manuale è una cima con un peso di piombo all'estremità, mentre quelli elettronici sono apparecchi che misurano la profondità con un impulso sonoro.\nIl principio di funzionamento: un impulso sonoro che viene riflesso da un ostacolo (il fondo) è trasformato in un segnale elettrico e mostrato sul display dell'apparecchio come valore numerico o come immagine.\n6.3. Gli indicatori di velocità (log) sono apparecchi per misurare la velocità della barca. Si dividono in quelli che misurano la velocità della barca attraverso l'acqua (relativa, velocità propria) e quelli che misurano la velocità della barca sul fondo (assoluta, velocità effettiva).",
		ref: "I.6",
		source: "qa-doc",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Cosa sono il canale navigabile e il segnalamento (balisaža), e come funziona il sistema IALA?",
		reworded: true,
		answer:
			"Il canale navigabile (plovni put) è una fascia di mare abbastanza profonda e larga e, se serve, segnalata, che serve allo svolgimento della navigazione.\nIl segnalamento marittimo (balisaža) è il sistema per segnalare il canale navigabile in mare, i pericoli e i punti importanti per l'orientamento. I segnali sono laterali (indicano il lato sinistro e il lato destro del canale), cardinali (dicono da quale lato del pericolo il canale è sicuro) e poi segnali di pericolo isolato, di acque sicure e segnali speciali. Il mondo ha due regioni, IALA A e IALA B, che si distinguono per il colore dei segnali laterali.\nIALA è l'associazione internazionale dei servizi di segnalamento (dei fari) che ha stabilito questi sistemi.",
		correction:
			"La Croazia è nella regione IALA A: entrando in un porto il segnale rosso sta a sinistra e quello verde a dritta.",
		ref: "I.7",
		source: "qa-doc",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Come si classificano i propulsori meccanici?",
		reworded: true,
		answer:
			"I motori si classificano in base al funzionamento (a due tempi e a quattro tempi), al processo termodinamico (Otto e Diesel) e al tipo di installazione (fissi, cioè entrobordo, e fuoribordo). Negli ultimi tempi ci sono sempre più motori elettrici.",
		ref: "II.1",
		source: "qa-doc",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Come funzionano il motore Diesel e il motore Otto e come avviene l'accensione?",
		reworded: true,
		answer:
			"Motore Diesel: per l'alta velocità del pistone che si muove nel cilindro, le molecole d'aria al suo interno vengono compresse e così riscaldate. Quando nel cilindro si raggiunge una temperatura sufficiente, il carburante viene immesso nel cilindro tramite la pompa di iniezione. Avviene l'esplosione (espansione).\nMotore Otto: bisogna creare una miscela di aria e carburante, che poi viene immessa nel cilindro, dove all'ingresso il carburante viene acceso dalla candela. Non serve pressione come nel Diesel. Avviene l'esplosione (espansione).\nTempi: 1. aspirazione, 2. compressione, 3. espansione (tempo utile), 4. scarico. Nei motori a due tempi: 1. aspirazione e compressione, 2. espansione e scarico.\nPreparazione all'esercizio: se il motore è fisso in un vano chiuso, prima dell'avviamento devi assolutamente ventilare il vano. Controlla le alimentazioni del carburante e i collegamenti alle batterie. Controlla il livello dell'olio e del liquido di raffreddamento del motore. Controlla il livello del carburante. Poi avvia il motore. Finché non ha raggiunto la temperatura di esercizio, non andare con carico elevato e con molti giri.",
		ref: "II.2",
		source: "qa-doc",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"Come si avvia un motore e come funzionano la lubrificazione e il raffreddamento?",
		reworded: true,
		answer:
			"Avviare = mettere in moto. Nei fuoribordo Otto più piccoli si fa tirando una cima avvolta attorno all'induttore, in quelli più grandi con il motorino di avviamento. Nei motori Diesel più piccoli si fa con il decompressore e girando il volano, in quelli più grandi con il motorino di avviamento e in quelli molto grandi con aria compressa ad alta pressione.\nLa lubrificazione avviene con l'olio contenuto nel carburante (miscela) nei motori a due tempi, oppure con l'olio di un apposito contenitore (il carter) nei motori a quattro tempi. I motori a due tempi più recenti hanno inoltre una camera dell'olio da cui l'olio viene dosato nel carburante in base al numero di giri. Nei motori a quattro tempi l'olio del carter, che sta sul fondo del motore, arriva nella parte alta del motore con una pompa (pompa dell'olio); nel motore ci sono canali dell'olio progettati per portarlo alle parti che vanno lubrificate.\nIl motore si raffredda con aria (raffreddamento ad aria) o con liquido (ad acqua). Nel raffreddamento ad aria c'è una ventola che funziona di continuo e aspira l'aria che scorre attorno al motore e lo raffredda. Di solito sull'unità c'è anche una o più prese d'aria installate o costruite, il cui compito è dirigere attorno al motore, durante la navigazione, il flusso d'aria causato dal movimento dell'unità o dal vento. Nel raffreddamento a liquido, come parte del motore c'è uno scambiatore di calore in cui si mette il liquido, che con una pompa dell'acqua scorre attraverso il motore ed entra nello scambiatore (qui è possibile, e spesso succede, prevedere un raffreddamento supplementare dello scambiatore con acqua di mare) e così raffreddato raffredda di nuovo il motore.",
		ref: "II.3",
		source: "qa-doc",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"Come controlli il funzionamento del motore e quali strumenti ti aiutano?",
		reworded: true,
		answer:
			"Il funzionamento del motore si controlla con gli strumenti, con la vista e con l'udito. Con gli strumenti osserviamo: la pressione dell'olio nel motore (manometro), la temperatura del liquido di raffreddamento e la temperatura dell'olio (termometro), il numero di giri del motore (contagiri) e la tensione elettrica della batteria (voltmetro). Gli strumenti si trovano sul pannello di comando, sulla consolle…",
		ref: "II.4",
		source: "qa-doc",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Come riconosci e risolvi i guasti al motore?",
		reworded: true,
		answer:
			"I guasti si diagnosticano con gli strumenti del pannello di comando: da un calo di tensione, dei giri del motore, da un aumento della temperatura nel motore o da un calo della pressione dell'olio nel motore si può concludere che c'è un'anomalia di funzionamento. Nei motori a benzina più vecchi possiamo eliminare i disturbi controllando e pulendo la candela, nei motori Diesel più vecchi possiamo pulire o lavare i filtri del carburante e dell'aria.",
		ref: "II.5",
		source: "qa-doc",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Cosa devi sapere su batterie e carburante, e quali precauzioni valgono durante il rifornimento?",
		reworded: true,
		answer:
			"Sono ancora molto diffuse le batterie al piombo, che contengono acido (elettrolito) in cui sono immerse le celle di piombo. Vanno evitate perché i vapori di questa batteria sono esplosivi, l'elettrolito evapora e, se si versa, corrode la pelle, i vestiti e l'unità. Conviene procurarsi batterie a secco, al nichel-cadmio o agli ioni di litio, che costano di più ma sono migliori perché non richiedono manutenzione. Il carburante che usiamo per la propulsione dell'unità è il Diesel, la benzina per motori, la nafta (mazut) e, più raramente, gas, cherosene e alcol. Durante il rifornimento sull'unità non devono esserci passeggeri. L'unità deve essere ormeggiata saldamente in modo da non muoversi, bisogna preparare i mezzi antincendio e dall'unità si deve scaricare l'elettricità statica. Poi si passa al rifornimento. Se il carburante si rovescia, non va lavato con acqua ma asciugato con uno straccio asciutto o cosparso di segatura, che poi vanno depositati negli appositi punti segnalati a terra.",
		correction:
			"Fai scendere i passeggeri prima del rifornimento: è una buona pratica, non una norma.",
		ref: "II.6",
		source: "qa-doc",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Quali impianti di bordo esistono e a cosa servono?",
		reworded: true,
		answer:
			"Sono le linee elettriche o la rete elettrica, le linee dell'olio (impianti idraulici), l'impianto per il rifornimento e la distribuzione del carburante, l'impianto di tubazioni verso le casse di zavorra e le casse delle acque nere, l'impianto di tubi dell'acqua potabile e sanitaria ecc.",
		ref: "II.7",
		source: "qa-doc",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali mezzi antincendio ci sono sulla barca?",
		reworded: true,
		answer:
			"Possono essere di tipo omologato e di fortuna. Quelli omologati sono apparecchi fissi o portatili per spegnere gli incendi con polvere o schiuma, a seconda del tipo di incendio. Per le unità piccole i migliori sono quelli a polvere. I mezzi di fortuna sono la sabbia e una coperta con cui si copre la fiamma.",
		ref: "II.8",
		source: "qa-doc",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Come eviti che l'olio finisca in mare?",
		reworded: true,
		answer:
			"I sistemi del motore che contengono olio devono essere sempre in ordine. Bisogna controllare gli strumenti che mostrano la pressione dell'olio nel motore e intervenire in tempo se la pressione cala di colpo (spegnere il motore). Se l'olio viene conservato (scorte), deve stare in un posto da cui, in caso di danno all'imballaggio, non possa finire in mare.",
		ref: "II.9",
		source: "qa-doc",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt:
			"Come smaltisci le acque di scarico e i rifiuti domestici della barca?",
		reworded: true,
		answer:
			"Deve esserci una cassa per le acque di scarico (acque nere), che si svuota in porto. I rifiuti domestici vanno in un bidone dei rifiuti, che si svuota nel punto previsto a terra. Convenzione MARPOL.",
		ref: "II.10",
		source: "qa-doc",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Quali norme valgono sulla navigazione e sull'ordine nei porti?",
		reworded: true,
		answer:
			"Planata a 300 m dalla riva, navigazione per le altre unità a 200 m dalla riva. Non avvicinarti a meno di 50 m dalle boe di una zona balneare. Le moto d'acqua entro 300 m devono passare per un apposito corridoio di boe. In porto è vietato nuotare, fare il bagno, navigare in planata, toccare gli ormeggi di altre unità, accendere fuochi sull'unità o a terra e fare traffico radio.",
		correction:
			"Le unità più corte di 15 m navigano ad almeno 50 m dalla riva, da 15 a 30 m a 150 m, quelle più lunghe di 30 m a 300 m, e in planata si può andare solo oltre i 300 m. I divieti in porto oggi sono stabiliti da NN 72/21 (art. 45 e 49): bagno, nuoto e immersioni, fuochi, toccare gli ormeggi altrui; la planata e il traffico radio non sono in quell'elenco.",
		ref: "III.1",
		source: "qa-doc",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa stabilisce il Regolamento sulle imbarcazioni e sugli yacht (Pravilnik o brodicama i jahtama)?",
		reworded: true,
		answer:
			"È un atto subordinato alla legge che disciplina le condizioni di navigazione, l'immissione sul mercato, le aree di navigazione, le condizioni e la vigilanza sulla costruzione di yacht e barche, l'iscrizione e la cancellazione delle barche dal registro delle barche (očevidnik brodica), stabilisce i contrassegni e i nomi delle barche, accerta l'idoneità alla navigazione di yacht e barche, e inoltre i documenti delle barche, l'equipaggio di barche e yacht, il modo e le condizioni per ottenere i certificati e gli attestati di competenza per skipper (voditelj brodice) e per il comando degli yacht, le condizioni e il modo di autorizzare gli istituti di formazione, e la vigilanza sull'applicazione delle disposizioni del Regolamento.",
		correction:
			"Dal 01/02/2020 le regole tecniche per le barche sono nel Regolamento su imbarcazioni, piccole barche (čamci) e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20). Il vecchio Pravilnik o brodicama i jahtama vale ormai solo per l'equipaggio e gli esami (categorie A, B e C).",
		ref: "III.1.1",
		source: "qa-doc",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Quali documenti devi avere sulla barca e cosa contiene la licenza di navigazione (dozvola za plovidbu)?",
		reworded: true,
		answer:
			"La licenza di navigazione è il documento fondamentale di ogni barca e durante la navigazione deve trovarsi a bordo. Vi si riportano: il nome dell'ente che rilascia la licenza, il numero, la data e il luogo di rilascio, il contrassegno e il nome (se la barca ha un nome), il nominativo di chiamata e l'anno di costruzione, la destinazione d'uso, il tipo e il materiale di costruzione, il numero dello scafo (se c'è), la lunghezza della barca, la portata e l'altezza della linea di galleggiamento a pieno carico per le barche ad uso commerciale, il numero e la potenza del propulsore, nome, cognome e indirizzo ovvero denominazione e sede del proprietario, il numero massimo di persone ammesse, il numero minimo di componenti dell'equipaggio necessario per una navigazione sicura con le relative qualifiche, il numero massimo di passeggeri ammessi (per le barche per il trasporto passeggeri), l'area di navigazione, la data della visita con il termine di validità. La licenza di navigazione della barca viene rilasciata in croato e in inglese.\nNel registro delle barche (očevidnik brodica) deve essere iscritta la barca di lunghezza superiore a 2,5 m o con potenza complessiva dei propulsori superiore a 5 kW, che è interamente di proprietà di una persona fisica o giuridica con residenza ovvero sede nella Repubblica di Croazia.\nNel registro delle barche può essere iscritta la barca di lunghezza superiore a 2,5 m o con potenza complessiva dei propulsori superiore a 5 kW che è in tutto o in parte di proprietà di una persona fisica o giuridica straniera, di una persona apolide o di un cittadino della Repubblica di Croazia senza residenza in Croazia, se la barca soggiorna prevalentemente nel mare della Repubblica di Croazia. Alla richiesta di prima iscrizione della barca nel registro delle barche va allegato: il documento che prova la proprietà della barca e del propulsore (contratto di compravendita, contratto di donazione, decisione di successione, fattura, certificato di costruzione e simili), il documento che prova la stazza lorda e, per le barche ad uso commerciale, la portata della barca, la prova di registrazione per l'esercizio di attività economica per le barche ad uso commerciale, la copia della polizza di assicurazione obbligatoria per la responsabilità del proprietario della barca per danni non patrimoniali se la potenza del propulsore della barca supera i 15 kW, il documento che prova che la barca è stata cancellata dal registro straniero delle barche, se era iscritta in un registro straniero, la prova dell'avvenuto adempimento degli obblighi doganali e fiscali, la prova del pagamento della tassa per l'iscrizione nel registro croato delle barche, il certificato di costruzione rilasciato dall'ente competente o la Dichiarazione di conformità rilasciata ai sensi della Direttiva UE 94/25 EC. Se il proprietario di una barca iscritta nel registro delle barche per uso personale intende darla a noleggio a una persona fisica o giuridica registrata per l'esercizio dell'attività, deve presentare la richiesta di iscrizione della barca nel registro delle barche ad uso commerciale e, oltre ai documenti del comma 1 di questo articolo, allegare alla richiesta anche il contratto di noleggio autenticato, la prova di registrazione per l'esercizio di attività economica della ditta con cui ha concluso il contratto di noleggio e la prova della comunicazione del contratto all'amministrazione fiscale competente.\nLe visite possono essere iniziali (osnovni pregled, alla prima iscrizione), periodiche (redovni pregled: per le barche ad uso commerciale con trasporto passeggeri ogni anno, per le barche ad uso commerciale con trasporto merci, pesca ecc. ogni due anni, per le barche da diporto ogni cinque anni) e occasionali (izvanredni pregled, dopo interventi costruttivi sulla barca o dopo un'avaria).",
		correction:
			"Oggi il documento si chiama certificato di iscrizione dell'imbarcazione (upisni list brodice), non licenza di navigazione. La visita periodica è ogni 2 anni per le barche ad uso commerciale e per servizio pubblico, e ogni 5 anni per le barche da diporto più lunghe di 7 m o più potenti di 15 kW, se hanno almeno una di queste caratteristiche: toilette, cucina chiusa con apparecchio a gas installato, allestimento per soggiornare più giorni in mare, motore installato sotto il ponte o serbatoio della benzina installato.",
		ref: "III.1.2",
		source: "qa-doc",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Che qualifica deve avere l'equipaggio di una barca?",
		reworded: true,
		answer:
			"Chi conduce una barca o comanda uno yacht deve avere la qualifica di skipper (voditelj brodice) di categoria A, di categoria B o di categoria C. Il certificato di competenza per skipper di categoria A lo ottiene chi ha almeno 15 anni e supera l'esame. Il certificato di competenza per skipper di categoria B lo ottiene chi ha almeno 16 anni e supera l'esame. Il certificato di competenza per skipper di categoria C lo ottiene chi ha almeno 18 anni, ha completato la scuola elementare, soddisfa i requisiti sanitari prescritti, in particolare per vista e udito, completa la formazione presso un istituto marittimo e supera l'esame. Una barca per uso personale che naviga nelle aree di navigazione I e II deve avere almeno questo equipaggio: una persona che conduce la barca con la qualifica di skipper di categoria C e un componente dell'equipaggio con la qualifica di skipper di categoria B. Le barche per uso personale nelle aree di navigazione III e IV devono avere almeno questo equipaggio: una persona che conduce la barca con la qualifica di skipper di categoria B. Una barca per uso personale lunga fino a 6 m e con propulsore fino a 8 kW nelle aree di navigazione III.a, III.b, III.c e IV deve avere almeno questo equipaggio: una persona che conduce la barca con la qualifica di skipper di categoria A. Una barca a remi per uso personale può essere condotta da una persona con più di 12 anni.",
		correction:
			"Oggi la categoria A copre le barche per uso personale fino a 7 m e 15 kW (non 6 m e 8 kW), nelle aree IIIa, IIIb, IIIc e IV.",
		ref: "III.1.3",
		source: "qa-doc",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa spetta alle capitanerie di porto (lučke kapetanije) riguardo alla barca e all'equipaggio?",
		reworded: true,
		answer:
			"La vigilanza sull'applicazione delle norme è svolta dal personale ispettivo per la sicurezza della navigazione del Ministero e delle capitanerie di porto e da altro personale tecnico del Ministero e delle capitanerie di porto nell'ambito di un'autorizzazione speciale. La vigilanza sulla costruzione delle barche per uso personale, costruite per le esigenze personali di chi le costruisce, è svolta dalla capitaneria di porto o dalla sede distaccata (ispostava). Le capitanerie hanno competenza territoriale, secondo la competenza per luogo.",
		ref: "III.1.4",
		source: "qa-doc",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Quali sono le aree di navigazione?",
		reworded: true,
		answer:
			"Una barca o uno yacht, a seconda delle dimensioni, della costruzione e delle altre caratteristiche tecniche, può navigare nelle seguenti aree di navigazione:\n1. Area di navigazione I: comprende la navigazione internazionale in tutti i mari e nelle acque accessibili dal mare\n2. Area di navigazione II: comprende la navigazione internazionale nel Mare Adriatico\n3. Area di navigazione III: comprende la navigazione nelle acque marittime interne, nelle acque territoriali della Repubblica di Croazia e nelle acque accessibili dal mare.\nNell'area di navigazione III possono esserci le seguenti limitazioni:\nIIIa: fino a 6 NM dalla costa della terraferma o di un'isola;\nIIIb: fino a 3 NM dalla costa della terraferma o di un'isola\nIIIc: fino a 1 NM dalla costa della terraferma o di un'isola\n4. Area di navigazione IV, che comprende la navigazione in porti, baie e fiumi del versante adriatico croato fino ai limiti fino ai quali sono navigabili dal lato del mare, e nel Prokljansko jezero. Nelle aree di navigazione del comma 1 di questo articolo la capitaneria di porto, l'organizzazione riconosciuta o l'ente autorizzato può limitare la navigazione della barca o dello yacht in determinate condizioni meteorologiche. La limitazione deve essere indicata nella licenza di navigazione della barca o nel Certificato di idoneità dello yacht alla navigazione (Svjedodžba o sposobnosti jahte za plovidbu).",
		correction:
			"Le aree II e III oggi sono definite dalla distanza: II fino a 20 NM e III fino a 12 NM dalla costa più vicina della terraferma o di un'isola (NN 13/20, art. 37). Il documento si chiama certificato di iscrizione dell'imbarcazione (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Quali tipi di barche e yacht distingui?",
		reworded: true,
		answer:
			"Le barche si dividono in base alla destinazione d'uso (ad uso commerciale, da diporto, pubbliche), al tipo di propulsione (remi, vele, motore), al materiale dello scafo (gomma, legno, acciaio, plastica...), all'area di navigazione (mare, fiumi e laghi), alla forma dello scafo (a dislocamento, plananti, a catamarano, ad aliscafo) e al tipo (leut, pasara, gajeta, batana).",
		ref: "III.2",
		source: "qa-doc",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"In cosa si distinguono le barche tradizionali come la gajeta e il leut?",
		reworded: true,
		answer:
			"La gajeta è una barca di legno con lo scafo arrotondato. Quella più piccola, da 6 a 9 m, ha il terzo anteriore coperto da un ponte; quella più grande, da 9 a 12 m, è coperta del tutto, con boccaporti (al centro i più grandi, con i coperchi). Serve per la pesca con reti a tratta e reti da posta e come barca da pesca con la luce (svjećarica). Può avere una vela e un motore.\nIl leut ha lo scafo di forma affilata, a prua un rostro (rilo, skakalo) ed è lungo da 8 a 12 m. La metà di prua e il quarto di poppa sono coperti. Può avere anche una vela, e quello più grande anche un motore.\nLa batana è una barca di legno a fondo piatto, con fianchi dritti e inclinati in obliquo, prua affilata e specchio di poppa. È lunga da 3 a 4,5 m e larga circa 1,5 m. Si rema su 2 o 4 scalmi (parići). Serve per la pesca vicino alla costa.\nLa pasara è una barca di legno o di plastica con prua appuntita e specchio di poppa, lunga da 3 a 6 m, spesso con la prua coperta. Serve per lo sport e lo svago.",
		ref: "III.2.1",
		source: "qa-doc",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali dotazioni devi avere sulla barca?",
		reworded: true,
		answer:
			"Si dividono in dotazioni dello scafo, dotazioni dell'apparato motore, dotazioni antincendio, dotazioni radio, mezzi di salvataggio, mezzi di segnalazione, ausili per la navigazione e dotazioni per la prevenzione dell'inquinamento. Le dotazioni sono elencate nelle regole per la certificazione statutaria di barche e yacht. Una barca deve avere: un'ancora con cima o catena da 25 a 100 m, bitte, 3 cime d'ormeggio, 2 remi, 4 scalmi o un motore di riserva e un mezzomarinaio, una pala del timone di riserva, attrezzi per la manutenzione del motore e ricambi per il motore, un'accetta antincendio, una cassetta di pronto soccorso (non serve nelle aree IV e IIIc), un estintore portatile, un giubbotto di salvataggio per ogni persona a bordo, due scatole di fiammiferi o un accendino (impermeabile), un contenitore per la raccolta dei rifiuti solidi, un salvagente anulare, una cima di sicurezza (per le barche a vela), le luci prescritte, un mezzo per le segnalazioni sonore (IIIa e IIIb), una torcia a batteria impermeabile, la carta informativa (carta 101 INFO) e, nell'area III, le carte nautiche adatte all'area di navigazione, un ricevitore GNSS, una bussola e un binocolo, l'attrezzatura per il lavoro sulla carta, il portolano per piccole imbarcazioni (peljar za male brodove), l'Elenco dei fari e dei segnali da nebbia, un riflettore radar e, per le unità con propulsore installato, anche un contenitore per l'olio esausto e un mezzo per assorbire e separare i residui oleosi.",
		correction:
			"Secondo la tabella delle dotazioni del Pravilnik (NN 13/20) la cassetta di pronto soccorso serve dall'area IIIc fino alla III, e il mezzo per le segnalazioni sonore dalla IIIb in poi.",
		ref: "III.2.2",
		source: "qa-doc",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Cos'è la stabilità di una barca?",
		reworded: true,
		answer:
			"La stabilità è la proprietà di un'unità di opporsi all'inclinazione causata dai momenti sbandanti (vento, onde, forze sul timone in caso di accostata brusca, spostamenti del carico e delle persone) e di tornare nella posizione di equilibrio quando questi momenti cessano di agire. Nelle barche per sport e svago il pericolo maggiore sono le persone distribuite in modo scorretto nella barca, quindi fai attenzione a distribuirle in modo uniforme. Navigare con assetto appoppato (zatega), con assetto appruato (pretega) o con il carico su un solo lato è pericoloso, scomodo e costoso, perché richiede un maggior consumo di carburante.",
		ref: "III.3",
		source: "qa-doc",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Cosa devi sapere su cime, ancore e nodi, e cos'è un nodo marinaresco (uzao)?",
		reworded: true,
		answer:
			"Oggi si usano cime in PVC. Non affondano, non gelano, costano poco e sono resistenti. L'ancora è un getto o un forgiato d'acciaio che, con la sua massa e la sua forma, interrato nel fondo del mare, tramite la catena dell'ancora (sidrenjak) tiene l'unità nel punto di ancoraggio. Le ancore più note sono quella a ombrello, il grappino (mačak), l'ancora Hall e l'ancora Danforth. Il nodo marinaresco (uzao) è un modo di legare secondo precise regole le estremità della stessa cima, le estremità di due cime o l'estremità libera (corrente) di una cima a un oggetto. I nodi più importanti: la gassa d'amante (pašnjak) è un occhio solido all'estremità di una cima che non si stringe, il nodo piano (muški uzao) unisce due cime dello stesso spessore, il nodo bandiera (zastavni uzao) due cime di spessore diverso, il nodo parlato (vrzni uzao) è un attacco rapido a un palo o a un parabordo, il nodo di ancorotto (sidreni uzao) lega la cima all'anello dell'ancora, e il nodo Savoia (osmica) è un ingrossamento perché la cima non scivoli attraverso un foro.",
		ref: "III.4",
		source: "qa-doc",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Cosa devi sapere di meteorologia?",
		reworded: true,
		answer:
			"La meteorologia è un ramo della geofisica che studia l'atmosfera, cioè lo svolgersi dei processi fisici negli strati più bassi dell'atmosfera.\n5.1. Gli elementi meteorologici sono la temperatura dell'aria, la pressione atmosferica, l'umidità dell'aria, le correnti d'aria, le nubi e le precipitazioni. La temperatura è il grado dello stato termico di una sostanza. La temperatura dell'aria si misura con il termometro a circa 2 m di altezza, in un punto riparato dal sole. La pressione atmosferica è la pressione nell'atmosfera libera. Si misura con il barometro e il barografo. Con un brusco calo della pressione dell'aria ci aspettiamo maltempo. L'umidità dell'aria è la massa di vapore acqueo contenuta nell'aria in un'unità di volume. Si misura con lo psicrometro. Al calo della temperatura dell'aria l'umidità diminuisce e viceversa. Le correnti d'aria si chiamano venti. Sono correnti d'aria orizzontali. La velocità del vento si misura con l'anemometro. La nube è un insieme visibile di minuscole particelle d'acqua o di ghiaccio sospese nell'aria. I generi fondamentali di nubi sono cirri, strati, cumuli e cumulonembi. Le precipitazioni sono acqua sotto forma di particelle solide o liquide che cade dalle nubi sulla superficie della Terra. Questo fenomeno lo chiamiamo pioggia, neve, grandine... Il ciclone è un minimo barometrico, un vortice d'aria con pressione atmosferica ridotta. L'anticiclone è un massimo barometrico.",
		correction:
			"Quando l'aria si raffredda, l'umidità relativa sale (per questo si formano rugiada e nebbia), non scende.",
		ref: "III.5",
		source: "qa-doc",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Cosa devi sapere su venti, correnti marine e onde?",
		reworded: true,
		answer:
			"Lo scirocco (jugo), la bora (bura) e il maestrale (maestral) indicano tre tipi di tempo caratteristici dell'Adriatico. Lo scirocco è un vento caldo e umido che soffia da sud-est. È meno pericoloso della bora, perché arriva gradualmente. Lo scirocco provoca grandi onde e soffia fino a 10 giorni in inverno e fino a 3 giorni in estate. La bora è un vento forte, improvviso, a raffiche, freddo, con velocità fino a 200 km/h. Soffia da nord-est. Con la bora la temperatura dell'aria scende e la pressione sale. In inverno dura da 3 a 7 giorni, in estate fino a 2 giorni. Il maestrale è un vento diurno caratteristico dell'estate. Ha direzione nord-ovest. Accompagna un tempo bello e stabile. Comincia a soffiare verso le 10, verso le 14 raggiunge il massimo e cala di colpo prima del tramonto. La sua comparsa in inverno è segno di maltempo. La tramontana è una forma di bora che soffia da nord, e il levante (levanat, vento da est) è quello che soffia da est.\nDal Mar Ionio arriva un ramo della corrente mediterranea che scorre lungo la costa croata da sud verso nord-ovest, gira nell'Adriatico e lungo la costa italiana torna nel Mar Ionio. Su questa corrente (principale) influiscono le correnti delle maree, cioè alta e bassa marea. In inverno il flusso è più forte lungo la costa croata, in estate lungo quella italiana. La velocità della corrente va da 0,5 a 1 kn, e nei canali, negli stretti ecc. fino a 4 kn.\nLe onde sono un processo di movimento periodico della massa d'acqua. Nascono per effetto di vento, correnti, gravità o terremoti.",
		ref: "III.5.2",
		source: "qa-doc",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Cosa sono l'alta e la bassa marea (plima e oseka)?",
		reworded: true,
		answer:
			"Sono oscillazioni periodiche e verticali del livello del mare, che si verificano per l'influsso delle forze gravitazionali del Sole e della Luna sulla Terra. L'influsso della Luna è maggiore di quello del Sole. L'alta marea (plima) è l'innalzamento del livello del mare, la bassa marea (oseka) il suo abbassamento. In un giorno di solito ci sono due alte e due basse maree. Le oscillazioni nell'Adriatico vanno da circa 20 a 30 cm al sud fino a circa 30 a 50 cm al nord.",
		ref: "III.5.3",
		source: "qa-doc",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Quali bollettini e avvisi meteo esistono e dove li ascolti?",
		reworded: true,
		answer:
			"Le stazioni radio costiere Rijeka radio (canali 24, 04, 20 alle 05:35, 14:35 e 19:35), Split radio (canali 07, 21, 81, 23 alle 05:45, 12:45, 19:45) e Dubrovnik radio (canali 04, 07 alle 06:25, 13:20, 21:20) trasmettono bollettini e avvisi meteorologici e di navigazione, e queste informazioni si possono ottenere in qualsiasi momento anche presso le capitanerie di porto.",
		correction:
			"Oggi le stazioni costiere trasmettono le previsioni (in UTC): Rijeka radio alle 05:30, 12:30, 19:30 e 00:30, Split radio alle 05:45, 12:45, 19:45 e 00:45, Dubrovnik radio alle 06:20, 13:20, 20:20 e 01:20. Split radio trasmette sui canali 07, 21, 23, 28, 81 e 84.",
		ref: "III.5.4",
		source: "qa-doc",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Quali sono le regole per evitare le collisioni in mare?",
		reworded: true,
		answer:
			"Le regole riguardano il sorpasso (ogni unità che ne sorpassa un'altra deve lasciarle libera la rotta), le rotte incrociate (l'unità che ha un'altra unità sulla propria dritta deve darle la precedenza) e la navigazione su rotte opposte (ogni unità accosta sulla propria dritta di non meno di 10 gradi).",
		correction:
			"Oggi vale questo: non è prescritto un numero minimo di gradi. Il cambio di rotta deve essere abbastanza ampio e tempestivo, così che l'altra unità lo noti chiaramente.",
		ref: "IV.1",
		source: "qa-doc",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Quali luci e segnali diurni portano le unità?",
		reworded: true,
		answer:
			"A bordo: lato sinistro, rosso a 112,5°; lato dritto, verde a 112,5°; poppa, bianco a 135°. Se è a motore, a prua bianco a 225°. Se è lunga più di 50 m, sull'albero di poppa un altro bianco a 225°, oppure in generale la seconda luce bianca deve stare dietro e sopra quella di prua e dietro le luci laterali. Se è una barca a vela più corta di 20 m: solo le luci laterali e quella di poppa; se è più lunga di 20 m: anche sull'albero una luce rossa e sotto di essa una verde, visibili a 360°. Segnali diurni: cono, pallone e cilindro, di colore nero.",
		correction:
			"Una barca a vela di qualsiasi lunghezza ha le luci laterali e quella di poppa (sotto i 20 m possono essere riunite in un unico fanale in testa d'albero). Se vuole, in testa d'albero può portare due luci visibili su tutto l'orizzonte, rossa sopra e verde sotto, ma non insieme al fanale combinato (COLREG, regola 25).",
		ref: "IV.2",
		source: "qa-doc",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Come manovri la barca durante la navigazione, l'accosto, l'ancoraggio e l'ormeggio?",
		reworded: true,
		answer:
			"Naviga in modo che vento e onde colpiscano la prua fino a 30 gradi a sinistra o a dritta e non lasciare che vento e onde arrivino al traverso. Accosta con la prua al vento; se non è possibile, fai girare la barca sull'ancora e accosta di poppa. Per ancorare ferma la barca e dai all'ancora una lunghezza di cima pari a 3 volte la profondità a cui ancori, facendo attenzione a non ancorare nei punti vietati, sopra condotte, cavi ecc. La barca va ormeggiata con tre cime: di prua, di poppa e uno spring (uzda) di poppa o di prua. Prima di accostare prepara parabordi e cime e avvicinati piano, se possibile con la prua al vento o alla corrente. La cima di prua tiene la prua alla riva, quella di poppa la poppa, e lo spring impedisce alla barca di scivolare avanti o indietro lungo la riva. Nell'ormeggio di poppa (četverovez, alla mediterranea) la poppa è legata alla riva e la prua all'ancora o a una boa.",
		correction:
			"Per ancorare con bel tempo dai da 3 a 4 volte la profondità, e quando soffia vento dai ancora di più.",
		ref: "IV.3",
		source: "qa-doc",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Come collabori con il servizio di ricerca e soccorso (MRCC) in caso di pericolo e di inquinamento?",
		reworded: true,
		answer:
			"MRCC (Maritime Rescue and Coordination Centre). Nella Repubblica di Croazia l'MRCC ha sede a Rijeka (Fiume). È il centro nazionale per il coordinamento della ricerca e del soccorso in mare, con i seguenti compiti:\n- coordinare le operazioni di ricerca e soccorso nell'area di competenza del servizio di ricerca e soccorso della Repubblica di Croazia al di fuori delle acque marittime interne e del mare territoriale della Repubblica di Croazia\n- coordinare direttamente le operazioni di ricerca e soccorso con i centri nazionali di coordinamento della ricerca e del soccorso di altri Stati\n- chiamare in aiuto le unità di soccorso di altri Stati\n- consentire l'ingresso di unità di soccorso di altri Stati nel mare territoriale e nelle acque marittime interne della Repubblica di Croazia per esigenze di soccorso, dopo aver ottenuto l'approvazione di tale procedura dalla persona responsabile del Ministero dell'interno della Repubblica di Croazia\n- approvare (sulla base della richiesta del centro nazionale di coordinamento della ricerca e del soccorso di un altro Stato e dopo aver ottenuto l'approvazione di tale procedura dalla persona responsabile del Ministero dell'interno della Repubblica di Croazia) la partenza di unità di soccorso del servizio di ricerca e soccorso della Repubblica di Croazia in aiuto di unità di un altro Stato\n- informare gli altri ministeri e servizi statali e chiedere l'aiuto di unità di soccorso e di altri servizi di competenza di tali ministeri e servizi statali\n- chiamare in aiuto unità di proprietà privata con i cui proprietari sono stati conclusi appositi contratti\n- collaborare con il centro aeronautico di coordinamento della ricerca e del soccorso e con gli altri servizi statali e assisterli\n- preparare e svolgere la formazione e l'addestramento alla ricerca e al soccorso, in modo autonomo, in collaborazione con i sottocentri e in collaborazione con i centri nazionali di coordinamento della ricerca e del soccorso di altri Stati\n- gestire il servizio di segnalazione delle navi (Ship Reporting System).\n- inviare bollettini e avvisi alle navi in navigazione secondo i principi e le istruzioni accettati a livello internazionale\n- informare il pubblico sui dettagli di singole operazioni, a meno che questo compito non sia assunto dallo stato maggiore del servizio di ricerca e soccorso\n- fornire assistenza tecnica ad altri servizi e attività il cui lavoro incide direttamente sul grado di sicurezza della navigazione, purché ciò non ostacoli in alcun modo gli altri compiti del centro nazionale di coordinamento della ricerca e del soccorso\n- Tutti i partecipanti alla navigazione devono segnalare al servizio, al telefono 195 e sul canale VHF 16, ogni pericolo e inquinamento notato, con la posizione esatta, nel più breve tempo possibile, e attendere istruzioni per il comportamento successivo.",
		correction:
			"Chiami l'MRCC Rijeka al 195, oltre al 112 e al canale VHF 16 (il vecchio numero 9155 non vale più).",
		ref: "IV.4",
		source: "qa-doc",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Quali segnali di pericolo conosci?",
		reworded: true,
		answer:
			"I segnali di pericolo sono: lancio di un razzo rosso o di razzi a paracadute, accensione di un fuoco a mano, colpi sparati a intervalli di 1 minuto, segnale S.O.S. con il suono o con la luce, fumo, fuoco, agitare le braccia dalla posizione lungo il corpo fino a quella orizzontale, suono continuo di tromba o fischio. Con la radio sul canale VHF 16: MAYDAY, segnale di SOCCORSO quando sono in pericolo vite umane; PAN PAN (URGENZA) quando sono in pericolo la sicurezza dell'unità e delle persone; SECURITE (SICUREZZA) quando è in pericolo la sicurezza della navigazione",
		correction:
			"I remi incrociati non sono nell'elenco internazionale dei segnali di soccorso (COLREG, Allegato IV), perciò sono stati tolti dalla risposta.",
		ref: "IV.5",
		source: "qa-doc",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Come sopravvivi in mare?",
		reworded: true,
		answer:
			"Se cadendo in mare non hai addosso il giubbotto di salvataggio e ce l'hai a portata di mano, indossalo subito e tira il cordino, in modo che si riempia di anidride carbonica. Ogni tanto controlla se c'è abbastanza aria e, se serve, soffia nell'apertura, come in un cuscino gonfiabile. Cerca qualunque cosa su cui puoi galleggiare. Anche se sembra illogico, se hai il giubbotto di salvataggio non toglierti i vestiti. Butta subito le scarpe, perché tirano verso il basso.\nPoiché con una temperatura dell'acqua sotto i 25 gradi il corpo non riesce a mantenere la temperatura corporea, non è consigliabile muoversi, perché nell'acqua fredda il sangue si ritira in fretta dalle pareti e va a mantenere in vita gli organi vitali. Se una persona si muove, il sangue si raffredda più rapidamente. È bene mettere un berretto in testa, perché così si conserva il calore del corpo.\nSe la temperatura del mare è zero gradi, statisticamente restano 90 minuti alla morte causata da congelamento.",
		ref: "IV.6",
		source: "qa-doc",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali mezzi di salvataggio devono esserci sulla barca?",
		reworded: true,
		answer:
			"I mezzi di salvataggio sono i giubbotti (un giubbotto di tipo approvato deve avere un fischietto e una torcia a batteria), i salvagenti anulari, le zattere e le barche. Tutti devono essere del tipo prescritto e approvato.",
		correction:
			"Secondo la tabella delle dotazioni, il fischietto e la luce ad accensione automatica sul giubbotto sono obbligatori nelle aree II e I e sulle barche più veloci di 20 kn che navigano di notte.",
		ref: "IV.7",
		source: "qa-doc",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Quali sono le fonti di lesioni sulla barca e cosa usi per il primo soccorso?",
		reworded: true,
		answer:
			"All'esame di primo soccorso si riconosce la patente di guida. Sulla barca ci sono fonti di lesioni termiche (collettore di scarico del motore, incendio), meccaniche (cadute, urti contro parti dell'attrezzatura) e chimiche (acido della batteria, prodotti della combustione). Per prestare il primo soccorso si usa la cassetta o l'armadietto di pronto soccorso, che devono assolutamente trovarsi a bordo.",
		ref: "IV.8",
		source: "qa-doc",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Cos'è il GMDSS e come funziona?",
		reworded: true,
		answer:
			"L'idea di base del Sistema mondiale di soccorso e sicurezza in mare (Global Maritime Distress and Safety System, GMDSS) è permettere al servizio di ricerca e soccorso (Search and Rescue, SAR) di essere informato subito sulle navi in pericolo e di allertare le navi nelle immediate vicinanze della nave in pericolo, così che possano partecipare ad azioni coordinate di ricerca e soccorso. Tutte le operazioni SAR sono dirette dal Centro di coordinamento del soccorso marittimo (Maritime Rescue and Coordination Centre, MRCC). Nella Repubblica di Croazia l'MRCC ha sede a Rijeka (Fiume).\nIl sistema permette la diffusione immediata di informazioni sulla sicurezza marittima (Maritime Safety Information, MSI), che comprendono avvisi di navigazione e meteorologici. Il GMDSS si basa su collegamenti e servizi di comunicazione satellitari e terrestri.\nNel GMDSS si distinguono 4 aree marittime indicate con A1, A2, A3 e A4:\nA1: area entro la portata di una stazione costiera VHF con cui è possibile l'allarme DSC continuo\nA2: area che esclude l'area A1 ed è entro la portata di una stazione costiera MF con cui è possibile l'allarme DSC continuo\nA3: area che esclude le aree A1 e A2 ed è entro la copertura del sistema INMARSAT con cui è possibile l'allarme continuo\nA4: le altre aree al di fuori delle aree A1, A2 e A3\nIn tutte le aree si richiede la possibilità di allarme continuo. A seconda dell'area in cui naviga, la nave deve avere l'equipaggiamento radio prescritto dalla convenzione SOLAS (capitolo IV). La Repubblica di Croazia appartiene all'area marittima A1.",
		correction:
			"Oggi vale questo: A3 è l'area al di fuori di A1 e A2 entro la portata di un servizio satellitare riconosciuto di cui la nave dispone (Inmarsat circa da 70° nord a 70° sud), e A4 è tutto ciò che sta al di fuori di A1, A2 e A3 (le aree polari sopra i 70° N e S). Una nave con un servizio satellitare riconosciuto che copre l'area polare (ad esempio Iridium) vi rientra in A3.",
		ref: "D.1",
		source: "qa-doc",
	},
];

export default studyCards;
