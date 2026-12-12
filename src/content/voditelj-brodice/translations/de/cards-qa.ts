import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was sind Seekarten und welche Arten gibt es?",
		reworded: true,
		answer:
			"In der Seefahrt verwenden wir Seekarten in der Mercator-Projektion. Es gibt Übersichtskarten, Segelkarten, Küstenkarten und Hafenpläne (karte planovi). Küstenkarten haben meist einen Maßstab von 1:50 000 bis 1:250 000, Hafenpläne meist von 1:5000 bis 1:25 000.",
		ref: "I.1",
		source: "qa-doc",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was machst du auf einer Seekarte?",
		reworded: true,
		answer:
			"Auf der Karte machst du vier Dinge. 1. Kurs: der Winkel zwischen Norden und dem Bug (pramac); du liest ihn mit den Kursdreiecken über die nächste Kompassrose von der Karte ab. 2. Peilung (azimut) und Seitenpeilung (pramčani kut): Die Peilung ist der Winkel zwischen Norden und einem Objekt, die Seitenpeilung misst du vom Bug zum Objekt. 3. Entfernung: Übertrage mit dem Stechzirkel die Strecke auf die Breitenskala (1 NM ist 1 Minute Breite). 4. Koordinaten: zuerst die Breite (N), dann die Länge (E).",
		ref: "I.2",
		source: "qa-doc",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Wie bestimmst du die Position deines Bootes auf der Karte und trägst sie ein?",
		reworded: true,
		answer:
			"Du bestimmst die Position und trägst sie auf zwei Arten ein. 1. Zwei gleichzeitige Peilungen (istovremeni azimuti) auf zwei Objekte an Land: Die Position liegt im Schnittpunkt der beiden Linien. 2. Seitenpeilung (pramčani kut): Du misst das Objekt unter 45° vom Bug und noch einmal, wenn es genau querab (po boku) liegt (90°); der zurückgelegte Weg zwischen diesen beiden Messungen ist gleich der Entfernung vom Objekt, wenn es querab liegt. Mit Radar ergeben Peilung und Entfernung zu einem Objekt die Position.",
		ref: "I.3",
		source: "qa-doc",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Welche Navigationshandbücher musst du kennen?",
		reworded: true,
		answer:
			"Das sind die Segelhandbücher (peljari) und das Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu).\nSegelhandbücher sind Navigationshandbücher, nautische Führer, Veröffentlichungen (Bücher), die die Gestalt der Küste und der Inseln sehr genau beschreiben, Tiefen in Häfen und Marinas, die Richtung von Strömungen und Winden, das Aussehen von Leuchttürmen und alle Besonderheiten jedes Küstenabschnitts angeben.\nDas Leuchtfeuerverzeichnis ist eine amtliche Veröffentlichung (Buch), in der der Reihe nach alle Seefeuer aufgeführt sind (Leuchttürme an Land, also an der Küste und auf den Inseln, mit ihrer vollen Kennung, Feuerschiffe und Leuchttonnen, die auf der Meeresoberfläche schwimmen) und außerdem alle Schallsignale für Nebel.",
		ref: "I.4",
		source: "qa-doc",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Was ist ein Kompass und welche Arten gibt es?",
		reworded: true,
		answer:
			"Ein Kompass ist ein Gerät zum Messen horizontaler Winkel.\nIn der Navigation dient er dazu, den Kurs und die Peilung (azimut) anzuzeigen. Es gibt Magnetkompasse und Kreiselkompasse.",
		ref: "I.5",
		source: "qa-doc",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Welche elektronischen Hilfsmittel nutzt du auf dem Boot und wofür sind sie da?",
		reworded: true,
		answer:
			"6.1. Radar ist eine Abkürzung aus den englischen Wörtern Radio Detection and Ranging, das heißt Entdecken und Bestimmen der Entfernung mit Radiowellen. Es ist ein elektronisches Gerät, um ein Objekt, zum Beispiel ein Schiff, zu entdecken, seine Entfernung und Geschwindigkeit zu messen und es bei Dunkelheit und Nebel zu lenken. Es besteht aus einem Sender eines schmalen Bündels ultrakurzer Radiowellen und einem Empfänger. Wenn das ausgesendete Bündel auf ein Objekt trifft, wird es von ihm zurückgeworfen, lässt auf dem Bildschirm der Kathodenstrahlröhre des Empfängers die Silhouette des Objekts erscheinen und liefert eine Schätzung seiner Entfernung.\n6.2. Echolote teilen wir in handbetriebene und elektronische ein. Das handbetriebene ist ein Tau mit einem Bleigewicht am Ende, und die elektronischen sind Geräte, die die Tiefe mit einem Schallimpuls messen.\nDas Prinzip: Ein Schallimpuls, der von einem Hindernis (dem Grund) zurückgeworfen wird, wird in ein elektrisches Signal umgewandelt und auf dem Display des Geräts als Zahlenwert oder Bild angezeigt.\n6.3. Geschwindigkeitsmesser (Logge) sind Geräte zum Messen der Geschwindigkeit des Bootes. Sie teilen sich in solche, die die Geschwindigkeit des Bootes durchs Wasser messen (relativ), und solche, die die Geschwindigkeit des Bootes über Grund messen (absolut).",
		ref: "I.6",
		source: "qa-doc",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Was sind Fahrwasser und Betonnung, und wie funktioniert das IALA-System?",
		reworded: true,
		answer:
			"Ein Fahrwasser ist ein ausreichend tiefer und breiter und, wenn nötig, gekennzeichneter Meeresstreifen, der der Schifffahrt dient.\nDie Betonnung (balisaža) ist das System zur Kennzeichnung des Fahrwassers auf See, von Gefahren und von Punkten, die für die Orientierung wichtig sind. Die Zeichen sind Lateralzeichen (lateralne; sie kennzeichnen die linke und die rechte Seite des Fahrwassers), Kardinalzeichen (kardinalne; sie zeigen, auf welcher Seite der Gefahr das Fahrwasser sicher ist) sowie Einzelgefahrenzeichen (usamljena opasnost), Mitte-Fahrwasser-Zeichen (sigurne vode) und Sonderzeichen (posebne oznake). Die Welt hat zwei Regionen, IALA A und IALA B, die sich in der Farbe der Lateralzeichen unterscheiden.\nIALA ist die internationale Vereinigung der Leuchtfeuerdienste, die diese Systeme festgelegt hat.",
		correction:
			"Kroatien liegt in der IALA-Region A: Beim Einlaufen in einen Hafen steht das rote Zeichen auf der linken und das grüne auf der rechten Seite.",
		ref: "I.7",
		source: "qa-doc",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Wie werden mechanische Antriebe eingeteilt?",
		reworded: true,
		answer:
			"Motoren werden eingeteilt nach der Arbeitsweise (Zweitakt und Viertakt), nach dem thermodynamischen Prozess (Otto und Diesel) und nach der Art des Einbaus (fest, also eingebaut, und Außenbord). In neuerer Zeit gibt es immer mehr Elektromotoren.",
		ref: "II.1",
		source: "qa-doc",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie funktionieren Diesel- und Ottomotor und wie kommt es in ihnen zur Zündung?",
		reworded: true,
		answer:
			"Dieselmotor: Durch die hohe Geschwindigkeit des Kolbens, der sich im Zylinder bewegt, werden die Luftmoleküle darin verdichtet und dadurch erwärmt. Sobald im Zylinder eine ausreichende Temperatur erreicht ist, wird über die Einspritzpumpe Kraftstoff in den Zylinder eingeleitet. Es kommt zur Explosion (Expansion).\nOttomotor: Es muss ein Gemisch aus Luft und Kraftstoff erzeugt werden, das dann in den Zylinder eingeleitet wird, wo der Kraftstoff beim Eintritt mit der Zündkerze entzündet wird. Es ist kein Druck nötig wie beim Diesel. Es kommt zur Explosion (Expansion).\nTakte: 1. Ansaugen, 2. Kompression (Verdichten), 3. Expansion (Arbeitstakt), 4. Ausstoßen. Beim Zweitakter: 1. Ansaugen und Kompression, 2. Expansion und Ausstoßen.\nVorbereitung für den Betrieb: Wenn der Motor fest in einem geschlossenen Gehäuse eingebaut ist, muss das Gehäuse vor dem Start unbedingt belüftet werden. Prüfe die Kraftstoffzufuhr und die Anschlüsse an den Batterien. Prüfe den Ölstand und die Kühlflüssigkeit des Motors. Prüfe den Kraftstoffstand. Dann starte den Motor. Fahre nicht mit hoher Last und hoher Drehzahl, bis er die Betriebstemperatur erreicht hat.",
		ref: "II.2",
		source: "qa-doc",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie wird ein Motor angelassen und wie funktionieren Schmierung und Kühlung?",
		reworded: true,
		answer:
			"Anlassen = Starten. Bei kleineren Außenbord-Ottomotoren geschieht es durch Ziehen an einem Seil, das um den Induktor gewickelt ist, bei größeren mit dem Elektrostarter. Bei kleineren Dieselmotoren geschieht es mit dem Dekompressionshebel und durch Ankurbeln des Schwungrads, bei größeren mit dem Elektrostarter und bei sehr großen mit Druckluft unter hohem Druck.\nDie Schmierung erfolgt mit Öl aus dem Kraftstoff (Gemisch) bei Zweitaktmotoren oder mit Öl aus einem eigenen Ölbehälter (dem Kurbelgehäuse) bei Viertaktmotoren. Neuere Zweitaktmotoren haben außerdem eine Ölkammer, aus der das Öl je nach Drehzahl dem Kraftstoff zudosiert wird. Bei Viertaktmotoren gelangt das Öl aus dem Kurbelgehäuse, das am Boden des Motors liegt, mit einer Pumpe (Ölpumpe) in den oberen Teil des Motors; im Motor gibt es dafür vorgesehene Ölkanäle, die zu den Teilen führen, die geschmiert werden müssen.\nDer Motor wird mit Luft (Luftkühlung) oder mit Flüssigkeit (Wasserkühlung) gekühlt. Bei der Luftkühlung gibt es ein Gebläse, das ständig läuft und die Luft ansaugt, die um den Motor strömt und ihn kühlt. Meist gibt es auf dem Fahrzeug außerdem einen oder mehrere eingebaute oder gebaute Windfänger, deren Aufgabe es ist, in der Fahrt den Luftstrom, der durch die Bewegung des Fahrzeugs oder durch den Wind entsteht, um den Motor zu lenken. Bei der Flüssigkeitskühlung gibt es als Teil des Motors einen Kühler, in den die Flüssigkeit gefüllt wird; sie strömt mit einer Wasserpumpe durch den Motor und in den Kühler (dort ist es möglich, und das ist oft der Fall, den Kühler zusätzlich mit Meerwasser zu kühlen), und so abgekühlt kühlt sie den Motor erneut.",
		ref: "II.3",
		source: "qa-doc",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie kontrollierst du den Lauf des Motors und welche Instrumente helfen dir dabei?",
		reworded: true,
		answer:
			"Der Lauf des Motors wird mit Instrumenten sowie mit Sehen und Hören kontrolliert. Mit den Instrumenten beobachten wir: den Öldruck im Motor (Manometer), die Temperatur der Kühlflüssigkeit und die Öltemperatur (Thermometer), die Motordrehzahl (Drehzahlmesser) und die elektrische Spannung an der Batterie (Voltmeter). Die Instrumente befinden sich auf der Schalttafel, der Konsole …",
		ref: "II.4",
		source: "qa-doc",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Wie erkennst du Störungen am Motor und wie behebst du sie?",
		reworded: true,
		answer:
			"Fehler werden mit Hilfe der Instrumente auf der Schalttafel diagnostiziert: Am Spannungsabfall, an der Motordrehzahl, am Temperaturanstieg im Motor oder am Öldruckabfall im Motor lässt sich erkennen, dass etwas nicht richtig läuft. Bei älteren Benzinmotoren können wir Störungen beheben, indem wir die Zündkerze prüfen und reinigen, bei älteren Dieselmotoren können wir die Kraftstoff- und Luftfilter reinigen oder auswaschen.",
		ref: "II.5",
		source: "qa-doc",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Was musst du über Batterien und Kraftstoff wissen, und welche Vorsichtsmaßnahmen gelten beim Tanken?",
		reworded: true,
		answer:
			"Noch immer sind Blei-Akkumulatoren weit verbreitet, in denen sich Säure (Elektrolyt) befindet, in die Bleizellen getaucht sind. Man sollte sie meiden, weil die Dämpfe dieser Batterie explosiv sind und der Elektrolyt verdunstet; wenn er ausläuft, greift er Haut, Kleidung und das Fahrzeug an. Besser sind trockene Batterien, Nickel-Cadmium oder Lithium-Ionen, die teurer sind, aber besser, weil sie keine Wartung brauchen. Als Kraftstoff für den Antrieb des Fahrzeugs dienen Diesel, Motorbenzin und Masut (Schweröl), seltener Gas, Kerosin und Alkohol. Beim Tanken dürfen sich keine Fahrgäste auf dem Fahrzeug befinden. Das Fahrzeug muss fest vertäut sein, damit es sich nicht bewegt, Löschmittel müssen bereitstehen, und vom Fahrzeug muss die statische Elektrizität abgeleitet werden. Erst dann wird getankt. Wenn Kraftstoff ausläuft, darf er nicht mit Wasser abgespült werden; er muss mit einem trockenen Lappen aufgewischt oder mit Sägemehl bestreut werden, die dann an besonders gekennzeichneten Stellen an Land entsorgt werden.",
		correction:
			"Lass die Fahrgäste vor dem Tanken aussteigen: Das ist gute Praxis, aber keine Vorschrift.",
		ref: "II.6",
		source: "qa-doc",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Welche Bordinstallationen gibt es und wofür dienen sie?",
		reworded: true,
		answer:
			"Das sind elektrische Leitungen oder das Bordnetz, Ölleitungen (Hydrauliksysteme), das System zum Betanken und zur Kraftstoffversorgung, das Rohrleitungssystem zu den Ballasttanks und Schwarzwassertanks, das Rohrsystem für Trink- und Sanitärwasser usw.",
		ref: "II.7",
		source: "qa-doc",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Löschmittel gibt es auf dem Boot?",
		reworded: true,
		answer:
			"Es gibt typgeprüfte und Handmittel. Typgeprüfte sind eingebaute oder tragbare Geräte zum Löschen mit Pulver oder Schaum, je nach Art des Brandes. Für kleine Fahrzeuge sind Pulverlöscher am besten. Handmittel sind Sand und eine Decke, mit denen man die Flammen abdeckt.",
		ref: "II.8",
		source: "qa-doc",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Wie verhinderst du, dass Öl ins Meer läuft?",
		reworded: true,
		answer:
			"Die Systeme im Motor, in denen sich Öl befindet, müssen immer in Ordnung sein. Du musst die Anzeigen für den Öldruck im Motor beobachten und rechtzeitig handeln, wenn der Druck plötzlich fällt (Motor ausschalten). Wenn Öl gelagert wird (Vorräte), muss das an einer Stelle sein, von der es bei einer Beschädigung der Verpackung nicht ins Meer fließen kann.",
		ref: "II.9",
		source: "qa-doc",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt: "Wie entsorgst du Abwasser und Hausmüll vom Boot?",
		reworded: true,
		answer:
			"Es muss einen Tank für Abwasser (Schwarzwasser) geben, der im Hafen geleert wird. Hausmüll kommt in einen Abfalleimer, der an einer dafür vorgesehenen Stelle an Land geleert wird. MARPOL-Übereinkommen.",
		ref: "II.10",
		source: "qa-doc",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt:
			"Welche Vorschriften gelten für die Schifffahrt und die Ordnung in Häfen?",
		reworded: true,
		answer:
			"Gleitfahrt 300 m vom Ufer, Fahrt für alle anderen 200 m vom Ufer. Nähere dich den Bojen einer Badestelle nicht auf weniger als 50 m. Wassermotorräder (skuteri) müssen bis 300 m vom Ufer durch einen eigenen Korridor aus Bojen fahren. Im Hafen ist verboten: schwimmen, baden, gleiten, die Festmachvorrichtungen anderer Fahrzeuge anfassen, Feuer machen auf dem Fahrzeug oder an Land, Funkverkehr.",
		correction:
			"Fahrzeuge unter 15 m fahren mindestens 50 m vom Ufer, von 15 bis 30 m 150 m, über 30 m 300 m, und gleiten darf man nur weiter als 300 m vom Ufer. Die Verbote im Hafen regelt heute NN 72/21 (Art. 45 und 49): Baden, Schwimmen und Tauchen, Feuer, Anfassen fremder Liegeplätze; Gleitfahrt und Funkverkehr stehen nicht auf dieser Liste.",
		ref: "III.1",
		source: "qa-doc",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"Was legt die Verordnung über Boote und Yachten (Pravilnik o brodicama i jahtama) fest?",
		reworded: true,
		answer:
			"Das ist ein untergesetzlicher Rechtsakt, der regelt: die Bedingungen für die Fahrt, das Inverkehrbringen, die Fahrtgebiete, die Bedingungen für den Bau von Yachten und Booten und die Aufsicht darüber, die Eintragung von Booten in das Bootsregister (očevidnik brodica) und ihre Löschung daraus, die Kennzeichen und Namen der Boote, die Feststellung der Fahrtüchtigkeit von Yachten und Booten sowie die Papiere von Booten, die Besatzungen von Booten und Yachten, die Art und die Bedingungen für den Erwerb der Befähigungsnachweise und Zeugnisse für Skipper von Booten und für das Kommando über Yachten, die Bedingungen und die Art der Ermächtigung von Ausbildungsstätten sowie die Aufsicht über die Durchführung der Bestimmungen der Verordnung.",
		correction:
			"Seit dem 01.02.2020 stehen die technischen Regeln für Boote in der Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20). Die alte Verordnung über Boote und Yachten gilt nur noch für Besatzung und Prüfungen (Kategorien A, B und C).",
		ref: "III.1.1",
		source: "qa-doc",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Welche Papiere musst du auf dem Boot haben und was enthält die Fahrterlaubnis (dozvola za plovidbu)?",
		reworded: true,
		answer:
			"Die Fahrterlaubnis ist das wichtigste Dokument jedes Bootes und muss sich während der Fahrt an Bord befinden. Eingetragen werden: der Name der Stelle, die die Erlaubnis ausstellt, die Nummer, das Datum und der Ort der Ausstellung, das Kennzeichen und der Name (wenn das Boot einen Namen hat), das Rufzeichen und das Baujahr, der Verwendungszweck, der Typ und das Baumaterial, die Rumpfnummer (wenn es eine gibt), die Länge des Bootes, bei Booten für gewerbliche Zwecke die Tragfähigkeit und die Höhe der Ladewasserlinie, die Anzahl und die Leistung der Antriebe, Vor- und Nachname und Adresse beziehungsweise Name und Sitz der Eigentümerperson, die höchste zulässige Zahl an Personen, die Mindestzahl an Besatzungsmitgliedern mit ihren Befähigungen, die für eine sichere Fahrt nötig ist, bei Booten für Personenbeförderung die höchste zulässige Zahl an Fahrgästen, das Fahrtgebiet, das Datum der Prüfung mit Gültigkeitsfrist. Die Fahrterlaubnis eines Bootes wird auf Kroatisch und Englisch ausgestellt.\nEin Boot mit einer Länge von mehr als 2,5 Metern oder mit einer Gesamtleistung der Antriebsmaschinen von mehr als 5 kW, das vollständig im Eigentum einer natürlichen oder juristischen Person mit Wohnsitz beziehungsweise Sitz in der Republik Kroatien ist, muss in das Bootsregister (očevidnik brodica) eingetragen werden.\nEin Boot mit einer Länge von mehr als 2,5 Metern oder mit einer Gesamtleistung der Antriebsmaschinen von mehr als 5 kW, das ganz oder teilweise im Eigentum einer ausländischen natürlichen oder juristischen Person, einer staatenlosen Person oder einer Person mit kroatischer Staatsangehörigkeit ohne Wohnsitz in der Republik Kroatien ist, kann in das Bootsregister eingetragen werden, wenn sich das Boot überwiegend im Meer der Republik Kroatien aufhält. Dem Antrag auf die Ersteintragung des Bootes in das Bootsregister müssen beigefügt werden: ein Dokument, das das Eigentum am Boot und am Antrieb belegt (Kaufvertrag, Schenkungsvertrag, Erbschaftsbeschluss, Rechnung, Bauzeugnis u. Ä.), ein Dokument, das die Bruttoraumzahl belegt, sowie bei Booten für gewerbliche Zwecke die Tragfähigkeit des Bootes, bei Booten für gewerbliche Zwecke der Nachweis der Registrierung für die Ausübung einer gewerblichen Tätigkeit, eine Kopie der Pflichtversicherungspolice (Haftpflicht) für immaterielle Schäden der Eigentümerperson des Bootes, wenn die Leistung des Antriebs des Bootes 15 kW übersteigt, ein Dokument, das belegt, dass das Boot aus einem ausländischen Bootsregister gelöscht wurde, falls es in einem ausländischen Bootsregister eingetragen war, der Nachweis über beglichene Zoll- und Steuerverpflichtungen, der Nachweis über die gezahlte Gebühr für die Eintragung in das kroatische Bootsregister, ein Bauzeugnis einer zuständigen Stelle oder die Konformitätserklärung nach der EU-Richtlinie 94/25 EC. Wenn die Eigentümerperson eines im Bootsregister für den persönlichen Gebrauch eingetragenen Bootes das Boot an eine natürliche oder juristische Person vermieten will, die für diese Tätigkeit registriert ist, muss sie den Antrag auf Eintragung des Bootes in das Bootsregister für gewerbliche Zwecke stellen und dem Antrag zusätzlich zu den Dokumenten aus Absatz 1 dieses Artikels beifügen: den beglaubigten Mietvertrag, den Nachweis der Registrierung der Firma, mit der der Mietvertrag geschlossen wurde, für die Ausübung der gewerblichen Tätigkeit, und den Nachweis über die Anmeldung dieses Vertrags bei der zuständigen Steuerverwaltung.\nPrüfungen können Erstprüfungen (osnovni pregled; bei der ersten Eintragung), regelmäßige Prüfungen (redovni pregled; bei Booten für gewerbliche Zwecke: Personenbeförderung jedes Jahr, Warenbeförderung, Fischerei usw. jedes zweite Jahr; bei Booten für Freizeit jedes fünfte Jahr) und außerordentliche Prüfungen (izvanredni pregled; nach baulichen Eingriffen am Boot oder nach einer Havarie) sein.",
		correction:
			"Das Dokument heißt heute Eintragungsbescheinigung des Bootes (upisni list brodice) und nicht Fahrterlaubnis. Die regelmäßige Prüfung ist alle 2 Jahre bei gewerblichen und öffentlichen Booten fällig und alle 5 Jahre bei Booten für den persönlichen Gebrauch, die länger als 7 m oder stärker als 15 kW sind, wenn sie mindestens eines davon haben: eine Toilette, eine geschlossene Küche mit eingebautem Gasgerät, eine Ausführung für mehrtägigen Aufenthalt auf See, einen unter Deck eingebauten Motor oder einen eingebauten Benzintank.",
		ref: "III.1.2",
		source: "qa-doc",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Welche Befähigung muss die Besatzung eines Bootes haben?",
		reworded: true,
		answer:
			"Eine Person, die ein Boot führt oder eine Yacht kommandiert, muss als Skipper (voditelj brodice) der Kategorie A, der Kategorie B oder der Kategorie C befähigt sein. Den Befähigungsnachweis für Skipper der Kategorie A erwirbt eine Person, die mindestens 15 Jahre alt ist und die Prüfung besteht. Den Befähigungsnachweis für Skipper der Kategorie B erwirbt eine Person, die mindestens 16 Jahre alt ist und die Prüfung besteht. Den Befähigungsnachweis für Skipper der Kategorie C erwirbt eine Person, die mindestens 18 Jahre alt ist, die Grundschule abgeschlossen hat, die vorgeschriebenen gesundheitlichen Voraussetzungen erfüllt, besonders in Bezug auf Sehvermögen und Gehör, eine Ausbildung an einer Seefahrtschule absolviert und die Prüfung besteht. Ein Boot für den persönlichen Gebrauch, das im Fahrtgebiet (područje plovidbe) I und II fährt, muss mindestens folgende Besatzung haben: eine Person am Steuer mit der Befähigung als Skipper der Kategorie C und ein Besatzungsmitglied mit der Befähigung als Skipper der Kategorie B. Boote für den persönlichen Gebrauch im Fahrtgebiet III und IV müssen mindestens folgende Besatzung haben: eine Person am Steuer mit der Befähigung als Skipper der Kategorie B. Ein Boot für den persönlichen Gebrauch bis 6 Meter Länge und bis 8 kW Antriebsleistung im Fahrtgebiet IIIa, IIIb, IIIc und IV muss mindestens folgende Besatzung haben: eine Person am Steuer mit der Befähigung als Skipper der Kategorie A. Ein Ruderboot für den persönlichen Gebrauch darf eine Person führen, die älter als 12 Jahre ist.",
		correction:
			"Heute deckt Kategorie A Boote für den persönlichen Gebrauch bis 7 m und 15 kW ab (nicht 6 m und 8 kW), in den Fahrtgebieten IIIa, IIIb, IIIc und IV.",
		ref: "III.1.3",
		source: "qa-doc",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Wofür sind die Hafenkapitanate (lučke kapetanije) in Bezug auf Boot und Besatzung zuständig?",
		reworded: true,
		answer:
			"Die Aufsicht über die Durchführung der Regeln führt die Sicherheitsinspektion der Schifffahrt des Ministeriums und der Hafenkapitanate sowie andere Fachkräfte des Ministeriums und der Hafenkapitanate im Rahmen einer besonderen Ermächtigung. Die Aufsicht über den Bau von Booten für den persönlichen Gebrauch, die für den eigenen Bedarf der bauenden Person gebaut werden, führt das Hafenkapitanat oder die Außenstelle (ispostava). Die Hafenkapitanate sind territorial zuständig, nach örtlicher Zuständigkeit.",
		ref: "III.1.4",
		source: "qa-doc",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Welche Fahrtgebiete (područja plovidbe) gibt es?",
		reworded: true,
		answer:
			"Ein Boot oder eine Yacht kann je nach Größe, Bauweise und anderen technischen Merkmalen in folgenden Fahrtgebieten fahren:\n1. Fahrtgebiet I: umfasst die internationale Fahrt auf allen Meeren und Gewässern, die vom Meer aus zugänglich sind\n2. Fahrtgebiet II: umfasst die internationale Fahrt auf der Adria\n3. Fahrtgebiet III: umfasst die Fahrt auf den inneren Meeresgewässern, in den Hoheitsgewässern der Republik Kroatien und auf den Gewässern, die vom Meer aus zugänglich sind.\nIm Fahrtgebiet III kann es folgende Einschränkungen geben:\nIIIa: bis 6 NM vom Ufer des Festlands oder der Inseln;\nIIIb: bis 3 NM vom Ufer des Festlands oder der Inseln\nIIIc: bis 1 NM vom Ufer des Festlands oder der Inseln\n4. Fahrtgebiet IV, das die Fahrt in Häfen, Buchten und auf Flüssen des kroatischen Adria-Einzugsgebiets bis zu den Grenzen, bis zu denen sie von der Meerseite aus schiffbar sind, sowie auf dem Prokljansko jezero umfasst. In den Fahrtgebieten aus Absatz 1 dieses Artikels kann das Hafenkapitanat (lučka kapetanija), die anerkannte Organisation oder die ermächtigte Stelle die Fahrt des Bootes oder der Yacht bei bestimmten Wetterbedingungen einschränken. Die Einschränkung muss in der Fahrterlaubnis des Bootes (dozvola za plovidbu) oder im Zeugnis über die Fahrtüchtigkeit der Yacht angegeben sein.",
		correction:
			"Die Gebiete II und III sind heute durch die Entfernung bestimmt: II bis 20 NM, III bis 12 NM von der nächsten Küste des Festlands oder einer Insel (NN 13/20, Art. 37). Das Dokument heißt Eintragungsbescheinigung des Bootes (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Welche Arten und Typen von Booten und Yachten unterscheidest du?",
		reworded: true,
		answer:
			"Boote werden eingeteilt nach dem Verwendungszweck (gewerblich, Freizeit, öffentlich), der Antriebsart (Ruder, Segel, Motor), dem Baumaterial des Rumpfes (Gummi, Holz, Stahl, Kunststoff ...), dem Fahrtgebiet (Meer sowie Flüsse und Seen), der Rumpfform (Verdränger-, Gleit-, Katamaran- und Tragflügelboote) und dem Typ (Leut, Pasara, Gajeta, Batana).",
		ref: "III.2",
		source: "qa-doc",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wie unterscheiden sich traditionelle Boote wie die Gajeta und das Leut?",
		reworded: true,
		answer:
			"Die Gajeta ist ein hölzernes Boot mit gerundetem Rumpf. Die kleinere ist 6 bis 9 m lang und im vorderen Drittel überdeckt, die größere, 9 bis 12 m, ist ganz überdeckt, mit Luken (in der Mitte die größeren, mit Deckeln). Sie dient zum Fischen mit Zugnetzen und Stellnetzen und als Lichtfischerboot (svjećarica). Sie kann ein Segel und einen Motor haben.\nDas Leut hat einen Rumpf mit scharfer Form, am Bug einen Schnabel (rilo, skakalo) und ist 8 bis 12 m lang. Die Bughälfte und das hintere Viertel sind überdeckt. Es kann auch ein Segel haben, ein größeres auch einen Motor.\nDie Batana ist ein hölzernes Boot mit flachem Boden, geraden und schräg geneigten Seiten, scharfem Bug und Spiegelheck. Sie ist 3 bis 4,5 m lang und etwa 1,5 m breit. Sie wird mit 2 oder 4 Dollen (parići) gerudert. Sie dient zum Fischen in Ufernähe.\nDie Pasara ist ein hölzernes Boot oder ein Boot aus Kunststoff mit spitzem Bug und Spiegelheck, 3 bis 6 m lang, oft mit überdecktem Bug. Sie dient dem Sport und der Erholung.",
		ref: "III.2.1",
		source: "qa-doc",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Ausrüstung musst du auf dem Boot haben?",
		reworded: true,
		answer:
			"Sie wird eingeteilt in Rumpfausrüstung, Ausrüstung der Maschinenanlage, Löschausrüstung, Funkausrüstung, Rettungsmittel, Signalmittel, Navigationshilfen und Ausrüstung zur Verhütung von Verschmutzung. Die Ausrüstung ist in den Regeln für die statutarische Zertifizierung von Booten und Yachten aufgeführt. Ein Boot muss haben: einen Anker mit Tau oder Kette von 25 bis 100 m, Poller, 3 Festmacherleinen, 2 Ruder, 4 Dollen oder einen Ersatzmotor und einen Bootshaken, ein Ersatzruderblatt, Werkzeug zur Wartung des Motors und Ersatzteile für den Motor, eine Feueraxt, einen Erste-Hilfe-Kasten (nicht nötig in IV und IIIc), einen tragbaren Feuerlöscher, eine Rettungsweste für jede Person an Bord, zwei Schachteln Streichhölzer oder ein Feuerzeug (wasserdicht), einen Behälter zum Sammeln fester Stoffe, einen Rettungsring, eine Sicherheitsleine (für Segelfahrzeuge), die vorgeschriebenen Lichter, ein Mittel zur Schallsignalgebung (IIIa und IIIb), eine wasserdichte Taschenlampe, die Informationskarte (Karte 101 INFO) und im Fahrtgebiet III Seekarten entsprechend dem Fahrtgebiet, einen GNSS-Empfänger, Kompass und Fernglas, Ausrüstung für die Arbeit auf der Karte, das Segelhandbuch für kleine Schiffe (peljar za male brodove), das Leuchtfeuerverzeichnis, einen Radarreflektor und für Fahrzeuge mit eingebautem Antriebsmotor außerdem einen Behälter für Altöl und ein Mittel zum Aufsaugen und Abscheiden ölhaltiger Rückstände.",
		correction:
			"Nach der Ausrüstungstabelle in der Verordnung (NN 13/20) wird ein Erste-Hilfe-Kasten von Fahrtgebiet IIIc bis III verlangt und ein Mittel zur Schallsignalgebung ab IIIb.",
		ref: "III.2.2",
		source: "qa-doc",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Was ist die Stabilität eines Bootes?",
		reworded: true,
		answer:
			"Stabilität ist die Eigenschaft eines Fahrzeugs, sich der Neigung zu widersetzen, die durch kenternde Momente entsteht (Wind, Wellen, Kräfte am Ruder bei einer plötzlichen Drehung, Verlagerung von Ladung und Personen), und in die Gleichgewichtslage zurückzukehren, sobald diese Momente nicht mehr wirken. Bei Booten für Sport und Freizeit ist die größte Gefahr, dass Personen im Boot falsch verteilt sind, achte deshalb darauf, sie gleichmäßig zu verteilen. Fahren mit Hecklastigkeit (zatega), Buglastigkeit (pretega) oder einseitiger Belastung ist gefährlich, unbequem und teuer, weil es einen höheren Kraftstoffverbrauch verlangt.",
		ref: "III.3",
		source: "qa-doc",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Was musst du über Taue, Anker (sidro) und Knoten wissen, und was ist ein Knoten (uzao)?",
		reworded: true,
		answer:
			"Heute werden Taue aus Kunststoff (PVC) verwendet. Sie sinken nicht, frieren nicht ein, sind billig und fest. Ein Anker ist ein Stahlguss- oder Schmiedeteil, das mit seiner Masse und Form, in den Meeresboden eingegraben, über die Ankerkette (sidrenjak) das Boot am Ankerplatz hält. Die bekanntesten Anker sind der Schirmanker, der Draggen (mačak), der Hall-Anker und der Danforth-Anker. Ein Knoten ist eine Art, die Enden desselben Taus, die Enden zweier Taue oder das laufende Ende eines Taus nach bestimmten Regeln an einem Gegenstand festzumachen. Die wichtigsten Knoten: Der Palstek (pašnjak) ist eine feste Schlaufe am Ende eines Taus, die sich nicht zuzieht, der Kreuzknoten (muški uzao) verbindet zwei Taue gleicher Dicke, der Schotstek (zastavni uzao) zwei Taue unterschiedlicher Dicke, der Webeleinstek (vrzni uzao) ist eine schnelle Verbindung für einen Pfahl oder Fender, der Ankerstek (sidreni uzao) befestigt das Tau am Ankerring, und der Achtknoten (osmica) ist eine Verdickung, damit das Tau nicht durch ein Loch rutscht.",
		ref: "III.4",
		source: "qa-doc",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Was musst du aus der Meteorologie wissen?",
		reworded: true,
		answer:
			"Die Meteorologie ist ein Zweig der Geophysik, der die Atmosphäre untersucht, also die Entwicklung der physikalischen Prozesse in den untersten Schichten der Atmosphäre.\n5.1. Meteorologische Elemente sind Lufttemperatur, Luftdruck, Luftfeuchtigkeit, Luftströmungen, Wolken und Niederschlag. Temperatur ist der Grad des Wärmezustands eines Stoffes. Die Lufttemperatur wird mit einem Thermometer in etwa 2 m Höhe an einer Stelle gemessen, die vor der Sonne geschützt ist. Der Luftdruck ist der Druck in der freien Atmosphäre. Er wird mit einem Barometer und einem Barografen gemessen. Bei einem plötzlichen Druckabfall erwarten wir Unwetter. Die Luftfeuchtigkeit ist die Masse an Wasserdampf, die die Luft pro Volumeneinheit enthält. Sie wird mit einem Psychrometer gemessen. Sinkt die Lufttemperatur, nimmt die Feuchtigkeit ab, und umgekehrt. Luftströmungen nennen wir Winde. Das sind waagerechte Luftströmungen. Die Windgeschwindigkeit wird mit einem Anemometer gemessen. Eine Wolke ist eine sichtbare Ansammlung kleinster Wasser- oder Eisteilchen, die in der Luft schweben. Die Grundarten der Wolken sind Zirrus, Stratus, Kumulus und Kumulonimbus. Niederschlag ist Wasser in Form fester oder flüssiger Teilchen, das aus den Wolken auf die Erdoberfläche fällt. Diese Erscheinung nennen wir Regen, Schnee, Hagel ... Ein Tiefdruckgebiet (Zyklone) ist ein barometrisches Minimum, ein Luftwirbel mit niedrigerem Luftdruck. Ein Hochdruckgebiet (Antizyklone) ist ein barometrisches Maximum.",
		correction:
			"Wenn sich die Luft abkühlt, steigt die relative Luftfeuchtigkeit (deshalb entstehen Tau und Nebel), sie sinkt nicht.",
		ref: "III.5",
		source: "qa-doc",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Was musst du über Winde, Meeresströmungen und Wellen wissen?",
		reworded: true,
		answer:
			"Jugo (Scirocco), Bora (Bura) und Maestral stehen für drei typische Wetterlagen auf der Adria. Der Jugo ist ein warmer, feuchter Wind, der aus Südosten weht. Er ist weniger gefährlich als die Bora, weil er sich allmählich aufbaut. Der Jugo erzeugt große Wellen und weht im Winter bis zu 10 Tage, im Sommer bis zu 3 Tage. Die Bora ist ein starker, plötzlicher, böiger, kalter Wind mit Geschwindigkeiten bis zu 200 km/h. Sie weht aus Nordosten. Bei Bora sinkt die Lufttemperatur und der Luftdruck steigt. Im Winter dauert sie 3 bis 7 Tage, im Sommer bis zu 2 Tage. Der Maestral ist ein Tageswind, der für die Sommerzeit typisch ist. Er kommt aus Nordwesten. Er begleitet schönes, stabiles Wetter. Er beginnt gegen 10 Uhr zu wehen, erreicht gegen 14 Uhr sein Maximum und lässt vor Sonnenuntergang schlagartig nach. Sein Auftreten im Winter ist ein Zeichen für Unwetter. Die Tramontana ist eine Form der Bora, die aus Norden weht, und der Levante (Levanat, Ostwind) ist der Wind, der aus Osten weht.\nAus dem Ionischen Meer kommt ein Ausläufer der Mittelmeerströmung, die entlang der kroatischen Küste von Süden nach Nordwesten fließt, durch die Adria kreist und an der italienischen Küste ins Ionische Meer zurückkehrt. Auf diese (Haupt-)Strömung wirken die Gezeitenströmungen, also Flut und Ebbe. Im Winter ist die Strömung an der kroatischen Küste stärker, im Sommer an der italienischen. Die Geschwindigkeit der Strömung beträgt 0,5 bis 1 kn, in Kanälen, Meerengen usw. bis zu 4 kn.\nWellen sind ein Prozess der periodischen Bewegung der Wassermasse. Sie entstehen unter dem Einfluss von Wind, Strömungen, Schwerkraft oder Erdbeben.",
		ref: "III.5.2",
		source: "qa-doc",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Was sind Flut und Ebbe?",
		reworded: true,
		answer:
			"Das sind periodische, senkrechte Schwankungen des Meeresspiegels, die unter dem Einfluss der Anziehungskräfte von Sonne und Mond auf die Erde entstehen. Der Einfluss des Mondes ist größer als der der Sonne. Flut ist das Steigen des Meeresspiegels, Ebbe das Sinken. An einem Tag treten gewöhnlich zwei Fluten und zwei Ebben auf. Die Schwankungen in der Adria liegen im Süden bei etwa 20 bis 30 cm und im Norden bei etwa 30 bis 50 cm.",
		ref: "III.5.3",
		source: "qa-doc",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Welche Wetterberichte und Warnungen gibt es und wo hörst du sie?",
		reworded: true,
		answer:
			"Die Küstenfunkstellen (obalne radio postaje) Rijeka radio (Kanal 24, 04, 20 um 05:35, 14:35 und 19:35 Uhr), Split radio (Kanal 07, 21, 81, 23 um 05:45, 12:45 und 19:45 Uhr) und Dubrovnik radio (Kanal 04, 07 um 06:25, 13:20 und 21:20 Uhr) senden meteorologische und navigatorische Berichte und Warnungen aus, und diese Informationen bekommst du auch jederzeit bei den Hafenkapitanaten (lučke kapetanije).",
		correction:
			"Heute senden die Küstenstationen die Vorhersage (in UTC): Rijeka radio 05:30, 12:30, 19:30 und 00:30, Split radio 05:45, 12:45, 19:45 und 00:45, Dubrovnik radio 06:20, 13:20, 20:20 und 01:20. Split radio sendet auf den Kanälen 07, 21, 23, 28, 81 und 84.",
		ref: "III.5.4",
		source: "qa-doc",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Welche Regeln gelten für die Vermeidung von Zusammenstößen auf See?",
		reworded: true,
		answer:
			"Die Regeln betreffen das Überholen (pretjecanje): Jedes Fahrzeug, das ein anderes überholt, muss diesem aus dem Weg gehen; kreuzende Kurse (križanje kurseva): Ein Fahrzeug, dem ein anderes Fahrzeug von Steuerbord her kommt, muss diesem Fahrzeug Vorrang geben; und entgegengesetzte Kurse (susret u protukursu): Jedes Fahrzeug dreht um nicht weniger als 10 Grad nach seiner rechten Seite.",
		correction:
			"Heute gilt: Es gibt keine vorgeschriebene Mindestzahl an Grad. Die Kursänderung muss groß genug sein und rechtzeitig erfolgen, damit das andere Fahrzeug sie deutlich bemerkt.",
		ref: "IV.1",
		source: "qa-doc",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Welche Lichter und Tagsignale führen Fahrzeuge?",
		reworded: true,
		answer:
			"Am Schiff: Backbord (lijevi bok) rot 112,5 Grad, Steuerbord (desni bok) grün 112,5 Grad, Heck (krma) weiß 135 Grad. Bei einem Maschinenfahrzeug zusätzlich am Bug weiß 225 Grad. Bei einer Länge von mehr als 50 m am hinteren Mast noch ein weißes Licht mit 225 Grad oder allgemein: Das zweite weiße Licht muss hinter und über dem vorderen sitzen und hinter den Seitenlichtern. Ein Segelfahrzeug unter 20 m führt nur die Seitenlichter und das Hecklicht, bei mehr als 20 m zusätzlich am Mast rot und darunter grün, jeweils als Rundumlicht mit 360 Grad. Tagsignale: Kegel, Ball und Zylinder, schwarz.",
		correction:
			"Ein Segelfahrzeug jeder Länge führt Seitenlichter und ein Hecklicht (unter 20 m dürfen sie in einer Laterne an der Mastspitze zusammengefasst sein). Wahlweise darf es an der Mastspitze zwei Rundumlichter führen, oben rot und unten grün, aber nicht zusammen mit der zusammengefassten Laterne (KVR (COLREG) Regel 25).",
		ref: "IV.2",
		source: "qa-doc",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wie manövrierst du das Boot beim Fahren, Anlegen, Ankern (sidrenje) und Festmachen?",
		reworded: true,
		answer:
			"Fahre so, dass Wind und Wellen bis zu 30 Grad links oder rechts auf den Bug (pramac) treffen; lass Wind und Wellen nicht von der Seite kommen. Lege mit dem Bug in den Wind an; ist das nicht möglich, drehe das Boot am Anker und lege mit dem Heck an. Beim Ankern halte das Boot an und gib so viel Leine, wie das Dreifache der Wassertiefe beträgt, in der du ankerst, und achte darauf, nicht an dafür verbotenen Stellen zu ankern, über Rohrleitungen, Kabeln usw. Das Boot soll mit drei Leinen festgemacht werden: Vorleine (pramčani konop), Achterleine (krmeni konop) und einem Achterspring oder Vorspring (špring, uzda). Bereite vor dem Anlegen Fender und Leinen vor und fahre langsam an, möglichst mit dem Bug in Wind oder Strömung. Die Vorleine hält den Bug am Ufer, die Achterleine das Heck, und der Spring verhindert, dass das Boot am Ufer nach vorn oder zurück rutscht. Beim Mediterranen Festmachen (četverovez) ist das Heck am Ufer festgemacht und der Bug am Anker oder an einer Boje.",
		correction:
			"Rechne beim Ankern bei schönem Wetter mit dem 3- bis 4-Fachen der Tiefe, und wenn es weht, gib noch mehr aus.",
		ref: "IV.3",
		source: "qa-doc",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Wie arbeitest du bei Gefahr und Verschmutzung mit dem Such- und Rettungsdienst (MRCC) zusammen?",
		reworded: true,
		answer:
			"Maritime Rescue and Coordination Centre (MRCC), die Seenotleitung. In der Republik Kroatien hat das MRCC seinen Sitz in Rijeka. Es ist die nationale Zentrale zur Koordinierung von Suche und Rettung auf See mit folgenden Aufgaben:\n- Such- und Rettungseinsätze im Zuständigkeitsbereich des Such- und Rettungsdienstes der Republik Kroatien außerhalb der inneren Meeresgewässer und des Küstenmeeres der Republik Kroatien koordinieren\n- Such- und Rettungseinsätze direkt mit den nationalen Koordinierungszentralen anderer Staaten abstimmen\n- Rettungseinheiten anderer Staaten zu Hilfe rufen\n- Rettungseinheiten anderer Staaten die Einfahrt in das Küstenmeer und in die inneren Meeresgewässer der Republik Kroatien zu Rettungszwecken erlauben, nachdem die Genehmigung für ein solches Vorgehen von der verantwortlichen Person des Innenministeriums der Republik Kroatien eingeholt wurde\n- (auf Antrag der nationalen Koordinierungszentrale eines anderen Staates und nach Einholung der Genehmigung für ein solches Vorgehen von der verantwortlichen Person des Innenministeriums der Republik Kroatien) das Auslaufen von Rettungseinheiten des Such- und Rettungsdienstes der Republik Kroatien zur Hilfe für Einheiten eines anderen Staates genehmigen\n- andere Ministerien und staatliche Dienste informieren und die Hilfe von Rettungseinheiten und anderen Diensten im Zuständigkeitsbereich dieser Ministerien und staatlichen Dienste anfordern\n- Einheiten in Privatbesitz zu Hilfe rufen, für die mit den Besitzenden entsprechende Verträge geschlossen wurden\n- mit der Luftfahrt-Koordinierungszentrale für Suche und Rettung und mit anderen staatlichen Diensten zusammenarbeiten und sie unterstützen\n- die Ausbildung und Übung von Suche und Rettung vorbereiten und durchführen, selbstständig, in Zusammenarbeit mit den Unterzentralen und in Zusammenarbeit mit den nationalen Koordinierungszentralen anderer Staaten\n- den Schiffsmeldedienst (Ship Reporting System) führen\n- Berichte und Warnungen an Schiffe in Fahrt nach international anerkannten Grundsätzen und Anweisungen senden\n- die Öffentlichkeit über Einzelheiten zu einzelnen Einsätzen informieren, außer wenn der Stab des Such- und Rettungsdienstes diese Aufgabe übernimmt\n- anderen Diensten und Tätigkeiten, deren Arbeit unmittelbar das Maß der Schifffahrtssicherheit beeinflusst, fachliche Hilfe leisten, wenn das die übrigen Aufgaben der nationalen Koordinierungszentrale in keiner Weise behindert\n- Alle Teilnehmenden an der Schifffahrt sollen alle bemerkten Gefahren und Verschmutzungen mit genauer Position so schnell wie möglich dem Dienst melden, unter der Telefonnummer 195 und auf UKW-Kanal 16, und auf Anweisungen für das weitere Vorgehen warten.",
		correction:
			"Du rufst das MRCC Rijeka unter 195 an, daneben 112 und UKW-Kanal 16 (die ältere Nummer 9155 gilt nicht mehr).",
		ref: "IV.4",
		source: "qa-doc",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Welche Notzeichen (signali opasnosti) kennst du?",
		reworded: true,
		answer:
			"Notzeichen sind: das Abfeuern einer roten Rakete oder von Raketen mit Fallschirm, das Anzünden einer Handfackel, Schüsse im Abstand von 1 Min., das Signal SOS mit Schall oder Licht, Rauch, Feuer, Winken mit den Armen von der Haltung am Körper bis in die Waagerechte, ununterbrochenes Tuten oder Pfeifen. Mit der Funkanlage auf UKW-Kanal 16: MAYDAY ist das Notzeichen (signal pogibelji), wenn Menschenleben in Gefahr sind; PAN-PAN (Dringlichkeit, hitnost), wenn die Sicherheit des Schiffes und von Personen in Gefahr ist; SECURITE (Sicherheit, sigurnost), wenn die Sicherheit der Schifffahrt in Gefahr ist.",
		correction:
			"Gekreuzte Ruder stehen nicht auf der internationalen Liste der Notzeichen (KVR (COLREG), Anhang IV) und fehlen deshalb in der Antwort.",
		ref: "IV.5",
		source: "qa-doc",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Wie überlebst du auf See?",
		reworded: true,
		answer:
			"Wenn du beim Sturz ins Meer keine Rettungsweste trägst, aber eine zur Hand hast, zieh sie sofort an und zieh an der Leine, sodass sie sich mit Kohlendioxid füllt. Prüfe von Zeit zu Zeit, ob genug Luft drin ist, und puste bei Bedarf in die Öffnung, wie bei einem Luftkissen. Suche nach irgendetwas, auf dem du treiben kannst. Auch wenn es unlogisch scheint: Wenn du eine Rettungsweste hast, zieh die Kleidung nicht aus. Wirf die Schuhe sofort weg, denn sie ziehen dich nach unten.\nWeil der Körper bei einer Wassertemperatur unter 25 Grad die Körpertemperatur nicht halten kann, ist es nicht ratsam, dich zu bewegen, denn im kalten Wasser zieht sich das Blut schnell aus den Gefäßwänden zurück und hält die wichtigen Organe am Leben. Wenn sich eine Person bewegt, kühlt das Blut schneller ab. Es ist gut, eine Mütze auf den Kopf zu setzen, weil so die Körperwärme erhalten bleibt.\nWenn die Temperatur des Meeres null Grad beträgt, bleiben statistisch gesehen 90 Minuten bis zum Tod durch Erfrieren.",
		ref: "IV.6",
		source: "qa-doc",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Rettungsmittel müssen auf dem Boot vorhanden sein?",
		reworded: true,
		answer:
			"Rettungsmittel sind Rettungswesten (eine Weste zugelassenen Typs muss mit einer Pfeife und einer Taschenlampe mit Batterie ausgestattet sein), Rettungsringe, Rettungsinseln und Boote. Alle müssen vorgeschriebenen und zugelassenen Typs sein.",
		correction:
			"Nach der Ausrüstungstabelle sind Pfeife und selbstleuchtendes Licht an der Weste in den Fahrtgebieten (područja plovidbe) II und I und auf Booten Pflicht, die schneller als 20 kn sind und nachts fahren.",
		ref: "IV.7",
		source: "qa-doc",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Welche Quellen für Verletzungen gibt es auf dem Boot und was nutzt du für die Erste Hilfe?",
		reworded: true,
		answer:
			"In der Prüfung zur Ersten Hilfe wird der Führerschein anerkannt. Auf dem Boot gibt es thermische (Auspuffkrümmer des Motors, Brand), mechanische (Stürze, Stöße gegen Ausrüstungsteile) und chemische (Säure aus der Batterie, Verbrennungsprodukte) Quellen für Verletzungen. Für die Erste Hilfe wird ein Erste-Hilfe-Kasten oder -Schrank verwendet, der sich unbedingt an Bord befinden muss.",
		ref: "IV.8",
		source: "qa-doc",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist das GMDSS und wie funktioniert es?",
		reworded: true,
		answer:
			"Die Grundidee des Weltweiten Seenot- und Sicherheitsfunksystems (Global Maritime Distress and Safety System, GMDSS) ist es, dem Such- und Rettungsdienst (Search and Rescue, SAR) eine schnelle Information über Schiffe in Seenot zu ermöglichen und Schiffe in unmittelbarer Nähe des Schiffes in Seenot zu alarmieren, damit sie an koordinierten Such- und Rettungsaktionen teilnehmen können. Alle SAR-Einsätze leitet die Seenotleitung (Maritime Rescue and Coordination Centre, MRCC). In der Republik Kroatien hat das MRCC seinen Sitz in Rijeka.\nDas System ermöglicht die schnelle Verbreitung von Informationen aus dem Bereich der Seesicherheit (Maritime Safety Information, MSI), die nautische und meteorologische Warnungen umfassen. Das GMDSS beruht auf Satelliten- und terrestrischen Kommunikationsverbindungen und -diensten.\nIm GMDSS gibt es 4 Seegebiete (područja plovidbe), bezeichnet mit A1, A2, A3 und A4:\nA1 Gebiet innerhalb der Reichweite einer UKW-Küstenfunkstelle, mit der ständiges DSC-Alarmieren möglich ist\nA2 Gebiet ohne A1, innerhalb der Reichweite einer MF-Küstenfunkstelle, mit der ständiges DSC-Alarmieren möglich ist\nA3 Gebiet ohne A1 und A2, innerhalb der Abdeckung des INMARSAT-Systems, mit dem ständiges Alarmieren möglich ist\nA4 die übrigen Gebiete außerhalb von A1, A2 und A3\nIn allen Gebieten wird die Möglichkeit ständigen Alarmierens verlangt. Je nach Gebiet, in dem es fährt, muss das Schiff die vorgeschriebene Funkausrüstung haben, die im SOLAS-Übereinkommen (Kapitel IV) festgelegt ist. Die Republik Kroatien gehört zum Seegebiet A1.",
		correction:
			"Heute gilt: A3 ist das Gebiet außerhalb von A1 und A2 in Reichweite eines anerkannten Satellitendienstes, den das Schiff hat (Inmarsat etwa von 70° Nord bis 70° Süd), und A4 ist alles außerhalb von A1, A2 und A3 (die Polargebiete über 70° N und S). Ein Schiff mit einem anerkannten Satellitendienst, der das Polargebiet abdeckt (z. B. Iridium), ist dort in A3.",
		ref: "D.1",
		source: "qa-doc",
	},
];

export default studyCards;
