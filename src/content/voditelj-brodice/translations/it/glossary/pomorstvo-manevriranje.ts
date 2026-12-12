import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "sinistra",
		aka: ["lato sinistro"],
		definition:
			"Il lato sinistro della barca guardando verso prua. Su questo lato c'è il fanale laterale rosso.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "dritta",
		aka: ["lato di dritta", "lato destro"],
		definition:
			"Il lato destro della barca guardando verso prua. Su questo lato c'è il fanale laterale verde.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "prua",
		aka: ["prora"],
		definition:
			"La parte anteriore della barca. Quando attracchi, avvicinati se puoi con la prua al vento e prendi le onde con un piccolo angolo sulla prua.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "poppa",
		definition:
			"La parte posteriore della barca. Il fanale di poppa è bianco e illumina verso poppa, e la cima di poppa tiene la poppa alla banchina.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "fianco",
		aka: ["murata"],
		definition:
			"Il lato sinistro o destro dello scafo tra prua e poppa. La barca si ormeggia di fianco alla banchina, e l'onda sul fianco è la più pericolosa.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "traverso",
		definition:
			"Una linea immaginaria perpendicolare all'asse longitudinale dell'unità, esattamente di lato. I fanali laterali illuminano fino a 22,5° a poppavia di essa, e si sorpassa da più di 22,5° a poppavia.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "a poppavia del traverso",
		definition:
			"Tutto ciò che sta più verso poppa del traverso. Chi arriva da più di 22,5° a poppavia del traverso sorpassa e lascia libera la rotta; di notte vede solo il fanale di poppa.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "asse longitudinale",
		definition:
			"Una linea immaginaria da prua a poppa lungo il centro dell'unità. Il traverso è la linea perpendicolare a essa.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "pescaggio",
		definition:
			"Quanto la barca è immersa: la distanza dalla chiglia alla linea di galleggiamento.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "lunghezza dello scafo",
		definition:
			"La distanza tra il punto più a prua e il punto più a poppa dello scafo, senza timone, bompresso e plancette di poppa.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "larghezza",
		definition:
			"La distanza massima tra i fianchi della barca. Con lunghezza, altezza e pescaggio è una delle quattro dimensioni principali.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "timone",
		definition:
			"La parte con cui governi. Funziona perché l'acqua scorre sopra, e in marcia indietro funziona appena. Un timone classico gira fino a circa 35° per lato.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "elica",
		definition:
			"La parte rotante che spinge la barca. In marcia avanti il suo flusso colpisce il timone. Quando qualcuno cade in mare, nei primi secondi è il pericolo maggiore.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "elica destrorsa",
		definition:
			"Un'elica che in marcia avanti gira verso destra. Con essa in marcia indietro la poppa va verso sinistra, mentre un'elica sinistrorsa la porta verso dritta.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "effetto evolutivo dell'elica",
		definition:
			"Lo spostamento laterale della poppa quando vai a marcia indietro, causato dall'elica. Un'elica destrorsa porta la poppa a sinistra, quindi è più facile accostare con il lato sinistro.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "elica di prua",
		aka: ["bow thruster"],
		definition:
			"Una piccola elica a prua che spinge la prua a sinistra o a dritta. Alcune barche ce l'hanno.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "parabordo",
		definition:
			"Un cuscinetto appeso al fianco che attutisce il contatto con la banchina o con un'altra unità. Appendi i parabordi sul lato di accosto prima di avvicinarti.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "cima",
		aka: ["cavo"],
		definition:
			"Una grossa corda per ormeggiare, ancorare, rimorchiare e soccorrere. Oggi quasi tutte sono di fibre sintetiche; tienile lontane dal sole e dai bordi taglienti.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "bitta",
		definition:
			"Un robusto fittone a prua, a poppa o sulla banchina a cui leghi una cima. Con la gassa d'amante la barca si lega a una bitta.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "sentina",
		definition:
			"La parte più bassa dello scafo, dove si raccoglie l'acqua. Non pompare in mare l'acqua oleosa della sentina: assorbi l'olio con un assorbente e consegnalo in porto.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "specchio di poppa",
		definition:
			"La poppa piatta e tagliata di una barca. La pasara ce l'ha, mentre la gajeta e il leut hanno la poppa a punta.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "linea di carico",
		definition:
			"Una linea tracciata su entrambi i fianchi delle barche commerciali. Se è sott'acqua, la barca è sovraccarica.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "stabilità",
		definition:
			"La capacità di una barca di raddrizzarsi da sola quando onda, vento o una virata brusca la fanno inclinare. Le persone ammassate su un lato sono il nemico principale della stabilità di una barca piccola.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "forze esterne",
		definition:
			"Forze che non controlli: vento, corrente, onde e basso fondale. Usale quando aiutano e riducile quando danno fastidio.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "forze interne",
		definition:
			"Forze che controlli quando manovri: elica, timone, ancora e cime.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo (cavo)",
		aka: ["nodo marinaresco"],
		definition:
			"Un modo di legare una cima. Un buon nodo marinaresco tiene sotto sforzo e si scioglie facilmente quando lo scarichi.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "gassa d'amante",
		aka: ["gassa"],
		definition:
			"Un occhio fisso all'estremità di una cima che non si stringe. Serve per ormeggiare a una bitta e per soccorrere una persona, ed è il nodo più richiesto all'esame.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo piano",
		definition:
			"Un nodo che unisce due cime dello stesso spessore. Lo fai passando il capo destro sopra il sinistro e poi il sinistro sopra il destro.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo dell'asino",
		definition:
			"Un nodo piano fatto male, passando entrambe le volte lo stesso capo dallo stesso lato. Si allenta facilmente, quindi evitalo.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo bandiera",
		definition:
			"Un nodo che unisce due cime di spessore diverso, o una cima all'occhio di una bandiera. Fai l'occhio sulla cima più grossa e quella più sottile lo avvolge.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo parlato",
		definition:
			"Un attacco rapido a un palo, a una ringhiera o a una bitta, usato anche per appendere i parabordi. Può scorrere se il carico cambia di continuo, quindi per un ormeggio lungo assicuralo con un altro mezzo collo.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo di ancorotto",
		definition:
			"Un nodo per legare una cima all'anello dell'ancora o al grillo della catena. Tiene anche quando la cima tira e molla di continuo, e ha due giri e due mezzi colli.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "nodo Savoia",
		aka: ["nodo a otto"],
		definition:
			"Un nodo proprio all'estremità di una cima che la ingrossa, così il capo non può sfilarsi da un bozzello, da un foro o da un occhiello.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "nodo da gavitello",
		definition:
			"Un nodo per legare una cima all'anello di un gavitello. Esercitalo insieme ai nodi più richiesti all'esame: gassa d'amante, nodo piano, nodo parlato e nodo bandiera.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "mezzo collo",
		definition:
			"Il capo della cima gira attorno al dormiente e passa nell'occhio che ha appena formato. Un mezzo collo assicura un nodo parlato, e un nodo di ancorotto ne ha due.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "capo libero",
		aka: ["corrente"],
		definition:
			"L'estremità della cima con cui fai il nodo. Il resto della cima è il dormiente.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "dormiente",
		definition:
			"Il resto della cima oltre al capo libero. Per la gassa d'amante ci fai il piccolo occhio.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "occhio",
		aka: ["asola"],
		definition:
			"Un anello chiuso in una cima. La gassa d'amante fa un occhio fisso che non si stringe.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "cima d'ormeggio",
		definition:
			"Una cima che lega la barca alla banchina o a un'altra unità. Il Pravilnik richiede almeno tre cime, ciascuna lunga quanto la barca e non meno di 5 m.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "cima di prua",
		definition:
			"La cima d'ormeggio che tiene la prua alla banchina. Con la cima di poppa e lo spring forma le tre cime per l'ormeggio di fianco.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "cima di poppa",
		definition:
			"La cima d'ormeggio che tiene la poppa alla banchina. Con la cima di prua e lo spring forma le tre cime per l'ormeggio di fianco.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "spring",
		definition:
			"La cima per l'ormeggio di fianco che impedisce alla barca di scorrere avanti o indietro lungo la banchina. Quando salpi, puoi usarla per staccare la prua o la poppa dalla banchina.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "ormeggio di fianco",
		aka: ["ormeggio all'inglese"],
		definition:
			"Un ormeggio in cui la barca sta con il fianco contro la banchina o un'altra unità. Servono tre cime: di prua, di poppa e lo spring.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "ormeggio alla mediterranea",
		aka: ["ormeggio di poppa"],
		definition:
			"Un ormeggio con la poppa legata alla banchina e la prua tenuta da un'ancora o da un gavitello (mooring). Sulla stessa banchina entrano più unità, quindi è il più comune nei nostri porti e nelle marine.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "gavitello",
		aka: ["trappa"],
		definition:
			"Un gavitello con cima a cui si lega la prua, al posto dell'ancora, nell'ormeggio alla mediterranea. La poppa è legata alla banchina.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "ancora",
		definition:
			"Un attrezzo che si pianta nel fondale e tiene la barca ferma. Deve far presa bene, tenere bene ed essere facile da recuperare.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "catena dell'ancora",
		definition:
			"La catena che collega l'ancora alla barca. Con bel tempo cala da 3 a 4 volte la profondità, e di più quando soffia vento.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "anello dell'ancora",
		definition:
			"L'anello sull'ancora a cui leghi la cima. Nel nodo di ancorotto fai passare il capo libero due volte al suo interno.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "grillo",
		definition:
			"Un elemento di giunzione della catena dell'ancora. Come all'anello dell'ancora, ci leghi una cima con il nodo di ancorotto.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "peso dell'ancora",
		definition:
			"Il peso minimo dell'ancora che il Pravilnik richiede per la lunghezza dello scafo; a 7 m è 9 kg per l'ancora principale e 4 kg per quella ausiliaria.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "ancora tradizionale",
		aka: ["ancora ad ammiragliato"],
		definition:
			"Un'ancora di tipo più antico, per esempio con ceppo. Il suo peso deve essere superiore del 25% rispetto alla tabella per le ancore moderne.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "ancora Danforth",
		definition:
			"Un'ancora piatta con due ampie marre. Tiene bene su sabbia e fango.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "ancora Hall",
		definition:
			"Un'ancora nota con bracci mobili, usata sulle navi più grandi.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "grappino",
		definition:
			"Un'ancora nota con quattro bracci, usata sulle barche piccole.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "ancora galleggiante",
		definition:
			"Un telo a forma di paracadute che lanci dalla prua quando resti senza motore. Tiene la prua verso le onde e rallenta la deriva.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "area di evitaggio",
		aka: ["raggio di brandeggio"],
		definition:
			"Il cerchio in cui la barca ruota attorno all'ancora, con raggio dall'ancora alla poppa. Al suo interno non devono esserci altre unità né secche.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "far presa",
		aka: ["tenere"],
		definition:
			"Quando l'ancora si pianta nel fondale e tiene. Fa presa meglio su fango e sabbia, mentre sulla roccia non tiene o si incastra.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "con la prua al vento",
		definition:
			"Avvicinarsi o stare con la prua rivolta verso il vento o la corrente. Così è più facile restare fermi e avere il controllo durante l'ormeggio.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "marcia indietro",
		definition:
			"Il movimento all'indietro. Il timone allora funziona appena, e un'elica destrorsa porta la poppa a sinistra.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "zigzag",
		definition:
			"Navigare su rotte oblique alternate invece che dritto. La usi quando l'ingresso del porto è di traverso alle onde, così le prendi sempre di sbieco.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "persona in mare",
		aka: ["uomo a mare", "MOB"],
		definition:
			"Una persona caduta dalla barca. Metti subito il timone tutto dal lato della caduta, lancia un salvagente anulare e non perdere di vista la persona, poi torna indietro in cerchio.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "manovra di Williamson",
		definition:
			"Una manovra con cui le navi grandi tornano sulla propria scia dopo una caduta in mare, perché per un cerchio normale serve troppo spazio. Una barca fa la svolta normale in cerchio.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["tempo coordinato universale"],
		definition:
			"Il tempo universale usato per le previsioni. D'estate la nostra ora è UTC più 2 ore, d'inverno UTC più 1 ora.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "giri al minuto",
		aka: ["giri/min", "rpm"],
		definition:
			"Il numero di giri che il motore compie in un minuto, abbreviato giri/min. Lo mostra il contagiri tra gli strumenti.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "chilowatt",
		aka: ["kW"],
		definition:
			"Un'unità di misura della potenza del motore. Un'unità più corta di 2,5 m è comunque una barca se i motori insieme superano i 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "ettopascal",
		aka: ["hPa"],
		definition:
			"Un'unità di misura della pressione atmosferica. Il barometro la mostra in hPa, e un calo improvviso annuncia peggioramento e vento forte.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "volt",
		aka: ["V"],
		definition:
			"Un'unità di misura della tensione elettrica. Una cella della batteria ha 2 V, e sei celle danno 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "amperora",
		aka: ["Ah"],
		definition:
			"Un'unità di misura della capacità della batteria. Il collegamento in serie somma la tensione, quello in parallelo la capacità: due batterie da 12 V e 100 Ah danno 24 V e 100 Ah, oppure 12 V e 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "megahertz",
		aka: ["MHz"],
		definition:
			"Un'unità di misura della frequenza radio. Il VHF marino funziona da 156 a 174 MHz, e il canale 16 è a 156,8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "grado",
		aka: ["°"],
		definition:
			"Un'unità di misura di angoli, rotte e posizione sulla carta. Un grado ha 60 primi, e il cerchio completo 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "primo",
		aka: ["minuto d'arco"],
		definition:
			"Un sessantesimo di grado. Un primo di latitudine è un miglio nautico, 1852 m. In una posizione si scrive con un decimale, per esempio 43° 25,6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "grado Celsius",
		aka: ["°C"],
		definition:
			"Un'unità di misura della temperatura. Il termometro mostra la temperatura dell'aria in °C, e nel diesel l'aria compressa si scalda fino a circa 700 °C.",
		lesson: "elementi-vremena",
	},
];

export default terms;
