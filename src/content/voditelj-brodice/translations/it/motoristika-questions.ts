import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Pravilnik o brodicama i jahtama (regolamento su imbarcazioni e yacht), Appendice 7, area 2";

const questions: IQuestion[] = [
	{
		id: "motoristika-001",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "In che ordine si susseguono i tempi di un motore a quattro tempi?",
		options: [
			{
				id: "a",
				text: "Aspirazione, compressione, espansione, scarico",
				correct: true,
			},
			{
				id: "b",
				text: "Compressione, aspirazione, scarico, espansione",
				correct: false,
			},
			{
				id: "c",
				text: "Aspirazione, espansione, compressione, scarico",
				correct: false,
			},
			{
				id: "d",
				text: "Scarico, aspirazione, espansione, compressione",
				correct: false,
			},
		],
		explanation:
			"Il motore prima aspira la miscela (o l'aria) e la comprime, dopo la combustione i gas spingono il pistone (tempo utile) e poi vengono espulsi con lo scarico.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-002",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Come si accende il carburante in un motore diesel?",
		options: [
			{ id: "a", text: "Con la scintilla della candela", correct: false },
			{
				id: "b",
				text: "Si accende da solo nell'aria compressa e molto calda",
				correct: true,
			},
			{
				id: "c",
				text: "Con la fiamma di un riscaldatore sempre acceso",
				correct: false,
			},
			{
				id: "d",
				text: "Il carburatore lo accende prima che entri nel cilindro",
				correct: false,
			},
		],
		explanation:
			"Il diesel comprime aria pura finché si scalda molto. L'iniettore inietta il carburante in quell'aria rovente e questo si accende da solo, per questo il diesel non ha la candela.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-003",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "true-false",
		prompt:
			"Il motore diesel ha la candela e il carburatore, come quello a benzina.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Il diesel non ha né carburatore né candela. Al loro posto ha la pompa ad alta pressione e l'iniettore.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-004",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"In cosa si differenzia il motore a due tempi da quello a quattro tempi?",
		options: [
			{ id: "a", text: "Ha due cilindri invece di quattro", correct: false },
			{
				id: "b",
				text: "Compie il ciclo in un solo giro e non ha valvole, ma luci",
				correct: true,
			},
			{ id: "c", text: "Funziona solo a gasolio", correct: false },
			{ id: "d", text: "Ha il doppio delle valvole", correct: false },
		],
		explanation:
			"Il numero di tempi non c'entra con il numero di cilindri. Il motore a due tempi fa tutto in due tempi, e la miscela entra ed esce dalle luci nel cilindro, che il pistone apre.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-005",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"L'animazione mostra il pistone che sale, con le due valvole chiuse prima della combustione. Che tempo è?",
		media: {
			visual: "four-stroke-engine",
			props: { mode: "four-stroke", stroke: "compression", paused: true },
		},
		options: [
			{ id: "a", text: "Aspirazione", correct: false },
			{ id: "b", text: "Compressione", correct: true },
			{ id: "c", text: "Espansione", correct: false },
			{ id: "d", text: "Scarico", correct: false },
		],
		explanation:
			"Nella compressione le due valvole sono chiuse e il pistone sale e comprime la miscela o l'aria. Anche allo scarico il pistone sale, ma la valvola di scarico è aperta.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-006",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Quale tempo del motore a quattro tempi è l'unico a produrre potenza?",
		options: [
			{ id: "a", text: "Aspirazione", correct: false },
			{ id: "b", text: "Compressione", correct: false },
			{ id: "c", text: "Espansione", correct: true },
			{ id: "d", text: "Scarico", correct: false },
		],
		explanation:
			"Nell'espansione i gas della combustione spingono il pistone verso il basso e così fanno girare l'albero. Gli altri tre tempi consumano una parte di quell'energia.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-007",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "multi",
		prompt:
			"Quali parti appartengono al motore diesel? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Pompa del carburante ad alta pressione",
				correct: true,
			},
			{ id: "b", text: "Iniettore", correct: true },
			{ id: "c", text: "Candela", correct: false },
			{ id: "d", text: "Carburatore", correct: false },
		],
		explanation:
			"Nel diesel il carburante lo inietta la pompa ad alta pressione attraverso l'iniettore. Candela e carburatore li ha il motore a benzina.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-008",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Come si lubrifica un classico motore fuoribordo a benzina a due tempi?",
		options: [
			{
				id: "a",
				text: "Con l'olio del carter spinto dalla pompa dell'olio",
				correct: false,
			},
			{
				id: "b",
				text: "Con olio mescolato al carburante nel rapporto indicato dal costruttore",
				correct: true,
			},
			{
				id: "c",
				text: "Con l'acqua di mare che passa nel motore",
				correct: false,
			},
			{
				id: "d",
				text: "Con grasso applicato una volta all'anno",
				correct: false,
			},
		],
		explanation:
			"Il motore a benzina a due tempi brucia una miscela di benzina e olio, quindi l'olio lubrifica mentre il carburante attraversa il motore. Carter con pompa ce l'ha il motore a quattro tempi.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-009",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Con cosa controlli il livello dell'olio in un motore a quattro tempi?",
		options: [
			{ id: "a", text: "Con l'astina del livello dell'olio", correct: true },
			{ id: "b", text: "Con l'amperometro", correct: false },
			{
				id: "c",
				text: "Con l'indicatore del livello del carburante",
				correct: false,
			},
		],
		explanation:
			"L'olio sta nel carter, e il livello lo indica l'astina con i segni del livello minimo e massimo.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-010",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Cos'è il raffreddamento ad acqua indiretto (a circuito chiuso)?",
		options: [
			{
				id: "a",
				text: "L'acqua di mare passa attraverso il motore e poi esce",
				correct: false,
			},
			{
				id: "b",
				text: "L'acqua dolce circola nel motore e viene raffreddata dall'acqua di mare nello scambiatore di calore",
				correct: true,
			},
			{
				id: "c",
				text: "Il motore è raffreddato da una ventola e dalle alette",
				correct: false,
			},
			{
				id: "d",
				text: "Il motore è raffreddato dall'olio del carter",
				correct: false,
			},
		],
		explanation:
			"Nel raffreddamento indiretto il motore ha un circuito chiuso di acqua dolce. L'acqua di mare raffredda solo quel circuito nello scambiatore di calore, così il sale non entra nel motore.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-011",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Cosa fai con la valvola di presa a mare per il raffreddamento di un motore entrobordo?",
		options: [
			{
				id: "a",
				text: "La apro prima dell'avviamento e dopo lo spegnimento è consigliabile chiuderla",
				correct: true,
			},
			{
				id: "b",
				text: "La tengo sempre chiusa, il motore apre da solo la strada all'acqua",
				correct: false,
			},
			{
				id: "c",
				text: "La apro solo quando il motore si è scaldato",
				correct: false,
			},
			{ id: "d", text: "La apro solo durante la revisione", correct: false },
		],
		explanation:
			"Senza la valvola aperta il motore non ha raffreddamento e si surriscalda. Chiudendola dopo lo spegnimento riduci il rischio che il mare entri nella barca se cede un tubo o una guarnizione.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-012",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "true-false",
		prompt:
			"Se dal fuoribordo non esce il getto di controllo dell'acqua, il raffreddamento probabilmente non funziona.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Il getto di controllo mostra che la pompa spinge l'acqua nel motore. Se manca, riduci l'acceleratore e controlla la presa a mare prima che il motore si surriscaldi.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-013",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "multi",
		prompt:
			"Cosa controlli prima dell'avviamento del motore? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "La quantità di carburante e l'alimentazione fino al motore",
				correct: true,
			},
			{
				id: "b",
				text: "Il livello dell'olio e il sistema di raffreddamento",
				correct: true,
			},
			{ id: "c", text: "Che l'elica sia libera", correct: true },
			{
				id: "d",
				text: "Che l'invertitore sia in posizione di marcia avanti",
				correct: false,
			},
		],
		explanation:
			"Prima dell'avviamento controlli carburante, olio, raffreddamento, batteria e che l'elica sia libera. L'invertitore deve essere in folle, non in marcia.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-014",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Il motore a benzina è installato in un vano chiuso. Cosa devi fare prima dell'avviamento?",
		options: [
			{
				id: "a",
				text: "Ventilare il vano motore con l'aspiratore",
				correct: true,
			},
			{
				id: "b",
				text: "Chiudere la valvola di presa a mare",
				correct: false,
			},
			{
				id: "c",
				text: "Versare un po' di carburante nell'aspirazione",
				correct: false,
			},
			{
				id: "d",
				text: "Niente di particolare, basta girare la chiave",
				correct: false,
			},
		],
		explanation:
			"I vapori di benzina sono più pesanti dell'aria e si raccolgono sul fondo. La scintilla dell'avviamento può incendiarli, perciò prima si ventila il vano con l'aspiratore.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-015",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Cosa mostra il manometro sul quadro del motore?",
		options: [
			{
				id: "a",
				text: "La temperatura dell'acqua di raffreddamento",
				correct: false,
			},
			{ id: "b", text: "La pressione dell'olio", correct: true },
			{ id: "c", text: "La tensione della batteria", correct: false },
			{ id: "d", text: "Il numero di giri", correct: false },
		],
		explanation:
			"Il manometro misura la pressione dell'olio di lubrificazione. La temperatura la mostra il termometro, la tensione il voltmetro e i giri il contagiri.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-016",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Il motore freddo è appena stato avviato. Come vai finché non si scalda?",
		options: [
			{
				id: "a",
				text: "A tutto gas, per scaldarlo più in fretta",
				correct: false,
			},
			{
				id: "b",
				text: "Piano, senza troppi giri e senza pieno carico",
				correct: true,
			},
			{
				id: "c",
				text: "Non si può partire prima che sia passata mezz'ora",
				correct: false,
			},
		],
		explanation:
			"Il motore freddo non è ancora ben lubrificato e le parti non sono alla temperatura di esercizio. Andare piano lo scalda senza usurarlo inutilmente.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-017",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"A cosa serve il cordino di sicurezza (interruttore) del fuoribordo?",
		options: [
			{
				id: "a",
				text: "Spegne il motore se chi è al timone cade o si allontana dai comandi",
				correct: true,
			},
			{
				id: "b",
				text: "Tiene il motore sollevato quando navighi in acque basse",
				correct: false,
			},
			{
				id: "c",
				text: "Mette a massa il motore durante il rifornimento",
				correct: false,
			},
			{
				id: "d",
				text: "Serve da cima di riserva per l'avviamento",
				correct: false,
			},
		],
		explanation:
			"Il cordino si aggancia a chi guida. Se questa persona cade in mare o lascia il posto di guida, il cordino stacca l'interruttore e il motore si spegne, così la barca non parte da sola.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-018",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "multi",
		prompt:
			"Quali segnali indicano un guasto al motore? Seleziona tutte le risposte corrette.",
		options: [
			{
				id: "a",
				text: "Calo improvviso della pressione dell'olio",
				correct: true,
			},
			{ id: "b", text: "Aumento continuo della temperatura", correct: true },
			{ id: "c", text: "Calo della tensione sul voltmetro", correct: true },
			{
				id: "d",
				text: "Rumore regolare e getto di controllo costante",
				correct: false,
			},
		],
		explanation:
			"Un calo della pressione dell'olio, della tensione o dei giri e un aumento della temperatura significano che qualcosa non va. Rumore regolare e getto costante sono segno che è tutto a posto.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-019",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "La temperatura del motore sale. Qual è il primo passo corretto?",
		options: [
			{
				id: "a",
				text: "Dare più gas per raffreddare meglio il motore con il vento",
				correct: false,
			},
			{
				id: "b",
				text: "Ridurre l'acceleratore e tenere d'occhio la temperatura, poi controllare la presa a mare",
				correct: true,
			},
			{
				id: "c",
				text: "Versare acqua di mare fredda sul motore",
				correct: false,
			},
			{
				id: "d",
				text: "Non fare niente finché non scatta l'allarme",
				correct: false,
			},
		],
		explanation:
			"Meno carico significa meno calore. Cause frequenti del surriscaldamento sono la girante consumata, la presa a mare intasata (sacchetto, alghe) o la valvola chiusa.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-020",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "La pressione dell'olio scende di colpo quasi a zero. Cosa fai?",
		options: [
			{ id: "a", text: "Spengo subito il motore", correct: true },
			{
				id: "b",
				text: "Proseguo fino al porto e controllo là",
				correct: false,
			},
			{
				id: "c",
				text: "Do più gas, così la pompa spinge l'olio con più forza",
				correct: false,
			},
		],
		explanation:
			"Senza pressione dell'olio le parti del motore lavorano senza lubrificazione e si danneggiano in fretta. Spegni il motore, controlla il livello dell'olio e cerca la perdita.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-021",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Un vecchio motore a benzina a due tempi si avvia a fatica e perde colpi. Cosa controlli per prima cosa?",
		options: [
			{
				id: "a",
				text: "La candela, perché in un due tempi si sporca facilmente d'olio e di residui carboniosi",
				correct: true,
			},
			{ id: "b", text: "L'iniettore", correct: false },
			{
				id: "c",
				text: "Il livello dell'elettrolito nella batteria",
				correct: false,
			},
			{
				id: "d",
				text: "Il filtro della cassa di zavorra",
				correct: false,
			},
		],
		explanation:
			"Nel motore a due tempi l'olio della miscela può sporcare la candela, che così non fa una buona scintilla. L'iniettore ce l'ha il diesel, non il motore a benzina.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-022",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Il motore si è spento vicino alla costa e non riesci ad avviarlo, mentre il vento ti porta verso gli scogli. La profondità è 6 m. Qual è la prima cosa da fare?",
		options: [
			{
				id: "a",
				text: "Gettare l'ancora per non farti portare verso la costa, poi cercare il guasto o chiedere aiuto",
				correct: true,
			},
			{
				id: "b",
				text: "Smontare il motore finché non trovi il guasto",
				correct: false,
			},
			{
				id: "c",
				text: "Saltare in mare e spingere la barca",
				correct: false,
			},
			{
				id: "d",
				text: "Aspettare che il vento si calmi da solo",
				correct: false,
			},
		],
		explanation:
			"Il pericolo maggiore è l'incaglio, quindi prima fermi la barca con l'ancora. Solo dopo cerchi il guasto con calma e, se serve, chiami aiuto via radio VHF (PAN PAN).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-023",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Nel vano motore brucia il carburante. Cosa non devi fare?",
		options: [
			{
				id: "a",
				text: "Chiudere l'alimentazione del carburante",
				correct: false,
			},
			{ id: "b", text: "Spegnere il fuoco con l'acqua", correct: true },
			{
				id: "c",
				text: "Usare un estintore a CO₂ o a polvere",
				correct: false,
			},
			{ id: "d", text: "Spegnere il motore", correct: false },
		],
		explanation:
			"Il carburante galleggia sull'acqua, quindi l'acqua lo sparge e il fuoco si allarga. Spegni il motore, chiudi il carburante e le aperture, poi spegni con un estintore a CO₂ o a polvere.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-024",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "Che tipo di corrente fornisce la batteria?",
		options: [
			{ id: "a", text: "Solo continua", correct: true },
			{ id: "b", text: "Solo alternata", correct: false },
			{
				id: "c",
				text: "Continua o alternata, a seconda dell'interruttore",
				correct: false,
			},
		],
		explanation:
			"La batteria fornisce esclusivamente corrente continua. Per questo la radio VHF e gli altri apparecchi di bordo sono alimentati in corrente continua.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-025",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Colleghi in serie due batterie da 12 V (il positivo di una al negativo dell'altra). Qual è la tensione?",
		options: [
			{ id: "a", text: "12 V", correct: false },
			{ id: "b", text: "24 V", correct: true },
			{ id: "c", text: "6 V", correct: false },
			{ id: "d", text: "48 V", correct: false },
		],
		explanation:
			"Il collegamento in serie somma la tensione: 12 V + 12 V = 24 V. Il collegamento in parallelo mantiene 12 V e somma la capacità.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-026",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Il livello dell'elettrolito nella batteria al piombo è sceso. Con cosa lo rabbocchi?",
		options: [
			{ id: "a", text: "Con acqua distillata", correct: true },
			{ id: "b", text: "Con acqua di mare", correct: false },
			{ id: "c", text: "Con acqua del rubinetto", correct: false },
			{ id: "d", text: "Con acido solforico nuovo", correct: false },
		],
		explanation:
			"Dall'elettrolito evapora l'acqua, l'acido resta. Per questo si rabbocca con acqua distillata, finché il livello arriva a circa 1 cm sopra le piastre.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-027",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "true-false",
		prompt:
			"La batteria al piombo durante la ricarica può liberare gas esplosivo, quindi va tenuta in un vano ventilato.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Durante la ricarica si forma idrogeno, che con l'aria dà una miscela esplosiva. Ventilare ed evitare le scintille previene l'esplosione.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-028",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Dove stanno i passeggeri mentre fai rifornimento?",
		options: [
			{
				id: "a",
				text: "Scendono a terra e a bordo resta solo l'equipaggio",
				correct: true,
			},
			{
				id: "b",
				text: "Restano a bordo, ma non possono fumare",
				correct: false,
			},
			{
				id: "c",
				text: "Restano in cabina con la porta chiusa",
				correct: false,
			},
		],
		explanation:
			"Se scoppia un incendio o un'esplosione, a bordo deve esserci il minor numero di persone possibile. I passeggeri risalgono solo quando il rifornimento è finito e il vano motore è ventilato.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-029",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "multi",
		prompt:
			"Cosa devi fare prima del rifornimento? Seleziona tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Spegnere il motore", correct: true },
			{ id: "b", text: "Preparare l'estintore", correct: true },
			{ id: "c", text: "Chiudere i boccaporti sul ponte", correct: true },
			{
				id: "d",
				text: "Accendere l'aspiratore nel vano motore e lasciare il motore in folle",
				correct: false,
			},
		],
		explanation:
			"Il motore deve essere spento, l'estintore pronto e i boccaporti chiusi, così i vapori non entrano all'interno. Il motore si avvia solo dopo il rifornimento e la ventilazione.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-030",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Un po' di carburante si è versato sul ponte. Cosa fai?",
		options: [
			{ id: "a", text: "Lo lavo via con l'acqua in mare", correct: false },
			{
				id: "b",
				text: "Lo asciugo con uno straccio asciutto o con un assorbente e lo smaltisco nel punto indicato",
				correct: true,
			},
			{ id: "c", text: "Lo lascio evaporare", correct: false },
			{
				id: "d",
				text: "Lo cospargo di detersivo e lo lavo via",
				correct: false,
			},
		],
		explanation:
			"Lavandolo, il carburante finirebbe solo in mare. Lo assorbi e lo smaltisci come rifiuto, e i vapori si disperdono con la ventilazione.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-031",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Il rifornimento è finito. In che ordine continui?",
		options: [
			{
				id: "a",
				text: "Ventilo il vano motore, avvio il motore, faccio salire i passeggeri",
				correct: true,
			},
			{
				id: "b",
				text: "Faccio salire i passeggeri, avvio il motore, ventilo strada facendo",
				correct: false,
			},
			{
				id: "c",
				text: "Avvio il motore, faccio salire i passeggeri, la ventilazione non serve",
				correct: false,
			},
		],
		explanation:
			"I vapori vanno eliminati prima della prima scintilla dell'avviamento. I passeggeri salgono per ultimi, quando è sicuro che il motore funziona senza problemi.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-032",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Cosa fai a bordo con l'olio esausto del motore?",
		options: [
			{
				id: "a",
				text: "Lo raccolgo in un contenitore e lo consegno a terra",
				correct: true,
			},
			{
				id: "b",
				text: "Lo butto in mare lontano dalla costa",
				correct: false,
			},
			{
				id: "c",
				text: "Lo mescolo al carburante e lo consumo",
				correct: false,
			},
			{ id: "d", text: "Lo verso in sentina", correct: false },
		],
		explanation:
			"A bordo deve esserci un contenitore per l'olio esausto. L'olio e tutti i derivati del petrolio non vanno in mare, né vicino né lontano dalla costa.",
		ruleRef: `MARPOL Allegato I; ${DODATAK_7}`,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-033",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt:
			"Dalla tua barca è fuoriuscito dell'olio in mare. Cosa è giusto fare?",
		options: [
			{
				id: "a",
				text: "Allontanarsi prima che qualcuno se ne accorga",
				correct: false,
			},
			{
				id: "b",
				text: "Fermare la fonte, circoscrivere e assorbire la macchia e avvisare la capitaneria di porto",
				correct: true,
			},
			{
				id: "c",
				text: "Cospargere la macchia di detersivo perché affondi",
				correct: false,
			},
			{
				id: "d",
				text: "Rompere la macchia passandoci in mezzo con il motore",
				correct: false,
			},
		],
		explanation:
			"Chi comanda deve impedire subito che la macchia si allarghi e segnalare lo sversamento alla capitaneria, che organizza la bonifica. Il detersivo non elimina l'olio, lo disperde soltanto nel mare.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-034",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "true-false",
		prompt:
			"L'acqua oleosa della sentina puoi pomparla in mare se sei abbastanza lontano dalla costa.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"L'olio non va in mare, a qualsiasi distanza. L'olio della sentina raccoglilo con un assorbente e consegnalo in porto.",
		ruleRef: "MARPOL Allegato I",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-035",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Dove vanno le acque nere di una barca con serbatoio?",
		options: [
			{
				id: "a",
				text: "Si raccolgono nel serbatoio e si svuotano all'impianto di scarico del porto o della marina",
				correct: true,
			},
			{
				id: "b",
				text: "Si scaricano in mare appena il serbatoio è mezzo pieno",
				correct: false,
			},
			{
				id: "c",
				text: "Si mescolano al carburante e bruciano nel motore",
				correct: false,
			},
		],
		explanation:
			"Il serbatoio conserva le acque nere finché non le consegni a terra. Scaricare in mare le acque reflue sanitarie non è consentito.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (regolamento su imbarcazioni, piccole barche e yacht), NN 13/20, 4.1.16",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
