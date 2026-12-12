import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-motora-i-taktovi",
		area: "motoristika",
		order: 1,
		title: "Tipi di motore e tempi",
		summary:
			"A benzina e diesel, a due e a quattro tempi, entrobordo e fuoribordo: in cosa si differenziano e come funzionano.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"I motori delle barche (brodica) si classificano in più modi:\n\n- per collocazione: **entrobordo** (dentro lo scafo) e **fuoribordo** (appeso a poppa)\n- per carburante: **a benzina** (Otto) e **diesel**\n- per funzionamento: **a due tempi** e **a quattro tempi**\n- per numero di cilindri: monocilindrici e pluricilindrici\n\nVedi sempre più spesso anche motori elettrici, ma all'esame le domande riguardano i motori a combustione interna.",
			},
			{
				type: "table",
				level: "B",
				caption: "Motore a benzina e motore diesel",
				columns: ["", "A benzina (Otto)", "Diesel"],
				rows: [
					[
						"Carburante",
						"Benzina (a due tempi: miscela di benzina e olio)",
						"Gasolio",
					],
					[
						"Come si forma la miscela",
						"Il carburatore o l'iniezione mescolano aria e carburante",
						"Si aspira solo aria, il carburante viene iniettato dopo",
					],
					[
						"Accensione",
						"Scintilla della candela vicino al punto morto superiore",
						"Autoaccensione nell'aria compressa e molto calda",
					],
					[
						"Parti principali",
						"Candela, carburatore o iniettori",
						"Pompa ad alta pressione e iniettore, niente candela",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Nel diesel il pistone comprime aria pura fino a scaldarla a qualche centinaio di gradi (circa 700 °C). La pompa inietta allora il carburante attraverso l'iniettore sotto forma di nebbia finissima, e questo si accende da solo. Per questo il diesel non ha bisogno della candela.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Avvia l'animazione e segui valvole e pistone lungo i quattro tempi.",
				props: { mode: "four-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **motore a quattro tempi** ha quattro tempi:\n\n1. **Aspirazione**: il pistone scende, la valvola di aspirazione è aperta ed entra la miscela (nel diesel solo aria).\n2. **Compressione**: le due valvole sono chiuse, il pistone sale e comprime.\n3. **Espansione (tempo utile)**: la miscela brucia, i gas spingono il pistone verso il basso. Solo questo tempo produce potenza.\n4. **Scarico**: la valvola di scarico si apre, il pistone sale ed espelle i gas.\n\nPer il ciclo completo l'albero motore compie due giri.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Passa al motore a due tempi e confronta.",
				props: { mode: "two-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **motore a due tempi** fa tutto in due tempi, cioè in un solo giro:\n\n1. **Ricambio della carica e compressione**: entra la miscela fresca, escono i gas esausti, il pistone comprime.\n2. **Combustione ed espansione**: il tempo utile.\n\nNon ha valvole. La miscela entra ed esce attraverso le **luci** (canali) nella parete del cilindro, che il pistone apre e chiude.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Quattro tempi: aspirazione, compressione, espansione, scarico.",
					"A due tempi: ricambio della carica e compressione, poi combustione ed espansione. Niente valvole, ci sono le luci.",
					"Nel motore a benzina accende la candela, il diesel si accende da solo per il calore dell'aria compressa.",
					"L'unico tempo che produce potenza è l'espansione (tempo utile).",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-001" },
			{ type: "check", level: "B", questionId: "motoristika-004" },
		],
		cheatSheet: [
			"Quattro tempi: aspirazione, compressione, espansione, scarico (due giri dell'albero).",
			"A due tempi: due tempi, un giro, luci al posto delle valvole.",
			"Otto: candela e scintilla. Diesel: iniettore e autoaccensione.",
			"Il diesel non ha né carburatore né candela.",
		],
		source: "original",
	},
	{
		slug: "podmazivanje-i-hladenje",
		area: "motoristika",
		order: 2,
		title: "Lubrificazione e raffreddamento",
		summary:
			"Come olio e acqua proteggono il motore, e perché la valvola di presa a mare è così importante.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"L'olio riduce l'attrito tra le parti in movimento e porta via una parte del calore. Senza olio il motore si grippa in fretta.\n\n- **A benzina a due tempi**: l'olio va insieme al carburante come **miscela**. Il rapporto dipende dal motore. I motori più recenti hanno un serbatoio dell'olio a parte e lo dosano da soli.\n- **A quattro tempi**: l'olio sta nel **carter** sul fondo del motore e la pompa dell'olio lo spinge attraverso i canali. Il livello lo controlli con l'**astina del livello dell'olio**.\n\nL'olio si cambia dopo il numero di ore di funzionamento indicato dal costruttore.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Se la pressione dell'olio cala di colpo, **spegni subito il motore**. Un motore senza lubrificazione si danneggia in poco tempo, e l'olio che perde da qualche parte può finire in mare.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tipi di raffreddamento",
				columns: ["Tipo", "Come funziona", "Nota"],
				rows: [
					[
						"Ad aria",
						"Una ventola e le alette sul motore portano via il calore",
						"Controlla che la ventola sia libera",
					],
					[
						"Ad acqua a circuito aperto",
						"L'acqua di mare passa attraverso il motore e poi esce",
						"Più economico e più diffuso",
					],
					[
						"Ad acqua a circuito chiuso",
						"L'acqua dolce circola nel motore e viene raffreddata dall'acqua di mare nello scambiatore di calore",
						"Il motore è protetto dal sale",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "cooling-circuit",
				caption:
					"Passa dal raffreddamento a circuito aperto a quello a circuito chiuso e segui dove va ogni acqua.",
				props: { mode: "direct" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Con il raffreddamento ad acqua, l'acqua di mare entra dalla **valvola di presa a mare** sullo scafo. **Aprila** prima dell'avviamento, altrimenti il motore non ha raffreddamento. Dopo lo spegnimento è consigliabile **chiuderla**, perché le guarnizioni possono cedere e la barca (brodica) può allagarsi.\n\nSul motore fuoribordo guarda il **getto di controllo** dell'acqua (la «spia») sul lato della carcassa. Se il getto non c'è, il raffreddamento non funziona.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Il motore a benzina a due tempi si lubrifica con la miscela di olio e carburante.",
					"Il motore a quattro tempi ha carter e pompa dell'olio, il livello si controlla con l'astina.",
					"Valvola di presa a mare: aprirla prima dell'avviamento, chiuderla dopo lo spegnimento.",
					"Nessun getto di controllo sul fuoribordo: il raffreddamento non funziona.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-008" },
			{ type: "check", level: "B", questionId: "motoristika-011" },
		],
		cheatSheet: [
			"Due tempi: olio nel carburante (miscela). Quattro tempi: carter, pompa, astina.",
			"Calo improvviso della pressione dell'olio: spegni subito il motore.",
			"Raffreddamento: ad aria, ad acqua a circuito aperto (acqua di mare), ad acqua a circuito chiuso (acqua dolce e scambiatore).",
			"Apri la valvola di presa a mare prima dell'avviamento, chiudila dopo lo spegnimento.",
		],
		source: "original",
	},
	{
		slug: "priprema-upucivanje-i-nadzor",
		area: "motoristika",
		order: 3,
		title: "Preparazione, avviamento e controllo del motore",
		summary:
			"Cosa controllare prima dell'avviamento, come accendere e spegnere il motore e cosa ti dicono gli strumenti.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "remember",
				level: "B",
				title: "Prima dell'avviamento controlla",
				items: [
					"Che ci sia abbastanza carburante, con la riserva.",
					"Che il tubo del carburante dal serbatoio al motore sia aperto e integro.",
					"Il livello dell'olio (con l'astina) o la miscela nel motore a due tempi.",
					"Il raffreddamento: valvola di presa a mare aperta o ventola libera.",
					"La batteria, se il motore si avvia con il motorino di avviamento.",
					"Che l'elica sia libera (senza cime né reti attorno).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Un motore a benzina in un vano chiuso puoi avviarlo solo dopo aver **ventilato il vano con l'aspiratore**. I vapori di benzina sono più pesanti dell'aria, si raccolgono sul fondo e una scintilla può incendiarli. L'installazione deve essere tale che il motore non si possa avviare prima della ventilazione.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bilge-ventilation",
				caption:
					"Segui i passaggi prima dell'avviamento e guarda dove vanno i vapori.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Come si avvia (si mette in moto) un motore:**\n\n- piccolo fuoribordo: tirando la cordicella o con il motorino di avviamento\n- piccolo diesel: a mano, con il decompressore e il volano\n- motori più grandi: con il motorino di avviamento (dalla batteria)\n- motori molto grandi: con aria compressa\n\nPrima dell'avviamento la leva dell'invertitore deve essere in **posizione neutra (in folle)**. Sul fuoribordo aggancia a te il **cordino di sicurezza** (l'interruttore di stacco): se cadi, il motore si spegne.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Finché il motore non ha raggiunto la temperatura di esercizio, vai piano, senza troppi giri e senza pieno carico. Per spegnere, porta l'acceleratore al minimo, lascia girare il motore per poco in folle, poi spegnilo.",
			},
			{
				type: "table",
				level: "B",
				caption: "Strumenti per il controllo del motore",
				columns: ["Strumento", "Cosa mostra"],
				rows: [
					["Manometro", "La pressione dell'olio"],
					[
						"Termometro",
						"La temperatura del liquido di raffreddamento (e dell'olio)",
					],
					["Contagiri", "Il numero di giri del motore al minuto"],
					["Voltmetro", "La tensione della batteria e della ricarica"],
					["Amperometro", "L'intensità della corrente di carica o di consumo"],
					[
						"Indicatore del livello del carburante",
						"Quanto carburante c'è nel serbatoio",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Guarda il quadro strumenti e quali letture sono normali.",
				props: { mode: "instruments" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il motore lo controlli anche senza strumenti: con l'**udito** (un cambio di rumore), con la **vista** (fumo, getto di controllo) e con il **tatto** sull'acqua in uscita (non deve essere bollente).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Sono normali circa da 60 a 80 °C e una pressione dell'olio di circa 3 bar, a seconda del motore. Per l'esame è utile sapere cosa mostra ogni strumento e cosa significa un cambiamento improvviso.",
			},
			{ type: "check", level: "B", questionId: "motoristika-013" },
			{ type: "check", level: "B", questionId: "motoristika-016" },
		],
		cheatSheet: [
			"Prima dell'avviamento: carburante, alimentazione, olio, raffreddamento, batteria, elica libera.",
			"Motore a benzina in un vano chiuso: prima ventila con l'aspiratore.",
			"Si avvia in folle, con il cordino di sicurezza agganciato.",
			"Il manometro mostra la pressione dell'olio, il termometro la temperatura, il voltmetro la tensione.",
			"Fino alla temperatura di esercizio vai piano.",
		],
		source: "original",
	},
	{
		slug: "kvarovi-i-dijagnostika",
		area: "motoristika",
		order: 4,
		title: "Guasti e diagnosi",
		summary:
			"Come riconoscere un guasto dai segnali, cosa puoi fare in autonomia in mare e come reagire a un surriscaldamento o a un incendio.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Di solito un guasto si annuncia. Fai attenzione a:\n\n- calo di tensione, di giri o della **pressione dell'olio**\n- aumento della **temperatura**\n- scomparsa del getto di controllo dell'acqua\n- cambio di rumore, forti vibrazioni o fumo insolito",
			},
			{
				type: "table",
				level: "B",
				caption: "Segnale, causa possibile e cosa fare",
				columns: ["Segnale", "Causa possibile", "Cosa fare"],
				rows: [
					[
						"Il motore a benzina non parte",
						"Niente carburante, alimentazione chiusa, candela sporca d'olio, cordino di sicurezza staccato",
						"Controlla carburante e alimentazione, pulisci o cambia la candela, rimetti il cordino",
					],
					[
						"Il diesel non parte o si spegne",
						"Filtro del carburante o dell'aria sporco, aria nel carburante, batteria debole",
						"Pulisci o cambia i filtri, controlla la batteria",
					],
					[
						"La temperatura sale, il getto non c'è",
						"Girante consumata (la ruota di gomma della pompa), presa a mare intasata (sacchetto, alghe), valvola chiusa",
						"Porta l'acceleratore al minimo; se non c'è il getto, spegni il motore e controlla presa a mare e girante",
					],
					[
						"La pressione dell'olio cala di colpo",
						"Poco olio o guasto della pompa",
						"Spegni subito il motore",
					],
					[
						"Forti vibrazioni",
						"Qualcosa si è avvolto attorno all'elica o l'elica è danneggiata",
						"Spegni il motore e ispeziona l'elica",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Surriscaldamento:** se la temperatura continua a salire anche dopo che hai ridotto l'acceleratore, spegni il motore e cerca la causa.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Prima di toccare l'elica o il motore con le mani, **spegni il motore** e togli la chiave o il cordino di sicurezza. Un'elica che parte per sbaglio provoca ferite gravi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Il motore si è spento e non riparte:** per prima cosa fai in modo che vento o corrente non ti portino verso la costa o uno scoglio (hrid). Se il fondale è abbastanza basso, **getta l'ancora**. Poi cerca il guasto con calma. Se ti serve aiuto, chiama via radio VHF con il messaggio **PAN PAN** (urgenza). Se delle persone sono in pericolo di vita immediato, è **MAYDAY**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricambi e attrezzi",
				items: [
					"Motore a benzina: candele, spina di sicurezza dell'elica e attrezzi.",
					"Diesel: iniettori, filtri dell'aria, dell'olio e del carburante e attrezzi.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Incendio nel vano motore:** spegni il motore e chiudi l'alimentazione del carburante, ma non aprire il portello del tutto. Gli altri passaggi e gli estintori sono nella lezione «Incendio a bordo».",
			},
			{ type: "check", level: "B", questionId: "motoristika-019" },
			{ type: "check", level: "B", questionId: "motoristika-022" },
		],
		cheatSheet: [
			"Segnali di guasto: calo di pressione dell'olio, di tensione o di giri, aumento della temperatura, niente getto.",
			"Surriscaldamento: riduci l'acceleratore, controlla la temperatura, verifica la presa a mare.",
			"Calo della pressione dell'olio: spegni subito il motore.",
			"Motore fermo: non farti portare verso la costa, getta l'ancora, se serve PAN PAN.",
			"Il carburante in fiamme non si spegne con l'acqua.",
		],
		source: "original",
	},
	{
		slug: "akumulator-i-instalacije",
		area: "motoristika",
		order: 5,
		title: "Batteria e impianti di bordo",
		summary:
			"Tipi di batteria, collegamento in serie e in parallelo, manutenzione e pericoli, e quali impianti ha una barca.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"La batteria fornisce solo **corrente continua**. Sulla barca (brodica) avvia il motore e alimenta la radio VHF, le luci e gli altri apparecchi. Una cella ha una tensione di **2 V**: sei celle danno **12 V**, dodici celle **24 V**.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tipi di batteria",
				columns: ["Tipo", "Elettrolito", "Manutenzione"],
				rows: [
					[
						"Al piombo (la più comune)",
						"Acido solforico diluito",
						"Controllo del livello dell'elettrolito, rabbocco con acqua distillata",
					],
					[
						"In acciaio (più costosa)",
						"Idrossido di potassio diluito",
						"Simile a quella al piombo",
					],
					[
						"A secco sigillata e al gel",
						"Immobilizzato, non può fuoriuscire",
						"Solo collegamenti puliti",
					],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Esempio: due batterie da 12 V e 100 Ah",
				columns: ["Collegamento", "Cosa si somma", "Risultato"],
				rows: [
					["In serie (positivo sul negativo)", "La tensione", "24 V, 100 Ah"],
					[
						"In parallelo (positivo sul positivo, negativo sul negativo)",
						"Capacità e corrente",
						"12 V, 200 Ah",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "battery-wiring",
				caption: "Passa dal collegamento in serie a quello in parallelo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Manutenzione",
				items: [
					"L'elettrolito deve stare circa 1 cm sopra le piastre. Se scende, rabbocca con acqua distillata.",
					"Tieni puliti i collegamenti (i morsetti) e ungili con grasso protettivo.",
					"Fissa bene la batteria, in modo che non si sposti con le onde.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"La batteria al piombo durante la ricarica libera **gas esplosivo** (idrogeno). Tienila in un vano ventilato, senza scintille né fiamme. L'elettrolito corrode pelle, vestiti e scafo. Quando la stacchi, scollega per primo il **polo negativo**, e quando la colleghi, collegalo per ultimo, così con la chiave inglese non provochi un cortocircuito.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Gli **impianti di bordo** sono tutti i tubi e i cavi della barca:\n\n- cavi elettrici\n- alimentazione del carburante\n- tubi dell'olio (per esempio l'idraulica del timone)\n- acqua di raffreddamento del motore\n- acqua potabile e sanitaria\n- tubazioni dei serbatoi delle acque nere e della sentina\n\nIl pavimento del vano motore deve essere di lamiera antiscivolo. Asciuga subito ogni macchia di olio o carburante.",
			},
			{ type: "check", level: "B", questionId: "motoristika-025" },
			{ type: "check", level: "B", questionId: "motoristika-027" },
		],
		cheatSheet: [
			"La batteria dà corrente continua; una cella 2 V, 6 celle 12 V.",
			"Il collegamento in serie somma la tensione, quello in parallelo la capacità (la corrente).",
			"L'elettrolito sta circa 1 cm sopra le piastre, si rabbocca con acqua distillata.",
			"La ricarica produce gas esplosivo: ventilazione, niente scintille.",
		],
		source: "original",
	},
	{
		slug: "tocenje-goriva",
		area: "motoristika",
		order: 6,
		title: "Fare rifornimento in sicurezza",
		summary:
			"L'ordine delle operazioni al distributore per barche e cosa fare con il carburante versato.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il rifornimento è uno dei momenti più pericolosi sulla barca (brodica): i vapori del carburante, l'elettricità statica e una sola scintilla possono provocare un incendio o un'esplosione. Per questo esiste un ordine preciso.",
			},
			{
				type: "example",
				level: "B",
				title: "Ordine al distributore",
				markdown:
					"1. Accosta e **ormeggia saldamente** la barca.\n2. **Spegni il motore** e tutti gli apparecchi che possono fare scintille.\n3. **Fai scendere i passeggeri**, a bordo resta solo l'equipaggio.\n4. **Divieto di fumare** e di fiamme libere.\n5. Tieni **l'estintore** a portata di mano.\n6. **Chiudi i boccaporti** sul ponte, così i vapori non entrano all'interno.\n7. Scarica **l'elettricità statica** (pinza di messa a terra o pistola sempre a contatto con il bocchettone del serbatoio).\n8. Fai rifornimento. Chi comanda resta per tutto il tempo **accanto al punto di rifornimento**.\n9. Dopo il rifornimento **ventila** il vano motore e quello del serbatoio con l'aspiratore.\n10. Solo allora **avvia il motore** e **fai salire i passeggeri**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fuelling-order",
				caption:
					"Metti in ordine i passaggi al distributore: motore e passeggeri cambiano stato solo al loro passaggio.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Il carburante versato **non lavarlo mai via con l'acqua** in mare. Asciugalo con uno straccio asciutto o con un assorbente (per esempio la segatura) e smaltiscilo nel punto indicato.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Salpa sempre con **abbastanza carburante e con una riserva**, in un serbatoio di tipo omologato. Una regola pratica di molti diportisti: un terzo del carburante per l'andata, un terzo per il ritorno e un terzo di riserva.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"I passeggeri scendono prima del rifornimento e risalgono solo quando il motore è acceso dopo la ventilazione.",
					"Motore spento, vietato fumare, estintore pronto, boccaporti chiusi.",
					"Chi comanda resta sempre accanto al punto di rifornimento.",
					"Il carburante versato si asciuga, non si lava via.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-029" },
			{ type: "check", level: "B", questionId: "motoristika-031" },
		],
		cheatSheet: [
			"Ormeggia, spegni il motore, fai scendere i passeggeri, vietato fumare, estintore pronto, chiudi i boccaporti.",
			"Scarica l'elettricità statica prima e durante il rifornimento.",
			"Dopo il rifornimento ventila, poi avvia il motore, poi fai salire i passeggeri.",
			"Carburante versato: straccio asciutto o assorbente, mai acqua.",
		],
		source: "original",
	},
	{
		slug: "zastita-mora",
		area: "motoristika",
		order: 7,
		title: "Proteggere il mare dall'inquinamento",
		summary:
			"Cosa si può e cosa non si può buttare in mare, dove mettere olio, rifiuti e acque di scarico e come reagire a uno sversamento.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le regole contro l'inquinamento da parte delle unità derivano dalla convenzione internazionale **MARPOL** e dalle norme croate. La regola di base è semplice: **olio, carburante e rifiuti non vanno in mare.** «Olio» è il nome collettivo del petrolio e di tutti i suoi derivati, quindi anche del carburante.",
			},
			{
				type: "table",
				level: "B",
				caption: "Dove mettere i rifiuti",
				columns: ["Rifiuto", "Cosa farne"],
				rows: [
					[
						"Olio esausto, filtri",
						"In un contenitore per l'olio esausto, da consegnare a terra",
					],
					[
						"Acqua oleosa della sentina",
						"Non pomparla in mare; raccogli l'olio con un assorbente e consegnalo in porto",
					],
					[
						"Acque nere",
						"Si raccolgono nel serbatoio e si svuotano all'impianto del porto o della marina",
					],
					[
						"Rifiuti, plastica, vetro",
						"In un sacco o in un secchio, da smaltire a terra",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Sulla barca (brodica) deve esserci un contenitore per l'olio esausto.",
					"Conserva le scorte di olio in modo che non possano finire in mare nemmeno se l'imballo si rovina.",
					"Plastica e vetro in mare si degradano in centinaia di anni.",
					"Segnala ogni inquinamento che vedi alla capitaneria di porto (lučka kapetanija).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Sversamento di olio dalla tua barca:** ferma la fonte, circoscrivi la macchia (per esempio con una cima o con una barriera galleggiante) e raccogli quello che puoi con gli assorbenti. Avvisa subito la **capitaneria di porto** più vicina o la sua sede distaccata (ispostava) (oppure chiama il **195**). Segue un procedimento per contravvenzione (prekršajni postupak), e le sanzioni sono alte.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Le **casse di zavorra** delle grandi navi caricano acqua di mare in un porto e la scaricano in un altro. Con quell'acqua viaggiano anche specie estranee di organismi, perciò l'acqua di zavorra si può cambiare e scaricare solo secondo le regole. Sulla barca per te è più importante sapere che i **serbatoi delle acque nere** hanno una loro valvola, che in mare non apri.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Per le barche vale: il regolamento sulle imbarcazioni (Pravilnik o brodicama, NN 13/20, da 4.1.15 a 4.1.18) vieta di scaricare in mare olio, acque reflue sanitarie e rifiuti a qualsiasi distanza. L'Allegato V di MARPOL (il Mar Mediterraneo è un'area speciale) consente solo rifiuti alimentari triturati a 12 NM o più.",
			},
			{ type: "check", level: "B", questionId: "motoristika-033" },
			{ type: "check", level: "B", questionId: "motoristika-035" },
		],
		cheatSheet: [
			"Olio, carburante e rifiuti non vanno in mare (MARPOL).",
			"Il contenitore per l'olio esausto è obbligatorio.",
			"Le acque nere vanno nel serbatoio e si svuotano in porto.",
			"Sversamento: ferma, circoscrivi, assorbi, segnala alla capitaneria o al 195.",
		],
		source: "original",
	},
];

export default lessons;
