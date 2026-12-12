import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "oprema-brodice",
		area: "sigurnost-prva-pomoc",
		order: 1,
		title: "Dotazioni obbligatorie della barca",
		summary:
			"Che cosa deve avere una barca per uso personale e come l'elenco cambia con la distanza dalla costa.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Le dotazioni sono stabilite dal Pravilnik o brodicama, čamcima i jahtama (regolamento su barche, piccole barche e yacht). Quanto serve di ciascuna dipende dall'**uso** della barca (brodica) e dall'**area di navigazione** (područje plovidbe). Più ti allontani dalla costa, più l'elenco si allunga.\n\nLe dotazioni si dividono in dotazioni dello scafo come l'ancora (sidro), le cime e le bitte, dotazioni dell'apparato motore, dotazioni antincendio, mezzi di salvataggio, mezzi di segnalazione e di navigazione, e dotazioni contro l'inquinamento.",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Scelta dall'elenco per una barca per uso personale (brodica za osobne potrebe)",
				columns: ["Dotazione", "Dove è richiesta"],
				rows: [
					[
						"Ancora con cima o catena, cima o catena di riserva",
						"tutte le aree",
					],
					[
						"Bitta a prua (pramac) e, sopra i 6 m, anche una bitta a poppa (krma)",
						"tutte le aree",
					],
					[
						"3 cime d'ormeggio (lunghe come la barca e non meno di 5 m) e una cima da rimorchio (4 lunghezze della barca)",
						"tutte le aree",
					],
					[
						"Torcia impermeabile, 2 scatole di fiammiferi o un accendino",
						"tutte le aree",
					],
					["Secchio con sassola, contenitore per i rifiuti", "tutte le aree"],
					[
						"Luci di navigazione",
						"tutte le aree, di notte e con visibilità ridotta (smanjena vidljivost)",
					],
					["2 remi", "IV, per una barca senza motore"],
					["Giubbotto di salvataggio per ogni persona", "da IV a III"],
					["Cassetta di pronto soccorso", "da IIIc a III"],
					[
						"Riflettore radar",
						"da IIIc in poi se la barca va a più di 20 kn; una barca più lenta lo deve avere in III, II e I",
					],
					[
						"Ancora di riserva, dispositivo per segnali sonori",
						"da IIIb in poi",
					],
					[
						"Governo di emergenza (barca a vela o con un solo motore entrobordo)",
						"da IIIa in poi",
					],
					["Salvagente anulare", "da III in poi"],
					[
						"GNSS, bussola illuminata, binocolo, carte nautiche aggiornate, strumenti per il carteggio",
						"da III in poi",
					],
					[
						"Portolano per piccole imbarcazioni (Peljar za male brodove), elenco dei fari e dei segnali da nebbia (Popis svjetala i signala za maglu)",
						"da III in poi",
					],
					[
						"Zattera di salvataggio o barca di appoggio",
						"II e I (barca per uso commerciale, brodica za gospodarske namjene: III, II e I)",
					],
					[
						"Apparato VHF DSC (una barca costruita prima del 01/07/2006 può tenere un VHF ordinario finché non installa un nuovo apparato)",
						"II e I",
					],
					["Giubbotto di salvataggio con fischietto e luce", "II e I"],
					[
						"3 razzi a paracadute, 3 fuochi a mano, segnale fumogeno (1 in II, 2 in I)",
						"II e I",
					],
					["EPIRB satellitare", "solo I"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Una barca con motore entrobordo deve avere anche un **contenitore per l'olio esausto** e un materiale per assorbire l'olio. Il **rilevatore di monossido di carbonio (CO)** è richiesto dalla tabella con la nota «vedere i punti da 4.1.23 a 4.1.30». Questi punti riguardano le barche per uso commerciale: una barca di legno con un locale sottocoperta per passeggeri o equipaggio, una barca di altro materiale con un motore a benzina sottocoperta e ogni barca con una cucina sottocoperta con impianto a gas. Il rilevatore va nelle cabine per dormire, nella cucina con il lavello e nel bagno chiuso. Per una barca per uso personale la tabella rimanda agli stessi punti.\n\n**Estintore:** una barca con alloggio ha bisogno di un estintore portatile da almeno 1 kg di polvere, 3 kg di CO2 o 1,8 l di schiuma. Una barca aperta con un motore fuoribordo a benzina da più di 25 kW sullo specchio di poppa e un serbatoio del carburante portatile all'aperto ha bisogno di un estintore da almeno 2 kg di polvere, 5 kg di CO2 o 1,8 l di schiuma, in tutte le aree.\n\n**Moto d'acqua (skuter):** un cordino di sicurezza da polso (stacco di sicurezza: l'interruttore del motore collegato a un cordino legato al polso), e tutte le persone a bordo indossano **giubbotto di salvataggio e casco**. Anche le barche aperte e i gommoni più veloci di **20 kn** devono avere il cordino di sicurezza, e chi è al comando (skipper, voditelj brodice) deve portarlo agganciato a sé.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Questa è una scelta di ciò che conta di più. L'elenco esatto per la tua barca dipende dall'area di navigazione, dal tipo di barca e dal motore. L'estintore lo trattiamo nella lezione Incendio a bordo.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Secondo la tabella del Regolamento (NN 13/20) le dotazioni non dipendono dalla lunghezza della barca, ma dall'**area di navigazione**.",
			},
			{
				type: "remember",
				level: "B",
				title:
					"Consigliato oltre all'obbligatorio (buona pratica, non è una norma)",
				items: [
					"Un'ancora di riserva anche in IV e IIIc, dove la norma non la richiede.",
					"2 remi o un motore ausiliario anche quando hai già un motore.",
					"Un mezzomarinaio (in croato čaklja).",
					"Una tanica con carburante di riserva.",
					"Acqua potabile a sufficienza.",
					"Casco e fischietto.",
				],
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Un giubbotto di salvataggio per ogni persona sulla barca.",
					"Torcia, ancora e cime servono dappertutto.",
					"Più lontano dalla costa, più dotazioni: salvagente anulare e navigazione da III, razzi solo in II e I.",
					"Moto d'acqua e barche aperte veloci: cordino di sicurezza.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-001" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-004" },
		],
		cheatSheet: [
			"Le dotazioni dipendono dall'uso e dall'area di navigazione.",
			"Dappertutto: ancora, 3 cime d'ormeggio, cima da rimorchio, torcia, fiammiferi, secchio, contenitore per i rifiuti.",
			"Ancora di riserva e dispositivo sonoro da IIIb; zattera e VHF DSC in II e I (le vecchie barche costruite prima del 01/07/2006 possono tenere un VHF ordinario); EPIRB solo in I.",
			"Giubbotto di salvataggio per ogni persona; cassetta di pronto soccorso da IIIc.",
			"Da III: salvagente anulare, GNSS, bussola, binocolo, carte nautiche.",
			"Moto d'acqua: cordino di sicurezza, giubbotto di salvataggio e casco.",
		],
		source: "original",
	},
	{
		slug: "sredstva-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		order: 2,
		title: "Mezzi di salvataggio",
		summary:
			"Giubbotto, salvagente anulare, zattera: che cosa è personale, che cosa è collettivo e come si usa.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Due gruppi di mezzi",
				columns: ["Personali", "Collettivi"],
				rows: [
					["giubbotto di salvataggio", "lancia di salvataggio"],
					[
						"salvagente anulare o a cintura",
						"zattera di salvataggio (rigida o gonfiabile)",
					],
					["tuta di salvataggio", "unità di soccorso"],
					[
						"mezzi di protezione termica (contro il raffreddamento)",
						"unità di soccorso veloce",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **giubbotto di salvataggio** deve essere di tipo omologato e adatto alla taglia della persona, anche per i bambini. Un giubbotto gonfiabile si riempie **tirando la maniglia** che apre la bomboletta di gas (CO2). Molti si gonfiano anche da soli quando entrano in acqua. Se perde aria, rabboccalo soffiando nel tubicino.\n\nNelle aree di navigazione (područja plovidbe) II e I il giubbotto deve avere un **fischietto e una luce** che si accende da sola. Lo stesso vale per le barche (brodica) più veloci di 20 kn che navigano di notte.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Il **salvagente anulare** lo lanci a una persona in mare in modo che cada vicino a lei, non addosso. Se è legato a una cima, tieni l'estremità libera.\n\nQuanti mezzi di salvataggio deve avere una barca lo stabilisce la capitaneria di porto (lučka kapetanija), per gli yacht il Registro navale croato (Hrvatski registar brodova, HRB).",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Personali: giubbotto, salvagente anulare, tuta, protezione termica.",
					"Collettivi: lancia, zattera, unità di soccorso.",
					"Giubbotto gonfiabile: tira la maniglia, rabbocca soffiando.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-007" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-008" },
		],
		cheatSheet: [
			"Mezzi personali: giubbotto, salvagente anulare, tuta, protezione termica.",
			"Collettivi: lancia e zattera di salvataggio.",
			"Giubbotto di tipo omologato, della taglia giusta.",
			"II e I: giubbotto con fischietto e luce.",
		],
		source: "original",
	},
	{
		slug: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		order: 3,
		title: "Segnali di soccorso",
		summary:
			"Come far sapere al mondo che sei in difficoltà: radio, luce, fumo, suono e braccia.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Lanci un segnale di soccorso (signal pogibelji) quando **vite umane sono in grave pericolo**: la barca (brodica) affonda, brucia, si è incagliata, oppure qualcuno è caduto in mare. Tutti in mare riconoscono i segnali, e chiunque li veda o li senta deve aiutare o dare l'allarme.",
			},
			{
				type: "table",
				level: "common",
				caption: "Segnali di soccorso internazionali",
				columns: ["Tipo", "Segnale"],
				rows: [
					["Radio", "MAYDAY pronunciato tre volte sul canale VHF 16"],
					["Visivo", "razzo a paracadute rosso, fuoco a mano rosso"],
					["Visivo", "fumo arancione da un segnale fumogeno"],
					["Visivo", "sollevare e abbassare lentamente le braccia allargate"],
					["Visivo", "fuoco sulla barca che produce fumo denso"],
					["Luce o suono", "SOS: tre segnali brevi, tre lunghi, tre brevi"],
					[
						"Suono",
						"emissione continua di suono con qualsiasi apparecchio sonoro",
					],
					["Suono", "spari a intervalli di circa un minuto"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Ascolta l'SOS: tre segnali brevi, tre lunghi, tre brevi.",
				props: { pattern: "sos" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Per un fuoco di segnalazione non usare mai la benzina, perché esplode. Non lanciare mai segnali di soccorso per scherzo o per prova: un falso allarme mette in moto un soccorso e viene punito.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Su una barca con una radio VHF dotata di **DSC** (chiamata selettiva digitale) lanci l'allarme anche con il tasto rosso **DISTRESS**, poi dici MAYDAY a voce sul canale 16. La procedura è nella lezione DSC e GMDSS.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"I remi incrociati non sono nell'elenco internazionale dei segnali di soccorso (COLREG, Allegato IV), quindi non sono un segnale di soccorso ufficiale.",
			},
			{
				type: "remember",
				level: "common",
				title: "Ricorda",
				items: [
					"MAYDAY tre volte sul canale 16.",
					"Razzo rosso o fuoco a mano rosso, fumo arancione.",
					"SOS: tre brevi, tre lunghi, tre brevi (... --- ...).",
					"Braccia allargate su e giù, suono continuo.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-011",
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-014",
			},
		],
		cheatSheet: [
			"Radio: MAYDAY ×3 sul canale 16; tasto DSC DISTRESS.",
			"Visivo: razzo o fuoco a mano rosso, fumo arancione, braccia su e giù.",
			"SOS con luce o suono: tre brevi, tre lunghi, tre brevi.",
			"Suono: emissione continua, spari ogni minuto.",
			"Fuoco come segnale: mai la benzina.",
		],
		source: "original",
	},
	{
		slug: "sar-sluzba",
		area: "sigurnost-prva-pomoc",
		order: 4,
		title: "Ricerca e soccorso (SAR, MRCC)",
		summary: "Chi in Croazia dirige il soccorso in mare e come chiamarlo.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**SAR** (Search and Rescue, traganje i spašavanje) è il servizio di ricerca e soccorso in mare. In Croazia è organizzato così:\n\n- **Stato maggiore** (stožer) del servizio con sede a Zagreb (Zagabria);\n- **MRCC Rijeka**, la centrale nazionale che dirige e coordina tutte le operazioni;\n- **centrali secondarie**: otto capitanerie di porto (lučke kapetanije: Pula (Pola), Rijeka (Fiume), Senj (Segna), Zadar (Zara), Šibenik (Sebenico), Split (Spalato), Ploče, Dubrovnik (Ragusa));\n- **unità costiere di osservazione**: sedi distaccate (ispostave) delle capitanerie;\n- **unità** di soccorso: marittime, aeree e terrestri.",
			},
			{
				type: "remember",
				level: "B",
				title: "Come chiamare aiuto",
				items: [
					"Telefono MRCC Rijeka: 195",
					"Numero generale di emergenza: 112",
					"Canale VHF 16, oppure una chiamata DSC sul canale 70",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"L'MRCC coordina la ricerca, chiama in aiuto le unità e le imbarcazioni nelle vicinanze e collabora con i servizi degli Stati vicini.\n\nIl tuo obbligo: segnala al più presto ogni pericolo per la navigazione (per esempio un container alla deriva) e ogni **inquinamento del mare**, con la **posizione esatta**, e aspetta istruzioni.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"L'MRCC Rijeka si chiama al **195**; funzionano anche il 112 e il canale VHF 16.",
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-018" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-020" },
		],
		cheatSheet: [
			"L'MRCC Rijeka dirige ricerca e soccorso in mare.",
			"Telefono 195, in più 112 e canale VHF 16.",
			"Centrali secondarie: otto capitanerie di porto.",
			"Pericoli e inquinamento: segnala con la posizione esatta.",
		],
		source: "original",
	},
	{
		slug: "pozar",
		area: "sigurnost-prva-pomoc",
		order: 5,
		title: "Incendio a bordo",
		summary:
			"Con che cosa spegnere, come usare bene un estintore e quando abbandonare la barca.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Su una barca (brodica) carburante, olio, gas e impianti elettrici sono vicini tra loro, perciò un incendio si propaga in fretta. Spegni **subito**, appena lo noti, con tutto ciò che hai, e prima di tutto con l'**estintore portatile**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"I **mezzi di estinzione** possono essere:\n\n- **omologati**: estintori portatili o impianti fissi a **polvere**, **schiuma** o **CO2**; per le barche piccole di solito il migliore è l'estintore a **polvere**;\n- **di fortuna**: sabbia, una coperta o un panno bagnato con cui copri le fiamme.\n\nSull'estintore è scritto per quali tipi di incendio è adatto e fino a quando è valido. Quando la scadenza è passata, porta l'estintore alla revisione.",
			},
			{
				type: "example",
				level: "B",
				title: "Come spegnere",
				markdown:
					"1. Spegni il motore e chiudi l'arrivo del carburante e del gas.\n2. Gira la barca in modo che il vento porti fiamme e fumo lontano dalle persone.\n3. Dirigi il getto dell'estintore alla **base delle fiamme**, non in cima.\n4. Se brucia il locale motore, non aprire il portello per intero, perché fai entrare aria. Spegni attraverso l'apertura per l'estinzione, se la barca ce l'ha.\n5. Se non ci riesci: indossa i giubbotti, lancia il segnale di soccorso e abbandona la barca su ordine di chi comanda (skipper, voditelj brodice).",
			},
			{
				type: "visual",
				level: "B",
				visual: "fire-wind",
				caption:
					"Gira la barca in modo che il vento porti il fumo lontano dalle persone e guarda dove va il getto.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Carburante o olio in fiamme **non si spengono con l'acqua**: l'acqua li sparge e l'incendio si allarga. Gli impianti elettrici non si spengono con l'acqua finché sono sotto tensione.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Spegni subito, prima con l'estintore portatile.",
					"Per una barca piccola di solito il migliore è l'estintore a polvere.",
					"Getto alla base delle fiamme.",
					"Carburante e corrente elettrica non si spengono con l'acqua.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-022" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-024" },
		],
		cheatSheet: [
			"Spegni subito, con l'estintore portatile.",
			"Estintori: polvere, schiuma, CO2; di fortuna sabbia e coperta.",
			"Motore spento, carburante chiuso, fiamme sottovento rispetto alle persone.",
			"Getto alla base delle fiamme; il carburante non si spegne con l'acqua.",
			"Estintore scaduto: revisione.",
		],
		source: "original",
	},
	{
		slug: "prodor-nasukavanje-sudar",
		area: "sigurnost-prva-pomoc",
		order: 6,
		title: "Via d'acqua, incaglio e collisione",
		summary:
			"Che cosa fare quando entra acqua, quando tocchi il fondo e quando ti scontri con un'altra unità.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Via d'acqua:** getta fuori l'acqua con ogni mezzo (pompa, secchio) e prova a chiudere la falla in modo provvisorio (tappo, straccio, cuscino). Controlla se sono aperte le valvole e le aperture da cui entra l'acqua.\n\nSe non riesci a salvare la barca (brodica), toglila dal canale navigabile (plovni put) e prova a **farla incagliare su un fondale adatto**, ma pensa prima di tutto alle persone.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Incaglio:** non provare subito a liberarti con la retromarcia a tutto gas, perché puoi fare più danni. Prima accerta:\n\n- com'è il fondo (sabbia, roccia);\n- quanto è grande il danno e quanta parte dello scafo poggia sul fondo;\n- se entra acqua nella barca.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Collisione:** non puoi allontanarti dal posto finché non hai accertato che le persone sull'altra unità sono al sicuro. Se la tua barca è meno danneggiata, aiuti l'altra. Si soccorrono prima le **persone**, poi i beni. È obbligatorio **scambiare i dati**.\n\nPer il salvataggio di persone **non spetta alcun compenso**. Per il salvataggio di beni spetta un **compenso equo**, al massimo fino al valore dei beni salvati.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"L'**abbandono della barca** lo ordina chi comanda (skipper, voditelj brodice), e solo dopo aver tentato tutto. Prima: tutti indossano i giubbotti, si lancia il segnale di soccorso e si prende con sé ciò che galleggia e ciò che si può portare. Segnala poi alla capitaneria (lučka kapetanija) l'incidente o il sinistro marittimo (nezgoda ili nesreća).",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Via d'acqua: getta fuori l'acqua, chiudi l'apertura.",
					"Incaglio: prima controlla il fondo, il danno e l'ingresso di acqua.",
					"Collisione: non andare via, aiuta, scambia i dati.",
					"Prima le persone, poi i beni. Per le persone non c'è compenso.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-025" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-028" },
		],
		cheatSheet: [
			"Via d'acqua: getta fuori l'acqua, chiudi la falla.",
			"Barca che affonda: toglila dal canale navigabile e falla incagliare su un fondale adatto.",
			"Incaglio: controlla il fondo, il danno e l'ingresso di acqua.",
			"Collisione: resta, aiuta, scambia i dati.",
			"Salvataggio di persone senza compenso, di beni con compenso equo.",
		],
		source: "original",
	},
	{
		slug: "prezivljavanje-u-moru",
		area: "sigurnost-prva-pomoc",
		order: 7,
		title: "Sopravvivere in mare",
		summary: "Come conservare calore ed energie se finisci in acqua.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Il mare raffredda il corpo molto più in fretta dell'aria alla stessa temperatura. In acqua devi quindi lottare per due cose: **restare a galla** e **non perdere calore**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Che cosa fare:\n\n- **indossa subito il giubbotto** e gonfialo;\n- nei primi momenti in acqua fredda respira lentamente e non farti prendere dal panico;\n- **non toglierti i vestiti**, perché anche bagnati trattengono il calore; copri la testa se puoi;\n- **non nuotare senza meta**: il movimento consuma energie e raffredda il corpo;\n- aggrappati a tutto ciò che galleggia; se la barca (brodica) galleggia, resta vicino a lei, perché è più facile da vedere;\n- assumi una posizione che conserva il calore: porta le ginocchia al petto e incrocia le braccia sul petto;\n- in gruppo ci si stringe tutti l'uno contro l'altro.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"L'ipotermia (pothlađivanje) arriva gradualmente: brividi, poi confusione e sonnolenza. Per questo il giubbotto e una richiesta di aiuto rapida contano più di tutto il resto.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Giubbotto subito addosso.",
					"I vestiti restano addosso, la testa coperta.",
					"Muoviti il meno possibile e raggomitolati; in gruppo ci si stringe tutti insieme.",
					"Resta vicino alla barca se galleggia.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-030" },
		],
		cheatSheet: [
			"Giubbotto subito.",
			"Non toglierti i vestiti, copri la testa.",
			"Non nuotare senza meta, conserva il calore.",
			"Ginocchia al petto; in gruppo ci si stringe tutti insieme.",
			"Resta vicino alla barca che galleggia.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-osnove",
		area: "sigurnost-prva-pomoc",
		order: 8,
		title: "Primo soccorso a bordo: le basi",
		summary:
			"Da dove arrivano le lesioni su una barca, che cosa deve esserci nella cassetta e quando non sostieni la prova di primo soccorso.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Prima la buona notizia: se hai la **patente di guida** (o un'altra prova di aver superato il primo soccorso), all'esame per la B **non sostieni** la prova di primo soccorso (vedi la lezione Come ottenere il certificato di competenza).\n\nSu una barca (brodica) però questa conoscenza ti serve comunque, perché i soccorsi sono lontani.",
			},
			{
				type: "table",
				level: "B",
				caption: "Fonti di lesioni a bordo",
				columns: ["Tipo", "Esempi"],
				rows: [
					["Termico", "collettore di scarico caldo del motore, incendio, sole"],
					[
						"Meccanico",
						"cadute sul ponte bagnato, urti contro le attrezzature, dita in una cima o nell'elica",
					],
					["Chimico", "acido della batteria, gas di combustione, carburante"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"La **cassetta di pronto soccorso** deve essere a bordo nelle aree di navigazione (područja plovidbe) indicate dalla lezione Dotazioni obbligatorie della barca; in I e II è un armadietto di pronto soccorso. Tienila all'asciutto e in un posto che tutti conoscono. Controlla le scadenze e reintegra ciò che hai usato.\n\nIn caso di emergenza chiama il **112** oppure, in mare, l'**MRCC al 195** e usa il canale VHF 16. Per un consulto medico via radio esiste la chiamata PAN PAN MEDICO.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"La patente di guida ti esonera dalla prova di primo soccorso.",
					"Lesioni: termiche, meccaniche, chimiche.",
					"Cassetta di pronto soccorso: all'asciutto, a portata di mano, con scadenze valide.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-032" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-033" },
		],
		cheatSheet: [
			"Patente di guida = prova di primo soccorso per l'esame.",
			"Fonti di lesioni: termiche, meccaniche, chimiche.",
			"Cassetta di pronto soccorso da IIIc in poi.",
			"Emergenza: 112, in mare 195 e VHF 16.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-postupci",
		area: "sigurnost-prva-pomoc",
		order: 9,
		title: "Primo soccorso: rianimazione, ipotermia e caldo",
		summary:
			"Le manovre più importanti quando qualcuno non respira, si raffredda troppo o è colpito dal caldo.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**La persona non reagisce.** Controlla che il posto sia sicuro, chiamala ad alta voce e scuotila con delicatezza per le spalle. Se non reagisce, chiama subito il **112** (o il 195 in mare) oppure fallo fare a un'altra persona. Poi inclinale la testa all'indietro, solleva il mento e per al massimo 10 secondi guarda, ascolta e senti se respira normalmente.\n\n- **Respira normalmente**: girala nella **posizione laterale di sicurezza** (bočni, stabilni položaj) e sorvegliala di continuo.\n- **Non respira normalmente**: inizia subito la **rianimazione cardiopolmonare (RCP)**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "first-aid-flow",
				caption: "Tocca Sì o No e segui la procedura.",
			},
			{
				type: "example",
				level: "B",
				title: "Rianimazione di una persona adulta",
				markdown:
					"1. Mani al centro del petto, gomiti tesi.\n2. **30 compressioni toraciche**, rapide e forti (circa 100 a 120 al minuto, profonde da 5 a 6 cm).\n3. **2 ventilazioni** bocca a bocca.\n4. Ripeti 30 : 2 finché non arriva aiuto o la persona non riprende a respirare.\n\nIn caso di annegamento dai prima **5 ventilazioni**, poi continua con 30 : 2. Se c'è un defibrillatore automatico esterno (DAE, in inglese AED) vicino, accendilo e segui le istruzioni vocali.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Ipotermia (pothlađenost):** allontana la persona dal vento e dall'acqua, con cautela e senza movimenti bruschi. Togli i vestiti bagnati, avvolgila in coperte o in un telo termico e copri la testa. Se è cosciente e riesce a deglutire, dalle una bevanda calda e zuccherata.\n\n**Congelamento:** riscalda lentamente, non strofinare la pelle e non avvicinarla a un fuoco forte.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Caldo:** in caso di colpo di sole e colpo di calore chiama subito il 112 (in mare anche il 195). Sposta la persona all'ombra e raffreddala con asciugamani bagnati o acqua di mare sulla pelle finché arriva aiuto.\n\n**Ustioni:** raffreddale a lungo con acqua da tiepida a fredda, non con il ghiaccio, e copri con garza pulita. **Acido della batteria** sulla pelle o negli occhi: sciacqua con molta acqua.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A una persona in ipotermia non dare alcol e non strofinarle braccia e gambe. Questo è un riassunto di ciò che ti serve per l'esame.",
			},
			{
				type: "remember",
				level: "B",
				title: "Ricorda",
				items: [
					"Non reagisce ma respira: posizione laterale di sicurezza.",
					"Non respira: 112 e rianimazione con 30 compressioni : 2 ventilazioni.",
					"Annegamento: prima 5 ventilazioni.",
					"Ipotermia: all'asciutto, al caldo, niente alcol e niente strofinamenti.",
					"Caldo: ombra, raffreddamento, liquidi.",
				],
			},
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-034" },
			{ type: "check", level: "B", questionId: "sigurnost-prva-pomoc-036" },
		],
		cheatSheet: [
			"Non respira normalmente: 112 e 30 compressioni : 2 ventilazioni.",
			"Annegamento: prima 5 ventilazioni.",
			"Respira ma è priva di sensi: posizione laterale di sicurezza.",
			"Ipotermia: togli il bagnato, avvolgi, niente alcol.",
			"Colpo di calore: subito il 112, ombra, raffreddamento.",
		],
		source: "original",
	},
];

export default lessons;
