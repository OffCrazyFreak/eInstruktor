import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "motore entrobordo",
		definition:
			"Motore sistemato dentro lo scafo della barca, a differenza del fuoribordo, che è appeso a poppa.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "motore fuoribordo",
		definition:
			"Motore appeso a poppa, fuori dallo scafo. Quelli piccoli si avviano tirando una cordicella o con il motorino elettrico.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "motore a benzina",
		aka: ["motore a ciclo Otto"],
		definition:
			"Motore che accende la miscela di aria e carburante con la scintilla della candela vicino al punto morto superiore. La miscela è preparata dal carburatore o dall'iniezione.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "motore diesel",
		aka: ["diesel"],
		definition:
			"Motore in cui il pistone comprime aria pura e il gasolio iniettato si accende da solo. Non ha candela né carburatore.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "motore a quattro tempi",
		definition:
			"Motore che compie il ciclo in quattro tempi: aspirazione, compressione, espansione e scarico. L'albero motore gira due volte e il motore ha le valvole.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "motore a due tempi",
		definition:
			"Motore che fa tutto in due tempi, cioè in un solo giro. Ha luci nel cilindro invece delle valvole e, se a benzina, si lubrifica con una miscela di olio e carburante.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "tempo",
		definition:
			"Una fase del ciclo del motore. Il quattro tempi ha aspirazione, compressione, espansione e scarico, il due tempi fa tutto in due tempi.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "espansione",
		aka: ["tempo utile"],
		definition:
			"Il terzo tempo del motore a quattro tempi: la miscela brucia e i gas spingono il pistone verso il basso. Solo questo tempo produce potenza.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "aspirazione",
		definition:
			"Il primo tempo del motore a quattro tempi: il pistone scende, la valvola di aspirazione è aperta ed entra la miscela, nel diesel solo aria.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "compressione",
		definition:
			"Il secondo tempo del motore a quattro tempi: le due valvole sono chiuse e il pistone sale e comprime la miscela, nel diesel solo aria.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "scarico",
		definition:
			"Il quarto tempo del motore a quattro tempi: la valvola di scarico si apre e il pistone sale e spinge fuori i gas.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "autoaccensione",
		definition:
			"Il modo in cui si accende il diesel: il gasolio iniettato prende fuoco da solo nell'aria che la compressione ha riscaldato molto, a circa 700 °C. Per questo non serve la candela.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "candela",
		definition:
			"Parte del motore a benzina che accende la miscela con una scintilla vicino al punto morto superiore. Il diesel non ce l'ha. Se il motore non parte, controlla che non sia sporca d'olio.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "carburatore",
		definition:
			"Parte del motore a benzina che mescola aria e carburante in una miscela. Il motore diesel non ce l'ha.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "iniettore",
		definition:
			"Parte del diesel da cui la pompa inietta il gasolio nel cilindro come una nebbia sottile. Il diesel non ha la candela: il gasolio si accende da solo nell'aria calda.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "carter",
		definition:
			"Spazio sul fondo del motore a quattro tempi dove sta l'olio, che la pompa spinge nei canali. Controlli il livello dell'olio con l'astina.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "astina del livello dell'olio",
		definition:
			"L'asta con cui controlli il livello dell'olio nel carter del motore a quattro tempi. Controlla il livello prima dell'avviamento.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "lubrificazione",
		definition:
			"L'olio riduce l'attrito tra le parti in movimento e porta via un po' di calore. Il due tempi a benzina si lubrifica con una miscela, il quattro tempi con l'olio del carter.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "miscela",
		aka: ["miscela olio e benzina"],
		definition:
			"Carburante mescolato con l'olio che lubrifica il motore a due tempi a benzina. Il rapporto dipende dal motore.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "raffreddamento",
		definition:
			"Allontanamento del calore dal motore in tre modi: con l'aria, con acqua di mare in circuito aperto o con acqua dolce tramite scambiatore. Senza raffreddamento il motore si surriscalda.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "raffreddamento ad aria",
		definition:
			"Raffreddamento in cui una ventola e le alette sul motore allontanano il calore. Controlla che la ventola sia libera.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "raffreddamento a circuito aperto",
		aka: ["raffreddamento ad acqua a circuito aperto"],
		definition:
			"L'acqua di mare passa attraverso il motore ed esce. Costa meno ed è più comune di quello a circuito chiuso, ma il motore non è protetto dal sale.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "raffreddamento a circuito chiuso",
		aka: ["raffreddamento ad acqua a circuito chiuso"],
		definition:
			"L'acqua dolce circola nel motore e viene raffreddata dall'acqua di mare in uno scambiatore. Il motore è protetto dal sale.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "presa a mare",
		definition:
			"L'apertura nello scafo da cui entra l'acqua di mare per il raffreddamento. Se un sacchetto o le alghe la ostruiscono, la temperatura sale e il getto di controllo sparisce.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "valvola di presa a mare",
		definition:
			"La valvola sullo scafo da cui entra l'acqua di mare per il raffreddamento. Aprila prima dell'avviamento e, dopo lo spegnimento, è consigliabile chiuderla.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "girante",
		definition:
			"La ruota di gomma della pompa dell'acqua di raffreddamento. Quando si consuma, la temperatura sale e il getto di controllo manca: spegni il motore e controlla presa e girante.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "scambiatore di calore",
		definition:
			"La parte del raffreddamento a circuito chiuso in cui l'acqua di mare raffredda l'acqua dolce che circola nel motore.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "getto di controllo",
		aka: ["spia"],
		definition:
			"Il getto d'acqua sul fianco del fuoribordo mostra che la pompa spinge l'acqua nel motore. Se manca, riduci il gas e controlla la presa. Guarda anche la temperatura: può salire anche con il getto.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "manometro",
		aka: ["indicatore della pressione dell'olio"],
		definition:
			"Lo strumento che mostra la pressione dell'olio nel motore. Se la pressione dell'olio cala di colpo, spegni subito il motore.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "termometro",
		aka: ["indicatore di temperatura"],
		definition:
			"Strumento che misura la temperatura. Sul motore indica quella del liquido di raffreddamento (e dell'olio), in meteorologia quella dell'aria in °C.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "contagiri",
		definition:
			"Lo strumento sul pannello che mostra i giri del motore al minuto. Finché il motore non si è scaldato, non andare a regimi alti.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "indicatore del livello del carburante",
		definition:
			"Lo strumento che mostra quanto carburante c'è nel serbatoio. Esci in mare con carburante sufficiente e una riserva.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "voltmetro",
		definition:
			"Lo strumento che mostra la tensione della batteria e della carica. Una batteria con sei celle dà 12 V.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "amperometro",
		definition:
			"Lo strumento che mostra la corrente di carica o di consumo della batteria.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "folle",
		definition:
			"La posizione neutra della leva dell'invertitore, in cui il motore non fa girare l'elica. Avvii il motore in folle e prima di spegnerlo lo lasci girare un attimo in folle.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "minimo",
		aka: ["regime di minimo"],
		definition:
			"Il funzionamento lento del motore con l'acceleratore ridotto. Per spegnere, riduci al minimo, lascia girare un attimo il motore in folle e poi spegnilo.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "acceleratore",
		definition:
			"La leva con cui aumenti o riduci potenza e giri del motore. Se il motore si surriscalda, riducilo prima di tutto al minimo.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "invertitore",
		aka: ["invertitore di marcia"],
		definition:
			"Il dispositivo la cui leva serve a scegliere la direzione di marcia. Prima di avviare il motore la leva deve essere in folle.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "volano",
		definition:
			"La pesante ruota sul motore che con la sua massa lo mantiene in rotazione regolare. Nel piccolo diesel avviato a mano si usa insieme al decompressore.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "decompressore",
		definition:
			"La leva del piccolo diesel che riduce la compressione nel cilindro, così il motore si gira più facilmente a mano all'avviamento. Si usa insieme al volano.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "motorino di avviamento",
		definition:
			"Il motore elettrico che fa girare il motore all'avviamento, prendendo corrente dalla batteria. Lo usano i motori più grandi e alcuni fuoribordo piccoli.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "avviamento a strappo",
		definition:
			"Un modo di avviare i piccoli fuoribordo: tiri la cordicella e il motore gira. L'altra possibilità è il motorino elettrico.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "stacco di sicurezza",
		aka: ["cordino di sicurezza"],
		definition:
			"Il cordino che collega il fuoribordo a te tramite un interruttore. Se cadi, il motore si spegne. Aggancialo a te prima dell'avviamento.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "aspiratore",
		aka: ["ventilatore"],
		definition:
			"La ventola con cui, prima di avviare un motore a benzina in un vano chiuso, fai uscire i vapori di benzina. Nel raffreddamento ad aria una ventola raffredda il motore.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "vapori di benzina",
		definition:
			"I vapori di benzina sono più pesanti dell'aria, si raccolgono sul fondo e una scintilla può accenderli. Per questo, prima di avviare un motore a benzina in un vano chiuso, ventila il vano.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "surriscaldamento",
		definition:
			"Lo stato in cui la temperatura del motore continua a salire anche dopo aver ridotto l'acceleratore. Spegni il motore e cerca la causa, per esempio una girante consumata o una presa ostruita.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "batteria",
		aka: ["accumulatore"],
		definition:
			"L'unità che fornisce corrente continua per avviare il motore e alimentare la radio VHF e le luci. Una cella ha 2 V, sei celle danno 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "elettrolito",
		definition:
			"Il liquido della batteria, acido solforico diluito in quella al piombo. Deve stare circa 1 cm sopra le piastre e corrode pelle, vestiti e scafo.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "corrente continua",
		aka: ["DC"],
		definition:
			"Corrente elettrica che scorre sempre nella stessa direzione, come quella di una batteria. A bordo avvia il motore e alimenta la radio VHF e le luci.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "collegamento in serie",
		definition:
			"Il collegamento delle batterie positivo con negativo, in cui si somma la tensione. Due batterie da 12 V e 100 Ah danno così 24 V e 100 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "collegamento in parallelo",
		definition:
			"Il collegamento delle batterie positivo con positivo e negativo con negativo, in cui si sommano capacità e corrente. Due batterie da 12 V e 100 Ah danno 12 V e 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "polo negativo",
		definition:
			"Il polo negativo della batteria. Quando la smonti, scollegalo per primo e, quando la colleghi, collegalo per ultimo, così non fai un cortocircuito con la chiave.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "impianti di bordo",
		definition:
			"Tutti i tubi e le linee della barca: cavi elettrici, alimentazione del carburante, linee dell'olio, acqua di raffreddamento, acqua potabile e sanitaria e le tubazioni dei serbatoi di scarico e della sentina.",
		lesson: "akumulator-i-instalacije",
	},
];

export default terms;
