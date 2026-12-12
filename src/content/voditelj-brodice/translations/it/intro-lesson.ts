import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "Come ottenere il certificato di competenza",
	summary:
		"A o B, dove iscriversi, che cosa portare, quanto costa all'incirca e com'è fatto l'esame orale.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Per poter condurre una barca (brodica) in Croazia ti serve il **certificato di competenza per skipper (uvjerenje o osposobljenosti za voditelja brodice)**. La maggior parte delle persone sostiene l'esame per la categoria **A** o **B**.\n\nLa A è l'abilitazione di base per una barca piccola vicino alla costa. La B è più ampia e per la maggior parte delle persone è la scelta migliore: copre tutto ciò che copre la A e di più. Che cosa puoi fare esattamente (età, lunghezza, potenza, distanza dalla costa) lo impari nella lezione Aree di navigazione e abilitazioni delle categorie A, B e C. La materia è più ampia, ma con una buona preparazione non è molto più difficile.",
		},
		{
			type: "table",
			level: "common",
			caption: "A o B: esame, tassa, corso e validità",
			columns: ["", "Categoria A", "Categoria B"],
			rows: [
				["Esame", "1 materia: nozioni di base di navigazione", "5 materie"],
				["Tassa d'esame", "ca. 23 EUR", "ca. 58 EUR"],
				["Corso", "non obbligatorio", "non obbligatorio"],
				["Validità", "non stabilita", "non stabilita"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"La categoria C esiste, ma richiede una formazione obbligatoria presso un istituto marittimo (più nella lezione Aree di navigazione e abilitazioni delle categorie A, B e C). La categoria D per skipper non esiste, e se sei qui probabilmente non ti serve né l'una né l'altra.\n\n**Serve un corso?** Per la A e la B no: le uniche condizioni sono l'età e l'esame superato. Puoi studiare per conto tuo e iscriverti direttamente all'esame.\n\nÈ stata annunciata una riforma (una parte dell'esame al computer e lezioni pratiche obbligatorie per la B, prevista per il 2027), ma finché non viene adottata vale quello che stai leggendo.",
		},
		{
			type: "warning",
			level: "common",
			markdown:
				"**I prezzi sono indicativi:** esame A ca. 23 EUR, esame B ca. 58 EUR, corso di preparazione (se lo vuoi) da 150 a 350 EUR circa. Gli importi possono cambiare, soprattutto quando arriveranno le nuove regole annunciate.\n\nNon pagare a caso: **il numero di riferimento del pagamento (poziv na broj) cambia da ufficio a ufficio**, e importo e dati per il pagamento te li comunica l'ufficio insieme alla data.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**La procedura in 8 passi**\n\n1. **Scegli la categoria.** Se non ti è chiaro quale ti serve, scegli la B.\n2. **Scegli dove sostenere l'esame:** il Ministero croato del Mare, dei Trasporti e delle Infrastrutture (Ministarstvo mora, prometa i infrastrukture) a Zagreb (Zagabria), e-mail voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 o 01 6169 250, oppure una capitaneria di porto (lučka kapetanija) sulla costa: Pula (Pola), Rijeka (Fiume), Senj (Segna), Zadar (Zara), Šibenik (Sebenico), Split (Spalato), Ploče o Dubrovnik (Ragusa).\n3. **Invia una richiesta di data** (il modello è qui sotto). Le date non sono le stesse in tutte le città.\n4. **Prepara i documenti** (l'elenco è qui sotto).\n5. **Paga la tassa** solo quando hai ricevuto dall'ufficio il modulo e i dati per il pagamento.\n6. **Studia la materia:** fai le lezioni, le domande e la simulazione d'esame nell'app.\n7. **Presentati all'esame** all'ora concordata, con la carta d'identità. L'ufficio ti comunica luogo e ora in anticipo.\n8. **Risultato:** la commissione te lo comunica subito dopo l'esame, e il certificato (in croato e in inglese) lo ritiri in ufficio.",
		},
		{
			type: "example",
			level: "common",
			title: "Modello di e-mail per l'iscrizione",
			markdown:
				"**Oggetto:** Iscrizione all'esame per skipper (voditelj brodice) di categoria B\n\nBuongiorno,\n\nvorrei iscrivermi all'esame per skipper (voditelj brodice) di categoria B.\n\nChiedo informazioni sulle prime date libere, sui documenti necessari e sui dati per il pagamento della tassa.\n\nCordiali saluti\nNome e cognome\nNumero di cellulare",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Se non parli croato, scrivi in inglese e chiedi nel messaggio in quale lingua puoi sostenere l'esame.",
		},
		{
			type: "remember",
			level: "common",
			title: "Documenti che di solito vengono richiesti",
			items: [
				"Domanda di ammissione all'esame compilata (il modulo te lo invia l'ufficio)",
				"Copia della carta d'identità",
				"Copia della patente di guida, come prova del primo soccorso superato (se non ce l'hai, l'ufficio ti dice che cos'altro accetta)",
				"Due fotografie 3 x 3,5 cm",
				"Ricevuta del pagamento della tassa",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Com'è fatto l'esame?** L'esame è **orale**, davanti a una **commissione di tre persone**. Per la A sostieni una materia (nozioni di base di navigazione), per la B cinque: navigazione marittima; motori; marineria, normativa e meteorologia; manovre, sicurezza e primo soccorso; radiotelefonia. Spesso ricevi un breve compito sulla carta (rotta, distanza, posizione) e fai un nodo. Non c'è nessuna prova in barca.\n\nPer ogni materia ricevi la valutazione «superata» o «non superata», e l'esame è superato solo quando lo sono tutte le materie. Non esiste un elenco ufficiale di domande né un numero stabilito: chi ha fatto l'esame racconta da sei o sette fino a una trentina di domande, e l'esame dura, attese comprese, da una quindicina di minuti a un'ora. La commissione apprezza quando spieghi una situazione con parole tue. Se non lo superi, ti iscrivi a una nuova data e di regola paghi di nuovo la tassa. Sostenere l'esame in una lingua straniera dipende dall'ufficio e dalla data, quindi mettiti d'accordo in anticipo.\n\n*Ultima verifica: 23/11/2026.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Per la maggior parte delle persone la scelta migliore è la categoria B; le abilitazioni A, B e C sono nella lezione Aree di navigazione e abilitazioni delle categorie A, B e C.",
		"Il corso non è obbligatorio per la A e la B.",
		"Iscrizione: il Ministero a Zagreb o una capitaneria di porto.",
		"Documenti: domanda, copia della carta d'identità, due fotografie, ricevuta del pagamento e, se ce l'hai, copia della patente di guida.",
		"Tassa ca. 23 EUR (A) e ca. 58 EUR (B); il numero di riferimento del pagamento è quello del modulo dell'ufficio.",
		"L'esame è orale, davanti a una commissione di tre persone.",
	],
	source: "original",
};

export default lesson;
