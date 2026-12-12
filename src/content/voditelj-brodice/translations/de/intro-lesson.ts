import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "So kommst du zum Befähigungsnachweis",
	summary:
		"A oder B, wo du dich anmeldest, was du mitbringst, was es ungefähr kostet und wie die mündliche Prüfung abläuft.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Um in Kroatien ein Boot (brodica) führen zu dürfen, brauchst du einen **Befähigungsnachweis für Bootsführung (uvjerenje o osposobljenosti za voditelja brodice)**. Die meisten Leute legen die Kategorie **A** oder **B** ab.\n\nA ist der Basisschein für ein kleines Boot nahe der Küste. B ist umfassender und für die meisten die bessere Wahl: Er deckt alles ab, was A abdeckt, und mehr. Was du genau darfst (Alter, Länge, Leistung, Abstand zur Küste), lernst du in der Lektion Fahrtgebiete und Befugnisse für A, B und C. Der Stoff ist umfangreicher, aber mit guter Vorbereitung nicht viel schwerer.",
		},
		{
			type: "table",
			level: "common",
			caption: "A oder B: Prüfung, Gebühr, Kurs und Gültigkeit",
			columns: ["", "Kategorie A", "Kategorie B"],
			rows: [
				["Prüfung", "1 Fach: Grundlagen der Navigation", "5 Fächer"],
				["Prüfungsgebühr", "ca. 23 EUR", "ca. 58 EUR"],
				["Kurs", "nicht verpflichtend", "nicht verpflichtend"],
				["Gültigkeit", "nicht festgelegt", "nicht festgelegt"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Die Kategorie C gibt es, sie verlangt aber eine verpflichtende Ausbildung an einer Seefahrtschule (mehr in der Lektion Fahrtgebiete und Befugnisse für A, B und C). Eine Kategorie D gibt es für Skipper nicht, und wenn du hier bist, brauchst du wahrscheinlich keine der beiden.\n\n**Brauchst du einen Kurs?** Für A und B nicht: Voraussetzungen sind nur das Alter und eine bestandene Prüfung. Du kannst allein lernen und dich direkt zur Prüfung anmelden.\n\nEine Reform ist angekündigt (ein computergestützter Teil der Prüfung und eine verpflichtende praktische Ausbildung für B, voraussichtlich 2027), aber solange sie nicht beschlossen ist, gilt das, was du hier liest.",
		},
		{
			type: "warning",
			level: "common",
			markdown:
				"**Die Preise sind Richtwerte:** Prüfung A ca. 23 EUR, Prüfung B ca. 58 EUR, ein Vorbereitungskurs (falls du einen möchtest) ca. 150 bis 350 EUR. Die Beträge können sich ändern, besonders wenn die angekündigten neuen Regeln kommen.\n\nZahle nicht auf gut Glück: **Die Zahlungsreferenz (poziv na broj) ist von Amt zu Amt verschieden**, und den Betrag und die Zahlungsdaten teilt dir das Amt mit dem Termin mit.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Der Ablauf in 8 Schritten**\n\n1. **Wähle eine Kategorie.** Wenn du nicht sicher bist, welche du brauchst, nimm B.\n2. **Wähle, wo du die Prüfung ablegst:** das Ministerium für Meer, Verkehr und Infrastruktur (Ministarstvo mora, prometa i infrastrukture) in Zagreb (voditelj.brodice@pomorstvo.hr, Tel. 01 6169 198 oder 01 6169 250) oder ein Hafenkapitanat (lučka kapetanija) an der Küste: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče oder Dubrovnik.\n3. **Schick eine Terminanfrage** (die Vorlage steht unten). Die Termine sind nicht in allen Städten gleich.\n4. **Stell die Unterlagen zusammen** (die Liste steht unten).\n5. **Zahl die Gebühr** erst, wenn du vom Amt das Formular und die Zahlungsdaten bekommen hast.\n6. **Lern den Stoff:** Geh die Lektionen, die Fragen und die Probeprüfung in der App durch.\n7. **Komm zur Prüfung** zum vereinbarten Zeitpunkt, mit deinem Personalausweis. Das Amt teilt dir Ort und Zeit vorher mit.\n8. **Ergebnis:** Die Prüfungskommission sagt es dir gleich nach der Prüfung, und den Befähigungsnachweis (auf Kroatisch und Englisch) holst du im Amt ab.",
		},
		{
			type: "example",
			level: "common",
			title: "E-Mail-Vorlage für die Anmeldung",
			markdown:
				"**Betreff:** Anmeldung zur Prüfung für den Befähigungsnachweis, Kategorie B\n\nGuten Tag,\n\nich möchte mich zur Prüfung für den Befähigungsnachweis der Kategorie B anmelden.\n\nBitte um Auskunft über die ersten freien Termine, die nötigen Unterlagen und die Zahlungsdaten für die Gebühr.\n\nFreundliche Grüße\nVorname und Nachname\nHandynummer",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Wenn du kein Kroatisch sprichst, schreib auf Englisch und frag in deiner Nachricht, in welcher Sprache du die Prüfung ablegen kannst.",
		},
		{
			type: "remember",
			level: "common",
			title: "Unterlagen, nach denen meist gefragt wird",
			items: [
				"Ausgefüllter Antrag auf Zulassung zur Prüfung (das Amt schickt dir das Formular)",
				"Kopie deines Personalausweises",
				"Kopie deines Führerscheins, als Nachweis über die bestandene Erste Hilfe (wenn du keinen hast, sagt dir das Amt, was es sonst akzeptiert)",
				"Zwei Fotos, 3 x 3,5 cm",
				"Zahlungsnachweis der Gebühr",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Wie läuft die Prüfung ab?** Die Prüfung ist **mündlich**, vor einer **dreiköpfigen Prüfungskommission**. Für A legst du ein Fach ab (Grundlagen der Navigation), für B fünf: Seeschifffahrt (Navigation); Motorkunde; Seemannschaft, Vorschriften und Wetterkunde; Manövrieren, Sicherheit und Erste Hilfe; Sprechfunk. Oft bekommst du eine kurze Aufgabe auf der Seekarte (Kurs, Entfernung, Position) und knüpfst einen Knoten. Mit dem Boot gefahren wird nicht.\n\nFür jedes Fach bekommst du die Bewertung „bestanden“ oder „nicht bestanden“, und die Prüfung ist nur bestanden, wenn alle Fächer bestanden sind. Eine offizielle Liste der Fragen und eine vorgeschriebene Anzahl gibt es nicht: Teilnehmende berichten von sechs oder sieben bis zu etwa dreißig Fragen, und die Prüfung dauert mit Warten von etwa fünfzehn Minuten bis zu einer Stunde. Prüfende schätzen es, wenn du eine Situation mit eigenen Worten erklärst. Wenn du nicht bestehst, meldest du dich für einen neuen Termin an und zahlst in der Regel die Gebühr erneut. Ob du die Prüfung in einer Fremdsprache ablegen kannst, hängt vom Amt und vom Termin ab, also vereinbare das im Voraus.\n\n*Zuletzt geprüft am 23. November 2026.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Für die meisten ist Kategorie B die beste Wahl; die Befugnisse A, B und C stehen in der Lektion Fahrtgebiete und Befugnisse für A, B und C.",
		"Ein Kurs ist für A und B nicht verpflichtend.",
		"Anmeldung: das Ministerium in Zagreb oder ein Hafenkapitanat.",
		"Unterlagen: Antrag, Kopie des Personalausweises, zwei Fotos, Zahlungsnachweis und, falls du einen hast, eine Kopie des Führerscheins.",
		"Gebühr ca. 23 EUR (A) und ca. 58 EUR (B); die Zahlungsreferenz steht auf dem Formular des Amtes.",
		"Die Prüfung ist mündlich, vor einer dreiköpfigen Kommission.",
	],
	source: "original",
};

export default lesson;
