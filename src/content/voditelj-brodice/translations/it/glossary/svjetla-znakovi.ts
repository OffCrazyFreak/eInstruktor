import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale di navigazione",
		aka: ["luce di navigazione"],
		definition:
			"Luce con cui un'unità mostra di notte che cos'è e dove va. Si accende dal tramonto all'alba, e di giorno quando la visibilità è scarsa, per esempio con la nebbia.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale di testa d'albero",
		definition:
			"Fanale bianco in testa d'albero che illumina davanti e ai due lati, fino poco dietro il traverso (225°). Ce l'ha l'unità a motore, non quella che naviga solo a vela.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale laterale",
		definition:
			"Fanale verde a dritta e rosso a sinistra, ciascuno su 112,5° dalla prua fino poco dietro il traverso. Se li vedi entrambi, l'unità sta venendo proprio verso di te.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale di poppa",
		definition:
			"Fanale bianco che illumina verso poppa (135°). Se vedi solo quello, guardi l'unità da dietro: si sta allontanando oppure la stai raggiungendo tu.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "fanale di rimorchio",
		definition:
			"Fanale giallo sopra quello di poppa, visibile verso poppa (135°). Indica che l'unità sta rimorchiando qualcosa.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale visibile per tutto l'orizzonte",
		definition:
			"Fanale visibile in ogni direzione (360°), bianco, rosso, verde o giallo. Più fanali in colonna mostrano che cosa sta facendo l'unità.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "fanale a lampi",
		definition:
			"Fanale che dà 120 o più lampi al minuto. Un mezzo a cuscino d'aria sopra l'acqua accende un fanale giallo a lampi visibile in ogni direzione, oltre ai fanali dell'unità a motore.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "fanale tricolore",
		aka: ["fanale combinato"],
		definition:
			"Un solo fanale in testa d'albero che unisce i fanali laterali e quello di poppa. Può usarlo una barca a vela sotto i 20 m; finché è acceso, gli altri laterali e quello di poppa restano spenti.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "fanale di ancoraggio",
		definition:
			"Fanale bianco visibile in ogni direzione, a prua, di un'unità all'ancora. Da 50 m ne serve un secondo a poppa, più basso. L'unità incagliata lo accende insieme a due fanali rossi.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "visibilità ridotta",
		aka: ["scarsa visibilità"],
		definition:
			"Condizioni in cui le unità si vedono male per nebbia, pioggia forte o neve. Si accendono i fanali e si danno segnali di nebbia. Finché le unità non si vedono, nessuna ha la precedenza.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "in navigazione",
		definition:
			"Un'unità è in navigazione quando non è all'ancora, né ormeggiata alla riva, né incagliata. Può muoversi oppure restare ferma in acqua.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "avere abbrivo",
		definition:
			"L'unità si muove davvero nell'acqua. Oltre ai fanali speciali accende anche quelli normali e, con la nebbia, dà un segnale diverso da quando è ferma.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "unità intenta alla pesca",
		aka: ["peschereccio"],
		definition:
			"Unità che pesca con attrezzi che ne limitano la manovra (non le lenze trainate). Di notte rosso sopra bianco (a strascico verde sopra bianco), di giorno due coni uniti per i vertici. Motore e vela le cedono il passo.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "unità intenta alla pesca a strascico",
		aka: ["peschereccio a strascico"],
		definition:
			"Peschereccio che traina una rete. Di notte mostra verde sopra bianco, con fanali visibili in ogni direzione.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "unità pilota",
		definition:
			"Unità in servizio di pilotaggio. Di notte mostra bianco sopra rosso con fanali visibili in ogni direzione, di giorno issa la bandiera H.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "unità che non può governare",
		aka: ["NUC"],
		definition:
			"Unità che per un guasto o un caso eccezionale non può manovrare né togliersi di mezzo. Di notte mostra due fanali rossi in colonna, di giorno due palloni. Con la nebbia dà un suono prolungato e due brevi.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "unità con manovrabilità limitata",
		definition:
			"Unità che per il lavoro che svolge non può manovrare liberamente. Di notte mostra rosso, bianco, rosso in colonna, di giorno pallone, biconico e pallone.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "unità condizionata dalla sua immersione",
		definition:
			"Unità il cui forte pescaggio (quanto affonda nell'acqua) limita la manovra. Di notte mostra tre fanali rossi in colonna, di giorno un cilindro. Non devi intralciarla.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "unità impegnata nel dragaggio di mine",
		definition:
			"Unità che sta ripulendo il mare dalle mine. Di notte mostra tre fanali verdi, di giorno tre palloni (testa d'albero e due ai lati). Non avvicinarti a meno di 1000 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "unità all'ancora",
		definition:
			"Unità ferma sull'ancora. Di notte mostra un fanale bianco visibile in ogni direzione, di giorno un pallone nero a prua. Con la nebbia suona rapidamente la campana per circa 5 secondi ogni minuto.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "unità incagliata",
		definition:
			"Unità che si è arenata sul fondo. Di notte mostra i fanali di ancoraggio e due fanali rossi, di giorno tre palloni. Con la nebbia dà tre colpi di campana, il suono rapido e altri tre colpi.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "unità impegnata in operazioni subacquee",
		definition:
			"Unità impegnata in lavori subacquei. Issa una bandiera A rigida alta almeno 1 m, e deve farlo anche se è lunga meno di 12 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "bandiera A",
		aka: ["bandiera subacquei"],
		definition:
			"Bandiera di segnalazione bianca e blu che indica persone in immersione. La issa l'unità impegnata in lavori subacquei. Resta ad almeno 50 m dalla bandiera A o da una boa di segnalazione subacquea.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "bandiera H",
		definition:
			"Bandiera di segnalazione bianca e rossa che l'unità pilota issa di giorno. Nel Codice internazionale dei segnali significa «Ho un pilota a bordo».",
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "boa di segnalazione subacquea",
		definition:
			"Boa gialla o arancione, larga almeno 30 cm, che chi si immerge trascina in superficie e che indica dove si trova. Il punto dell'immersione si segna con una boa arancione o rossa. Quando le vedi, rallenta e passa al largo in un ampio arco, ad almeno 50 m.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "pallone",
		definition:
			"Segnale diurno nero e rotondo. Uno indica all'ancora, due unità che non può governare, tre incagliata; anche l'unità impegnata nel dragaggio di mine ne mostra tre.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "cono (segnale diurno)",
		definition:
			"Segnale diurno nero a forma di cono. Con il vertice in basso indica una barca a vela che usa anche il motore.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "cilindro (segnale diurno)",
		definition:
			"Segnale diurno nero a forma di cilindro. Lo mostra l'unità condizionata dal proprio pescaggio.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "segnale biconico",
		aka: ["doppio cono"],
		definition:
			"Segnale diurno nero con due coni uniti per le basi. L'unità con manovrabilità limitata lo mostra tra due palloni; rimorchiatore e rimorchio lo mostrano quando il traino supera i 200 m.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "due coni uniti per i vertici",
		aka: ["clessidra"],
		definition:
			"Due coni neri uno sopra l'altro, uniti per i vertici. È il segnale diurno di un'unità che sta pescando, qualunque sia la sua lunghezza.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "segnale diurno",
		definition:
			"Forma nera (pallone, cono, cilindro o biconico) che un'unità espone di giorno, di solito sull'albero, al posto dei fanali speciali. Mostra che cosa sta facendo.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "mezzo a cuscino d'aria",
		aka: ["hovercraft"],
		definition:
			"Mezzo sostenuto da un cuscino d'aria. Quando corre sopra l'acqua senza spostarla, accende un fanale giallo a lampi visibile in ogni direzione, oltre ai fanali dell'unità a motore.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "portata minima dei fanali",
		definition:
			"Distanza minima in miglia nautiche da cui un fanale deve essere visibile. Più l'unità è grande, più è lunga: fanale di testa d'albero 2 NM sotto i 12 m, 6 NM da 50 m.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "suono breve",
		definition:
			"Suono del fischio che dura circa 1 secondo, mentre quello prolungato dura da 4 a 6 secondi.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "suono prolungato",
		definition:
			"Suono del fischio che dura da 4 a 6 secondi. Ha la stessa durata in manovra e con la nebbia.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "fischio",
		aka: ["sirena"],
		definition:
			"Apparecchio con cui un'unità dà i segnali sonori. Deve averlo un'unità di 12 m o più; da 20 m serve anche la campana, da 100 m il gong.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "campana",
		definition:
			"Campana di bordo per i segnali di nebbia. Deve averla un'unità di 20 m o più; con essa si annunciano le unità all'ancora e incagliate.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "gong",
		definition:
			"Dispositivo sonoro metallico oltre alla campana. Un'unità di 100 m o più deve averlo; all'ancora con la nebbia si suona a poppa.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "un suono breve",
		definition:
			"Significa «sto accostando a dritta». Lo dà un'unità a motore quando le unità si vedono.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "due suoni brevi",
		definition:
			"Significano «sto accostando a sinistra». Li dà un'unità a motore quando le unità si vedono.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "tre suoni brevi",
		definition:
			"Significano «vado indietro con le macchine». Li dà un'unità a motore quando le unità si vedono.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "cinque suoni brevi",
		aka: ["5 suoni brevi"],
		definition:
			"Avvertimento (cinque o più suoni brevi e rapidi): «non capisco le tue intenzioni, attenzione». Li dai anche quando un'unità che deve dare strada non lo fa.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "un suono prolungato prima di una curva",
		aka: ["1 suono prolungato"],
		definition:
			"Segnale che dai quando ti avvicini a una curva o a un promontorio oltre cui non vedi le altre unità. Un'unità dall'altra parte risponde con un suono prolungato.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "due suoni prolungati e uno breve",
		aka: ["2 prolungati e 1 breve"],
		definition:
			"Sorpasso in un canale stretto: l'unità dietro chiede di passare sul lato dritto di quella che la precede.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "due suoni prolungati e due brevi",
		aka: ["2 prolungati e 2 brevi"],
		definition:
			"Sorpasso in un canale stretto: l'unità dietro chiede di passare sul lato sinistro di quella che la precede.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "prolungato, breve, prolungato, breve",
		aka: ["assenso al sorpasso"],
		definition:
			"Risposta dell'unità che precede: «sono d'accordo». Senza questo assenso, in un canale stretto non si sorpassa.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "segnali di nebbia",
		aka: ["segnali sonori in visibilità ridotta"],
		definition:
			"Segnali con cui le unità si annunciano quando non si vedono. Si ripetono a intervalli di non più di 2 minuti; le unità all'ancora e incagliate suonano almeno una volta al minuto.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "un suono prolungato con la nebbia",
		definition:
			"Lo dà un'unità a motore che si muove nell'acqua. Si ripete a intervalli di non più di 2 minuti.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "due suoni prolungati con la nebbia",
		definition:
			"Li dà un'unità a motore in navigazione ma ferma. Si ripetono a intervalli di non più di 2 minuti.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "un suono prolungato e due brevi",
		definition:
			"Con la nebbia lo danno una barca a vela, un'unità intenta alla pesca, un rimorchiatore e le unità che non possono governare, con manovrabilità limitata o condizionate dall'immersione.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "suono rapido della campana",
		definition:
			"Suonare la campana rapidamente per circa 5 secondi, ogni minuto. Così si annuncia con la nebbia un'unità all'ancora; da 100 m anche con il gong a poppa.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "tre colpi di campana",
		definition:
			"Tre colpi distinti di campana prima e dopo il suono rapido. Così si annuncia con la nebbia un'unità incagliata.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["tre brevi, tre lunghi, tre brevi"],
		definition:
			"Segnale di pericolo con luce o suono: tre brevi, tre lunghi, tre brevi (... --- ...). Si dà solo quando delle vite sono in grave pericolo.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "suono continuo",
		definition:
			"Segnale di pericolo: un suono senza interruzioni, di una sirena o di un altro apparecchio sonoro.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "colpi a intervalli di un minuto",
		definition:
			"Segnale di pericolo: colpi sparati a intervalli di circa un minuto.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "razzo rosso a paracadute",
		aka: ["razzo rosso"],
		definition:
			"Segnale di pericolo: un razzo che sale in alto e scende lentamente appeso a un paracadute, con luce rossa.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "fuoco a mano rosso",
		definition:
			"Segnale di pericolo: una luce rossa che tieni in mano e che brilla intensamente.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "fumo arancione",
		definition:
			"Segnale di pericolo: fumo arancione da un fumogeno. Si dà solo quando delle vite sono in grave pericolo.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "braccia allargate alzate e abbassate",
		definition:
			"Segnale di pericolo senza alcuna attrezzatura: alzare e abbassare lentamente e più volte le braccia allargate.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "bandiera quadrangolare con pallone",
		definition:
			"Segnale di pericolo del COLREG: una bandiera quadrata con sopra o sotto un pallone o qualcosa che lo ricorda.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "fuoco sulla barca",
		aka: ["fiamme sull'unità"],
		definition:
			"Segnale di pericolo: un fuoco sulla barca che produce fumo denso. Non usare mai la benzina, perché esplode.",
		lesson: "signali-pogibelji",
	},
];

export default terms;
