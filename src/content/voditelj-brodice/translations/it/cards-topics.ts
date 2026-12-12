import type { IStudyCard } from "@/content/types";

// Page 6 of the owner's Q&A doc: the list of exam topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "Quali sono le categorie A e B e cosa puoi fare con ciascuna?",
		reworded: true,
		answer:
			"Categoria A (da 15 anni): barca (brodica) per uso personale lunga fino a 7 m con motore fino a 15 kW, nelle aree di navigazione (područja plovidbe) IIIa, IIIb, IIIc e IV, quindi al massimo a 6 NM dalla costa.\nCategoria B (da 16 anni): aree III e IV, quindi fino a 12 NM dalla costa, e yacht (jahta) fino a 18 m per uso personale o noleggiato senza equipaggio. La B copre tutto ciò che permette la A.\nPer condurre una barca con motore oltre 15 kW devi avere almeno 18 anni.",
		ref: "Argomento 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt:
			"Quali sono i limiti di navigazione e a che distanza dalla costa arrivano?",
		reworded: true,
		answer:
			"I: tutti i mari. II: fino a 20 NM dalla costa più vicina. III: fino a 12 NM. IIIa: fino a 6 NM. IIIb: fino a 3 NM. IIIc: fino a 1 NM. IV: porti, baie, foci dei fiumi e fiumi fin dove sono navigabili dal mare.\nLa distanza si misura dalla costa più vicina della terraferma o di un'isola. 1 NM è 1852 m.",
		correction:
			"Oggi vale questo: le aree si dividono per distanza dalla costa (NN 13/20, art. 37).",
		ref: "Argomento 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Quali nodi devi conoscere (gassa d'amante (pašnjak), nodo piano (muški uzao), nodo bandiera (zastavni uzao), nodo Savoia (osmica), nodo parlato (vrzni uzao)) e a cosa servono?",
		reworded: true,
		answer:
			"Gassa d'amante: un occhio fisso all'estremità di una cima che non si stringe, per ormeggiare a una bitta e per recuperare una persona.\nNodo piano: unisce due cime dello stesso spessore.\nNodo bandiera: unisce due cime di spessore diverso.\nNodo Savoia: un ingrossamento all'estremità, perché la cima non scappi da un bozzello o da un foro.\nNodo parlato: un ormeggio rapido a un palo, a una battagliola o a una bitta, anche per appendere i parabordi. Per un ormeggio più lungo assicuralo con un ulteriore mezzo collo.\nAll'esame di solito devi fare la gassa d'amante.",
		ref: "Argomento 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Cosa devi sapere sul lavoro in carta: posizione, rotta (kurs), rilevamento (azimut), distanza e simboli?",
		reworded: true,
		answer:
			"Posizione: prima la latitudine (N), poi la longitudine (E), per esempio 43° 25,6' N, 16° 38,7' E. Due metodi: 1. Due rilevamenti simultanei su due oggetti, la posizione è nell'incrocio delle linee. 2. Il rilevamento polare: misuri l'oggetto a 45° dalla prua e di nuovo quando è esattamente al traverso (90°). Il tratto percorso tra le due misure (percorso = velocità x tempo) è uguale alla distanza dall'oggetto quando è al traverso. Con il radar la posizione si ottiene anche da rilevamento e distanza su un solo oggetto.\nLa rotta (kurs) è l'angolo tra il nord e la prua, il rilevamento (azimut) è l'angolo tra il nord e l'oggetto. Entrambi si contano da 0° a 360° in senso orario.\nRotta dalla carta: appoggia una squadretta sulla linea di rotta dal punto di partenza al punto di arrivo, fai scorrere l'altra lungo la prima senza ruotarla finché il bordo passa per il centro della rosa più vicina, poi leggi l'angolo sul bordo della rosa. Per non sbagliare di 180°, immagina la prua al centro della rosa, rivolta dove navighi.\nLa rotta inversa è la rotta più o meno 180° (45° dà 225°).\nMetti una punta del compasso sul punto di partenza, l'altra su quello di arrivo. Non cambiare l'apertura e porta il compasso sulla scala delle latitudini lungo il bordo sinistro o destro della carta, circa all'altezza della rotta. Leggi miglia e cavi.\nNon misurare mai sulla scala delle longitudini, perché un primo di longitudine è più corto di un miglio.\n1 NM è 1852 m e corrisponde a 1 primo di latitudine, e 1 cavo è un decimo di miglio. Il percorso è velocità per tempo, e un nodo è un miglio all'ora.\nFaro: la voce riporta colore, caratteristica, periodo, altezza e portata, per esempio B C Bl(4) 10s 21m 15-10M. Si naviga nel settore bianco.\nSimboli: la linea ondulata viola-rossa (magenta) è un cavo, la linea tratteggiata magenta con una scritta (per es. Oil, Gas) una condotta (sopra è vietato ancorare). L'ancora nera verticale è una zona di ancoraggio, l'ancora barrata il divieto di ancoraggio, e l'ancora con la fiamma in un riquadro magenta tratteggiato una zona di ancoraggio per navi con merci pericolose. Il fondale si indica con le lettere M (fango), P (sabbia), Š (ghiaia), K (pietre), Šk (conchiglie), Hr (scoglio).\nIl settore in cui la luce non si vede è segnato con Pot (settore oscurato, zatamnjenje), e i settori rossi coprono secche e scogli.\nUna marina è una barca a vela in un cerchio, e la stazione dei piloti (peljarska stanica) un cerchio con una linea verticale. Le carte hanno anche i simboli per la capitaneria di porto (lučka kapetanija), la dogana, il distributore di carburante e la boa di ormeggio.",
		ref: "Argomento 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt: "Quali dispositivi elettronici (GPS, radar) usi e a cosa servono?",
		reworded: true,
		answer:
			"Il radar misura il rilevamento (azimut) e la distanza di un oggetto e funziona con la nebbia e al buio.\nL'ecoscandaglio lavora sull'eco di un impulso a ultrasuoni che rimbalza sul fondo.\nIl solcometro (log) misura la velocità attraverso l'acqua, il GPS la velocità sul fondo.\nIl GPS (GNSS) dà la posizione direttamente, ma devi saper calcolare il punto stimato (zbrojena pozicija) per quando il GPS si guasta: rotta, velocità e tempo dall'ultimo punto sicuro.\nLe carte elettroniche (ENC) si aggiornano come quelle di carta.",
		ref: "Argomento 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Cosa devi sapere sul sistema IALA A: segnali laterali (lateralne oznake) e cardinali (kardinalne oznake), pericolo isolato (usamljena opasnost), acque sicure (sigurne vode) e segnali speciali (posebne oznake)?",
		reworded: true,
		answer:
			"IALA regione A (Adriatico): il rosso è a sinistra, il verde a dritta, guardando dal mare verso il porto.\nLaterali: a sinistra rosso, cilindro, luce rossa. A dritta verde, cono con il vertice in alto, luce verde.\nCardinali: nero-gialli con due coni neri. N vertici in alto, S in basso, E base contro base, W vertice contro vertice. Passi dal lato che dà il nome al segnale. La luce è bianca e lampeggia veloce, e il numero dei lampi segue l'orologio: E 3, S 6 e un lampo lungo, W 9, N continua.\nPericolo isolato: nero-rosso, due sfere nere, luce bianca Fl(2).\nAcque sicure: strisce verticali rosse e bianche, sfera rossa.\nSegnali speciali: gialli, X gialla, luce gialla.\nNuovo pericolo: strisce blu e gialle, croce gialla.",
		ref: "Argomento 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Come riconosci una barca (brodica) dai suoi fanali (svjetla): è in navigazione (u plovidbi) e come la vedi?",
		reworded: true,
		answer:
			"Leggi i fanali in quest'ordine: 1. L'unità si muove? All'ancora (usidreno) ha solo un fanale bianco visibile per tutto l'orizzonte (kružno svjetlo), da 50 m due. 2. Come la vedi: quali fanali e da quale direzione. 3. Che tipo di unità è.\nIl fanale di testa d'albero (jarbolno svjetlo) è bianco e copre 225°, il fanale di poppa (krmeno svjetlo) è bianco e copre 135°, e i fanali laterali (bočna svjetla) coprono 112,5° ciascuno: a dritta verde, a sinistra rosso.\nDi prua vedi testa d'albero, rosso e verde. Dal lato di dritta (desni bok) testa d'albero e verde, dal lato sinistro (lijevi bok) testa d'albero e rosso, da poppa solo il fanale di poppa.\nVedi insieme entrambi i fanali laterali: l'unità viene proprio verso di te. Vedi solo il fanale bianco di poppa: la guardi da dietro.\nUna barca a motore più corta di 7 m e non più veloce di 7 kn può portare solo un fanale bianco visibile per tutto l'orizzonte (i laterali, se può). Un'unità a motore più corta di 12 m porta i laterali e un fanale bianco visibile per tutto l'orizzonte, da 12 a 50 m testa d'albero, laterali e fanale di poppa, e da 50 m in su due fanali di testa d'albero (quello di poppa più alto).\nUna barca a vela che naviga a vela porta i laterali e il fanale di poppa, senza testa d'albero. Sotto i 20 m può portare un fanale tricolore (trobojna svjetiljka) in testa d'albero. A scelta può aggiungere in testa d'albero un fanale rosso sopra uno verde visibili per tutto l'orizzonte, ma non insieme al tricolore.\nUn fanale giallo sopra quello di poppa significa che l'unità sta rimorchiando.\nFanali visibili per tutto l'orizzonte uno sopra l'altro, dall'alto in basso: due rossi unità che non può governare (nesposoban za manevar), rosso-bianco-rosso unità con manovrabilità limitata (ograničen manevriranjem), tre rossi unità condizionata dalla sua immersione (ograničen gazom), verde-bianco unità a strascico (koćar), rosso-bianco unità intenta alla pesca (ribar), bianco-rosso unità pilota (peljarski brod). Un'unità all'ancora ha a prua un fanale bianco visibile per tutto l'orizzonte e da 50 m un altro a poppa, più in basso. Un'unità incagliata (nasukano) porta i fanali di ancoraggio e due rossi visibili per tutto l'orizzonte in verticale.\nUn rimorchiatore porta due fanali di testa d'albero in verticale (tre se il rimorchio è più lungo di 200 m), i laterali, il fanale di poppa e un fanale giallo sopra quello di poppa.",
		ref: "Argomento 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Cosa significano i segnali diurni (dnevne oznake), palloni (kugle) e coni (stošci)?",
		reworded: true,
		answer:
			"Tutti i segnali diurni sono neri.\nI palloni contano le difficoltà: un pallone è l'ancora, due palloni in verticale significano unità che non può governare, tre palloni unità incagliata.\nPallone, segnale biconico (due coni uniti per le basi), pallone: manovrabilità limitata. Cilindro (valjak): condizionata dalla sua immersione.\nDue coni uniti per i vertici: pesca. Cono con il vertice in basso: barca a vela con il motore in funzione.\nSegnale biconico (due coni uniti per le basi) sul rimorchiatore e sul rimorchio: rimorchio più lungo di 200 m. Tre palloni (in testa d'albero e due ai lati): l'unità sta dragando mine. Un'unità pilota (peljarski brod) mostra di giorno la bandiera H (zastava H, bianco-rossa), secondo il regolamento croato sul pilotaggio, non secondo il COLREG.",
		ref: "Argomento 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Quali segnali sonori devi dare e quali valgono con visibilità ridotta (smanjena vidljivost)?",
		reworded: true,
		answer:
			"Un suono breve (kratki signal) dura circa 1 s, uno prolungato (dugi signal) da 4 a 6 s.\nQuando le unità si vedono: 1 suono breve significa «sto accostando a dritta», 2 brevi «sto accostando a sinistra», 3 brevi «vado indietro con le macchine», 5 o più brevi «non capisco le tue intenzioni, attenzione». Un suono prolungato segnala che arrivi da dietro una curva o un promontorio.\nCon visibilità ridotta il segnale si ripete almeno ogni 2 minuti: unità a motore in navigazione 1 suono prolungato, unità a motore ferma 2 prolungati, barca a vela, unità intenta alla pesca, rimorchiatore, unità che non può governare, con manovrabilità limitata o condizionata dalla sua immersione: un prolungato e 2 brevi.\nUn'unità all'ancora suona la campana per circa 5 s almeno una volta al minuto. Un'unità incagliata dà 3 colpi di campana, il suono della campana e di nuovo 3 colpi. Un'unità più corta di 12 m non deve dare questi segnali, ma deve dare un altro segnale sonoro efficace, al massimo ogni 2 minuti.\nSorpasso in un canale stretto: 2 prolungati e 1 breve significano «voglio sorpassarti dal tuo lato dritto», 2 prolungati e 2 brevi «dal tuo lato sinistro». L'assenso è prolungato, breve, prolungato, breve. Senza assenso non sorpassi.\nUn'unità pilota può dare 4 suoni brevi insieme al suo segnale.",
		ref: "Argomento 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Chi lascia libera la rotta a chi quando le unità si incontrano su rotte opposte (susret u protukursu), si incrociano (križanje kurseva) o si sorpassano (pretjecanje)?",
		reworded: true,
		answer:
			"Rotte opposte: entrambe le unità a motore accostano a dritta.\nRotte incrociate di due unità a motore: lascia libera la rotta (plovilo koje se uklanja) l'unità che ha l'altra sul proprio lato dritto. Accosta a dritta e passa a poppa dell'altra. L'unità con la precedenza (plovilo s prednošću) mantiene rotta e velocità.\nSorpasso: stai sorpassando quando ti avvicini da più di 22,5° a poppavia del traverso (poprečnica), e allora lasci sempre libera la rotta tu. Puoi passare da qualsiasi lato, ma non tagliare la sua rotta davanti alla prua.\nUn'unità che esce dal porto ha la precedenza su quella che entra. Entro 1 NM dall'ingresso del porto, però, le unità fino a 20 m cedono comunque il passo a quelle più grandi.\nOrdine di precedenza: unità che non può governare e con manovrabilità limitata, unità intenta alla pesca, barca a vela che naviga a vela, unità a motore. L'unità a motore lascia libera la rotta a tutte quelle che nell'elenco stanno sopra di lei.\nBarche a vela: se hanno il vento da lati diversi, lascia libera la rotta quella che ha il vento da sinistra. Se dallo stesso lato, la rotta la lascia quella sopravvento (privjetrina).\nSe l'unità che deve lasciare libera la rotta non lo fa, l'unità con la precedenza dà cinque suoni brevi. Se anche allora non succede nulla, può manovrare da sola, e quando la collisione non si può evitare solo con la manovra dell'altra, deve farlo. In quel caso non accosta a sinistra verso un'unità che ha sul lato sinistro.",
		correction:
			"La dimensione di un'unità da sola non dà la precedenza: vale l'ordine della risposta, e in un canale stretto non intralci una grande nave che può navigare solo nel canale.",
		ref: "Argomento 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt:
			"Come chiami i soccorsi, servizi SAR (ricerca e soccorso, traganje i spašavanje)?",
		answer:
			"Segnali visivi: razzo a paracadute rosso o fuoco a mano rosso, fumo arancione, fuoco acceso sulla barca che produce fumo denso, movimento lento delle braccia allargate dall'alto in basso, SOS con luce o suono, suono continuo con un apparecchio per segnali di nebbia, segnali esplosivi ogni minuto.\nRadio: MAYDAY tre volte sul canale 16, e con un apparecchio DSC premi prima DISTRESS.\nTelefono: MRCC Rijeka 195, inoltre 112 e canale VHF 16.\nL'MRCC Rijeka (centro di coordinamento del soccorso marittimo) guida ricerca e soccorso in mare. I centri secondari sono le capitanerie di porto (lučke kapetanije) di Pula (Pola), Rijeka (Fiume), Senj (Segna), Zadar (Zara), Šibenik (Sebenico), Split (Spalato), Ploče e Dubrovnik (Ragusa). Segnala pericolo e inquinamento con la posizione esatta e aspetta istruzioni.",
		ref: "Argomento 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali dotazioni di salvataggio hai sulla barca (brodica)?",
		reworded: true,
		answer:
			"Mezzi individuali: giubbotto di salvataggio, salvagente anulare, tuta di sopravvivenza, coperta isotermica. Mezzi collettivi: barca di salvataggio e zattera di salvataggio.\nIl giubbotto deve essere di tipo approvato e della misura giusta, uno per ogni persona a bordo. Nelle aree di navigazione (područja) II e I ci sono anche un fischietto e una luce, e lo stesso vale per una barca più veloce di 20 kn che naviga di notte.\nIl salvagente anulare serve dall'area III in poi.",
		ref: "Argomento 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Cosa fai in caso di incendio, via d'acqua, incaglio e persona in mare (čovjek u moru, MOB)?",
		reworded: true,
		answer:
			"Incendio: spegni subito con un estintore portatile, spegni il motore e chiudi carburante e gas, gira la barca in modo che il vento porti fiamme e fumo lontano dalle persone, dirigi il getto alla base delle fiamme. Non spegnere mai con acqua il carburante in fiamme e gli impianti elettrici. Se non ci riesci: giubbotti, segnali di soccorso (signali pogibelji), abbandono della barca su ordine di chi comanda (voditelj).\nVia d'acqua: svuota l'acqua con una pompa o un secchio e chiudi il buco (tappo, straccio, cuscino). Se non riesci a salvare la barca, toglila dal canale di navigazione e falla incagliare su un fondale adatto, badando prima di tutto alle persone.\nIncaglio: non andare subito a tutto gas indietro. Controlla prima il fondo, il danno e se entra acqua.\nPersona in mare (MOB): metti subito il timone dal lato della caduta e chiama gli altri, lancia il salvagente anulare, una persona indica sempre dove si trova la persona in mare, segna la posizione, riduci la velocità e torna indietro in cerchio. Avvicinati piano con la prua al vento e alle onde e, prima di tirare a bordo, metti il motore in folle (ler) o spegnilo. Se perdi di vista la persona, MAYDAY sul canale 16 o 195.",
		correction:
			"Persona in mare: se la perdi di vista o non riesci a recuperarla, comunica subito MAYDAY sul canale 16 o chiama il 195 (MRCC Rijeka).",
		ref: "Argomento 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Cosa devi sapere su venti e fenomeni meteorologici: ciclone, anticiclone, cumulonembo, bora (bura), scirocco (jugo), tramontana?",
		reworded: true,
		answer:
			"N tramontana, NE bora (bura), E levante (levanat), SE scirocco (jugo), S ostro (oštro), SW libeccio (lebić), W ponente, NW maestrale (maestral).\nUn vento prende il nome dalla direzione da cui soffia.\nBora (NE): fredda e secca, soffia da terra all'improvviso e a raffiche (refule), può raggiungere la forza di un uragano ed è il vento più pericoloso dell'Adriatico. La annuncia un cappello di nubi bianche sui monti della costa, aria secca e limpida e pressione in aumento. Con la bora il livello del mare è più basso (bassa marea). Appena vedi i segnali, vai subito nel riparo più vicino.\nScirocco (SE): caldo e umido, soffia dal mare in modo uniforme, aumenta gradualmente e solleva onde grandi e lunghe, con nubi e pioggia. Lo annunciano pressione in calo, foschia a sud-est e sempre più nubi. Con lo scirocco il livello del mare è più alto (alta marea).\nMaestrale (NW): un gradevole vento estivo, comincia prima di mezzogiorno, è più forte nel primo pomeriggio e cala verso il tramonto. Un maestrale regolare significa bel tempo stabile. Di notte lo sostituisce un debole borino (burin) da terra.\nLa nevera è una tempesta estiva breve e forte da ovest, con temporale. La porta un cumulonembo. Appena vedi nubi alte e scure a ovest, vai nel porto o nella baia più vicina. Il libeccio (SW) rende agitati i porti aperti verso sud-ovest.\nL'anticiclone è alta pressione e bel tempo. Il ciclone è bassa pressione e brutto tempo, e il vento gira in senso antiorario. Un calo improvviso di pressione significa maltempo.\nÈ nebbia quando la visibilità è sotto 1 km, foschia da 1 a 10 km.\nLe maree nascono dall'attrazione della Luna e del Sole, e nell'Adriatico la differenza arriva a circa 1 m.\nPrevisioni: DHMZ (servizio meteorologico e idrologico croato) e PMC Split (centro meteorologico marino di Split). Prima di salpare chiedi alla capitaneria di porto (lučka kapetanija) o su meteo.hr, e in mare ascolta Rijeka radio, Split radio e Dubrovnik radio sul VHF. Anche sul canale 67 un bollettino registrato per l'Adriatico centrale si ripete di continuo (i manuali più vecchi indicano ogni dieci minuti circa).",
		ref: "Argomento 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa prevedono le disposizioni nei porti e qual è il regime giuridico (pravni režim)?",
		reworded: true,
		answer:
			"L'ordine nel porto lo fa rispettare l'ente che gestisce il porto (autorità portuale, concessionario), e la vigilanza spetta alla capitaneria di porto (lučka kapetanija).\nIn porto è vietato: fare il bagno, nuotare e immergersi (senza eccezioni, lo stesso vale negli accessi ai porti e nei canali di navigazione), saldare e accendere fuochi, ormeggiarsi a impianti per la sicurezza della navigazione e a dispositivi non adatti all'ormeggio, e tenere l'elica in funzione tranne che per la manovra necessaria (NN 72/21, artt. 45 e 49).\nLa navigazione in planata è consentita solo oltre 300 m dalla costa (NN 52/25, art. 50).\nBuona prassi: fai rifornimento di carburante solo dopo lo sbarco delle persone a bordo e falle imbarcare quando il rifornimento è finito.\nLe unità fino a 20 m lasciano libera la rotta a quelle più grandi in porto ed entro 1 NM dall'ingresso del porto.\nFino a 300 m dalla costa e nei canali stretti al massimo 8 kn (NN 52/25).\nIl regime giuridico (immagine) riguarda con ogni probabilità gli spazi marittimi del Codice marittimo croato (Pomorski zakonik). Non sono nel programma ufficiale dell'esame per la B, ma è bene conoscerli:\nLe acque interne sono porti, baie e il mare tra la linea di bassa marea e la linea di base retta. Il mare territoriale è una fascia larga 12 NM dalla linea di base. In entrambi la Croazia ha la sovranità.\nUn'unità straniera può attraversare il mare territoriale con passaggio inoffensivo, per la via abituale più breve, senza interruzioni né ritardi. Fermarsi e ancorarsi può solo per la normale navigazione, per forza maggiore, per difficoltà in mare o per aiutare altri.\nLa zona economica (gospodarski pojas) è il mare dal limite esterno del mare territoriale verso il largo, e la piattaforma continentale (epikontinentalni pojas) è il fondale marino e il sottosuolo oltre il mare territoriale. In esse la Croazia ha diritti sovrani e giurisdizione.",
		ref: "Argomento 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Quali regole valgono per la navigazione vicino alla costa, vicino a chi nuota o si immerge e per le moto d'acqua (skuter)?",
		reworded: true,
		answer:
			"Distanza minima dalla costa: unità più corta di 15 m 50 m, da 15 a 30 m 150 m, da 30 m in su 300 m. Più vicino puoi andare solo entrando in un porto, in una zona di ancoraggio o per attraccare, e allora devi rallentare tanto da poter svoltare o fermarti in fretta.\nPlanata solo oltre 300 m dalla costa. Fino a 300 m dalla costa al massimo 8 kn.\nChi nuota e zona balneare: chi nuota sta dentro la recinzione della zona balneare, e su una spiaggia naturale al massimo a 100 m dalla costa. Non ancorare a meno di 150 m dalla costa di una spiaggia naturale, e dalla recinzione di una zona balneare attrezzata un'unità più corta di 15 m tiene 50 m. In porti, accessi ai porti e canali di navigazione bagno, nuoto e immersioni sono vietati (NN 72/21, art. 49).\nChi si immerge, in superficie, trascina una boa gialla o arancione di almeno 30 cm (NN 72/21, art. 51). Il punto dell'immersione si segna con una boa arancione o rossa, di almeno 30 cm, o con una bandiera subacquea (arancione con diagonale bianca o bandiera A; NN 47/99, art. 4). Rallenta e tieni almeno 50 m dal segnale, perché sotto c'è qualcuno in immersione.\nLa moto d'acqua è consentita solo nell'area IIIc, e chi la usa porta giubbotto di salvataggio e casco, più il cordino di sicurezza da polso.",
		correction:
			"Oggi vale NN 52/25: la distanza dalla costa dipende dalla lunghezza dell'unità.",
		ref: "Argomento 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa devi sapere su bandiera nazionale, iscrizione dell'unità (upis), registrazione, visite (pregledi), contrassegni, nome e dotazioni?",
		reworded: true,
		answer:
			"L'iscrizione è obbligatoria per una barca (brodica) più lunga di 2,5 m o con motore oltre 5 kW. La capitaneria di porto (kapetanija) rilascia il certificato di iscrizione (upisni list), e questo e il certificato di competenza (uvjerenje) per skipper (voditelj brodice) devono sempre essere a bordo.\nContrassegno: ST 123456 per una barca per uso personale, 123456 ST per una barca per uso commerciale, RH 123456 ST per una barca per servizio pubblico. Un motore oltre 15 kW richiede una polizza di assicurazione obbligatoria.\nVisite: iniziale (osnovni pregled) prima dell'iscrizione, periodica (redovni pregled: le barche per uso commerciale e per servizio pubblico ogni 2 anni, e a secco ogni 4 anni; quelle per uso personale più lunghe di 7 m o oltre 15 kW ogni 5 anni, se hanno almeno una di queste cose: un WC, una cucina chiusa con apparecchio a gas installato, un allestimento per soggiorni di più giorni in mare, un motore installato sotto coperta o un serbatoio di benzina installato), occasionale (izvanredni pregled) dopo un incidente, una riparazione importante o una modifica, quando si passa dall'uso personale a quello commerciale, quando cambia l'area di navigazione, quando c'è un dubbio fondato sull'idoneità alla navigazione e quando la visita periodica è rinviata. Le barche con più di 20 anni vanno alla visita periodica a secco.\nLa dotazione dipende dall'uso e dall'area di navigazione: un'ancora con cima o catena, 3 cime d'ormeggio lunghe quanto la barca e non meno di 5 m, una cima di rimorchio lunga 4 volte la barca, una torcia impermeabile, un giubbotto di salvataggio per ogni persona.\nBandiera: una barca croata espone la bandiera della Repubblica di Croazia sull'asta di poppa (una barca a vela sul picco o all'altezza della punta del picco). È obbligatorio esporla di giorno, dall'alba al tramonto: in porto e in zona di ancoraggio, nelle acque interne e nel mare territoriale e quando entri in contatto con altre unità. Il Codice marittimo croato (Pomorski zakonik) punisce chi non la espone.\nUna barca straniera nelle nostre acque espone la bandiera del proprio Stato e quella croata, tranne nel passaggio inoffensivo. L'uso è: la propria a poppa, quella croata a prua in un punto elevato.\nBandiere di segnalazione: una bandiera A (Alfa) rigida (almeno 1 m) su un'unità impegnata in lavori subacquei, la H (Hotel) su un'unità pilota. Con le bandiere del Codice internazionale dei segnali la barca si pavesa nelle occasioni di festa.",
		correction:
			"Oggi vale: la visita iniziale si fa solo prima dell'iscrizione nel registro, e il passaggio dall'uso personale a quello commerciale o un cambio di area di navigazione richiede una visita occasionale (NN 13/20, Allegato 12, punti 4.1 e 4.3).",
		ref: "Argomento 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Cosa devi sapere su tipi di barca (brodica), stabilità, pescaggio (gaz), manovre e ancoraggio (sidrenje)?",
		reworded: true,
		answer:
			"Tipi: la pasara ha uno specchio di poppa, la gajeta è larga con prua e poppa a punta, il guc è una gajeta più stretta, il leut ha un rostro in evidenza a prua, la batana ha il fondo piatto e la poppa piatta.\nLe dimensioni sono lunghezza, larghezza, altezza e pescaggio. È stabile una barca che torna da sola in posizione dritta. Tieni il carico in basso, distribuito in modo uniforme e fissato.\nManovre: un'elica destrorsa, in marcia indietro, porta la poppa a sinistra (ulijevo), perciò è più facile attraccare con il fianco sinistro (lijevi bok). In marcia indietro il timone non funziona quasi. Avvicinati piano, con la prua al vento o alla corrente, e per l'ormeggio di fianco (vez bokom) usa la cima di prua, quella di poppa e lo spring (špring).\nAncoraggio: catena o cima 3 o 4 volte la profondità con bel tempo, di più se c'è vento o resti per la notte. Il miglior fondale è fango e sabbia.\nPeso dell'ancora secondo il Regolamento (Pravilnik), principale e ausiliaria: 5 m 7 e 4 kg, 6 m 8 e 4 kg, 7 m 9 e 4 kg, 8 m 10 e 5 kg, 10 m 13 e 6 kg. Un'ancora tradizionale deve essere 25% più pesante.\nMaltempo: giubbotti per tutti, fissa il carico, chiudi le aperture, riduci la velocità. Prendi le onde obliquamente sulla prua, mai perpendicolarmente, ed evita le onde sul fianco. Ai segnali della bora vai subito al riparo.",
		correction:
			"Il peso dell'ancora non segue la regola 1 kg per metro di barca: secondo la tabella del Regolamento (Pravilnik, NN 13/20) una barca di 7 m richiede un'ancora principale da 9 kg.",
		ref: "Argomento 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Cosa devi sapere su motori, impianti di bordo e batterie (akumulatori)?",
		reworded: true,
		answer:
			"Motori: entrobordo o fuoribordo, a benzina (Otto) o diesel, a due tempi o a quattro tempi.\nLa batteria fornisce corrente continua. Un elemento ha 2 V, sei elementi danno 12 V. Il collegamento in serie somma la tensione, quello in parallelo la capacità. L'elettrolito sta circa 1 cm sopra le piastre e si rabbocca con acqua distillata. La carica produce gas esplosivo, quindi ventila e niente scintille. Oltre a quelle al piombo esistono le batterie d'acciaio, quelle secche sigillate e quelle al gel.\nGli impianti di bordo sono tutte le linee di tubi e cavi elettrici: linee elettriche, alimentazione del carburante, linee dell'olio, acqua di raffreddamento del motore, acqua potabile e sanitaria e le tubazioni dei serbatoi delle acque reflue e della sentina. Il pavimento nel vano motore deve essere di lamiera antiscivolo, e ogni macchia di olio o carburante la asciughi subito.\nProtezione del mare: olio, carburante e rifiuti non vanno in mare (MARPOL, Convenzione internazionale per la prevenzione dell'inquinamento causato da navi). Un contenitore per l'olio esausto è obbligatorio, e le acque reflue vanno in un serbatoio e si svuotano in porto.",
		correction:
			"Per le barche (brodice) vale questo: il Regolamento (Pravilnik, NN 13/20) vieta lo scarico di olio, acque reflue sanitarie e rifiuti a qualsiasi distanza. La MARPOL consente solo rifiuti alimentari triturati a 12 NM o più.",
		ref: "Argomento 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Come lavori con l'apparato VHF e il DSC: identificazione, potenza di trasmissione, canali 16 e 70?",
		reworded: true,
		answer:
			"Una stazione ha un ricetrasmettitore, un microtelefono, un'antenna e l'alimentazione (corrente continua). La potenza è al massimo 25 W e l'apparato deve poter passare a 1 W. Gli apparati portatili hanno da 1 a 5 W.\nLo spettro va da 156 a 174 MHz, canali da 1 a 28 e da 60 a 88. Il canale 16 è per soccorso, sicurezza e chiamata, e il canale 70 è solo per il DSC e non per la voce. La Croazia è area marittima A1 (područje A1) del GMDSS: la portata di una stazione radio costiera VHF con cui è possibile un allarme DSC permanente. Una chiamata DSC porta un MMSI di nove cifre, le prime tre sono lo Stato (238 per la Croazia). L'indicativo di chiamata (pozivni znak) di una barca è 9A e quattro cifre, per esempio 9A2817.\nUna chiamata sul 16 dura al massimo un minuto, poi si passa a un canale di lavoro. Ascolta la capitaneria sul 10, le marine sul 17, le autorità portuali sul 09, i piloti sul 12.\nSimplex: trasmissione e ricezione sulla stessa frequenza, parla prima una parte e poi l'altra, e passi la parola con OVER (prijem). Da nave a nave è sempre simplex. Duplex: due frequenze, parli come al telefono, per il collegamento con una stazione radio costiera (per esempio canale 23 Split radio).\nQuale chiamata: MAYDAY quando persone o unità sono in pericolo di vita immediato. PAN PAN quando il problema è serio ma senza pericolo immediato per la vita (guasto al motore, ferita). SECURITE quando avvisi di un pericolo per la navigazione. MAYDAY RELAY quando segnali il pericolo di altri e l'unità in difficoltà non può farlo da sola. Una chiamata di routine per tutto il resto.\nCompita le lettere con l'alfabeto fonetico internazionale (međunarodna tablica sricanja): Alfa, Bravo, Charlie...",
		ref: "Argomento 21",
		source: "qa-doc-question",
	},
];

export default studyCards;
