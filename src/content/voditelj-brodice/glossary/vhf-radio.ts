import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "radiotelefonija",
		aka: ["radio-veza", "govorna radio-veza"],
		definition:
			"Govorna veza preko radija. U Hrvatskoj je na ispitu za kategoriju B poseban predmet, jer uz kategorije B i C smiješ rukovati VHF postajom, a uz A ne smiješ.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "VHF postaja",
		aka: ["VHF uređaj", "brodska postaja", "UKV uređaj", "VHF"],
		definition:
			"Brodski radio za govornu vezu. Čine je primopredajnik, mikrotelefon, antena i izvor napajanja, obično akumulator od 12 V.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "obalna radijska postaja",
		aka: ["ORP", "Split radio", "Rijeka radio", "Dubrovnik radio"],
		definition:
			"Radijska postaja na kopnu koja neprekidno sluša kanal 16. Hrvatska ima tri, a vodi ih Plovput: Split radio, Rijeka radio i Dubrovnik radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "VHF antena",
		aka: ["antena"],
		definition:
			"Štapna antena šalje i prima u svim smjerovima. Postavi je što više, a postaju uzemlji, posebno na brodici od plastike.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "domet VHF postaje",
		aka: ["domet radija"],
		definition:
			"Udaljenost do koje VHF postaja dopire. Ovisi najviše o visini antene; za brodicu se obično navodi 20 do 30 NM.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "tipka za govor",
		aka: ["PTT", "tipka na mikrofonu"],
		definition:
			"Tipka na mikrofonu. Dok je držiš pritisnutu, govoriš i svijetli Tx; kad je pustiš, slušaš.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "squelch",
		definition:
			"Gumb koji uklanja šum. Okreni ga samo toliko da šum nestane; na maksimumu ne propušta slabe i daleke pozive, a to mogu biti baš pozivi u pogibelji.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "dual watch",
		definition:
			"Funkcija kojom u isto vrijeme slušaš kanal 16 i još jedan kanal. Tako u plovidbi pratiš i radni kanal, a ne propuštaš pozive na 16.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "snaga odašiljanja",
		aka: ["1/25 W", "snaga postaje", "L/H"],
		definition:
			"Najveća dopuštena snaga brodske postaje je 25 W, a mora moći prijeći na 1 W. Malu snagu biraj za bliske razgovore, veliku za veće udaljenosti i za pogibelj, žurnost i sigurnost.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "simpleks",
		aka: ["simplex"],
		definition:
			"Slanje i prijem na istoj frekvenciji, pa govori jedan pa drugi. Veza brod-brod je uvijek simpleks.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "dupleks",
		aka: ["duplex"],
		definition:
			"Slanje i prijem na dvije frekvencije, pa razgovaraš kao telefonom. Služi za vezu s obalnom postajom, na primjer kanal 23 Split radio.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "kanal 16",
		aka: ["156,8 MHz", "kanal pogibelji"],
		definition:
			"Međunarodni kanal (156,8 MHz) za pogibelj, sigurnost i pozivanje. Obalne postaje ga slušaju neprekidno, a poziv na njemu smije trajati najviše jednu minutu.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "kanal 70",
		aka: ["DSC kanal"],
		definition:
			"Kanal samo za digitalno pozivanje (DSC), ne za govor. Poziv u pogibelji ide preko njega, a zatim glasom govoriš MAYDAY na kanalu 16.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "radni kanal",
		aka: ["kanal za razgovor"],
		definition:
			"Kanal na kojem vodiš običan razgovor nakon poziva na kanalu 16. Promet u pogibelji ostaje na 16, osim ako postaja koja ga vodi ne odredi drukčije.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "pravilo jedne minute",
		aka: ["jedna minuta na kanalu 16"],
		definition:
			"Obično pozivanje na kanalu 16 smije trajati najviše jednu minutu, a čim se uspostavi veza, prelazi se na radni kanal. Za pogibelj to ne vrijedi.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "kanal 09",
		aka: ["kanal 9"],
		definition:
			"VHF kanal na kojem neprekidno slušaju lučke uprave, odnosno lučki operativni centar.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "kanal 10",
		aka: ["kanal lučke kapetanije"],
		definition:
			"VHF kanal lučke kapetanije, koja ga sluša neprekidno (24 h). Ispostava kapetanije sluša ga u radno vrijeme.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "kanal 12",
		aka: ["kanal peljara"],
		definition:
			"VHF kanal peljara, koji ga prate za vrijeme dežurstva. Kapetanija koristi kanal 10, a marine kanal 17.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "kanal 17",
		aka: ["kanal marina"],
		definition:
			"VHF kanal marina i lučica, koje ga slušaju neprekidno. Za poziv marini koristi malu snagu, do 1 W.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "red prvenstva poruka",
		aka: ["prvenstvo poruka", "redoslijed poruka"],
		definition:
			"Redoslijed važnosti na radiju: MAYDAY (pogibelj), PAN PAN (žurnost), SECURITE (sigurnost), a tek onda sve ostalo, rutinski razgovori.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "pozivni znak",
		aka: ["call sign"],
		definition:
			"Oznaka kojom se postaja predstavlja. Hrvatska brodica ima 9A i četiri znamenke, na primjer 9A2817 (9A znači Hrvatska), a obalne postaje 9A i početno slovo grada.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["identifikacijski broj postaje"],
		definition:
			"Devetoznamenkasti broj postaje, potreban za DSC. Kod brodske postaje prve tri znamenke označavaju državu, a za Hrvatsku su 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["digitalno selektivno pozivanje", "digitalno pozivanje"],
		definition:
			"Digitalno selektivno pozivanje: kratka digitalna poruka na kanalu 70. Uređaj šalje tvoj MMSI i, ako je spojen GPS, poziciju.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "tipka DISTRESS",
		aka: ["crvena tipka"],
		definition:
			"Crvena tipka pod poklopcem na DSC postaji. Drži je nekoliko sekundi, a odmah zatim glasom izgovori MAYDAY na kanalu 16.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "kategorije DSC poziva",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"Vrste DSC poziva: Distress (pogibelj), Urgency (žurnost), Safety (sigurnost), Routine (obični poziv) i Ship's business (brodski poslovi).",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "lažna uzbuna",
		aka: ["pogrešna uzbuna", "greškom poslana pogibelj"],
		definition:
			"DSC pogibelj poslana greškom. Prekini uzbunu na uređaju i odmah na kanalu 16 javi svim postajama svoje ime, pozivni znak i MMSI i da poništavaš uzbunu.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["svjetski pomorski sustav za pogibelj i sigurnost"],
		definition:
			"Svjetski pomorski sustav za pogibelj i sigurnost, u punoj primjeni od 01.02.1999. Povezuje satelitske i zemaljske veze da poziv u pogibelji uvijek negdje stigne.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "GMDSS područje A1",
		aka: ["područje A1", "A1"],
		definition:
			"Područje u dometu VHF obalne postaje koja neprekidno bdije na DSC-u (kanal 70). Hrvatsko more je A1, pa ti je VHF dovoljan.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "GMDSS područja A2, A3 i A4",
		aka: ["A2", "A3", "A4"],
		definition:
			"A2 je domet MF obalne postaje izvan A1. A3 je domet priznate satelitske službe koju brod ima, izvan A1 i A2. A4 je sve ostalo, najčešće polarna područja.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["mejdej"],
		definition:
			"Poziv u pogibelji. Šalješ ga samo kad su ljudi ili plovilo u neposrednoj životnoj opasnosti: tri puta MAYDAY na kanalu 16, punom snagom (25 W), svim postajama.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["mejdej rilej"],
		definition:
			"Poziv kojim javljaš pogibelj umjesto drugoga, kad plovilo u nevolji samo ne može. Šalješ ga i kad čuješ MAYDAY koji nitko ne potvrdi u oko 5 minuta.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["pan pan", "poziv žurnosti"],
		definition:
			"Poziv žurnosti: ozbiljan problem, ali bez neposredne opasnosti za život, na primjer kvar motora, gubitak vijka ili kormila. Šalje se na kanalu 16.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["liječnički savjet preko radija"],
		definition:
			"PAN PAN uz riječ MEDICO kad trebaš liječnički savjet preko radija. U pozivu opišeš osobu, njezino stanje i svoju poziciju.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["sekurite", "poziv sigurnosti"],
		definition:
			"Poziv sigurnosti: upozorenje drugima, na primjer na plutajući balvan. Najaviš ga na kanalu 16 i kažeš na kojem radnom kanalu daješ obavijest.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["silons mejdej"],
		definition:
			"Riječi kojima postaja koja vodi akciju traži tišinu na kanalu 16 dok traje pogibelj. Svi drugi pozivi su tada zabranjeni.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["silons fini"],
		definition:
			"Riječi kojima se ukida tišina na kanalu 16 kad je akcija gotova. Tek tada kanal 16 opet služi za obične pozive.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "prijem",
		aka: ["OVER"],
		definition:
			"Riječ kojom predaješ riječ drugoj strani i čekaš odgovor: tvoj red je gotov, govori druga strana. Razgovor time nije završen.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "gotovo",
		aka: ["OUT"],
		definition:
			"Riječ kojom završavaš razgovor. Dok razgovor traje, poruku završavaš s prijem (OVER), a ne s gotovo.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "ovdje",
		aka: ["THIS IS"],
		definition:
			"Riječ u pozivu iza koje triput kažeš ime brodice, pa pozivni znak (i MMSI ako ga imaš). Tako druga strana zna tko zove.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "potvrda prijema",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"Odgovor kojim potvrđuješ prijem poziva u pogibelji (RECEIVED MAYDAY), uz podatak da dolaziš u pomoć i za koliko vremena stižeš.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "radio dnevnik",
		aka: ["dnevnik postaje"],
		definition:
			"Knjiga u koju upisuješ uključivanje i isključivanje postaje, provjere rada i sve signale pogibelji, žurnosti i sigurnosti. Ovjerava je lučka kapetanija.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "dozvola za radijsku postaju",
		aka: ["dozvola za radijsku postaju na plovilu"],
		definition:
			"Isprava koju izdaje HAKOM (agencija za mrežne djelatnosti). U njoj su ime i oznaka plovila, pozivni znak, vlasnik i dopušteni kanali. Vrijedi do otpisa; novi vlasnik traži novu.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["radio-plutača", "plutača za pogibelj"],
		definition:
			"Plutajuća radio-plutača koja preko satelita (406 MHz) javlja pogibelj i poziciju. Obavezna je samo u području plovidbe I.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["radarski odzivnik"],
		definition:
			"Radarski odzivnik: na radaru spasioca pokaže niz točaka koji vodi do tebe. Tako te spasioci lakše pronađu.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "međunarodna abeceda za sricanje",
		aka: [
			"tablica sricanja",
			"fonetska abeceda",
			"ITU tablica",
			"NATO abeceda",
		],
		definition:
			"Tablica riječi za slova i brojke (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...) kojom sričeš kad je veza loša ili je riječ teška. Sriči samo po njoj.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "kvačica",
		aka: ["dijakritik"],
		definition:
			"Znak iznad ili kroz slovo (Č, Ć, Đ, Š, Ž). Tablica sricanja ih nema, pa sričeš osnovno slovo i po potrebi kažeš da ima kvačicu.",
		lesson: "sricanje",
	},
];

export default terms;
