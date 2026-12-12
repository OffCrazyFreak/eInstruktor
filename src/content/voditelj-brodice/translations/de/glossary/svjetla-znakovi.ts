import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "Positionslicht",
		aka: ["Navigationslicht"],
		definition:
			"Licht, mit dem ein Fahrzeug nachts zeigt, was es ist und wohin es fährt. Es brennt von Sonnenuntergang bis Sonnenaufgang und tagsüber bei schlechter Sicht, zum Beispiel bei Nebel.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "Topplicht",
		definition:
			"Weißes Licht im Mast, das nach vorn und zu beiden Seiten bis etwas achterlicher als querab scheint (225°). Ein Maschinenfahrzeug führt es, ein Segelfahrzeug unter Segeln nicht.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "Seitenlicht",
		definition:
			"Grünes Licht an Steuerbord und rotes an Backbord, je 112,5° von vorn bis etwas achterlicher als querab. Siehst du beide zusammen, fährt das Fahrzeug direkt auf dich zu.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "Hecklicht",
		definition:
			"Weißes Licht, das nach hinten scheint (135°). Siehst du nur dieses Licht, schaust du von achtern auf das Fahrzeug: Es entfernt sich von dir oder du holst es ein.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "Schlepplicht",
		definition:
			"Gelbes Licht über dem Hecklicht, das nach hinten scheint (135°). Es zeigt, dass das Fahrzeug etwas schleppt.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "Rundumlicht",
		definition:
			"Licht, das in alle Richtungen scheint (360°), weiß, rot, grün oder gelb. Mehrere übereinander zeigen, was das Fahrzeug gerade macht.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "Funkellicht",
		definition:
			"Licht, das 120-mal pro Minute oder öfter aufblitzt. Ein Luftkissenfahrzeug über dem Wasser zeigt zusätzlich zu den Lichtern eines Maschinenfahrzeugs ein gelbes Funkellicht als Rundumlicht.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "Dreifarbenlaterne",
		definition:
			"Eine Laterne oben im Mast, die Seitenlichter und Hecklicht vereint. Ein Segelfahrzeug unter 20 m darf sie führen; solange sie brennt, müssen die anderen Seitenlichter und das Hecklicht aus sein.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "Ankerlicht",
		definition:
			"Weißes Rundumlicht vorn bei einem Fahrzeug vor Anker. Ab 50 m kommt achtern ein zweites, tieferes weißes dazu. Ein Fahrzeug auf Grund führt es zusammen mit zwei roten Lichtern.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "verminderte Sicht",
		aka: ["schlechte Sicht"],
		definition:
			"Bedingungen, bei denen sich Fahrzeuge wegen Nebel, starkem Regen oder Schnee schlecht sehen. Lichter brennen, Nebelsignale werden gegeben. Solange sich Fahrzeuge nicht sehen, hat keines Vorrang.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "in Fahrt",
		definition:
			"Ein Fahrzeug ist in Fahrt, wenn es weder vor Anker liegt noch am Ufer festgemacht ist noch auf Grund sitzt. Es kann sich bewegen oder im Wasser stillstehen.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "Fahrt durchs Wasser machen",
		definition:
			"Das Fahrzeug bewegt sich tatsächlich durchs Wasser. Zusätzlich zu den besonderen Lichtern führt es dann die normalen Lichter und gibt bei Nebel ein anderes Signal als im Stillstand.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "fischendes Fahrzeug",
		definition:
			"Ein Fahrzeug, dessen Fanggerät das Manövrieren einschränkt (Schleppangeln zählen nicht). Nachts Rot über Weiß (Trawler Grün über Weiß), tagsüber zwei Kegel, Spitze an Spitze. Motor- und Segelfahrzeuge weichen aus.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "Trawler",
		definition:
			"Ein fischendes Fahrzeug, das ein Netz schleppt. Nachts zeigt es grün über weiß als Rundumlichter.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "Lotsenfahrzeug",
		definition:
			"Ein Fahrzeug im Lotsdienst. Nachts zeigt es weiß über rot als Rundumlichter, tagsüber setzt es die Flagge H.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "manövrierunfähiges Fahrzeug",
		definition:
			"Ein Fahrzeug, das wegen eines Defekts oder Ausnahmefalls nicht manövrieren und nicht ausweichen kann. Nachts zeigt es zwei rote Rundumlichter übereinander, tagsüber zwei Bälle. Bei Nebel: ein langer, zwei kurze Töne.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "manövrierbehindertes Fahrzeug",
		definition:
			"Ein Fahrzeug, das wegen seiner Arbeit nicht frei ausweichen kann. Nachts zeigt es rot, weiß, rot als Rundumlichter, tagsüber Ball, Rhombus und Ball.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "tiefgangbehindertes Fahrzeug",
		definition:
			"Ein Fahrzeug, dessen großer Tiefgang (wie tief es im Wasser liegt) das Ausweichen einschränkt. Nachts zeigt es drei rote Rundumlichter, tagsüber einen Zylinder. Behindere es nicht.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "Fahrzeug beim Minenräumen",
		definition:
			"Ein Fahrzeug, das Minen räumt. Nachts zeigt es drei grüne Lichter, tagsüber drei Bälle (Mastspitze und zwei an den Seiten). Nähere dich nicht auf weniger als 1000 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "Fahrzeug vor Anker",
		aka: ["vor Anker"],
		definition:
			"Ein Fahrzeug, das vor Anker liegt. Nachts zeigt es ein weißes Rundumlicht, tagsüber einen schwarzen Ball vorn. Bei Nebel läutet es etwa 5 Sekunden lang jede Minute rasch die Glocke.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "Fahrzeug auf Grund",
		aka: ["auf Grund"],
		definition:
			"Ein Fahrzeug, das auf dem Grund festsitzt. Nachts zeigt es Ankerlichter und zwei rote Rundumlichter, tagsüber drei Bälle. Bei Nebel gibt es drei Glockenschläge, Läuten, dann wieder drei.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "Fahrzeug bei Taucherarbeiten",
		definition:
			"Ein Fahrzeug bei Taucherarbeiten. Es zeigt eine starre Flagge A von mindestens 1 m Höhe, und das gilt auch unter 12 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "Flagge A",
		aka: ["Taucherflagge"],
		definition:
			"Weiß-blaue Signalflagge, die zeigt, dass Tauchende im Wasser sind. Ein Fahrzeug bei Taucherarbeiten setzt sie. Halte mindestens 50 m Abstand zur Flagge A oder zu einer Tauchboje.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "Flagge H",
		definition:
			"Weiß-rote Signalflagge, die ein Lotsenfahrzeug tagsüber setzt. Im Internationalen Signalbuch bedeutet sie „Ich habe einen Lotsen an Bord“.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "Tauchboje",
		aka: ["Taucherboje"],
		definition:
			"Gelbe oder orange Boje, mindestens 30 cm groß, die eine tauchende Person an der Oberfläche hinter sich herzieht und die zeigt, wo sie ist. Die Tauchstelle wird mit einer orangen oder roten Boje gekennzeichnet. Siehst du sie, fahr langsamer und umfahre sie in weitem Bogen, mindestens 50 m entfernt.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "Ball",
		definition:
			"Runder schwarzer Tagkörper. Ein Ball bedeutet vor Anker, zwei manövrierunfähig, drei auf Grund; drei Bälle zeigt auch ein Fahrzeug beim Minenräumen.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "Kegel (Signalkörper)",
		definition:
			"Schwarzer kegelförmiger Tagkörper. Mit der Spitze nach unten zeigt er ein Segelfahrzeug, dessen Maschine läuft.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "Zylinder (Signalkörper)",
		definition:
			"Schwarzer zylinderförmiger Tagkörper. Ein tiefgangbehindertes Fahrzeug führt ihn.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "Rhombus",
		aka: ["Doppelkegel"],
		definition:
			"Schwarzer Tagkörper aus zwei Kegeln, Basis an Basis. Ein manövrierbehindertes Fahrzeug zeigt ihn zwischen zwei Bällen; Schlepper und Anhang führen ihn, wenn der Schleppverband länger als 200 m ist.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "Stundenglas",
		aka: ["zwei Kegel Spitze an Spitze"],
		definition:
			"Zwei schwarze Kegel übereinander, Spitze an Spitze. Das ist das Tagzeichen eines Fahrzeugs, das gerade fischt, egal wie lang es ist.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "Tagsignal",
		aka: ["Signalkörper"],
		definition:
			"Schwarzer Körper (Ball, Kegel, Zylinder oder Rhombus), den ein Fahrzeug tagsüber meist im Mast setzt, statt der besonderen Lichter. Er zeigt, was das Fahrzeug gerade macht.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "Luftkissenfahrzeug",
		definition:
			"Ein Fahrzeug auf einem Luftkissen. Fährt es über dem Wasser ohne Wasserverdrängung, zeigt es zusätzlich zu den Lichtern eines Maschinenfahrzeugs ein gelbes Funkellicht als Rundumlicht.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "Mindesttragweite der Lichter",
		definition:
			"Die Entfernung in Seemeilen, aus der ein Licht mindestens zu sehen sein muss. Je größer das Fahrzeug, desto weiter: Das Topplicht muss unter 12 m aus 2 NM zu sehen sein, ab 50 m aus 6 NM.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "kurzer Ton",
		definition:
			"Ton der Pfeife, der etwa 1 Sekunde dauert, während ein langer Ton 4 bis 6 Sekunden dauert.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "langer Ton",
		definition:
			"Ton der Pfeife, der 4 bis 6 Sekunden dauert. Er ist beim Manövrieren und bei Nebel gleich lang.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "Pfeife",
		aka: ["Schiffspfeife", "Sirene"],
		definition:
			"Gerät, mit dem ein Fahrzeug Schallsignale gibt. Ein Fahrzeug ab 12 m muss eine haben, ab 20 m auch eine Glocke und ab 100 m einen Gong.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "Glocke",
		definition:
			"Schiffsglocke für Nebelsignale. Ein Fahrzeug ab 20 m muss eine haben; Fahrzeuge vor Anker und auf Grund melden sich damit.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "Gong",
		definition:
			"Metallenes Schallgerät neben der Glocke. Ein Fahrzeug ab 100 m muss einen haben; vor Anker wird er bei Nebel achtern geschlagen.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "ein kurzer Ton",
		definition:
			"Bedeutet „Ich ändere meinen Kurs nach Steuerbord“. Ein Maschinenfahrzeug gibt ihn, wenn sich die Fahrzeuge sehen.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "zwei kurze Töne",
		definition:
			"Bedeuten „Ich ändere meinen Kurs nach Backbord“. Ein Maschinenfahrzeug gibt sie, wenn sich die Fahrzeuge sehen.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "drei kurze Töne",
		definition:
			"Bedeuten „Ich arbeite rückwärts“. Ein Maschinenfahrzeug gibt sie, wenn sich die Fahrzeuge sehen.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "fünf kurze Töne",
		aka: ["5 kurze Töne"],
		definition:
			"Warnung (fünf oder mehr kurze, rasche Töne): „Ich verstehe deine Absicht nicht, Vorsicht“. Du gibst sie auch, wenn ein ausweichpflichtiges Fahrzeug nicht ausweicht.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "ein langer Ton vor einer Krümmung",
		aka: ["1 langer Ton"],
		definition:
			"Signal, das du gibst, wenn du dich einer Krümmung oder einem Kap näherst, hinter denen du andere Fahrzeuge nicht siehst. Ein Fahrzeug auf der anderen Seite antwortet ebenfalls mit einem langen Ton.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "zwei lange und ein kurzer Ton",
		aka: ["2 lange und 1 kurzer Ton"],
		definition:
			"Überholen im engen Fahrwasser: Das Fahrzeug achtern fragt, ob es das Fahrzeug vor sich an dessen Steuerbordseite überholen darf.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "zwei lange und zwei kurze Töne",
		aka: ["2 lange und 2 kurze Töne"],
		definition:
			"Überholen im engen Fahrwasser: Das Fahrzeug achtern fragt, ob es das Fahrzeug vor sich an dessen Backbordseite überholen darf.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "lang, kurz, lang, kurz",
		aka: ["Zustimmung zum Überholen"],
		definition:
			"Antwort des vorausfahrenden Fahrzeugs: „Ich bin einverstanden“. Ohne diese Zustimmung überholst du im engen Fahrwasser nicht.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "Nebelsignale",
		aka: ["Schallsignale bei verminderter Sicht"],
		definition:
			"Signale, mit denen sich Fahrzeuge melden, wenn sie sich nicht sehen. Sie wiederholen sich höchstens alle 2 Minuten; Fahrzeuge vor Anker und auf Grund läuten mindestens einmal pro Minute.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "ein langer Ton bei Nebel",
		definition:
			"Ihn gibt ein Maschinenfahrzeug, das Fahrt durchs Wasser macht. Er wiederholt sich höchstens alle 2 Minuten.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "zwei lange Töne bei Nebel",
		definition:
			"Sie gibt ein Maschinenfahrzeug, das in Fahrt ist, aber stillsteht. Sie wiederholen sich höchstens alle 2 Minuten.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "ein langer und zwei kurze Töne",
		definition:
			"Bei Nebel geben ihn ein Segelfahrzeug, ein fischendes Fahrzeug, ein Schlepper sowie manövrierunfähige, manövrierbehinderte und tiefgangbehinderte Fahrzeuge.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "rasches Läuten der Glocke",
		definition:
			"Etwa 5 Sekunden lang rasch die Glocke läuten, jede Minute. So meldet sich ein Fahrzeug vor Anker bei Nebel; ab 100 m kommt ein Gong achtern dazu.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "drei Glockenschläge",
		definition:
			"Drei getrennte Glockenschläge vor und nach dem raschen Läuten. So meldet sich ein Fahrzeug auf Grund bei Nebel.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["kurz kurz kurz, lang lang lang, kurz kurz kurz"],
		definition:
			"Notzeichen mit Licht oder Ton: dreimal kurz, dreimal lang, dreimal kurz (... --- ...). Gib es nur, wenn Menschenleben in ernster Gefahr sind.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "anhaltendes Ertönen",
		definition:
			"Notzeichen: ein Ton ohne Pause, von einer Sirene oder einem anderen Schallgerät.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "Schüsse im Abstand von einer Minute",
		definition:
			"Notzeichen: Schüsse in Abständen von etwa einer Minute. Gib es nur, wenn Menschenleben in ernster Gefahr sind.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "rote Fallschirm-Rakete",
		aka: ["rote Rakete"],
		definition:
			"Notzeichen: eine Rakete, die hoch steigt und an einem Fallschirm langsam rot leuchtend herabsinkt.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "rote Handfackel",
		definition:
			"Notzeichen: ein rotes Licht, das du in der Hand hältst und das hell brennt.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "orangefarbener Rauch",
		definition:
			"Notzeichen: orangefarbener Rauch aus einem Rauchtopf. Gib es nur, wenn Menschenleben in ernster Gefahr sind.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "Heben und Senken der ausgestreckten Arme",
		definition:
			"Notzeichen ohne Ausrüstung: die ausgestreckten Arme langsam und wiederholt heben und senken.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "viereckige Flagge mit Ball",
		definition:
			"Notzeichen aus der KVR: eine viereckige Flagge mit einem Ball oder etwas Ballähnlichem darüber oder darunter.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "Feuer auf dem Boot",
		aka: ["Flammen auf dem Fahrzeug"],
		definition:
			"Notzeichen: ein Feuer auf dem Boot, das dichten Rauch gibt. Nimm dafür nie Benzin, denn es explodiert.",
		lesson: "signali-pogibelji",
	},
];

export default terms;
