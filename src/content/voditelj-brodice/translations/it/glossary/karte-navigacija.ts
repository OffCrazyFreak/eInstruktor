import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "carta nautica",
		definition:
			"Immagine del mare vista dall'alto, con costa, profondità, pericoli, luci e segnali. Le carte croate sono edite dall'HHI di Split (Spalato) e usano la proiezione di Mercatore.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "scala",
		definition:
			"Il rapporto tra la dimensione sulla carta e quella reale. A 1:200 000 un millimetro sulla carta sono 200 m in realtà. Un numero più piccolo dopo i due punti indica una scala più grande.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "piano nautico",
		aka: ["pianetto"],
		definition:
			"Carta nella scala più grande, ad esempio 1:10 000, dove vedi ogni molo e ogni secca. La sigla V pl sulla carta significa «vedi piano»: per quel punto esiste una vista più dettagliata.",
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Avviso ai naviganti",
		definition:
			"Pubblicazione mensile dell'HHI con le correzioni di carte e manuali: fari nuovi o spenti, nuove boe, cavi, frangiflutti. Una carta senza queste correzioni non è affidabile.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "Portolano",
		definition:
			"Manuale dell'HHI con porti, baie, canali, ancoraggi, istruzioni di ingresso, venti, correnti e rifornimenti. È una guida alla costa, non una carta.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "Elenco dei fari e dei segnali da nebbia",
		definition:
			"Manuale dell'HHI che per ogni luce riporta numero, posizione, altezza, colore, periodo, portata, settori e segnale da nebbia.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Tavole di marea",
		definition:
			"Manuale dell'HHI in cui trovi l'ora e l'altezza dell'alta e della bassa marea.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Radioservizi",
		definition:
			"Manuale dell'HHI con le stazioni radio costiere, i canali e le istruzioni per il traffico VHF.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "natura del fondo",
		aka: ["tipo di fondo"],
		definition:
			"Di che cosa è fatto il fondale, ad esempio fango, sabbia o pietre. La carta lo indica con lettere accanto alle profondità. Per ancorare sono meglio fango e sabbia, peggio le pietre.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "fango",
		definition:
			"Fondale molle e fangoso, indicato sulle carte croate con la lettera M. Insieme alla sabbia è il fondo migliore per ancorare.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "sabbia",
		definition:
			"Fondale sabbioso, sulle carte croate lettera P. Sulle carte internazionali P indica i ciottoli e la sabbia è S. Con il fango è il fondo migliore per ancorare.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "ghiaia",
		definition:
			"Fondale di piccole pietre arrotondate, indicato con la lettera Š sulle carte croate.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "pietre",
		definition:
			"Fondale pietroso, sulla carta lettera K. Tra tutti i tipi di fondo è il peggiore per ancorare.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "conchiglie",
		definition:
			"Fondale coperto di conchiglie. Sulle carte croate è indicato con Šk accanto alla profondità.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "scoglio",
		definition:
			"Roccia che sporge dal mare. Sulle carte croate è indicata con Hr, ma non è un tipo di fondo.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "scoglio sommerso pericoloso",
		definition:
			"Roccia sotto la superficie, di profondità ignota, pericolosa per la navigazione. Sulla carta è un cerchio punteggiato con una piccola croce.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "latitudine",
		definition:
			"Quanto sei a nord o a sud dell'equatore, da 0° a 90°, con N o S. Nell'Adriatico è sempre N. In una posizione si scrive per prima.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "longitudine",
		definition:
			"Quanto sei a est o a ovest di Greenwich, da 0° a 180°, con E o W. Nell'Adriatico è sempre E. Sulla sua scala non misuri mai una distanza.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "miglio nautico",
		aka: ["NM", "miglio"],
		definition:
			"L'unità di distanza in mare: 1852 m, cioè un primo di latitudine. Ha 10 cavi. Le distanze si leggono sulla scala delle latitudini.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "cavo (misura)",
		definition:
			"Un decimo di miglio nautico, circa 185 m. Da non confondere con il cavo elettrico o sottomarino. Sulla carta leggi la distanza in miglia e cavi.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "nodo (velocità)",
		aka: ["kn"],
		definition:
			"L'unità di velocità: un miglio nautico all'ora. A 5 nodi percorri 20 NM in 4 ore. Da non confondere con il nodo di una cima.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "velocità propria",
		definition:
			"La velocità dell'imbarcazione rispetto all'acqua circostante. Il log la misura dal flusso dell'acqua lungo lo scafo. Non comprende la corrente.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "velocità effettiva",
		aka: ["velocità sul fondo", "SOG"],
		definition:
			"La velocità dell'imbarcazione rispetto al fondo, come la mostra il GPS. Comprende la corrente. Con questa calcoli l'ora di arrivo.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "ecoscandaglio",
		definition:
			"Apparecchio che invia un impulso a ultrasuoni verso il fondo e misura il tempo dell'eco. La profondità è metà di quel tempo per la velocità del suono in acqua, circa 1500 m/s.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "tasto MOB",
		definition:
			"Tasto del GPS (se il tuo apparecchio ce l'ha) con cui segni la posizione in cui una persona è caduta in mare. Lo premi durante la manovra di persona in mare.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "compasso",
		definition:
			"Strumento a due gambe per misurare le distanze sulla carta: punta le gambe sui punti di partenza e arrivo, poi porta l'apertura sulla scala delle latitudini.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "due squadrette",
		definition:
			"Due strumenti per leggere la rotta sulla carta: uno copre la linea di rotta, l'altro scivola, senza ruotare, finché il bordo passa per il centro della rosa. L'angolo lo leggi sul bordo della rosa.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "rosa della bussola",
		aka: ["rosa"],
		definition:
			"Cerchio con gli angoli da 0° a 360°, sulla carta e nella bussola. Sulla carta vi leggi la rotta; nella bussola la rosa galleggia e tiene 0° verso il nord della bussola.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "rosa dei venti",
		definition:
			"Cerchio con i punti cardinali in cui a ogni direzione è scritto il nome del vento che soffia da lì, ad esempio la bora (bura) da NE e lo scirocco (jugo) da SE.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "rotta",
		aka: ["prora"],
		definition:
			"L'angolo tra la direzione del nord e la prua dell'imbarcazione, da 0° a 360° in senso orario. La mantieni con la bussola e la tracci sulla carta.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "prora vera",
		aka: ["Pv"],
		definition:
			"La rotta misurata dal nord vero, quella che tracci sulla carta. Togliendo la declinazione magnetica ottieni la prora magnetica.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "prora magnetica",
		aka: ["Pm"],
		definition:
			"La rotta misurata dal nord magnetico: la prora vera senza la declinazione magnetica. Togliendo la deviazione ottieni la prora bussola.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "prora bussola",
		aka: ["Pb"],
		definition:
			"La rotta che tieni con la bussola: la prora magnetica senza la deviazione. Dalla bussola alla carta sommi: prora vera = prora bussola + deviazione + declinazione.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "rotta inversa",
		definition:
			"La rotta in direzione opposta, diversa di 180° da quella di partenza: aggiungi o togli 180°. Per l'isola rotta 070°, per il ritorno rotta 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "rilevamento",
		definition:
			"L'angolo tra il nord e la direzione verso un oggetto, ad esempio un faro, da 0° a 360° in senso orario. Lo misuri con la bussola o con il radar.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "rilevamento incrociato",
		aka: ["due rilevamenti simultanei"],
		definition:
			"Un modo per fare il punto: misuri nello stesso momento i rilevamenti di due o più oggetti e tracci ognuno come linea dall'oggetto. Sei dove le linee si incrociano.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "regola dei 45° e 90°",
		definition:
			"Quando un oggetto è prima a 45° sulla prua e poi esattamente al traverso (90°), la sua distanza è allora uguale al tratto che hai percorso tra le due osservazioni.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "punto stimato",
		definition:
			"La posizione che calcoli dall'ultimo punto sicuro, dalla rotta e dal tratto percorso (velocità x tempo). Devi saperla calcolare quando il GPS non funziona.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "punto stimato con scarroccio e deriva",
		definition:
			"Il punto stimato corretto per vento e corrente, che spostano l'imbarcazione fuori rotta.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "declinazione magnetica",
		definition:
			"Errore della bussola che viene dalla Terra: il nord magnetico e quello vero non sono nello stesso punto. Il valore è scritto vicino alla rosa sulla carta. Est è più, ovest meno.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "deviazione magnetica",
		aka: ["deviazione"],
		definition:
			"Errore della bussola che viene dall'imbarcazione stessa: motore, ferro, impianto elettrico. Cambia con la rotta. Est è più, ovest meno.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "tabella delle deviazioni",
		definition:
			"Tabella che mostra la deviazione dell'imbarcazione su ogni rotta, perché la deviazione cambia con la rotta. Un cellulare o del ferro vicino alla bussola creano una deviazione che la tabella non conosce.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "mortaio della bussola",
		aka: ["mortaio"],
		definition:
			"Il contenitore della bussola, di materiale non magnetico e pieno di liquido (acqua distillata e alcol), in cui galleggia la rosa con gli aghi magnetici.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "sospensione cardanica",
		definition:
			"Il supporto in cui è sospeso il mortaio della bussola, così la rosa resta orizzontale quando l'imbarcazione rolla.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "linea di fede",
		definition:
			"Un trattino sul mortaio della bussola, in corrispondenza del quale leggi sulla rosa la rotta che tieni.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "scarroccio e deriva",
		definition:
			"Lo spostamento laterale dell'imbarcazione fuori rotta per vento (scarroccio) o corrente (deriva). Da prua rallentano, da poppa accelerano, di lato ti spostano.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "direzione di vento e corrente",
		definition:
			"Il vento prende il nome dalla direzione da cui soffia, la corrente da quella verso cui scorre. Un vento del nord viene dal nord, una corrente del nord va verso nord.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "punti cardinali",
		aka: ["nord", "est", "sud", "ovest"],
		definition:
			"Le quattro direzioni principali: nord N (0°), est E (90°), sud S (180°) e ovest W (270°), contate in senso orario. Dividono il cerchio in quattro quadranti.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "cavo sottomarino",
		definition:
			"Un cavo (elettrico, telefonico) sul fondo del mare. Sulla carta è una linea magenta ondulata. Sopra di esso sono vietati l'ancoraggio e la pesca a strascico.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "condotta sottomarina",
		definition:
			"Una tubazione per acqua, gas o fognatura sul fondo del mare. Sulla carta è una linea magenta tratteggiata con una scritta, ad esempio Oil o Gas. Sopra è vietato ancorare.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "segnale di divieto di ancoraggio",
		definition:
			"Sulla carta, un'ancora barrata in un'area tratteggiata. Sulla costa lo stesso significa un pannello bianco con ancora nera capovolta, dove un cavo o una condotta entra in mare.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "log",
		aka: ["solcometro"],
		definition:
			"Strumento che misura il flusso dell'acqua lungo lo scafo e mostra la velocità propria, non quella sul fondo.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"Sistema satellitare (segnali di una trentina di satelliti) che ti dà posizione, ora e velocità sul fondo. Può guastarsi, perciò tieni a bordo una carta cartacea.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "radar",
		definition:
			"Apparecchio che invia onde radio e coglie il riflesso: mostra costa e unità, rilevamento e distanza, anche con nebbia e di notte. Serve soprattutto quando la visibilità è scarsa.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "carta elettronica",
		aka: ["ENC", "ECDIS"],
		definition:
			"Una carta su schermo che mostra la tua posizione in tempo reale. Va aggiornata con regolarità come quella cartacea, e una carta cartacea devi comunque averla a bordo.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "proiezione di Mercatore",
		definition:
			"Un modo di disegnare la carta in cui meridiani e paralleli sono linee rette ad angolo retto, così una rotta costante si traccia come linea retta. Le carte nautiche croate la usano.",
		lesson: "pomorska-karta",
	},
];

export default terms;
