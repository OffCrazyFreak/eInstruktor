import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "plovne-oznake-001",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "In quale regione IALA si trova il Mare Adriatico?",
		options: [
			{ id: "a", text: "Nella regione A", correct: true },
			{ id: "b", text: "Nella regione B", correct: false },
			{
				id: "c",
				text: "L'Adriatico ha un sistema speciale tutto suo",
				correct: false,
			},
			{
				id: "d",
				text: "L'Adriatico settentrionale è nella regione A e quello meridionale nella regione B",
				correct: false,
			},
		],
		explanation:
			"Tutta l'Europa, quindi anche l'Adriatico, è nella regione A dell'IALA. Lì il lato di sinistra del canale navigabile è rosso e quello di dritta è verde.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-002",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Chi posa e mantiene in Croazia fari e boe?",
		options: [
			{
				id: "a",
				text: "L'Istituto idrografico croato (Hrvatski hidrografski institut, HHI)",
				correct: false,
			},
			{
				id: "b",
				text: "Plovput, con sede a Split (Spalato)",
				correct: true,
			},
			{
				id: "c",
				text: "Il Ministero dell'Interno (Ministarstvo unutarnjih poslova)",
				correct: false,
			},
			{ id: "d", text: "Ogni marina per conto suo", correct: false },
		],
		explanation:
			"Le opere per la sicurezza della navigazione (fari, luci e segnali) le posa e le mantiene Plovput, il servizio croato per i segnalamenti marittimi, con sede a Split. L'HHI pubblica carte nautiche e manuali.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-003",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Che cosa sono IALA A e IALA B?",
		options: [
			{
				id: "a",
				text: "Due tipi di segnale: A sono i laterali, B sono i cardinali",
				correct: false,
			},
			{
				id: "b",
				text: "Due regioni del mondo che colorano in modo diverso il lato di sinistra e quello di dritta del canale navigabile",
				correct: true,
			},
			{
				id: "c",
				text: "Due categorie di skipper (voditelj brodice)",
				correct: false,
			},
			{ id: "d", text: "Segnali diurni e segnali notturni", correct: false },
		],
		explanation:
			"A e B sono regioni. Nella regione A (Europa) a sinistra c'è il rosso, nella regione B (Americhe, Giappone, Corea, Filippine) a sinistra c'è il verde. I segnali laterali e cardinali sono tipi di segnale e ci sono in entrambe le regioni.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-004",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt:
			"In base a che cosa si stabilisce qual è il lato di sinistra e qual è il lato di dritta del canale navigabile?",
		options: [
			{
				id: "a",
				text: "In base al senso convenzionale del segnalamento (smjer označavanja): quando arrivi dal mare verso il porto",
				correct: true,
			},
			{ id: "b", text: "In base alla direzione del vento", correct: false },
			{
				id: "c",
				text: "Sempre guardando da nord verso sud",
				correct: false,
			},
			{
				id: "d",
				text: "In base alla direzione in cui stai navigando in quel momento",
				correct: false,
			},
		],
		explanation:
			"I segnali laterali sono posati per il senso convenzionale del segnalamento, cioè dal mare verso il porto o risalendo un canale. Quando esci, i lati sono invertiti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-005",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Stai entrando in un porto e davanti a te vedi una boa rossa. Da quale lato la lasci?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "port", direction: "inbound" },
		},
		options: [
			{ id: "a", text: "A sinistra", correct: true },
			{ id: "b", text: "A dritta", correct: false },
			{ id: "c", text: "Non importa", correct: false },
			{
				id: "d",
				text: "Non passi accanto a essa, indica il divieto di ingresso",
				correct: false,
			},
		],
		explanation:
			"Nella regione A un segnale laterale rosso segna il lato di sinistra del canale quando entri. Lascialo a sinistra.",
		ruleRef: "IALA regione A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-006",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Quale miraglio ha il segnale laterale di dritta nella regione A?",
		options: [
			{
				id: "a",
				text: "Un cono verde con il vertice in alto",
				correct: true,
			},
			{ id: "b", text: "Un cilindro rosso", correct: false },
			{ id: "c", text: "Due sfere nere", correct: false },
			{ id: "d", text: "Una croce gialla (X)", correct: false },
		],
		explanation:
			"Il lato di dritta è verde e il miraglio è un cono verde con il vertice in alto. Il lato di sinistra ha un cilindro rosso.",
		ruleRef: "IALA regione A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-007",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Che forma ha la boa laterale di sinistra nella regione A?",
		options: [
			{ id: "a", text: "Cono", correct: false },
			{ id: "b", text: "Cilindro (o pilone)", correct: true },
			{ id: "c", text: "Sfera", correct: false },
			{ id: "d", text: "Croce", correct: false },
		],
		explanation:
			"Il segnale di sinistra è un cilindro (o un pilone o un'asta) di colore rosso. Quello di dritta è un cono (o un pilone) di colore verde.",
		ruleRef: "IALA regione A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-008",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Stai uscendo da un porto lungo un canale segnalato con segnali laterali. Da quale lato lasci i segnali verdi?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "starboard", direction: "outbound" },
		},
		options: [
			{ id: "a", text: "A dritta", correct: false },
			{ id: "b", text: "A sinistra", correct: true },
			{
				id: "c",
				text: "I segnali verdi valgono solo per l'entrata",
				correct: false,
			},
			{
				id: "d",
				text: "Passi in mezzo a due segnali verdi",
				correct: false,
			},
		],
		explanation:
			"I segnali sono posati per l'entrata. Quando esci, tutto è invertito: il verde resta alla tua sinistra e il rosso alla tua dritta.",
		ruleRef: "IALA regione A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-009",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Di notte ti avvicini all'ingresso di un porto. Come sono disposte le luci del porto viste dal mare?",
		options: [
			{ id: "a", text: "Rossa a sinistra, verde a dritta", correct: true },
			{ id: "b", text: "Verde a sinistra, rossa a dritta", correct: false },
			{ id: "c", text: "Entrambe bianche", correct: false },
			{ id: "d", text: "Gialla a sinistra, bianca a dritta", correct: false },
		],
		explanation:
			"Guardando dal mare verso l'ingresso, a sinistra c'è la luce rossa e a dritta quella verde. Entri passando in mezzo.",
		ruleRef: "IALA regione A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-010",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "true-false",
		prompt: "Se il segnale laterale di dritta ha una luce, questa è verde.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"La luce di un segnale laterale ha lo stesso colore del segnale: quello di dritta, verde, ha la luce verde; quello di sinistra, rosso, ha la luce rossa.",
		ruleRef: "IALA regione A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-011",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt:
			"A una biforcazione del canale (račvanje kanala) stai entrando e vedi un segnale rosso con una larga fascia verde. Dov'è il canale principale?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "preferred-channel-starboard", direction: "inbound" },
		},
		options: [
			{
				id: "a",
				text: "A dritta, il segnale lo lasci a sinistra",
				correct: true,
			},
			{
				id: "b",
				text: "A sinistra, il segnale lo lasci a dritta",
				correct: false,
			},
			{
				id: "c",
				text: "I due canali sono ugualmente buoni",
				correct: false,
			},
			{
				id: "d",
				text: "Il segnale significa che il canale è chiuso",
				correct: false,
			},
		],
		explanation:
			"Il colore di base è il rosso, quindi il segnale si comporta come un segnale laterale di sinistra: resta alla tua sinistra e il canale principale va a dritta. La sua luce è rossa, con caratteristica Fl(2+1).",
		ruleRef: "IALA regione A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-012",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt: "A quali segnali è riservata la caratteristica composta Fl(2+1)?",
		options: [
			{
				id: "a",
				text: "Ai segnali di biforcazione del canale",
				correct: true,
			},
			{ id: "b", text: "Ai segnali cardinali", correct: false },
			{ id: "c", text: "Ai segnali di acque sicure", correct: false },
			{ id: "d", text: "A tutte le luci dei porti", correct: false },
		],
		explanation:
			"I normali segnali laterali possono avere qualsiasi caratteristica tranne Fl(2+1). Questa caratteristica (due lampi, poi uno) ce l'hanno solo i segnali di biforcazione.",
		ruleRef: "IALA regione A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-013",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Di che colori sono i segnali cardinali?",
		options: [
			{ id: "a", text: "Neri e gialli", correct: true },
			{ id: "b", text: "Rossi e bianchi", correct: false },
			{ id: "c", text: "Neri e rossi", correct: false },
			{ id: "d", text: "Blu e gialli", correct: false },
		],
		explanation:
			"Tutti e quattro i segnali cardinali sono gialli e neri e si differenziano per la disposizione dei colori e per il miraglio di due coni neri.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-014",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Da quale lato passi accanto a un segnale cardinale nord (N)?",
		media: { visual: "cardinal-quadrant", props: { mark: "N" } },
		options: [
			{ id: "a", text: "Dal lato nord", correct: true },
			{ id: "b", text: "Dal lato sud", correct: false },
			{ id: "c", text: "Da qualsiasi lato", correct: false },
			{ id: "d", text: "Dal lato est", correct: false },
		],
		explanation:
			"Il nome del segnale cardinale dice dov'è l'acqua sicura. Con il segnale nord l'acqua sicura è a nord di esso e il pericolo è a sud.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-015",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Il miraglio è formato da due coni neri, entrambi con il vertice in alto. Che segnale è?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "N" },
		},
		options: [
			{ id: "a", text: "Cardinale nord", correct: true },
			{ id: "b", text: "Cardinale sud", correct: false },
			{ id: "c", text: "Cardinale est", correct: false },
			{ id: "d", text: "Laterale di dritta", correct: false },
		],
		explanation:
			"Due vertici in alto indicano il nord. Il sud ha due vertici in basso, l'est ha le basi una verso l'altra, l'ovest ha i vertici uno verso l'altro.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-016",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Il miraglio è formato da due coni neri, entrambi con il vertice in basso. Che segnale è?",
		options: [
			{ id: "a", text: "Cardinale nord", correct: false },
			{ id: "b", text: "Cardinale sud", correct: true },
			{ id: "c", text: "Cardinale ovest", correct: false },
			{ id: "d", text: "Pericolo isolato", correct: false },
		],
		explanation:
			"I vertici in basso indicano il sud. L'acqua sicura è a sud del segnale.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-017",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Il segnale è nero con una larga fascia gialla al centro e i coni in cima sono rivolti con le basi uno verso l'altro. Che segnale è?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "E" },
		},
		options: [
			{ id: "a", text: "Cardinale ovest", correct: false },
			{ id: "b", text: "Cardinale est", correct: true },
			{ id: "c", text: "Cardinale sud", correct: false },
			{ id: "d", text: "Segnale di acque sicure", correct: false },
		],
		explanation:
			"Il segnale est ha i coni base contro base (a forma di rombo). I vertici puntano in alto e in basso, quindi il nero è in alto e in basso, con la fascia gialla al centro.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-018",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Il segnale è giallo con una larga fascia nera al centro e i coni in cima sono rivolti con i vertici uno verso l'altro. Che segnale è?",
		options: [
			{ id: "a", text: "Cardinale ovest", correct: true },
			{ id: "b", text: "Cardinale est", correct: false },
			{ id: "c", text: "Cardinale nord", correct: false },
			{ id: "d", text: "Segnale speciale", correct: false },
		],
		explanation:
			"Il segnale ovest ha i coni vertice contro vertice (a forma di clessidra). I vertici puntano verso il centro, quindi la fascia nera è al centro.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-019",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Un segnale cardinale è giallo in alto e nero in basso. Che segnale è?",
		options: [
			{ id: "a", text: "Nord", correct: false },
			{ id: "b", text: "Sud", correct: true },
			{ id: "c", text: "Est", correct: false },
			{ id: "d", text: "Ovest", correct: false },
		],
		explanation:
			"I vertici dei coni indicano dov'è il nero. Il sud ha i vertici in basso, quindi la parte inferiore è nera e quella superiore gialla. Il nord è il contrario: nero in alto, giallo in basso.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-020",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Proprio davanti alla prua vedi un segnale cardinale sud (S). Come lo passi in sicurezza?",
		media: { visual: "cardinal-quadrant", props: { mark: "S" } },
		options: [
			{ id: "a", text: "Passerò a sud del segnale", correct: true },
			{ id: "b", text: "Passerò a nord del segnale", correct: false },
			{
				id: "c",
				text: "Passerò rasente al segnale da qualsiasi lato",
				correct: false,
			},
			{ id: "d", text: "Devo fermarmi e aspettare", correct: false },
		],
		explanation:
			"Il segnale sud dice che l'acqua sicura è a sud di esso. Il pericolo è a nord, quindi aggiri il segnale dal suo lato sud.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-021",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Di che colore è la luce dei segnali cardinali?",
		options: [
			{ id: "a", text: "Bianca", correct: true },
			{ id: "b", text: "Gialla", correct: false },
			{ id: "c", text: "Rossa", correct: false },
			{ id: "d", text: "Alternativamente rossa e verde", correct: false },
		],
		explanation:
			"Tutti i segnali cardinali hanno la luce bianca. Li distingui dal numero di lampi rapidi.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-022",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Di notte vedi una luce bianca: tre lampi molto rapidi, poi buio, ogni 5 secondi (VQ(3) 5s). Che segnale è?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "VQ(3) 5s", color: "W" },
		},
		options: [
			{ id: "a", text: "Cardinale est", correct: true },
			{ id: "b", text: "Cardinale ovest", correct: false },
			{ id: "c", text: "Cardinale sud", correct: false },
			{ id: "d", text: "Pericolo isolato", correct: false },
		],
		explanation:
			"Il numero di lampi segue l'orologio: l'est è alle 3, quindi ha 3 lampi. Il sud ne ha 6 (più un lampo lungo), l'ovest 9, il nord si accende senza interruzione.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-023",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "A quale segnale appartiene la luce Q(6)+LFl 15s?",
		options: [
			{ id: "a", text: "Al cardinale sud", correct: true },
			{ id: "b", text: "Al cardinale est", correct: false },
			{
				id: "c",
				text: "Al segnale di biforcazione del canale",
				correct: false,
			},
			{ id: "d", text: "Al segnale di acque sicure", correct: false },
		],
		explanation:
			"Sei lampi rapidi e uno lungo indicano il sud. Il lampo lungo è aggiunto per non confondere il sei con il tre o con il nove.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-024",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Un segnale cardinale emette lampi bianchi rapidi senza interruzione. Che segnale è?",
		options: [
			{ id: "a", text: "Nord", correct: true },
			{ id: "b", text: "Est", correct: false },
			{ id: "c", text: "Sud", correct: false },
			{ id: "d", text: "Ovest", correct: false },
		],
		explanation:
			"Il nord è alle 12, quindi non c'è un gruppo: il segnale lampeggia in modo continuo, Q o VQ.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-025",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "multi",
		prompt:
			"Quali luci può avere il segnale cardinale ovest (W)? Scegli tutte le risposte giuste.",
		options: [
			{ id: "a", text: "VQ(9) 10s", correct: true },
			{ id: "b", text: "Q(9) 15s", correct: true },
			{ id: "c", text: "Q(3) 10s", correct: false },
			{ id: "d", text: "VQ(6)+LFl 10s", correct: false },
		],
		explanation:
			"L'ovest è alle 9, quindi ha un gruppo di 9 lampi: VQ(9) ogni 10 s o Q(9) ogni 15 s. Q(3) è dell'est e VQ(6)+LFl del sud.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-026",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Che cosa segna un segnale con due sfere nere, una sopra l'altra, come miraglio?",
		media: { visual: "iala-buoy-explorer", props: { mark: "isolated-danger" } },
		options: [
			{ id: "a", text: "Un pericolo isolato", correct: true },
			{ id: "b", text: "Acque sicure", correct: false },
			{ id: "c", text: "Un ancoraggio", correct: false },
			{ id: "d", text: "L'ingresso di un porto", correct: false },
		],
		explanation:
			"Due sfere nere stanno sul segnale di pericolo isolato. Il corpo è nero con una o più larghe fasce rosse.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-027",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Una boa a strisce verticali rosse e bianche con una sfera rossa in cima segna:",
		options: [
			{
				id: "a",
				text: "Acque sicure attorno al segnale, per esempio l'inizio di un canale navigabile",
				correct: true,
			},
			{ id: "b", text: "Un nuovo pericolo", correct: false },
			{ id: "c", text: "Il lato di sinistra di un canale", correct: false },
			{ id: "d", text: "Una zona con divieto di navigazione", correct: false },
		],
		explanation:
			"Il segnale di acque sicure dice che l'acqua attorno a esso è sicura. Si trova spesso all'imboccatura o a metà di un canale navigabile.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-028",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Una boa gialla con una croce gialla a forma di lettera X in cima è:",
		options: [
			{
				id: "a",
				text: "Un segnale speciale (per esempio il limite di una zona balneare o di una zona con uno scopo speciale)",
				correct: true,
			},
			{ id: "b", text: "Un segnale di nuovo pericolo", correct: false },
			{ id: "c", text: "Un segnale cardinale", correct: false },
			{ id: "d", text: "Un segnale di acque sicure", correct: false },
		],
		explanation:
			"I segnali speciali sono gialli, con una X gialla in cima e una luce gialla. Segnano zone con uno scopo speciale, non una rotta da seguire.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-029",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Un segnale a strisce verticali blu e gialle con una croce gialla diritta in cima segna:",
		media: { visual: "iala-buoy-explorer", props: { mark: "new-danger" } },
		options: [
			{
				id: "a",
				text: "Un nuovo pericolo non ancora riportato sulle carte nautiche, per esempio un relitto recente",
				correct: true,
			},
			{ id: "b", text: "Una persona subacquea in immersione", correct: false },
			{ id: "c", text: "Il limite di una zona balneare", correct: false },
			{
				id: "d",
				text: "Il canale principale a una biforcazione",
				correct: false,
			},
		],
		explanation:
			"Il segnale blu e giallo con una croce gialla diritta segna un nuovo pericolo. La sua luce è alternativamente blu e gialla. Tienitene alla larga, perché il pericolo non è ancora sulle carte nautiche.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-030",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"Attorno a un segnale di pericolo isolato si può navigare da tutti i lati, ma a distanza di sicurezza.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Il pericolo isolato è un piccolo pericolo (scoglio, relitto) circondato da acque navigabili. Puoi aggirarlo da qualsiasi lato, ma non passargli vicino.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-031",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Che luce ha il segnale di pericolo isolato?",
		options: [
			{
				id: "a",
				text: "Bianca, gruppo di due lampi, Fl(2)",
				correct: true,
			},
			{ id: "b", text: "Rossa, Fl(2+1)", correct: false },
			{ id: "c", text: "Gialla, qualsiasi caratteristica", correct: false },
			{ id: "d", text: "Bianca isofase", correct: false },
		],
		explanation:
			"Due lampi ricordano le due sfere in cima. La luce bianca isofase ce l'ha il segnale di acque sicure.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-032",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Quale luce può avere il segnale di acque sicure?",
		options: [
			{ id: "a", text: "Bianca isofase (Iso)", correct: true },
			{ id: "b", text: "Bianca VQ(3) 5s", correct: false },
			{ id: "c", text: "Rossa Fl(2+1)", correct: false },
			{ id: "d", text: "Gialla Q", correct: false },
		],
		explanation:
			"Il segnale di acque sicure ha una luce bianca che si distingue chiaramente da quelle dei pericoli: isofase, intermittente (Oc), un lampo lungo ogni 10 s o Morse A.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-033",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"La caratteristica di un faro è B C Bl(4) 10s 21m 15-10M. Che cosa significa «10s»?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "L'intero gruppo di quattro lampi si ripete ogni 10 secondi",
				correct: true,
			},
			{ id: "b", text: "Ogni lampo dura 10 secondi", correct: false },
			{ id: "c", text: "La luce si vede a 10 miglia", correct: false },
			{
				id: "d",
				text: "Tra un lampo e l'altro ci sono 10 secondi di buio",
				correct: false,
			},
		],
		explanation:
			"Il numero con «s» è il periodo: il tempo dall'inizio di un gruppo di lampi all'inizio del successivo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-034",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Nella caratteristica B C Bl(4) 10s 21m 15-10M, che cosa significa «21m»?",
		options: [
			{
				id: "a",
				text: "L'altezza della luce sul livello del mare",
				correct: true,
			},
			{
				id: "b",
				text: "La profondità del mare sotto il faro",
				correct: false,
			},
			{ id: "c", text: "La distanza dalla costa", correct: false },
			{ id: "d", text: "L'altezza della torre dal suolo", correct: false },
		],
		explanation:
			"Il numero con «m» è l'altezza della luce sulla superficie del mare, in metri. Più la luce è alta, da più lontano si vede.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-035",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Nella caratteristica B C Bl(4) 10s 21m 15-10M, che cosa significa «15-10M»?",
		options: [
			{
				id: "a",
				text: "La luce bianca si vede a 15 miglia, quella rossa a 10 miglia",
				correct: true,
			},
			{ id: "b", text: "La luce funziona dalle 15 alle 10", correct: false },
			{
				id: "c",
				text: "Il settore della luce va da 15° a 10°",
				correct: false,
			},
			{
				id: "d",
				text: "Il faro è alto 15 m e largo 10 m",
				correct: false,
			},
		],
		explanation:
			"M è il miglio nautico. I numeri seguono l'ordine dei colori all'inizio: il primo (15) è per il bianco (B), il secondo (10) per il rosso (C).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-036",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Che cosa significa luce isofase (Iso, sulle carte croate Izo)?",
		options: [
			{
				id: "a",
				text: "Luce e buio durano lo stesso tempo",
				correct: true,
			},
			{
				id: "b",
				text: "La luce resta accesa senza interruzione",
				correct: false,
			},
			{ id: "c", text: "La luce cambia colore", correct: false },
			{
				id: "d",
				text: "La luce lampeggia in modo molto rapido",
				correct: false,
			},
		],
		explanation:
			"Con Iso 4s la luce resta accesa 2 s, il buio dura 2 s, e poi si ripete.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-037",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Come si comporta la luce intermittente (Oc)?",
		options: [
			{
				id: "a",
				text: "La luce dura più del buio e ogni tanto un breve buio la interrompe",
				correct: true,
			},
			{
				id: "b",
				text: "Il buio dura più della luce, quindi vedi brevi lampi",
				correct: false,
			},
			{ id: "c", text: "Luce e buio durano lo stesso tempo", correct: false },
			{ id: "d", text: "La luce si spegne con la nebbia", correct: false },
		],
		explanation:
			"La luce intermittente (Oc) è il contrario della luce a lampi (Fl): con Oc prevale la luce, con Fl prevale il buio.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-038",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Di notte ti avvicini a un faro nel suo settore bianco. All'improvviso la luce diventa rossa. Che cosa fai?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M", showSectors: true },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Cambio rotta per tornare nel settore bianco, perché il rosso di solito copre un pericolo",
				correct: true,
			},
			{
				id: "b",
				text: "Continuo sulla stessa rotta, il colore non conta",
				correct: false,
			},
			{
				id: "c",
				text: "Accelero per passare il prima possibile",
				correct: false,
			},
			{ id: "d", text: "Navigo dritto verso il faro", correct: false },
		],
		explanation:
			"Il rosso e gli altri settori colorati coprono di solito secche e scogli. Naviga nel settore bianco e, se entri in un altro, cambia rotta ed esci da lì.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-039",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "true-false",
		prompt: "Un lampo lungo (LFl) dura almeno 2 secondi.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Secondo la definizione dell'IALA un lampo lungo dura almeno 2 secondi.",
		ruleRef: "Sistema di segnalamento marittimo IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-040",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Sulla carta, intorno a un faro, una parte di cerchio delimitata da linee tratteggiate è indicata con «Pot». Che cosa significa?",
		options: [
			{
				id: "a",
				text: "In quel settore la luce non si vede (settore oscurato, zatamnjenje)",
				correct: true,
			},
			{
				id: "b",
				text: "In quel settore la luce è più forte",
				correct: false,
			},
			{ id: "c", text: "Lì c'è un ancoraggio", correct: false },
			{ id: "d", text: "Lì c'è un cavo sottomarino", correct: false },
		],
		explanation:
			"«Pot» è il settore oscurato: da quella direzione non vedi la luce, di solito perché la copre la terraferma.",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
