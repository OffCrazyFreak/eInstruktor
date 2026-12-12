import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "pomorstvo-manevriranje-001",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Da cosa riconosci più facilmente una pasara?",
		options: [
			{
				id: "a",
				text: "Ha la poppa tagliata dritta (specchio di poppa, zrcalo)",
				correct: true,
			},
			{
				id: "b",
				text: "Ha il fondo piatto e la poppa piatta",
				correct: false,
			},
			{ id: "c", text: "Ha due scafi", correct: false },
			{ id: "d", text: "Ha la poppa a punta come la prua", correct: false },
		],
		explanation:
			"La pasara ha la prua a punta (pramac) e la poppa (krma) tagliata dritta, lo specchio di poppa (zrcalo). La poppa a punta ce l'hanno la gajeta e il leut, il fondo piatto la batana.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-002",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Quale barca tradizionale ha il fondo piatto e la poppa piatta?",
		options: [
			{ id: "a", text: "Gajeta", correct: false },
			{ id: "b", text: "Batana", correct: true },
			{ id: "c", text: "Leut", correct: false },
			{ id: "d", text: "Guc", correct: false },
		],
		explanation:
			"La batana è una piccola barca da pesca con il fondo piatto e la poppa (krma) piatta. Gajeta, guc e leut hanno la prua (pramac) e la poppa a punta.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-003",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "In cosa si distingue il guc dalla gajeta?",
		options: [
			{ id: "a", text: "È più stretto", correct: true },
			{ id: "b", text: "Ha lo specchio di poppa", correct: false },
			{ id: "c", text: "Ha il fondo piatto", correct: false },
			{ id: "d", text: "È sempre di vetroresina", correct: false },
		],
		explanation:
			"Il guc somiglia molto alla gajeta nella forma, con prua e poppa a punta, ma è più stretto.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-004",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt:
			"Di quali materiali si costruiscono oggi più spesso le barche (brodice)?",
		options: [
			{ id: "a", text: "Di vetroresina e legno", correct: true },
			{ id: "b", text: "Di acciaio e cemento", correct: false },
			{ id: "c", text: "Solo di alluminio", correct: false },
			{ id: "d", text: "Solo di gomma", correct: false },
		],
		explanation:
			"I più comuni sono vetroresina e legno. Le barche più piccole si fanno anche di gomma, e ci sono alluminio, acciaio e compensato.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-005",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Cos'è il pescaggio (gaz) di una barca?",
		options: [
			{
				id: "a",
				text: "La distanza verticale dalla chiglia alla linea di galleggiamento",
				correct: true,
			},
			{
				id: "b",
				text: "La distanza dal ponte alla linea di galleggiamento",
				correct: false,
			},
			{ id: "c", text: "La larghezza massima della barca", correct: false },
			{
				id: "d",
				text: "Il peso della barca con il carico",
				correct: false,
			},
		],
		explanation:
			"Il pescaggio mostra quanto la barca è immersa: si misura dalla chiglia alla linea di galleggiamento. Da esso dipende in che acque basse puoi navigare.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-006",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Come si misura la lunghezza dello scafo di una barca?",
		options: [
			{
				id: "a",
				text: "Dal punto più estremo di prua al punto più estremo di poppa dello scafo, senza timone e bompresso",
				correct: true,
			},
			{ id: "b", text: "Lungo la linea di galleggiamento", correct: false },
			{ id: "c", text: "Dalla chiglia al ponte", correct: false },
		],
		explanation:
			"La lunghezza dello scafo è la distanza tra il punto più estremo di prua e quello più estremo di poppa dello scafo vero e proprio. Timone, bompresso e piattaforme di poppa non si contano (Pravilnik NN 13/20).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-007",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Come si distribuisce correttamente il carico su una barca?",
		options: [
			{
				id: "a",
				text: "Le cose pesanti in basso e ben distribuite, fissate",
				correct: true,
			},
			{
				id: "b",
				text: "Le cose pesanti in alto per averle a portata di mano",
				correct: false,
			},
			{
				id: "c",
				text: "Tutto a prua perché la barca plani più in fretta",
				correct: false,
			},
			{
				id: "d",
				text: "Su un fianco, con l'equipaggio seduto sull'altro",
				correct: false,
			},
		],
		explanation:
			"Il baricentro deve essere basso e centrale. Per questo il carico più pesante va in basso, distribuito per lunghezza e larghezza, e si fissa perché non scivoli.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-008",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt:
			"Su una piccola barca da diporto (za sport i razonodu), qual è il pericolo più comune per la stabilità?",
		options: [
			{
				id: "a",
				text: "Persone distribuite male sulla barca",
				correct: true,
			},
			{ id: "b", text: "Troppo carburante nel serbatoio", correct: false },
			{ id: "c", text: "Navigare a bassa velocità", correct: false },
			{ id: "d", text: "Il colore dello scafo", correct: false },
		],
		explanation:
			"Sulle piccole barche le persone sono il carico più grande e più mobile. Se tutte si spostano da un lato o si alzano in piedi, la barca si inclina o si ribalta facilmente.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-009",
		area: "pomorstvo-manevriranje",
		lesson: "konopi",
		level: "common",
		type: "true-false",
		prompt: "Una cima con fili spezzati va sostituita.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"I fili spezzati indicano che la cima è indebolita e può cedere proprio quando ti serve di più. Sostituisci una cima così.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-010",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Quale nodo fa un occhio all'estremità di una cima che sotto carico non si stringe?",
		media: {
			visual: "knot-steps",
			props: { knot: "pasnjak" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Gassa d'amante (pašnjak)", correct: true },
			{ id: "b", text: "Nodo piano (muški uzao)", correct: false },
			{ id: "c", text: "Nodo Savoia (osmica)", correct: false },
			{ id: "d", text: "Nodo parlato (vrzni uzao)", correct: false },
		],
		explanation:
			"La gassa d'amante dà un occhio solido che non scivola e non si stringe, e si scioglie facilmente. Si usa per ormeggiare a una bitta e per recuperare una persona dal mare.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-011",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Con quale nodo unisci due cime dello stesso diametro?",
		media: { visual: "knot-steps", props: { knot: "muski" }, revealOnly: true },
		options: [
			{ id: "a", text: "Con il nodo piano (muški uzao)", correct: true },
			{ id: "b", text: "Con il nodo parlato (vrzni uzao)", correct: false },
			{
				id: "c",
				text: "Con il nodo di ancorotto (sidreni uzao)",
				correct: false,
			},
			{ id: "d", text: "Con il nodo Savoia (osmica)", correct: false },
		],
		explanation:
			"Il nodo piano unisce due cime dello stesso diametro. Per cime di diametro diverso è meglio il nodo bandiera (zastavni uzao).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-012",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Devi unire una cima sottile a una molto più grossa. Quale nodo scegli?",
		options: [
			{ id: "a", text: "Nodo bandiera (zastavni uzao)", correct: true },
			{ id: "b", text: "Nodo piano (muški uzao)", correct: false },
			{ id: "c", text: "Nodo parlato (vrzni uzao)", correct: false },
			{ id: "d", text: "Nodo Savoia (osmica)", correct: false },
		],
		explanation:
			"Il nodo bandiera tiene anche quando le cime hanno diametro diverso. Il nodo piano in quel caso cede facilmente.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-013",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Con quale nodo appendi in fretta un parabordo alla battagliola?",
		media: { visual: "knot-steps", props: { knot: "vrzni" }, revealOnly: true },
		options: [
			{ id: "a", text: "Con il nodo parlato (vrzni uzao)", correct: true },
			{ id: "b", text: "Con il nodo bandiera (zastavni uzao)", correct: false },
			{ id: "c", text: "Con il nodo piano (muški uzao)", correct: false },
			{
				id: "d",
				text: "Con il nodo di ancorotto (sidreni uzao)",
				correct: false,
			},
		],
		explanation:
			"Il nodo parlato si fa in fretta attorno a un palo, a una battagliola o a una bitta e si regola facilmente, quindi è comodo per i parabordi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-014",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "A cosa serve il nodo Savoia (osmica)?",
		options: [
			{
				id: "a",
				text: "Ingrossa l'estremità della cima perché non scivoli via da un foro o da un bozzello",
				correct: true,
			},
			{ id: "b", text: "Unisce due cime", correct: false },
			{ id: "c", text: "Lega una cima all'ancora", correct: false },
			{ id: "d", text: "Accorcia una cima senza tagliarla", correct: false },
		],
		explanation:
			"Il nodo Savoia è un nodo proprio all'estremità della cima. Per questo l'estremità non può passare attraverso un foro, un bozzello o un occhiello.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-015",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Una barca con una sola elica destrorsa va in retromarcia. Verso dove si sposta la poppa?",
		options: [
			{ id: "a", text: "A sinistra", correct: true },
			{ id: "b", text: "A destra", correct: false },
			{ id: "c", text: "Da nessuna parte, va dritta indietro", correct: false },
		],
		explanation:
			"L'elica destrorsa, in retromarcia, spinge la poppa a sinistra. Quella sinistrorsa la spinge a destra.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-016",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Con quale fianco è più facile accostare con una barca con elica destrorsa?",
		options: [
			{ id: "a", text: "Con il fianco sinistro", correct: true },
			{ id: "b", text: "Con il fianco destro", correct: false },
			{ id: "c", text: "È indifferente", correct: false },
		],
		explanation:
			"Alla fine dell'accostata vai un attimo in retromarcia. L'elica destrorsa allora tira la poppa a sinistra, verso la banchina, quindi è più facile accostare con il fianco sinistro.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-017",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "multi",
		prompt:
			"Quali forze rientrano tra quelle esterne che agiscono sulla barca? Segna tutte le risposte giuste.",
		options: [
			{ id: "a", text: "Vento", correct: true },
			{ id: "b", text: "Corrente marina", correct: true },
			{ id: "c", text: "Elica", correct: false },
			{ id: "d", text: "Onde", correct: true },
		],
		explanation:
			"Le forze esterne sono vento, corrente, onde e acque basse. Elica, timone, ancora e cime sono forze interne, che governa chi è al timone.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-018",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt:
			"Con quali cime si ormeggia di solito una barca di fianco alla banchina?",
		options: [
			{
				id: "a",
				text: "Con cima di prua, cima di poppa e spring",
				correct: true,
			},
			{ id: "b", text: "Solo con una cima di prua", correct: false },
			{
				id: "c",
				text: "Con una cima dell'ancora e un cavo di rimorchio",
				correct: false,
			},
			{ id: "d", text: "Con due cime di poppa", correct: false },
		],
		explanation:
			"Le cime di prua e di poppa tengono la barca alla banchina, lo spring impedisce che scivoli avanti o indietro.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-019",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Cos'è l'ormeggio alla mediterranea (četverovez)?",
		options: [
			{
				id: "a",
				text: "Poppa ormeggiata alla banchina, prua all'ancora o al gavitello",
				correct: true,
			},
			{
				id: "b",
				text: "Ormeggio di fianco alla banchina con quattro cime",
				correct: false,
			},
			{
				id: "c",
				text: "Quattro barche ormeggiate una accanto all'altra",
				correct: false,
			},
			{ id: "d", text: "Ancoraggio con quattro ancore", correct: false },
		],
		explanation:
			"Nell'ormeggio alla mediterranea la poppa è ormeggiata alla banchina e la prua è tenuta dall'ancora o da un gavitello (mooring). Così lungo la stessa banchina trovano posto più unità.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-020",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt:
			"Qual è il modo migliore di avvicinarsi alla banchina quando c'è vento?",
		options: [
			{
				id: "a",
				text: "Piano, se possibile con la prua al vento",
				correct: true,
			},
			{
				id: "b",
				text: "Veloce, perché il vento non faccia in tempo a spostare la barca",
				correct: false,
			},
			{ id: "c", text: "Con il vento a poppa e tutto gas", correct: false },
			{ id: "d", text: "Con il fianco rivolto al vento", correct: false },
		],
		explanation:
			"Con la prua al vento la barca sta più ferma e la controlli meglio. Avvicinandoti piano puoi sempre correggere un errore.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-021",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Quale fondo è il migliore per ancorare?",
		options: [
			{ id: "a", text: "Fango e sabbia", correct: true },
			{ id: "b", text: "Pietre", correct: false },
			{ id: "c", text: "Ghiaia", correct: false },
			{ id: "d", text: "Scoglio (hrid)", correct: false },
		],
		explanation:
			"Nel fondo molle, fango e sabbia, l'ancora morde bene e tiene. Le pietre sono il fondo peggiore, e la ghiaia tiene solo con tempo calmo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-022",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Ti ancori su 6 m di fondale con bel tempo. Quanta catena dai più o meno?",
		options: [
			{ id: "a", text: "6 m", correct: false },
			{ id: "b", text: "Da 18 a 24 m", correct: true },
			{ id: "c", text: "Circa 60 m", correct: false },
			{ id: "d", text: "Esattamente 10 m", correct: false },
		],
		explanation:
			"Con bel tempo dai da 3 a 4 volte la profondità in catena, qui da 18 a 24 m. Quando soffia vento, ne dai ancora di più.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-023",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Come ti avvicini nel modo giusto al punto di ancoraggio?",
		options: [
			{
				id: "a",
				text: "Piano, con la prua verso il vento o la corrente, e dopo aver calato l'ancora vai in retromarcia",
				correct: true,
			},
			{
				id: "b",
				text: "A tutta velocità, e l'ancora si getta in movimento",
				correct: false,
			},
			{
				id: "c",
				text: "Con il vento a poppa, perché il vento ti spinga",
				correct: false,
			},
		],
		explanation:
			"Ti avvicini contro vento o contro corrente, fermi la barca e cali l'ancora. Poi il vento o una leggera retromarcia ti allontanano, e l'ancora morde.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-024",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"A cosa è uguale il raggio del cerchio in cui ruota una barca all'ancora?",
		options: [
			{
				id: "a",
				text: "Alla distanza dall'ancora alla poppa della barca",
				correct: true,
			},
			{ id: "b", text: "Alla profondità del mare", correct: false },
			{ id: "c", text: "Alla lunghezza della barca", correct: false },
			{ id: "d", text: "A metà della lunghezza della catena", correct: false },
		],
		explanation:
			"La barca può girare intorno all'ancora per un cerchio intero, e il raggio va dall'ancora alla poppa. In quel cerchio non ci devono essere altre unità né bassi fondali.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-025",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Puoi ancorare sopra un cavo sottomarino se il mare è calmo.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Sopra cavi e condotte sottomarine l'ancoraggio è sempre vietato, perché l'ancora può danneggiarli.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-026",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Quando soffia vento forte, dai più catena che con bel tempo.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Una catena più lunga tira l'ancora in modo più orizzontale sul fondo, così tiene meglio. La regola da 3 a 4 volte la profondità vale per il bel tempo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-027",
		area: "pomorstvo-manevriranje",
		lesson: "plovidba-po-nevremenu",
		level: "B",
		type: "single",
		prompt: "Come si posiziona una piccola barca rispetto alle onde grandi?",
		options: [
			{
				id: "a",
				text: "Prendere l'onda sulla prua con un angolo piccolo, a velocità ridotta",
				correct: true,
			},
			{
				id: "b",
				text: "Prendere l'onda esattamente al traverso",
				correct: false,
			},
			{
				id: "c",
				text: "Navigare a tutta velocità per passare il prima possibile",
				correct: false,
			},
			{ id: "d", text: "Spegnere il motore e aspettare", correct: false },
		],
		explanation:
			"La barca sopporta meglio l'onda sulla prua con un angolo piccolo. L'onda al traverso è la più pericolosa, perché può inclinare e ribaltare la barca.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-028",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt: "Una persona è caduta in mare dal fianco destro. Cosa fai subito?",
		options: [
			{
				id: "a",
				text: "Timone tutto a destra, dal lato della caduta",
				correct: true,
			},
			{
				id: "b",
				text: "Timone a sinistra, lontano dalla persona",
				correct: false,
			},
			{
				id: "c",
				text: "Vai subito in retromarcia verso la persona",
				correct: false,
			},
			{ id: "d", text: "Dai gas e prosegui dritto", correct: false },
		],
		explanation:
			"Il timone dal lato della caduta allontana la poppa e l'elica dalla persona. Solo dopo riduci la velocità e torni indietro in cerchio.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-029",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "multi",
		prompt:
			"Cosa fai nei primi istanti quando qualcuno cade in mare? Segna tutte le risposte giuste.",
		options: [
			{
				id: "a",
				text: "Lanci alla persona un salvagente o qualcosa che galleggia",
				correct: true,
			},
			{
				id: "b",
				text: "Una persona la guarda di continuo e la indica con la mano",
				correct: true,
			},
			{
				id: "c",
				text: "Tutti si tuffano in mare dopo di lei",
				correct: false,
			},
			{
				id: "d",
				text: "Riduci la velocità e torni indietro in cerchio",
				correct: true,
			},
		],
		explanation:
			"Il salvagente aiuta la persona a restare a galla, chi la indica evita che tu la perda di vista, e con il cerchio torni al punto della caduta. Tuffarsi dopo la persona significa avere in mare due persone invece di una.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-030",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Hai raggiunto la persona in mare. Cosa fai prima di iniziare a recuperarla?",
		options: [
			{
				id: "a",
				text: "Spegni il motore o lo metti in folle (ler)",
				correct: true,
			},
			{
				id: "b",
				text: "Dai gas perché la barca resti ferma",
				correct: false,
			},
			{ id: "c", text: "Giri la poppa verso la persona", correct: false },
		],
		explanation:
			"Un'elica in rotazione può ferire gravemente la persona in mare. Per questo il motore deve essere in folle o spento mentre la recuperi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-031",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Come si chiama la manovra con cui le navi grandi tornano a prendere una persona in mare?",
		options: [
			{ id: "a", text: "Manovra di Williamson", correct: true },
			{ id: "b", text: "Virata normale", correct: false },
			{
				id: "c",
				text: "Ormeggio alla mediterranea (četverovez)",
				correct: false,
			},
			{ id: "d", text: "Spring (špring)", correct: false },
		],
		explanation:
			"Una barca torna con una virata normale, in cerchio. Le navi grandi hanno bisogno di molto spazio, quindi fanno la manovra di Williamson.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-032",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "true-false",
		prompt:
			"Quando la barca va in retromarcia, il timone funziona bene come in marcia avanti.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"In marcia avanti il getto dell'elica scorre sul timone e lo rinforza. In retromarcia quel getto non c'è, quindi il timone non fa quasi effetto.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-033",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Una barca ha due motori. Come la fai girare sul posto verso destra?",
		options: [
			{
				id: "a",
				text: "Motore sinistro avanti, destro indietro",
				correct: true,
			},
			{
				id: "b",
				text: "Motore destro avanti, sinistro indietro",
				correct: false,
			},
			{ id: "c", text: "Entrambi i motori indietro", correct: false },
			{
				id: "d",
				text: "Entrambi i motori avanti, timone a destra",
				correct: false,
			},
		],
		explanation:
			"L'elica sinistra spinge il lato sinistro in avanti, la destra tira il lato destro indietro, quindi la barca gira a destra quasi sul posto.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-034",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Cosa vale per la gassa d'amante (pašnjak)?",
		media: { visual: "knot-steps", props: { knot: "pasnjak" } },
		options: [
			{
				id: "a",
				text: "Dà un occhio che non si stringe e si scioglie facilmente",
				correct: true,
			},
			{
				id: "b",
				text: "Unisce due cime dello stesso diametro e si stringe sotto carico",
				correct: false,
			},
			{
				id: "c",
				text: "Serve solo a fermare una cima in un bozzello",
				correct: false,
			},
			{
				id: "d",
				text: "Sotto carico si stringe tanto da non potersi sciogliere",
				correct: false,
			},
		],
		explanation:
			"La gassa d'amante è un occhio che tiene, non scivola e non si stringe, e quando la scarichi si scioglie facilmente. Per questo è il nodo che la commissione chiede più spesso: esercitalo finché non lo fai senza guardare.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
