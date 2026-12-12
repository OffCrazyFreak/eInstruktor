import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "balisaža",
		definition:
			"Sustav oznaka na moru: plutače, stupovi, svjetla i svjetionici. Pokazuju ti plovni put, opasnosti i mjesta za orijentaciju.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"Međunarodno udruženje svjetioničarskih službi, koje usklađuje pravila za oznake na moru. Svijet je podijeljen na dvije regije, A i B.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA regija A",
		definition:
			"Dio svijeta (Europa, Jadran) u kojem je lijeva strana plovnog puta crvena, a desna zelena. Jadran je u regiji A.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA regija B",
		definition:
			"Dio svijeta (Amerike, Japan, Koreja, Filipini) u kojem su boje obrnute: lijevo zeleno, desno crveno. Na Jadranu ne vrijedi.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "plovna oznaka",
		aka: ["oznaka"],
		definition:
			"Oznaka na moru (plutača, stup, svjetlo) koja pokazuje plovni put, opasnost ili orijentir. Šest je vrsta: lateralna, kardinalna, usamljena opasnost, sigurne vode, posebna i nova opasnost.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "plutača",
		definition:
			"Plutajuća oznaka usidrena na dnu. Uz plutače postoje i oznake na stupu ili motki te svjetionici.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "lateralna oznaka",
		definition:
			"Oznaka koja obilježava lijevu ili desnu stranu kanala, prolaza ili ulaza u luku. Strane vrijede za smjer označavanja, s mora prema luci.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "lijeva oznaka",
		aka: ["crvena oznaka"],
		definition:
			"Lateralna oznaka lijeve strane plovnog puta: crvena, s crvenim valjkom na vrhu i crvenim svjetlom. Pri uplovljavanju ostavljaš je lijevo.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "desna oznaka",
		aka: ["zelena oznaka"],
		definition:
			"Lateralna oznaka desne strane plovnog puta: zelena, sa zelenim stošcem vrhom gore i zelenim svjetlom. Pri uplovljavanju ostavljaš je desno.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "smjer označavanja",
		definition:
			"Smjer s mora prema luci. Po njemu se određuje što je lijeva, a što desna strana: pri uplovljavanju crveno lijevo, pri isplovljavanju obrnuto.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "valjak (vršni znak)",
		aka: ["cilindar"],
		definition:
			"Vršni znak u obliku valjka. Crveni valjak stoji na vrhu lijeve lateralne oznake.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "stožac (vršni znak)",
		aka: ["čunj"],
		definition:
			"Vršni znak u obliku stošca. Zeleni stožac vrhom gore stoji na desnoj lateralnoj oznaci, a dva crna stošca imaju kardinalne oznake.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "vršni znak",
		definition:
			"Oblik na vrhu oznake (valjak, stožac, kugla, X, križ) koji ti danju pokazuje o kojoj je vrsti oznake riječ.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "račvanje kanala",
		aka: ["glavni kanal"],
		definition:
			"Mjesto gdje se kanal dijeli. Crvena oznaka sa zelenim pojasom: glavni kanal je desno. Zelena sa crvenim pojasom: glavni je lijevo. Ritam svjetla je Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "kardinalna oznaka",
		definition:
			"Crno-žuta oznaka uz opasnost koja kaže na kojoj je strani sigurna voda. Ime joj je strana prolaza, a na vrhu ima dva crna stošca.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "sjeverna kardinalna oznaka",
		aka: ["sjeverna oznaka"],
		definition:
			"Crno iznad žutog, oba stošca vrhom gore. Prolaziš sjeverno od nje. Svjetlo je bijelo i brzo bljeska bez prekida (Q ili VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "istočna kardinalna oznaka",
		aka: ["istočna oznaka"],
		definition:
			"Crno, žuti pojas, crno; stošci baza uz bazu. Prolaziš istočno od nje. Svjetlo je bijelo s tri bljeska, kao 3 na satu (VQ(3) 5s ili Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "južna kardinalna oznaka",
		aka: ["južna oznaka"],
		definition:
			"Žuto iznad crnog, oba stošca vrhom dolje. Prolaziš južno od nje. Svjetlo je bijelo, šest bljeskova pa jedan dugi, kao 6 na satu.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "zapadna kardinalna oznaka",
		aka: ["zapadna oznaka"],
		definition:
			"Žuto, crni pojas, žuto; stošci vrh uz vrh. Prolaziš zapadno od nje. Svjetlo je bijelo s devet bljeskova, kao 9 na satu (VQ(9) 10s ili Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "usamljena opasnost",
		aka: ["dvije crne kugle"],
		definition:
			"Oznaka na maloj opasnosti okruženoj plovnom vodom: crna s crvenim pojasevima i s dvije crne kugle na vrhu. Svjetlo je bijelo Fl(2). Ne prolazi blizu.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "sigurne vode",
		aka: ["sigurna voda"],
		definition:
			"Oznaka s okomitim crvenim i bijelim prugama i crvenom kuglom na vrhu: voda oko nje je sigurna. Svjetlo je bijelo: Iso, Oc, dugi bljesak svakih 10 s ili Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "posebna oznaka",
		aka: ["žuti X"],
		definition:
			"Žuta oznaka bilo kojeg oblika sa žutim X na vrhu, za područje posebne namjene. Svjetlo je žuto, s ritmom koji se ne može zamijeniti s bijelim svjetlima drugih oznaka.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "nova opasnost",
		aka: ["žuti uspravni križ"],
		definition:
			"Oznaka za opasnost koje još nema na kartama, često svježu podrtinu: plavo-žute okomite pruge i žuti uspravni križ na vrhu. Obiđi je u širokom luku.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "svjetionik",
		definition:
			"Toranj sa svjetlom koje noću prepoznaješ po boji i ritmu. Ako zamijeniš dva svjetionika, misliš da si negdje gdje nisi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "karakteristika svjetla",
		aka: ["ritam svjetla", "ritam"],
		definition:
			"Boja i ritam svjetla po kojima ga noću prepoznaješ. Na karti piše redom: boja, ritam, period, visina, domet.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "zapis svjetla",
		definition:
			"Niz slova i brojeva uz svjetlo na karti. B C Bl(2) 8s 14m 12-9M znači: bijelo i crveno, bljeskovi u grupama od dva, svakih 8 s, 14 m visoko, domet 12 i 9 milja.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "boje svjetla na karti",
		aka: ["B", "C", "Z", "Ž"],
		definition:
			"Slova uz svjetlo na hrvatskim kartama: B bijelo, C crveno, Z zeleno, Ž žuto. Npr. B C znači bijelo i crveno svjetlo, u različitim sektorima.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "stalno svjetlo",
		aka: ["F"],
		definition:
			"Svjetlo koje svijetli bez prekida. Na karti ga označava slovo F.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "bljesak",
		aka: ["Bl", "Fl"],
		definition:
			"Ritam u kojem svjetlo traje kraće od tame, uz manje od 50 bljeskova u minuti. Na hrvatskim kartama Bl, međunarodno Fl, npr. Fl(4) je grupa od četiri bljeska.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "dugi bljesak",
		aka: ["DBl", "LFl"],
		definition:
			"Bljesak koji traje najmanje 2 s. Na hrvatskim kartama DBl, međunarodno LFl. Dugi bljesak imaju južna kardinalna oznaka i oznaka sigurnih voda.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "prekidno svjetlo",
		aka: ["Pk", "Oc"],
		definition:
			"Ritam u kojem svjetlo traje dulje od tame. Na hrvatskim kartama Pk, međunarodno Oc. Ne miješaj ga s bljeskom, gdje je tame više.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "izofazno svjetlo",
		aka: ["Izo", "Iso"],
		definition:
			"Ritam u kojem su svjetlo i tama jednako dugi. Na hrvatskim kartama Izo, međunarodno Iso.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "brzi bljesak",
		aka: ["K", "Q"],
		definition:
			"Bljeskovi koji se ponavljaju 50 do 79 puta u minuti. Na hrvatskim kartama K, međunarodno Q. Svjetla kardinalnih oznaka bljeskaju brzo.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "vrlo brzi bljesak",
		aka: ["VK", "VQ"],
		definition:
			"Bljeskovi koji se ponavljaju 80 do 159 puta u minuti, dakle brže od brzih. Na hrvatskim kartama VK, međunarodno VQ.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "Morseovo slovo A",
		aka: ["Mo(A)"],
		definition:
			"Svjetlo koje bljeska Morseovo slovo A (kratko, dugo). To je jedan od ritmova oznake sigurnih voda, uz Iso, Oc ili dugi bljesak svakih 10 s.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "grupa bljeskova",
		aka: ["skupina bljeskova", "Fl(2)", "Fl(2+1)"],
		definition:
			"Bljeskovi u grupi: broj u zagradi kaže koliko ih je zaredom, npr. Fl(2) su dva bljeska. Fl(2+1) je dva bljeska pa jedan, ritam račvanja kanala.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "period svjetla",
		definition:
			"Vrijeme u sekundama nakon kojeg se ritam ponavlja. Zapis 8s znači da se grupa bljeskova ponavlja svakih 8 sekundi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "visina svjetla",
		definition:
			"Visina svjetla iznad mora u metrima. Zapis 14m znači da je svjetlo 14 m iznad mora.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "domet svjetla",
		definition:
			"Udaljenost u nautičkim miljama (M) na kojoj se svjetlo vidi. Zapis 12-9M znači da se bijelo vidi 12 milja, a crveno 9.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "obojeni sektor",
		definition:
			"Dio kruga oko svjetla u kojem ono ima drugu boju, najčešće crvenu. Crveni sektor obično pokriva plićine i hridi. Na karti provjeri što je u njemu i gdje je siguran put.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "bijeli sektor",
		definition:
			"Sektor u kojem je svjetlo bijelo; najčešće pokazuje siguran prilaz. Ako svjetlo promijeni boju, izlaziš iz njega: provjeri poziciju na karti i po potrebi se vrati u bijelo.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "zatamnjenje",
		aka: ["Pot"],
		definition:
			"Sektor u kojem se svjetlo uopće ne vidi. Na hrvatskim kartama označen je kraticom Pot.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "racon",
		definition:
			"Radarski odzivnik na oznaci: kad ga pogodi signal radara, na zaslonu radara se pojavi Morseov znak. Na novoj opasnosti to može biti slovo D.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "lučka svjetla",
		definition:
			"Svjetla na lukobranima uz ulaz u luku. Gledano s mora, na lijevom lukobranu je crveno, a na desnom zeleno svjetlo, i uplovljavaš između njih.",
		lesson: "lateralne-oznake",
	},
];

export default terms;
