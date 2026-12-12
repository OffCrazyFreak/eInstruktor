import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "tramontana",
		definition:
			"Vento freddo che soffia da nord (N), simile alla bora. Come ogni vento dell'Adriatico, prende il nome dalla direzione da cui arriva.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "bora",
		definition:
			"Vento freddo e secco da nord-est (NE) che scende dai monti verso il mare con forti raffiche. È il vento più pericoloso dell'Adriatico e arriva quasi senza preavviso.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "scirocco",
		aka: ["šilok", "široko"],
		definition:
			"Vento caldo e umido da sud-est (SE) che soffia in modo uniforme, aumenta gradualmente e porta nuvole e pioggia. Solleva onde grandi e lunghe.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "levante",
		definition:
			"Vento da est (E). Ha spesso i tratti della bora, con un ciclone può portare pioggia e a volte è un vento caldo di bel tempo.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "ostro",
		aka: ["mezzogiorno"],
		definition:
			"Vento caldo e umido da sud (S), simile allo scirocco. Prende il nome dalla direzione da cui arriva.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "libeccio",
		aka: ["garbino"],
		definition:
			"Vento da sud-ovest (SO) che arriva dal mare aperto. I porti e le baie aperti verso sud-ovest restano agitati.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "ponente",
		aka: ["pulenat"],
		definition:
			"Vento da ovest (O), raro da noi. Arriva in fretta, dura poco e può essere pericoloso.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "maestrale",
		definition:
			"Piacevole vento estivo da nord-ovest (NO) che di giorno soffia dal mare verso la costa. È più forte nel primo pomeriggio e, se regolare, indica tempo stabile e bello.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "borino",
		definition:
			"Debole vento notturno da terra che sostituisce il maestrale, perché di notte la terra si raffredda più in fretta del mare.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "nevera",
		definition:
			"Breve e violento temporale estivo che arriva all'improvviso, di solito da ovest (da NO a SO), con tuoni, rovesci e forti raffiche. È difficile prevederlo con precisione.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "cappello di nubi",
		definition:
			"Nube bianca sui monti costieri, segno che sta arrivando la bora. Appena la vedi, dirigiti verso il porto o la baia sicuri più vicini.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "scala Beaufort",
		aka: ["Beaufort"],
		definition:
			"Scala della forza del vento con gradi da 0 a 12. Ogni grado è un intervallo di velocità in nodi e le previsioni per l'Adriatico la usano spesso.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "calma",
		definition:
			"Grado 0 della scala Beaufort: vento sotto 1 nodo, quindi quasi assenza di vento. Il grado successivo è la bava di vento.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "bava di vento",
		definition:
			"Grado 1 della scala Beaufort: vento da 1 a 3 nodi. I gradi vicini sono calma e brezza leggera.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "brezza leggera",
		definition:
			"Grado 2 della scala Beaufort: vento da 4 a 6 nodi. I gradi vicini sono bava di vento e brezza tesa.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "brezza tesa",
		definition:
			"Grado 3 della scala Beaufort: vento da 7 a 10 nodi. I gradi vicini sono brezza leggera e vento moderato.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "vento moderato",
		definition:
			"Grado 4 della scala Beaufort: vento da 11 a 16 nodi. Già intorno al grado 4 compaiono creste bianche sul mare e una piccola barca aperta diventa bagnata e instabile.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "vento teso",
		definition:
			"Grado 5 della scala Beaufort: vento da 17 a 21 nodi. I gradi vicini sono vento moderato e vento fresco.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "vento fresco",
		definition:
			"Grado 6 della scala Beaufort: vento da 22 a 27 nodi. I gradi vicini sono vento teso e vento forte.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "vento forte",
		definition:
			"Grado 7 della scala Beaufort: vento da 28 a 33 nodi. I gradi vicini sono vento fresco e burrasca.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "burrasca",
		definition:
			"Grado 8 della scala Beaufort: vento da 34 a 40 nodi. I gradi vicini sono vento forte e burrasca forte.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "burrasca forte",
		definition:
			"Grado 9 della scala Beaufort: vento da 41 a 47 nodi. I gradi vicini sono burrasca e tempesta.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "tempesta",
		definition:
			"Grado 10 della scala Beaufort: vento da 48 a 55 nodi. I gradi vicini sono burrasca forte e tempesta violenta.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "tempesta violenta",
		aka: ["fortunale"],
		definition:
			"Grado 11 della scala Beaufort: vento da 56 a 63 nodi. I gradi vicini sono tempesta e uragano.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "uragano",
		definition:
			"Il grado più alto della scala Beaufort: vento da 64 nodi in su. Il grado sotto è la tempesta violenta.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "anticiclone",
		aka: ["alta pressione"],
		definition:
			"Area di alta pressione con tempo per lo più bello. Nell'emisfero nord l'aria gira in senso orario e il barometro sale quando si avvicina.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "ciclone",
		aka: ["bassa pressione", "depressione"],
		definition:
			"Area di bassa pressione con nubi, pioggia e vento. Nell'emisfero nord gira in senso antiorario e il barometro scende quando si avvicina.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "nebbia",
		definition:
			"Nube a contatto con la superficie del mare che riduce la visibilità a meno di 1 km e rende difficile la navigazione. Allora accendi le luci, rallenti e dai i segnali di nebbia.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "foschia",
		definition:
			"Leggero offuscamento dell'aria con visibilità da 1 a 10 km. Quando la visibilità scende sotto 1 km si parla già di nebbia.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "cirro",
		definition:
			"Nube sottile e alta a forma di filamenti. È una delle quattro forme base delle nubi, insieme a strato, cumulo e cumulonembo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "strato",
		definition:
			"Strato grigio di nubi che copre il cielo. È una delle quattro forme base delle nubi, insieme a cirro, cumulo e cumulonembo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "cumulo",
		definition:
			"Ammassi bianchi di nubi simili a ovatta. È una delle quattro forme base delle nubi, insieme a cirro, strato e cumulonembo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "cumulonembo",
		definition:
			"Alta nube temporalesca, scura alla base e spesso con la cima a forma di incudine. Porta tuoni, rovesci, a volte grandine e forti raffiche; è la nube della nevera.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "mare di vento",
		definition:
			"Onde create dal vento che soffia in quel momento, a differenza dell'onda lunga, che resta senza vento.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "onda lunga",
		aka: ["mare lungo"],
		definition:
			"Onde lunghe e arrotondate senza vento: ciò che resta di una tempesta o l'annuncio di una tempesta lontana.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "altezza dell'onda",
		definition:
			"Distanza verticale tra il cavo e la cresta di un'onda. Con lunghezza e periodo è una delle tre misure che descrivono un'onda.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "lunghezza dell'onda",
		definition:
			"Distanza orizzontale tra due creste. Con altezza e periodo è una delle tre misure che descrivono un'onda.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "periodo dell'onda",
		definition:
			"Tempo che passa tra due creste che superano lo stesso punto. Con altezza e lunghezza è una delle tre misure che descrivono un'onda.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "alta marea",
		aka: ["flusso"],
		definition:
			"Periodico innalzamento del livello del mare dovuto all'attrazione di Luna e Sole, con la Luna che agisce di più. Nell'Adriatico è piccola.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "bassa marea",
		aka: ["riflusso"],
		definition:
			"Periodico abbassamento del livello del mare dovuto all'attrazione di Luna e Sole. Nell'Adriatico la differenza di livello è piccola, da circa 20 a 50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "maree",
		aka: ["alta e bassa marea"],
		definition:
			"Alta e bassa marea insieme. Nell'Adriatico sono piccole e miste: di solito due alte e due basse al giorno, a volte solo una.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "corrente adriatica",
		definition:
			"Parte della corrente mediterranea. Entra dal Canale d'Otranto, risale la costa orientale verso nord-ovest e torna lungo la costa italiana, in senso antiorario.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "previsioni meteo marittime",
		aka: ["bollettino meteomarino"],
		definition:
			"Previsioni del tempo per il mare, elaborate più volte al giorno dal DHMZ a Split (Spalato), con avvisi di vento forte e maltempo. Le ascolti anche dalle stazioni radio costiere.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Servizio meteorologico e idrologico croato"],
		definition:
			"Il servizio meteorologico e idrologico di Stato croato. Elabora le previsioni meteo marittime per l'Adriatico, che trovi anche su internet a meteo.hr.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Centro meteorologico marino di Split"],
		definition:
			"Il centro meteorologico marino di Split (Spalato), parte del DHMZ. Elabora le previsioni meteo marittime per l'Adriatico più volte al giorno.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "vento",
		definition:
			"Aria che scorre da una zona di pressione più alta verso una di pressione più bassa. Senza differenza di pressione non c'è vento.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "nube",
		definition:
			"Insieme visibile di minuscole goccioline o cristalli di ghiaccio nell'aria. Le forme base sono cirro, strato, cumulo e cumulonembo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "precipitazioni",
		definition:
			"Pioggia, pioviggine, neve e grandine. Le precipitazioni riducono la visibilità: allora accendi le luci, rallenti e dai i segnali di nebbia.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "raffica",
		definition:
			"Colpo di vento forte e improvviso. La bora scende dai monti verso il mare proprio con raffiche di questo tipo.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "barometro",
		definition:
			"Strumento che misura la pressione dell'aria in hPa. A bordo osservi come cambia la pressione, perché un calo improvviso annuncia peggioramento e vento forte.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "igrometro",
		definition:
			"Strumento che misura l'umidità dell'aria, espressa in percentuale come umidità relativa.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "anemometro",
		definition:
			"Strumento che misura la velocità del vento, espressa in nodi, m/s o gradi Beaufort.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "umidità relativa",
		aka: ["umidità"],
		definition:
			"L'umidità dell'aria in percentuale, misurata con l'igrometro. Quando l'aria si raffredda e contiene la stessa quantità di vapore, sale: per questo di notte si formano rugiada e nebbia.",
		lesson: "elementi-vremena",
	},
];

export default terms;
