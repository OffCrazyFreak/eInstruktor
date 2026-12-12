import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "navigacijsko svjetlo",
		aka: ["svjetla plovila"],
		definition:
			"Svjetlo kojim plovilo noću pokazuje što je i kamo ide. Pali se od zalaska do izlaska sunca, a danju kad je vidljivost slaba, na primjer u magli.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "jarbolno svjetlo",
		definition:
			"Bijelo svjetlo na jarbolu koje svijetli naprijed i na obje strane, do malo iza poprečnice (225°). Ima ga motorno plovilo, a jedrilica pod jedrima nema.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "bočno svjetlo",
		aka: ["bočna svjetla"],
		definition:
			"Zeleno svjetlo na desnoj i crveno na lijevoj strani, svako 112,5° od pramca do malo iza poprečnice. Ako vidiš oba zajedno, plovilo ide ravno prema tebi.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "krmeno svjetlo",
		definition:
			"Bijelo svjetlo koje svijetli prema natrag (135°). Ako vidiš samo njega, gledaš plovilo straga: ono se udaljava ili ga ti sustižeš.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "svjetlo za tegljenje",
		aka: ["žuto svjetlo za tegljenje"],
		definition:
			"Žuto svjetlo iznad krmenog koje svijetli prema natrag (135°). Pokazuje da plovilo nešto tegli.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "kružno svjetlo",
		definition:
			"Svjetlo koje svijetli na sve strane (360°), bijelo, crveno, zeleno ili žuto. Okomiti niz kružnih svjetala pokazuje što plovilo radi.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "bljeskajuće svjetlo",
		definition:
			"Svjetlo koje bljeska 120 ili više puta u minuti. Lebdjelica iznad vode uz svjetla motornog plovila pali žuto bljeskajuće kružno svjetlo.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "trobojna svjetiljka",
		definition:
			"Jedna svjetiljka na vrhu jarbola koja spaja bočna i krmeno svjetlo. Smije je imati jedrilica kraća od 20 m, a dok gori, druga bočna i krmeno ne smiju gorjeti.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "svjetlo sidrenja",
		aka: ["sidreno svjetlo"],
		definition:
			"Bijelo kružno svjetlo plovila na sidru, naprijed. Od 50 m dužine ima još jedno bijelo straga, niže. Nasukano plovilo ga pali uz dva crvena svjetla.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "smanjena vidljivost",
		aka: ["slaba vidljivost"],
		definition:
			"Stanje kad se plovila slabo vide zbog magle, jake kiše ili snijega. Pale se svjetla i daju zvučni signali za maglu. Dok se plovila međusobno ne vide, nijedno nema prednost.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "u plovidbi",
		definition:
			"Plovilo je u plovidbi kad nije usidreno, privezano uz obalu ni nasukano. Može se kretati ili mirovati u vodi.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "kretanje kroz vodu",
		definition:
			"Plovilo se stvarno miče kroz vodu. Takvo plovilo uz posebna kružna svjetla pali i obična (bočna, krmeno), a u magli daje drukčiji signal nego kad stoji.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "ribarsko plovilo",
		aka: ["ribar"],
		definition:
			"Plovilo u ribolovu s priborom koji mu ograničava manevriranje (ne i povlačni povraz). Noću crveno iznad bijelog (koćar zeleno iznad bijelog), danju dva stošca spojena vrhovima. Motorna plovila i jedrilice mu se uklanjaju.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "koćar",
		definition:
			"Ribarsko plovilo koje vuče mrežu. Noću pokazuje zeleno iznad bijelog kružnog svjetla.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "peljarski brod",
		definition:
			"Brod u službi peljarenja. Noću pokazuje bijelo iznad crvenog kružnog svjetla, a danju vije zastavu H.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "plovilo nesposobno za manevar",
		aka: ["nesposobno za manevar"],
		definition:
			"Plovilo koje zbog kvara ili druge izvanredne okolnosti ne može manevrirati ni se maknuti s puta. Noću ima dva crvena kružna svjetla u okomici, a danju dvije kugle. U magli daje dugi i dva kratka.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "plovilo ograničeno u manevriranju",
		aka: ["ograničene sposobnosti manevriranja"],
		definition:
			"Plovilo koje zbog posla koji radi ne može skrenuti kako želi. Noću ima crveno, bijelo, crveno kružno svjetlo, a danju kuglu, dvostruki stožac i kuglu.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "plovilo ograničeno gazom",
		aka: ["ograničeno gazom"],
		definition:
			"Plovilo kojem veliki gaz (dubina trupa pod vodom) ograničava skretanje. Noću ima tri crvena kružna svjetla, a danju valjak. Ne smiješ ga ometati.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "plovilo koje čisti mine",
		definition:
			"Plovilo koje uklanja mine. Noću ima tri zelena svjetla, danju tri kugle (vrh jarbola i dvije sa strane). Ne prilazi mu bliže od 1000 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "usidreno plovilo",
		aka: ["usidreno"],
		definition:
			"Plovilo koje stoji na sidru. Noću ima bijelo kružno svjetlo, danju jednu crnu kuglu naprijed. U magli brzo zvoni zvonom oko 5 sekundi svake minute.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "nasukano plovilo",
		aka: ["nasukano"],
		definition:
			"Plovilo koje je sjelo na dno. Noću ima svjetla sidrenja i dva crvena kružna svjetla, danju tri kugle. U magli daje tri udarca zvona, zvonjavu i opet tri udarca.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "plovilo s roniocima",
		definition:
			"Plovilo zauzeto ronilačkim radovima. Pokazuje krutu zastavu A visoku najmanje 1 m, a to mora i ako je kraće od 12 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "zastava A",
		aka: ["ronilačka zastavica"],
		definition:
			"Bijelo-plava signalna zastava kojom plovilo zauzeto ronilačkim radovima pokazuje da su ronioci u vodi. Od zastave A ili druge ronilačke oznake drži najmanje 50 m.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "zastava H",
		definition:
			'Bijelo-crvena signalna zastava koju peljarski brod danju vije. U Međunarodnom signalnom kodeksu znači "Imam peljara na brodu".',
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "ronilački balon",
		aka: ["ronilačka oznaka", "ronilačka plutača"],
		definition:
			"Žuta ili narančasta plutača promjera najmanje 30 cm koju ronilac vuče po površini i koja pokazuje gdje je. Mjesto ronjenja označava se narančastom ili crvenom plutačom. Kad ih vidiš, uspori i zaobiđi ih u širokom luku, najmanje 50 m.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "kugla",
		definition:
			"Crni okrugli dnevni znak. Jedna kugla znači usidreno, dvije nesposobno za manevar, tri nasukano; tri kugle nosi i plovilo koje čisti mine.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "stožac (dnevni znak)",
		definition:
			"Crni dnevni znak u obliku stošca. Okrenut vrhom prema dolje pokazuje jedrilicu koja plovi i na motor.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "valjak (dnevni znak)",
		definition:
			"Crni dnevni znak u obliku valjka. Nosi ga plovilo ograničeno gazom.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "dvostruki stožac",
		aka: ["dvostruki stožac spojen bazama"],
		definition:
			"Dva stošca spojena bazama, crni dnevni znak. Plovilo ograničeno u manevriranju ima ga između dvije kugle, a tegljač i tegalj kad je tegalj dulji od 200 m.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "pješčani sat",
		aka: ["dva stošca spojena vrhovima"],
		definition:
			"Dva crna stošca spojena vrhovima, jedan iznad drugog. To je dnevni znak plovila koje upravo lovi ribu, bez obzira na njegovu duljinu.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "dnevni znak",
		definition:
			"Crni oblik (kugla, stožac, valjak, dvostruki stožac) koji plovilo danju ističe, obično na jarbolu, umjesto posebnih svjetala. Pokazuje što plovilo radi.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "lebdjelica",
		definition:
			"Plovilo na zračnom jastuku. Kad plovi iznad vode bez istiskivanja vode, uz svjetla motornog plovila pali i žuto bljeskajuće kružno svjetlo.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "najmanji domet svjetala",
		definition:
			"Najmanja udaljenost u nautičkim miljama na kojoj se svjetlo mora vidjeti. Veće plovilo ima veći domet: jarbolno svjetlo ispod 12 m 2 NM, od 50 m 6 NM.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "kratki signal",
		definition:
			"Zvuk sirene ili zviždaljke koji traje oko 1 sekundu, dok dugi signal traje 4 do 6 sekundi.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "dugi signal",
		definition:
			"Zvuk sirene ili zviždaljke koji traje 4 do 6 sekundi. Jednako dugo traje i u manevru i u magli.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "brodska zviždaljka",
		aka: ["sirena"],
		definition:
			"Uređaj kojim plovilo daje zvučne signale. Plovilo od 12 m i dulje mora je imati, od 20 m i zvono, a od 100 m i gong.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "zvono",
		definition:
			"Brodsko zvono za signale u magli. Plovilo od 20 m i dulje mora ga imati; usidreno i nasukano plovilo njime se javlja.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "gong",
		definition:
			"Metalni zvučni uređaj uz zvono. Plovilo od 100 m i dulje mora ga imati, a usidreno ga u magli oglašava na krmi.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "jedan kratki signal",
		aka: ["1 kratki"],
		definition:
			"Znači: mijenjam kurs udesno. Motorno plovilo ga daje sirenom ili zviždaljkom kad se plovila vide.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dva kratka signala",
		aka: ["2 kratka"],
		definition:
			"Znače: mijenjam kurs ulijevo. Motorno plovilo ih daje sirenom ili zviždaljkom kad se plovila vide.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "tri kratka signala",
		aka: ["3 kratka"],
		definition:
			"Znače: vozim krmom. Motorno plovilo ih daje sirenom ili zviždaljkom kad se plovila vide.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "pet kratkih signala",
		aka: ["5 kratkih", "pet kratkih i brzih"],
		definition:
			"Upozorenje (pet ili više brzih zvukova): ne razumijem tvoju namjeru, pazi. Daješ ih i kad se plovilo koje se mora ukloniti ne uklanja.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "jedan dugi signal pred zavojem",
		aka: ["1 dugi"],
		definition:
			"Signal koji daješ kad se približavaš zavoju ili rtu iza kojih ne vidiš druga plovila. Plovilo s druge strane odgovara također jednim dugim signalom.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "dva duga i jedan kratki signal",
		aka: ["2 duga i 1 kratki"],
		definition:
			"Pretjecanje u uskom kanalu: plovilo straga javlja da želi proći s desne strane plovila ispred sebe.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dva duga i dva kratka signala",
		aka: ["2 duga i 2 kratka"],
		definition:
			"Pretjecanje u uskom kanalu: plovilo straga javlja da želi proći s lijeve strane plovila ispred sebe.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "dugi, kratki, dugi, kratki signal",
		aka: ["pristanak na pretjecanje"],
		definition:
			"Odgovor plovila ispred: slažem se s pretjecanjem. Bez tog pristanka u uskom kanalu ne pretječeš.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "zvučni signali u magli",
		aka: ["signali za maglu"],
		definition:
			"Signali kojima se plovila javljaju kad se ne vide. Ponavljaju se u razmacima ne duljim od 2 minute, a usidrena i nasukana zvone barem jednom u minuti.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "jedan dugi signal u magli",
		definition:
			"Daje ga motorno plovilo koje se kreće kroz vodu. Ponavlja se u razmacima ne duljim od 2 minute.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "dva duga signala u magli",
		definition:
			"Daje ga motorno plovilo koje je u plovidbi, ali stoji. Ponavlja se u razmacima ne duljim od 2 minute.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dugi i dva kratka signala",
		definition:
			"U magli ga daju jedrilica, ribar, tegljač te plovilo nesposobno za manevar, ograničeno u manevriranju ili ograničeno gazom.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "brza zvonjava",
		definition:
			"Brzo zvonjenje zvona oko 5 sekundi, svake minute. Tako se u magli javlja usidreno plovilo; od 100 m još i gongom na krmi.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "tri udarca zvona",
		definition:
			"Tri odvojena udarca zvona prije i poslije brze zvonjave. Tako se u magli javlja nasukano plovilo.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["tri kratka, tri duga, tri kratka"],
		definition:
			"Signal pogibelji svjetlom ili zvukom: tri kratka, tri duga, tri kratka (... --- ...). Daje se samo kad su životi u ozbiljnoj opasnosti.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "neprekidno trubljenje",
		definition:
			"Signal pogibelji: neprekidan zvuk sirene ili bilo kojeg drugog zvučnog uređaja.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "pucnji u razmaku od minute",
		definition: "Signal pogibelji: pucnji u razmaku od otprilike jedne minute.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "crvena raketa s padobranom",
		aka: ["crvena padobranska raketa", "crvena raketa"],
		definition:
			"Signal pogibelji: raketa koja se diže visoko i na padobranu polako pada, svijetleći crveno.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "crvena ručna buktinja",
		aka: ["crvena buktinja"],
		definition:
			"Signal pogibelji: crveno svjetlo koje držiš u ruci i koje jako svijetli.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "narančasti dim",
		definition:
			"Signal pogibelji: narančasti dim iz dimne kutije. Daje se samo kad su životi u ozbiljnoj opasnosti.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "dizanje i spuštanje raširenih ruku",
		aka: ["ruke gore-dolje"],
		definition:
			"Signal pogibelji bez ikakve opreme: polagano i ponavljano dizanje i spuštanje raširenih ruku.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "kvadratna zastava s kuglom",
		definition:
			"Signal pogibelji iz COLREG-a: četvrtasta zastava, a iznad ili ispod nje kugla ili nešto što liči na kuglu.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "vatra na brodici",
		aka: ["plamen na plovilu"],
		definition:
			"Signal pogibelji: vatra na brodici koja daje gusti dim. Za nju nikad ne koristi benzin, jer eksplodira.",
		lesson: "signali-pogibelji",
	},
];

export default terms;
