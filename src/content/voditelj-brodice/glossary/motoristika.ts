import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "ugrađeni motor",
		definition:
			"Motor smješten unutar trupa brodice, za razliku od vanbrodskog motora koji visi na krmi.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "vanbrodski motor",
		aka: ["izvanbrodski motor"],
		definition:
			"Motor koji visi na krmi brodice, izvan trupa. Mali se pale povlačenjem užeta ili elektropokretačem.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "benzinski motor",
		aka: ["Otto motor", "ottomotor"],
		definition:
			"Motor koji smjesu zraka i goriva pali iskrom svjećice blizu gornje mrtve točke. Smjesu miješa rasplinjač ili ubrizgavanje.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "dizelski motor",
		aka: ["dizel"],
		definition:
			"Motor u kojem klip sabije čisti zrak, a ubrizgano gorivo se samo zapali. Nema svjećicu ni rasplinjač.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "četverotaktni motor",
		definition:
			"Motor koji ciklus obavi u četiri takta: usis, kompresija, ekspanzija i ispuh. Koljenasto vratilo pritom napravi dva okretaja, a motor ima ventile.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "dvotaktni motor",
		definition:
			"Motor koji sve obavi u dva takta, dakle u jednom okretaju. Umjesto ventila ima kanale u cilindru, a benzinski se podmazuje mješavinom ulja i goriva.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "takt",
		definition:
			"Jedan stupanj u ciklusu motora. Četverotaktni motor ima usis, kompresiju, ekspanziju i ispuh, a dvotaktni sve to obavi u dva takta.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "ekspanzija",
		aka: ["radni takt"],
		definition:
			"Treći takt četverotaktnog motora: smjesa izgara i plinovi guraju klip dolje. Samo taj takt daje snagu.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "usis",
		definition:
			"Prvi takt četverotaktnog motora: klip ide dolje, usisni ventil je otvoren i ulazi smjesa, a kod dizela samo zrak.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "kompresija",
		definition:
			"Drugi takt četverotaktnog motora: oba ventila su zatvorena, a klip ide gore i sabija smjesu, kod dizela čisti zrak.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "ispuh",
		definition:
			"Četvrti takt četverotaktnog motora: ispušni ventil se otvara, a klip ide gore i izbacuje plinove.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "samozapaljenje",
		definition:
			"Način paljenja dizela: ubrizgano gorivo se samo zapali u zraku koji je kompresijom jako zagrijan, oko 700 °C. Zato dizel ne treba svjećicu.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "svjećica",
		definition:
			"Dio benzinskog motora koji iskrom pali smjesu blizu gornje mrtve točke. Dizel je nema. Ako motor ne pali, provjeri nije li zauljena.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "rasplinjač",
		aka: ["karburator"],
		definition:
			"Dio benzinskog motora koji miješa zrak i gorivo u smjesu. Dizelski motor ga nema.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "rasprskač",
		aka: ["brizgaljka"],
		definition:
			"Dio dizela kroz koji pumpa ubrizgava gorivo u cilindar kao sitnu maglu. Dizel nema svjećicu, gorivo se samo zapali u vrućem zraku.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "karter",
		definition:
			"Prostor na dnu četverotaktnog motora u kojem stoji ulje, a uljna pumpa ga tjera kroz kanale. Razinu ulja provjeravaš mjernom šipkom.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "mjerna šipka",
		definition:
			"Šipka kojom provjeravaš razinu ulja u karteru četverotaktnog motora. Razinu ulja provjeri prije paljenja.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "podmazivanje",
		definition:
			"Ulje smanjuje trenje među pokretnim dijelovima i odvodi dio topline. Dvotaktni benzinski se maže mješavinom, a četverotaktni uljem iz kartera.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "mješavina",
		aka: ["mješavina ulja i goriva"],
		definition:
			"Gorivo pomiješano s uljem kojim se podmazuje dvotaktni benzinski motor. Omjer ovisi o motoru.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "hlađenje",
		definition:
			"Odvođenje topline iz motora na tri načina: zrakom, morskom vodom izravno ili slatkom vodom preko hladnjaka. Bez hlađenja se motor pregrije.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "zračno hlađenje",
		definition:
			"Hlađenje u kojem ventilator i rebra na motoru odvode toplinu. Provjeri da je ventilator slobodan.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "izravno vodeno hlađenje",
		aka: ["vodeno izravno hlađenje"],
		definition:
			"Morska voda prolazi kroz motor i izlazi van. Jeftinije je i češće od neizravnog, ali motor nije zaštićen od soli.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "neizravno vodeno hlađenje",
		aka: ["vodeno neizravno hlađenje"],
		definition:
			"Slatka voda kruži kroz motor, a nju u hladnjaku hladi morska voda. Motor je zaštićen od soli.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "usis morske vode",
		definition:
			"Otvor u trupu kroz koji morska voda ulazi za hlađenje. Ako se začepi vrećicom ili algama, temperatura raste i nema kontrolnog mlaza.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "ventil morske vode",
		definition:
			"Ventil na trupu kroz koji ulazi morska voda za hlađenje. Otvori ga prije paljenja, a nakon gašenja ga je preporučljivo zatvoriti.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "impeler",
		definition:
			"Gumeno kolo pumpe za rashladnu vodu. Kad se istroši, temperatura raste i nema kontrolnog mlaza, pa ugasi motor i provjeri usis i impeler.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "hladnjak",
		aka: ["izmjenjivač topline"],
		definition:
			"Dio neizravnog hlađenja u kojem morska voda hladi slatku vodu koja kruži kroz motor.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "kontrolni mlaz",
		definition:
			"Mlaz vode sa strane vanbrodskog motora koji pokazuje da pumpa tjera vodu kroz motor. Ako ga nema, smanji gas i provjeri usis. Prati i temperaturu, jer se motor može pregrijati i uz mlaz.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "manometar",
		aka: ["mjerač tlaka ulja"],
		definition:
			"Instrument koji pokazuje tlak ulja u motoru. Ako tlak ulja naglo padne, odmah ugasi motor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "termometar",
		definition:
			"Instrument koji mjeri temperaturu. Na motoru pokazuje temperaturu rashladne tekućine (i ulja), a u meteorologiji temperaturu zraka u °C.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "brojač okretaja",
		definition:
			"Instrument na ploči koji pokazuje broj okretaja motora u minuti. Dok se motor ne zagrije, ne vozi na velikom broju okretaja.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "nivokaz goriva",
		definition:
			"Instrument koji pokazuje koliko goriva ima u spremniku. Isplovi s dovoljno goriva i rezervom.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "voltmetar",
		definition:
			"Instrument koji pokazuje napon akumulatora i punjenja. Akumulator sa šest ćelija daje 12 V.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "ampermetar",
		definition:
			"Instrument koji pokazuje jakost struje punjenja ili potrošnje akumulatora.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "ler",
		aka: ["neutralni položaj"],
		definition:
			"Neutralni položaj ručice mjenjača, u kojem motor ne pokreće vijak. Motor pališ u leru, a prije gašenja ga kratko pustiš da radi u leru.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "prazni hod",
		definition:
			"Spor rad motora uz smanjen gas. Pri gašenju smanji gas na prazni hod, pusti motor kratko u leru, pa ga ugasi.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "gas",
		definition:
			"Ručica kojom povećavaš ili smanjuješ snagu i broj okretaja motora. Kod pregrijavanja ga prvo smanji na prazni hod.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "mjenjač",
		definition:
			"Uređaj čijom ručicom biraš smjer vožnje. Prije paljenja motora ručica mora biti u neutralnom položaju, u leru.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "zamašnjak",
		definition:
			"Teški kotač na motoru koji svojom masom ravnomjerno održava vrtnju. Kod malog dizela koji se pali ručno koristi se uz dekompresor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "dekompresor",
		definition:
			"Ručica na malom dizelu koja smanjuje kompresiju u cilindru, pa se motor lakše okreće rukom pri paljenju. Koristi se uz zamašnjak.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "elektropokretač",
		aka: ["starter"],
		definition:
			"Elektromotor koji vrti motor pri paljenju, a struju uzima iz akumulatora. Koriste ga veći motori i neki mali vanbrodski.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "pokretanje povlačenjem užeta",
		aka: ["povlačenje užeta"],
		definition:
			"Način paljenja malih vanbrodskih motora: povučeš uže pa se motor zavrti. Druga mogućnost je elektropokretač.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "sigurnosna vrpca",
		aka: ["prekidač"],
		definition:
			"Vrpca kojom se vanbrodski motor veže za tebe preko prekidača. Ako padneš, motor se ugasi. Zakači je za sebe prije paljenja.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "ventilator",
		aka: ["puhalo"],
		definition:
			"Puhalo kojim prije paljenja benzinskog motora u zatvorenom prostoru izbaciš benzinske pare. Kod zračnog hlađenja ventilator hladi motor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "benzinske pare",
		aka: ["pare goriva"],
		definition:
			"Pare benzina teže su od zraka, skupljaju se na dnu i iskra ih može zapaliti. Zato prije paljenja benzinskog motora u zatvorenom prostoru prvo provjetri prostor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "pregrijavanje",
		definition:
			"Stanje u kojem temperatura motora raste i nakon što smanjiš gas. Ugasi motor i potraži uzrok, na primjer istrošen impeler ili začepljen usis.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "akumulator",
		aka: ["baterija"],
		definition:
			"Uređaj koji daje istosmjernu struju za paljenje motora te za VHF radio i svjetla. Ćelija ima 2 V, a šest ćelija daje 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "elektrolit",
		definition:
			"Tekućina u akumulatoru, kod olovnog razrijeđena sumporna kiselina. Treba stajati oko 1 cm iznad ploča, a nagriza kožu, odjeću i trup.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "istosmjerna struja",
		aka: ["jednosmjerna struja", "DC"],
		definition:
			"Električna struja koja teče uvijek u istom smjeru, kakvu daje akumulator. Na brodici pali motor i napaja VHF radio i svjetla.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "serijski spoj",
		definition:
			"Spoj akumulatora plus na minus u kojem se zbraja napon. Dva akumulatora od 12 V i 100 Ah tako daju 24 V i 100 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "paralelni spoj",
		definition:
			"Spoj akumulatora plus na plus i minus na minus u kojem se zbrajaju kapacitet i struja. Dva akumulatora od 12 V i 100 Ah daju 12 V i 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "minus pol",
		aka: ["negativni pol"],
		definition:
			"Negativni pol akumulatora. Pri skidanju ga odspoji prvi, a pri spajanju zadnji, da ključem ne napraviš kratki spoj.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "brodske instalacije",
		definition:
			"Sve cijevi i vodovi na brodici: električni vodovi, dovod goriva, uljni vodovi, rashladna voda, pitka i sanitarna voda te cjevovodi otpadnih tankova i kaljuže.",
		lesson: "akumulator-i-instalacije",
	},
];

export default terms;
