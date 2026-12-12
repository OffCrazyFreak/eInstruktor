import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "izbjegavanje-sudara-001",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Come riconosci più facilmente che c'è rischio di abbordaggio con un'unità che si avvicina?",
		media: {
			visual: "collision-situations",
			props: { focus: "constant-bearing" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "La direzione in cui la vedi (rilevamento, azimut) non cambia e lei si avvicina sempre di più",
				correct: true,
			},
			{ id: "b", text: "L'unità è più grande della tua", correct: false },
			{
				id: "c",
				text: "L'unità si sposta in fretta verso la tua poppa",
				correct: false,
			},
			{
				id: "d",
				text: "L'unità ha i fanali laterali accesi",
				correct: false,
			},
		],
		explanation:
			"Se vedi l'unità sempre nella stessa direzione e la distanza diminuisce, le rotte tue e sue portano nello stesso punto. Allora c'è rischio di abbordaggio.",
		ruleRef: "COLREG (RIPAM), regola 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-002",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Un'unità è alla tua dritta e l'angolo con cui la vedi rispetto alla prua diminuisce in fretta (si sposta verso la tua prua). Che cosa significa?",
		options: [
			{ id: "a", text: "Passerà davanti alla tua prua", correct: true },
			{ id: "b", text: "Passerà dietro la tua poppa", correct: false },
			{ id: "c", text: "La collisione è sicura", correct: false },
			{ id: "d", text: "L'unità è ferma", correct: false },
		],
		explanation:
			"Se l'angolo rispetto alla prua (rilevamento polare) diminuisce in fretta, l'altra unità si sposta verso la tua prua e passa davanti a te. Se aumenta in fretta, passa dietro la poppa. Se non cambia, c'è rischio di abbordaggio.",
		ruleRef: "COLREG (RIPAM), regola 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-003",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Un'unità che evita una collisione deve fare una serie di piccoli cambi di rotta, per non confondere gli altri.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"L'altra unità non nota i cambiamenti piccoli. La manovra deve essere fatta per tempo e abbastanza ampia da vedersi subito, e una serie di piccoli cambiamenti va evitata.",
		ruleRef: "COLREG (RIPAM), regola 8",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-004",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "Che cos'è la velocità di sicurezza?",
		options: [
			{
				id: "a",
				text: "La velocità con cui puoi evitare in tempo una collisione e fermarti in uno spazio adeguato alle condizioni",
				correct: true,
			},
			{ id: "b", text: "Sempre al massimo 5 kn", correct: false },
			{
				id: "c",
				text: "La velocità massima che il motore può dare",
				correct: false,
			},
			{
				id: "d",
				text: "La velocità fissata dalla capitaneria di porto (lučka kapetanija) per tutto l'Adriatico",
				correct: false,
			},
		],
		explanation:
			"La velocità di sicurezza non è un numero unico. Dipende da visibilità, traffico, vento, mare e dalla tua unità, e deve lasciarti tempo e spazio sufficienti per evitare la collisione.",
		ruleRef: "COLREG (RIPAM), regola 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-005",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "multi",
		prompt:
			"Da che cosa dipende la velocità di sicurezza? (Seleziona tutte le risposte corrette.)",
		options: [
			{ id: "a", text: "Dalla visibilità", correct: true },
			{ id: "b", text: "Dalla densità del traffico", correct: true },
			{ id: "c", text: "Dal colore dello scafo", correct: false },
			{ id: "d", text: "Da vento, mare e correnti", correct: true },
		],
		explanation:
			"Per stabilire la velocità di sicurezza consideri visibilità, traffico, condizioni di vento, mare e correnti, e quanto in fretta la tua unità può fermarsi o accostare.",
		ruleRef: "COLREG (RIPAM), regola 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-006",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Tenere la vedetta significa solo guardarsi intorno; ascoltare non serve.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"La vedetta si tiene con la vista e con l'udito, e con tutti gli altri mezzi che hai (per esempio il radar). Con la nebbia l'udito spesso conta più della vista.",
		ruleRef: "COLREG (RIPAM), regola 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-007",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Non sai con certezza se c'è rischio di abbordaggio. Come ti comporti?",
		options: [
			{
				id: "a",
				text: "Consideri che il rischio esista e ti comporti di conseguenza",
				correct: true,
			},
			{
				id: "b",
				text: "Aspetti che la situazione si chiarisca",
				correct: false,
			},
			{
				id: "c",
				text: "Acceleri per passare il prima possibile",
				correct: false,
			},
			{
				id: "d",
				text: "Lasci la decisione all'altra unità",
				correct: false,
			},
		],
		explanation:
			"Le regole dicono che nel dubbio il rischio si considera esistente. Meglio accostare presto, anche inutilmente, che accostare troppo tardi.",
		ruleRef: "COLREG (RIPAM), regola 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-008",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Due unità a motore navigano una verso l'altra, prua contro prua. Che cosa fanno?",
		media: { visual: "collision-situations", props: { situation: "head-on" } },
		options: [
			{ id: "a", text: "Entrambe cambiano rotta a dritta", correct: true },
			{ id: "b", text: "Entrambe cambiano rotta a sinistra", correct: false },
			{
				id: "c",
				text: "L'unità più piccola accosta, quella più grande mantiene la rotta",
				correct: false,
			},
			{ id: "d", text: "Quella più lenta si ferma", correct: false },
		],
		explanation:
			"In una situazione di rotte opposte nessuna ha la precedenza. Entrambe le unità accostano a dritta e si incrociano passando sinistra contro sinistra (lijevi bok).",
		ruleRef: "COLREG (RIPAM), regola 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-009",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Di notte, proprio davanti a te, vedi il fanale laterale rosso e quello verde e sopra di essi un fanale bianco di testa d'albero. Sei un'unità a motore. Che cosa fai?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{
				id: "a",
				text: "Accosti a dritta, per tempo e in modo chiaro",
				correct: true,
			},
			{
				id: "b",
				text: "Mantieni la rotta perché hai la precedenza",
				correct: false,
			},
			{ id: "c", text: "Accosti a sinistra", correct: false },
			{
				id: "d",
				text: "Spegni le luci perché ti veda meglio",
				correct: false,
			},
		],
		explanation:
			"I due fanali laterali e quello di testa d'albero significano che l'unità ti viene incontro. È una situazione di rotte opposte, quindi accosti a dritta.",
		ruleRef: "COLREG (RIPAM), regola 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-010",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt: "Com'è il cambio di rotta con cui eviti una collisione?",
		options: [
			{
				id: "a",
				text: "Fatto per tempo e abbastanza ampio perché l'altra unità lo noti subito",
				correct: true,
			},
			{
				id: "b",
				text: "Il più piccolo possibile, per non perdere troppo tempo",
				correct: false,
			},
			{
				id: "c",
				text: "All'ultimo momento, così l'altra unità non fa in tempo a reagire",
				correct: false,
			},
			{
				id: "d",
				text: "Graduale, un grado al minuto",
				correct: false,
			},
		],
		explanation:
			"L'altra unità deve vedere chiaramente che cosa fai. Per questo il cambiamento è anticipato, deciso e ampio, non una serie di piccole accostate.",
		ruleRef: "COLREG (RIPAM), regola 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-011",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "true-false",
		prompt:
			"In una situazione di rotte opposte tra due unità a motore puoi accostare a sinistra se per te è più comodo.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Se una accosta a sinistra e l'altra a dritta, tornano a navigare una verso l'altra. Per questo la regola è una sola: entrambe accostano a dritta.",
		ruleRef: "COLREG (RIPAM), regola 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-012",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Le rotte di due unità a motore si incrociano e c'è rischio di abbordaggio. Chi dà la precedenza?",
		media: { visual: "collision-situations", props: { situation: "crossing" } },
		options: [
			{
				id: "a",
				text: "Quella che ha l'altra sulla propria dritta",
				correct: true,
			},
			{
				id: "b",
				text: "Quella che ha l'altra sulla propria sinistra",
				correct: false,
			},
			{ id: "c", text: "L'unità più piccola", correct: false },
			{ id: "d", text: "Quella più veloce", correct: false },
		],
		explanation:
			"L'unità che ha l'altra sulla dritta lascia libera la rotta. Quella che ha l'altra sulla sinistra mantiene rotta e velocità.",
		ruleRef: "COLREG (RIPAM), regola 15",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-013",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Sei al timone di una barca a motore. Un'altra unità a motore ti arriva da sinistra e le rotte si incrociano. Che cosa fai?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "stand-on" },
		},
		options: [
			{
				id: "a",
				text: "Mantieni rotta e velocità e la tieni d'occhio con attenzione",
				correct: true,
			},
			{ id: "b", text: "Accosti subito a sinistra", correct: false },
			{ id: "c", text: "Ti fermi subito", correct: false },
			{
				id: "d",
				text: "Acceleri per passare davanti a lei",
				correct: false,
			},
		],
		explanation:
			"Hai la precedenza, quindi resti prevedibile: stessa rotta, stessa velocità. La tieni d'occhio e puoi reagire se non lascia libera la rotta.",
		ruleRef: "COLREG (RIPAM), regola 17",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-014",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Qual è il modo migliore per dare la precedenza a un'unità che ti arriva da dritta?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "give-way" },
		},
		options: [
			{
				id: "a",
				text: "Accosti a dritta e passi a poppa dell'altra unità",
				correct: true,
			},
			{
				id: "b",
				text: "Acceleri e passi davanti alla sua prua",
				correct: false,
			},
			{
				id: "c",
				text: "Accosti a sinistra e le unità navigano in parallelo",
				correct: false,
			},
			{
				id: "d",
				text: "Emetti cinque suoni brevi e prosegui",
				correct: false,
			},
		],
		explanation:
			"L'unità che dà la precedenza deve evitare di passare davanti alla prua dell'altra. Il modo più chiaro è accostare a dritta e passarle a poppa, oppure rallentare e lasciarla passare.",
		ruleRef: "COLREG (RIPAM), regole 15 e 16",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-015",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Di notte, alla tua dritta vedi un fanale laterale rosso e un fanale di testa d'albero, e il rilevamento non cambia. Sia la tua unità sia l'altra sono a motore. Chi dà la precedenza?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "port" },
		},
		options: [
			{ id: "a", text: "Tu", correct: true },
			{ id: "b", text: "L'altra unità", correct: false },
			{
				id: "c",
				text: "Nessuna, entrambe mantengono la rotta",
				correct: false,
			},
			{ id: "d", text: "Entrambe accostano a sinistra", correct: false },
		],
		explanation:
			"Vedi il suo fanale rosso, quello di sinistra, e l'unità è alla tua dritta. Quindi la precedenza la dai tu. Regola facile: se vedi rosso, ti sposti tu.",
		ruleRef: "COLREG (RIPAM), regola 15",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-016",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Hai la precedenza, ma l'unità che dovrebbe darla non fa nulla e si avvicina sempre di più. Che cosa fai per prima cosa?",
		options: [
			{
				id: "a",
				text: "Emetti almeno cinque suoni brevi",
				correct: true,
			},
			{ id: "b", text: "Accosti a sinistra verso di lei", correct: false },
			{
				id: "c",
				text: "Acceleri per passare davanti a lei",
				correct: false,
			},
			{ id: "d", text: "Non fai nulla, la precedenza è tua", correct: false },
		],
		explanation:
			"I cinque suoni brevi avvertono che dubiti delle sue intenzioni. Se continua a non reagire, puoi manovrare anche tu, e quando solo lei non può più evitare la collisione, devi farlo.",
		ruleRef: "COLREG (RIPAM), regole 17 e 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-017",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "multi",
		prompt:
			"L'unità con la precedenza vede che l'altra non lascia libera la rotta. Che cosa è corretto? (Seleziona tutte le risposte corrette.)",
		options: [
			{
				id: "a",
				text: "Emettere un segnale di almeno cinque suoni brevi",
				correct: true,
			},
			{
				id: "b",
				text: "Manovrare quando la collisione non può più essere evitata dalla sola altra unità",
				correct: true,
			},
			{
				id: "c",
				text: "Accostare a sinistra verso l'unità che ha alla propria sinistra",
				correct: false,
			},
			{
				id: "d",
				text: "Accelerare e passare davanti alla sua prua",
				correct: false,
			},
		],
		explanation:
			"L'unità con la precedenza avverte e, in caso di assoluta necessità, evita anche lei la collisione. Non deve accostare a sinistra verso l'unità che ha alla propria sinistra, perché le finirebbe proprio davanti.",
		ruleRef: "COLREG (RIPAM), regola 17",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-018",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Quando si considera che stai sorpassando un'altra unità?",
		media: {
			visual: "collision-situations",
			props: { situation: "overtaking" },
		},
		options: [
			{
				id: "a",
				text: "Quando ti avvicini da una direzione a più di 22,5° a poppavia del suo traverso",
				correct: true,
			},
			{
				id: "b",
				text: "Quando sei più veloce, da qualsiasi direzione",
				correct: false,
			},
			{
				id: "c",
				text: "Quando ti avvicini esattamente al traverso",
				correct: false,
			},
			{ id: "d", text: "Solo in un canale stretto", correct: false },
		],
		explanation:
			"Sorpassi quando arrivi dal settore del suo fanale di poppa, a più di 22,5° a poppavia del traverso. Di notte vedi allora solo il suo fanale di poppa.",
		ruleRef: "COLREG (RIPAM), regola 13",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-019",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Chi dà la precedenza in un sorpasso?",
		options: [
			{ id: "a", text: "L'unità che sorpassa", correct: true },
			{ id: "b", text: "L'unità che viene sorpassata", correct: false },
			{ id: "c", text: "L'unità più piccola", correct: false },
			{ id: "d", text: "L'unità a motore, sempre", correct: false },
		],
		explanation:
			"L'unità che sorpassa dà sempre la precedenza, qualunque sia il tipo di unità. L'unità davanti mantiene rotta e velocità.",
		ruleRef: "COLREG (RIPAM), regola 13",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-020",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "true-false",
		prompt:
			"Una barca a vela che sorpassa una barca a motore ha la precedenza perché è una barca a vela.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"La regola del sorpasso prevale sulla precedenza della barca a vela. La barca a vela che sorpassa deve dare la precedenza come qualsiasi altra unità.",
		ruleRef: "COLREG (RIPAM), regole 13 e 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-021",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Di notte davanti a te vedi solo un fanale bianco di poppa e ti avvicini lentamente. In che situazione sei?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
		},
		options: [
			{
				id: "a",
				text: "Stai sorpassando e dai la precedenza tu",
				correct: true,
			},
			{
				id: "b",
				text: "Rotte opposte, entrambe accostano a dritta",
				correct: false,
			},
			{
				id: "c",
				text: "Rotte incrociate in cui hai la precedenza tu",
				correct: false,
			},
			{
				id: "d",
				text: "È un'unità all'ancora, quindi non ci sono regole",
				correct: false,
			},
		],
		explanation:
			"Il solo fanale di poppa significa che la vedi da dietro. Se ti avvicini, sei tu a sorpassare e a dare la precedenza. Attenzione: un'unità all'ancora ha un fanale bianco visibile su tutto l'orizzonte, quindi sembra simile, perciò osserva se la distanza cambia.",
		ruleRef: "COLREG (RIPAM), regola 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-022",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"In mare aperto stai sorpassando un'unità più lenta. Da quale lato puoi passare?",
		options: [
			{
				id: "a",
				text: "Da qualsiasi lato, ma non devi tagliarle la rotta davanti alla prua",
				correct: true,
			},
			{ id: "b", text: "Solo dal suo lato sinistro", correct: false },
			{ id: "c", text: "Solo dal suo lato destro", correct: false },
			{
				id: "d",
				text: "Da nessuno, in mare aperto il sorpasso è vietato",
				correct: false,
			},
		],
		explanation:
			"In mare aperto scegli il lato in base al traffico intorno a te. Mantieni una distanza di sicurezza e non passarle davanti alla prua finché non l'hai superata del tutto.",
		ruleRef: "COLREG (RIPAM), regola 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-023",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Due barche a vela prendono il vento da lati diversi. Quale dà la precedenza?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-opposite-tacks" },
		},
		options: [
			{
				id: "a",
				text: "Quella che prende il vento da sinistra",
				correct: true,
			},
			{
				id: "b",
				text: "Quella che prende il vento da dritta",
				correct: false,
			},
			{ id: "c", text: "Quella più piccola", correct: false },
			{ id: "d", text: "Quella più vicina alla costa", correct: false },
		],
		explanation:
			"Quando il vento arriva da lati diversi, dà la precedenza la barca a vela che prende il vento da sinistra.",
		ruleRef: "COLREG (RIPAM), regola 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-024",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Due barche a vela prendono il vento dallo stesso lato. Quale dà la precedenza?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-same-tack" },
		},
		options: [
			{
				id: "a",
				text: "Quella sopravvento (più vicina al vento)",
				correct: true,
			},
			{ id: "b", text: "Quella sottovento", correct: false },
			{ id: "c", text: "Quella più veloce", correct: false },
			{
				id: "d",
				text: "Nessuna, entrambe mantengono la rotta",
				correct: false,
			},
		],
		explanation:
			"La barca a vela sopravvento prende il vento per prima e manovra più facilmente, quindi è lei a dare la precedenza. La barca a vela sottovento ha la precedenza.",
		ruleRef: "COLREG (RIPAM), regola 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-025",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Come stabilisci qual è il lato sopravvento di una barca a vela?",
		options: [
			{
				id: "a",
				text: "È il lato opposto a quello in cui si trova la randa",
				correct: true,
			},
			{ id: "b", text: "È sempre il lato destro", correct: false },
			{
				id: "c",
				text: "È il lato in cui si trova la randa",
				correct: false,
			},
			{ id: "d", text: "È il lato rivolto verso la costa", correct: false },
		],
		explanation:
			"Il vento spinge la randa sul lato opposto a quello da cui soffia. Per questo il lato sopravvento è opposto al lato in cui si trova la randa.",
		ruleRef: "COLREG (RIPAM), regola 12",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-026",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Una barca a motore e una barca a vela che naviga a vela incrociano le rotte. Chi dà la precedenza?",
		media: {
			visual: "collision-situations",
			props: { situation: "power-vs-sail" },
		},
		options: [
			{ id: "a", text: "La barca a motore", correct: true },
			{ id: "b", text: "La barca a vela", correct: false },
			{
				id: "c",
				text: "L'unità che ha l'altra sulla propria dritta",
				correct: false,
			},
			{ id: "d", text: "L'unità più piccola", correct: false },
		],
		explanation:
			"L'unità a motore dà la precedenza alla barca a vela che naviga a vela. Le eccezioni sono il sorpasso (chi sorpassa dà la precedenza) e il canale stretto, dove la barca a vela non deve ostacolare una nave grande.",
		ruleRef: "COLREG (RIPAM), regola 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-027",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Una barca a vela che naviga a vela e un peschereccio che pesca con le reti si avvicinano. Chi dà la precedenza?",
		options: [
			{ id: "a", text: "La barca a vela", correct: true },
			{ id: "b", text: "Il peschereccio", correct: false },
			{ id: "c", text: "Entrambe accostano a dritta", correct: false },
			{ id: "d", text: "Quella più veloce", correct: false },
		],
		explanation:
			"Un peschereccio che pesca manovra a fatica perché è legato alle reti. Per questo la barca a vela gli dà la precedenza.",
		ruleRef: "COLREG (RIPAM), regola 18",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-028",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Uno yacht a motore e una nave con due fanali rossi visibili su tutto l'orizzonte. Chi dà la precedenza?",
		options: [
			{ id: "a", text: "Lo yacht a motore", correct: true },
			{
				id: "b",
				text: "La nave con i due fanali rossi",
				correct: false,
			},
			{
				id: "c",
				text: "L'unità che si trova a sinistra",
				correct: false,
			},
			{ id: "d", text: "Entrambe accostano a sinistra", correct: false },
		],
		explanation:
			"I due fanali rossi significano che la nave non può governare. Una nave così non riesce a spostarsi, quindi tutte le altre le danno la precedenza.",
		ruleRef: "COLREG (RIPAM), regola 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-029",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Un rimorchiatore con il rimorchio mostra rosso, bianco, rosso, perché a causa del rimorchio non riesce a dare la precedenza con facilità. Una barca a vela si avvicina. Chi dà la precedenza?",
		options: [
			{ id: "a", text: "La barca a vela", correct: true },
			{ id: "b", text: "Il rimorchiatore", correct: false },
			{ id: "c", text: "Entrambe accostano a dritta", correct: false },
			{ id: "d", text: "Quella più veloce", correct: false },
		],
		explanation:
			"Un'unità con manovrabilità limitata ha la precedenza anche sulla barca a vela. Il rimorchiatore ha manovrabilità limitata solo se il rimorchio limita in modo sostanziale la sua possibilità di accostare (regola 3(g)(vi)). Altrimenti è un'unità a motore, e allora la precedenza ce l'ha la barca a vela.",
		ruleRef: "COLREG (RIPAM), regole 18 e 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-030",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Qual è l'ordine, dall'unità a cui tutte danno la precedenza a quella che la dà di più?",
		options: [
			{
				id: "a",
				text: "Unità che non può governare e con manovrabilità limitata, peschereccio, barca a vela, unità a motore",
				correct: true,
			},
			{
				id: "b",
				text: "Unità a motore, barca a vela, peschereccio, unità che non può governare",
				correct: false,
			},
			{
				id: "c",
				text: "Barca a vela, unità a motore, peschereccio, unità che non può governare",
				correct: false,
			},
			{
				id: "d",
				text: "Peschereccio, barca a vela, unità che non può governare, unità a motore",
				correct: false,
			},
		],
		explanation:
			"Più un'unità fatica a spostarsi, più in alto sta nell'elenco. L'unità a motore si sposta più facilmente di tutte, quindi dà la precedenza a tutte quelle sopra di sé. Un'unità condizionata dalla sua immersione non va ostacolata.",
		ruleRef: "COLREG (RIPAM), regola 18",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-031",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt: "Da quale lato navighi in un canale stretto?",
		media: {
			visual: "collision-situations",
			props: { situation: "narrow-channel" },
		},
		options: [
			{
				id: "a",
				text: "Il più vicino possibile al limite destro del canale, per quanto è sicuro",
				correct: true,
			},
			{ id: "b", text: "Al centro del canale", correct: false },
			{
				id: "c",
				text: "Il più vicino possibile al limite sinistro",
				correct: false,
			},
			{ id: "d", text: "È indifferente, dipende dal vento", correct: false },
		],
		explanation:
			"In un canale stretto tieni il limite destro, per quanto è sicuro e possibile. Così le unità che arrivano da direzioni opposte hanno ciascuna il proprio lato.",
		ruleRef: "COLREG (RIPAM), regola 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-032",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"Sei al timone di una barca (brodica) di 8 m in un canale stretto. Ti viene incontro una nave grande che può navigare solo dentro il canale. Che cosa vale?",
		options: [
			{
				id: "a",
				text: "Non devi ostacolarne il passaggio, ti sposti per tempo",
				correct: true,
			},
			{
				id: "b",
				text: "Deve spostarsi lei, perché è più grande",
				correct: false,
			},
			{
				id: "c",
				text: "Entrambe si fermano a metà del canale",
				correct: false,
			},
			{
				id: "d",
				text: "Ha la precedenza chi è entrato per primo nel canale",
				correct: false,
			},
		],
		explanation:
			"Le unità più corte di 20 m e le barche a vela non devono ostacolare un'unità che può navigare in sicurezza solo dentro il canale.",
		ruleRef: "COLREG (RIPAM), regola 9",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-033",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "B",
		type: "single",
		prompt:
			"Devi attraversare uno schema di separazione del traffico (shema odvojene plovidbe). Come fai?",
		options: [
			{
				id: "a",
				text: "Con una rotta il più possibile ad angolo retto rispetto alla direzione del traffico",
				correct: true,
			},
			{
				id: "b",
				text: "Con un angolo stretto, per navigare più a lungo insieme al traffico",
				correct: false,
			},
			{
				id: "c",
				text: "Navighi lungo la zona di separazione finché non trovi un varco",
				correct: false,
			},
			{
				id: "d",
				text: "L'attraversamento dello schema è vietato",
				correct: false,
			},
		],
		explanation:
			"Attraversi con una rotta il più possibile ad angolo retto rispetto alla direzione del traffico. Così resti nella corsia il meno possibile e le altre unità ti vedono chiaramente.",
		ruleRef: "COLREG (RIPAM), regola 10",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-034",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"All'ingresso di un porto si incontrano due barche (brodica) di 8 m, una esce e l'altra entra. Quale ha la precedenza?",
		options: [
			{
				id: "a",
				text: "La precedenza ce l'ha l'unità che esce",
				correct: true,
			},
			{
				id: "b",
				text: "La precedenza ce l'ha l'unità che entra",
				correct: false,
			},
			{
				id: "c",
				text: "La precedenza ce l'ha l'unità più piccola",
				correct: false,
			},
			{
				id: "d",
				text: "Entrambe si fermano e aspettano il pilota del porto (lučki pilot)",
				correct: false,
			},
		],
		explanation:
			"Questa regola è nel Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima; art. 46, comma 2), non nel COLREG: l'unità che entra non deve ostacolare quella che esce. Quando un'unità è più lunga di 20 m e l'altra è lunga fino a 20 m, vale il comma 1: quella più piccola lascia passare quella più grande in porto e fino a 1 NM dall'ingresso, a prescindere da chi esce.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima), art. 46, commi 1 e 2 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-035",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "true-false",
		prompt:
			"In un canale stretto puoi ancorare ogni volta che il mare è calmo.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"In un canale stretto l'ancoraggio va evitato ogni volta che le circostanze lo permettono, perché un'unità all'ancora chiude il passaggio alle altre.",
		ruleRef: "COLREG (RIPAM), regola 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-036",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Con la nebbia vedi sul radar un'unità a prua sulla dritta, a proravia del traverso, che si avvicina. Quale manovra devi evitare?",
		options: [
			{ id: "a", text: "Accostare a sinistra", correct: true },
			{ id: "b", text: "Accostare a dritta", correct: false },
			{ id: "c", text: "Ridurre la velocità", correct: false },
			{ id: "d", text: "Emettere il segnale da nebbia", correct: false },
		],
		explanation:
			"Quando rilevi un'unità solo con il radar e si trova a proravia del traverso, non accosti a sinistra (tranne se la stai sorpassando). Accostare a sinistra potrebbe portarti dritto davanti a lei.",
		ruleRef: "COLREG (RIPAM), regola 19",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-037",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Con la nebbia senti un segnale da nebbia da qualche parte davanti a te, ma non vedi l'unità. Che cosa fai?",
		options: [
			{
				id: "a",
				text: "Riduci la velocità al minimo con cui governi ancora e, se serve, ti fermi",
				correct: true,
			},
			{
				id: "b",
				text: "Acceleri per lasciare la zona il prima possibile",
				correct: false,
			},
			{ id: "c", text: "Accosti bruscamente a sinistra", correct: false },
			{
				id: "d",
				text: "Prosegui alla stessa velocità e rinforzi il tuo segnale",
				correct: false,
			},
		],
		explanation:
			"Non sai dove sia né dove vada. Per questo riduci al minimo la velocità con cui governi, se serve ti fermi del tutto e navighi con prudenza finché il pericolo non è passato.",
		ruleRef: "COLREG (RIPAM), regola 19",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-038",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "true-false",
		prompt:
			"Con la nebbia, quando le unità non si vedono, nessuna ha la precedenza: ognuna deve agire da sola per evitare la collisione.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Le regole di precedenza (rotte incrociate, rotte opposte, sorpasso, barche a vela) valgono quando le unità si vedono. Con la nebbia ogni unità valuta da sola il rischio e agisce per tempo.",
		ruleRef: "COLREG (RIPAM), regola 19",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
