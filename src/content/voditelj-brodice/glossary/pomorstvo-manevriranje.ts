import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "lijevi bok",
		aka: ["lijeva strana"],
		definition:
			"Lijeva strana brodice kad gledaš prema pramcu. Na toj strani je crveno bočno svjetlo.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "desni bok",
		aka: ["desna strana"],
		definition:
			"Desna strana brodice kad gledaš prema pramcu. Na toj strani je zeleno bočno svjetlo.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "pramac",
		definition:
			"Prednji dio brodice. Pri pristajanju prilaziš po mogućnosti pramcem u vjetar, a val primaš koso u pramac.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "krma",
		definition:
			"Stražnji dio brodice. Krmeno svjetlo je bijelo i svijetli prema natrag, a krmeni konop drži krmu uz obalu.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "bok",
		definition:
			"Lijeva ili desna strana trupa između pramca i krme. Brodica se veže bokom uz obalu, a val u bok je najopasniji.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "poprečnica",
		definition:
			"Zamišljena crta okomita na uzdužnicu plovila, točno na boku. Bočna svjetla svijetle do 22,5° iza nje, a pretječe se tek iz smjera više od 22,5° iza nje.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "iza poprečnice",
		definition:
			"Sve što je više prema krmi od poprečnice plovila. Tko prilazi iz smjera više od 22,5° iza poprečnice, pretječe i uklanja se, a noću vidi samo krmeno svjetlo.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "uzdužnica",
		aka: ["središnjica", "uzdužna središnjica"],
		definition:
			"Zamišljena crta od pramca do krme kroz sredinu plovila. Poprečnica je crta okomita na nju.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "gaz",
		definition:
			"Koliko je brodica uronjena: udaljenost od kobilice do vodene linije.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "duljina trupa",
		definition:
			"Udaljenost od krajnje pramčane do krajnje krmene točke trupa, bez kormila, kosnika i krmenih platformi.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "širina",
		definition:
			"Najveća udaljenost između bokova brodice. Uz duljinu, visinu i gaz to je jedna od četiriju glavnih dimenzija.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "kormilo",
		definition:
			"Dio kojim upravljaš smjerom brodice. Djeluje jer voda struji preko njega, a pri vožnji krmom gotovo ne djeluje. Klasično se zakreće do oko 35° na svaku stranu.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "vijak",
		aka: ["propeler"],
		definition:
			"Okretni dio koji gura brodicu. Pri vožnji naprijed njegov mlaz udara u kormilo. Kad netko padne u more, u prvim je sekundama upravo on najveća opasnost.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "desnokretni vijak",
		definition:
			"Vijak koji se pri vožnji naprijed vrti udesno. Kad s njim voziš krmom, krma se zanosi ulijevo, a lijevokretni vijak je zanosi udesno.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "izboj krme",
		definition:
			"Zanošenje krme u stranu pri vožnji krmom, zbog vijka. Desnokretni vijak zanosi krmu ulijevo, pa je s njim lakše pristati lijevim bokom.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "pramčani potiskivač",
		aka: ["bow thruster"],
		definition:
			"Mali vijak u pramcu koji gura pramac ulijevo ili udesno. Imaju ga neke brodice.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "bokobran",
		aka: ["fender"],
		definition:
			"Naprava koja visi uz bok i ublažava dodir s obalom ili drugim plovilom. Prije pristajanja objesi je na stranu kojom pristaješ.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "konop",
		aka: ["uže"],
		definition:
			"Debelo uže kojim vežeš brodicu, sidriš se, tegliš i spašavaš. Danas su gotovo svi od umjetnih vlakana; čuvaj ih od sunca i oštrih rubova.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "bitva",
		definition:
			"Čvrst stup na pramcu, krmi ili obali za koji vežeš konop. Pašnjakom se brodica veže na bitvu.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "kaljuža",
		aka: ["sintina"],
		definition:
			"Najniži dio trupa u kojem se skuplja voda. Zauljenu vodu iz kaljuže ne pumpaj u more: upij ulje upijačem i predaj ga u luci.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "zrcalo",
		definition:
			"Ravno odsječena krma plovila. Pasara ga ima, a gajeta i leut imaju šiljastu krmu.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "teretna vodena linija",
		definition:
			"Crta ucrtana na oba boka gospodarskih brodica. Ako je pod vodom, brodica je prekrcana.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "stabilnost",
		definition:
			"Sposobnost brodice da se sama vrati u uspravan položaj kad je val, vjetar ili nagli zaokret nagne. Ljudi na jednoj strani najveći su neprijatelj stabilnosti male brodice.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "vanjske sile",
		definition:
			"Sile na koje ne utječeš: vjetar, struja, valovi i plitko more. Koristi ih kad ti pomažu, a umanji kad ti smetaju.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "unutarnje sile",
		definition:
			"Sile kojima upravljaš kad manevriraš: vijak, kormilo, sidro i konopi.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "uzao",
		aka: ["uzlovi"],
		definition:
			"Način vezanja konopa. Dobar pomorski uzao drži pod opterećenjem, a lako se odveže kad ga rasteretiš.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "pašnjak",
		definition:
			"Čvrsta omča na kraju konopa koja se ne steže. Služi za vez na bitvu i za spašavanje osobe, a na ispitu se najčešće traži.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "muški uzao",
		definition:
			"Uzao koji spaja dva konopa iste debljine. Vežeš ga tako da desni kraj ide preko lijevog, pa lijevi preko desnog.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "ženski uzao",
		definition:
			"Pogrešno vezan muški uzao: oba puta isti kraj prebaciš na istu stranu. Lako popusti, pa ga izbjegavaj.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "zastavni uzao",
		definition:
			"Uzao koji spaja dva konopa različite debljine ili konop s omčom zastave. Zavoj praviš na debljem konopu, a tanji ga obavija.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "vrzni uzao",
		definition:
			"Brzi vez konopa za stup, ogradu ili bitvu; njime vješaš i bokobrane. Kad se opterećenje stalno mijenja, može skliznuti, pa ga za duži vez osiguraj polu-uzlom.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "sidreni uzao",
		definition:
			"Uzao kojim vežeš konop za kolut sidra ili škopac lanca. Drži i kad konop stalno vuče i popušta; ima dva zavoja i dva polu-uzla.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "osmica",
		definition:
			"Uzao na samom kraju konopa koji ga zadeblja, pa kraj ne može proći kroz koloturnik, rupu ili ušicu.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "plutačni uzao",
		definition:
			"Uzao kojim se konop veže za prsten plutače. Vježbaj ga uz najčešće ispitne uzlove: pašnjak, muški, vrzni i zastavni.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "polu-uzao",
		definition:
			"Kraj konopa obiđe stojeći dio i prođe kroz petlju koju je sam napravio. Jedan polu-uzao osigurava vrzni uzao, a sidreni uzao ima dva.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "slobodni kraj",
		definition: "Kraj konopa kojim vežeš uzao. Ostatak konopa je stojeći dio.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "stojeći dio",
		definition:
			"Ostatak konopa uz slobodni kraj. Na njemu, na primjer, praviš malu petlju kad vežeš pašnjak.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "omča",
		aka: ["petlja"],
		definition:
			"Zatvorena petlja na konopu. Pašnjak daje čvrstu omču koja se ne steže.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "konop za vez",
		aka: ["uže za vez"],
		definition:
			"Konop kojim se brodica veže uz obalu ili drugo plovilo. Pravilnik traži najmanje tri, svaki dug kao brodica, a ne kraći od 5 m.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "pramčani konop",
		definition:
			"Konop za vez bokom koji drži pramac uz obalu. Uz krmeni konop i špring čini tri konopa za vez bokom.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "krmeni konop",
		definition:
			"Konop za vez bokom koji drži krmu uz obalu. Uz pramčani konop i špring čini tri konopa za vez bokom.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "špring",
		definition:
			"Konop za vez bokom koji sprječava da brodica klizi naprijed ili natrag uz obalu. Pri isplovljavanju njime možeš odmaknuti pramac ili krmu od obale.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "vez bokom",
		definition:
			"Vez u kojem brodica leži bokom uz obalu ili uz drugo plovilo. Trebaju tri konopa: pramčani, krmeni i špring.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "četverovez",
		definition:
			"Vez u kojem je krma vezana za obalu, a pramac drži sidro ili plutača (mooring). Uz istu obalu stane više plovila, pa je najčešći u našim lukama i marinama.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "mooring",
		aka: ["muring"],
		definition:
			"Plutača s konopom na koju se u četverovezu veže pramac umjesto sidra. Krma je pritom vezana za obalu.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "sidro",
		definition:
			"Naprava koja se ukopa u dno i drži brodicu na mjestu. Mora se dobro ukopati, dobro držati i lako izvući.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "sidreni lanac",
		aka: ["sidrenjak"],
		definition:
			"Lanac kojim je sidro vezano za brodicu. Po lijepom vremenu daj 3 do 4 puta više lanca od dubine, a kad puše još više.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "kolut sidra",
		aka: ["oko sidra"],
		definition:
			"Prsten na sidru za koji vežeš konop. Kod sidrenog uzla slobodni kraj provlačiš dvaput kroz njega.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "škopac",
		definition:
			"Spojni član sidrenog lanca. Za njega, kao i za kolut sidra, vežeš konop sidrenim uzlom.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "masa sidra",
		definition:
			"Najmanja masa sidra koju Pravilnik traži prema duljini trupa; za 7 m glavno sidro ima 9 kg, a pomoćno 4 kg.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "tradicionalno sidro",
		definition:
			"Sidro starijeg oblika, na primjer s prečkom. Njegova masa mora biti 25% veća nego u tablici za moderna sidra.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "Danforth",
		definition:
			"Plosnato sidro s dva široka kraka. Dobro drži u pijesku i mulju.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "Hall",
		definition:
			"Poznato sidro s pomičnim krakovima, koje se koristi na većim brodovima.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "mačak",
		definition:
			"Poznato sidro s četiri kraka, koje se koristi na malim brodicama.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "zavlačno sidro",
		aka: ["padobran"],
		definition:
			"Platnena naprava poput padobrana koju baciš s pramca kad ostaneš bez motora. Drži pramac prema valu i usporava zanošenje.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "krug zaokreta",
		definition:
			"Krug u kojem se brodica okreće oko sidra; polumjer je od sidra do krme. U njemu ne smije biti drugih plovila ni plićina.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "ukopati se",
		aka: ["sidro drži"],
		definition:
			"Kad se sidro zabije u dno tako da drži. Najbolje se ukopava u mulju i pijesku, a na kamenu ne drži ili se zaglavi.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "pramcem u vjetar",
		definition:
			"Prilaz ili stajanje s pramcem okrenutim prema vjetru ili struji. Tako lakše stojiš na mjestu i imaš kontrolu pri pristajanju.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "vožnja krmom",
		aka: ["vožnja unatrag"],
		definition:
			"Vožnja unatrag. Kormilo tada gotovo ne djeluje, a desnokretni vijak zanosi krmu ulijevo.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "cik-cak",
		aka: ["bordižanje"],
		definition:
			"Vožnja kosim kursevima koji se izmjenjuju, umjesto ravno. Rabi se kad je ulaz u luku bočno na val, da val stalno primaš koso.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "čovjek u moru",
		aka: ["MOB", "osoba u moru"],
		definition:
			"Osoba koja je pala s brodice. Kormilo odmah do kraja na stranu pada, baci kolut i ne skidaj pogled s osobe; zatim se vrati u krugu.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "Williamsonov okret",
		definition:
			"Okret kojim se veliki brodovi vraćaju na svoj trag kad je netko pao u more, jer im za običan krug treba puno prostora. Brodica radi običan okret u krugu.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["koordinirano svjetsko vrijeme"],
		definition:
			"Svjetsko vrijeme u kojem se objavljuju prognoze. Ljeti je naše vrijeme UTC plus 2 sata, a zimi UTC plus 1 sat.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "okretaji u minuti",
		aka: ["o/min", "rpm"],
		definition:
			"Broj okretaja motora u jednoj minuti, skraćeno o/min. Pokazuje ga brojač okretaja na instrumentima.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "kilovat",
		aka: ["kW"],
		definition:
			"Jedinica za snagu motora. Plovilo manje od 2,5 m ipak je brodica ako mu motori ukupno imaju više od 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "hektopaskal",
		aka: ["hPa"],
		definition:
			"Jedinica za tlak zraka. Barometar mjeri tlak u hPa, a nagli pad tlaka najavljuje pogoršanje vremena i jak vjetar.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "volt",
		aka: ["V"],
		definition:
			"Jedinica za električni napon. Ćelija akumulatora ima 2 V, a šest ćelija daje 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "amper-sat",
		aka: ["Ah"],
		definition:
			"Jedinica za kapacitet akumulatora. Serijski spoj zbraja napon, a paralelni kapacitet: dva akumulatora od 12 V i 100 Ah daju 24 V i 100 Ah, odnosno 12 V i 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "megaherc",
		aka: ["MHz"],
		definition:
			"Jedinica za frekvenciju radija. Pomorski VHF radi od 156 do 174 MHz, a kanal 16 je na 156,8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "stupanj",
		aka: ["°"],
		definition:
			"Jedinica za kut, kurs i položaj na karti. Jedan stupanj ima 60 minuta, a puni krug 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "kutna minuta",
		aka: ["minuta", "'"],
		definition:
			"Šezdeseti dio stupnja. Jedna minuta širine je jedna nautička milja, 1852 m. U poziciji se piše s jednom decimalom, na primjer 43° 25,6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "stupanj Celzijev",
		aka: ["°C", "Celzijev stupanj"],
		definition:
			"Jedinica za temperaturu. Termometar mjeri temperaturu zraka u °C, a kod dizela se sabijeni zrak zagrije na oko 700 °C.",
		lesson: "elementi-vremena",
	},
];

export default terms;
