import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "segnalamento marittimo",
		definition:
			"Il sistema dei segnali in mare: boe, mede, luci e fari. Ti mostrano il canale navigabile, i pericoli e i punti di riferimento.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"L'associazione internazionale delle autorità dei fari. Coordina le regole per i segnali in mare. Il mondo è diviso in due regioni, A e B.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA regione A",
		definition:
			"La parte del mondo (Europa, Adriatico) in cui il lato sinistro del canale è rosso e quello destro verde. L'Adriatico è nella regione A.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA regione B",
		definition:
			"La parte del mondo (Americhe, Giappone, Corea, Filippine) in cui i colori sono invertiti: verde a sinistra, rosso a destra. Nell'Adriatico non vale.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "segnale di navigazione",
		aka: ["segnale"],
		definition:
			"Un segnale in mare (boa, meda, luce) che indica il canale, un pericolo o un punto di riferimento. Ci sono sei tipi: laterale, cardinale, pericolo isolato, acque sicure, speciale e nuovo pericolo.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "boa",
		definition:
			"Un segnale galleggiante ancorato al fondo. Oltre alle boe ci sono segnali su palo o asta e i fari.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "segnale laterale",
		definition:
			"Un segnale che indica il lato sinistro o destro di un canale, di un passaggio o dell'ingresso di un porto. I lati valgono per il senso del segnalamento, dal mare verso il porto.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "segnale laterale di sinistra",
		aka: ["segnale rosso"],
		definition:
			"Il segnale laterale sul lato sinistro del canale: rosso, con miraglio cilindrico rosso e luce rossa. Entrando lo lasci a sinistra.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "segnale laterale di dritta",
		aka: ["segnale verde"],
		definition:
			"Il segnale laterale sul lato destro del canale: verde, con miraglio conico verde a vertice in alto e luce verde. Entrando lo lasci a dritta.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "senso del segnalamento",
		aka: ["senso convenzionale"],
		definition:
			"La direzione dal mare verso il porto. Decide quale lato è sinistro e quale destro: entrando il rosso è a sinistra, uscendo il contrario.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "miraglio cilindrico",
		aka: ["cilindro"],
		definition:
			"Un miraglio a forma di cilindro. Il cilindro rosso sta in cima al segnale laterale di sinistra.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "miraglio conico",
		aka: ["cono"],
		definition:
			"Un miraglio a forma di cono. Il cono verde a vertice in alto sta sul segnale laterale di dritta; i segnali cardinali hanno due coni neri.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "miraglio",
		definition:
			"Una forma in cima al segnale (cilindro, cono, sfera, X, croce) che di giorno ti dice di che tipo di segnale si tratta.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "biforcazione del canale",
		aka: ["canale preferenziale"],
		definition:
			"Un punto in cui il canale si divide. Segnale rosso con fascia verde: canale principale a dritta. Verde con fascia rossa: a sinistra. Il ritmo della luce è Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "segnale cardinale",
		definition:
			"Un segnale nero e giallo vicino a un pericolo che ti dice da che parte c'è acqua sicura. Il nome indica il lato da cui passi; in cima ha due coni neri.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "segnale cardinale Nord",
		definition:
			"Nero sopra il giallo, entrambi i coni con il vertice in alto. Passi a nord. La luce è bianca e lampeggia rapida senza pausa (Q o VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "segnale cardinale Est",
		definition:
			"Nero, fascia gialla, nero; i coni base contro base. Passi a est. La luce è bianca con tre lampi, come il 3 sul quadrante (VQ(3) 5s o Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "segnale cardinale Sud",
		definition:
			"Giallo sopra il nero, entrambi i coni con il vertice in basso. Passi a sud. La luce è bianca con sei lampi seguiti da un lampo lungo, come il 6 sul quadrante.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "segnale cardinale Ovest",
		definition:
			"Giallo, fascia nera, giallo; i coni vertice contro vertice. Passi a ovest. La luce è bianca con nove lampi, come il 9 sul quadrante (VQ(9) 10s o Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "segnale di pericolo isolato",
		aka: ["due sfere nere"],
		definition:
			"Un segnale su un piccolo pericolo circondato da acqua navigabile: nero con fasce rosse e due sfere nere in cima. La luce è bianca Fl(2). Non passare vicino.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "segnale di acque sicure",
		aka: ["acque sicure"],
		definition:
			"Un segnale con strisce verticali rosse e bianche e una sfera rossa in cima: l'acqua intorno è sicura. La luce è bianca: Iso, Oc, un lampo lungo ogni 10 s o Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "segnale speciale",
		aka: ["X gialla"],
		definition:
			"Un segnale giallo di qualsiasi forma con una X gialla in cima, per un'area con scopo particolare. La luce è gialla, con un ritmo che non si confonde con le luci bianche degli altri segnali.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "nuovo pericolo",
		aka: ["croce gialla diritta"],
		definition:
			"Un segnale per un pericolo non ancora sulle carte, spesso un relitto recente: strisce verticali blu e gialle e una croce gialla diritta in cima. Aggiralo in un ampio arco.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "faro",
		definition:
			"Una torre con una luce che di notte riconosci dal colore e dal ritmo. Se confondi due fari, credi di essere in un posto in cui non sei.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "caratteristica della luce",
		aka: ["ritmo"],
		definition:
			"Colore e ritmo con cui riconosci una luce di notte. Sulla carta è scritta in quest'ordine: colore, ritmo, periodo, altezza, portata.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "scheda della luce",
		definition:
			"Una serie di lettere e numeri accanto a una luce sulla carta. B C Bl(2) 8s 14m 12-9M significa: bianco e rosso, lampi a gruppi di due, ogni 8 s, alto 14 m, portata 12 e 9 miglia.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "colori della luce sulla carta",
		definition:
			"Le lettere accanto a una luce sulle carte croate: B bianco, C rosso, Z verde, Ž giallo. Ad esempio B C indica una luce bianca e una rossa, in settori diversi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "luce fissa",
		aka: ["F"],
		definition:
			"Una luce che brilla senza interruzioni. Sulla carta è indicata con la lettera F.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "luce lampeggiante",
		aka: ["lampo", "lam", "Fl"],
		definition:
			"Un ritmo in cui la luce è più breve del buio, meno di 50 lampi al minuto. La sigla internazionale è Fl (le carte croate scrivono Bl); Fl(4) è un gruppo di quattro lampi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "lampo lungo",
		aka: ["LFl"],
		definition:
			"Un lampo che dura almeno 2 s. La sigla internazionale è LFl (le carte croate scrivono DBl). Lo usano il segnale cardinale Sud e quello di acque sicure.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "luce intermittente",
		aka: ["int", "Oc"],
		definition:
			"Un ritmo in cui la luce dura più del buio. La sigla internazionale è Oc (le carte croate scrivono Pk). Non confonderlo con il lampo, dove c'è più buio.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "luce isofase",
		aka: ["iso", "Iso"],
		definition:
			"Un ritmo in cui luce e buio durano uguale. La sigla internazionale è Iso (le carte croate scrivono Izo).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "luce scintillante",
		aka: ["sc", "Q"],
		definition:
			"Lampi che si ripetono da 50 a 79 volte al minuto. La sigla internazionale è Q (le carte croate scrivono K). Le luci dei segnali cardinali lampeggiano in modo rapido.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "luce scintillante rapida",
		aka: ["VQ"],
		definition:
			"Lampi che si ripetono da 80 a 159 volte al minuto, quindi più veloci dei rapidi. La sigla internazionale è VQ (le carte croate scrivono VK).",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "luce Morse A",
		aka: ["Mo(A)"],
		definition:
			"Una luce che lampeggia la lettera A dell'alfabeto Morse (breve, lungo). È uno dei ritmi del segnale di acque sicure, accanto a Iso, Oc o a un lampo lungo ogni 10 s.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "gruppo di lampi",
		aka: ["lampi a gruppi", "Fl(2)", "Fl(2+1)"],
		definition:
			"Lampi in un gruppo: il numero tra parentesi dice quanti si susseguono, ad esempio Fl(2) sono due lampi. Fl(2+1) è due lampi e poi uno: il ritmo di una biforcazione.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "periodo",
		definition:
			"Il tempo in secondi dopo il quale il ritmo si ripete. La scritta 8s significa che il gruppo di lampi si ripete ogni 8 secondi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "altezza della luce",
		aka: ["altezza"],
		definition:
			"L'altezza della luce sul mare, in metri. La scritta 14m significa che la luce è a 14 m sul mare.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "portata",
		definition:
			"La distanza in miglia nautiche (M) a cui si vede la luce. La scritta 12-9M significa che il bianco si vede a 12 miglia e il rosso a 9.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "settore colorato",
		definition:
			"Una parte del cerchio attorno a una luce in cui essa ha un altro colore, di solito rosso. Il settore rosso in genere copre secche e scogli. Controlla sulla carta che cosa contiene e dov'è la via sicura.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "settore bianco",
		definition:
			"Il settore in cui la luce è bianca; di solito indica l'avvicinamento sicuro. Se la luce cambia colore, ne stai uscendo: controlla la posizione sulla carta e, se serve, torna nel bianco.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "settore oscurato",
		definition:
			"Un settore in cui la luce non si vede affatto. Le carte croate lo indicano con la sigla Pot.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "racon",
		definition:
			"Un risponditore radar su un segnale: quando lo colpisce un segnale radar, sullo schermo del radar compare un segnale Morse. Su un nuovo pericolo può essere la lettera D.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "luci del porto",
		definition:
			"Le luci sui frangiflutti all'ingresso di un porto. Viste dal mare, quella sul frangiflutti sinistro è rossa e quella sul destro verde, ed entri tra le due.",
		lesson: "lateralne-oznake",
	},
];

export default terms;
