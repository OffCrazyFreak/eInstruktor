import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: practical tasks and topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Tipi di motore (a due tempi e a quattro tempi, benzina e diesel, spiega le differenze)",
		answer:
			"Per posizione: motore entrobordo (ugrađeni) e fuoribordo (vanbrodski). Per funzionamento: a due tempi e a quattro tempi.\nMotore a benzina (ciclo Otto): la miscela di aria e carburante la prepara il carburatore o l'iniezione, e la accende la scintilla della candela. Diesel: aspira solo aria, la comprime fino a scaldarla, e l'iniettore spruzza il carburante che si accende da solo. Il diesel non ha candela né carburatore.\nIl quattro tempi ha quattro tempi e due giri dell'albero per ciclo, e ha le valvole. Il due tempi ha due tempi e un giro, e non ha valvole ma luci nel cilindro.",
		ref: "Esercizio 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "Quali sono i tempi di un motore a quattro tempi?",
		reworded: true,
		answer:
			"1. Aspirazione (usis): il pistone scende, la valvola di aspirazione è aperta ed entra la miscela (nel diesel l'aria).\n2. Compressione (kompresija): le due valvole sono chiuse, il pistone sale e comprime.\n3. Espansione (ekspanzija, tempo motore): la miscela brucia e i gas spingono il pistone in basso. Solo questo tempo produce potenza.\n4. Scarico (ispuh): la valvola di scarico si apre, il pistone sale e spinge fuori i gas.",
		ref: "Esercizio 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Come si lubrifica il motore?",
		reworded: true,
		answer:
			"Due tempi a benzina: l'olio va nel carburante come miscela, il rapporto è scritto nel manuale del costruttore.\nQuattro tempi: l'olio è nel carter, la pompa dell'olio lo spinge nei canali e il livello lo controlli con l'astina.\nSe la pressione dell'olio cala di colpo, spegni subito il motore.",
		ref: "Esercizio 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Chi lascia libera la rotta a chi quando si incontrano una barca a vela e un rimorchiatore, e nei casi di sottovento, sopravvento e lato dritto?",
		reworded: true,
		answer:
			"Un rimorchiatore (tegljač) con manovrabilità limitata (fanali rosso, bianco, rosso) ha la precedenza su una barca a vela, che gli lascia libera la rotta.\nDue barche a vela: se hanno il vento da lati diversi, lascia libera la rotta quella che ha il vento da sinistra. Se hanno il vento dallo stesso lato, la rotta la lascia quella sopravvento (privjetrina, più vicina al vento). Il lato del vento lo stabilisci dalla randa: il vento arriva dal lato opposto a quello su cui si trova la randa.\nRotte incrociate di due unità a motore: lascia libera la rotta l'unità che ha l'altra sul lato dritto. Rotte opposte: entrambe accostano a dritta.\nUn'unità che esce dal porto ha la precedenza su quella che entra. Entro 1 NM dall'ingresso del porto, però, le unità fino a 20 m si scostano comunque davanti a quelle più grandi.",
		ref: "Esercizio 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Come spegni un incendio nei diversi tipi di fuoco?",
		reworded: true,
		answer:
			"Spegni subito, prima con un estintore portatile. Gli estintori sono a polvere, schiuma o CO2, e per una barca piccola di solito il migliore è a polvere. Un mezzo di fortuna è la sabbia, una coperta o un panno bagnato con cui copri la fiamma. Sull'estintore è scritto per quali tipi di fuoco è adatto e fino a quando vale.\nSe brucia carburante o olio, non usare l'acqua, perché la sparge. Gli impianti elettrici non spegnerli con l'acqua finché sono sotto tensione.\nDirigi il getto alla base della fiamma. Se brucia il vano motore, non aprire il portello del tutto, perché fai entrare aria.",
		ref: "Esercizio 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali dotazioni devi avere su una barca lunga 7 m e più?",
		reworded: true,
		answer:
			"Il regolamento attuale (NN 13/20 e NN 52/20) non divide le dotazioni per lunghezza, ma per zona di navigazione. Una barca di 7 m porta le stesse cose di una più corta nella stessa zona. La lunghezza cambia il peso dell'ancora (per 7 m principale 9 kg, ausiliaria 4 kg), la cima da rimorchio (4 lunghezze della barca) e la bitta (oltre i 6 m anche a poppa).\nOvunque: ancora con cima o catena, 3 cime d'ormeggio lunghe quanto la barca e non meno di 5 m, cima da rimorchio, torcia impermeabile, fiammiferi o accendino, secchio con cima, contenitore per i rifiuti, luci di navigazione di notte, giubbotto di salvataggio per ogni persona e, con il motore entrobordo, contenitore per l'olio esausto e materiale assorbente. Una barca con alloggio ha bisogno di un estintore da almeno 1 kg di polvere, 3 kg di CO2 o 1,8 l di schiuma, e una barca aperta con motore fuoribordo a benzina da più di 25 kW sullo specchio di poppa e serbatoio portatile all'aperto di un estintore da almeno 2 kg di polvere, 5 kg di CO2 o 1,8 l di schiuma, in tutte le zone.\nPer la zona III (fino a 12 NM, la tua categoria B) in più: cassetta di pronto soccorso, riflettore radar (in III, II e I sempre; se la barca supera i 20 kn già da IIIc), ancora di scorta, mezzo sonoro, governo di emergenza (barca a vela o un motore entrobordo), salvagente anulare, GNSS, bussola illuminata, binocolo, carte aggiornate, strumenti per lavorare sulla carta, Portolano per piccole imbarcazioni (Peljar za male brodove) ed elenco delle luci e dei segnali da nebbia.\nChe cosa cambia ancora intorno ai 7 m: la categoria A permette di condurre solo una barca fino a 7 m e 15 kW, e una barca per uso personale più lunga di 7 m o più potente di 15 kW ha un controllo periodico (redovni pregled) ogni 5 anni se ha almeno una di queste cose: servizio igienico, cucina chiusa con apparecchio a gas fisso, allestimento per soggiornare più giorni in mare, motore installato sottocoperta o serbatoio di benzina fisso.",
		ref: "Esercizio 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt: "Quali strumenti hai sul cruscotto e che cosa indicano?",
		reworded: true,
		answer:
			"Il manometro indica la pressione dell'olio. Il termometro la temperatura del liquido di raffreddamento (e dell'olio). Il contagiri i giri al minuto. Il voltmetro la tensione della batteria e della carica. L'amperometro l'intensità della corrente di carica o di consumo. L'indicatore del livello del carburante quanto carburante c'è.\nIl motore lo controlli anche con l'udito (cambio di suono), con la vista (fumo, getto di controllo, kontrolni mlaz) e con il tatto sull'acqua in uscita.\nNormale è circa da 60 a 80 °C e una pressione dell'olio intorno a 3 bar, secondo il motore.",
		ref: "Esercizio 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "Che cosa fai quando il motore si surriscalda?",
		answer:
			"Porta l'acceleratore al minimo (prazni hod), controlla la temperatura e verifica la presa a mare: la valvola dell'acqua di mare è aperta e, sul fuoribordo, c'è il getto di controllo (kontrolni mlaz) sul lato del cofano motore?\nSe l'acqua non esce (nessun getto) o la temperatura continua a salire, spegni il motore e cerca la causa. Spesso è una girante (impeler) consumata o una presa a mare intasata (sacchetto, alghe).\nNon spegnere il motore finché esce il getto d'acqua, perché il raffreddamento funziona ancora. Se la pressione dell'olio cala di colpo, spegni subito il motore.",
		ref: "Esercizio 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Come si vedono i fanali di una barca da prua e di lato, in tutte le combinazioni?",
		reworded: true,
		answer:
			"Il fanale di testa d'albero (jarbolno svjetlo) è bianco e illumina 225°, il fanale di poppa (krmeno svjetlo) è bianco e illumina 135°, i fanali laterali (bočna svjetla) illuminano 112,5° ciascuno: a dritta verde, a sinistra rosso.\nDi prua vedi il fanale di testa d'albero, il rosso e il verde. Dal lato dritto (desni bok) vedi quello di testa d'albero e il verde, dal lato sinistro (lijevi bok) quello di testa d'albero e il rosso, da poppa solo il fanale di poppa.\nSe vedi insieme entrambi i fanali laterali, l'unità viene proprio verso di te. Se vedi solo il fanale bianco di poppa, la guardi da dietro.\nUna barca a motore (brodica) più corta di 7 m e non più veloce di 7 kn può portare solo un fanale bianco a 360° (kružno svjetlo), con i fanali laterali se possibile. Un'unità a motore più corta di 12 m porta i fanali laterali e un fanale bianco a 360°; da 12 a 50 m il fanale di testa d'albero, i laterali e quello di poppa; da 50 m in su due fanali di testa d'albero (quello di poppa più alto).\nUna barca che naviga a vela porta i fanali laterali e quello di poppa, senza fanale di testa d'albero. Sotto i 20 m può usare un fanale tricolore (trobojna svjetiljka) in testa d'albero. Se vuole, può aggiungere in testa d'albero un fanale a 360° rosso sopra uno verde, ma non insieme al fanale tricolore.\nUn fanale giallo (žuto svjetlo) sopra quello di poppa significa che l'unità sta rimorchiando qualcosa.\nFanali a 360° uno sopra l'altro, dall'alto in basso: due rossi: unità che non può governare (nesposoban za manevar); rosso-bianco-rosso: unità con manovrabilità limitata (ograničen manevriranjem); tre rossi: unità condizionata dalla sua immersione (ograničen gazom); verde-bianco: unità intenta alla pesca a strascico (koćar); rosso-bianco: unità intenta alla pesca (ribar); bianco-rosso: unità pilota (peljar). Un'unità all'ancora (usidreno) porta a prua un fanale bianco a 360° e, da 50 m in su, un secondo a poppa, più in basso. Un'unità incagliata (nasukano) porta i fanali di ancoraggio (svjetla sidrenja) e due fanali rossi a 360° in linea verticale.\nUn rimorchiatore (tegljač) porta due fanali di testa d'albero in linea verticale (tre se il rimorchio è più lungo di 200 m), i fanali laterali, quello di poppa e un fanale giallo sopra quello di poppa.",
		ref: "Esercizio 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Leggi la posizione dell'unità",
		answer:
			"La posizione è fatta di due numeri: prima la latitudine (geografska širina, N), poi la longitudine (dužina, E), per esempio 43° 25,6' N, 16° 38,7' E. Un grado ha 60 primi, e i primi li scrivi con un decimale.\nLa scala delle latitudini è accanto al bordo sinistro e destro della carta, la scala delle longitudini accanto al bordo superiore e inferiore.",
		ref: "Esercizio 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Leggi la rotta dell'unità",
		answer:
			"La rotta (kurs) è l'angolo tra il nord e la prua, il rilevamento (azimut) è l'angolo tra il nord e un oggetto. Entrambi si contano da 0° a 360° in senso orario.\nRotta dalla carta: appoggia una squadretta sulla linea di rotta dal punto di partenza a quello di arrivo, fai scorrere l'altra senza ruotarla finché il bordo passa per il centro della rosa più vicina, poi leggi l'angolo sul bordo della rosa. Per non sbagliare di 180°, immagina la prua al centro della rosa, rivolta verso dove navighi.\nLa rotta inversa (povratni kurs) è la rotta più o meno 180° (45° dà 225°).",
		ref: "Esercizio 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Misura la distanza",
		answer:
			"Metti una punta del compasso sul punto di partenza e l'altra su quello di arrivo. Non cambiare l'apertura e riporta il compasso sulla scala delle latitudini accanto al bordo sinistro o destro della carta, più o meno all'altezza della rotta. Leggi le miglia e i cavi (kabel).\nNon misurare mai sulla scala delle longitudini, perché un primo di longitudine è più corto di un miglio.\n1 NM è 1852 m ed è uguale a 1 primo di latitudine, e 1 cavo è un decimo di miglio. Lo spazio percorso è velocità per tempo, e il nodo (kn) è un miglio all'ora.",
		ref: "Esercizio 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Leggi la sigla di una luce",
		answer:
			"L'ordine della sigla è colore, caratteristica, periodo (s), altezza (m) e portata (M). Colori: B bijelo (bianco), C crveno (rosso), Z zeleno (verde), Ž žuto (giallo).\nFl (Bl) luce lampeggiante, Oc (Pk) luce intermittente, Iso (Izo) luce isofase (luce e buio di uguale durata), LFl (DBl) lampo lungo di almeno 2 s, Q (K) luce scintillante e VQ (VK) luce scintillante rapida.\nEsempio: B C Bl(4) 10s 21m 15-10M significa luce bianca e rossa, gruppi di quattro lampi ogni 10 s, a 21 m sul mare, la bianca si vede a 15 miglia e la rossa a 10 miglia.\nSettori: naviga nel bianco. Il settore rosso copre secche e scogli, quindi allontanati da lì finché rivedi il bianco. Pot è il settore oscurato (zatamnjenje), in cui la luce non si vede.",
		ref: "Esercizio 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Dove possono ancorare le navi con carico pericoloso e come è segnalato?",
		reworded: true,
		answer:
			"Sulla carta l'ancoraggio per navi con carico pericoloso è indicato da un'ancora in un riquadro tratteggiato. L'ancora nera verticale è l'ancoraggio per tutte le altre navi, e l'ancora barrata il divieto di ancoraggio.\nSulla riva, a ciascuna estremità di un cavo o di una condotta sottomarina, c'è un pannello bianco con un'ancora nera capovolta: non dare fondo all'ancora. Sopra cavi e condotte l'ancoraggio è vietato, e non ancorare nemmeno nei canali navigabili (plovni put).\nGli ancoraggi per navi con carico pericoloso sono elencati anche nel Portolano (Peljar). Per una barca vicino a un tale ancoraggio la norma non dà regole speciali, quindi ancori come al solito: da 3 a 4 volte la profondità di catena con bel tempo.",
		ref: "Esercizio 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt: "Com'è il sistema cardinale dei segnali e che lampi hanno?",
		reworded: true,
		answer:
			"Un segnale cardinale (kardinalna oznaka) sta vicino a un pericolo e dice da che parte è l'acqua sicura. Il nome è il lato del passaggio: passi a nord del segnale nord.\nNord: due coni con i vertici in alto, nero sopra giallo, luce bianca scintillante continua (Q o VQ).\nEst: due coni base contro base, nero, fascia gialla, nero, 3 lampi (VQ(3) 5s o Q(3) 10s).\nSud: due coni con i vertici in basso, giallo sopra nero, 6 lampi e un lampo lungo (VQ(6)+LFl 10s o Q(6)+LFl 15s).\nOvest: due coni vertice contro vertice, giallo, fascia nera, giallo, 9 lampi (VQ(9) 10s o Q(9) 15s).\nI vertici dei coni indicano dove c'è il nero. Il numero dei lampi segue il quadrante dell'orologio: 3, 6, 9, e il nord è 12.",
		ref: "Esercizio 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt: "Come sono scirocco, bora e maestrale e come li riconosci?",
		reworded: true,
		answer:
			"Bora (bura, NE): fredda e secca, soffia da terra all'improvviso e a raffiche (refule), può raggiungere la forza di uragano ed è il vento più pericoloso dell'Adriatico. La annunciano un cappello bianco di nubi sui monti della costa, aria secca e trasparente e pressione in aumento. Appena vedi i segni, vai subito al riparo più vicino.\nScirocco (jugo, SE): caldo e umido, soffia dal mare in modo uniforme, rinforza gradualmente e alza onde grandi e lunghe, con nubi e pioggia. Lo annunciano pressione in calo, foschia (sumaglica) a sud-est e sempre più nubi.\nMaestrale (maestral, NW): vento estivo piacevole, comincia prima di mezzogiorno, è più forte nel primo pomeriggio e cala verso il tramonto. Un maestrale regolare significa bel tempo stabile. Di notte lo sostituisce il debole borino (burin) da terra.\nLivello del mare: con la bora è più basso (bassa marea, oseka), con lo scirocco più alto (alta marea, plima).",
		ref: "Esercizio 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Come affronti le onde laterali quando entri in un porto o in una marina?",
		reworded: true,
		answer:
			"Anche entrando in porto non lasciare che vento e onde colpiscano il fianco, perché un'onda al traverso inclina e rovescia più facilmente una barca piccola. Prendile di sbieco sulla prua (mai perpendicolari).\nSe l'ingresso è di lato rispetto alle onde, non andare dritto ma a zigzag (cik-cak, bordižanje), in modo da prendere sempre le onde di sbieco.\nIn porto entri ed esci alla minima velocità sicura e fai attenzione alle cime che galleggiano, perché possono impigliarsi nell'elica. Se resti senza motore, un'ancora galleggiante (zavlačno sidro) tiene la prua verso le onde.\nConsiglio pratico, non materia d'esame: prepara parabordi (bokobrani) e cime prima dell'ingresso, aspetta la calma tra una serie di onde più grandi e mantieni abbastanza velocità perché la barca risponda al timone.",
		ref: "Esercizio 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Fai una gassa d'amante (pašnjak) e un nodo di ancorotto (sidreni uzao)",
		answer:
			"La gassa d'amante è un occhio fisso all'estremità della cima che non si stringe, per ormeggiare a una bitta e per recuperare una persona.\nLa fai così: sulla parte dormiente (stojeći dio) fai un piccolo occhio, passa l'estremità libera (slobodni kraj) nell'occhio dal basso, gira intorno alla parte dormiente da dietro e rimettila nello stesso occhio, poi stringi. Aiuto per ricordare: il coniglio esce dalla tana, gira intorno all'albero e rientra nella tana.\nIl nodo di ancorotto lega una cima all'anello dell'ancora o al grillo (škopac) della catena:\n1. Passa l'estremità libera due volte nell'anello dell'ancora o nel grillo della catena. Lascia il secondo giro un po' lento.\n2. Porta l'estremità sopra la parte dormiente e infilala sotto entrambi i giri. È il primo mezzo collo (polu-uzao).\n3. Gira ancora una volta l'estremità intorno alla parte dormiente e infilala nell'occhio che hai appena fatto. È il secondo mezzo collo.\n4. Stringi e lega l'estremità con una cimetta sottile alla parte dormiente, perché non sleghi l'ancora ogni giorno.\nEsercita entrambi i nodi su una cima vera finché i movimenti non ti entrano nelle mani.",
		ref: "Esercizio 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Compita il tuo nome",
		answer:
			"Quando il collegamento è cattivo o la parola è difficile, sostituisci ogni lettera con la parola della tabella internazionale. Mai con parole inventate.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nLe lettere Č, Ć, Đ, Š e Ž non ci sono nella tabella: compita la lettera di base e, se serve, di' che ha il segno diacritico (kvačica). Cifre: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (le domande spesso scrivono solo la prima parte, per esempio nada, una, biso).\nEsempio: Galeb è Golf, Alfa, Lima, Echo, Bravo. Parla piano e in modo chiaro.",
		ref: "Esercizio 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Invia un messaggio SECURITE",
		answer:
			"SECURITE è un avviso di pericolo per la navigazione, per esempio un tronco galleggiante o una luce spenta.\nL'annuncio va sul canale 16: SECURITE tre volte, a tutte le stazioni tre volte, THIS IS e tre volte il nome della barca, poi dici su quale canale di lavoro dai l'informazione.\nL'informazione vera e propria la dai su quel canale di lavoro: che cosa hai notato, dove (posizione) e quando, poi OUT.",
		ref: "Esercizio 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Quali sono le parti di una stazione radio?",
		reworded: true,
		answer:
			"Una stazione VHF di bordo ha quattro parti: il ricetrasmettitore (riceve e trasmette), il microtelefono (cuffia, microfono e tasto di trasmissione), l'antenna e la fonte di alimentazione (corrente continua, di solito una batteria da 12 V).\nI comandi principali: Volume (accende l'apparato e cambia il volume), Squelch (toglie il rumore, giralo solo finché il rumore sparisce), Dual watch (ascolti il canale 16 e un altro), il tasto rosso 16, il tasto 1/25 W per la potenza e il PTT sul microfono.\nL'antenna è a stilo e trasmette e riceve in tutte le direzioni. Mettila il più in alto possibile, e la stazione a portata di mano dal posto di guida. La prova di funzionamento non si fa mai sul canale 16.\nPer la stazione serve la licenza per la stazione radio dell'unità (rilasciata dall'HAKOM, autorità croata di regolamentazione delle industrie di rete) e il registro di stazione (radio dnevnik), che prima del primo uso viene vidimato dalla capitaneria di porto (lučka kapetanija).",
		ref: "Esercizio 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Quali canali usano le ORM (stazioni radio costiere), le marine e le capitanerie di porto e quando sono in servizio?",
		reworded: true,
		answer:
			"Le stazioni radio costiere (Rijeka radio, Split radio, Dubrovnik radio) ascoltano il canale 16 di continuo. Split radio trasmette gli avvisi radio e le previsioni sui canali 07, 21, 23, 28, 81 e 84 quattro volte al giorno, alle 05:45, 12:45, 19:45 e 00:45 UTC (l'ora locale è un'ora più tardi in inverno e due ore più tardi in estate). Il bollettino registrato per l'Adriatico centrale si ripete di continuo sul canale 67, in croato, inglese, tedesco e italiano (i manuali più vecchi indicano ogni dieci minuti circa).\nCapitaneria di porto (lučka kapetanija): canale 10, di continuo (24 h). Sede distaccata della capitaneria (ispostava): canale 10, in orario di lavoro.\nMarine e porticcioli: canale 17, di continuo, potenza fino a 1 W.\nAutorità portuali (centro operativo del porto, lučke uprave): canale 09, di continuo. Piloti (peljari): canale 12, in servizio.",
		ref: "Esercizio 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "Che cos'è il DSC e come lo usi?",
		reworded: true,
		answer:
			"Il GMDSS è il sistema marittimo mondiale per soccorso e sicurezza. Il mare croato è area marittima A1 (područje A1), quindi basta il VHF.\nIl DSC (chiamata selettiva digitale) invia un breve messaggio digitale sul canale 70. Ogni stazione ha il proprio MMSI di nove cifre, le prime tre sono lo Stato (238 per la Croazia). Tipi di chiamata: Distress, Urgency, Safety, Routine e Ship's business.\nIn caso di pericolo solleva il coperchio del tasto DISTRESS, se serve scegli il tipo di pericolo, tieni premuto il tasto alcuni secondi e subito dopo pronuncia MAYDAY a voce sul canale 16.\nUn falso allarme annullalo subito sul canale 16: comunica nome, indicativo di chiamata e MMSI.\nQuando ricevi una chiamata DSC, l'apparato suona un allarme. Guarda lo schermo: a una normale chiamata singola conferma con il DSC e passa al canale proposto dalla chiamata, mentre a un allarme di pericolo DSC rispondi sul canale 16. Nel mare costiero a un allarme di pericolo DSC reagiscono per prime le stazioni costiere.",
		ref: "Esercizio 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
