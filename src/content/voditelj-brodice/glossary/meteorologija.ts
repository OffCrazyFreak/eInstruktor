import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "tramontana",
		definition:
			"Hladan vjetar koji puše sa sjevera (N) i sličan je buri. Kao i svaki vjetar na Jadranu, zove se po smjeru iz kojeg dolazi.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "bura",
		definition:
			"Hladan i suh vjetar sa sjeveroistoka (NE) koji se s planina spušta na more u jakim udarima. Najopasniji je vjetar na Jadranu i dolazi gotovo bez najave.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "jugo",
		aka: ["šilok", "široko"],
		definition:
			"Topao i vlažan vjetar s jugoistoka (SE) koji puše ujednačeno, jača postupno i donosi oblake i kišu. Diže velike i duge valove.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "levanat",
		aka: ["levant"],
		definition:
			"Istočni vjetar (E). Često ima obilježja bure, uz ciklonu može donijeti kišu, a ponekad je topao vjetar lijepog vremena.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "oštro",
		definition:
			"Topao i vlažan vjetar s juga (S), sličan jugu. Zove se po smjeru iz kojeg dolazi.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "lebić",
		aka: ["garbin"],
		definition:
			"Vjetar s jugozapada (SW), s otvorenog mora. Luke i uvale otvorene prema jugozapadu uz njega su nemirne.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "ponente",
		aka: ["pulenat"],
		definition:
			"Zapadni vjetar (W) koji je kod nas rijedak. Dolazi brzo, kratko traje i može biti opasan.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "maestral",
		definition:
			"Ugodan ljetni vjetar sa sjeverozapada (NW) koji danju puše s mora prema obali. Najjači je rano poslijepodne, a redovit maestral znači stabilno lijepo vrijeme.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "burin",
		definition:
			"Slab noćni vjetar s kopna koji zamijeni maestral, jer se kopno noću ohladi brže od mora.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "nevera",
		definition:
			"Kratka i jaka ljetna oluja koja dolazi naglo, obično sa zapada (NW do SW), uz grmljavinu, pljusak i jake udare vjetra. Teško ju je točno predvidjeti.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "kapa oblaka",
		aka: ["bijela kapa oblaka"],
		definition:
			"Bijeli oblak na primorskim planinama, znak da dolazi bura. Čim ga vidiš, kreni u najbližu sigurnu luku ili uvalu.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "Beaufortova ljestvica",
		aka: ["Bofori", "Beaufort"],
		definition:
			"Ljestvica jačine vjetra sa stupnjevima od 0 do 12 (Bofori). Svaki stupanj je raspon brzina u čvorovima, a prognoze za Jadran je često koriste.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "tišina",
		definition:
			"Stupanj 0 Beaufortove ljestvice: vjetar slabiji od 1 čvora, dakle gotovo bez vjetra. Sljedeći stupanj je lahor.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "lahor",
		definition:
			"Stupanj 1 Beaufortove ljestvice: vjetar od 1 do 3 čvora. Susjedni stupnjevi su tišina i povjetarac.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "povjetarac",
		definition:
			"Stupanj 2 Beaufortove ljestvice: vjetar od 4 do 6 čvorova. Susjedni stupnjevi su lahor i slabi vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "slabi vjetar",
		definition:
			"Stupanj 3 Beaufortove ljestvice: vjetar od 7 do 10 čvorova. Susjedni stupnjevi su povjetarac i umjereni vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "umjereni vjetar",
		definition:
			"Stupanj 4 Beaufortove ljestvice: vjetar od 11 do 16 čvorova. Već oko 4 Bofora na moru se pojavljuju bijele kreste, a mala otvorena brodica postaje mokra i nestabilna.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "umjereno jaki vjetar",
		definition:
			"Stupanj 5 Beaufortove ljestvice: vjetar od 17 do 21 čvora. Susjedni stupnjevi su umjereni vjetar i jaki vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "jaki vjetar",
		definition:
			"Stupanj 6 Beaufortove ljestvice: vjetar od 22 do 27 čvorova. Susjedni stupnjevi su umjereno jaki vjetar i žestoki vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "žestoki vjetar",
		definition:
			"Stupanj 7 Beaufortove ljestvice: vjetar od 28 do 33 čvora. Susjedni stupnjevi su jaki vjetar i olujni vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "olujni vjetar",
		definition:
			"Stupanj 8 Beaufortove ljestvice: vjetar od 34 do 40 čvorova. Susjedni stupnjevi su žestoki vjetar i jaki olujni vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "jaki olujni vjetar",
		definition:
			"Stupanj 9 Beaufortove ljestvice: vjetar od 41 do 47 čvorova. Susjedni stupnjevi su olujni vjetar i orkanski vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "orkanski vjetar",
		definition:
			"Stupanj 10 Beaufortove ljestvice: vjetar od 48 do 55 čvorova. Susjedni stupnjevi su jaki olujni vjetar i jaki orkanski vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "jaki orkanski vjetar",
		definition:
			"Stupanj 11 Beaufortove ljestvice: vjetar od 56 do 63 čvora. Susjedni stupnjevi su orkanski vjetar i orkan.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "orkan",
		definition:
			"Najviši stupanj Beaufortove ljestvice: vjetar od 64 čvora i više. Prethodni stupanj je jaki orkanski vjetar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "anticiklona",
		aka: ["visoki tlak", "područje visokog tlaka"],
		definition:
			"Područje visokog tlaka zraka s uglavnom lijepim vremenom. Na sjevernoj polutci zrak kruži u smjeru kazaljke na satu, a barometar raste kad se približava.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "ciklona",
		aka: ["niski tlak", "područje niskog tlaka", "depresija"],
		definition:
			"Područje niskog tlaka zraka s oblacima, kišom i vjetrom. Na sjevernoj polutci kruži suprotno od kazaljke na satu, a barometar pada kad se približava.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "magla",
		definition:
			"Oblak pri samoj površini mora koji smanjuje vidljivost na manje od 1 km i otežava navigaciju. Tada pališ svjetla, usporavaš i daješ signale za maglu.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "sumaglica",
		definition:
			"Slabije zamućenje zraka u kojem je vidljivost od 1 do 10 km. Kad je vidljivost manja od 1 km, to je već magla.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "cirus",
		definition:
			"Tanak, visok oblak u obliku pramenova. Jedan je od četiri osnovna oblika oblaka, uz stratus, kumulus i kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "stratus",
		definition:
			"Siv sloj oblaka koji prekriva nebo. Jedan je od četiri osnovna oblika oblaka, uz cirus, kumulus i kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "kumulus",
		definition:
			"Bijele nakupine oblaka nalik vati. Jedan je od četiri osnovna oblika oblaka, uz cirus, stratus i kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "kumulonimbus",
		definition:
			"Visok olujni oblak, taman pri dnu, često s vrhom u obliku nakovnja. Donosi grmljavinu, pljusak, ponekad tuču i jake udare vjetra; to je oblak nevere.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "živo more",
		definition:
			"Valovi koje stvara vjetar koji upravo puše, za razliku od mrtvog mora koje ostaje bez vjetra.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "mrtvo more",
		definition:
			"Dugi, zaobljeni valovi bez vjetra: ostatak nevremena ili najava nevremena iz daljine.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "visina vala",
		definition:
			"Okomit razmak od dola do brijega vala. Uz dužinu i period jedna je od triju mjera kojima opisuješ val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "dužina vala",
		definition:
			"Vodoravan razmak između dva brijega vala. Uz visinu i period jedna je od triju mjera kojima opisuješ val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "period vala",
		definition:
			"Vrijeme između dva brijega vala koji prođu istu točku. Uz visinu i dužinu jedna je od triju mjera kojima opisuješ val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "plima",
		definition:
			"Periodično dizanje razine mora zbog privlačenja Mjeseca i Sunca, a Mjesec djeluje jače. Na Jadranu je plima mala.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "oseka",
		definition:
			"Periodično spuštanje razine mora zbog privlačenja Mjeseca i Sunca. Razlika razine na Jadranu je mala, oko 20 do 50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "morske mijene",
		aka: ["plima i oseka"],
		definition:
			"Plima i oseka zajedno. Na Jadranu su male i mješovite: najčešće dvije plime i dvije oseke dnevno, a katkad samo jedna.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "Jadranska struja",
		definition:
			"Dio sredozemne struje koji ulazi kroz Otrantska vrata, ide uz istočnu obalu prema sjeverozapadu i vraća se uz talijansku. Kruži suprotno od kazaljke na satu.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "pomorska prognoza",
		aka: ["pomorska vremenska prognoza"],
		definition:
			"Vremenska prognoza za more koju izrađuje DHMZ u Splitu nekoliko puta dnevno, s upozorenjima na jak vjetar i nevrijeme. Slušaš je i preko obalnih radiopostaja.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Državni hidrometeorološki zavod"],
		definition:
			"Državni hidrometeorološki zavod, služba koja izrađuje pomorsku prognozu za Jadran. Prognozu nađeš i na internetu na meteo.hr.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Pomorski meteorološki centar"],
		definition:
			"Pomorski meteorološki centar u Splitu u sastavu DHMZ-a. Izrađuje pomorsku prognozu za Jadran nekoliko puta dnevno.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "vjetar",
		definition:
			"Strujanje zraka iz područja višeg prema području nižeg tlaka. Bez razlike u tlaku nema ni vjetra.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "oblak",
		definition:
			"Vidljivi skup sitnih kapljica ili kristalića leda u zraku. Osnovni oblici su cirus, stratus, kumulus i kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "oborine",
		aka: ["padaline"],
		definition:
			"Kiša, rosulja, snijeg i tuča. Oborine smanjuju vidljivost, pa tada pališ svjetla, usporavaš i daješ signale za maglu.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "reful",
		aka: ["udar vjetra"],
		definition:
			"Jak i nagli udar vjetra. Bura se s planina spušta na more upravo u refulima.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "barometar",
		definition:
			"Instrument za mjerenje tlaka zraka u hPa. Na brodu pratiš kako se tlak mijenja, jer nagli pad tlaka najavljuje pogoršanje i jak vjetar.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "higrometar",
		definition:
			"Instrument za mjerenje vlažnosti zraka, koja se izražava u postocima kao relativna vlaga.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "anemometar",
		definition:
			"Instrument za mjerenje brzine vjetra, koja se izražava u čvorovima, m/s ili Boforima.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "relativna vlaga",
		aka: ["vlažnost zraka"],
		definition:
			"Vlažnost zraka izražena u postocima, mjeri se higrometrom. Kad se zrak hladi, a pare u njemu ima isto, relativna vlaga raste pa se noću stvaraju rosa i magla.",
		lesson: "elementi-vremena",
	},
];

export default terms;
