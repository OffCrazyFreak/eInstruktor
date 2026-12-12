import type { IStudyCard } from "@/content/types";

// Page 7 of the Q&A doc: oral questions that candidates reported. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Koja svjetla brod nosi po noći?",
		reworded: true,
		answer:
			"Jarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorna brodica kraća od 7 m i ne brža od 7 čvorova smije nositi samo bijelo kružno (bočna ako može). Motorno plovilo kraće od 12 m nosi bočna i bijelo kružno, 12 do 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže. Nasukano nosi svjetla sidrenja i dva crvena kružna u okomici.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je tegalj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.",
		ref: "Usmeni 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Kako izbjegavaš sudar na moru i tko ima prvenstvo: jedrilica, brod ili tegljač?",
		reworded: true,
		answer:
			"Redoslijed prednosti: nesposoban za manevar i ograničen manevriranjem, ribar koji lovi, jedrilica pod jedrima, motorno plovilo. Motorno plovilo se uklanja svima iznad sebe.\nTegljač nosi dva jarbolna svjetla u okomici i žuto iznad krmenog. Kad zbog tegla ne može manevrirati, pokazuje crveno, bijelo, crveno (ograničen manevriranjem) i tada mu se uklanjaju ribar, jedrilica i motorno plovilo.\nMotorno plovilo se uklanja jedrilici pod jedrima, osim kad jedrilica pretječe.\nPlovilo ograničeno gazom (tri crvena svjetla ili valjak) ne smiješ ometati.\nKrižanje dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane. Protukurs: oba udesno. Pretjecanje: uklanja se plovilo koje pretječe.\nDvije jedrilice: ako primaju vjetar u različite bokove, uklanja se ona kojoj vjetar puše slijeva. Ako u isti bok, uklanja se ona u privjetrini.\nPlovilo koje izlazi iz luke ima prednost pred onim koje ulazi. Unutar 1 NM od ulaza u luku plovila do 20 m ipak se sklanjaju većima.",
		ref: "Usmeni 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Koliko blizu se smiješ približiti obali?",
		answer:
			"Ovisi o duljini plovila: kraće od 15 m ne bliže od 50 m, od 15 do 30 m ne bliže od 150 m, 30 m i dulje ne bliže od 300 m.\nGlisiranje samo dalje od 300 m. Uz ogradu uređenog kupališta plovilo kraće od 15 m drži 50 m, a sidriti se ne smije bliže od 150 m od prirodnog kupališta.\nBliže smiješ samo pri uplovljavanju u luku, ulasku na sidrište ili pristajanju, uz usporavanje. Do 300 m od obale najviše 8 čvorova.",
		correction:
			"Danas vrijedi NN 52/25: udaljenost od obale ovisi o duljini plovila, a do 300 m od obale najviše 8 čvorova.",
		ref: "Usmeni 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što znači oznaka sidra kada je sidro nacrtano naopako?",
		answer:
			"Na obali bijela ploča s crnim sidrom okrenutim naopako stoji na svakom kraju podmorske instalacije (kabela ili cjevovoda). Znači: ne sidri se.\nNa karti istu stvar kažu vijugava magenta crta (kabel) i isprekidana magenta crta s natpisom (cjevovod): iznad njih su zabranjeni sidrenje i koćarenje.\nOstali znakovi sidra na karti: crno uspravno sidro je sidrište, prekriženo sidro zabrana sidrenja, sidro u isprekidanom okviru sidrište za brodove s opasnim teretom.",
		ref: "Usmeni 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "Što signalizira narančasta ili žuta plutača u moru?",
		answer:
			"Ispod nje je ronilac, a na površini vuče žutu ili narančastu plutaču od najmanje 30 cm (NN 72/21, čl. 51.). Mjesto ronjenja ronilac rekreativac označava plutačom narančaste ili crvene boje, najmanje 30 cm, ili ronilačkom zastavicom (narančasti pravokutnik s bijelom dijagonalom ili zastava A; NN 47/99, čl. 4.). Noću plutača ima bljeskalicu vidljivu najmanje 300 m.\nUspori i drži najmanje 50 m od oznake: ronilac je negdje ispod, a ne nužno točno ispod plutače.",
		ref: "Usmeni 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Kako čitaš oznaku svjetionika: boju svjetla, domet i visinu iznad mora?",
		answer:
			"Redoslijed zapisa je boja, ritam, period (s), visina (m) i domet (M). Boje: B bijelo, C crveno, Z zeleno, Ž žuto.\nRitmovi: F stalno, Fl (Bl) bljesak, Oc (Pk) prekidno, Iso (Izo) svjetlo i tama jednako, LFl (DBl) dugi bljesak od najmanje 2 s, Q (K) brzi i VQ (VK) vrlo brzi bljeskovi.\nPrimjer: B C Bl(4) 10s 21m 15-10M. Svjetlo je bijelo i crveno (u različitim sektorima), bljeska u grupama od četiri, grupa se ponavlja svakih 10 s, svjetlo je 21 m iznad mora, a bijelo se vidi 15 milja, crveno 10 milja.\nDrugi primjer: B Izo 4s 12m 6M je bijelo svjetlo, jednako svjetla i tame, period 4 s, 12 m iznad mora, domet 6 milja.\nPlovi u bijelom sektoru. Ako svjetlo promijeni boju, promijeni kurs i vrati se u bijelo. Pot je sektor zatamnjenja, u kojem se svjetlo ne vidi.",
		ref: "Usmeni 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Koji vjetar puše s kojeg smjera na ruži vjetrova?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nVjetar se imenuje po smjeru odakle puše.\nBura je hladna i suha s kopna, jugo toplo i vlažno s mora, maestral ljetni vjetar s mora i znak lijepog vremena.\nRuža na karti služi za kurs i azimut: 0° je sjever, 90° istok, 180° jug, 270° zapad, u smjeru kazaljke.",
		ref: "Usmeni 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Koja je vrsta morskog dna najpogodnija za sidrenje i koje sidro upotrijebiš?",
		answer:
			"Mulj i pijesak su najbolje dno, jer se sidro lijepo ukopa (pijesak dobro drži samo po mirnom vremenu). Šljunak drži slabije, dobro samo po mirnom vremenu. Kamen je najgore: sidro ne drži ili se zaglavi. Vrstu dna vidiš na karti po slovima M, P, Š, K.\nDanforth je plosnato sidro s dva široka kraka, dobro u pijesku i mulju. Hall ima pomične krake i ide na veće brodove. Mačak ima četiri kraka i ide na male brodice.\nLanca ili konopa daj 3 do 4 puta dubinu po lijepom vremenu, više kad puše.",
		ref: "Usmeni 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koliko konopa moraš imati na brodu?",
		answer:
			"Na svim područjima plovidbe najmanje 3 užeta za vez (svako duljine kao brodica, a ne manje od 5 m) i uže za tegalj dugo 4 duljine brodice, uz sidro sa sidrenim užetom ili lancem.\nZa vez bokom koriste se pramčani, krmeni i špring.",
		correction: "Danas vrijedi duljina užeta kao brodica, a ne manje od 5 m.",
		ref: "Usmeni 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Što je nužna oprema na brodu, a što je poželjno još imati?",
		answer:
			"Obavezno svugdje: sidro sa sidrenim užetom ili lancem i rezervno uže ili lanac, bitva na pramcu (preko 6 m i na krmi), 3 užeta za vez duljine kao brodica, a ne manje od 5 m, uže za tegalj od 4 duljine brodice, vodootporna svjetiljka, 2 kutije šibica ili upaljač, kablić s ispolcem, posuda za smeće i navigacijska svjetla noću. Uz ugrađeni motor posuda za otpadno ulje i upijač, a u IV bez motora 2 vesla. Prsluk za svaku osobu.\nKutija prve pomoći od IIIc do III. Radarski reflektor od IIIc dalje ako je brodica brža od 20 čvorova; sporija ga treba u III, II i I. Od IIIb rezervno sidro i zvučno sredstvo. Od IIIa kormilarenje u nuždi (jedrilica ili jedan ugrađeni motor). Od III kolut za spašavanje, GNSS, osvijetljeni kompas, dalekozor, ažurirane karte, pribor za rad na karti, Peljar za male brodove i popis svjetala i signala za maglu.\nSplav za spašavanje: osobna brodica u II i I, gospodarska u III, II i I.\nTek u II i I: VHF DSC (brodica građena prije 1. srpnja 2006. smije imati običan VHF dok ne ugrađuje novu postaju), prsluk sa zviždaljkom i svjetlom, 3 rakete s padobranom, 3 ručne buktinje i dimni signal. Samo u I: EPIRB.\nDetektor CO tablica traži uz upute na točke 4.1.23 do 4.1.30, i za osobne brodice. Te točke pišu za gospodarske brodice: drvenu s potpalubnim prostorom za putnike ili posadu, od drugog materijala s benzinskim motorom ispod palube i svaku s potpalubnom kuhinjom s plinom. Detektor ide u kabine za spavanje, kuhinju sa sudoperom i zatvoreni zahod. Brodica s nastambom treba aparat za gašenje od najmanje 1 kg praha, 3 kg CO2 ili 1,8 l pjene, a otvorena brodica s izvanbrodskim benzinskim motorom jačim od 25 kW na krmenom zrcalu i prijenosnim spremnikom na otvorenom aparat od najmanje 2 kg praha, 5 kg CO2 ili 1,8 l pjene, u svim područjima. Skuter: sigurnosna narukvica, a svi na njemu nose prsluk i kacigu. Otvorene brodice i gumenjaci brži od 20 čvorova također trebaju narukvicu.\nPoželjno povrh obaveznog (dobra praksa, nije propis): rezervno sidro i u IV i IIIc, 2 vesla ili pomoćni motor, čaklja (mezomarinero), kanta s rezervnim gorivom, dovoljno pitke vode, kaciga i zviždaljka.",
		correction:
			"Danas oprema ovisi o području plovidbe (NN 13/20 i NN 52/20), a ne o duljini brodice.",
		ref: "Usmeni 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Koji su radni kanali za radio-telefoniju?",
		answer:
			"Kanali su 1 do 28 i 60 do 88, a kanal 70 je samo DSC.\nKanal 16 (156,8 MHz): pogibelj, sigurnost i pozivanje, obalne postaje ga slušaju neprekidno.\nLučka kapetanija 10, marine 17 (snaga do 1 W), lučke uprave 09, peljari 12.\nRadni kanal dogovoriš pozivom na 16, a poziv na 16 smije trajati najviše jednu minutu.",
		ref: "Usmeni 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pravilno javljaš opasnost radiom?",
		answer:
			"MAYDAY šalješ samo kad su ljudi ili plovilo u neposrednoj životnoj opasnosti, na primjer kad čovjek padne u more i ne možeš ga odmah izvući. Kanal 16, snaga 25 W, odluku donosi voditelj.\nRedom: 1. MAYDAY triput. 2. Ovdje i triput ime brodice, pa pozivni znak. 3. MAYDAY i jednom ime i pozivni znak. 4. Pozicija. 5. Vrsta opasnosti. 6. Vrsta pomoći koju trebaš. 7. Broj osoba i ostale važne informacije. 8. Prijem (OVER).\nMožeš ga javiti i telefonom: MRCC Rijeka 195 ili 112. Ako imaš DSC, prvo pritisni crvenu tipku DISTRESS, pa odmah MAYDAY glasom na kanalu 16.\nMAYDAY RELAY šalješ kad primijetiš tuđu pogibelj, a plovilo u nevolji se samo ne može javiti. Dok traje akcija, postaja koja je vodi traži tišinu s SEELONCE MAYDAY, a ukida je s SEELONCE FEENEE.\nPrimjer: MAYDAY, MAYDAY, MAYDAY. Ovdje brodica Galeb, Galeb, Galeb, pozivni znak Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, brodica Galeb, 9A2817. Pozicija 43 stupnja 20 minuta sjever, 016 stupnjeva 18 minuta istok. Požar u prostoru motora, ne možemo ga ugasiti. Trebamo hitnu pomoć. Na brodici su četiri osobe. Prijem.",
		correction:
			"Čovjek u moru: ako ga izgubiš iz vida ili ga ne možeš izvući, odmah javi MAYDAY na kanalu 16 ili nazovi 195 (MRCC Rijeka).",
		ref: "Usmeni 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kako određuješ kurs s karte trokutima?",
		reworded: true,
		answer:
			"Kurs je kut između sjevera i pramca, azimut je kut između sjevera i objekta. Oba se broje od 0° do 360° u smjeru kazaljke na satu.\nKurs s karte: jedan trokut položi na crtu kursa od polazne do dolazne točke, drugim ga klizi bez okretanja dok rub ne prođe središtem najbliže ruže, pa na rubu ruže očitaj kut. Da ne pogriješiš za 180°, zamisli pramac u središtu ruže okrenut kamo ploviš.\nPovratni kurs je kurs plus ili minus 180° (45° daje 225°).",
		ref: "Usmeni 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kako izračunavaš udaljenost na nautičkoj karti?",
		reworded: true,
		answer:
			"Jedan krak šestara stavi na polaznu točku, drugi na dolaznu. Ne mijenjaj razmak i prenesi šestar na skalu širine uz lijevi ili desni rub karte, otprilike u visini rute. Očitaj milje i kabele.\nNikad ne mjeri na skali dužine, jer je minuta dužine kraća od milje.\n1 NM je 1852 m i jednaka je 1 minuti širine, a 1 kabel je desetina milje. Put je brzina puta vrijeme, a čvor je jedna milja na sat.",
		ref: "Usmeni 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Hoće li te na ispitu tražiti da zavežeš čvor i koji?",
		reworded: true,
		answer:
			"Ispitivači mogu tražiti uzao, pa vjerojatno ćeš vezati jedan ili dva, najčešće pašnjak. Najčešći su muški, zastavni, vrzni, pašnjak, osmica i sidreni uzao.\nPašnjak je čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i za spašavanje osobe.\nVežeš ga ovako: na stojećem dijelu napravi malu petlju, slobodni kraj provuci kroz petlju odozdo, obiđi njime stojeći dio sa stražnje strane i vrati ga natrag kroz istu petlju pa zategni. Pomoć za pamćenje: zec izađe iz rupe, obiđe drvo i vrati se u rupu.",
		ref: "Usmeni 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što je azimut?",
		answer:
			"Azimut je kut između smjera sjevera i smjera prema nekom objektu, na primjer svjetioniku. Broji se od 0° do 360° u smjeru kazaljke na satu.\nKurs je kut između sjevera i pramca brodice.",
		ref: "Usmeni 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Kako određuješ azimut?",
		reworded: true,
		answer:
			"Azimut je kut od sjevera do objekta. Na karti ga čitaš istim postupkom kao kurs: dva trokuta prenesi crtu do središta najbliže ruže i očitaj kut na rubu ruže.\nKompasni azimut prvo ispravi za devijaciju i varijaciju, pa tek onda crtaj, i to kao crtu od objekta. Dva istovremena azimuta na dva objekta daju poziciju u sjecištu crta, a najbolje je kad se crte sijeku blizu pravog kuta.\nDrugi način je pramčani kut: objekt izmjeriš pod 45° od pramca, pa kad je po boku (90°). Put prijeđen između ta dva mjerenja jednak je udaljenosti od objekta po boku.",
		ref: "Usmeni 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Voda prodire u brodicu i vani je nevrijeme. Što napraviš?",
		answer:
			"Svi odmah oblače prsluke. Izbacuj vodu pumpom ili kablićem i zatvori rupu (čep, krpa, jastuk), provjeri otvorene ventile.\nPreko VHF-a na kanalu 16 javi MAYDAY s pozicijom, opasnošću, pomoći koju trebaš i brojem osoba. Ako imaš DSC, pritisni DISTRESS. Možeš zvati i MRCC Rijeka 195 ili 112.\nAko brodicu ne možeš spasiti, makni je s plovnog puta i nasukaj na pogodno dno. Napuštanje naređuje voditelj, a uzimaš sve što pluta.",
		ref: "Usmeni 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt:
			"Situacija je sljedeća: Motor se pokvari i ugasi. Što ćeš napraviti?",
		answer:
			"Prvo pazi da te vjetar ili struja ne nose na obalu ili hrid, i ako je dovoljno plitko, usidri se. Zatim mirno traži kvar: provjeri redom gorivo, dovod goriva, ulje, hlađenje, akumulator i je li vijak slobodan.\nAko ne možeš pokrenuti motor, a nema neposredne opasnosti za ljude, javi PAN PAN na kanalu 16: pozicija, kvar i traženu pomoć (na primjer tegalj), broj osoba.\nAko je preduboko za sidro, a nosi te val, zavlačno sidro drži pramac prema valu i usporava zanošenje.",
		ref: "Usmeni 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt: "Pročitaj ime otoka, ali pomoću međunarodne tablice sricanja slova",
		answer:
			"Sričeš po međunarodnoj tablici: A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nOtok Vis: Victor, India, Sierra.\nČ, Ć, Đ, Š i Ž nema u tablici: sriči osnovno slovo i po potrebi reci da ima kvačicu.",
		ref: "Usmeni 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Što napraviti s otpadnim uljem iz motora? Gdje ga odložiti?",
		answer:
			"Otpadno ulje i filteri idu u posudu za otpadno ulje na brodici, a predaješ ih na obali. Posuda za otpadno ulje je obavezna kod ugrađenog motora.\nZauljenu vodu iz kaljuže ne pumpaj u more: upij ulje i predaj ga u luci.\nAko ulje iscuri u more: zaustavi izvor, ogradi mrlju, pokupi upijačima i odmah javi lučkoj kapetaniji ili na 195.",
		ref: "Usmeni 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "Kako izgleda postupak točenja goriva?",
		answer:
			"1. Pristani i čvrsto veži brodicu. 2. Ugasi motor i sve što može iskriti. 3. Iskrcaj putnike, na brodici ostaje samo posada. 4. Zabrani pušenje i otvoreni plamen. 5. Stavi aparat za gašenje u pripravu. 6. Zatvori otvore na palubi. 7. Odvedi statički elektricitet. 8. Toči, a voditelj je cijelo vrijeme uz mjesto točenja. 9. Nakon točenja provjetri prostor motora i spremnika. 10. Tek onda upali motor i ukrcaj putnike.\nProliveno gorivo nikad ne ispiri vodom: pobriši ga suhom krpom ili upijačem.",
		ref: "Usmeni 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "Što sve ima uz kormilo na brodici?",
		answer:
			"Oko kormila: kormilo, ručica mjenjača (prije paljenja u leru), sigurnosna vrpca (naprava za zaustavljanje u nuždi) na vanbrodskom motoru, instrumenti motora i VHF postaja nadohvat ruke s mjesta upravljanja.\nInstrumenti: manometar (tlak ulja), termometar, brojač okretaja, voltmetar, ampermetar i nivokaz goriva. Normalno je oko 3 bara tlaka ulja i 60 do 80 °C, ovisno o motoru.\nOd područja IIIa jedrilica ili brodica s jednim ugrađenim motorom mora imati i uređaj za kormilarenje u nuždi.\nUz to magnetski kompas s nemagnetskim kotlom, kardanskim ovjesom, pramčanicom i rasvjetom. Mobitel i željezo drži dalje od kompasa.",
		ref: "Usmeni 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
