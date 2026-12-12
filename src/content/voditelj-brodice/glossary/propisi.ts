import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "plovilo",
		aka: ["plovni objekt"],
		definition:
			"Opći naziv za sve što plovi i služi za plovidbu, od čamca na vesla do broda. Brodica, jahta i brod su vrste plovila.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "brodica",
		definition:
			"Plovilo za more s najviše 12 putnika. Trup mu je dulji od 2,5 m i najviše 15 m, ili mu motori zajedno imaju više od 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "jahta",
		definition:
			"Plovilo za sport i razonodu dulje od 15 m, za dulji boravak na moru, i kad se iznajmljuje. Osim posade smije prevoziti najviše 12 putnika.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "brod",
		definition:
			"Plovilo dulje od 15 m ili ovlašteno za više od 12 putnika, npr. putnički, teretni ili ribarski brod. Brodica i jahta u propisu nisu brodovi.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "čamac",
		definition:
			"Plovilo samo za unutarnje vode, npr. rijeke i jezera, a ne za more. Pravilnik o brodicama, čamcima i jahtama uređuje i čamce.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "brodica za osobne potrebe",
		aka: ["osobna brodica"],
		definition:
			"Brodica za sport i razonodu, bez zarade. Ovlasti kategorija A i B odnose se na ovu vrstu brodice.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "brodica za gospodarske namjene",
		aka: ["gospodarska brodica"],
		definition:
			"Brodica koja služi zaradi: prijevoz putnika ili tereta, ribarska, radna ili za najam. Oznaka joj je broj pa slova luke, npr. 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "javna brodica",
		aka: ["brodica za javne namjene"],
		definition:
			"Brodica koju koristi država, npr. policija ili kapetanija. Njezina oznaka počinje s RH, npr. RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "motorno plovilo",
		definition:
			"Plovilo koje pokreće motor. Jedrilica na motor je također motorno plovilo, čak i kad su jedra podignuta.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "jedrilica",
		aka: ["jedrenjak", "plovilo pod jedrima"],
		definition:
			"Plovilo koje plovi samo na jedra. Noću nosi bočna i krmeno svjetlo, a bijelo jarbolno svjetlo nema.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "jedrilica na motor",
		aka: ["motorni jedrenjak"],
		definition:
			"Jedrilica koju tjera motor, i kad su jedra podignuta. Smatra se motornim plovilom i pali jarbolno svjetlo. Danju uz podignuta jedra ističe crni stožac vrhom dolje.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "čamac na vesla",
		aka: ["plovilo na vesla", "brodica na vesla"],
		definition:
			"Plovilo koje se pokreće veslima. Smije nositi svjetla kao jedrilica, a ako ih nema, mora imati spremnu bijelu svjetiljku da je pokaže na vrijeme.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "gliser",
		definition:
			"Brodica koju motor izdigne tako da klizi po površini mora. Njegov trup je gliserski, za razliku od deplasmanskog koji plovi kroz vodu.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "glisiranje",
		definition:
			"Vožnja u kojoj se brodica izdigne i klizi po moru. Motorne brodice i skuteri smiju samo dalje od 300 m od obale i ondje gdje to nije zabranjeno.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "skuter",
		aka: ["jet ski", "osobno plovilo na vodomlazni pogon", "vodeni skuter"],
		definition:
			"Brodica kraća od 4 m s mlaznom pumpom, na kojoj se sjedi, stoji ili kleči. Smije samo u područje plovidbe IIIc.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "pasara",
		definition:
			"Tradicijska brodica s ravno odsječenom krmom (zrcalom) i šiljastim pramcem. Česta je brodica za izlete.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "gajeta",
		definition:
			"Široka i stabilna tradicijska ribarska brodica, šiljasta i na pramcu i na krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "guc",
		definition:
			"Tradicijska brodica slična gajeti, ali uža od nje. Gajetu prepoznaješ po šiljastom pramcu i krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "leut",
		definition:
			"Tradicijska brodica šiljasta na pramcu i na krmi, a na pramcu ima istaknut kljun (rilo).",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "batana",
		definition:
			"Mala tradicijska ribarska brodica. Prepoznaješ je po ravnom dnu i ravnoj krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "tegljač",
		definition:
			"Plovilo koje vuče drugo plovilo ili objekt. Noću ima dva jarbolna svjetla u okomici, tri ako je tegalj dulji od 200 m, i žuto svjetlo za tegljenje.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "tegalj",
		definition:
			"Ono što tegljač vuče. Nosi bočna i krmeno svjetlo, a danju i dvostruki stožac ako je od krme tegljača do kraja teglja više od 200 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministarstvo mora, prometa i infrastrukture",
		aka: ["MMPI", "ministarstvo"],
		definition:
			"Državno tijelo koje donosi propise i organizira ispite. Ispit za voditelja brodice možeš polagati kod njega u Zagrebu.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "lučka kapetanija",
		aka: ["kapetanija"],
		definition:
			"Ured u osam luka (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). Upisuje i pregledava brodice, nadzire plovidbu i prima prijave nezgoda.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "ispostava",
		aka: ["ispostava lučke kapetanije"],
		definition:
			"Podružni ured lučke kapetanije. Zajedno s kapetanijom upisuje i pregledava brodice, nadzire plovidbu i prima prijave nezgoda.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "inspektor sigurnosti plovidbe",
		aka: ["inspektor kapetanije"],
		definition:
			"Službena osoba lučke kapetanije koja na moru nadzire brodice. Smije pregledati brodicu, opremu, isprave i posadu, dati rok za nedostatke i zabraniti plovidbu.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "upravitelj luke",
		aka: ["tijelo koje upravlja lukom", "lučka uprava"],
		definition:
			"Tijelo koje vodi luku, npr. lučka uprava ili koncesionar. Ono provodi red u luci, a nadzor nad redom ima lučka kapetanija.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Hrvatska služba iz Splita koja postavlja i održava plovidbene oznake na moru. Vodi i obalne radijske postaje Split radio, Rijeka radio i Dubrovnik radio.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Hrvatski hidrografski institut",
		aka: ["HHI"],
		definition:
			"Institut u Splitu koji izdaje hrvatske pomorske karte i priručnike za plovidbu.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["Hrvatska regulatorna agencija za mrežne djelatnosti"],
		definition:
			"Agencija koja izdaje dozvolu za radijsku postaju na plovilu. Dozvola vrijedi trajno, dok se plovilo ili postaja ne otpišu.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Hrvatski registar brodova",
		aka: ["HRB"],
		definition:
			"Ustanova u Splitu koja pregledava jahte i izdaje im svjedodžbu o sposobnosti za plovidbu.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Narodne novine",
		aka: ["NN", "službeni list"],
		definition:
			"Službeno glasilo Republike Hrvatske u kojem se objavljuju zakoni i pravilnici. Oznaka NN 13/20 znači broj 13 iz 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Pomorski zakonik",
		definition:
			"Glavni hrvatski zakon za more i plovidbu. Na njemu se temelje pravilnici koji razrađuju pravila za plovidbu.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama i jahtama",
		definition:
			"Stari pravilnik (NN 27/05 i izmjene). Iz njega i dalje vrijedi dio o posadi: kategorije A, B i C te uvjeti i programi ispita.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama, čamcima i jahtama",
		definition:
			"Važeći pravilnik (NN 13/20, izmjena NN 52/20) za tehnička pravila, područja plovidbe, upis, preglede i opremu. Vrijedi od 01.02.2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Pravilnik o sustavu obilježavanja plovnih putova",
		aka: [
			"Pravilnik o sustavu obilježavanja plovnih putova i objektima sigurnosti plovidbe",
		],
		definition:
			"Pravilnik (NN 39/20) koji propisuje kako se plovni putovi obilježavaju. Iz njega je npr. označavanje mostova.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "uvjerenje o osposobljenosti za voditelja brodice",
		aka: ["dozvola", "uvjerenje voditelja"],
		definition:
			"Tvoja dozvola za upravljanje brodicom. Mora biti na brodici uz upisni list, a plovidba bez njega je prekršaj.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "voditelj brodice",
		definition:
			"Osoba koja upravlja brodicom i za to ima uvjerenje kategorije A, B ili C. Kategorija određuje koju brodicu smije voziti i dokle.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "ispit za voditelja brodice",
		definition:
			"Usmeni ispit pred tročlanim povjerenstvom: za A jedan predmet, za B pet predmeta. Vožnje brodicom na ispitu nema.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "povjerenstvo",
		aka: ["ispitno povjerenstvo"],
		definition:
			"Tročlana skupina koja te ispituje na usmenom ispitu. Rezultat ti kaže odmah nakon ispita.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "zadovoljio",
		aka: ["nije zadovoljio"],
		definition:
			'Ocjena za predmet na ispitu: "zadovoljio" ili "nije zadovoljio". Ispit je položen samo kad su zadovoljeni svi predmeti.',
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "upisni list brodice",
		aka: ["upisni list"],
		definition:
			"Osobna iskaznica brodice: u njoj su namjena, duljina, motor, najveći broj osoba i područje plovidbe. Mora biti na brodici u plovidbi.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "upis brodice",
		aka: ["upisnik brodica", "upis"],
		definition:
			"Unošenje brodice u upisnik kod kapetanije. Obavezan je za brodicu dulju od 2,5 m ili s motorom jačim od 5 kW kad vlasnik živi ili ima sjedište u Hrvatskoj.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "luka upisa",
		definition:
			"Luka u kojoj je brodica upisana. Njezina slova čine dio oznake brodice, npr. ST u oznaci ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["nacionalni identifikacijski broj brodice"],
		definition:
			"Nacionalni identifikacijski broj brodice. Dio je oznake brodice, npr. 123456 u oznaci ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "oznaka brodice",
		definition:
			"Slova luke upisa i NIB. Osobna brodica ima ST 123456, gospodarska 123456 ST, a javna RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "polica obveznog osiguranja od odgovornosti",
		aka: ["osiguranje od odgovornosti"],
		definition:
			"Osiguranje koje mora imati brodica s motorom jačim od 15 kW. Pokriva štetu koju brodicom napraviš drugima.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "područje plovidbe",
		definition:
			"Dio mora u kojem smiješ ploviti, mjeren od najbliže obale: I sva mora, II do 20 NM, III do 12 NM, IIIa do 6 NM, IIIb do 3 NM, IIIc do 1 NM, IV luke i zaljevi.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "unutarnje morske vode",
		definition:
			"Luke, zaljevi i more između crte niske vode i ravne polazne crte. Ondje Hrvatska ima suverenitet.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "teritorijalno more",
		definition:
			"Pojas mora širok 12 NM od polazne crte. Hrvatska ima suverenitet, a strana plovila smiju kroz njega neškodljivim prolaskom.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "bruto tonaža",
		aka: ["BT"],
		definition:
			"Zapremnina plovila izmjerena baždarenjem. Nema mjerne jedinice, pa se piše samo kao broj.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "osnovni pregled",
		definition:
			"Pregled na suhom prije upisa brodice u upisnik. Njime kapetanija utvrđuje je li brodica sposobna za plovidbu.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "redovni pregled",
		definition:
			"Pregled u propisanim razmacima. Do 20 godina starosti: gospodarske i javne brodice svake 2 godine, osobne dulje od 7 m ili jače od 15 kW s npr. zahodom ili plinskom kuhinjom svakih 5.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "izvanredni pregled",
		definition:
			"Pregled izvan roka: nakon nesreće, većeg popravka, preinake ili prelaska na gospodarsku namjenu i kad postoji sumnja u sigurnost. Nakon nesreće ide prije nastavka plovidbe.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "kategorija voditelja brodice",
		aka: ["kategorija A", "kategorija B", "kategorija C"],
		definition:
			"Razina ovlasti. A: od 15 godina, brodica do 7 m i 15 kW, IIIa do IV. B: od 16 godina, područja III i IV, jahte do 18 m. C: od 18 godina, i dalje od 12 NM.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "putnik",
		definition:
			"Svaka osoba na plovilu osim djece mlađe od jedne godine i ljudi koji na njemu rade. Brodica smije prevoziti najviše 12 putnika.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "gospodarski pojas",
		aka: ["ZERP"],
		definition:
			"More od vanjske granice teritorijalnog mora prema pučini. Hrvatska ondje ima suverena prava i jurisdikciju, ali ne suverenitet.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "epikontinentalni pojas",
		definition:
			"Morsko dno i podzemlje izvan teritorijalnog mora. Hrvatska ondje ima suverena prava i jurisdikciju.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "neškodljivi prolazak",
		definition:
			"Pravo stranog plovila da najkraćim putem, bez prekida i odgode, prođe hrvatskim teritorijalnim morem. Stati smije samo zbog redovite plovidbe, nevolje, više sile ili pomoći drugima.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Pravilnik o sigurnosti pomorske plovidbe",
		definition:
			"Pravilnik (NN 52/25, izmijenjen u NN 40/26) o plovidbi u hrvatskom moru. Iz njega su udaljenosti od obale, brzina do 8 čvorova i pravila za ronioce.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Pravilnik o redu u lukama",
		aka: [
			"Pravilnik o uvjetima i načinu održavanja reda u lukama i na ostalim dijelovima unutarnjih morskih voda i teritorijalnog mora Republike Hrvatske",
		],
		definition:
			"Pravilnik (NN 72/21) koji propisuje što je u luci zabranjeno, npr. kupanje, ronjenje, vatra i vezivanje za plovidbene oznake.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "projektna kategorija",
		definition:
			"Oznaka gradnje plovila (A, B, C, D), a ne tvoja dozvola. D smije samo u područje IV, a C najdalje u područje III. Ograničenja piše upisni list.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default terms;
