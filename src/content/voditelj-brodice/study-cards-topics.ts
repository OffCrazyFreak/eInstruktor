import type { IStudyCard } from "@/content/types";

// Page 6 of the owner's Q&A doc: the list of exam topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "Koje su kategorije A i B i što smiješ s njima?",
		reworded: true,
		answer:
			"Kategorija A (od 15 godina): brodica za osobne potrebe duga do 7 m s motorom do 15 kW, u područjima IIIa, IIIb, IIIc i IV, dakle najviše 6 NM od obale.\nKategorija B (od 16 godina): područja III i IV, dakle do 12 NM od obale, i jahta do 18 m za osobne potrebe ili iznajmljena bez posade. B pokriva sve što smije A.\nBrodicom s motorom jačim od 15 kW smiješ upravljati tek s 18 godina.",
		ref: "Teme 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt: "Koje su granice plovidbe i koliko su udaljene od obale?",
		reworded: true,
		answer:
			"I: sva mora. II: do 20 NM od najbliže obale. III: do 12 NM. IIIa: do 6 NM. IIIb: do 3 NM. IIIc: do 1 NM. IV: luke, zaljevi, ušća rijeka i rijeke dokle su plovne s mora.\nUdaljenost se mjeri od najbliže obale kopna ili otoka. 1 NM je 1852 m.",
		correction:
			"Danas vrijedi: područja se dijele po udaljenosti od obale (NN 13/20, čl. 37).",
		ref: "Teme 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Koje čvorove moraš znati (pašnjak, muški, zastavni, osmica, vrzni) i čemu služe?",
		reworded: true,
		answer:
			"Pašnjak: čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i spašavanje osobe.\nMuški uzao: spaja dva konopa iste debljine.\nZastavni uzao: spaja dva konopa različite debljine.\nOsmica: zadebljanje na kraju da konop ne isklizne kroz koloturnik ili rupu.\nVrzni uzao: brzi vez za stup, ogradu ili bitvu, i za vješanje bokobrana. Za duži vez osiguraj ga još jednim polu-uzlom.\nNa ispitu ćeš najčešće vezati pašnjak.",
		ref: "Teme 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Što moraš znati o radu na karti: pozicija, kurs, azimut, udaljenost i oznake?",
		reworded: true,
		answer:
			"Pozicija: prvo širina (N), pa dužina (E), na primjer 43° 25,6' N, 16° 38,7' E. Dva načina: 1. dva istovremena azimuta na dva objekta, pozicija je u sjecištu crta. 2. Pramčani kut: objekt izmjeriš pod 45° od pramca, pa opet kad je točno po boku (90°). Prijeđeni put između ta dva mjerenja (put = brzina x vrijeme) jednak je udaljenosti od objekta po boku. S radarom poziciju daju i azimut i udaljenost na jedan objekt.\nKurs je kut između sjevera i pramca, azimut je kut između sjevera i objekta. Oba se broje od 0° do 360° u smjeru kazaljke na satu.\nKurs s karte: jedan trokut položi na crtu kursa od polazne do dolazne točke, drugim ga klizi bez okretanja dok rub ne prođe središtem najbliže ruže, pa na rubu ruže očitaj kut. Da ne pogriješiš za 180°, zamisli pramac u središtu ruže okrenut kamo ploviš.\nPovratni kurs je kurs plus ili minus 180° (45° daje 225°).\nJedan krak šestara stavi na polaznu točku, drugi na dolaznu. Ne mijenjaj razmak i prenesi šestar na skalu širine uz lijevi ili desni rub karte, otprilike u visini rute. Očitaj milje i kabele.\nNikad ne mjeri na skali dužine, jer je minuta dužine kraća od milje.\n1 NM je 1852 m i jednaka je 1 minuti širine, a 1 kabel je desetina milje. Put je brzina puta vrijeme, a čvor je jedna milja na sat.\nSvjetionik: zapis ima boju, ritam, period, visinu i domet, na primjer B C Bl(4) 10s 21m 15-10M. Plovi se u bijelom sektoru.\nZnakovi: vijugava ljubičastocrvena (magenta) crta je kabel, isprekidana magenta crta s natpisom (npr. Oil, Gas) cjevovod (iznad njih je zabranjeno sidrenje). Crno uspravno sidro je sidrište, prekriženo sidro zabrana sidrenja, a sidro i plamen u isprekidanom magenta okviru sidrište za brodove s opasnim teretom. Dno označavaju slova M (mulj), P (pijesak), Š (šljunak), K (kamen), Šk (školjke), Hr (hrid).\nSektor svjetla u kojem se svjetlo ne vidi označen je s Pot (zatamnjenje), a crveni sektori pokrivaju plićine i hridi.\nMarina je jedrilica u krugu, a pilotska (peljarska) stanica krug s okomitom crtom. Karte imaju i znakove za lučku kapetaniju, carinarnicu, crpku za gorivo i plutaču za vez.",
		ref: "Teme 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt: "Koje elektroničke uređaje (GPS, radar) koristiš i čemu služe?",
		reworded: true,
		answer:
			"Radar mjeri azimut i udaljenost objekta i radi u magli i po mraku.\nDubinomjer radi na jeku ultrazvučnog impulsa koji se odbija od dna.\nBrzinomjer mjeri brzinu kroz vodu, a GPS brzinu preko dna.\nGPS (GNSS) daje poziciju izravno, ali zbrojenu poziciju moraš znati izračunati kad GPS zakaže: kurs, brzina i vrijeme od zadnje sigurne točke.\nElektroničke karte (ENC) ažuriraju se kao i papirnate.",
		ref: "Teme 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Što moraš znati o IALA A sustavu: lateralne i kardinalne oznake, usamljena opasnost, sigurne vode i posebne oznake?",
		reworded: true,
		answer:
			"IALA regija A (Jadran): crveno je lijevo, zeleno desno, gledano s mora prema luci.\nLateralne: lijevo crveno, valjak, crveno svjetlo. Desno zeleno, stožac vrhom gore, zeleno svjetlo.\nKardinalne: crno-žute s dva crna stošca. N vrhovi gore, S dolje, E baza uz bazu, W vrh uz vrh. Prolaziš sa strane po kojoj se oznaka zove. Svjetlo je bijelo i brzo bljeska, a broj bljeskova prati sat: E 3, S 6 i dugi, W 9, N neprekidno.\nUsamljena opasnost: crno-crvena, dvije crne kugle, bijelo svjetlo Fl(2).\nSigurne vode: crveno-bijele okomite pruge, crvena kugla.\nPosebne oznake: žute, žuti X, žuto svjetlo.\nNova opasnost: plavo-žute pruge, žuti križ.",
		ref: "Teme 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Kako prepoznaješ brodicu po njezinim svjetlima: plovi li i kako je vidiš?",
		reworded: true,
		answer:
			"Čitaj svjetla ovim redom: 1. Kreće li se plovilo? Usidreno ima samo bijelo kružno svjetlo (od 50 m dva). 2. Kako ga vidiš: koja svjetla i iz kojeg smjera. 3. Što je to plovilo.\nJarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorna brodica kraća od 7 m i ne brža od 7 čvorova smije nositi samo bijelo kružno (bočna ako može). Motorno plovilo kraće od 12 m nosi bočna i bijelo kružno, 12 do 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola. Po želji smije dodati crveno iznad zelenog kružnog na vrhu jarbola, ali ne uz trobojnu.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže. Nasukano nosi svjetla sidrenja i dva crvena kružna u okomici.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je tegalj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.",
		ref: "Teme 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Što znače dnevne oznake (kugle i stošci)?",
		reworded: true,
		answer:
			"Svi dnevni znakovi su crni.\nKugle broje nevolju: jedna kugla je sidro, dvije kugle u okomici znače nesposoban za manevar, tri kugle nasukan.\nKugla, dvostruki stožac spojen bazama, kugla: ograničene sposobnosti manevriranja. Valjak: ograničen gazom.\nDva stošca spojena vrhovima: ribolov. Stožac vrhom prema dolje: jedrilica na motor.\nDvostruki stožac spojen bazama na tegljaču i teglju: tegalj dulji od 200 m. Tri kugle (na vrhu jarbola i dvije sa strane): brod čisti mine. Peljarski brod danju ističe zastavu H (bijelo-crvena), po hrvatskom pravilniku o peljarenju, a ne po COLREG-u.",
		ref: "Teme 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Koje zvučne signale daješ i koji vrijede u smanjenoj vidljivosti?",
		reworded: true,
		answer:
			"Kratki signal traje oko 1 s, dugi 4 do 6 s.\nKad se plovila vide: 1 kratki znači mijenjam kurs udesno, 2 kratka ulijevo, 3 kratka vozim krmom, 5 ili više kratkih ne razumijem tvoju namjeru, oprez. Jedan dugi javlja da dolaziš iza zavoja ili rta.\nSmanjena vidljivost, signal se ponavlja najmanje svake 2 minute: motorno plovilo u vožnji 1 dugi, motorno koje stoji 2 duga, jedrilica, ribar, tegljač, nesposoban ili ograničen manevriranjem ili gazom dugi i 2 kratka.\nUsidreno plovilo zvoni oko 5 s najmanje jednom u minuti. Nasukano daje 3 udarca zvona, zvonjavu i opet 3 udarca. Plovilo kraće od 12 m ne mora davati ove signale, ali mora dati neki drugi učinkovit zvučni signal, najviše svake 2 minute.\nPretjecanje u uskom kanalu: 2 duga i 1 kratki znače želim proći s tvoje desne strane, 2 duga i 2 kratka s tvoje lijeve. Pristanak je dugi, kratki, dugi, kratki. Bez pristanka ne pretječeš.\nPeljarski brod uz svoj signal smije dati 4 kratka.",
		ref: "Teme 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Tko se kome uklanja kad se brodovi susreću, križaju ili pretječu?",
		reworded: true,
		answer:
			"Protukurs: oba motorna plovila skreću udesno.\nKrižanje kurseva dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane. Skreće udesno i prolazi iza krme drugog. Plovilo s prednošću zadržava kurs i brzinu.\nPretjecanje: pretječeš kad prilaziš više od 22,5° iza poprečnice, i tada se uvijek ti uklanjaš. Smiješ proći s bilo koje strane, ali mu ne presijecaj kurs ispred pramca.\nPlovilo koje izlazi iz luke ima prednost pred onim koje ulazi. Unutar 1 NM od ulaza u luku plovila do 20 m ipak se sklanjaju većima.\nRedoslijed prednosti: nesposoban i ograničen manevriranjem, ribar, jedrilica pod jedrima, motorno plovilo. Motorno se uklanja svima iznad sebe.\nJedrilice: ako primaju vjetar u različite bokove, uklanja se ona kojoj vjetar puše slijeva. Ako u isti bok, uklanja se ona u privjetrini.\nAko se plovilo koje se mora ukloniti ne uklanja, plovilo s prednošću daje pet kratkih signala. Ako i tada ništa, smije manevrirati samo, a kad sudar ne može izbjeći samo ono drugo, mora. Tada ne skreće ulijevo prema plovilu koje mu je s lijeve strane.",
		correction:
			"Veličina plovila sama ne daje prednost: vrijedi redoslijed iz odgovora, a u uskom kanalu ne ometaš veliki brod koji može ploviti samo kanalom.",
		ref: "Teme 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Kako dozvati u pomoć, SAR službe?",
		answer:
			"Vizualno: crvena raketa s padobranom ili buktinja, narančasti dim, vatra na brodici koja daje gusti dim, polagano dižeš i spuštaš raširene ruke, SOS svjetlom ili zvukom, neprekidno trubljenje, pucnji svake minute.\nRadio: MAYDAY triput na kanalu 16, a s DSC uređajem prvo tipka DISTRESS.\nTelefon: MRCC Rijeka 195, uz to 112 i VHF kanal 16.\nMRCC Rijeka vodi traganje i spašavanje na moru. Pod-središnjice su lučke kapetanije u Puli, Rijeci, Senju, Zadru, Šibeniku, Splitu, Pločama i Dubrovniku. Opasnost i onečišćenje javi s točnom pozicijom i čekaj upute.",
		ref: "Teme 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koju opremu za spašavanje imaš na brodici?",
		reworded: true,
		answer:
			"Osobna sredstva: prsluk za spašavanje, kolut, odijelo, termozaštita. Zajednička: čamac i splav za spašavanje.\nPrsluk mora biti odobrenog tipa i prave veličine, za svaku osobu na brodici. U područjima II i I ima i zviždaljku i svjetlo, a isto vrijedi za brodicu bržu od 20 čvorova koja plovi noću.\nKolut za spašavanje treba od područja III dalje.",
		ref: "Teme 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Što radiš kod požara, ulaska vode, nasukavanja i čovjeka u moru (MOB)?",
		reworded: true,
		answer:
			"Požar: gasi odmah prijenosnim aparatom, ugasi motor i zatvori gorivo i plin, okreni brodicu da vjetar odnosi plamen i dim od ljudi, mlaz usmjeri u podnožje plamena. Gorivo i struju ne gasi vodom. Ako ne uspiješ: prsluci, signal pogibelji, napuštanje po naredbi voditelja.\nProdor vode: izbacuj vodu pumpom ili kablićem i zatvori rupu (čep, krpa, jastuk). Ako brodicu ne možeš spasiti, makni je s plovnog puta i nasukaj na pogodno dno, pazeći prvo na ljude.\nNasukavanje: ne vozi odmah punim gasom krmom. Prvo provjeri dno, štetu i prodire li voda.\nČovjek u moru (MOB): kormilo odmah na stranu pada i dozovi ostale, baci kolut, jedna osoba stalno pokazuje gdje je osoba u moru, označi poziciju, smanji brzinu i vrati se u krugu. Priđi polako pramcem u vjetar i val, a prije izvlačenja motor u ler ili ugasi. Ako izgubiš osobu iz vida, MAYDAY na kanalu 16 ili 195.",
		correction:
			"Čovjek u moru: ako ga izgubiš iz vida ili ga ne možeš izvući, odmah javi MAYDAY na kanalu 16 ili nazovi 195 (MRCC Rijeka).",
		ref: "Teme 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Što moraš znati o vjetrovima i vremenskim pojavama: ciklona, anticiklona, kumulonimbus, bura, jugo, tramontana?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nVjetar se imenuje po smjeru odakle puše.\nBura (NE): hladna i suha, puše s kopna naglo i na udare (refule), može postati orkanska i najopasniji je vjetar na Jadranu. Najavljuje je bijela kapa oblaka na primorskim planinama, suh i proziran zrak i tlak koji raste. Uz buru je razina mora niža (oseka). Čim vidiš znakove, odmah u najbliži zaklon.\nJugo (SE): topao i vlažan, puše s mora ujednačeno, jača postupno i diže velike duge valove, uz oblake i kišu. Najavljuju ga tlak koji pada, sumaglica na jugoistoku i sve više oblaka. Uz jugo je razina mora viša (plima).\nMaestral (NW): ugodan ljetni vjetar, počinje prije podne, najjači je rano poslijepodne i slabi prema zalasku sunca. Redoviti maestral znači stabilno lijepo vrijeme. Noću ga zamijeni slabi burin s kopna.\nNevera je kratka i jaka ljetna oluja sa zapada uz grmljavinu. Donosi je kumulonimbus. Čim vidiš visoke tamne oblake na zapadu, u najbližu luku ili uvalu. Lebić (SW) čini nemirnima luke otvorene prema jugozapadu.\nAnticiklona je visok tlak i lijepo vrijeme. Ciklona je nizak tlak i ružno vrijeme, a vjetar kruži suprotno od kazaljke. Nagli pad tlaka znači nevrijeme.\nMagla je kad je vidljivost ispod 1 km, sumaglica 1 do 10 km.\nPlima i oseka nastaju od privlačenja Mjeseca i Sunca, a na Jadranu je razlika do otprilike 1 m.\nPrognoza: DHMZ i PMC Split. Prije isplovljenja pitaj lučku kapetaniju ili meteo.hr, a na moru slušaj Rijeka, Split i Dubrovnik radio na VHF-u. Snimljeno izvješće za srednji Jadran neprekidno se ponavlja i na kanalu 67 (stariji priručnici navode svakih desetak minuta).",
		ref: "Teme 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt: "Što propisuju odredbe u lukama i koji je pravni režim?",
		reworded: true,
		answer:
			"Red u luci provodi tijelo koje upravlja lukom (lučka uprava, koncesionar), a nadzor ima lučka kapetanija.\nU luci je zabranjeno kupati se, plivati i roniti (bez iznimke, isto na prilazima luka i u kanalima kojima se plovi), zavarivati i ložiti vatru, vezati se za objekte sigurnosti plovidbe i naprave koje nisu za vez te držati vijak u pogonu osim za potreban manevar (NN 72/21, čl. 45. i 49).\nGlisirati se smije samo dalje od 300 m od obale (NN 52/25, čl. 50).\nDobra praksa: gorivo toči tek kad se putnici iskrcaju, a ukrcaj ih kad je gorivo natočeno.\nPlovila do 20 m sklanjaju se većima u luci i unutar 1 NM od ulaza u luku.\nDo 300 m od obale i u uskim kanalima najviše 8 čvorova (NN 52/25).\nPravni režim (slika) su najvjerojatnije morski prostori iz Pomorskog zakonika. Nisu u službenom programu ispita za B, ali ih je dobro znati:\nUnutarnje morske vode su luke, zaljevi i more između crte niske vode i ravne polazne crte. Teritorijalno more je pojas širok 12 NM od polazne crte. U njima Hrvatska ima suverenitet.\nStrano plovilo kroz teritorijalno more smije neškodljivo proći najkraćim uobičajenim putem, bez prekida i odgode. Stati i sidriti smije samo zbog redovite plovidbe, više sile, nevolje na moru ili da pomogne drugima.\nGospodarski pojas je more od vanjske granice teritorijalnog mora prema pučini, a epikontinentalni pojas morsko dno i podzemlje izvan teritorijalnog mora. U njima Hrvatska ima suverena prava i jurisdikciju.",
		ref: "Teme 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Koja pravila vrijede za plovidbu blizu obale, plivača, ronilaca i skutera?",
		reworded: true,
		answer:
			"Najmanja udaljenost od obale: plovilo kraće od 15 m 50 m, od 15 do 30 m 150 m, 30 m i dulje 300 m. Bliže smiješ samo pri uplovljavanju u luku, ulasku na sidrište ili pristajanju, i tada moraš usporiti toliko da možeš brzo skrenuti ili stati.\nGlisiranje samo dalje od 300 m od obale. Do 300 m od obale najviše 8 čvorova.\nPlivači i kupalište: plivači su unutar ograde kupališta, a na prirodnom kupalištu najviše 100 m od obale. Ne sidri bliže od 150 m od obale prirodnog kupališta, a od ograde uređenog kupališta plovilo kraće od 15 m drži 50 m. U lukama, na prilazima luka i u kanalima kojima se plovi kupanje, plivanje i ronjenje su zabranjeni (NN 72/21, čl. 49).\nRonilac na površini vuče žutu ili narančastu plutaču od najmanje 30 cm (NN 72/21, čl. 51.). Mjesto ronjenja označava se plutačom narančaste ili crvene boje, najmanje 30 cm, ili ronilačkom zastavicom (narančasta s bijelom dijagonalom ili zastava A; NN 47/99, čl. 4.). Uspori i drži najmanje 50 m od oznake, jer je ronilac negdje ispod.\nSkuter smije samo u području IIIc, a svi na njemu nose prsluk i kacigu, uz sigurnosnu narukvicu.",
		correction:
			"Danas vrijedi NN 52/25: udaljenost od obale ovisi o duljini plovila.",
		ref: "Teme 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Što moraš znati o nacionalnoj zastavi, upisu plovila, registraciji, pregledima, oznakama i imenu te opremi?",
		reworded: true,
		answer:
			"Upis je obavezan za brodicu dulju od 2,5 m ili s motorom jačim od 5 kW. Kapetanija izdaje upisni list, a on i uvjerenje voditelja uvijek moraju biti na brodici.\nOznaka: ST 123456 za osobnu brodicu, 123456 ST za gospodarsku, RH 123456 ST za javnu. Motor jači od 15 kW traži policu obveznog osiguranja.\nPregledi: osnovni prije upisa, redovni (gospodarske i javne svake 2 godine, a na suhom svake 4 godine; osobne dulje od 7 m ili jače od 15 kW svakih 5 godina, ako imaju barem jedno od ovoga: zahod, zatvorenu kuhinju s ugrađenim plinskim uređajem, izvedbu za boravak više dana na moru, motor ugrađen u potpalublje ili ugrađeni spremnik benzina), izvanredni nakon nesreće, većeg popravka ili preinake, pri prelasku s osobne na gospodarsku namjenu, pri promjeni područja plovidbe, kad postoji opravdana sumnja u sposobnost za plovidbu i kad je redovni pregled odgođen. Brodice starije od 20 godina idu na redovni pregled na suhom.\nOprema ovisi o namjeni i području plovidbe: sidro s užetom ili lancem, 3 užeta za vez duljine kao brodica, a ne manje od 5 m, uže za tegalj od 4 duljine brodice, vodootporna svjetiljka, prsluk za svaku osobu.\nZastava: hrvatska brodica vije zastavu Republike Hrvatske na krmenom zastavnom koplju (jedrilica na sošnjaku ili u visini vrha sošnjaka). Obavezno je vijati je danju, od izlaska do zalaska sunca: u luci i na sidrištu, u unutarnjim morskim vodama i teritorijalnom moru i kad stupaš u vezu s drugim plovilima. Voditelja koji je ne vije Pomorski zakonik kažnjava.\nStrana brodica u našim vodama vije zastavu svoje države i hrvatsku, osim u neškodljivom prolazu. Običaj je: svoju na krmi, hrvatsku naprijed na povišenom mjestu.\nSignalne zastave: kruta zastava A (najmanje 1 m) na brodu zauzetom ronilačkim radovima, H na peljarskom brodu. Zastavama signalnog kodeksa brodica se kiti za svečane prigode.",
		correction:
			"Danas vrijedi: osnovni pregled je samo prije upisa u upisnik, a prelazak s osobne na gospodarsku namjenu ili promjena područja plovidbe je razlog za izvanredni pregled (NN 13/20, Dodatak 12, t. 4.1. i 4.3.).",
		ref: "Teme 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Što moraš znati o tipovima brodica, stabilnosti, gazu, manevriranju i sidrenju?",
		reworded: true,
		answer:
			"Tipovi: pasara ima zrcalo na krmi, gajeta je široka sa šiljastim pramcem i krmom, guc je uža gajeta, leut ima istaknut kljun na pramcu, batana ima ravno dno i ravnu krmu.\nDimenzije su duljina, širina, visina i gaz. Stabilna je brodica koja se sama vraća u ravan položaj. Teret drži dolje, ravnomjerno i učvršćen.\nManevriranje: desnokretni vijak pri vožnji krmom zanosi krmu ulijevo, pa je lakše pristati lijevim bokom. Vožnjom krmom kormilo gotovo ne djeluje. Prilazi polako, pramcem u vjetar ili struju, a za vez bokom koristi pramčani, krmeni i špring.\nSidrenje: lanac ili konop 3 do 4 puta dubina po lijepom vremenu, više kad puše ili ostaješ preko noći. Najbolje dno su mulj i pijesak.\nMasa sidra po Pravilniku, glavno i pomoćno: 5 m 7 i 4 kg, 6 m 8 i 4 kg, 7 m 9 i 4 kg, 8 m 10 i 5 kg, 10 m 13 i 6 kg. Tradicionalno sidro mora biti 25% teže.\nNevrijeme: prsluci na sve, učvrsti teret, zatvori otvore, smanji brzinu. Primaj val koso u pramac, nikad okomito, i izbjegavaj val u bok. Na znakove bure odmah u zaklon.",
		correction:
			"Masa sidra ne ide po pravilu 1 kg po metru brodice: po tablici u Pravilniku (NN 13/20) brodica od 7 m treba glavno sidro od 9 kg.",
		ref: "Teme 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Što moraš znati o motoristici, brodskoj instalaciji i akumulatorima?",
		reworded: true,
		answer:
			"Motori: ugrađeni ili vanbrodski, benzinski (Otto) ili dizelski, dvotaktni ili četverotaktni.\nAkumulator daje istosmjernu struju. Ćelija ima 2 V, šest ćelija daju 12 V. Serijski spoj zbraja napon, paralelni kapacitet. Elektrolit stoji oko 1 cm iznad ploča i dolijeva se destilirana voda. Punjenje stvara eksplozivni plin, pa prozračuj i bez iskri. Osim olovnih postoje čelični te suhi zatvoreni i gel akumulatori.\nBrodske instalacije su svi cijevni i električni vodovi: električni vodovi, dovod goriva, uljni vodovi, rashladna voda motora, pitka i sanitarna voda te cjevovodi otpadnih tankova i kaljuže. Pod u prostoru motora treba biti od protukliznog lima, a svaku mrlju ulja ili goriva odmah obriši.\nZaštita mora: ulje, gorivo i smeće ne idu u more (MARPOL). Posuda za otpadno ulje je obavezna, otpadne vode idu u tank i prazne se u luci.",
		correction:
			"Za brodice vrijedi: Pravilnik (NN 13/20) zabranjuje ispuštanje ulja, sanitarnih otpadnih voda i smeća na bilo kojoj udaljenosti. MARPOL dopušta samo usitnjeni otpad od hrane na 12 NM ili dalje.",
		ref: "Teme 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Kako radiš s VHF uređajem i DSC-om: identifikacija, snaga odašiljanja, kanali 16 i 70?",
		reworded: true,
		answer:
			"Stanica ima primopredajnik, mikrotelefon, antenu i napajanje (istosmjerno). Snaga je najviše 25 W, a uređaj mora moći prijeći na 1 W. Ručni uređaji imaju 1 do 5 W.\nSpektar je 156 do 174 MHz, kanali 1 do 28 i 60 do 88. Kanal 16 je za pogibelj, sigurnost i pozivanje, a kanal 70 je samo za DSC i nije za govor. Hrvatska je GMDSS područje A1: domet VHF obalne postaje s kojom je moguće stalno DSC uzbunjivanje. DSC poziv nosi MMSI od devet znamenki, prve tri su država (238 za Hrvatsku). Pozivni znak brodice je 9A i četiri znamenke, na primjer 9A2817.\nPoziv na 16 traje najviše jednu minutu, pa prelazi se na radni kanal. Slušaj kapetaniju na 10, marine na 17, lučke uprave na 09, peljare na 12.\nSimpleks: slanje i prijem na istoj frekvenciji, govori jedan pa drugi, a riječ predaješ s Prijem (OVER). Brod-brod je uvijek simpleks. Dupleks: dvije frekvencije, razgovaraš kao telefonom, za vezu s obalnom postajom (na primjer kanal 23 Split radio).\nKoji poziv: MAYDAY kad su ljudi ili plovilo u neposrednoj životnoj opasnosti. PAN PAN kad je problem ozbiljan, ali bez neposredne opasnosti za život (kvar motora, ozljeda). SECURITE kad upozoravaš na opasnost za plovidbu. MAYDAY RELAY kad javljaš tuđu pogibelj, a plovilo u nevolji se samo ne može javiti. Rutinski poziv za sve ostalo.\nSlova sričeš po međunarodnoj tablici (Alfa, Bravo, Charlie...).",
		ref: "Teme 21",
		source: "qa-doc-question",
	},
];

export default studyCards;
