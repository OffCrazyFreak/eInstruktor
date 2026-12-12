import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "obavezna oprema",
		aka: ["propisana oprema", "oprema brodice"],
		definition:
			"Popis opreme koju brodica mora imati. Što točno, ovisi o namjeni brodice i području plovidbe: što dalje od obale ploviš, to je popis dulji.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "prsluk za spašavanje",
		aka: ["prsluci"],
		definition:
			"Osobno sredstvo za spašavanje koje te drži na površini. Mora biti odobrenog tipa i prave veličine, a u područjima II i I mora imati zviždaljku i svjetlo.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "prsluk na napuhavanje",
		aka: ["napuhavajući prsluk"],
		definition:
			"Prsluk koji se puni plinom (CO2) kad povučeš ručicu; mnogi se pune i sami u vodi. Ako izgubi zrak, dopuni ga puhanjem kroz cjevčicu.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "kolut za spašavanje",
		aka: ["kolut", "pojas za spašavanje"],
		definition:
			"Osobno sredstvo za spašavanje koje baciš osobi u moru. Baci ga tako da padne blizu nje, a ne na nju; ako je na užetu, drži slobodni kraj.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "odijelo za spašavanje",
		aka: ["odijelo za preživljavanje"],
		definition:
			"Osobno sredstvo za spašavanje koje ti pomaže preživjeti u moru, gdje se tijelo hladi puno brže nego na zraku.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "termozaštitna sredstva",
		aka: ["termozaštita", "termo-folija"],
		definition:
			"Osobna sredstva koja čuvaju tijelo od hlađenja, na primjer termo-folija. Pothlađenu osobu umotaš u nju ili u deke i pokriješ joj glavu.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "zviždaljka",
		aka: ["pištaljka"],
		definition:
			"Mala zviždaljka na prsluku kojom privlačiš pažnju. U područjima II i I prsluk mora imati zviždaljku i svjetlo koje se samo upali.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "splav za spašavanje",
		aka: ["splav"],
		definition:
			"Zajedničko sredstvo za spašavanje; može biti kruta ili na napuhavanje. Brodica za osobne potrebe treba splav ili pomoćnu brodicu u područjima II i I.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "napuštanje brodice",
		aka: ["napustiti brodicu"],
		definition:
			"Zadnji korak, tek kad je sve drugo pokušano; naređuje ga voditelj. Prije toga svi obuku prsluke, daje se signal pogibelji i uzima se što pluta.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "pogibelj",
		aka: ["opasnost po život"],
		definition:
			"Stanje u kojem su ljudski životi u ozbiljnoj opasnosti: brodica tone, gori, nasukala se ili je netko pao u more. Tada se daje signal pogibelji.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "signali pogibelji",
		aka: ["signal pogibelji", "znakovi pogibelji"],
		definition:
			"Znakovi kojima javljaš da su životi u opasnosti: MAYDAY na kanalu 16, crvena raketa ili buktinja, narančasti dim, SOS i dizanje ruku. Ne daju se iz šale.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: [
			"traganje i spašavanje",
			"služba traganja i spašavanja",
			"Search and Rescue",
		],
		definition:
			"Služba traganja i spašavanja na moru. U Hrvatskoj je vodi MRCC Rijeka, a pod njim rade lučke kapetanije i druge jedinice za spašavanje.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "središnjica za spašavanje na moru"],
		definition:
			"Nacionalna središnjica koja vodi i usklađuje sve akcije traganja i spašavanja na moru. Zoveš je na 195; uz to rade 112 i VHF kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["telefon spašavanja na moru"],
		definition:
			"Telefonski broj MRCC-a Rijeka, središnjice za spašavanje na moru. Zovi ga kad si u nevolji na moru; uz njega rade 112 i VHF kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["broj za hitne slučajeve"],
		definition:
			"Opći broj za hitne slučajeve. Zovi ga kad netko ne reagira ili ne diše; na moru uz njega zovi i MRCC na 195.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "kutija prve pomoći",
		aka: ["ormarić prve pomoći"],
		definition:
			"Kutija s materijalom za prvu pomoć, obavezna od područja IIIc nadalje; u I i II je to ormarić. Drži je na suhom, na mjestu koje svi znaju, i provjeravaj rokove.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "aparat za gašenje",
		aka: ["vatrogasni aparat"],
		definition:
			"Prijenosni uređaj za gašenje požara, prvo posegni za njim. Na aparatu piše za koje je vrste požara i dokad vrijedi; kad rok istekne, nosiš ga na servis.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "sredstva za gašenje",
		aka: ["prah", "pjena", "CO2"],
		definition:
			"Tipska sredstva su prah, pjena i CO2 (za malu brodicu najčešće je najbolji prah), a priručna su pijesak i deka. Zapaljeno gorivo i ulje ne gasi vodom.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "prodor vode",
		aka: ["ulazak vode"],
		definition:
			"Voda koja ulazi u brodicu. Izbacuj je pumpom ili kabličem, privremeno zatvori rupu čepom, krpom ili jastukom i provjeri ventile i otvore.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "nasukavanje",
		aka: ["nasukati se"],
		definition:
			"Kad brodica sjedne na dno. Ne pokušavaj odmah punim gasom krmom; prvo utvrdi kakvo je dno, koliko je velika šteta i prodire li voda.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "pomorska nesreća",
		aka: ["nesreća na moru"],
		definition:
			"Teži događaj na moru, na primjer požar, eksplozija, sudar ili nasukavanje. Prijavi je lučkoj kapetaniji odmah; prije daljnje plovidbe treba izvanredni pregled.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "pomorska nezgoda",
		aka: ["nezgoda na moru"],
		definition:
			"Lakši događaj na moru, na primjer oštećen vijak kad brodica sama doplovi u luku. Prijavi je kapetaniji najkasnije 12 sati nakon događaja ili saznanja.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "pothlađenost",
		aka: ["hipotermija", "pothlađivanje"],
		definition:
			"Opasno gubljenje tjelesne topline, osobito u moru: drhtanje, pa smetenost i pospanost. U vodi odmah obuci prsluk, ne skidaj odjeću i pokrij glavu.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "oživljavanje",
		aka: ["reanimacija", "CPR", "RCP"],
		definition:
			"Postupak kad osoba ne reagira i ne diše normalno: zovi 112, pa 30 pritisaka na prsa i 2 upuha, ponavljaj dok ne stigne pomoć. Kod utapanja počni s 5 upuha.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "AED",
		aka: ["defibrilator", "automatski vanjski defibrilator"],
		definition:
			"Automatski vanjski defibrilator, uređaj koji pomaže pri oživljavanju. Ako je blizu, uključi ga i slijedi njegove glasovne upute.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "bočni položaj",
		aka: ["stabilni položaj", "bočni stabilni položaj"],
		definition:
			"Položaj u koji okreneš osobu koja ne reagira, ali diše normalno. Zatim je stalno prati; ako prestane normalno disati, počni oživljavanje.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "toplinski udar",
		aka: ["sunčanica"],
		definition:
			"Opasno pregrijavanje tijela na vrućini. Odmah zovi 112 (na moru i 195), premjesti osobu u hlad i hladi je mokrim ručnicima ili morskom vodom dok ne stigne pomoć.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "opekline",
		aka: ["opeklina"],
		definition:
			"Ozljeda od vrućine, na primjer od ispušne grane motora. Hladi ih dugo mlakom ili hladnom vodom, ne ledom, i pokrij čistom gazom.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["konvencija o onečišćenju mora"],
		definition:
			"Međunarodna konvencija o sprječavanju onečišćenja mora s plovila. Osnovno pravilo: ulje, gorivo i smeće ne idu u more.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "otpadno ulje",
		aka: ["iskorišteno ulje"],
		definition:
			"Iskorišteno ulje iz motora, uz filtere. Skupljaš ga u posudu za otpadno ulje, koju brodica s ugrađenim motorom mora imati, i predaješ na obali.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "otpadne vode",
		aka: ["crne vode", "sanitarne otpadne vode"],
		definition:
			"Sanitarne otpadne vode s brodice, na primjer iz zahoda. Ne ispuštaju se u more, nego se skupljaju u tank i prazne na uređaju u luci ili marini.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "izljev ulja",
		aka: ["curenje ulja"],
		definition:
			"Ulje ili gorivo koje procuri u more. Zaustavi izvor, ogradi mrlju, pokupi je upijačima i odmah javi lučkoj kapetaniji ili nazovi 195.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "alkohol u krvi",
		aka: ["alkoholiziranost", "promili"],
		definition:
			"Voditelj brodice, zapovjednik i posada smiju imati najviše 0,5 g/kg alkohola u krvi (Pomorski zakonik, čl. 134.). Voditelja se može udaljiti s upravljanja do 8 dana.",
		lesson: "nezgode-i-nadzor",
	},
];

export default terms;
