import type { IStudyCard } from "@/content/types";

// Page 7 of the Q&A doc: oral questions that candidates reported. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Quali fanali porta una nave di notte?",
		reworded: true,
		answer:
			"Il fanale di testa d'albero (jarbolno svjetlo) è bianco e illumina 225°, il fanale di poppa (krmeno svjetlo) è bianco e illumina 135°, i fanali laterali (bočna svjetla) illuminano 112,5° ciascuno: a dritta verde, a sinistra rosso.\nDi prua vedi il fanale di testa d'albero, il rosso e il verde. Dal lato dritto (desni bok) vedi quello di testa d'albero e il verde, dal lato sinistro (lijevi bok) quello di testa d'albero e il rosso, da poppa solo il fanale di poppa.\nSe vedi insieme entrambi i fanali laterali, l'unità viene proprio verso di te. Se vedi solo il fanale bianco di poppa, la guardi da dietro.\nUna barca a motore (brodica) più corta di 7 m e non più veloce di 7 kn può portare solo un fanale bianco a 360° (kružno svjetlo), con i fanali laterali se possibile. Un'unità a motore più corta di 12 m porta i fanali laterali e un fanale bianco a 360°; da 12 a 50 m il fanale di testa d'albero, i laterali e quello di poppa; da 50 m in su due fanali di testa d'albero (quello di poppa più alto).\nUna barca che naviga a vela porta i fanali laterali e quello di poppa, senza fanale di testa d'albero. Sotto i 20 m può usare un fanale tricolore (trobojna svjetiljka) in testa d'albero.\nUn fanale giallo (žuto svjetlo) sopra quello di poppa significa che l'unità sta rimorchiando qualcosa.\nFanali a 360° uno sopra l'altro, dall'alto in basso: due rossi: unità che non può governare (nesposoban za manevar); rosso-bianco-rosso: unità con manovrabilità limitata (ograničen manevriranjem); tre rossi: unità condizionata dalla sua immersione (ograničen gazom); verde-bianco: unità intenta alla pesca a strascico (koćar); rosso-bianco: unità intenta alla pesca (ribar); bianco-rosso: unità pilota (peljar). Un'unità all'ancora (usidreno) porta a prua un fanale bianco a 360° e, da 50 m in su, un secondo a poppa, più in basso. Un'unità incagliata (nasukano) porta i fanali di ancoraggio (svjetla sidrenja) e due fanali rossi a 360° in linea verticale.\nUn rimorchiatore (tegljač) porta due fanali di testa d'albero in linea verticale (tre se il rimorchio è più lungo di 200 m), i fanali laterali, quello di poppa e un fanale giallo sopra quello di poppa.",
		ref: "Orale 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Come eviti una collisione in mare e chi ha la precedenza: barca a vela, nave o rimorchiatore?",
		reworded: true,
		answer:
			"Ordine di precedenza (prednost): unità che non può governare (nesposoban za manevar) e unità con manovrabilità limitata (ograničen manevriranjem), unità intenta alla pesca (ribar) mentre pesca, barca a vela (jedrilica) che naviga a vela, unità a motore. Un'unità a motore lascia libera la rotta a tutte quelle che in questo elenco stanno sopra di lei.\nUn rimorchiatore (tegljač) porta due fanali di testa d'albero in linea verticale e un fanale giallo sopra quello di poppa. Quando a causa del rimorchio non può manovrare, mostra rosso, bianco, rosso (manovrabilità limitata) e allora gli lasciano libera la rotta l'unità intenta alla pesca, la barca a vela e l'unità a motore.\nUn'unità a motore lascia libera la rotta a una barca che naviga a vela, tranne quando la barca a vela sta sorpassando (pretjecanje).\nUn'unità condizionata dalla sua immersione (ograničen gazom; tre fanali rossi o un cilindro, valjak) non devi ostacolarla.\nRotte incrociate (križanje) di due unità a motore: lascia libera la rotta l'unità che ha l'altra sul lato dritto. Rotte opposte (protukurs): entrambe accostano a dritta. Sorpasso: lascia libera la rotta l'unità che sorpassa.\nDue barche a vela: se hanno il vento da lati diversi, lascia libera la rotta quella che ha il vento da sinistra. Se lo hanno dallo stesso lato, la rotta la lascia quella sopravvento (privjetrina).\nUn'unità che esce dal porto ha la precedenza su quella che entra. Entro 1 NM dall'ingresso del porto, però, le unità fino a 20 m si scostano comunque davanti a quelle più grandi.",
		ref: "Orale 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Quanto puoi avvicinarti alla costa?",
		answer:
			"Dipende dalla lunghezza dell'unità: sotto i 15 m non più vicino di 50 m, da 15 a 30 m non più vicino di 150 m, da 30 m in su non più vicino di 300 m.\nLa planata (glisiranje) solo oltre i 300 m. Presso la recinzione di una zona balneare attrezzata un'unità sotto i 15 m tiene 50 m di distanza, e non puoi dare fondo all'ancora a meno di 150 m da una spiaggia naturale.\nPuoi avvicinarti di più solo quando entri in un porto, arrivi a un ancoraggio o ormeggi, e in quel caso rallenti. Fino a 300 m dalla costa al massimo 8 kn.",
		correction:
			"Oggi vale NN 52/25: la distanza dalla costa dipende dalla lunghezza dell'unità, e fino a 300 m dalla costa si va al massimo a 8 kn.",
		ref: "Orale 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Che cosa significa il segno dell'ancora quando è disegnata capovolta?",
		answer:
			"Sulla riva, un pannello bianco con un'ancora nera capovolta sta a ciascuna estremità di un'installazione sottomarina (cavo o condotta). Significa: non dare fondo all'ancora.\nSulla carta la stessa cosa è indicata da una linea ondulata magenta (cavo) e da una linea tratteggiata magenta con una scritta (condotta): sopra di esse sono vietati l'ancoraggio e la pesca a strascico.\nAltri segni dell'ancora sulla carta: l'ancora nera verticale è un ancoraggio, l'ancora barrata il divieto di ancoraggio, l'ancora in un riquadro tratteggiato un ancoraggio per navi con carico pericoloso.",
		ref: "Orale 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "Che cosa segnala una boa arancione o gialla in mare?",
		answer:
			"Sotto c'è un subacqueo, e in superficie trascina una boa gialla o arancione di almeno 30 cm (NN 72/21, art. 51). Il subacqueo ricreativo segnala il punto dell'immersione con una boa arancione o rossa di almeno 30 cm, oppure con la bandiera dei subacquei (un rettangolo arancione con una diagonale bianca, o la bandiera A; NN 47/99, art. 4). Di notte la boa ha una luce lampeggiante visibile da almeno 300 m.\nRallenta e tieni almeno 50 m di distanza dal segnale: il subacqueo è da qualche parte lì sotto, non per forza proprio sotto la boa.",
		ref: "Orale 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Come leggi la sigla di un faro: colore della luce, portata e altezza sul mare?",
		answer:
			"L'ordine della sigla è colore, caratteristica (ritam), periodo (s), altezza (m) e portata (M). Colori, con le lettere delle carte croate: B bijelo (bianco), C crveno (rosso), Z zeleno (verde), Ž žuto (giallo).\nCaratteristiche: F luce fissa, Fl (Bl) luce lampeggiante, Oc (Pk) luce intermittente, Iso (Izo) luce isofase (luce e buio di uguale durata), LFl (DBl) lampo lungo di almeno 2 s, Q (K) luce scintillante e VQ (VK) luce scintillante rapida.\nEsempio: B C Bl(4) 10s 21m 15-10M. La luce è bianca e rossa (in settori diversi), lampeggia in gruppi di quattro, il gruppo si ripete ogni 10 s, la luce è a 21 m sul mare, e quella bianca si vede a 15 miglia, quella rossa a 10 miglia.\nSecondo esempio: B Izo 4s 12m 6M è una luce bianca, con luce e buio di uguale durata, periodo 4 s, 12 m sul mare, portata 6 miglia.\nNaviga nel settore bianco. Se la luce cambia colore, cambia rotta e torna nel bianco. Pot è il settore oscurato (zatamnjenje), in cui la luce non si vede.",
		ref: "Orale 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Quale vento soffia da quale direzione sulla rosa dei venti?",
		reworded: true,
		answer:
			"N tramontana, NE bora (bura), E levante (levanat), SE scirocco (jugo), S ostro (oštro), SW libeccio (lebić), W ponente, NW maestrale (maestral).\nIl vento prende il nome dalla direzione da cui soffia.\nLa bora è fredda e secca e viene da terra, lo scirocco è caldo e umido e viene dal mare, il maestrale è un vento estivo dal mare e segno di bel tempo.\nLa rosa sulla carta serve per la rotta (kurs) e il rilevamento (azimut): 0° è nord, 90° est, 180° sud, 270° ovest, in senso orario.",
		ref: "Orale 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Quale tipo di fondale è il più adatto per ancorare e quale ancora usi?",
		answer:
			"Fango e sabbia sono il fondale migliore, perché l'ancora si interra bene (la sabbia tiene bene solo con tempo calmo). La ghiaia tiene meno, bene solo con tempo calmo. La roccia è la peggiore: l'ancora non tiene o si incastra. Il tipo di fondale lo vedi sulla carta dalle lettere croate M (mulj, fango), P (pijesak, sabbia), Š (šljunak, ghiaia), K (kamen, pietre).\nL'ancora Danforth è un'ancora piatta con due marre larghe, buona in sabbia e fango. L'ancora Hall ha le marre mobili e va sulle navi più grandi. Il grappino (mačak) ha quattro marre e va sulle barche piccole.\nDai da 3 a 4 volte la profondità di catena o cima con bel tempo, di più quando c'è vento.",
		ref: "Orale 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quante cime devi avere a bordo?",
		answer:
			"In tutte le zone di navigazione almeno 3 cime d'ormeggio (uže za vez), ciascuna lunga quanto la barca e non meno di 5 m, e una cima da rimorchio (uže za tegalj) lunga 4 volte la lunghezza della barca, oltre all'ancora con la sua cima o catena.\nPer l'ormeggio di fianco si usano la cima di prua, la cima di poppa e lo spring.",
		correction:
			"Oggi vale che la cima è lunga quanto la barca, e non meno di 5 m.",
		ref: "Orale 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Quali sono le dotazioni indispensabili a bordo e quali è meglio avere in più?",
		answer:
			"Obbligatorie ovunque: ancora con cima o catena (sidreno uže) e cima o catena di scorta, bitta a prua (oltre i 6 m anche a poppa), 3 cime d'ormeggio lunghe quanto la barca e non meno di 5 m, cima da rimorchio di 4 lunghezze della barca, torcia impermeabile, 2 scatole di fiammiferi o un accendino, secchio con cima (kablić s ispolcem), contenitore per i rifiuti e luci di navigazione di notte. Con il motore entrobordo: contenitore per l'olio esausto e materiale assorbente; nella zona IV senza motore 2 remi. Giubbotto di salvataggio per ogni persona.\nCassetta di pronto soccorso da IIIc a III. Riflettore radar da IIIc in poi se la barca è più veloce di 20 kn; se è più lenta serve in III, II e I. Da IIIb ancora di scorta e mezzo sonoro. Da IIIa governo di emergenza (barca a vela o un motore entrobordo). Da III salvagente anulare, GNSS, bussola illuminata, binocolo, carte aggiornate, strumenti per lavorare sulla carta, Portolano per piccole imbarcazioni (Peljar za male brodove) ed elenco delle luci e dei segnali da nebbia.\nZattera di salvataggio: per le barche per uso personale in II e I, per quelle per uso commerciale in III, II e I.\nSolo in II e I: VHF DSC (una barca costruita prima del 1° luglio 2006 può avere un VHF normale finché non installa una nuova stazione), giubbotto con fischietto e luce, 3 razzi a paracadute, 3 fuochi a mano e un segnale fumogeno. Solo in I: EPIRB.\nIl rilevatore di CO è richiesto dalla tabella, con le indicazioni ai punti da 4.1.23 a 4.1.30, anche per le barche per uso personale. Quei punti riguardano le barche per uso commerciale: una barca di legno con uno spazio sottocoperta per passeggeri o equipaggio, una di altro materiale con motore a benzina sotto coperta e ogni barca con una cucina a gas sottocoperta. Il rilevatore va nelle cabine per dormire, nella cucina con lavello e nel bagno chiuso. Una barca con alloggio ha bisogno di un estintore da almeno 1 kg di polvere, 3 kg di CO2 o 1,8 l di schiuma, e una barca aperta con motore fuoribordo a benzina da più di 25 kW sullo specchio di poppa e serbatoio portatile all'aperto di un estintore da almeno 2 kg di polvere, 5 kg di CO2 o 1,8 l di schiuma, in tutte le zone. Moto d'acqua (skuter): braccialetto di sicurezza, e tutte le persone a bordo indossano giubbotto di salvataggio e casco. Anche le barche aperte e i gommoni più veloci di 20 kn hanno bisogno del braccialetto.\nConsigliato oltre al minimo (buona pratica, non è una norma): ancora di scorta anche in IV e IIIc, 2 remi o un motore ausiliario, mezzo marinaio (čaklja), tanica con carburante di scorta, acqua potabile a sufficienza, casco e fischietto.",
		correction:
			"Oggi le dotazioni dipendono dalla zona di navigazione (NN 13/20 e NN 52/20), non dalla lunghezza della barca.",
		ref: "Orale 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Quali sono i canali di lavoro per la radiotelefonia?",
		answer:
			"I canali sono da 1 a 28 e da 60 a 88, e il canale 70 è solo DSC.\nCanale 16 (156,8 MHz): pericolo, sicurezza e chiamata; le stazioni radio costiere lo ascoltano di continuo.\nCapitaneria di porto (lučka kapetanija) 10, marine 17 (potenza fino a 1 W), autorità portuali (lučke uprave) 09, piloti (peljari) 12.\nIl canale di lavoro lo concordi con una chiamata sul 16, e una chiamata sul 16 può durare al massimo un minuto.",
		ref: "Orale 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Come comunichi correttamente un pericolo via radio?",
		answer:
			"MAYDAY lo trasmetti solo quando persone o unità sono in pericolo immediato di vita, per esempio quando una persona cade in mare e non puoi recuperarla subito. Canale 16, potenza 25 W, la decisione spetta a chi comanda (voditelj).\nIn ordine: 1. MAYDAY tre volte. 2. THIS IS e tre volte il nome della barca, poi l'indicativo di chiamata. 3. MAYDAY e una volta il nome e l'indicativo. 4. Posizione. 5. Tipo di pericolo. 6. Tipo di aiuto di cui hai bisogno. 7. Numero di persone e altre informazioni importanti. 8. OVER (tocca a te).\nPuoi trasmetterlo anche per telefono: MRCC Rijeka 195 o 112. Se hai il DSC, premi prima il tasto rosso DISTRESS, poi subito MAYDAY a voce sul canale 16.\nMAYDAY RELAY lo trasmetti quando noti il pericolo di altri e l'unità in difficoltà non riesce a farsi sentire da sola. Finché dura l'operazione, la stazione che la dirige chiede silenzio con SEELONCE MAYDAY e lo toglie con SEELONCE FEENEE.\nEsempio: MAYDAY, MAYDAY, MAYDAY. THIS IS barca Galeb, Galeb, Galeb, indicativo di chiamata Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, barca Galeb, 9A2817. Posizione 43 gradi 20 primi nord, 016 gradi 18 primi est. Incendio nel vano motore, non riusciamo a spegnerlo. Abbiamo bisogno di aiuto urgente. A bordo ci sono quattro persone. OVER.",
		correction:
			"Persona in mare: se la perdi di vista o non riesci a recuperarla, trasmetti subito MAYDAY sul canale 16 o chiama il 195 (MRCC Rijeka).",
		ref: "Orale 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "Come ricavi la rotta dalla carta con le squadrette?",
		reworded: true,
		answer:
			"La rotta (kurs) è l'angolo tra il nord e la prua, il rilevamento (azimut) è l'angolo tra il nord e un oggetto. Entrambi si contano da 0° a 360° in senso orario.\nRotta dalla carta: appoggia una squadretta sulla linea di rotta dal punto di partenza a quello di arrivo, fai scorrere l'altra senza ruotarla finché il bordo passa per il centro della rosa più vicina, poi leggi l'angolo sul bordo della rosa. Per non sbagliare di 180°, immagina la prua al centro della rosa, rivolta verso dove navighi.\nLa rotta inversa (povratni kurs) è la rotta più o meno 180° (45° dà 225°).",
		ref: "Orale 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Come calcoli la distanza sulla carta nautica?",
		reworded: true,
		answer:
			"Metti una punta del compasso sul punto di partenza e l'altra su quello di arrivo. Non cambiare l'apertura e riporta il compasso sulla scala delle latitudini accanto al bordo sinistro o destro della carta, più o meno all'altezza della rotta. Leggi le miglia e i cavi (kabel).\nNon misurare mai sulla scala delle longitudini, perché un primo di longitudine è più corto di un miglio.\n1 NM è 1852 m ed è uguale a 1 primo di latitudine, e 1 cavo è un decimo di miglio. Lo spazio percorso è velocità per tempo, e il nodo (kn) è un miglio all'ora.",
		ref: "Orale 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "All'esame ti chiederanno di fare un nodo, e quale?",
		reworded: true,
		answer:
			"La commissione può chiedere un nodo, quindi probabilmente ne farai uno o due, più spesso la gassa d'amante (pašnjak). I più comuni sono il nodo piano (muški uzao), il nodo bandiera (zastavni uzao), il nodo parlato (vrzni uzao), la gassa d'amante (pašnjak), il nodo Savoia (osmica) e il nodo di ancorotto (sidreni uzao).\nLa gassa d'amante è un occhio fisso all'estremità della cima che non si stringe, per ormeggiare a una bitta e per recuperare una persona.\nLa fai così: sulla parte dormiente (stojeći dio) fai un piccolo occhio, passa l'estremità libera (slobodni kraj) nell'occhio dal basso, gira intorno alla parte dormiente da dietro e rimettila nello stesso occhio, poi stringi. Aiuto per ricordare: il coniglio esce dalla tana, gira intorno all'albero e rientra nella tana.",
		ref: "Orale 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Che cos'è il rilevamento (azimut)?",
		answer:
			"Il rilevamento (azimut) è l'angolo tra la direzione del nord e la direzione verso un oggetto, per esempio un faro. Si conta da 0° a 360° in senso orario.\nLa rotta (kurs) è l'angolo tra il nord e la prua della barca.",
		ref: "Orale 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Come determini il rilevamento (azimut)?",
		reworded: true,
		answer:
			"Il rilevamento è l'angolo dal nord all'oggetto. Sulla carta lo leggi con lo stesso procedimento della rotta: con le due squadrette porta la linea fino al centro della rosa più vicina e leggi l'angolo sul bordo della rosa.\nIl rilevamento con la bussola correggilo prima per la deviazione (devijacija) e la declinazione magnetica (varijacija), poi traccialo, e cioè come linea che parte dall'oggetto. Due rilevamenti simultanei su due oggetti danno la posizione all'incrocio delle linee, ed è meglio quando le linee si incrociano quasi ad angolo retto.\nL'altro metodo è il rilevamento polare (pramčani kut): misuri l'oggetto a 45° dalla prua e poi quando è al traverso (90°). Il tratto percorso tra le due misure è uguale alla distanza dall'oggetto al traverso.",
		ref: "Orale 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "L'acqua entra nella barca e fuori c'è maltempo. Che cosa fai?",
		answer:
			"Tutti indossano subito il giubbotto di salvataggio. Butta fuori l'acqua con la pompa o il secchio e tappa la falla (tappo, straccio, cuscino), controlla le valvole aperte.\nVia VHF sul canale 16 trasmetti MAYDAY con posizione, pericolo, aiuto di cui hai bisogno e numero di persone. Se hai il DSC, premi DISTRESS. Puoi chiamare anche MRCC Rijeka 195 o 112.\nSe non riesci a salvare la barca, toglila dal canale navigabile (plovni put) e falla incagliare su un fondale adatto. L'abbandono lo ordina chi comanda (voditelj), e prendi tutto quello che galleggia.",
		ref: "Orale 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt:
			"La situazione è questa: il motore si guasta e si spegne. Che cosa fai?",
		answer:
			"Prima fai attenzione che vento o corrente non ti portino sulla costa o su uno scoglio (hrid), e se il fondale è abbastanza basso dai fondo all'ancora. Poi cerca con calma il guasto: controlla in ordine carburante, alimentazione del carburante, olio, raffreddamento, batteria e se l'elica è libera.\nSe non riesci ad avviare il motore e non c'è pericolo immediato per le persone, trasmetti PAN PAN sul canale 16: posizione, guasto e aiuto richiesto (per esempio un rimorchio), numero di persone.\nSe è troppo profondo per l'ancora e le onde ti spingono, un'ancora galleggiante (zavlačno sidro) tiene la prua verso le onde e rallenta la deriva.",
		ref: "Orale 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Compita il nome di un'isola con la tabella internazionale dell'alfabeto fonetico",
		answer:
			"Compita con la tabella internazionale: A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nIsola di Vis: Victor, India, Sierra.\nČ, Ć, Đ, Š e Ž non ci sono nella tabella: compita la lettera di base e, se serve, di' che ha il segno diacritico (kvačica).",
		ref: "Orale 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Che cosa fare con l'olio esausto del motore? Dove consegnarlo?",
		answer:
			"L'olio esausto e i filtri vanno nel contenitore per l'olio esausto (posuda za otpadno ulje) a bordo, e li consegni a terra. Il contenitore per l'olio esausto è obbligatorio con il motore entrobordo.\nL'acqua oleosa della sentina (kaljuža) non pomparla in mare: assorbi l'olio e consegnalo in porto.\nSe l'olio finisce in mare: ferma la fonte, circoscrivi la chiazza, raccoglila con materiale assorbente e avvisa subito la capitaneria di porto (lučka kapetanija) o chiama il 195.",
		ref: "Orale 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "Com'è la procedura di rifornimento del carburante?",
		answer:
			"1. Accosta e ormeggia saldamente la barca. 2. Spegni il motore e tutto ciò che può fare scintille. 3. Fai scendere i passeggeri: a bordo resta solo l'equipaggio. 4. Vieta di fumare e le fiamme libere. 5. Tieni pronto l'estintore. 6. Chiudi le aperture sul ponte. 7. Scarica l'elettricità statica. 8. Fai rifornimento, e chi comanda (voditelj) resta sempre accanto al punto di rifornimento. 9. Dopo il rifornimento aerea il vano motore e quello dei serbatoi. 10. Solo allora avvia il motore e fai salire i passeggeri.\nIl carburante versato non lavarlo mai via con l'acqua: asciugalo con uno straccio asciutto o con materiale assorbente.",
		ref: "Orale 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "Che cosa c'è accanto al timone su una barca?",
		answer:
			"Attorno al timone: la ruota del timone o la barra (kormilo), la leva dell'invertitore (ručica mjenjača, prima dell'avviamento in folle), lo stacco di sicurezza (sigurnosna vrpca, dispositivo di arresto di emergenza) sul motore fuoribordo, gli strumenti del motore e la stazione VHF a portata di mano dal posto di guida.\nStrumenti: manometro (pressione dell'olio), termometro, contagiri, voltmetro, amperometro e indicatore del livello del carburante. Normale è circa 3 bar di pressione dell'olio e da 60 a 80 °C, secondo il motore.\nDalla zona IIIa una barca a vela o una barca con un solo motore entrobordo deve avere anche un dispositivo di governo di emergenza.\nInoltre una bussola magnetica con mortaio amagnetico, sospensione cardanica, linea di fede e illuminazione. Tieni lontani dalla bussola il cellulare e il ferro.",
		ref: "Orale 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
