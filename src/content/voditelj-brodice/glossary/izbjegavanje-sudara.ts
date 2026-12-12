import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "COLREG",
		aka: [
			"Međunarodna pravila o izbjegavanju sudara na moru",
			"pravila o izbjegavanju sudara",
		],
		definition:
			"Međunarodna pravila o izbjegavanju sudara na moru. Vrijede za sva plovila na moru, od pedaline do tankera.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "osmatranje",
		definition:
			"Stalno gledanje i slušanje oko sebe, uz sve što imaš, na primjer radar i VHF. Većina sudara malih plovila nastaje jer netko nije gledao.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "sigurna brzina",
		definition:
			"Brzina kojom možeš na vrijeme skrenuti ili stati. Nije fiksni broj: ovisi o vidljivosti, prometu, vjetru, moru i tvom plovilu.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "rizik sudara",
		definition:
			"Opasnost da se dva plovila sudare. Postoji kad se smjer prema drugom plovilu ne mijenja, a ono je sve bliže. U dvojbi smatraj da rizik postoji.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "stalni smjer prema plovilu",
		definition:
			"Smjer prema drugom plovilu se ne mijenja dok se približava. To je znak da kursevi vode u istu točku, pa postoji rizik sudara.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "manevar za izbjegavanje sudara",
		definition:
			"Reakcija kojom izbjegavaš sudar: djeluj na vrijeme i jasno, skreni toliko da drugi odmah vidi promjenu, a po potrebi uspori ili stani.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "uski kanal",
		definition:
			"Uski plovni prolaz u kojem se držiš desnog ruba. Plovila kraća od 20 m, jedrilice i ribari ne smiju ometati brod koji sigurno može ploviti samo kanalom.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "plovni put",
		definition:
			"Put kojim plove veliki brodovi. S malom brodicom drži se podalje od njega, osobito u magli.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "sheme odvojene plovidbe",
		aka: ["TSS"],
		definition:
			"Prometne trake za velike brodove, kao autoceste. Ploviš u smjeru trake, a prelaziš je kursom što bližim pravom kutu. Plovila kraća od 20 m i jedrilice ne smiju ometati brodove.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "susret u protukursu",
		definition:
			"Dva motorna plovila idu pramac prema pramcu, ili gotovo tako. Oba skreću udesno i prolaze lijevim bokovima. Nitko nema prednost.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "križanje kurseva",
		definition:
			"Kursevi dvaju motornih plovila se sijeku. Uklanja se ono koje drugo vidi s desne strane, a drugo zadržava kurs i brzinu.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "pretjecanje",
		definition:
			"Prilaziš drugom plovilu straga, iz smjera više od 22,5° iza njegove poprečnice. Plovilo koje pretječe uvijek se uklanja i ne prelazi ispred pramca drugog plovila.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "plovilo koje pretječe",
		definition:
			"Plovilo koje drugome prilazi straga, više od 22,5° iza njegove poprečnice. Uvijek se uklanja, bilo da je motorno, jedrilica ili nešto treće.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "plovilo koje se uklanja",
		aka: ["plovilo koje ustupa"],
		definition:
			"Plovilo koje mora izbjeći sudar. Djeluje rano i jasno: skrene, uspori ili stane i ne prelazi ispred pramca drugog. Pri križanju najčešće skreće udesno i prolazi iza krme.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "plovilo koje zadržava kurs i brzinu",
		aka: ["plovilo s prednošću"],
		definition:
			"Plovilo koje zadržava kurs i brzinu i prati drugo. Ako se ono ne uklanja, daje pet kratkih signala i smije manevrirati, a kad drugo samo ne može izbjeći sudar, mora.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "prednost",
		definition:
			"Položaj plovila koje zadržava kurs i brzinu dok se drugo uklanja. Ne znači pravo na sudar: ako se drugo ne uklanja, i ti moraš djelovati.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "privjetrina",
		definition:
			"Strana jedrilice s koje puše vjetar, suprotna onoj na kojoj je glavno jedro. Pri vjetru u isti bok uklanja se jedrilica koja je bliže vjetru.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "zavjetrina",
		definition:
			"Strana jedrilice suprotna vjetru, ona na kojoj je glavno jedro. Pri vjetru u isti bok jedrilica dalje od vjetra zadržava kurs, a ona bliže vjetru se uklanja.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "vjetar s lijeve strane",
		aka: ["vjetar s lijevog boka", "vjetar slijeva"],
		definition:
			"Jedrilica prima vjetar s lijeve strane kad joj je glavno jedro desno. Pri vjetru u različite bokove ona se uklanja onoj koja ga prima s desne.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "presijecanje kursa ispred pramca",
		aka: ["ne presijecati pramac"],
		definition:
			"Prolazak ispred pramca drugog plovila. Plovilo koje se uklanja ili pretječe to ne smije raditi: prolazi iza krme drugog.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "radarski kontakt",
		definition:
			"Plovilo koje u magli vidiš samo na radaru. Ispred poprečnice ne skreći ulijevo, osim ako ga pretječeš; na boku ili iza poprečnice ne skreći prema njemu.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "plovidba u magli",
		aka: ["plovidba u smanjenoj vidljivosti", "nema prednosti u magli"],
		definition:
			"Kad se plovila ne vide, nitko nema prednost. Svako vozi sigurnom brzinom prilagođenom vidljivosti, ima motor spreman i daje signale za maglu.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "najmanja brzina za upravljanje",
		definition:
			"Najmanja brzina uz koju plovilom još možeš upravljati. Na nju usporavaš kad u magli čuješ signal ispred poprečnice, a po potrebi i staneš.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "redoslijed prednosti",
		definition:
			"Ljestvica tko se kome uklanja: nesposobno za manevar i ograničeno u manevriranju, ribar, jedrilica, motorno plovilo. Plovilo se uklanja onima iznad sebe.",
		lesson: "redoslijed-prednosti",
	},
];

export default terms;
