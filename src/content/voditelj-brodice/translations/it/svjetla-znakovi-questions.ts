import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "svjetla-znakovi-001",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Quale arco dell'orizzonte illumina il fanale di testa d'albero?",
		options: [
			{ id: "a", text: "112,5 gradi", correct: false },
			{ id: "b", text: "135 gradi", correct: false },
			{ id: "c", text: "225 gradi", correct: true },
			{ id: "d", text: "360 gradi", correct: false },
		],
		explanation:
			"Il fanale di testa d'albero (jarbolno svjetlo) è bianco e illumina 225 gradi: da prua verso avanti e fino a 22,5 gradi a poppavia del traverso (iza poprečnice) su entrambi i lati. Copre così lo stesso arco dei due fanali laterali (bočna svjetla) insieme.",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-002",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Di che colore è il fanale laterale sul lato dritto (desni bok) di un'unità?",
		options: [
			{ id: "a", text: "Verde", correct: true },
			{ id: "b", text: "Rosso", correct: false },
			{ id: "c", text: "Bianco", correct: false },
			{ id: "d", text: "Giallo", correct: false },
		],
		explanation:
			"A dritta è verde, a sinistra (lijevi bok) è rosso. Ogni fanale laterale (bočno svjetlo) illumina 112,5 gradi, da prua fino a poco a poppavia del traverso (iza poprečnice).",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-003",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Quale arco dell'orizzonte illumina il fanale di poppa?",
		options: [
			{ id: "a", text: "112,5 gradi", correct: false },
			{ id: "b", text: "135 gradi", correct: true },
			{ id: "c", text: "180 gradi", correct: false },
			{ id: "d", text: "225 gradi", correct: false },
		],
		explanation:
			"Il fanale di poppa (krmeno svjetlo) è bianco e illumina 135 gradi verso poppa. Insieme al fanale di testa d'albero (jarbolno svjetlo, 225 gradi) forma un cerchio completo di 360 gradi.",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-004",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "true-false",
		prompt:
			"I fanali di navigazione si accendono solo di notte e mai di giorno.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"I fanali (svjetla) si mostrano dal tramonto all'alba, ma anche di giorno quando la visibilità è ridotta (smanjena vidljivost), per esempio con nebbia o pioggia forte.",
		ruleRef: "COLREG (RIPAM), regola 20",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-005",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Com'è fatto il fanale di rimorchio?",
		options: [
			{
				id: "a",
				text: "Giallo, 135 gradi, sopra il fanale di poppa",
				correct: true,
			},
			{ id: "b", text: "Bianco, 225 gradi, sull'albero", correct: false },
			{
				id: "c",
				text: "Giallo visibile per tutto l'orizzonte, in cima all'albero",
				correct: false,
			},
			{
				id: "d",
				text: "Rosso, 135 gradi, sotto il fanale di poppa",
				correct: false,
			},
		],
		explanation:
			"Il fanale di rimorchio (žuto svjetlo za tegljenje) ha lo stesso arco del fanale di poppa (krmeno svjetlo), ma è giallo e sta sulla stessa verticale sopra di esso. Così da poppa si vede subito che l'unità sta rimorchiando qualcosa.",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-006",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Di notte davanti a te vedi un fanale rosso e uno verde affiancati e sopra di essi uno bianco. Che cosa significa?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{ id: "a", text: "L'unità viene proprio verso di te", correct: true },
			{
				id: "b",
				text: "L'unità ti volta la poppa e si allontana",
				correct: false,
			},
			{ id: "c", text: "L'unità è all'ancora", correct: false },
			{
				id: "d",
				text: "L'unità ti passa di fianco da sinistra a destra",
				correct: false,
			},
		],
		explanation:
			"Vedi i due fanali laterali (bočna svjetla) insieme solo quando guardi l'unità esattamente di prua (pramac). Il bianco sopra di essi è il fanale di testa d'albero (jarbolno svjetlo) di un'unità a motore, quindi ti viene incontro.",
		ruleRef: "COLREG (RIPAM), regola 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-007",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Davanti a te vedi solo un fanale verde e sopra di esso il fanale bianco di testa d'albero. Come si muove questa unità?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "starboard" },
		},
		options: [
			{ id: "a", text: "Viene proprio verso di te", correct: false },
			{
				id: "b",
				text: "Vedi il suo lato dritto (desni bok), va dalla tua sinistra verso la tua destra",
				correct: true,
			},
			{
				id: "c",
				text: "Vedi il suo lato sinistro (lijevi bok), va dalla tua destra verso la tua sinistra",
				correct: false,
			},
			{
				id: "d",
				text: "Si allontana da te, con la poppa rivolta verso di te",
				correct: false,
			},
		],
		explanation:
			"Il verde è sul lato dritto (desni bok), quindi l'unità ti mostra il suo lato dritto. Quando guardi il lato dritto di un'unità, la sua prua (pramac) è rivolta verso la tua destra, quindi passa da sinistra a destra.",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-008",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "B",
		type: "single",
		prompt:
			"Qual è la portata minima prescritta del fanale di testa d'albero su una nave di 50 m o più?",
		options: [
			{ id: "a", text: "2 miglia nautiche", correct: false },
			{ id: "b", text: "3 miglia nautiche", correct: false },
			{ id: "c", text: "6 miglia nautiche", correct: true },
			{ id: "d", text: "12 miglia nautiche", correct: false },
		],
		explanation:
			"Su una nave di 50 m o più il fanale di testa d'albero (jarbolno svjetlo) deve essere visibile a 6 miglia, i fanali laterali (bočna svjetla), il fanale di poppa (krmeno svjetlo) e i fanali visibili per tutto l'orizzonte (kružna svjetla) a 3 miglia. Le unità più piccole hanno portate minori.",
		ruleRef: "COLREG (RIPAM), regola 22",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-009",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Quali fanali deve avere una barca a motore (brodica) più corta di 7 m la cui velocità massima non supera i 7 kn?",
		options: [
			{
				id: "a",
				text: "Un fanale bianco visibile per tutto l'orizzonte, e i fanali laterali se possibile",
				correct: true,
			},
			{
				id: "b",
				text: "Fanale di testa d'albero, fanali laterali e fanale di poppa",
				correct: false,
			},
			{ id: "c", text: "Solo i fanali laterali", correct: false },
			{ id: "d", text: "Non deve avere alcun fanale", correct: false },
		],
		explanation:
			"Per le barche a motore più piccole e lente basta un solo fanale bianco visibile per tutto l'orizzonte. Se si possono installare, sono consigliati anche i fanali laterali.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-010",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Una barca a motore (brodica) lunga 10 m naviga di notte. Quali fanali può mostrare al posto di quello di testa d'albero e di quello di poppa?",
		options: [
			{
				id: "a",
				text: "Un fanale bianco visibile per tutto l'orizzonte, oltre ai fanali laterali",
				correct: true,
			},
			{
				id: "b",
				text: "Due fanali bianchi visibili per tutto l'orizzonte sulla stessa verticale",
				correct: false,
			},
			{
				id: "c",
				text: "Solo i fanali laterali rosso e verde",
				correct: false,
			},
			{
				id: "d",
				text: "Un fanale giallo visibile per tutto l'orizzonte",
				correct: false,
			},
		],
		explanation:
			"Un'unità a motore più corta di 12 m può sostituire il fanale di testa d'albero e quello di poppa con un unico fanale bianco visibile per tutto l'orizzonte. I fanali laterali devono restare accesi.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-011",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt: "Quali fanali mostra una nave a motore lunga 30 m quando naviga?",
		options: [
			{
				id: "a",
				text: "Fanale di testa d'albero, fanali laterali e fanale di poppa",
				correct: true,
			},
			{
				id: "b",
				text: "Due fanali di testa d'albero, fanali laterali e fanale di poppa",
				correct: false,
			},
			{
				id: "c",
				text: "Solo un fanale bianco visibile per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Fanali laterali e fanale giallo di rimorchio",
				correct: false,
			},
		],
		explanation:
			"Una nave a motore più corta di 50 m ha bisogno di un fanale di testa d'albero, due fanali laterali e il fanale di poppa. Può avere anche un secondo fanale di testa d'albero, ma non è obbligatorio.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-012",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Una nave di 50 m o più porta due fanali di testa d'albero. Come sono disposti?",
		options: [
			{
				id: "a",
				text: "Quello a prua è più basso, quello a poppa è più alto",
				correct: true,
			},
			{
				id: "b",
				text: "Quello a prua è più alto, quello a poppa è più basso",
				correct: false,
			},
			{
				id: "c",
				text: "Sono alla stessa altezza, uno accanto all'altro",
				correct: false,
			},
			{
				id: "d",
				text: "Uno è a prua, l'altro a poppa sotto il ponte",
				correct: false,
			},
		],
		explanation:
			"Il fanale di testa d'albero di poppa è più alto di quello di prua. Quando i due fanali sono esattamente uno sopra l'altro, la nave viene proprio verso di te; quando si distanziano, vedi da che parte accosta.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-013",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt: "Guardi un'unità esattamente da poppa. Quali suoi fanali vedi?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Solo il fanale di poppa bianco", correct: true },
			{
				id: "b",
				text: "Il fanale di poppa e i due fanali laterali",
				correct: false,
			},
			{
				id: "c",
				text: "Il fanale di testa d'albero e quello di poppa",
				correct: false,
			},
			{ id: "d", text: "Il fanale rosso e quello verde", correct: false },
		],
		explanation:
			"I fanali laterali e quello di testa d'albero non illuminano verso poppa. Da poppa si vede solo il fanale di poppa, a meno che l'unità non stia rimorchiando: allora sopra di esso è acceso anche un fanale giallo.",
		ruleRef: "COLREG (RIPAM), regola 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-014",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "true-false",
		prompt:
			"Una barca (brodica) più corta di 7 m che può navigare a 20 kn può mostrare di notte solo un fanale bianco visibile per tutto l'orizzonte.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Il solo fanale bianco visibile per tutto l'orizzonte è ammesso per una barca più corta di 7 m che non può superare i 7 kn. Una barca più veloce deve avere anche i fanali laterali.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-015",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "multi",
		prompt:
			"Una nave a motore lunga 80 m ti viene incontro esattamente di prua. Quali dei suoi fanali vedi? (Seleziona tutte le risposte corrette.)",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-over-50m", view: "bow" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Due fanali bianchi di testa d'albero, uno esattamente sopra l'altro",
				correct: true,
			},
			{ id: "b", text: "Il fanale laterale rosso", correct: true },
			{ id: "c", text: "Il fanale laterale verde", correct: true },
			{ id: "d", text: "Il fanale di poppa bianco", correct: false },
		],
		explanation:
			"Da prua vedi entrambi i fanali di testa d'albero sulla stessa verticale e i due fanali laterali. Il fanale di poppa illumina solo verso poppa.",
		ruleRef: "COLREG (RIPAM), regole 21 e 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-016",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "B",
		type: "single",
		prompt:
			"Quale fanale supplementare mostra un'unità a cuscino d'aria (lebdjelica) quando naviga senza dislocare acqua?",
		options: [
			{
				id: "a",
				text: "Un fanale giallo a lampi visibile per tutto l'orizzonte",
				correct: true,
			},
			{
				id: "b",
				text: "Un fanale blu a lampi visibile per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "c",
				text: "Due fanali rossi visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Un fanale verde visibile per tutto l'orizzonte a prua",
				correct: false,
			},
		],
		explanation:
			"Oltre ai fanali normali di un'unità a motore, l'unità a cuscino d'aria (lebdjelica) accende un fanale giallo a lampi visibile per tutto l'orizzonte (bljeskajuće svjetlo). Lo prescrive la regola 23(b) quando l'unità non disloca acqua.",
		ruleRef: "COLREG (RIPAM), regola 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-017",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Una barca a vela lunga 12 m naviga di notte solo a vela. Quali fanali mostra?",
		options: [
			{
				id: "a",
				text: "Fanali laterali e fanale di poppa, oppure al loro posto un fanale combinato (trobojna svjetiljka) in cima all'albero",
				correct: true,
			},
			{
				id: "b",
				text: "Fanale di testa d'albero, fanali laterali e fanale di poppa",
				correct: false,
			},
			{
				id: "c",
				text: "Solo un fanale bianco visibile per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Un fanale rosso sopra un fanale bianco, entrambi visibili per tutto l'orizzonte",
				correct: false,
			},
		],
		explanation:
			"Una barca a vela che naviga a vela non ha il fanale bianco di testa d'albero. Una barca a vela più corta di 20 m può riunire i fanali laterali e quello di poppa in un unico fanale combinato in cima all'albero.",
		ruleRef: "COLREG (RIPAM), regola 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-018",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Quale barca a vela può usare il fanale combinato in cima all'albero?",
		options: [
			{ id: "a", text: "Più corta di 7 m", correct: false },
			{ id: "b", text: "Più corta di 12 m", correct: false },
			{ id: "c", text: "Più corta di 20 m", correct: true },
			{ id: "d", text: "Più corta di 50 m", correct: false },
		],
		explanation:
			"Il fanale combinato è ammesso per le barche a vela più corte di 20 m. Finché è acceso, la barca a vela non deve accendere gli altri fanali laterali né quello di poppa.",
		ruleRef: "COLREG (RIPAM), regola 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-019",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "true-false",
		prompt:
			"Una barca a vela che naviga con le vele alzate e il motore acceso è considerata un'unità a motore.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Appena il motore spinge l'unità, questa è a motore, indipendentemente dalle vele. Di notte porta i fanali di un'unità a motore, di giorno un cono con il vertice in basso.",
		ruleRef: "COLREG (RIPAM), regole 3 e 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-020",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Che cosa deve avere una barca a remi lunga 4 m quando è in mare di notte e non mostra i fanali di una barca a vela?",
		options: [
			{
				id: "a",
				text: "Una lanterna con luce bianca pronta, da accendere in tempo",
				correct: true,
			},
			{
				id: "b",
				text: "Un fanale combinato in cima all'albero",
				correct: false,
			},
			{
				id: "c",
				text: "Due fanali rossi visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Niente, le barche a remi non sono coperte dalle regole",
				correct: false,
			},
		],
		explanation:
			"Una barca a remi può portare i fanali di una barca a vela. Se non li ha, deve avere una lanterna bianca a portata di mano. Accendila in tempo per evitare una collisione.",
		ruleRef: "COLREG (RIPAM), regola 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-021",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Su una barca a vela vedi un fanale laterale rosso e uno verde e un fanale bianco sulla parte anteriore dell'albero. Che cosa significa?",
		options: [
			{
				id: "a",
				text: "La barca a vela naviga a motore e si comporta come un'unità a motore",
				correct: true,
			},
			{ id: "b", text: "La barca a vela è all'ancora", correct: false },
			{ id: "c", text: "La barca a vela naviga solo a vela", correct: false },
			{ id: "d", text: "La barca a vela non può governare", correct: false },
		],
		explanation:
			"Il fanale bianco di testa d'albero ce l'ha solo un'unità a motore. Se una barca a vela lo accende, ha acceso il motore e per lei valgono le regole delle unità a motore.",
		ruleRef: "COLREG (RIPAM), regole 23 e 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-022",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Quale fanale mostra una barca (brodica) all'ancora lunga 20 m?",
		options: [
			{
				id: "a",
				text: "Un fanale bianco visibile per tutto l'orizzonte nella parte di prua",
				correct: true,
			},
			{
				id: "b",
				text: "Fanali laterali e fanale di poppa",
				correct: false,
			},
			{
				id: "c",
				text: "Due fanali rossi visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Fanale di testa d'albero e fanale di poppa",
				correct: false,
			},
		],
		explanation:
			"Un'unità all'ancora più corta di 50 m mostra un solo fanale bianco visibile per tutto l'orizzonte, dove si vede meglio. I fanali laterali si spengono perché l'unità non è in navigazione.",
		ruleRef: "COLREG (RIPAM), regola 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-023",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Vedi due fanali rossi visibili per tutto l'orizzonte, uno sopra l'altro. Che cosa segnala questa unità?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "not-under-command", view: "beam" },
		},
		options: [
			{ id: "a", text: "Non può governare", correct: true },
			{
				id: "b",
				text: "È condizionata dalla sua immersione",
				correct: false,
			},
			{ id: "c", text: "Sta pescando", correct: false },
			{ id: "d", text: "È un'unità pilota in servizio", correct: false },
		],
		explanation:
			"Due fanali rossi visibili per tutto l'orizzonte significano che l'unità non può spostarsi per lasciare libera la rotta (guasto al timone, al motore e simili). Sei tu a doverle lasciare libera la rotta.",
		ruleRef: "COLREG (RIPAM), regola 27",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-024",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significano tre fanali visibili per tutto l'orizzonte sulla stessa verticale: rosso, bianco, rosso?",
		options: [
			{
				id: "a",
				text: "Unità con manovrabilità limitata",
				correct: true,
			},
			{
				id: "b",
				text: "Unità impegnata nel dragaggio di mine",
				correct: false,
			},
			{ id: "c", text: "Unità incagliata", correct: false },
			{
				id: "d",
				text: "Rimorchiatore con un lungo rimorchio",
				correct: false,
			},
		],
		explanation:
			"Rosso, bianco, rosso lo porta un'unità che per il suo lavoro non riesce a cambiare rotta facilmente, per esempio una draga, una nave posacavi o una nave che rifornisce un'altra nave in navigazione.",
		ruleRef: "COLREG (RIPAM), regola 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-025",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Che cosa mostra un'unità che pesca a strascico (koćar)?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "trawler", view: "beam" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Un fanale verde sopra uno bianco, entrambi visibili per tutto l'orizzonte",
				correct: true,
			},
			{
				id: "b",
				text: "Un fanale rosso sopra uno bianco, entrambi visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "c",
				text: "Un fanale bianco sopra uno rosso, entrambi visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Due fanali verdi visibili per tutto l'orizzonte",
				correct: false,
			},
		],
		explanation:
			"Un peschereccio a strascico porta verde sopra bianco. Se ha abbrivo (si muove nell'acqua), accende anche i fanali laterali e quello di poppa.",
		ruleRef: "NN 52/25, art. 29 comma 2 (COLREG/RIPAM, regola 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-026",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Vedi un fanale rosso sopra uno bianco, entrambi visibili per tutto l'orizzonte. Che unità è?",
		options: [
			{
				id: "a",
				text: "Un peschereccio che sta pescando, ma non a strascico",
				correct: true,
			},
			{ id: "b", text: "Un'unità pilota in servizio", correct: false },
			{ id: "c", text: "Un peschereccio a strascico", correct: false },
			{
				id: "d",
				text: "Una nave all'ancora più lunga di 50 m",
				correct: false,
			},
		],
		explanation:
			"Rosso sopra bianco lo porta un'unità intenta alla pesca che non pesca a strascico, per esempio con reti da posta o palangari. L'ordine inverso, bianco sopra rosso, è dell'unità pilota.",
		ruleRef: "NN 52/25, art. 29 comma 3 (COLREG/RIPAM, regola 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-027",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Quali fanali porta un'unità pilota (peljarski brod) in servizio?",
		options: [
			{
				id: "a",
				text: "Un fanale bianco sopra uno rosso, visibili per tutto l'orizzonte",
				correct: true,
			},
			{
				id: "b",
				text: "Un fanale rosso sopra uno bianco, visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "c",
				text: "Un fanale verde sopra uno bianco, visibili per tutto l'orizzonte",
				correct: false,
			},
			{
				id: "d",
				text: "Tre fanali bianchi visibili per tutto l'orizzonte sulla stessa verticale",
				correct: false,
			},
		],
		explanation:
			"L'unità pilota ha bianco sopra e rosso sotto. In navigazione aggiunge i fanali laterali e quello di poppa, all'ancora anche il fanale di ancoraggio.",
		ruleRef: "COLREG (RIPAM), regola 29",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-028",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significano tre fanali rossi visibili per tutto l'orizzonte sulla stessa verticale?",
		options: [
			{
				id: "a",
				text: "Unità condizionata dalla sua immersione",
				correct: true,
			},
			{ id: "b", text: "Unità incagliata", correct: false },
			{ id: "c", text: "Unità che non può governare", correct: false },
			{
				id: "d",
				text: "Unità impegnata nel dragaggio di mine",
				correct: false,
			},
		],
		explanation:
			"Tre fanali rossi li porta una grande nave che per via dell'immersione deve restare in una stretta via di navigazione. Non devi ostacolarle il passaggio.",
		ruleRef: "COLREG (RIPAM), regola 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-029",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Un rimorchiatore traina un rimorchio più lungo di 200 m. Quanti fanali di testa d'albero ha sulla stessa verticale?",
		options: [
			{ id: "a", text: "Uno", correct: false },
			{ id: "b", text: "Due", correct: false },
			{ id: "c", text: "Tre", correct: true },
			{ id: "d", text: "Quattro", correct: false },
		],
		explanation:
			"Il rimorchiatore ha due fanali di testa d'albero sulla stessa verticale, tre quando il rimorchio è più lungo di 200 m (dalla poppa del rimorchiatore alla poppa dell'ultimo oggetto rimorchiato). In più porta i fanali laterali, il fanale di poppa e il fanale giallo di rimorchio.",
		ruleRef: "COLREG (RIPAM), regola 24",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-030",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Quali fanali mostra una nave incagliata lunga 40 m?",
		options: [
			{
				id: "a",
				text: "Il fanale bianco visibile per tutto l'orizzonte di una nave all'ancora e due fanali rossi visibili per tutto l'orizzonte sulla stessa verticale",
				correct: true,
			},
			{
				id: "b",
				text: "Solo due fanali rossi visibili per tutto l'orizzonte sulla stessa verticale",
				correct: false,
			},
			{
				id: "c",
				text: "Tre fanali rossi visibili per tutto l'orizzonte sulla stessa verticale",
				correct: false,
			},
			{
				id: "d",
				text: "Fanali laterali, fanale di poppa e due fanali rossi visibili per tutto l'orizzonte",
				correct: false,
			},
		],
		explanation:
			"Una nave incagliata non naviga e non può spostarsi. Per questo mostra il fanale di una nave all'ancora e, insieme, due fanali rossi visibili per tutto l'orizzonte, come un'unità che non può governare.",
		ruleRef: "COLREG (RIPAM), regola 30",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-031",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Una nave mostra tre fanali verdi visibili per tutto l'orizzonte (uno in cima all'albero e due ai lati). Quanto ti puoi avvicinare al massimo?",
		options: [
			{ id: "a", text: "Non più vicino di 1000 m", correct: true },
			{ id: "b", text: "Non più vicino di 100 m", correct: false },
			{ id: "c", text: "Non più vicino di 50 m", correct: false },
			{
				id: "d",
				text: "Puoi avvicinarti fino al fianco se lo chiedi via VHF",
				correct: false,
			},
		],
		explanation:
			"Tre fanali verdi li porta una nave impegnata nel dragaggio di mine. È pericoloso avvicinarsi a meno di 1000 m.",
		ruleRef: "COLREG (RIPAM), regola 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-032",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Di giorno vedi una nave con un pallone nero nella parte di prua. Che cosa significa?",
		media: { visual: "day-shapes", props: { state: "anchored" } },
		options: [
			{ id: "a", text: "La nave è all'ancora", correct: true },
			{ id: "b", text: "La nave è incagliata", correct: false },
			{ id: "c", text: "La nave non può governare", correct: false },
			{ id: "d", text: "La nave sta pescando", correct: false },
		],
		explanation:
			"Un pallone di giorno equivale di notte al fanale bianco visibile per tutto l'orizzonte di una nave all'ancora.",
		ruleRef: "COLREG (RIPAM), regola 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-033",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Che cosa significano tre palloni neri sulla stessa verticale?",
		media: { visual: "day-shapes", props: { state: "aground" } },
		options: [
			{ id: "a", text: "La nave è incagliata", correct: true },
			{ id: "b", text: "La nave è all'ancora", correct: false },
			{
				id: "c",
				text: "La nave è condizionata dalla sua immersione",
				correct: false,
			},
			{ id: "d", text: "La nave non può governare", correct: false },
		],
		explanation:
			"Un pallone è l'ancora, due palloni indicano che l'unità non può governare, tre palloni sulla stessa verticale l'incaglio.",
		ruleRef: "COLREG (RIPAM), regola 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-034",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Quale segnale diurno porta una barca a vela che naviga sia a vela sia a motore?",
		media: {
			visual: "day-shapes",
			props: { state: "motor-sailing" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Un cono nero con il vertice in basso",
				correct: true,
			},
			{
				id: "b",
				text: "Un cono nero con il vertice in alto",
				correct: false,
			},
			{ id: "c", text: "Un pallone nero", correct: false },
			{ id: "d", text: "Un cilindro nero", correct: false },
		],
		explanation:
			"Il cono con il vertice in basso dice agli altri che è una barca a vela con il motore, quindi valgono per lei le regole delle unità a motore.",
		ruleRef: "COLREG (RIPAM), regola 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-035",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Due coni neri uniti per i vertici, uno sopra l'altro, significano:",
		options: [
			{ id: "a", text: "L'unità è intenta alla pesca", correct: true },
			{
				id: "b",
				text: "L'unità rimorchia un rimorchio più lungo di 200 m",
				correct: false,
			},
			{
				id: "c",
				text: "L'unità è condizionata dalla sua immersione",
				correct: false,
			},
			{ id: "d", text: "L'unità è all'ancora", correct: false },
		],
		explanation:
			"Coni uniti per i vertici (a forma di clessidra) sono il segnale della pesca.",
		ruleRef: "NN 52/25, art. 29 commi 2 e 3 (COLREG/RIPAM, regola 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-036",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Quale segnale diurno porta una nave condizionata dalla sua immersione?",
		options: [
			{ id: "a", text: "Un cilindro nero", correct: true },
			{ id: "b", text: "Tre palloni neri", correct: false },
			{
				id: "c",
				text: "Un pallone, un segnale biconico e un pallone",
				correct: false,
			},
			{ id: "d", text: "Un cono con il vertice in alto", correct: false },
		],
		explanation:
			"Il cilindro (valjak) sostituisce di giorno i tre fanali rossi di una nave condizionata dalla sua immersione.",
		ruleRef: "COLREG (RIPAM), regola 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-037",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Un pallone, un segnale biconico (due coni uniti per le basi) e un pallone, sulla stessa verticale, significano:",
		media: {
			visual: "day-shapes",
			props: { state: "restricted-manoeuvrability" },
		},
		options: [
			{
				id: "a",
				text: "Unità con manovrabilità limitata",
				correct: true,
			},
			{ id: "b", text: "Unità incagliata", correct: false },
			{
				id: "c",
				text: "Unità impegnata nel dragaggio di mine",
				correct: false,
			},
			{ id: "d", text: "Oggetto rimorchiato", correct: false },
		],
		explanation:
			"La disposizione pallone, segnale biconico, pallone corrisponde ai fanali notturni rosso, bianco, rosso. Il pallone è il fanale rosso, il segnale biconico quello bianco.",
		ruleRef: "COLREG (RIPAM), regola 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-038",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "true-false",
		prompt: "I segnali diurni sono neri e si espongono dove si vedono meglio.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Tutti i segnali diurni (pallone, cono, cilindro, segnale biconico) sono neri. Di giorno il nero si vede meglio contro il cielo e il mare.",
		ruleRef: "COLREG (RIPAM), allegato I",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-039",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Un'unità che vedi emette un suono breve. Che cosa ti segnala?",
		media: { visual: "sound-signal-player", props: { pattern: "short" } },
		options: [
			{ id: "a", text: "Sto accostando a dritta", correct: true },
			{ id: "b", text: "Sto accostando a sinistra", correct: false },
			{ id: "c", text: "Vado indietro con le macchine", correct: false },
			{ id: "d", text: "Non capisco le tue intenzioni", correct: false },
		],
		explanation:
			"Un suono breve significa a dritta, due suoni brevi a sinistra, tre suoni brevi marcia indietro.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-040",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Che cosa significano tre suoni brevi?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "short-short-short" },
		},
		options: [
			{ id: "a", text: "Vado indietro con le macchine", correct: true },
			{ id: "b", text: "Sto accostando a sinistra", correct: false },
			{ id: "c", text: "Sono in sosta", correct: false },
			{ id: "d", text: "Chiedo aiuto", correct: false },
		],
		explanation:
			"Tre suoni brevi significano che il motore lavora in marcia indietro, cioè che l'unità rallenta o va indietro.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-041",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Che cosa significano cinque o più suoni brevi e rapidi?",
		media: { visual: "sound-signal-player", props: { pattern: "five-short" } },
		options: [
			{
				id: "a",
				text: "Non capisco le tue intenzioni o dubito che tu faccia abbastanza per evitare la collisione",
				correct: true,
			},
			{ id: "b", text: "Acconsento al tuo sorpasso", correct: false },
			{ id: "c", text: "Sono all'ancora", correct: false },
			{ id: "d", text: "Sto accostando a sinistra", correct: false },
		],
		explanation:
			"Cinque suoni brevi sono il segnale di dubbio e avvertimento. Lo dà l'unità che non sa che cosa intende fare l'altra o pensa che questa non si stia spostando abbastanza per lasciare libera la rotta.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-042",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"In un canale stretto l'unità dietro di te dà due suoni prolungati e due brevi. Che cosa chiede?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-long-short-short" },
		},
		options: [
			{
				id: "a",
				text: "Vuole sorpassarti dal tuo lato sinistro",
				correct: true,
			},
			{
				id: "b",
				text: "Vuole sorpassarti dal tuo lato dritto",
				correct: false,
			},
			{
				id: "c",
				text: "Accetta che tu lo sorpassi",
				correct: false,
			},
			{ id: "d", text: "Ha un guasto e ha bisogno di aiuto", correct: false },
		],
		explanation:
			"Due suoni prolungati e uno breve significano sorpasso dal tuo lato dritto, due prolungati e due brevi dal tuo lato sinistro. Il numero dei suoni brevi corrisponde ai segnali di accostata: uno a dritta, due a sinistra.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-043",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Come dice di essere d'accordo l'unità che viene sorpassata in un canale stretto?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long-short-long-short" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Prolungato, breve, prolungato, breve",
				correct: true,
			},
			{ id: "b", text: "Un suono prolungato", correct: false },
			{ id: "c", text: "Cinque suoni brevi", correct: false },
			{ id: "d", text: "Due suoni brevi", correct: false },
		],
		explanation:
			"Il consenso è prolungato, breve, prolungato, breve. Se non risponde o risponde con cinque suoni brevi, non sorpassi.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-044",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Quanto dura circa un suono prolungato?",
		options: [
			{ id: "a", text: "1 secondo", correct: false },
			{ id: "b", text: "da 2 a 3 secondi", correct: false },
			{ id: "c", text: "da 4 a 6 secondi", correct: true },
			{ id: "d", text: "10 secondi", correct: false },
		],
		explanation:
			"Un suono breve dura circa 1 secondo, un suono prolungato da 4 a 6 secondi.",
		ruleRef: "COLREG (RIPAM), regola 32",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-045",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Ti avvicini a una curva del canale o a un promontorio dietro cui non vedi. Quale segnale dai?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "long" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Un suono prolungato, e l'unità dall'altra parte risponde con un suono prolungato",
				correct: true,
			},
			{ id: "b", text: "Cinque suoni brevi", correct: false },
			{ id: "c", text: "Un suono breve", correct: false },
			{
				id: "d",
				text: "Nessuno, i segnali si danno solo quando le unità si vedono",
				correct: false,
			},
		],
		explanation:
			"Un suono prolungato avverte le unità oltre la curva che stai arrivando. Chi lo sente dall'altra parte risponde anch'esso con un suono prolungato.",
		ruleRef: "COLREG (RIPAM), regola 34",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-046",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Quale segnale dà con la nebbia un'unità a motore che si muove nell'acqua?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-making-way" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Un suono prolungato, al massimo ogni 2 minuti",
				correct: true,
			},
			{
				id: "b",
				text: "Due suoni prolungati, ogni minuto",
				correct: false,
			},
			{
				id: "c",
				text: "Un suono prolungato e due brevi, ogni 5 minuti",
				correct: false,
			},
			{
				id: "d",
				text: "Campana per 5 secondi ogni minuto",
				correct: false,
			},
		],
		explanation:
			"Un'unità a motore che si muove nell'acqua dà un suono prolungato e l'intervallo tra i segnali non deve superare 2 minuti.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-047",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Con la nebbia senti due suoni prolungati. Chi li dà?",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-power-stopped" },
		},
		options: [
			{
				id: "a",
				text: "Un'unità a motore in navigazione, ma che non si muove nell'acqua",
				correct: true,
			},
			{ id: "b", text: "Un'unità all'ancora", correct: false },
			{ id: "c", text: "Una barca a vela", correct: false },
			{
				id: "d",
				text: "Un'unità a motore che si muove nell'acqua",
				correct: false,
			},
		],
		explanation:
			"Due suoni prolungati li dà un'unità a motore in navigazione (non all'ancora né ormeggiata) ma ferma, per esempio con il motore spento.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-048",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Come si segnala con la nebbia un'unità all'ancora?",
		options: [
			{
				id: "a",
				text: "Con un suono rapido di campana per circa 5 secondi, almeno una volta al minuto",
				correct: true,
			},
			{
				id: "b",
				text: "Con un suono prolungato ogni 2 minuti",
				correct: false,
			},
			{
				id: "c",
				text: "Con cinque suoni brevi ogni 30 secondi",
				correct: false,
			},
			{
				id: "d",
				text: "In nessun modo, un'unità all'ancora non disturba nessuno",
				correct: false,
			},
		],
		explanation:
			"Un'unità all'ancora suona la campana a prua per circa 5 secondi e l'intervallo non deve superare 1 minuto. Una nave di 100 m o più batte subito dopo anche il gong a poppa.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-049",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"In che cosa si distingue con la nebbia un'unità incagliata da una all'ancora?",
		options: [
			{
				id: "a",
				text: "Prima e dopo il suono rapido di campana dà tre colpi di campana distinti",
				correct: true,
			},
			{
				id: "b",
				text: "Suona la campana il doppio più a lungo",
				correct: false,
			},
			{
				id: "c",
				text: "Al posto della campana dà cinque suoni brevi con la sirena",
				correct: false,
			},
			{
				id: "d",
				text: "Non si distingue, danno lo stesso segnale",
				correct: false,
			},
		],
		explanation:
			"Un'unità incagliata dà lo stesso segnale di una all'ancora, ma lo racchiude tra tre colpi di campana chiari e distinti, prima e dopo il suono rapido.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-050",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "multi",
		prompt:
			"Chi dà con la nebbia un suono prolungato e due brevi? (Seleziona tutte le risposte corrette.)",
		media: {
			visual: "sound-signal-player",
			props: { pattern: "fog-long-short-short" },
		},
		options: [
			{ id: "a", text: "Una barca a vela in navigazione", correct: true },
			{ id: "b", text: "Un'unità intenta alla pesca", correct: true },
			{
				id: "c",
				text: "Uno yacht (jahta) a motore che si muove nell'acqua",
				correct: false,
			},
			{ id: "d", text: "Un'unità che non può governare", correct: true },
		],
		explanation:
			"Un suono prolungato e due brevi li danno le unità che faticano a lasciare libera la rotta: barca a vela, peschereccio, rimorchiatore, unità che non può governare, con manovrabilità limitata o condizionata dalla sua immersione. Un normale yacht a motore dà solo un suono prolungato.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-051",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "B",
		type: "single",
		prompt:
			"Che cosa chiedono le regole con la nebbia a un'unità più corta di 12 m?",
		options: [
			{
				id: "a",
				text: "Non deve dare i segnali prescritti, ma deve dare un altro segnale sonoro efficace al massimo ogni 2 minuti",
				correct: true,
			},
			{
				id: "b",
				text: "Non deve dare alcun segnale sonoro",
				correct: false,
			},
			{ id: "c", text: "Deve avere campana e gong", correct: false },
			{
				id: "d",
				text: "Può navigare con la nebbia solo con una scorta",
				correct: false,
			},
		],
		explanation:
			"Le piccole unità spesso non hanno una sirena potente né una campana. Per questo possono usare un altro mezzo, per esempio un fischietto o una tromba, ma devono segnalarsi almeno ogni 2 minuti.",
		ruleRef: "COLREG (RIPAM), regola 35",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
