import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "karte-navigacija-001",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Chi pubblica in Croazia le carte nautiche ufficiali?",
		options: [
			{
				id: "a",
				text: "L'Istituto idrografico croato (Hrvatski hidrografski institut, HHI) a Split (Spalato)",
				correct: true,
			},
			{ id: "b", text: "Plovput d.o.o.", correct: false },
			{
				id: "c",
				text: "La capitaneria di porto (Lučka kapetanija)",
				correct: false,
			},
			{
				id: "d",
				text: "Il servizio meteorologico e idrologico di Stato (Državni hidrometeorološki zavod)",
				correct: false,
			},
		],
		explanation:
			"L'HHI di Split pubblica le carte, i portolani (Peljar), l'Elenco dei fari e dei segnali da nebbia (Popis svjetala i signala za maglu) e gli Avvisi ai naviganti (Oglasi za pomorce). Plovput posiziona e mantiene i segnali e le luci in mare.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-002",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Una carta ha scala 1:100 000. A quanto corrisponde nella realtà 1 cm sulla carta?",
		options: [
			{ id: "a", text: "100 m", correct: false },
			{ id: "b", text: "1 km", correct: true },
			{ id: "c", text: "10 km", correct: false },
			{ id: "d", text: "1 miglio nautico", correct: false },
		],
		explanation:
			"1 cm sulla carta sono 100.000 cm nella realtà, cioè 1000 m, quindi 1 km.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-003",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Quale di queste carte mostra più dettagli?",
		options: [
			{ id: "a", text: "Carta in scala 1:1 000 000", correct: false },
			{ id: "b", text: "Carta in scala 1:300 000", correct: false },
			{ id: "c", text: "Carta in scala 1:100 000", correct: false },
			{
				id: "d",
				text: "Piano nautico di un porto in scala 1:5 000",
				correct: true,
			},
		],
		explanation:
			"Più il numero dopo i due punti è piccolo, più la carta è a grande scala: copre un'area minore, ma con più dettagli. I piani nautici dei porti (planovi luka) hanno la scala più grande.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-004",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significa sulla carta un cerchio punteggiato con una crocetta al centro?",
		options: [
			{
				id: "a",
				text: "Uno scoglio sommerso di profondità sconosciuta, pericoloso per la navigazione",
				correct: true,
			},
			{ id: "b", text: "Un ancoraggio", correct: false },
			{ id: "c", text: "Una zona con divieto di pesca", correct: false },
			{
				id: "d",
				text: "Un punto in cui è posato un cavo sottomarino",
				correct: false,
			},
		],
		explanation:
			"Un cerchio punteggiato con una crocetta è uno scoglio sommerso di profondità sconosciuta, pericoloso per la navigazione. Aggiralo con la barca (brodica) in un'ampia curva.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-005",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "multi",
		prompt:
			"Quali lettere della natura del fondo sulla carta indicano un buon fondo per ancorare? Scegli tutte le risposte corrette.",
		options: [
			{ id: "a", text: "M (fango)", correct: true },
			{ id: "b", text: "P (sabbia)", correct: true },
			{ id: "c", text: "K (pietre)", correct: false },
			{ id: "d", text: "Hr (scoglio)", correct: false },
		],
		explanation:
			"Nel fango (mulj) e nella sabbia (pijesak) l'ancora si affonda bene e tiene. Su pietre e scogli l'ancora scivola o si incastra, e poi è difficile recuperarla.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-006",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Hai una carta comprata alcuni anni fa che nessuno ha corretto. Che cosa vale?",
		options: [
			{
				id: "a",
				text: "Si può usare, perché mare e costa non cambiano",
				correct: false,
			},
			{
				id: "b",
				text: "Non è affidabile finché non la correggi secondo gli Avvisi ai naviganti (Oglasi za pomorce)",
				correct: true,
			},
			{ id: "c", text: "Vale solo per la navigazione diurna", correct: false },
			{
				id: "d",
				text: "Vale se la scala è più grande di 1:100 000",
				correct: false,
			},
		],
		explanation:
			"Luci, boe, cavi e frangiflutti cambiano. La carta si corregge secondo gli Avvisi ai naviganti (OZP), altrimenti non è adatta alla navigazione.",
		ruleRef: "Oglasi za pomorce (Avvisi ai naviganti), HHI",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-007",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Sulla carta, accanto a una baia, c'è scritto «V pl». Che cosa significa?",
		options: [
			{
				id: "a",
				text: "Vedi piano (vidi plan): per quel luogo esiste una rappresentazione a scala più grande",
				correct: true,
			},
			{
				id: "b",
				text: "Alta marea: il luogo ha poca acqua con la bassa marea",
				correct: false,
			},
			{ id: "c", text: "Ormeggi per unità", correct: false },
			{
				id: "d",
				text: "Zona militare, navigazione vietata",
				correct: false,
			},
		],
		explanation:
			"«V pl» rimanda a un piano nautico, una rappresentazione più dettagliata di una piccola area (porto, passaggio, baia). Se accanto all'abbreviazione c'è un numero, è il numero del piano da procurarti.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-008",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Che cosa indica sulla carta nautica una linea sinuosa rosso-violetta (magenta) in mare?",
		options: [
			{ id: "a", text: "Una linea di traghetti", correct: false },
			{ id: "b", text: "Un cavo sottomarino", correct: true },
			{ id: "c", text: "Il limite del mare territoriale", correct: false },
			{
				id: "d",
				text: "Una rotta consigliata per le barche piccole",
				correct: false,
			},
		],
		explanation:
			"Una linea sinuosa magenta è un cavo sottomarino (elettricità, telefono). Una condotta sottomarina si disegna con una linea magenta tratteggiata con una scritta, per esempio Oil o Gas.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-009",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Che cosa è vietato dove sulla carta è segnato un cavo o una condotta sottomarina?",
		options: [
			{ id: "a", text: "Navigare di notte", correct: false },
			{ id: "b", text: "Fare il bagno e le immersioni", correct: false },
			{ id: "c", text: "Ancorare e pescare a strascico", correct: true },
			{
				id: "d",
				text: "Navigare a una velocità superiore a 5 nodi",
				correct: false,
			},
		],
		explanation:
			"Un'ancora o una rete a strascico possono agganciare e danneggiare l'installazione sul fondo. Per questo lì sono vietati l'ancoraggio, la pesca a strascico e attività simili.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-010",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Sulla costa vedi un pannello bianco con un'ancora nera capovolta. Che cosa significa?",
		options: [
			{ id: "a", text: "Qui c'è un ancoraggio", correct: false },
			{
				id: "b",
				text: "Ancoraggio vietato, qui parte un'installazione sottomarina",
				correct: true,
			},
			{ id: "c", text: "Un punto d'ormeggio per barche", correct: false },
			{
				id: "d",
				text: "Un punto di rifornimento di carburante",
				correct: false,
			},
		],
		explanation:
			"A ogni estremità di un cavo o di una condotta sottomarina c'è un pannello bianco con un'ancora nera capovolta. Si vede dal mare e significa divieto di ancoraggio.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-011",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significa sulla carta un'ancora con un simbolo di fiamma dentro un riquadro tratteggiato?",
		options: [
			{
				id: "a",
				text: "Ancoraggio per navi che trasportano merci pericolose",
				correct: true,
			},
			{ id: "b", text: "Ancoraggio solo per barche", correct: false },
			{ id: "c", text: "Divieto di ancoraggio", correct: false },
			{ id: "d", text: "Ancoraggio in caso di bora", correct: false },
		],
		explanation:
			"Un'ancora e un simbolo di fiamma in un riquadro tratteggiato sono un ancoraggio per navi con merci pericolose. La sola ancora in un riquadro è un ancoraggio in generale (area), l'ancora nera verticale è un ancoraggio e l'ancora barrata è un divieto di ancoraggio.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-012",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "true-false",
		prompt:
			"L'ancora nera verticale in mare sulla carta indica il divieto di ancoraggio.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"L'ancora nera verticale è un ancoraggio, un luogo in cui si può ancorare. Il divieto di ancoraggio è indicato sulla carta dall'ancora barrata.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-013",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Quanti metri ha un miglio nautico?",
		options: [
			{ id: "a", text: "1000 m", correct: false },
			{ id: "b", text: "1609 m", correct: false },
			{ id: "c", text: "1852 m", correct: true },
			{ id: "d", text: "1952 m", correct: false },
		],
		explanation:
			"Il miglio nautico ha 1852 m ed equivale a un primo di latitudine. 1609 m è il miglio terrestre (inglese).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-014",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Dove leggi sulla carta la distanza che hai preso con il compasso?",
		options: [
			{
				id: "a",
				text: "Sulla scala delle latitudini (geografska širina), lungo il bordo sinistro o destro della carta",
				correct: true,
			},
			{
				id: "b",
				text: "Sulla scala delle longitudini (geografska dužina), lungo il bordo superiore o inferiore della carta",
				correct: false,
			},
			{ id: "c", text: "Sulla rosa della bussola", correct: false },
			{
				id: "d",
				text: "Con un righello in centimetri, poi converti in base alla scala",
				correct: false,
			},
		],
		explanation:
			"Un primo di latitudine è un miglio nautico, quindi riporti l'apertura del compasso sulla scala laterale delle latitudini e leggi miglia e cavi (kabel).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-015",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Perché non misuri la distanza sulla scala delle longitudini?",
		options: [
			{
				id: "a",
				text: "Perché la scala delle longitudini è in chilometri",
				correct: false,
			},
			{
				id: "b",
				text: "Perché il primo di longitudine non è uguale al miglio, diminuisce verso i poli",
				correct: true,
			},
			{
				id: "c",
				text: "Perché la scala delle longitudini serve solo a misurare la profondità",
				correct: false,
			},
			{
				id: "d",
				text: "Si può, le due scale danno lo stesso risultato",
				correct: false,
			},
		],
		explanation:
			"I meridiani si avvicinano verso i poli, perciò nell'Adriatico un primo di longitudine vale meno di un miglio. Solo il primo di latitudine è sempre un miglio.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-016",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Una barca ha percorso 18 miglia nautiche in 3 ore. Qual è la sua velocità media?",
		options: [
			{ id: "a", text: "3 nodi", correct: false },
			{ id: "b", text: "6 nodi", correct: true },
			{ id: "c", text: "9 nodi", correct: false },
			{ id: "d", text: "54 nodi", correct: false },
		],
		explanation:
			"La velocità è la distanza divisa per il tempo: 18 miglia in 3 ore sono 6 miglia all'ora, cioè 6 nodi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-017",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Hai 15 miglia nautiche fino al porto e navighi a 6 nodi. Quanto tempo ti serve?",
		options: [
			{ id: "a", text: "1 ora e 30 minuti", correct: false },
			{ id: "b", text: "2 ore e 15 minuti", correct: false },
			{ id: "c", text: "2 ore e 30 minuti", correct: true },
			{ id: "d", text: "3 ore", correct: false },
		],
		explanation:
			"Il tempo è la distanza divisa per la velocità: 15 / 6 = 2,5 ore, cioè 2 ore e 30 minuti.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-018",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "true-false",
		prompt:
			"Per qualsiasi punto dell'Adriatico la latitudine è nord (N) e la longitudine est (E).",
		options: [
			{ id: "t", text: "Vero", correct: true },
			{ id: "f", text: "Falso", correct: false },
		],
		explanation:
			"L'Adriatico è a nord dell'equatore e a est di Greenwich, quindi la latitudine è sempre N e la longitudine sempre E.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-019",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"L'apertura del compasso sulla scala delle latitudini copre da 43° 10,0' a 43° 14,5'. Qual è la distanza?",
		options: [
			{ id: "a", text: "0,45 miglia nautiche", correct: false },
			{ id: "b", text: "4,5 miglia nautiche", correct: true },
			{ id: "c", text: "4,5 chilometri", correct: false },
			{ id: "d", text: "45 miglia nautiche", correct: false },
		],
		explanation:
			"La differenza è di 4,5 primi di latitudine. Ogni primo di latitudine è un miglio, quindi la distanza è di 4,5 miglia (4 miglia e 5 cavi).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-020",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Che cos'è la rotta (kurs) di un'unità?",
		options: [
			{
				id: "a",
				text: "L'angolo tra il meridiano (direzione del nord) e l'asse longitudinale dell'unità, misurato in senso orario",
				correct: true,
			},
			{
				id: "b",
				text: "L'angolo tra l'asse longitudinale dell'unità e la direzione verso un oggetto",
				correct: false,
			},
			{
				id: "c",
				text: "La distanza dal porto di partenza a quello di arrivo",
				correct: false,
			},
			{
				id: "d",
				text: "L'angolo tra la direzione del vento e la prua",
				correct: false,
			},
		],
		explanation:
			"La rotta è la direzione in cui l'unità naviga, espressa come angolo dal nord alla prua, da 0 a 360 gradi in senso orario.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-021",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Navighi con rotta 135°. Verso quale punto cardinale va la barca?",
		media: {
			visual: "compass-course-calculator",
			props: { mode: "course", trueCourse: 135 },
		},
		options: [
			{ id: "a", text: "Verso nord-est (NE)", correct: false },
			{ id: "b", text: "Verso sud-est (SE)", correct: true },
			{ id: "c", text: "Verso sud-ovest (SW)", correct: false },
			{ id: "d", text: "Verso nord-ovest (NW)", correct: false },
		],
		explanation:
			"135° è nel secondo quadrante (da 90° a 180°), esattamente tra est e sud, quindi sud-est.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-022",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Come leggi sulla carta la rotta tra due punti?",
		options: [
			{
				id: "a",
				text: "Misuri la distanza con il compasso e la leggi sulla scala delle latitudini",
				correct: false,
			},
			{
				id: "b",
				text: "Con una squadretta copri la linea di rotta, con l'altra la fai scorrere fino al centro della rosa e leggi l'angolo sul bordo della rosa",
				correct: true,
			},
			{
				id: "c",
				text: "La leggi sulla scala delle longitudini",
				correct: false,
			},
			{
				id: "d",
				text: "La rotta non si può leggere sulla carta, solo sulla bussola",
				correct: false,
			},
		],
		explanation:
			"Le due squadrette nautiche servono a spostare in parallelo la linea di rotta fino alla rosa più vicina. Sul bordo della rosa leggi l'angolo in gradi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-023",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significano le espressioni «vento di nord» e «corrente di nord»?",
		options: [
			{ id: "a", text: "Entrambi arrivano da nord", correct: false },
			{ id: "b", text: "Entrambi vanno verso nord", correct: false },
			{
				id: "c",
				text: "Il vento soffia da nord e la corrente scorre verso nord",
				correct: true,
			},
			{
				id: "d",
				text: "Il vento soffia verso nord e la corrente arriva da nord",
				correct: false,
			},
		],
		explanation:
			"Il vento prende il nome dalla direzione da cui arriva, la corrente da quella verso cui scorre. Per questo lo stesso nome indica direzioni che differiscono di 180°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-024",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Che cos'è il rilevamento (azimut)?",
		options: [
			{
				id: "a",
				text: "L'angolo dal nord alla direzione verso un oggetto, misurato in senso orario",
				correct: true,
			},
			{ id: "b", text: "L'angolo tra prua e poppa", correct: false },
			{
				id: "c",
				text: "L'altezza di un oggetto sul livello del mare",
				correct: false,
			},
			{
				id: "d",
				text: "La differenza tra la prora vera e la prora bussola",
				correct: false,
			},
		],
		explanation:
			"Il rilevamento è la direzione verso un oggetto (faro, promontorio, chiesa) vista dal nord. La rotta è la direzione della tua prua.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-025",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Navighi con rotta 090° (verso est) e soffia un forte vento da nord. Che cosa succede se non correggi?",
		options: [
			{
				id: "a",
				text: "Il vento ti farà scarrocciare verso sud",
				correct: true,
			},
			{
				id: "b",
				text: "Il vento ti farà scarrocciare verso nord",
				correct: false,
			},
			{ id: "c", text: "Rallenterai soltanto", correct: false },
			{ id: "d", text: "Accelererai soltanto", correct: false },
		],
		explanation:
			"Il vento al traverso spinge la barca di lato, nella direzione verso cui soffia. Un vento di nord soffia verso sud, quindi ti sposta a sud della linea di rotta.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-026",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Navighi dal punto A al punto B con rotta 045°. Con quale rotta torni da B ad A?",
		options: [
			{ id: "a", text: "135°", correct: false },
			{ id: "b", text: "225°", correct: true },
			{ id: "c", text: "315°", correct: false },
			{ id: "d", text: "045°", correct: false },
		],
		explanation:
			"La rotta inversa è quella opposta, differisce di 180°: 45 + 180 = 225°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-027",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Che cos'è la declinazione magnetica (varijacija)?",
		options: [
			{
				id: "a",
				text: "Lo scostamento dell'ago della bussola dovuto al magnetismo terrestre, la differenza tra nord vero e nord magnetico",
				correct: true,
			},
			{
				id: "b",
				text: "Lo scostamento dell'ago dovuto al ferro e all'impianto elettrico della barca stessa",
				correct: false,
			},
			{
				id: "c",
				text: "L'errore dovuto al rollio della barca",
				correct: false,
			},
			{
				id: "d",
				text: "La differenza tra rotta e rilevamento",
				correct: false,
			},
		],
		explanation:
			"La declinazione dipende dalla Terra: il nord magnetico non è nello stesso posto del nord vero (geografico). È scritta accanto alla rosa sulla carta.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-028",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Che cosa causa la deviazione (devijacija) della bussola?",
		options: [
			{ id: "a", text: "Il campo magnetico della Terra", correct: false },
			{
				id: "b",
				text: "Il magnetismo della barca stessa (motore, ferro, impianto elettrico)",
				correct: true,
			},
			{ id: "c", text: "Le correnti marine", correct: false },
			{
				id: "d",
				text: "La temperatura del liquido nel mortaio",
				correct: false,
			},
		],
		explanation:
			"La deviazione è lo scarto dovuto alle masse magnetiche e alle correnti elettriche a bordo. Cambia con la prora, perciò per ogni unità si compila una tabella delle deviazioni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-029",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt:
			"La prora vera ricavata dalla carta è 090°. La declinazione è +3° (est) e la deviazione su quella prora è -2° (ovest). Quale prora bussola devi tenere?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "085°", correct: false },
			{ id: "b", text: "089°", correct: true },
			{ id: "c", text: "091°", correct: false },
			{ id: "d", text: "095°", correct: false },
		],
		explanation:
			"Dalla prora vera sottrai la declinazione: 90 - 3 = 87° (magnetica). Poi sottrai la deviazione: 87 - (-2) = 89° (bussola).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-030",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "true-false",
		prompt: "La deviazione della bussola è uguale su tutte le prore.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"Quando la barca vira, cambia la posizione delle sue masse magnetiche rispetto all'ago, e cambia anche la deviazione. Per questo la tabella delle deviazioni ha un valore per ogni prora.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-031",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "multi",
		prompt:
			"Quali oggetti non devi lasciare vicino alla bussola magnetica? Scegli tutte le risposte corrette.",
		options: [
			{ id: "a", text: "Il cellulare", correct: true },
			{
				id: "b",
				text: "Attrezzi d'acciaio (chiave, cacciavite)",
				correct: true,
			},
			{
				id: "c",
				text: "Una bottiglia d'acqua di plastica",
				correct: false,
			},
			{ id: "d", text: "Un asciugamano di cotone", correct: false },
		],
		explanation:
			"Ferro, magneti ed elettronica (gli altoparlanti del cellulare) deviano l'ago e creano una deviazione in più. Plastica e tessuto non influiscono sulla bussola.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-032",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Hai misurato nello stesso momento i rilevamenti (azimut) di due oggetti noti, tracciati sulla carta. Dove si trova la tua posizione?",
		options: [
			{
				id: "a",
				text: "Nel punto in cui si incrociano le due linee di rilevamento",
				correct: true,
			},
			{
				id: "b",
				text: "A metà distanza tra i due oggetti",
				correct: false,
			},
			{ id: "c", text: "Sull'oggetto più vicino", correct: false },
			{
				id: "d",
				text: "Sulla linea di rotta, a un miglio dalla costa",
				correct: false,
			},
		],
		explanation:
			"Ogni linea di rilevamento è una linea su cui ti trovi. La barca è su entrambe le linee nello stesso momento solo nel loro punto di incrocio.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-033",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Alle 10:00 il faro è con rilevamento polare di 45° (pramčani kut), alle 10:30 è esattamente al traverso (90°). Navighi a 8 nodi. A che distanza dal faro sei alle 10:30?",
		options: [
			{ id: "a", text: "2 miglia nautiche", correct: false },
			{ id: "b", text: "4 miglia nautiche", correct: true },
			{ id: "c", text: "8 miglia nautiche", correct: false },
			{
				id: "d",
				text: "Non si può determinare senza il radar",
				correct: false,
			},
		],
		explanation:
			"Secondo la regola dei 45° e dei 90°, il tratto percorso tra le due osservazioni è uguale alla distanza dall'oggetto quando ce l'hai al traverso. In mezz'ora a 8 nodi percorri 4 miglia.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-034",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt: "Come ottieni il punto stimato (zbrojena pozicija)?",
		options: [
			{ id: "a", text: "Da due rilevamenti simultanei", correct: false },
			{
				id: "b",
				text: "Da rotta, velocità e tempo trascorso noti dall'ultima posizione sicura",
				correct: true,
			},
			{ id: "c", text: "Solo dal GPS", correct: false },
			{
				id: "d",
				text: "Dalla profondità letta sull'ecoscandaglio",
				correct: false,
			},
		],
		explanation:
			"Il punto stimato è un calcolo: dall'ultimo punto sicuro tracci la rotta e la distanza (velocità per tempo). Se tieni conto anche di vento e corrente, ottieni il punto stimato con scarroccio e deriva (procijenjena pozicija).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-035",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "true-false",
		prompt:
			"Puoi riportare subito sulla carta un rilevamento (azimut) misurato con la bussola magnetica, senza correzione.",
		options: [
			{ id: "t", text: "Vero", correct: false },
			{ id: "f", text: "Falso", correct: true },
		],
		explanation:
			"La carta è orientata sul nord vero. Prima correggi il rilevamento bussola con deviazione e declinazione, poi traccia.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-036",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"Come determina la profondità l'ecoscandaglio (dubinomjer, ehosonder)?",
		options: [
			{
				id: "a",
				text: "Misura la pressione dell'acqua sul fondo della barca",
				correct: false,
			},
			{
				id: "b",
				text: "Invia un impulso ultrasonico e misura il tempo che l'eco impiega a tornare dal fondo",
				correct: true,
			},
			{
				id: "c",
				text: "Legge la profondità da un satellite",
				correct: false,
			},
			{ id: "d", text: "Cala un peso su una cima", correct: false },
		],
		explanation:
			"Lo strumento misura il tempo di andata e ritorno dell'impulso fino al fondo, lo divide per due e lo moltiplica per la velocità del suono nell'acqua (circa 1500 m/s). Indica la profondità sotto la chiglia o sotto la sonda.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-037",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"La corrente ti viene incontro, di prua, a 2 nodi. Il solcometro (log), che misura la velocità nell'acqua, indica 6 nodi. Quale velocità sul fondo indica il GPS?",
		options: [
			{ id: "a", text: "4 nodi", correct: true },
			{ id: "b", text: "6 nodi", correct: false },
			{ id: "c", text: "8 nodi", correct: false },
			{ id: "d", text: "2 nodi", correct: false },
		],
		explanation:
			"Una corrente di prua sottrae la propria velocità: 6 - 2 = 4 nodi sul fondo. Il solcometro non vede la corrente, il GPS sì.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-038",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"In quale pubblicazione cerchi la descrizione di un porto, gli ancoraggi, le istruzioni per l'ingresso e dove si può fare carburante?",
		options: [
			{ id: "a", text: "Nel Portolano (Peljar)", correct: true },
			{
				id: "b",
				text: "Nelle Tavole di marea (Tablice morskih mijena)",
				correct: false,
			},
			{ id: "c", text: "Nei Radioservizi (Radio-služba)", correct: false },
			{
				id: "d",
				text: "Nel Catalogo delle carte nautiche (Katalog pomorskih karata)",
				correct: false,
			},
		],
		explanation:
			"Il Portolano (Peljar del Mare Adriatico o Peljar per le piccole imbarcazioni) è la guida a porti, baie, canali e ancoraggi, con istruzioni per la navigazione e il rifornimento.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-039",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt: "Dove trovi altezza, portata, colore e settori di un faro?",
		options: [
			{
				id: "a",
				text: "Nell'Elenco dei fari e dei segnali da nebbia (Popis svjetala i signala za maglu)",
				correct: true,
			},
			{
				id: "b",
				text: "Negli Avvisi ai naviganti (Oglasi za pomorce)",
				correct: false,
			},
			{ id: "c", text: "Nei Radioservizi (Radio-služba)", correct: false },
			{
				id: "d",
				text: "Nelle Tavole di marea (Tablice morskih mijena)",
				correct: false,
			},
		],
		explanation:
			"L'Elenco dei fari e dei segnali da nebbia riporta per ogni luce numero, posizione, altezza, colore, periodo, portata, settori e segnale sonoro da nebbia, se c'è.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-040",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"A che cosa servono gli Avvisi ai naviganti (Oglasi za pomorce, OZP)?",
		options: [
			{ id: "a", text: "A vendere e noleggiare barche", correct: false },
			{
				id: "b",
				text: "A correggere carte e manuali, per es. una luce nuova o spenta, una boa nuova",
				correct: true,
			},
			{
				id: "c",
				text: "Alle previsioni del tempo per l'Adriatico",
				correct: false,
			},
			{
				id: "d",
				text: "All'elenco delle date d'esame nelle capitanerie di porto",
				correct: false,
			},
		],
		explanation:
			"Gli OZP escono regolarmente (ogni mese) e segnalano le modifiche: luci nuove o spente, installazioni, boe, frangiflutti. Le correzioni possono essere temporanee o permanenti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-041",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Che cosa significano sulla carta nautica i numeri scritti in mare?",
		options: [
			{ id: "a", text: "Le profondità del mare", correct: true },
			{ id: "b", text: "Le altezze delle onde", correct: false },
			{ id: "c", text: "Le distanze in miglia nautiche", correct: false },
			{ id: "d", text: "La forza della corrente marina", correct: false },
		],
		explanation:
			"I numeri in mare sono profondità, i numeri sulla terraferma altezze. Accanto alle profondità ci sono spesso lettere che indicano la natura del fondo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-042",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"In quale unità sono le profondità sulla carta e dove lo controlli?",
		options: [
			{
				id: "a",
				text: "In metri, come scritto nell'intestazione della carta",
				correct: true,
			},
			{
				id: "b",
				text: "In miglia nautiche, come scritto nell'intestazione della carta",
				correct: false,
			},
			{
				id: "c",
				text: "In metri, come scritto accanto a ogni numero",
				correct: false,
			},
			{
				id: "d",
				text: "In piedi, come scritto sulla scala delle latitudini",
				correct: false,
			},
		],
		explanation:
			"Le profondità sono in metri, e l'unità è scritta nell'intestazione della carta, accanto al titolo. Prima di leggere le profondità controlla sempre l'intestazione.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
