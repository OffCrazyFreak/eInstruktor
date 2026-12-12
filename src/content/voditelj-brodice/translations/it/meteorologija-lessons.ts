import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vjetrovi-jadrana",
		area: "meteorologija",
		order: 1,
		title: "La rosa dei venti sull'Adriatico",
		summary: "Otto venti, i loro nomi e le direzioni da cui soffiano.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Sull'Adriatico ogni direzione principale ha il suo vento con un nome proprio. Un vento prende sempre il nome dalla direzione **da cui arriva**. La **bora** (bura) arriva da nord-est e soffia verso sud-ovest.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Tocca un vento sulla carta e guarda da dove soffia e com'è fatto.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "Otto venti",
				columns: ["Direzione", "Vento", "Altri nomi"],
				rows: [
					["N (nord)", "tramontana", ""],
					["NE (nord-est)", "bora (bura)", ""],
					["E (est)", "levante (levanat)", "levant"],
					["SE (sud-est)", "scirocco (jugo)", "šilok, široko"],
					["S (sud)", "ostro (oštro)", ""],
					["SW (sud-ovest)", "libeccio (lebić)", "garbin"],
					["W (ovest)", "ponente", "pulenat"],
					["NW (nord-ovest)", "maestrale (maestral)", ""],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Un vento prende il nome dalla direzione da cui soffia.",
					"Bora NE, scirocco SE, maestrale NW.",
					"Libeccio SW, ostro S, tramontana N.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-004",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-007",
			},
		],
		cheatSheet: [
			"Un vento prende il nome dalla direzione da cui arriva.",
			"N tramontana, NE bora, E levante, SE scirocco.",
			"S ostro, SW libeccio, W ponente, NW maestrale.",
		],
		source: "original",
	},
	{
		slug: "bura-i-jugo",
		area: "meteorologija",
		order: 2,
		title: "Bora (bura) e scirocco (jugo)",
		summary:
			"I due venti più importanti dell'Adriatico e come riconoscerli in tempo.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"La **bora** (bura) è un vento freddo e secco che soffia da terra. Scende dai monti verso il mare con forti raffiche (refuli) e solleva gli spruzzi. Può arrivare quasi senza preavviso e in poco tempo raggiungere forza di uragano. Si considera il **vento più pericoloso dell'Adriatico**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Lo **scirocco** (jugo) è un vento caldo e umido che arriva dal mare. Soffia in modo uniforme, aumenta gradualmente e porta nuvole e pioggia. Poiché soffia lungo tutto l'Adriatico, solleva onde grandi e lunghe, soprattutto al largo e a sud.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Confronta bora e scirocco: direzione, segni e dove ripararti.",
				props: { compare: ["bura", "jugo"], show: "signs" },
			},
			{
				type: "table",
				level: "common",
				caption: "Come riconoscerli",
				columns: ["", "Bora", "Scirocco"],
				rows: [
					["Direzione", "NE, da terra", "SE, dal mare"],
					["Aria", "fredda, secca, limpida", "calda, umida, torbida"],
					["Pressione", "sale", "scende"],
					[
						"Cielo",
						"cappello bianco di nubi sui monti della costa",
						"foschia a sud-est, sempre più nuvole",
					],
					[
						"Mare",
						"livello più basso (bassa marea)",
						"livello più alto (alta marea)",
					],
					[
						"Come arriva",
						"all'improvviso, a raffiche",
						"gradualmente, in modo uniforme",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Appena vedi i segni della bora, **vai subito nel porto o nella baia sicura più vicina**. Con lo scirocco hai più tempo, ma le onde crescono per ore, quindi nemmeno allora aspettare fino all'ultimo momento.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Bora: fredda, secca, improvvisa e a raffiche.",
					"Cappello di nubi sui monti: arriva la bora.",
					"Scirocco: caldo, umido, graduale, onde e pioggia.",
					"La pressione scende e c'è foschia a sud-est: arriva lo scirocco.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-015",
			},
		],
		cheatSheet: [
			"La bora è la più pericolosa: improvvisa, raffiche (refuli), fredda e secca.",
			"Segni della bora: cappello di nubi, aria secca, pressione in aumento.",
			"Scirocco: caldo e umido, aumenta gradualmente, onde grandi.",
			"Segni dello scirocco: pressione in calo, foschia a SE, più umidità.",
			"Vedi i segni della bora: subito al riparo.",
		],
		source: "original",
	},
	{
		slug: "maestral-nevera-i-ostali",
		area: "meteorologija",
		order: 3,
		title: "Maestrale (maestral), nevera e gli altri venti",
		summary:
			"Il vento estivo del giorno, i temporali improvvisi e i venti che citiamo più di rado.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Il **maestrale** (maestral) è un piacevole vento estivo da nord-ovest. Di giorno la terra si scalda più in fretta del mare, quindi l'aria scorre dal mare verso la costa. Il maestrale di solito comincia in mattinata, è più forte nel primo pomeriggio e cala verso il tramonto. Nei canali stretti, per esempio nel Hvarski kanal e nel Pelješki kanal (Canale di Sabbioncello), può diventare piuttosto forte.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Sposta l'ora e guarda come il maestrale si rafforza e si indebolisce nel corso della giornata.",
				props: { highlight: "maestral", show: "day-cycle" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Un maestrale regolare è segno di **bel tempo stabile**. Di notte lo sostituisce il debole **borino** (burin), un vento da terra, perché di notte la terra si raffredda più in fretta del mare.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"La **nevera** è un temporale estivo breve e forte. Arriva all'improvviso, di solito da ovest (da NW a SW), con tuoni, acquazzone e forti raffiche. È difficile prevederla con precisione. Se vedi nubi alte e scure a ovest o senti i tuoni, vai nel porto o nella baia più vicina.",
			},
			{
				type: "table",
				level: "common",
				caption: "Gli altri venti",
				columns: ["Vento", "Cosa devi sapere"],
				rows: [
					["Tramontana (N)", "vento freddo da nord, simile alla bora"],
					[
						"Levante (E), levanat",
						"vento da est; spesso ha le caratteristiche della bora, con un ciclone può portare pioggia e a volte è un vento caldo di bel tempo",
					],
					[
						"Ostro (S), oštro",
						"vento caldo e umido da sud, simile allo scirocco",
					],
					[
						"Libeccio (SW), lebić",
						"dal mare aperto; i porti e le baie aperti verso sud-ovest sono agitati",
					],
					[
						"Ponente (W)",
						"vento da ovest raro sulla nostra costa; arriva in fretta, dura poco e può essere pericoloso",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Maestrale: d'estate di giorno, dal mare, segno di bel tempo.",
					"Borino: debole vento notturno da terra.",
					"Nevera: improvvisa, breve, forte, da ovest.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-018",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-021",
			},
		],
		cheatSheet: [
			"Maestrale NW: d'estate di giorno, più forte nel primo pomeriggio.",
			"Un maestrale regolare significa tempo stabile.",
			"Nevera: temporale breve e forte da ovest, subito al riparo.",
			"Libeccio SW: pericoloso per i porti aperti verso sud-ovest.",
		],
		source: "original",
	},
	{
		slug: "elementi-vremena",
		area: "meteorologija",
		order: 4,
		title: "Elementi del tempo e strumenti",
		summary:
			"Temperatura, pressione, umidità, visibilità e con cosa le misuriamo.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il **tempo** è lo stato attuale dell'atmosfera sopra un luogo. Lo descriviamo con gli elementi del tempo: temperatura, pressione, umidità, visibilità, nuvolosità, precipitazioni, vento e stato del mare. I primi tre sono i più importanti, perché dai loro cambiamenti nasce tutto il resto.\n\nIl tempo si svolge nella **troposfera**, lo strato più basso dell'atmosfera, con uno spessore di una decina di chilometri.",
			},
			{
				type: "table",
				level: "B",
				caption: "Cosa si misura con cosa",
				columns: ["Elemento", "Strumento", "Unità"],
				rows: [
					["Temperatura dell'aria", "termometro", "°C"],
					["Pressione dell'aria", "barometro (aneroide)", "hPa"],
					["Umidità", "igrometro", "% (umidità relativa)"],
					["Velocità del vento", "anemometro", "nodi, m/s o Beaufort (Bofori)"],
					["Visibilità", "stima a occhio", "km, con la nebbia m"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Una visibilità inferiore a 1 km è **nebbia**, da 1 a 10 km è **foschia**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Quando l'aria si raffredda e il vapore che contiene resta lo stesso, **l'umidità relativa aumenta**. Per questo di notte si formano rugiada e nebbia.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Il barometro misura la pressione in hPa.",
					"L'igrometro misura l'umidità in percentuale.",
					"Sotto 1 km nebbia, da 1 a 10 km foschia.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-026",
			},
		],
		cheatSheet: [
			"Gli elementi più importanti: temperatura, pressione, umidità.",
			"Barometro hPa, igrometro %, termometro °C, anemometro vento.",
			"Nebbia sotto 1 km, foschia da 1 a 10 km.",
		],
		source: "original",
	},
	{
		slug: "tlak-ciklone-anticiklone",
		area: "meteorologija",
		order: 5,
		title: "Pressione, cicloni e anticicloni",
		summary: "Perché soffia il vento e cosa dice il barometro sul tempo.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il **vento** è il movimento dell'aria da una zona di pressione più alta verso una zona di pressione più bassa. Le differenze di pressione nascono perché la terra si scalda in fretta e si raffredda in fretta, mentre il mare fa tutto lentamente. Senza differenza di pressione non c'è vento.",
			},
			{
				type: "visual",
				level: "B",
				visual: "pressure-systems",
				caption: "Pressione, vento e barometro.",
			},
			{
				type: "table",
				level: "B",
				caption: "Due sistemi di pressione",
				columns: ["", "Anticiclone", "Ciclone"],
				rows: [
					["Pressione", "alta", "bassa"],
					["Tempo", "per lo più bello", "nuvole, pioggia, vento"],
					[
						"Rotazione (emisfero nord)",
						"in senso orario",
						"in senso antiorario",
					],
					["Barometro quando si avvicina", "sale", "scende"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La rotazione deriva dalla rotazione terrestre (forza di Coriolis). A bordo la cosa più utile è seguire **come cambia la pressione**, non quanto vale. Annota il barometro ogni poche ore.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Un brusco calo di pressione in poco tempo annuncia un peggioramento e vento forte. Più rapido è il calo, più vicino e forte è il maltempo.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Il vento va dalla pressione alta a quella bassa.",
					"Anticiclone bel tempo, ciclone brutto tempo.",
					"Nell'emisfero nord il ciclone ruota in senso antiorario.",
					"Brusco calo di pressione: maltempo.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-029",
			},
		],
		cheatSheet: [
			"Il vento scorre dalla pressione più alta a quella più bassa.",
			"Anticiclone: pressione alta, bel tempo.",
			"Ciclone: pressione bassa, brutto tempo, ruota in senso antiorario.",
			"Segui la variazione di pressione; un brusco calo significa maltempo.",
		],
		source: "original",
	},
	{
		slug: "oblaci-magla-oborine",
		area: "meteorologija",
		order: 6,
		title: "Nubi, nebbia e precipitazioni",
		summary:
			"I tipi di nubi, la nube temporalesca e perché la nebbia complica la navigazione.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Una **nube** è un insieme visibile di minuscole goccioline o cristalli di ghiaccio nell'aria. Le forme di base sono i **cirri** (sottili, alti, a ciuffi), gli **strati** (strato grigio sul cielo), i **cumuli** (ammassi bianchi come ovatta) e i **cumulonembi** (alte nubi temporalesche).",
			},
			{
				type: "table",
				level: "B",
				caption: "Altezze delle nubi",
				columns: ["Livello", "Altezza"],
				rows: [
					["Basse", "fino a circa 2 km"],
					["Medie", "da circa 2 a 7 km"],
					["Alte", "da circa 5 a 13 km"],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Il **cumulonembo** si sviluppa molto in altezza, è scuro alla base e spesso ha la cima a forma di incudine. Porta tuoni, acquazzoni, a volte grandine e forti raffiche. È la nube della nevera.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La **nebbia** è una nube a contatto con la superficie del mare. Riduce la visibilità e rende più difficile la navigazione. Anche le **precipitazioni** (pioggia, pioviggine, neve, grandine) riducono la visibilità. In quel caso accendi le luci, riduci la velocità e dai i segnali di nebbia.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Cumulonembo: temporale e nevera.",
					"Nubi basse fino a 2 km, medie da circa 2 a 7, alte da circa 5 a 13 (i limiti si sovrappongono).",
					"Nebbia e precipitazioni: luci, velocità ridotta, segnali.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-030",
			},
		],
		cheatSheet: [
			"Forme: cirri, strati, cumuli, cumulonembi.",
			"Il cumulonembo porta temporale e nevera.",
			"Basse fino a 2 km, medie da circa 2 a 7 km, alte da circa 5 a 13 km.",
		],
		source: "original",
	},
	{
		slug: "beaufort-i-valovi",
		area: "meteorologija",
		order: 7,
		title: "Scala Beaufort e onde",
		summary: "Come si esprime la forza del vento e come descriviamo le onde.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"La forza del vento si esprime in **nodi** o nei gradi della **scala Beaufort** (Beaufortova ljestvica, in breve Bofori), da 0 a 12. Le previsioni per l'Adriatico usano spesso i gradi Beaufort, quindi devi sapere cosa significa ogni grado.",
			},
			{
				type: "visual",
				level: "B",
				visual: "beaufort-scale",
				caption: "Muovi il cursore e guarda come cambia il mare.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "B",
				caption: "Scala Beaufort",
				columns: ["Bf", "Nome", "Nodi"],
				rows: [
					["0", "calma", "meno di 1"],
					["1", "bava di vento", "da 1 a 3"],
					["2", "brezza leggera", "da 4 a 6"],
					["3", "brezza tesa", "da 7 a 10"],
					["4", "vento moderato", "da 11 a 16"],
					["5", "vento teso", "da 17 a 21"],
					["6", "vento fresco", "da 22 a 27"],
					["7", "vento forte", "da 28 a 33"],
					["8", "burrasca", "da 34 a 40"],
					["9", "burrasca forte", "da 41 a 47"],
					["10", "tempesta", "da 48 a 55"],
					["11", "tempesta violenta", "da 56 a 63"],
					["12", "uragano", "64 e più"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Un'onda la descrivi con tre misure: l'**altezza** è la distanza verticale dal cavo alla cresta, la **lunghezza** è la distanza orizzontale tra due creste e il **periodo** è il tempo tra due creste che passano per lo stesso punto.\n\nIl **mare di vento** lo crea il vento che soffia in quel momento. L'**onda lunga** è fatta di onde lunghe e arrotondate, senza vento: resto di una tempesta o annuncio di una tempesta lontana.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Già a circa 4 Beaufort in mare compaiono le creste bianche e una piccola barca aperta si bagna e diventa instabile. Se non hai ancora esperienza, prima di uscire controlla le previsioni e non partire quando è annunciato vento forte.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"La scala ha gradi da 0 a 12.",
					"Ogni grado è un intervallo di velocità, non un numero solo.",
					"Mare di vento dal vento, onda lunga senza vento.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-034",
			},
		],
		cheatSheet: [
			"Beaufort da 0 a 12; 6 Bf sono da 22 a 27 nodi.",
			"Altezza, lunghezza e periodo descrivono un'onda.",
			"Il mare di vento lo crea il vento, l'onda lunga resta senza vento.",
		],
		source: "original",
	},
	{
		slug: "struje-plima-oseka",
		area: "meteorologija",
		order: 8,
		title: "Correnti marine, alta e bassa marea",
		summary:
			"Come scorre la corrente adriatica e perché da noi la marea è piccola.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"La **corrente adriatica** fa parte della corrente mediterranea. Entra dal Canale d'Otranto, risale la costa orientale (Albania, Montenegro, Croazia) verso nord-ovest e torna indietro lungo la costa italiana. Ruota in **senso antiorario**. Di solito è debole, ma diventa più forte nei canali e negli stretti.",
			},
			{
				type: "visual",
				level: "B",
				visual: "adriatic-current",
				caption:
					"Segui la corrente passo per passo: ingresso, costa orientale, costa italiana.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"L'**alta marea** è l'innalzamento periodico, la **bassa marea** l'abbassamento del livello del mare. La causa è l'attrazione di Luna e Sole, e la Luna agisce con più forza. Nell'Adriatico le maree sono piccole e miste: di solito due alte e due basse al giorno, a volte una sola.\n\nLa differenza di livello va da circa 20 a 30 cm a sud e da 30 a 50 cm a nord (al massimo circa un metro). In alcuni oceani supera anche i 10 metri.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Sul livello del mare influiscono anche **pressione e vento**. Con lo scirocco e la bassa pressione il mare è più alto, con la bora e l'alta pressione più basso.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"La corrente entra lungo la costa croata verso nord-ovest ed esce lungo quella italiana.",
					"Alta e bassa marea nell'Adriatico sono piccole.",
					"Lo scirocco alza, la bora abbassa il livello del mare.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-037",
			},
		],
		cheatSheet: [
			"La corrente adriatica ruota in senso antiorario.",
			"Alta e bassa marea nascono dall'attrazione di Luna e Sole.",
			"Nell'Adriatico la differenza è da circa 20 a 30 cm a sud, da circa 30 a 50 cm a nord.",
		],
		source: "original",
	},
	{
		slug: "prognoza-i-upozorenja",
		area: "meteorologija",
		order: 9,
		title: "Previsioni del tempo e avvisi",
		summary:
			"Chi prepara le previsioni meteo marittime e dove le ascolti in mare.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le previsioni meteo marittime per l'Adriatico le prepara più volte al giorno il **Servizio meteorologico e idrologico croato (Državni hidrometeorološki zavod, DHMZ), Centro meteorologico marino di Split (Spalato) (Pomorski meteorološki centar, PMC)**. Le previsioni contengono anche gli avvisi di vento forte e di maltempo.\n\nPrima di partire trovi le previsioni nella bacheca della capitaneria di porto (lučka kapetanija) o su internet (meteo.hr). In mare le ascolti tramite le stazioni radio costiere (Rijeka, Split, Dubrovnik) sui loro canali VHF, quattro volte al giorno agli orari pubblicati, in croato e in inglese. Inoltre per l'Adriatico centrale un bollettino meteo registrato viene ripetuto di continuo sul canale VHF **67**, in croato, inglese, tedesco e italiano (i manuali più vecchi indicano una ripetizione ogni dieci minuti circa).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Trasmissioni regolari delle stazioni radio costiere (orari in UTC)",
				columns: ["Stazione", "Canali VHF", "Orari (UTC)"],
				rows: [
					[
						"Rijeka radio",
						"04, 19, 20, 23, 24, 81, 85",
						"05:30, 12:30, 19:30, 00:30",
					],
					[
						"Split radio",
						"07, 21, 23, 28, 81, 84",
						"05:45, 12:45, 19:45, 00:45",
					],
					["Dubrovnik radio", "04, 07, 28, 85", "06:20, 13:20, 20:20, 01:20"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Gli orari sono in **UTC**. In estate l'ora locale croata è UTC più 2 ore, in inverno UTC più 1 ora. I canali e gli orari possono cambiare.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Le previsioni le prepara il DHMZ, Centro meteorologico marino di Split (Spalato).",
					"In mare: stazioni radio costiere su VHF, in croato e in inglese.",
					"Gli orari sono in UTC.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-038",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-039",
			},
		],
		cheatSheet: [
			"Previsioni meteo marittime: DHMZ, PMC Split.",
			"Prima di partire: capitaneria di porto o meteo.hr.",
			"In mare: Rijeka, Split e Dubrovnik radio su VHF.",
			"Gli orari sono in UTC.",
		],
		source: "original",
	},
];

export default lessons;
