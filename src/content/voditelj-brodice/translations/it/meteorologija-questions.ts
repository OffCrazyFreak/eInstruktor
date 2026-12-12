import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "meteorologija-001",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Da quale direzione soffia la bora (bura)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "bura" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Da nord-est (NE)", correct: true },
			{ id: "b", text: "Da sud-est (SE)", correct: false },
			{ id: "c", text: "Da nord-ovest (NW)", correct: false },
			{ id: "d", text: "Da sud-ovest (SW)", correct: false },
		],
		explanation:
			"La bora soffia da nord-est, da terra e dai monti verso il mare.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-002",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Da quale direzione soffia lo scirocco (jugo)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Da sud-est (SE)", correct: true },
			{ id: "b", text: "Da sud (S)", correct: false },
			{ id: "c", text: "Da sud-ovest (SW)", correct: false },
			{ id: "d", text: "Da est (E)", correct: false },
		],
		explanation:
			"Lo scirocco (si chiama anche šilok o široko) soffia da sud-est, lungo l'Adriatico, dal mare aperto.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-003",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Da quale direzione soffia il maestrale (maestral)?",
		options: [
			{ id: "a", text: "Da nord-ovest (NW)", correct: true },
			{ id: "b", text: "Da nord-est (NE)", correct: false },
			{ id: "c", text: "Da ovest (W)", correct: false },
			{ id: "d", text: "Da sud (S)", correct: false },
		],
		explanation:
			"Il maestrale soffia da nord-ovest, dal mare verso la terra, soprattutto d'estate di giorno.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-004",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Quale vento soffia da sud-ovest (SW)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "lebic", direction: "SW" },
		},
		options: [
			{ id: "a", text: "Libeccio (lebić)", correct: true },
			{ id: "b", text: "Levante (levanat)", correct: false },
			{ id: "c", text: "Tramontana", correct: false },
			{ id: "d", text: "Maestrale (maestral)", correct: false },
		],
		explanation:
			"Il libeccio (si chiama anche garbin) soffia da sud-ovest. Il levante viene da est, la tramontana da nord, il maestrale da nord-ovest.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-005",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Quale vento soffia da nord (N)?",
		options: [
			{ id: "a", text: "Tramontana", correct: true },
			{ id: "b", text: "Bora (bura)", correct: false },
			{ id: "c", text: "Ostro (oštro)", correct: false },
			{ id: "d", text: "Ponente", correct: false },
		],
		explanation:
			"La tramontana soffia da nord. La bora viene da nord-est, l'ostro da sud, il ponente da ovest.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-006",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Quale vento soffia da sud (S)?",
		options: [
			{ id: "a", text: "Ostro (oštro)", correct: true },
			{ id: "b", text: "Scirocco (jugo)", correct: false },
			{ id: "c", text: "Libeccio (lebić)", correct: false },
			{ id: "d", text: "Levante (levanat)", correct: false },
		],
		explanation:
			"L'ostro soffia esattamente da sud. Lo scirocco viene da sud-est e il libeccio da sud-ovest, quindi è facile confonderli.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-007",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "true-false",
		prompt:
			"Un vento prende il nome dalla direzione verso cui soffia (dove va).",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Un vento prende il nome dalla direzione da cui arriva. Il vento da nord-est (la bora, bura) arriva da nord-est e soffia verso sud-ovest.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-008",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Da quale direzione soffia il ponente (pulenat)?",
		options: [
			{ id: "a", text: "Da ovest (W)", correct: true },
			{ id: "b", text: "Da est (E)", correct: false },
			{ id: "c", text: "Da nord-ovest (NW)", correct: false },
			{ id: "d", text: "Da sud-ovest (SW)", correct: false },
		],
		explanation:
			"Il ponente o pulenat soffia da ovest. Il suo opposto è il levante (levanat), da est.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-009",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Quale vento si considera il più pericoloso dell'Adriatico?",
		options: [
			{ id: "a", text: "Bora (bura)", correct: true },
			{ id: "b", text: "Maestrale (maestral)", correct: false },
			{ id: "c", text: "Ponente", correct: false },
			{ id: "d", text: "Ostro (oštro)", correct: false },
		],
		explanation:
			"La bora arriva all'improvviso, soffia a forti raffiche e in poco tempo può raggiungere forza di uragano. Per questo è la più pericolosa per le barche piccole.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-010",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Qual è il segno più noto che sta arrivando la bora (bura)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "bura", show: "signs" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Un cappello di nubi bianche sulle cime dei monti della costa",
				correct: true,
			},
			{
				id: "b",
				text: "Foschia a sud-est all'orizzonte",
				correct: false,
			},
			{
				id: "c",
				text: "La pressione dell'aria scende all'improvviso",
				correct: false,
			},
			{ id: "d", text: "Una mattina calda e umida", correct: false },
		],
		explanation:
			"Sul Velebit, sul Biokovo e sugli altri monti della costa si forma un cappello bianco di nubi. Quando il cappello cresce, la bora si rafforza. Foschia e calo di pressione sono segni dello scirocco.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-011",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Com'è la bora (bura)?",
		options: [
			{
				id: "a",
				text: "Fredda, secca e soffia a forti raffiche (refuli)",
				correct: true,
			},
			{
				id: "b",
				text: "Calda, umida e soffia in modo uniforme",
				correct: false,
			},
			{ id: "c", text: "Debole e soffia solo di notte", correct: false },
			{
				id: "d",
				text: "Porta pioggia prolungata e onde alte dal mare aperto",
				correct: false,
			},
		],
		explanation:
			"La bora è un vento freddo e secco che soffia da terra. Soffia a folate, con forti raffiche tra le quali può quasi fermarsi, e solleva gli spruzzi.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-012",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Com'è lo scirocco (jugo)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Caldo e umido, aumenta gradualmente, porta pioggia e onde grandi",
				correct: true,
			},
			{
				id: "b",
				text: "Freddo e secco, arriva all'improvviso a raffiche",
				correct: false,
			},
			{
				id: "c",
				text: "Debole vento estivo che soffia solo nel pomeriggio",
				correct: false,
			},
			{
				id: "d",
				text: "Breve temporale estivo con tuoni",
				correct: false,
			},
		],
		explanation:
			"Lo scirocco soffia dal mare, quindi è caldo e umido. Aumenta lentamente, ma nel tempo solleva onde grandi e lunghe e porta nuvole e pioggia.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-013",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Quali sono i segni che sta arrivando lo scirocco (jugo)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "jugo", show: "signs" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "La pressione scende, a sud-est c'è foschia, l'aria è più umida, le nuvole aumentano",
				correct: true,
			},
			{
				id: "b",
				text: "La pressione sale, l'aria è secca e limpida, sui monti c'è un cappello bianco",
				correct: false,
			},
			{
				id: "c",
				text: "Mattina serena e vento dal mare verso mezzogiorno",
				correct: false,
			},
			{
				id: "d",
				text: "Brusco calo della temperatura e neve sulla costa",
				correct: false,
			},
		],
		explanation:
			"Prima dello scirocco la pressione scende lentamente, l'orizzonte a sud-est diventa torbido, l'umidità sale e le nuvole si ammassano. Il livello del mare è spesso più alto del solito.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-014",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "multi",
		prompt:
			"Quali sono i segni che sta arrivando la bora (bura)? (Segna tutte le risposte corrette.)",
		options: [
			{
				id: "a",
				text: "Cappello di nubi bianche sui monti della costa",
				correct: true,
			},
			{ id: "b", text: "Aria secca e molto limpida", correct: true },
			{ id: "c", text: "La pressione dell'aria sale", correct: true },
			{
				id: "d",
				text: "La pressione scende e a sud-est c'è foschia",
				correct: false,
			},
		],
		explanation:
			"Prima della bora l'aria diventa secca e limpida, la pressione sale e sui monti si forma un cappello di nubi. Il calo di pressione e la foschia a sud-est annunciano lo scirocco.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-015",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt:
			"Perché la bora (bura) è più pericolosa dello scirocco (jugo) per una barca piccola?",
		options: [
			{
				id: "a",
				text: "Arriva all'improvviso e soffia a forti raffiche, quindi non c'è tempo per mettersi al riparo",
				correct: true,
			},
			{
				id: "b",
				text: "Dura sempre più a lungo dello scirocco",
				correct: false,
			},
			{ id: "c", text: "Porta nebbia fitta", correct: false },
			{
				id: "d",
				text: "Soffia solo di notte, quando non si vede niente",
				correct: false,
			},
		],
		explanation:
			"Lo scirocco aumenta gradualmente, quindi resta il tempo per tornare in porto. La bora può in pochi minuti trasformare un mare calmo in raffiche pericolose.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-016",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "true-false",
		prompt:
			"Lo scirocco (jugo) di solito aumenta gradualmente, quindi c'è il tempo per mettersi al riparo.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Lo scirocco si sviluppa lentamente e soffia in modo uniforme. Questo ti dà tempo, ma non aspettare troppo perché le onde crescono per ore.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-017",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Sei in mare e noti i segni della bora (bura). Cosa fai?",
		options: [
			{
				id: "a",
				text: "Vai subito nel porto o nella baia riparata più vicina",
				correct: true,
			},
			{
				id: "b",
				text: "Aspetti di vedere quanto forte soffierà",
				correct: false,
			},
			{
				id: "c",
				text: "Esci al largo per avere più spazio",
				correct: false,
			},
			{
				id: "d",
				text: "Getti l'ancora dove ti trovi e aspetti",
				correct: false,
			},
		],
		explanation:
			"La bora raggiunge in fretta una grande forza. Appena vedi i segni, mettiti al riparo nel porto o nella baia sicura più vicina.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-018",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Quando soffia di solito il maestrale (maestral)?",
		media: {
			visual: "adriatic-winds",
			props: { highlight: "maestral", show: "day-cycle" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "D'estate di giorno: comincia in mattinata, è più forte nel primo pomeriggio, cala verso il tramonto",
				correct: true,
			},
			{ id: "b", text: "D'inverno di notte", correct: false },
			{
				id: "c",
				text: "Tutto il giorno e tutta la notte, per più giorni di fila",
				correct: false,
			},
			{ id: "d", text: "Solo prima di un temporale", correct: false },
		],
		explanation:
			"Il maestrale nasce perché di giorno la terra si scalda più in fretta del mare. Per questo soffia d'estate, di giorno, e la sera si calma.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-019",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt:
			"Cosa significa, d'estate, un maestrale (maestral) regolare di giorno?",
		options: [
			{ id: "a", text: "Il tempo è stabile e bello", correct: true },
			{ id: "b", text: "Sta arrivando la bora (bura)", correct: false },
			{
				id: "c",
				text: "Sta arrivando lo scirocco (jugo) con la pioggia",
				correct: false,
			},
			{
				id: "d",
				text: "Tra qualche ora ci sarà la nevera",
				correct: false,
			},
		],
		explanation:
			"Il maestrale accompagna il tempo estivo bello e stabile. Se manca o soffia in modo insolito, il tempo può cambiare.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-020",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Cos'è la nevera?",
		options: [
			{
				id: "a",
				text: "Un temporale estivo breve e forte con tuoni, vento forte e acquazzone",
				correct: true,
			},
			{
				id: "b",
				text: "Un vento invernale che soffia per settimane",
				correct: false,
			},
			{ id: "c", text: "Un leggero vento notturno da terra", correct: false },
			{
				id: "d",
				text: "La nebbia che d'estate sale dal mare",
				correct: false,
			},
		],
		explanation:
			"La nevera arriva all'improvviso, di solito da ovest (da NW a SW), dura poco e porta vento forte e acquazzone. È difficile prevederla con precisione.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-021",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Cosa annuncia la nevera?",
		options: [
			{
				id: "a",
				text: "Nubi alte e scure a ovest, tuoni e raffiche improvvise di vento",
				correct: true,
			},
			{
				id: "b",
				text: "Un cappello bianco di nubi sul Velebit",
				correct: false,
			},
			{
				id: "c",
				text: "Una lenta salita della pressione per alcuni giorni",
				correct: false,
			},
			{
				id: "d",
				text: "Un maestrale regolare verso mezzogiorno",
				correct: false,
			},
		],
		explanation:
			"La nevera la porta una nube temporalesca (cumulonembo), che sale molto in alto ed è scura alla base. Quando la vedi o senti i tuoni, dirigiti verso un riparo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-022",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt:
			"Perché il libeccio (lebić) è fastidioso per le barche nei porti e nelle baie?",
		options: [
			{
				id: "a",
				text: "Soffia dal mare aperto e solleva onde nei porti e nelle baie aperti verso sud-ovest",
				correct: true,
			},
			{ id: "b", text: "È freddo e porta neve", correct: false },
			{
				id: "c",
				text: "Soffia solo di notte e nessuno se lo aspetta",
				correct: false,
			},
			{
				id: "d",
				text: "Non è mai più forte di una brezza leggera",
				correct: false,
			},
		],
		explanation:
			"Il libeccio soffia da sud-ovest, dal mare aperto. I porti e le baie rivolti a sud-ovest, di solito protetti da bora e scirocco, diventano allora agitati.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-023",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Cos'è il borino (burin)?",
		options: [
			{
				id: "a",
				text: "Un debole vento notturno da terra verso il mare con bel tempo estivo",
				correct: true,
			},
			{ id: "b", text: "La raffica più forte della bora", correct: false },
			{ id: "c", text: "Un temporale estivo con grandine", correct: false },
			{
				id: "d",
				text: "Un vento da sud che porta sabbia",
				correct: false,
			},
		],
		explanation:
			"Il borino è la controparte notturna del maestrale. Di notte la terra si raffredda più in fretta del mare, quindi il vento debole soffia da terra verso il mare.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-024",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Con cosa si misura la pressione dell'aria e in quale unità?",
		options: [
			{
				id: "a",
				text: "Con il barometro, in ettopascal (hPa)",
				correct: true,
			},
			{ id: "b", text: "Con l'igrometro, in percentuale", correct: false },
			{ id: "c", text: "Con l'anemometro, in nodi", correct: false },
			{
				id: "d",
				text: "Con il termometro, in gradi Celsius",
				correct: false,
			},
		],
		explanation:
			"La pressione si misura con il barometro (a bordo di solito un aneroide) e si esprime in ettopascal. L'igrometro misura l'umidità, l'anemometro il vento, il termometro la temperatura.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-025",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt:
			"Come si chiama la condizione in cui la visibilità è inferiore a 1 km?",
		options: [
			{ id: "a", text: "Nebbia", correct: true },
			{ id: "b", text: "Foschia", correct: false },
			{ id: "c", text: "Pioviggine", correct: false },
			{ id: "d", text: "Bruma sulla costa", correct: false },
		],
		explanation: "Sotto 1 km si parla di nebbia, da 1 a 10 km di foschia.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-026",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "true-false",
		prompt:
			"Quando l'aria si raffredda e la quantità di vapore acqueo che contiene resta la stessa, l'umidità relativa aumenta.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"L'aria più fredda può contenere meno vapore, quindi la stessa quantità di vapore significa un'umidità relativa più alta. Per questo di notte e al mattino presto si formano rugiada e nebbia.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-027",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Che tempo porta di solito un anticiclone?",
		options: [
			{
				id: "a",
				text: "Bello e stabile, la pressione è alta o sale",
				correct: true,
			},
			{
				id: "b",
				text: "Brutto, con pioggia e vento forte",
				correct: false,
			},
			{ id: "c", text: "Sempre nebbia fitta", correct: false },
			{ id: "d", text: "Temporali ogni pomeriggio", correct: false },
		],
		explanation:
			"L'anticiclone è una zona di alta pressione e di solito porta bel tempo. Il ciclone è una zona di bassa pressione e porta nuvole, pioggia e vento.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-028",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Come scorre l'aria attorno a un ciclone nell'emisfero nord?",
		options: [
			{ id: "a", text: "In senso antiorario", correct: true },
			{ id: "b", text: "In senso orario", correct: false },
			{
				id: "c",
				text: "Dritta verso il centro, senza ruotare",
				correct: false,
			},
			{ id: "d", text: "Dipende dalla stagione", correct: false },
		],
		explanation:
			"A causa della rotazione terrestre, nell'emisfero nord l'aria attorno a un ciclone ruota in senso antiorario e attorno a un anticiclone in senso orario.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-029",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Il barometro scende molto in poco tempo. Cosa ti aspetti?",
		options: [
			{
				id: "a",
				text: "Peggioramento del tempo e vento più forte",
				correct: true,
			},
			{ id: "b", text: "Tempo calmo e sereno", correct: false },
			{
				id: "c",
				text: "Niente, la pressione non c'entra con il tempo",
				correct: false,
			},
			{
				id: "d",
				text: "Solo un calo di temperatura, senza vento",
				correct: false,
			},
		],
		explanation:
			"Un brusco calo di pressione significa che si avvicina un ciclone o il maltempo. Più rapido è il calo, più forte è il vento che puoi aspettarti.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-030",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Quale nube porta temporale e nevera?",
		options: [
			{ id: "a", text: "Cumulonembo", correct: true },
			{ id: "b", text: "Cirro", correct: false },
			{ id: "c", text: "Strato", correct: false },
			{ id: "d", text: "Piccolo cumulo di bel tempo", correct: false },
		],
		explanation:
			"Il cumulonembo è un'alta nube temporalesca, scura alla base, spesso con la cima a forma di incudine. Porta tuoni, acquazzone, a volte grandine e forti raffiche.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-031",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Fino a che altezza arrivano le nubi basse?",
		options: [
			{ id: "a", text: "Fino a circa 2 km", correct: true },
			{ id: "b", text: "Fino a circa 6 km", correct: false },
			{ id: "c", text: "Fino a circa 500 m", correct: false },
			{ id: "d", text: "Fino a circa 10 km", correct: false },
		],
		explanation:
			"Le nubi basse arrivano fino a circa 2 km, le medie da circa 2 a 7 km, le alte da circa 5 a 13 km.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-032",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Quanti gradi ha la scala Beaufort?",
		media: {
			visual: "beaufort-scale",
			props: { mode: "explore" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Da 0 a 12", correct: true },
			{ id: "b", text: "Da 1 a 10", correct: false },
			{ id: "c", text: "Da 0 a 100", correct: false },
			{ id: "d", text: "Da 1 a 5", correct: false },
		],
		explanation:
			"La scala Beaufort descrive la forza del vento in 13 gradi, da 0 (calma) a 12 (uragano).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-033",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt:
			"Le previsioni annunciano vento di 6 Beaufort (Bofori). Che velocità è all'incirca?",
		media: { visual: "beaufort-scale", props: { value: 6 } },
		options: [
			{ id: "a", text: "Da 22 a 27 nodi", correct: true },
			{ id: "b", text: "Da 7 a 10 nodi", correct: false },
			{ id: "c", text: "Da 34 a 40 nodi", correct: false },
			{ id: "d", text: "6 nodi", correct: false },
		],
		explanation:
			"Il grado 6 è vento fresco, da 22 a 27 nodi. I Bofori non sono nodi: ogni grado copre un intervallo di velocità.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-034",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Cos'è l'onda lunga?",
		options: [
			{
				id: "a",
				text: "Onde che restano quando il vento cala o che arrivano da lontano prima di una tempesta",
				correct: true,
			},
			{
				id: "b",
				text: "Onde create proprio dal vento che soffia in quel luogo",
				correct: false,
			},
			{ id: "c", text: "Mare completamente calmo, senza onde", correct: false },
			{ id: "d", text: "Mare in cui non c'è corrente", correct: false },
		],
		explanation:
			"Il mare di vento (onde formate dal vento) lo crea il vento che soffia in quel luogo. L'onda lunga è fatta di onde lunghe e arrotondate senza vento: resti di una tempesta o onde che la annunciano.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-035",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Cos'è l'altezza di un'onda?",
		options: [
			{
				id: "a",
				text: "La distanza verticale dal punto più basso del cavo alla cima della cresta",
				correct: true,
			},
			{
				id: "b",
				text: "La distanza orizzontale tra due creste",
				correct: false,
			},
			{
				id: "c",
				text: "Il tempo tra due creste che passano per lo stesso punto",
				correct: false,
			},
			{ id: "d", text: "La profondità del mare sotto l'onda", correct: false },
		],
		explanation:
			"L'altezza è la distanza verticale tra cavo e cresta, la lunghezza è la distanza orizzontale tra due creste e il periodo è il tempo tra due creste che passano per lo stesso punto.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-036",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Come sono l'alta e la bassa marea nell'Adriatico?",
		options: [
			{
				id: "a",
				text: "Piccole, la differenza di livello arriva a circa un metro",
				correct: true,
			},
			{
				id: "b",
				text: "Molto grandi, fino a 12 metri",
				correct: false,
			},
			{
				id: "c",
				text: "Nell'Adriatico non ci sono né alta né bassa marea",
				correct: false,
			},
			{ id: "d", text: "Un'alta marea a settimana", correct: false },
		],
		explanation:
			"Nell'Adriatico la differenza tra alta e bassa marea è piccola, più grande a nord che a sud. Sul livello del mare influiscono anche la pressione dell'aria e il vento, soprattutto lo scirocco.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-037",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Come scorre la corrente marina principale nell'Adriatico?",
		options: [
			{
				id: "a",
				text: "Entra lungo la costa orientale (albanese e croata) verso nord-ovest ed esce lungo la costa italiana",
				correct: true,
			},
			{
				id: "b",
				text: "Entra lungo la costa italiana ed esce lungo quella croata",
				correct: false,
			},
			{
				id: "c",
				text: "Scorre solo da nord a sud lungo il centro del mare",
				correct: false,
			},
			{
				id: "d",
				text: "Nell'Adriatico non c'è una corrente stabile",
				correct: false,
			},
		],
		explanation:
			"La corrente entra dal Canale d'Otranto, risale la costa orientale verso nord-ovest e torna lungo la costa italiana. Ruota in senso antiorario.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-038",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Chi prepara le previsioni meteo marittime per l'Adriatico?",
		options: [
			{
				id: "a",
				text: "Il Servizio meteorologico e idrologico croato (Državni hidrometeorološki zavod), Centro meteorologico marino di Split (Pomorski meteorološki centar)",
				correct: true,
			},
			{
				id: "b",
				text: "Ogni capitaneria di porto per conto suo",
				correct: false,
			},
			{
				id: "c",
				text: "Il Registro navale croato (Hrvatski registar brodova)",
				correct: false,
			},
			{ id: "d", text: "Il Ministero del turismo", correct: false },
		],
		explanation:
			"Le previsioni meteo marittime le prepara il DHMZ, Centro meteorologico marino di Split (Spalato). Le capitanerie di porto le pubblicano e le stazioni radio costiere le trasmettono.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-039",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Come ricevi le previsioni meteo durante la navigazione?",
		options: [
			{
				id: "a",
				text: "Tramite le stazioni radio costiere su VHF, agli orari pubblicati, in croato e in inglese",
				correct: true,
			},
			{
				id: "b",
				text: "Solo di persona alla capitaneria di porto",
				correct: false,
			},
			{
				id: "c",
				text: "Le previsioni sono trasmesse una sola volta a settimana",
				correct: false,
			},
			{
				id: "d",
				text: "Sul canale VHF 16 in continuo",
				correct: false,
			},
		],
		explanation:
			"Le stazioni radio costiere (Rijeka, Split, Dubrovnik) trasmettono le previsioni sui loro canali VHF agli orari pubblicati. Per l'Adriatico centrale un bollettino registrato viene ripetuto di continuo anche sul canale 67 (i manuali più vecchi indicano una ripetizione ogni dieci minuti circa). Il canale 16 serve per le chiamate e le richieste di soccorso, non per i messaggi lunghi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-040",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "true-false",
		prompt:
			"Prima di partire puoi vedere le previsioni del tempo anche nella bacheca della capitaneria di porto.",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"Le capitanerie di porto e i loro uffici distaccati pubblicano le previsioni meteo marittime nella bacheca. Oggi le stesse previsioni sono disponibili anche su internet (meteo.hr).",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
