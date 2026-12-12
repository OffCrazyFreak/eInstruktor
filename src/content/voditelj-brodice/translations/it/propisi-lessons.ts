import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Quali norme valgono e chi le fa rispettare",
		summary:
			"Quali regolamenti disciplinano le barche e chi le conduce, e chi vigila in mare perché vengano rispettati.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le regole per la navigazione vengono dal **Codice marittimo croato (Pomorski zakonik)** e dai regolamenti che lo applicano.\n\nPer le barche (brodice) oggi contano due regolamenti:\n\n- **Pravilnik o brodicama, čamcima i jahtama** (regolamento su imbarcazioni, piccole barche e yacht; NN 13/20, modificato da NN 52/20; NN sta per Narodne novine, la gazzetta ufficiale croata): vale dal 01/02/2020 per le regole tecniche, le aree di navigazione (područja plovidbe), l'iscrizione, le visite (pregledi) e le dotazioni.\n- **Il vecchio Pravilnik o brodicama i jahtama** (regolamento su imbarcazioni e yacht; NN 27/05 e modifiche): della parte sull'equipaggio vale ancora tutto, cioè le categorie A, B e C, le condizioni e i programmi degli esami. Questa parte vale finché non viene emanata una nuova norma sulle qualifiche.\n\nIn quell'ordinanza un **čamac** (natante) è un'unità iscritta per le acque interne, per esempio fiumi e laghi (art. 4), e in mare valgono la barca (brodica) e lo yacht (jahta). Nel linguaggio di tutti i giorni e nelle regole sui fanali, čamac indica anche una barca a remi o una barca di servizio della nave.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Chi fa rispettare le regole?**\n\n- Il **Ministero croato del Mare, dei Trasporti e delle Infrastrutture (Ministarstvo mora, prometa i infrastrukture)** emana le norme e organizza gli esami.\n- Le **capitanerie di porto (lučke kapetanije)** (Pula (Pola), Rijeka (Fiume), Senj (Segna), Zadar (Zara), Šibenik (Sebenico), Split (Spalato), Ploče e Dubrovnik (Ragusa)) e le loro **sedi distaccate (ispostave)** iscrivono e visitano le barche, svolgono i controlli e ricevono le segnalazioni di incidenti.\n- Il **controllo ispettivo per la sicurezza della navigazione** della capitaneria svolge la vigilanza in mare (vedi la lezione Sinistri e incidenti, segnalazione e controllo).\n- Il **Registro navale croato (Hrvatski registar brodova, HRB)** a Split visita gli yacht.\n\nOgni capitaneria è competente per il proprio tratto di costa.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Regole tecniche per le barche: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
					"Le categorie A, B e C stanno ancora nel vecchio Pravilnik o brodicama i jahtama.",
					"Le barche sono controllate dalla capitaneria di porto o da una sua sede distaccata, gli yacht li visita l'HRB.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Spazi marini (Pomorski zakonik)",
				columns: ["Spazio", "Cos'è", "Diritti della Croazia"],
				rows: [
					[
						"Acque interne",
						"porti, baie e il mare tra la linea di bassa marea e la linea di base retta (art. 7)",
						"sovranità",
					],
					[
						"Mare territoriale",
						"una fascia larga 12 NM dalla linea di base, tracciata nella carta nautica dell'Istituto idrografico croato (Hrvatski hidrografski institut, HHI) «Jadransko more» (Mare Adriatico) (art. 18 e 19)",
						"sovranità",
					],
					[
						"Zona economica esclusiva",
						"il mare dal limite esterno del mare territoriale verso il largo (art. 32)",
						"diritti sovrani e giurisdizione (art. 6)",
					],
					[
						"Piattaforma continentale",
						"il fondale marino e il sottosuolo oltre il mare territoriale (art. 42)",
						"diritti sovrani e giurisdizione (art. 6)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Passaggio inoffensivo:** un'unità straniera può attraversare il mare territoriale croato per la via abituale più breve, senza interruzioni e ritardi. Può fermarsi e ancorarsi solo per la normale navigazione, per causa di forza maggiore, per un pericolo in mare o per aiutare altri (art. 20 e 21).\n\nLe aree di navigazione delle barche (da I a IV) sono un'altra cosa: misurano la distanza dalla costa, vedi la lezione sulle aree di navigazione.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Il programma ufficiale dell'esame per la categoria B (punto 3.1) chiede solo documenti, iscrizione, competenza dell'equipaggio e competenza delle capitanerie; gli spazi marini stanno nel programma per chi comanda uno yacht (zapovjednik jahte). Il nome attuale è zona economica esclusiva (gospodarski pojas; ZERP, la zona di protezione ecologica e della pesca, è il vecchio nome).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"La riforma annunciata dell'esame (una parte dell'esame al computer e lezioni pratiche obbligatorie per la B) non è ancora stata adottata e non vale: finché il regolamento non viene emanato, vale la forma attuale dell'esame (HRT, la radiotelevisione pubblica croata, 22/06/2026: la consultazione pubblica deve ancora iniziare). Di più nella lezione Come ottenere il certificato di competenza.",
			},
			{ type: "check", level: "B", questionId: "propisi-031" },
		],
		cheatSheet: [
			"Regole tecniche: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
			"Equipaggio ed esami: parte del vecchio Pravilnik o brodicama i jahtama.",
			"Controllo: capitanerie di porto e sedi distaccate; gli yacht li visita l'HRB.",
			"La riforma dell'esame è annunciata, ma non vale ancora.",
			"Acque interne e mare territoriale (12 NM): sovranità della Croazia; zona economica esclusiva e piattaforma continentale: diritti sovrani.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Nave, yacht, barca",
		summary:
			"In cosa si distinguono nave, yacht e barca e quali altri termini hanno un nome preciso nella norma.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le regole che valgono per te dipendono da ciò con cui navighi. Per questo prima servono i nomi.\n\nLa **barca (brodica)** è un'unità per il mare che può trasportare al massimo 12 passeggeri e il cui scafo è lungo più di 2,5 m e al massimo 15 m. È una barca anche un'unità più piccola se i suoi motori hanno insieme più di 5 kW.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tre termini di base",
				columns: ["Termine", "Lunghezza", "Passeggeri", "Uso"],
				rows: [
					[
						"Barca (brodica)",
						"più di 2,5 m, al massimo 15 m (oppure più di 5 kW)",
						"al massimo 12",
						"uso personale, commerciale o pubblico",
					],
					[
						"Yacht (jahta)",
						"più di 15 m",
						"al massimo 12 oltre all'equipaggio",
						"sport e svago, anche quando è a noleggio",
					],
					[
						"Nave (brod)",
						"più di 15 m",
						"oppure autorizzata per più di 12",
						"tutto il resto che non è barca né yacht",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ancora qualche termine che piace all'esame:\n\n- **Scafo planante (gliser)**: barca che grazie al motore plana sulla superficie del mare.\n- **Unità personale a propulsione a getto d'acqua** (moto d'acqua, skuter, jet ski): barca più corta di 4 m con pompa a getto, sulla quale la persona sta seduta, in piedi o in ginocchio.\n- **Passeggero**: ogni persona a bordo, tranne i bambini sotto un anno e chi lavora a bordo.\n- **Stazza lorda (GT; nel Pravilnik «BT»)**: il volume dell'unità, misurato con la stazzatura. Non ha unità di misura.\n\n**Non** sono considerati barche: canoe, kayak, gondole, pedalò, tavole a vela e da surf, unità solo per le gare e i tender di un'altra nave.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In base all'uso una barca può essere:\n\n- **per uso personale (za osobne potrebe)**: sport e svago, senza guadagno;\n- **per uso commerciale (za gospodarske namjene)**: trasporto di passeggeri o merci, barche da pesca, da lavoro e a noleggio;\n- **pubblica (javna)**: usata dallo Stato, per esempio dalla polizia o dalla capitaneria.",
			},
			{
				type: "example",
				level: "B",
				title: "È una barca?",
				markdown:
					"Un piccolo gommone lungo 2 m ha un motore fuoribordo da 3 kW. È più corto di 2,5 m e il motore non supera i 5 kW, quindi per la norma **non è una barca**.\n\nUn'unità lunga fino a 2,5 m può trasportare contemporaneamente al massimo **due persone**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Barca: più di 2,5 m e al massimo 15 m, oppure più di 5 kW; al massimo 12 passeggeri.",
					"Yacht: più di 15 m, per sport e svago, al massimo 12 passeggeri oltre all'equipaggio.",
					"Nave: più di 15 m oppure autorizzata per più di 12 passeggeri.",
					"La moto d'acqua è una barca più corta di 4 m con propulsione a getto.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-001" },
			{ type: "check", level: "B", questionId: "propisi-005" },
		],
		cheatSheet: [
			"Barca: da 2,5 a 15 m (oppure più di 5 kW), al massimo 12 passeggeri.",
			"Yacht: più di 15 m, sport e svago, al massimo 12 passeggeri.",
			"Nave: più di 15 m oppure più di 12 passeggeri.",
			"Unità fino a 2,5 m: al massimo due persone.",
			"Un bambino sotto un anno non conta come passeggero.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Aree di navigazione e abilitazioni delle categorie A, B e C",
		summary:
			"Quanto lontano dalla costa puoi andare e cosa permette ogni categoria di skipper (voditelj brodice).",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Il mare è diviso in **aree di navigazione (područja plovidbe)** in base alla distanza dalla **costa più vicina, di terraferma o di un'isola**. La distanza si misura in miglia nautiche (NM, 1 NM = 1852 m).\n\nPiù il numero è piccolo, più lontano puoi andare. L'area I è il mondo intero, l'area IV sono porti e baie.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption:
					"Trascina la barca lontano dalla costa e guarda in quale area ti trovi.",
				props: { rings: ["1", "3", "6", "12", "20"], showCertificate: true },
			},
			{
				type: "table",
				level: "common",
				caption: "Aree di navigazione",
				columns: ["Area", "Limite"],
				rows: [
					["I", "tutti i mari"],
					["II", "fino a 20 NM dalla costa più vicina"],
					["III", "fino a 12 NM dalla costa più vicina"],
					["IIIa", "fino a 6 NM dalla costa"],
					["IIIb", "fino a 3 NM dalla costa"],
					["IIIc", "fino a 1 NM dalla costa"],
					[
						"IV",
						"porti, baie, foci dei fiumi e fiumi fin dove sono navigabili dal mare",
					],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"La **categoria A** (dai 15 anni compiuti) permette di condurre una barca **per uso personale** lunga **fino a 7 m** con motore **fino a 15 kW**, nelle aree **IIIa, IIIb, IIIc e IV**. Quindi al massimo 6 NM dalla costa.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La **categoria B** (dai 16 anni compiuti) permette di condurre una barca per uso personale nelle aree **III e IV** (fino a 12 NM dalla costa) e di comandare uno **yacht fino a 18 m** per uso personale o a noleggio senza equipaggio. La B copre tutto ciò che permette la A.\n\nAttenzione: una barca con motore più potente di **15 kW** puoi condurla solo dopo i **18 anni**.\n\nLa **moto d'acqua (skuter)** è ammessa solo nell'area **IIIc**, e solo nelle acque interne e nel mare territoriale della Croazia.\n\nLa **categoria di progettazione** dell'unità (A, B, C, D) è un contrassegno di costruzione, non la tua abilitazione. Una barca di categoria di progettazione D può navigare solo nell'area IV, una di categoria C al massimo fino all'area III. Le limitazioni per la tua barca sono scritte nel certificato di iscrizione (upisni list).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"La **categoria C** richiede 18 anni, un certificato medico e una formazione obbligatoria. Serve per navigare oltre 12 NM (aree I e II) e per una parte delle barche per uso commerciale, per esempio il trasporto di passeggeri nell'area III. Una barca a remi per uso personale può essere condotta da chiunque abbia più di 12 anni.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Le aree si dividono in base alla distanza dalla costa più vicina: II fino a 20 NM, III fino a 12 NM (Pravilnik NN 13/20, art. 37). Per gli yacht il limite della categoria B è 18 m di lunghezza.",
			},
			{
				type: "remember",
				level: "common",
				title: "Ricorda",
				items: [
					"II: 20 NM, III: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV: porti e baie.",
					"A: dai 15 anni, fino a 7 m e 15 kW, da IIIa a IV.",
					"B: dai 16 anni, III e IV, yacht fino a 18 m; sopra i 15 kW solo dai 18 anni.",
				],
			},
			{ type: "check", level: "common", questionId: "propisi-009" },
			{ type: "check", level: "A", questionId: "propisi-013" },
		],
		cheatSheet: [
			"II 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV porti e baie.",
			"A: 15 anni, barca fino a 7 m e 15 kW, aree IIIa, IIIb, IIIc, IV.",
			"B: 16 anni, aree III e IV, yacht fino a 18 m per uso personale.",
			"Motore più potente di 15 kW: categoria B e 18 anni compiuti.",
			"Moto d'acqua: solo IIIc.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "Documenti, iscrizione e contrassegno della barca",
		summary:
			"Cosa devi avere a bordo, quando una barca va iscritta e come si legge il suo contrassegno.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Durante la navigazione a bordo devono esserci sempre:\n\n1. Il **certificato di iscrizione della barca (upisni list brodice)**: la carta d'identità della barca. Lo rilascia la capitaneria di porto (lučka kapetanija) quando iscrive la barca e con una visita accerta che è idonea alla navigazione.\n2. Il **certificato di competenza (uvjerenje o osposobljenosti)** per skipper (voditelj brodice): il tuo documento di abilitazione.\n\nSe la barca ha una stazione VHF serve anche la licenza per la stazione radio (di più nelle lezioni sul VHF).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Nel certificato di iscrizione sono scritti, tra l'altro: contrassegno e nome della barca, proprietà, uso, lunghezza, motore e potenza, numero massimo di persone, area di navigazione e scadenza della visita (pregled). Ci sono anche le limitazioni, per esempio navigare solo con bel tempo.\n\n**L'iscrizione è obbligatoria** per una barca più lunga di 2,5 m o con motore più potente di 5 kW quando chi la possiede è una persona con residenza o sede in Croazia.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Contrassegno della barca (ST è il porto di iscrizione, il numero è il NIB)",
				columns: ["Uso", "Esempio di contrassegno"],
				rows: [
					["Uso personale", "ST 123456"],
					["Uso commerciale", "123456 ST"],
					["Barca pubblica", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **NIB** è il numero identificativo nazionale della barca. Nelle barche per uso personale le lettere del porto di iscrizione stanno prima del numero, in quelle per uso commerciale dopo.\n\nUna barca con motore più potente di **15 kW** deve avere una **polizza di assicurazione obbligatoria per la responsabilità civile** valida.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Bandiera:** una barca croata espone la bandiera della Repubblica di Croazia sull'**asta di poppa**. Su una barca a vela va sul picco o all'altezza della vela che corrisponde alla punta del picco. È obbligatorio esporla **di giorno, dal sorgere al tramonto del sole**: in porto e in rada, nelle acque interne e nel mare territoriale e quando entri in contatto con altre unità.\n\nUna **barca straniera** nel mare territoriale croato e nelle acque interne espone la bandiera del proprio Stato e la bandiera croata, tranne nel passaggio inoffensivo (Pomorski zakonik, art. 66). Per consuetudine espone la propria bandiera a poppa e quella croata a prua, in un punto rialzato. Lo stesso vale per te: nelle acque altrui esponi la loro bandiera.\n\nCon le bandiere del Codice internazionale dei segnali la barca si **pavesa** nelle occasioni di festa.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Il Pravilnik o načinu vijanja zastave (regolamento sul modo di esporre la bandiera; NN 126/07, art. 2 e 4) è scritto per navi e yacht. Per le barche non c'è un articolo apposito. L'art. 1003(2) del Pomorski zakonik punisce chi conduce una barca di nazionalità croata e non espone la bandiera nel modo prescritto (art. 180(2)), quindi il modo di esporla previsto per gli yacht vale anche per la barca. Il Codice non indica per la barca l'ambito dell'art. 4 del Pravilnik (bandiera di giorno).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Navigare senza certificato di iscrizione o senza certificato di competenza è un'infrazione. Segue una multa e il certificato di competenza può anche esserti ritirato.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Sempre a bordo: certificato di iscrizione e certificato di competenza per skipper.",
					"ST 123456 è una barca per uso personale, 123456 ST una per uso commerciale.",
					"Motore più potente di 15 kW: assicurazione di responsabilità civile obbligatoria.",
					"Bandiera della Croazia sull'asta di poppa, obbligatoria di giorno in porto e nelle acque croate.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-020" },
			{ type: "check", level: "B", questionId: "propisi-021" },
		],
		cheatSheet: [
			"Certificato di iscrizione + certificato di competenza per skipper sempre a bordo.",
			"Iscrizione: barca più lunga di 2,5 m o più potente di 5 kW.",
			"Uso personale: ST 123456; uso commerciale: 123456 ST; pubblica: RH 123456 ST.",
			"Più di 15 kW: polizza di assicurazione obbligatoria.",
			"Bandiera della Croazia sull'asta di poppa, dal sorgere al tramonto del sole; una barca straniera espone la propria e quella croata.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "Visite della barca",
		summary:
			"Visita iniziale, periodica e occasionale: quando serve ognuna e chi la esegue.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Con la visita (pregled) la capitaneria di porto (lučka kapetanija) accerta se la barca è **idonea alla navigazione**. La visita la esegue la capitaneria o una sua sede distaccata (ispostava), a pagamento. Gli yacht li visita il **Registro navale croato (Hrvatski registar brodova, HRB)**, che rilascia loro un certificato di idoneità dello yacht alla navigazione.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tre tipi di visita",
				columns: ["Visita", "Quando"],
				rows: [
					["Iniziale (osnovni pregled)", "prima dell'iscrizione"],
					[
						"Periodica (redovni pregled)",
						"a intervalli prescritti, a seconda dell'uso, della lunghezza e dell'età della barca",
					],
					[
						"Occasionale (izvanredni pregled)",
						"dopo un sinistro, una riparazione o modifica importante, il passaggio dall'uso personale a quello commerciale o un cambio di area di navigazione, quando una visita periodica è stata rinviata o c'è un dubbio sulla sicurezza",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Visita periodica** per barche fino a 20 anni di età:\n\n- barche per uso commerciale e pubbliche: **ogni 2 anni**, e a secco ogni 4 anni;\n- barche per uso personale più lunghe di **7 m** o con motore più potente di **15 kW**: **ogni 5 anni**, se hanno almeno una di queste cose: un bagno, una cucina chiusa con apparecchio a gas fisso, un allestimento per soggiornare più giorni in mare, un motore installato sotto coperta o un serbatoio di benzina fisso (NN 52/20, Allegato 12, punto 4.2.3).\n\nPer le barche con più di 20 anni ogni visita periodica si fa **a secco**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"La visita iniziale è prima dell'iscrizione.",
					"Barche per uso commerciale e pubbliche: visita periodica ogni 2 anni.",
					"Dopo un sinistro: visita occasionale prima di navigare ancora.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-026" },
		],
		cheatSheet: [
			"Iniziale: prima dell'iscrizione.",
			"Periodica: barche per uso commerciale e pubbliche ogni 2 anni, barche per uso personale (più grandi di 7 m o 15 kW, con almeno una di queste cose: bagno, cucina chiusa con gas, allestimento per più giorni, motore sotto coperta, serbatoio di benzina fisso) ogni 5.",
			"Barche con più di 20 anni: ogni visita periodica a secco.",
			"Occasionale: dopo un sinistro, una modifica o il passaggio all'uso commerciale.",
			"Gli yacht li visita l'HRB.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Sinistri e incidenti, segnalazione e controllo",
		summary:
			"Cosa devi segnalare alla capitaneria, entro quanto tempo e cosa può fare il controllo in mare.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Un **sinistro o incidente marittimo (pomorska nesreća ili nezgoda)** è per esempio un incendio, un'esplosione, una collisione, un incaglio, un danno allo scafo con maltempo, un guasto al motore per cui ti serve un rimorchio, oppure un inquinamento del mare.\n\n- Segnala il **sinistro (nesreća)**, l'evento più grave, alla capitaneria di porto (lučka kapetanija) o alla sua sede distaccata (ispostava) **subito**, senza ritardo.\n- Segnala l'**incidente (nezgoda)** al più tardi entro **12 ore** dall'evento o dal momento in cui lo vieni a sapere.\n\nL'obbligo vale per chi conduce la barca, ma anche per chiunque venga a sapere dell'evento. La segnalazione si fa con un modulo dal sito del Ministero.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Dopo un sinistro chi possiede la barca deve chiedere, prima di navigare ancora, una **visita occasionale (izvanredni pregled)**. La capitaneria controlla allora se la barca è idonea alla navigazione e indaga se qualcuno ha violato le norme.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Controllo in mare:** il controllo ispettivo della capitaneria può ispezionare la barca, le dotazioni, i documenti e l'equipaggio. Se trova delle carenze, ti dà un termine per rimediare. Se la barca è pericolosa per le persone o per l'ambiente, può vietare la navigazione e ritirare il certificato di iscrizione (upisni list).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Alcol e droghe:** chi comanda l'unità, l'equipaggio e chi conduce la barca (skipper) non devono essere sotto l'effetto di alcol o di altre sostanze che alterano lo stato di coscienza, e nel sangue possono avere **al massimo 0,5 g/kg di alcol** (Pomorski zakonik, art. 134). Se il controllo lo accerta, un membro dell'equipaggio viene allontanato dal servizio e chi conduce la barca dalla guida, per un massimo di 8 giorni.",
			},
			{
				type: "example",
				level: "B",
				title: "Esempio",
				markdown:
					"La sera l'elica ha urtato uno scoglio ed è rimasta danneggiata, ma la barca è arrivata in porto da sola. È un incidente (nezgoda): segnalalo alla capitaneria al più tardi 12 ore dopo e non uscire in mare finché la barca non ha fatto la visita occasionale.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Sinistro: segnala subito. Incidente: al più tardi entro 12 ore.",
					"Prima di navigare ancora: visita occasionale.",
					"Il controllo può vietare la navigazione e ritirare il certificato di iscrizione.",
					"Alcol nel sangue: al massimo 0,5 g/kg.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-024" },
			{ type: "check", level: "B", questionId: "propisi-044" },
		],
		cheatSheet: [
			"Il sinistro si segnala subito, l'incidente entro 12 ore.",
			"Segnala chi conduce la barca e chiunque venga a sapere dell'evento.",
			"Dopo un sinistro la visita occasionale è obbligatoria.",
			"Il controllo ispettivo della capitaneria verifica barca, dotazioni, documenti ed equipaggio.",
			"Alcol nel sangue di chi conduce e dell'equipaggio: al massimo 0,5 g/kg (art. 134 del Pomorski zakonik).",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Navigazione sottocosta e zone di balneazione",
		summary:
			"Quanto puoi avvicinarti alla costa, dove puoi planare e come comportarti vicino a chi si immerge.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"In estate sotto costa ci sono molte persone che fanno il bagno, che si immergono e tante piccole unità. Per questo la norma chiede una distanza minima dalla costa in base alla lunghezza dell'unità.",
			},
			{
				type: "table",
				level: "B",
				caption: "Distanza minima dalla costa",
				columns: ["Unità", "Non più vicino di"],
				rows: [
					["Unità lunghe 30 m e più, idrovolanti (dalla costa)", "300 m"],
					["Unità da 15 m a 30 m (dalla costa)", "150 m"],
					["Unità più corte di 15 m (dalla costa)", "50 m"],
					["Planata (scafi plananti, moto d'acqua)", "solo oltre 300 m"],
					[
						"Recinto di una zona di balneazione attrezzata (dal recinto)",
						"50 m (più corte di 15 m), 100 m (da 15 m a 30 m e idrovolanti), 300 m (30 m e più)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Puoi avvicinarti di più solo quando entri in porto, in rada o ormeggi, e in quel caso devi rallentare tanto da poter virare o fermarti in fretta. Barche a remi, kayak, canoe, pedalò e tavole possono stare anche più vicino di 50 m.\n\n**Velocità:** se non è prescritto altrimenti, nella fascia fino a **300 m** dalla costa, nei canali stretti e negli accessi a porti e ancoraggi si naviga al massimo a **8 kn**, con particolare attenzione (NN 52/25, art. 50 comma 1). In alcuni punti (per esempio Pelješki kanal (Canale di Sabbioncello), Mali Ždrelac) valgono limitazioni particolari.\n\n**Ancoraggio:** non ancorarti più vicino di **150 m** dalla costa di una zona di balneazione naturale né più vicino di **50 m** dal recinto di una zona di balneazione attrezzata (NN 52/25, art. 53 comma 9).\n\n**Ormeggio alla costa:** nessuna parte dell'unità, nemmeno la catena dell'ancora o la cima calate, può trovarsi a **70 m o più** dalla costa. Si misura dal punto estremo di prua o di poppa fino al punto in cui la catena o la cima entra in mare (art. 53 comma 7; la modifica NN 40/26 ha alzato il limite da 50 m a 70 m).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Le **moto d'acqua (skuteri, jet ski)** sono barche, quindi per loro valgono le stesse regole sulla distanza dalla costa e sulla planata delle altre barche (Pravilnik NN 52/25, art. 49 e 50).\n\n**Chi fa il bagno** può nuotare solo dentro la zona di balneazione attrezzata e recintata (recinto di boe e cima), e in una zona di balneazione naturale al massimo a 100 m dalla costa. L'eccezione è nuotare accanto alla propria unità ancorata in sicurezza, con l'elica ferma (Pravilnik NN 72/21, art. 53). Nell'area di una zona di balneazione attrezzata la navigazione delle unità è vietata, sono ammessi solo il pedalò e la tavola da pagaia (SUP) (Pravilnik NN 72/21, art. 50 comma 2; NN 52/25, art. 49 comma 5). Per le unità vale anche l'obbligo generale: non devi mettere in pericolo nessuno (art. 49 comma 8 del Pravilnik NN 52/25), quindi vicino a chi fa il bagno vai piano e tieni le distanze.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Attenzione alle vecchie dispense.** Le dispense più vecchie (per esempio quelle del 2013) insegnano regole diverse: yacht 150 m, altre barche 50 m dalla costa. Oggi conta la lunghezza dell'unità (sotto i 15 m: 50 m, da 15 m a 30 m: 150 m, 30 m e più: 300 m) e al massimo 8 kn fino a 300 m dalla costa (Pravilnik NN 52/25, art. 49 e 50). Se chi ti interroga cita il vecchio numero, rispondi secondo la norma in vigore e di' che è cambiata.",
			},
			{
				type: "visual",
				level: "B",
				visual: "coast-distance",
				caption:
					"Sposta il cursore e guarda quanto puoi avvicinarti alla costa.",
				props: { length: 12 },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Chi si immerge** trascina in superficie una **boa di segnalazione gialla o arancione (balon)** con diametro di almeno 30 cm (NN 72/21, art. 51). Quando la vedi, rallenta e girale intorno in un ampio arco: la persona in immersione è da qualche parte sotto, non necessariamente proprio sotto la boa.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Immersioni e bandiere:** chi si immerge per diporto segna il punto dell'immersione con una boa **arancione o rossa** di almeno 30 cm di diametro, oppure con una bandierina di immersione (un rettangolo arancione con una diagonale bianca o la bandiera **A** («Alfa») del Codice internazionale dei segnali; NN 47/99, art. 4). Di notte la boa ha una luce lampeggiante visibile ad almeno 300 m.\n\nDal segnale di immersione stai ad almeno **50 m** (NN 52/25, art. 49 comma 12). Una nave impegnata in lavori subacquei mostra una bandiera **A** rigida alta almeno 1 m (art. 30 comma 5).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Vale il Pravilnik o sigurnosti pomorske plovidbe (regolamento sulla sicurezza della navigazione marittima; NN 52/25, modificato da NN 40/26).",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Unità più corta di 15 m: almeno 50 m dalla costa.",
					"Planata solo oltre 300 m.",
					"Fino a 300 m dalla costa al massimo 8 kn.",
					"Boa di immersione: gialla o arancione, almeno 30 cm.",
					"Da un segnale di immersione o dalla bandiera A stai ad almeno 50 m.",
					"Bagnanti: dentro il recinto della zona di balneazione, e in una zona naturale fino a 100 m dalla costa.",
					"Una zona di balneazione attrezzata non si attraversa in navigazione, tranne con il pedalò e la tavola da pagaia (SUP).",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-028" },
			{ type: "check", level: "B", questionId: "propisi-030" },
			{ type: "check", level: "B", questionId: "propisi-040" },
			{ type: "check", level: "B", questionId: "propisi-042" },
			{ type: "check", level: "B", questionId: "propisi-043" },
		],
		cheatSheet: [
			"Dalla costa: più corte di 15 m 50 m, da 15 m a 30 m 150 m, 30 m e più 300 m.",
			"Recinto di una zona di balneazione attrezzata: con un'unità più corta di 15 m non più vicino di 50 m, né in navigazione né all'ancora.",
			"Bagnanti: nuotano solo dentro il recinto della zona di balneazione, in una zona naturale fino a 100 m dalla costa.",
			"Zona di balneazione naturale: non ancorarti più vicino di 150 m dalla costa.",
			"Planata solo oltre 300 m dalla costa.",
			"Velocità: fino a 300 m dalla costa al massimo 8 kn.",
			"Immersioni: boa gialla o arancione, almeno 30 cm.",
			"Segnale di immersione o bandiera A: non più vicino di 50 m.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Ordine nei porti e nei canali",
		summary:
			"Cosa è vietato in porto, quando si fa rifornimento e chi dà strada a chi all'ingresso del porto.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"L'ordine nel porto è garantito dall'**ente gestore del porto** (lučka uprava, concessionario), mentre il controllo sull'ordine in mare e nei porti spetta alla **capitaneria di porto (lučka kapetanija)**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In porto è **vietato**, tra l'altro (Pravilnik o redu u lukama, regolamento sull'ordine nei porti, NN 72/21, art. 45 comma 1):\n\n- spostare, cambiare o togliere gli ormeggi e le ancore altrui, tranne per evitare un danno o per l'arrivo e la partenza di unità;\n- ormeggiarsi a impianti per la sicurezza della navigazione e a strutture non destinate all'ormeggio, e camminarci sopra;\n- saldare e accendere fuochi sulla banchina, sull'unità o sulle strutture di ormeggio;\n- pulire, raschiare e verniciare lo scafo;\n- tenere l'elica in funzione, tranne che per una manovra necessaria.\n\nAlcune di queste azioni (spostare gli ormeggi altrui, saldare e accendere fuochi, raschiare e verniciare, riparazioni più grandi, elica in funzione) l'ente gestore del porto può consentirle con il consenso della capitaneria (art. 45 comma 3).\n\n**Fare il bagno, nuotare e immergersi** sono vietati nei porti, negli accessi ai porti e nei passaggi stretti e nei canali percorsi dalle unità (art. 49), e per questo non c'è nessuna autorizzazione.\n\nLa **planata** e la velocità all'accesso a un porto sono regolate dalla norma generale, vedi la lezione Navigazione sottocosta e zone di balneazione.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Carburante:** la norma in vigore oggi non chiede che i passeggeri scendano, ma è buona pratica: prima del rifornimento fai scendere i passeggeri e falli salire solo a rifornimento finito.\n\n**All'ingresso del porto:** chi dà strada a chi si impara nella lezione Canali stretti e ingressi nei porti. Un canale o uno stretto si attraversa per la **via più breve**, perpendicolarmente alla sua direzione. Nella norma questa regola non c'è (il COLREG la chiede per gli schemi di separazione del traffico), quindi tienila come buona pratica.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Buona pratica: rifornimento solo quando i passeggeri sono scesi.",
					"Un'unità fino a 20 m dà strada a una più grande entro 1 NM dall'ingresso del porto.",
					"Un'unità che entra non ostacola quella che esce.",
					"In porto niente bagni né immersioni, niente fuochi, niente ormeggio ai segnali di navigazione.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-033" },
			{ type: "check", level: "B", questionId: "propisi-034" },
		],
		cheatSheet: [
			"Ordine in porto: l'ente gestore del porto; controllo: la capitaneria.",
			"In porto vietati: bagno e immersioni (senza eccezioni), fuochi, ormeggio ai segnali di navigazione, elica in funzione fuori da una manovra.",
			"Planata solo oltre 300 m; fino a 300 m dalla costa e all'accesso a un porto al massimo 8 kn.",
			"Buona pratica: rifornimento senza passeggeri a bordo.",
			"Fino a 20 m: dai strada alle unità più grandi entro 1 NM dall'ingresso del porto.",
			"Un canale si attraversa perpendicolarmente, per la via più breve.",
		],
		source: "original",
	},
];

export default lessons;
