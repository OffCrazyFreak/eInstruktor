import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "dotazioni di sicurezza obbligatorie",
		definition:
			"L'elenco di ciò che la barca deve avere a bordo. Dipende dall'uso della barca e dall'area di navigazione: più ti allontani dalla costa, più l'elenco è lungo.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "giubbotto di salvataggio",
		aka: ["giubbotto"],
		definition:
			"Mezzo di salvataggio personale che ti tiene a galla. Deve essere di tipo approvato e della misura giusta; nelle aree II e I deve avere un fischietto e una luce.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "giubbotto gonfiabile",
		aka: ["giubbotto autogonfiabile"],
		definition:
			"Giubbotto che si riempie di gas (CO2) quando tiri la maniglia; molti si gonfiano da soli in acqua. Se perde aria, rigonfialo soffiando nel tubicino.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "salvagente anulare",
		aka: ["salvagente con cima", "ciambella di salvataggio"],
		definition:
			"Mezzo di salvataggio personale che lanci a una persona in mare. Lancialo in modo che cada vicino a lei, non addosso; se è su una cima, tieni il capo libero.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "tuta di sopravvivenza",
		aka: ["tuta di salvataggio"],
		definition:
			"Mezzo di salvataggio personale che ti aiuta a sopravvivere in mare, dove il corpo si raffredda molto più in fretta che all'aria.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "mezzi di protezione termica",
		aka: ["coperta isotermica", "telo termico"],
		definition:
			"Mezzi personali che proteggono il corpo dal raffreddamento, per esempio una coperta isotermica. Avvolgi in essa o in coperte la persona con ipotermia e le copri la testa.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "fischietto",
		aka: ["fischietto del giubbotto"],
		definition:
			"Piccolo fischietto sul giubbotto con cui attiri l'attenzione. Nelle aree II e I il giubbotto deve avere un fischietto e una luce che si accende da sola.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "zattera di salvataggio",
		aka: ["zattera"],
		definition:
			"Mezzo di salvataggio collettivo, rigido o gonfiabile. Una barca da diporto deve averne una, oppure un tender, nelle aree II e I.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "abbandono della barca",
		aka: ["abbandonare la barca"],
		definition:
			"L'ultimo passo, solo quando tutto il resto è stato tentato; lo ordina lo skipper. Prima tutti indossano il giubbotto, si dà il segnale di soccorso e si porta ciò che galleggia.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "pericolo grave e imminente",
		aka: ["stato di pericolo"],
		definition:
			"Situazione in cui vite umane sono in grave pericolo: la barca affonda, brucia, è incagliata o qualcuno è caduto in mare. Allora si dà un segnale di soccorso.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "segnali di soccorso",
		aka: ["segnale di soccorso"],
		definition:
			"Segnali con cui avvisi che vite sono in pericolo: MAYDAY sul canale 16, razzo o fiaccola rossi, fumo arancione, SOS e braccia alzate e abbassate. Non si danno per scherzo.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: ["ricerca e soccorso", "servizio di ricerca e soccorso"],
		definition:
			"Il servizio di ricerca e soccorso in mare. In Croazia lo dirige l'MRCC Rijeka; sotto di esso lavorano le capitanerie di porto e altre unità di soccorso.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "centro di coordinamento del soccorso marittimo"],
		definition:
			"Il centro nazionale che dirige e coordina tutte le operazioni di ricerca e soccorso in mare. Lo chiami al 195; funzionano anche il 112 e il canale VHF 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["numero del soccorso in mare in Croazia"],
		definition:
			"Numero di telefono dell'MRCC Rijeka, il centro di soccorso in mare croato. Chiamalo se sei in difficoltà in mare; funzionano anche il 112 e il canale VHF 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["numero unico di emergenza"],
		definition:
			"Il numero generale per le emergenze. Chiamalo se qualcuno non risponde o non respira; in mare chiama anche l'MRCC al 195.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "cassetta di pronto soccorso",
		aka: ["armadietto di pronto soccorso"],
		definition:
			"Cassetta con il materiale di primo soccorso, obbligatoria dall'area IIIc in poi; in I e II è un armadietto. Tienila all'asciutto, in un posto noto a tutti, e controlla le scadenze.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "estintore",
		aka: ["estintore portatile"],
		definition:
			"Dispositivo portatile per spegnere un incendio; usalo per primo. Sull'etichetta c'è scritto per quali incendi serve e fino a quando vale; se è scaduto, portalo in revisione.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "agenti estinguenti",
		aka: ["polvere", "schiuma", "CO2"],
		definition:
			"Quelli di tipo approvato sono polvere, schiuma e CO2 (su una barca piccola di solito la polvere), quelli di fortuna sabbia e coperta. Carburante e olio in fiamme non si spengono con acqua.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "via d'acqua",
		aka: ["allagamento", "falla"],
		definition:
			"Acqua che entra nella barca. Eliminala con la pompa o un secchio, chiudi il foro provvisoriamente con un tappo, uno straccio o un cuscino e controlla valvole e aperture.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "incaglio",
		aka: ["arenamento"],
		definition:
			"Quando la barca si posa sul fondo. Non tentare subito la retromarcia a tutto gas; prima verifica com'è il fondo, quanto è grave il danno e se entra acqua.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "sinistro marittimo",
		definition:
			"Evento grave in mare, per esempio incendio, esplosione, collisione o incaglio. Segnalalo subito alla capitaneria di porto; prima di riprendere la navigazione serve un'ispezione straordinaria.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "incidente di minore gravità",
		aka: ["incidente in mare"],
		definition:
			"Evento meno grave in mare, per esempio un'elica danneggiata quando la barca arriva in porto da sola. Segnalalo alla capitaneria entro 12 ore dall'evento o da quando lo vieni a sapere.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "ipotermia",
		aka: ["assideramento"],
		definition:
			"Pericolosa perdita di calore del corpo, soprattutto in mare: brividi, poi confusione e sonnolenza. In acqua indossa subito il giubbotto, tieni i vestiti e copri la testa.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "rianimazione cardiopolmonare",
		aka: ["RCP", "rianimazione", "CPR"],
		definition:
			"Ciò che fai quando una persona non reagisce e non respira normalmente: chiama il 112, poi 30 compressioni e 2 ventilazioni, finché arriva aiuto. In caso di annegamento comincia con 5 ventilazioni.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "DAE",
		aka: ["defibrillatore", "defibrillatore semiautomatico esterno"],
		definition:
			"Il defibrillatore automatico esterno, apparecchio che aiuta nella rianimazione. Se ce n'è uno vicino, accendilo e segui le istruzioni vocali.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "posizione laterale di sicurezza",
		aka: ["PLS"],
		definition:
			"La posizione in cui giri una persona che non risponde ma respira normalmente. Poi la controlli di continuo; se smette di respirare normalmente, inizi la rianimazione.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "colpo di calore",
		aka: ["colpo di sole", "insolazione"],
		definition:
			"Pericoloso surriscaldamento del corpo con il caldo. Chiama subito il 112 (in mare anche il 195), porta la persona all'ombra e raffreddala con asciugamani bagnati o acqua di mare finché arriva aiuto.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "ustioni",
		aka: ["scottature"],
		definition:
			"Lesione da calore, per esempio dal collettore di scarico caldo del motore. Raffreddala a lungo con acqua tiepida o fredda, non con ghiaccio, e coprila con garza pulita.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["convenzione sull'inquinamento marino"],
		definition:
			"La convenzione internazionale per la prevenzione dell'inquinamento causato da navi. Regola di base: olio, carburante e rifiuti non vanno in mare.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "olio esausto",
		aka: ["olio usato"],
		definition:
			"Olio usato del motore, insieme ai filtri. Lo raccogli in un contenitore per l'olio esausto, obbligatorio su una barca con motore entrobordo, e lo consegni a terra.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "acque nere",
		aka: ["acque di scolo", "scarichi dei servizi igienici"],
		definition:
			"Acque di scarico dei servizi igienici della barca, per esempio del WC. Non si scaricano in mare: si raccolgono in un serbatoio e si svuotano a un impianto in porto o in marina.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "sversamento di idrocarburi",
		aka: ["sversamento di olio"],
		definition:
			"Olio o carburante che finisce in mare. Ferma la fonte, circoscrivi la macchia, raccoglila con assorbenti e avvisa subito la capitaneria o chiama il 195.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "alcol nel sangue",
		aka: ["tasso alcolemico"],
		definition:
			"Lo skipper, il comandante e l'equipaggio possono avere al massimo 0,5 g/kg di alcol nel sangue (Pomorski zakonik, art. 134). Chi guida può essere escluso dalla guida fino a 8 giorni.",
		lesson: "nezgode-i-nadzor",
	},
];

export default terms;
