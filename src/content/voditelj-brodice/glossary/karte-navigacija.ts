import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "pomorska karta",
		definition:
			"Slika mora odozgo s obalom, dubinama, opasnostima, svjetlima i oznakama. Hrvatske karte izdaje HHI iz Splita, u Merkatorovoj projekciji.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "mjerilo",
		definition:
			"Omjer između veličine na karti i u prirodi. Kod 1:200 000 jedan milimetar na karti je 200 m u prirodi. Manji broj iza dvotočke znači krupniju kartu.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "plan luke",
		aka: ["plan", "V pl"],
		definition:
			'Karta najkrupnijeg mjerila, npr. 1:10 000, na kojoj vidiš svaki gat i plićinu. Kratica V pl na karti znači "vidi plan": za to mjesto postoji detaljniji prikaz.',
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Oglasi za pomorce",
		aka: ["OZP"],
		definition:
			"Mjesečna publikacija HHI-ja s ispravcima karata i priručnika: novo ili ugašeno svjetlo, nove plutače, kabeli, lukobrani. Karta bez tih ispravaka nije pouzdana.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "Peljar (knjiga)",
		aka: ["Peljar Jadranskog mora"],
		definition:
			"Priručnik HHI-ja s lukama, uvalama, kanalima, sidrištima, uputama za uplovljavanje, vjetrovima, strujama i opskrbom. Vodič kroz obalu, ne karta.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "Popis svjetala i signala za maglu",
		aka: ["Popis svjetala"],
		definition:
			"Priručnik HHI-ja u kojem za svako svjetlo piše broj, pozicija, visina, boja, period, domet, sektori i signal za maglu.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Tablice morskih mijena",
		definition:
			"Priručnik HHI-ja u kojem nalaziš vrijeme i visinu plime i oseke.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Radio-služba",
		definition:
			"Priručnik HHI-ja s obalnim radio postajama, kanalima i uputama za VHF promet.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "vrsta dna",
		definition:
			"Od čega je morsko dno, npr. mulj, pijesak ili kamen. Na karti je označena slovima uz dubine. Za sidrenje su najbolji mulj i pijesak, najlošiji kamen.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "mulj",
		definition:
			"Meko, blatno morsko dno. Na hrvatskim kartama označava se slovom M. Zajedno s pijeskom najbolje je dno za sidrenje.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "pijesak",
		definition:
			"Pjeskovito dno, na hrvatskim kartama slovo P. Na međunarodnim kartama P znači valutice, a pijesak je S. Uz mulj najbolje je dno za sidrenje.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "šljunak",
		definition:
			"Dno od sitnog, zaobljenog kamenja. Na hrvatskim kartama označava se slovom Š.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "kamen",
		definition:
			"Kameno dno, na karti slovo K. Od svih vrsta dna najlošije je za sidrenje.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "školjke",
		definition:
			"Dno prekriveno školjkama. Na hrvatskim kartama označava se slovima Šk uz dubinu.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "hrid",
		definition:
			"Stijena koja strši iz mora. Na karti je označena slovima Hr, ali nije vrsta dna.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "opasna podvodna stijena",
		definition:
			"Stijena ispod površine, nepoznate dubine, opasna za plovidbu. Na karti je točkasti krug s križićem.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "geografska širina",
		definition:
			"Koliko si sjeverno ili južno od ekvatora, od 0° do 90°, s oznakom N ili S. Na Jadranu je uvijek N. U poziciji se piše prva.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "geografska dužina",
		definition:
			"Koliko si istočno ili zapadno od Greenwicha, od 0° do 180°, s oznakom E ili W. Na Jadranu je uvijek E. Na njezinoj skali nikad ne mjeriš udaljenost.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "nautička milja",
		aka: ["NM", "milja"],
		definition:
			"Mjera za udaljenost na moru: 1852 m, a to je jedna minuta geografske širine. Ima 10 kabela. Udaljenost čitaš na skali širine.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "kabel (mjera)",
		definition:
			"Desetina nautičke milje, oko 185 m. Ne miješaj ga s električnim ili podmorskim kabelom. Na karti udaljenost čitaš u miljama i kabelima.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "čvor",
		aka: ["kn"],
		definition:
			"Jedinica brzine: jedna nautička milja na sat. Pri 5 čvorova za 4 sata prijeđeš 20 NM. Ne miješaj ga s uzlom na užetu.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "brzina kroz vodu",
		definition:
			"Brzina brodice u odnosu na vodu oko nje. Mjeri je brzinomjer (log) po protoku vode uz trup. Ne uključuje struju.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "brzina preko dna",
		definition:
			"Brzina brodice u odnosu na morsko dno, kako je pokazuje GPS. Uključuje struju. Za vrijeme dolaska računaš s njom.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "dubinomjer",
		aka: ["ehosonder"],
		definition:
			"Uređaj koji šalje ultrazvučni impuls do dna i mjeri vrijeme jeke. Dubina je pola tog vremena puta brzina zvuka u vodi, oko 1500 m/s.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "tipka MOB",
		aka: ["MOB"],
		definition:
			"Tipka na GPS-u (ako je uređaj ima) kojom označiš poziciju gdje je osoba pala u more. Pritisneš je u manevru čovjek u moru.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "šestar",
		definition:
			"Alat s dva kraka za mjerenje udaljenosti na karti: krakove staviš na polaznu i dolaznu točku, pa razmak preneseš na skalu širine.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "dva trokuta",
		definition:
			"Dva pribora za očitavanje kursa s karte: jedan pokriva crtu kursa, drugi klizi bez okretanja dok rub ne prođe kroz središte ruže. Kut očitaš na rubu ruže.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "ruža kompasa",
		aka: ["ruža", "kompasna ruža"],
		definition:
			"Krug s kutovima od 0° do 360°, na karti i u kompasu. Na karti na njoj očitavaš kurs, a u kompasu ruža pluta i drži 0° prema kompasnom sjeveru.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "ruža vjetrova",
		definition:
			"Krug sa stranama svijeta na kojem je uz svaki smjer upisano ime vjetra koji odatle puše, npr. bura iz NE, jugo iz SE.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "kurs",
		definition:
			"Kut između smjera sjevera i pramca brodice, od 0° do 360° u smjeru kazaljke na satu. Kurs držiš na kompasu, a crtaš ga na karti.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "pravi kurs",
		aka: ["Kp"],
		definition:
			"Kurs mjeren od pravog sjevera, onaj koji crtaš na karti. Kad mu oduzmeš varijaciju, dobiješ magnetski kurs.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "magnetski kurs",
		aka: ["Km"],
		definition:
			"Kurs prema magnetskom sjeveru: pravi kurs bez varijacije. Kad mu oduzmeš devijaciju, dobiješ kompasni kurs.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "kompasni kurs",
		aka: ["Kk"],
		definition:
			"Kurs koji držiš na kompasu: magnetski kurs bez devijacije. S kompasa na kartu zbrajaš: Kp = Kk + devijacija + varijacija.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "povratni kurs",
		definition:
			"Kurs suprotnog smjera, za 180° različit od izvornog: dodaj ili oduzmi 180°. Do otoka kursom 070°, natrag kursom 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "azimut",
		definition:
			"Kut između smjera sjevera i smjera prema nekom objektu, npr. svjetioniku, od 0° do 360° u smjeru kazaljke. Mjeriš ga kompasom ili radarom.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "istovremeno opažanje",
		aka: ["istovremeni azimuti", "dva azimuta"],
		definition:
			"Određivanje pozicije: u isto vrijeme izmjeriš azimute na dva ili više objekata i ucrtaš ih kao crte od objekata. Pozicija je u sjecištu crta.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "pravilo 45° i 90°",
		aka: ["pramčani kut 45° pa 90°"],
		definition:
			"Kad je objekt prvo pod pramčanim kutom 45°, a poslije točno po boku (90°), tada je udaljenost od njega jednaka putu koji si prešao između ta dva opažanja.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "zbrojena pozicija",
		definition:
			"Pozicija koju izračunaš iz zadnje sigurne pozicije, kursa i prijeđenog puta (brzina x vrijeme). Moraš je znati izračunati kad GPS zakaže.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "procijenjena pozicija",
		definition:
			"Zbrojena pozicija ispravljena za vjetar i struju, koji brodicu zanose s kursa.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "varijacija",
		definition:
			"Pogreška kompasa koja dolazi od Zemlje: magnetski i pravi sjever nisu na istom mjestu. Iznos piše uz ružu na karti. Istočna je plus, zapadna minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "devijacija",
		definition:
			"Pogreška kompasa koja dolazi od same brodice: motor, željezo, elektrika. Mijenja se s kursom. Istočna je plus, zapadna minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "tablica devijacije",
		definition:
			"Tablica koja pokazuje devijaciju brodice na pojedinom kursu, jer se devijacija mijenja s kursom. Mobitel ili željezo uz kompas stvaraju devijaciju koju tablica ne zna.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "kotao kompasa",
		aka: ["kotao"],
		definition:
			"Posuda kompasa od nemagnetskog materijala, napunjena tekućinom (destilirana voda i alkohol), u kojoj pluta ruža s magnetskim štapićima.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "kardanski ovjes",
		definition:
			"Ovjes u kojem visi kotao kompasa, pa ruža ostaje vodoravna kad se brodica ljulja.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "pramčanica",
		definition:
			"Crtica na kotlu kompasa, ispod koje na ruži čitaš kurs koji držiš.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "zanos",
		definition:
			"Pomak brodice u stranu s kursa zbog vjetra ili struje. Vjetar ili struja s boka te zanose, u pramac usporavaju, u krmu ubrzavaju.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "smjer vjetra i struje",
		definition:
			"Vjetar se imenuje po smjeru odakle puše, a struja po smjeru kamo teče. Sjeverni vjetar dolazi sa sjevera, a sjeverna struja ide prema sjeveru.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "strane svijeta",
		aka: ["glavni smjerovi", "sjever", "istok", "jug", "zapad"],
		definition:
			"Četiri glavna smjera: sjever N (0°), istok E (90°), jug S (180°) i zapad W (270°), brojani u smjeru kazaljke. Dijele krug na četiri kvadranta.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "podmorski kabel",
		definition:
			"Kabel (struja, telefon) na morskom dnu. Na karti je vijugava ljubičastocrvena (magenta) crta. Iznad njega je zabranjeno sidrenje i koćarenje.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "podmorski cjevovod",
		definition:
			"Cijev za vodu, plin ili kanalizaciju na morskom dnu. Na karti je isprekidana magenta crta s natpisom, npr. Oil ili Gas. Iznad njega je zabranjeno sidrenje.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "znak zabrane sidrenja",
		definition:
			"Na karti prekriženo sidro u isprekidanom području. Na obali to isto znači bijela ploča s crnim sidrom naopako, tamo gdje kabel ili cjevovod ulazi u more.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "brzinomjer",
		aka: ["log"],
		definition:
			"Uređaj koji mjeri protok vode uz trup i pokazuje brzinu kroz vodu, a ne preko dna.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"Satelitski sustav (signali tridesetak satelita) koji ti daje poziciju, vrijeme i brzinu preko dna. Može zakazati, pa imaj papirnatu kartu.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "radar",
		definition:
			"Uređaj koji šalje radio valove i hvata odraz: pokazuje obalu i plovila, azimut i udaljenost, i u magli i noću. Najviše vrijedi kad je vidljivost slaba.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "elektronička karta",
		aka: ["ENC", "ECDIS"],
		definition:
			"Karta na zaslonu koja u stvarnom vremenu pokazuje tvoju poziciju. Mora se redovito ažurirati kao i papirnata, a papirnatu kartu ipak imaj uza se.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "Merkatorova projekcija",
		definition:
			"Način crtanja karte u kojem su meridijani i paralele ravne crte pod pravim kutom, pa stalni kurs crtaš kao ravnu crtu. Hrvatske pomorske karte su u njoj.",
		lesson: "pomorska-karta",
	},
];

export default terms;
