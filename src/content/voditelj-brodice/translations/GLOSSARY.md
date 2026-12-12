# Croatian to English to German glossary for the voditelj brodice course (categories A and B)

Built on 2026-12-09 from the course content in `content-i18n/src/content/voditelj-brodice` (lessons, questions, study cards, visuals in `src/messages/hr/visuals`) and checked against official texts read on the same day. Croatian terms are spelled as the app writes them, in the nominative. "Keep HR in brackets: yes" means a foreign candidate also needs the Croatian word because the oral exam is held in Croatian, so write it as "port (lijevi bok)" on first mention in a lesson.

## How to read the tables

Columns: Croatian (as in the app) | English (British spelling) | German (du form, ungendered) | Keep HR in brackets | Confidence | Source and note.

Confidence: high means the wording comes from an official or primary text opened this session, or two sources agree. Medium means a secondary source (Wikipedia, course sites) or a standard term that was not checked against a page. Low means no source found; a reviewer must confirm before release. "proposal" marks product wording with no external source.

Source codes. A code with a colon and a page name, for example `W:Seemeile`, means the German Wikipedia article `https://de.wikipedia.org/wiki/Seemeile`.

| Code | What it is | URL |
| --- | --- | --- |
| K | German KVR, official text (Stand: Verordnung vom 2021-12-07) | https://www.gesetze-im-internet.de/seestro_1972/KVR.pdf |
| C | COLREG 1972 as amended 1995, English text (copy on inoa.net; the IMO-hosted text was not opened, the German KVR text of the same rules agrees on every term used here) | http://inoa.net/zeilen/colreg.html |
| S | IMO Standard Marine Communication Phrases, Resolution A.918(22) | https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/A.918(22).pdf |
| I | IALA Recommendation R1001, Maritime Buoyage System, 2017 | https://www.e-navigation.nl/sites/default/files/r1001-ed1-the-iala-maritime-buoyage-system_june-2017-3.pdf |
| R | German SRC question catalogue 2018 (ELWIS, official), source of German radio terms | https://www.elwis.de/DE/Schifffahrtsrecht/Sprechfunkzeugnisse/Fragenkatalog-SRC-2018.pdf?__blob=publicationFile&v=4 |
| O | Seeschifffahrtsstraßen-Ordnung, official text | https://www.gesetze-im-internet.de/seeschstro_1971/SeeSchStrO.pdf |
| W:Page | German Wikipedia article (secondary) | https://de.wikipedia.org/wiki/Page |
| E:Page | English Wikipedia article (secondary) | https://en.wikipedia.org/wiki/Page |
| M | Croatian ministry, English table of recognised licences (official English wording) | https://mmpi.gov.hr/UserDocsImages/dokumenti/MORE/More%203_24/TABLICE%20MoU%20HR-EN%2021-3_24/TBL-%20MoU%20ENG%2021-3_24.pdf |
| G | gov.hr, English page "195 - Maritime Search and Rescue Service" | https://gov.hr/en/195-maritime-search-and-rescue-service/1188 |
| H | Croatian Hydrographic Institute, English site | https://www.hhi.hr/en |
| N | Croatian sailing article "Najcesci uzlovi" (knot names with English equivalents) | https://regate.com.hr/index.php/strucna-literatura/jedrenje-mornarske-vjestine/77-6-grop-jedrilicu-cuva/1930-najcesci-uzlovi |
| WIND | Adriatic wind descriptions (English, read) | https://www.marinafrapa.hr/en/dubrovnik/blog/post=the-winds-of-the-adriatic |
| APP | Only the app's own text, no outside check | repo content files |
| std | Standard textbook term, not checked against a page this session | none |

Checked 2026-12-09 against the ITU Radio Regulations Edition 2024, Vol. 2, Appendix 14 (https://www.itu.int/en/ITU-R/seminars/rrs/rrs-25-asia&pacific/Plenaries/5.%20ITU-R%20Regulatory%20Documents/1.%20Radio%20Regulations%20%202024%20and%20Rules%20of%20Procedure/Radio%20Regulations%20Ed%202024/RR_Ed-2024_Vol%202_E.pdf): all 26 letter words and 10 figure words match. The ITU also lists Decimal and Stop and gives the stress by underlining; the app writes every syllable in capitals and does not mark stress.

## Style rules (proposal)

General rule: A translation adds no explanation that the Croatian text lacks: a term the Croatian leaves bare (nevera, pulenat, lebić) stays bare in every language (owner's decision, 2026-12-12). Where the Croatian itself explains a term, the translation explains it too.

Address: English uses "you" and "your" for the learner, never "the candidate" or "one". German uses the informal singular "du", "dir", "dein" in lower case, never "Sie". The company voice "mi" becomes "we" and "wir".

Ungendered wording: English "skipper", "crew", "person overboard", "fishing vessel". German avoids the generic masculine: use "Skipper" (loan word), "Person am Steuer", "Besatzung", "Person über Bord", "Tauchende" for "ronilac", "Lotsendienst" for "peljar" as a service. Avoid gender stars and colons in UI strings. Official wording that is gendered by law (for example "Lotse" in a quoted rule) may stay inside a quotation.

Spelling: British English (colour, metre, manoeuvre, harbour, draught, licence as noun, practise as verb, fibreglass, centre). COLREG itself uses "manoeuvre", "metres" and "draught". German follows the current orthography (ß after long vowels, for example "Seeschifffahrtsstraßen-Ordnung").

German rule text: the official KVR wording is in "Sie" form, for example "Ich beabsichtige, Sie an Ihrer Steuerbordseite zu überholen". The app addresses the learner as "du", so signal meanings are rewritten in du form ("Ich will dich an deiner Steuerbordseite überholen"); the signal itself (2 long, 1 short) is unchanged.

Numbers and units: German uses the decimal comma (22,5°; 156,8 MHz), English the decimal point (22.5°; 156.8 MHz). Put a non-breaking space between number and unit in both ("12 NM", "0,5 g/kg", "50 %" in German, "50%" in English). Keep the chart scale as printed on Croatian charts, "1:200 000", and write "1852 m" without a separator. Ranges are written with words ("20 to 30 cm", "20 bis 30 cm"), never with a dash, because the project forbids en and em dashes.

Time and dates: 24 hour clock ("13:45", German "13:45 Uhr"), times for forecasts stay "UTC". Dates in English text are ISO ("2026-12-09"), in German "09.12.2026".

Units to keep as written: NM, kn, kW, m, hPa, bar, V, Ah, MHz, W, rpm in English and "U/min" in German. The app writes "čv" for knots; use "kn" in English and German.

Coordinates and letters: keep N, E, S, W for compass letters and cardinal marks in all languages (IALA and Croatian charts use them; German "O" for east is not used on the charts the candidate will see).

Croatian place names: keep the Croatian spelling with diacritics (Šibenik, Ploče, Senj, Zadar, Pula, Rijeka, Split, Dubrovnik, Kaštela, Rogoznica). Do not use Italian or German exonyms (Spalato, Zara). Use the established English and German names only for regions and seas: Adriatic Sea / Adria, Dalmatia / Dalmatien, Istria / Istrien, Kvarner. Coast radio stations keep their spoken names ("Split radio", "Rijeka radio", "Dubrovnik radio"). Boat names and call signs in examples ("Galeb", "Luna", "9A2817") are never translated.

Croatian terms in brackets: on the first mention in a lesson or question write the foreign term first and the Croatian term in brackets for every row marked "yes" ("port (lijevi bok)", "Backbord (lijevi bok)"). Later mentions in the same lesson use only the translation. Institutions, document names, Official Gazette references ("NN 13/20"), chart abbreviations (Bl, Pk, Izo, DBl, K, VK) and call-sign prefixes (9A, MMSI 238) always keep the Croatian form.

Radio phrases and signal words stay in English in every language, spelled as the exam spells them: MAYDAY, PAN PAN, SECURITE (no accent), SEELONCE MAYDAY, SEELONCE FEENEE, OVER, OUT, RELAY. The ITU spelling alphabet and figure code are identical in English and German.

Exam questions: the number and order of the options must stay exactly as in the Croatian original (ids a, b, c, d and their `correct` flags), also when a translated option would sort differently or reads oddly next to its neighbours. Never merge, split, reorder or drop options, never add hints, and keep numbers and units unchanged. The structure check `scripts/check-content-i18n.mjs` compares each item with its original.

Tone: friendly, plain words, short sentences. No em or en dashes anywhere. ICU plural forms: English and German need `one` and `other` only.

## Translation traps found in the content

These words mean two things in the app or differ from the usual English or German usage.

| Croatian | Trap | Fix |
| --- | --- | --- |
| čvor / uzao | "čvor" is the speed unit (knot, kn) and also appears for rope knots in the exam wording; "uzao" is the rope knot | English "knot" for both; German "Knoten" for speed, "Knoten" or the seaman's "Stek" for rope knots, always with the type name |
| dužina / širina | longitude / latitude in coordinates, but also length / breadth of a boat or wave | translate by context: Länge / Breite (geografisch) versus Länge / Breite (Schiff) |
| struja | sea current and electric current | "current" and "Strom" are ambiguous too; add "sea" or "Meeres-" and "electric" or "elektrischer" where unclear |
| kormilo | rudder and also the helm | "rudder" / "Ruder", "helm" / "Ruder legen" in the man-overboard step |
| ler | gearbox neutral | German "Leerlauf" also means idle speed; use "Neutralstellung (Leerlauf)" for ler and "Standgas" for prazni hod |
| Plovput / plovni put | Plovput is the authority, plovni put is the fairway | never lower-case the authority name |
| peljar | pilot (person), also the book "Peljar" | English "pilot" and "Sailing Directions"; German "Lotse" (service) and "Segelhandbuch" |
| bljesak (Bl) and dugi bljesak (DBl) | Croatian chart "Bl" is the short flash (Fl); German "Blink" is the long flash | keep the Croatian abbreviation in brackets and give Fl / LFl for English and Blz / Blk for German |
| Kp, Km, Kk | Croatian abbreviations: Kp = true course, Km = magnetic course, Kk = compass course | give the full words; English TC, MC, CC and German rwK, mwK, KK are different letters |
| prednost | "right of way" | COLREG has no right of way; use "stand-on vessel" and "give-way vessel" (Kurshalter, Ausweichpflichtiger) |
| kugla | ball (day shape) and sphere (buoy topmark) | COLREG says "ball", IALA says "sphere"; German KVR "Ball", IALA "Kugel" |
| bljeskajuće svjetlo | COLREG "flashing light" means 120 or more flashes a minute | do not confuse with the chart abbreviation Fl |

## Priority terms (most frequent in the content)

Counts are approximate word-form counts across lessons, questions and study cards (all inflected forms of the stem). Translate and review these first; every term is in the section named in the last column.

| Count | Croatian | English | German | Section |
| --- | --- | --- | --- | --- |
| 669 | brodica | boat (Croatian legal class) | Boot | 2 |
| 543 | svjetlo, svjetla | light, lights | Licht, Lichter | 4 and 5 |
| 538 | motor, motorno plovilo | engine, power-driven vessel | Motor, Maschinenfahrzeug | 2 and 10 |
| 442 | plovilo | vessel | Fahrzeug | 2 |
| 436 | radio, VHF | radio, VHF | Funk, UKW | 12 |
| 340 | oznaka, oznake | mark, marks | Zeichen, Seezeichen | 4 |
| 313 | kanal | channel | Kanal (Fahrwasser) | 7 and 12 |
| 300 | karta | chart | Seekarte | 3 |
| 286 | sidro, sidrenje | anchor, anchoring | Anker, Ankern | 8 |
| 239 | krma | stern | Heck | 1 |
| 233 | vjetar | wind | Wind | 9 |
| 177 | signal | signal | Signal | 6 |
| 166 | sudar | collision | Zusammenstoß | 7 |
| 164 | luka, lučka kapetanija | harbour, harbour master's office | Hafen, Hafenkapitanat | 13 |
| 134 | kurs | course | Kurs | 3 |
| 130 | jedrilica | sailing vessel | Segelfahrzeug | 2 |
| 126 | gorivo | fuel | Kraftstoff | 10 |
| 120 | pramac | bow | Bug | 1 |
| 108 | MAYDAY | MAYDAY | MAYDAY | 12 |
| 103 | COLREG | COLREG | KVR | 7 |
| 85 | kapetanija | harbour master's office | Hafenkapitanat | 13 |
| 75 | uzao | rope knot | Knoten, Stek | 8 |
| 75 | pozicija | position | Position, Ort | 3 |
| 73 | bura | bora (bura) | Bora | 9 |
| 68 | jugo | sirocco (jugo) | Scirocco (Jugo) | 9 |
| 63 | pretjecanje | overtaking | Überholen | 7 |
| 62 | kardinalna oznaka | cardinal mark | Kardinalzeichen | 4 |
| 55 | azimut | bearing | Peilung (azimut) | 3 |
| 50 | prednost | priority, stand-on status | Vorrang, Kurshalter | 7 |
| 49 | prsluk | lifejacket | Rettungsweste | 11 |
| 41 | maestral | maestral (summer sea breeze) | Maestral | 9 |

## 1. Directions, hull and boat parts

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| lijevi bok (lijeva strana) | port (side) | Backbord | yes | high | K Regel 14a "Backbordseite"; C Rule 14 "port side" |
| desni bok (desna strana) | starboard (side) | Steuerbord | yes | high | K Regel 15; C Rule 15 |
| pramac | bow | Bug | yes | high | K Regel 15 "Bug"; S "bows" |
| krma | stern | Heck | yes | high | K Regel 21c "Heck"; C Rule 21 "stern" |
| bok (bokom, boku) | side of the hull, beam side | Bordseite (Schiffsseite) | yes | medium | std; "bokom uz obalu" = alongside |
| poprečnica | the beam line (at right angles to the fore-and-aft line) | Querab-Linie (Querlinie) | yes | medium | K Regel 13b "querab"; C Rule 13 "beam" |
| iza poprečnice | abaft the beam | achterlicher als querab | yes | high | K Regel 13b; C Rule 13 "abaft her beam" |
| recht naprijed (ravno naprijed) | right ahead (dead ahead) | recht voraus | no | high | K Regel 14b; C Rule 14 |
| središnjica (uzdužna) | fore-and-aft centreline | Längsachse | no | high | K Regel 21a; C Rule 21 |
| gaz | draught | Tiefgang | yes | high | S "Draught (or draft)"; K Regel 3h; British spelling |
| duljina trupa | hull length | Rumpflänge | no | medium | K Regel 3j "Länge über alles" is the COLREG length; the Pravilnik hull length excludes rudder and bowsprit |
| širina | breadth (beam) | Breite | no | medium | K Regel 3j; see trap table |
| kormilo | rudder (also: helm) | Ruder | yes | medium | std; see trap table |
| vijak | propeller | Propeller (Schraube) | no | high | S "Foul (of propeller)" |
| desnokretni vijak | right-handed propeller (turns clockwise going ahead, seen from astern) | rechtsdrehender Propeller | no | medium | std |
| izboj krme | propeller walk (stern kick when going astern) | Radeffekt (Propellerquerkraft) | yes | low | APP term; verify the German name in a German manoeuvring text |
| pramčani potiskivač | bow thruster | Bugstrahlruder | no | medium | APP writes "(bow thruster)" |
| bokobran | fender | Fender | no | high | S "fenders"; W:Fender |
| konop (konopi), uže | rope, line | Tau, Leine | no | medium | W:Festmacher; "uže za vez" = mooring line |
| bitva | bitt (mooring post), bollard | Poller (Beting) | no | medium | W:Poller |
| sintina, kaljuža | bilge | Bilge | no | high | W:Bilge; S "bilge"; the app uses both Croatian words |

## 2. Vessel types and Croatian legal classes

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| plovilo | vessel (craft) | Fahrzeug | no | high | K Regel 3a; C Rule 3a; the app uses "plovilo" for the COLREG term "vessel" |
| brodica | boat (Croatian legal class: 2.5 to 15 m, or more than 5 kW) | Boot (Sportboot) | yes | medium | M "boats and yachts"; Pravilnik definition from APP lesson |
| jahta | yacht (over 15 m, sport and leisure, max 12 passengers) | Yacht | yes | high | M "yacht" |
| brod | ship (over 15 m or more than 12 passengers) | Schiff | yes | medium | APP lesson "Brod, jahta, brodica" |
| čamac | small inland craft (over 2.5 m and up to 20 m, or over 5 kW) | Binnenboot | yes | low | Pravilnik NN 13/20, čl. 4(1) t. 9: only for inland waters; no official English or German found |
| brodica za osobne potrebe | boat for personal use (pleasure boat) | Boot für den persönlichen Gebrauch (Sportboot) | yes | medium | APP; Pravilnik class |
| brodica za gospodarske namjene | commercial boat | Boot für gewerbliche Zwecke | yes | medium | APP; Pravilnik class |
| brodica za javne namjene | public-service boat | Boot für öffentliche Zwecke | yes | low | APP; Pravilnik class, no outside check |
| motorno plovilo | power-driven vessel | Maschinenfahrzeug | no | high | K Regel 3b; C Rule 3b |
| jedrilica (pod jedrima) | sailing vessel (under sail) | Segelfahrzeug (Segelboot) | no | high | K Regel 3c; C Rule 3c |
| jedrilica na motor | sailing vessel also using its engine | Segelfahrzeug mit laufender Maschine | no | high | K Regel 25e; C Rule 25; legally a power-driven vessel (K Regel 3c) |
| čamac na vesla, plovilo na vesla | vessel under oars (rowing boat) | Fahrzeug unter Ruder (Ruderboot) | no | high | K Regel 25; C Rule 25 |
| gliser | planing boat | Gleitboot | no | medium | std |
| glisiranje | planing (running at planing speed) | Gleitfahrt | no | medium | std; Pravilnik limits: only beyond 300 m from shore |
| skuter | personal watercraft (jet ski) | Wassermotorrad | yes | high | O "Wassermotorrad"; APP "Skuteri (jet ski)" |
| osobno plovilo na vodomlazni pogon | personal watercraft with water-jet drive | Wassermotorrad mit Wasserstrahlantrieb | yes | medium | APP Pravilnik wording |
| pasara | pasara (traditional open boat with a flat transom and pointed bow) | Pasara (traditionelles offenes Boot mit Spiegelheck) | yes | low | APP; no standard translation, keep the Croatian name and describe |
| gajeta | gajeta (traditional beamy boat, pointed at both ends) | Gajeta (traditionelles Boot, vorn und hinten spitz) | yes | low | APP; same approach |
| guc | guc (narrower relative of the gajeta) | Guc (schmalere Gajeta) | yes | low | APP |
| leut | leut (like a gajeta, with a prominent beak at the bow) | Leut (wie Gajeta, mit vorspringendem Schnabel am Bug) | yes | low | APP |
| batana | batana (small flat-bottomed fishing boat with a flat transom) | Batana (kleines Fischerboot mit flachem Boden) | yes | low | APP |
| tegljač | tug (towing vessel) | Schlepper (schleppendes Fahrzeug) | no | medium | K Regel 24 "schleppendes Maschinenfahrzeug" |
| tegalj | tow | Anhang (Schleppzug) | no | high | K Regel 24 "Anhang"; C Rule 24 "tow" |

## 3. Navigation and chart work

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| pomorska karta | nautical chart | Seekarte | no | high | W:Seekarte; H "Nautical charts" |
| mjerilo | scale | Maßstab | no | medium | std; "1:200 000 = 1 mm is 200 m" |
| plan (karte), "V pl" | harbour plan (large-scale inset); "V pl" = see plan | Hafenplan; "V pl" = siehe Plan | yes | low | APP lesson; Croatian chart abbreviation, no outside check |
| Oglasi za pomorce (OZP) | Notices to Mariners (OZP) | Nachrichten für Seefahrer (OZP) | yes | medium | H "Notice to Mariners"; the German title is the BSH one, the Croatian OZP comes from HHI |
| Peljar (knjiga HHI) | Pilot book (Sailing Directions) | Segelhandbuch (Peljar) | yes | medium | H lists "Sailing Directions"; see trap table |
| Popis svjetala i signala za maglu | List of Lights and Fog Signals | Leuchtfeuerverzeichnis (Popis svjetala) | yes | medium | H "Lists of Lights and Fog Signals"; German title std |
| Tablice morskih mijena | Tide Tables | Gezeitentafeln | yes | medium | H "Tide Tables"; German std |
| Radio-služba (HHI) | Radio Services (HHI publication) | Nautischer Funkdienst (Radio-služba) | yes | low | APP title; no English or German title found |
| vrsta dna | nature of the seabed | Grundart (Bodenbeschaffenheit) | no | medium | std |
| M mulj | M = mud | Schlick | yes | medium | std; Croatian chart letters stay (M, P, Š, K, Šk, Hr) |
| P pijesak | P = sand | Sand | yes | medium | std |
| Š šljunak | Š = gravel | Kies | yes | medium | std |
| K kamen | K = stones | Steine | yes | medium | std |
| Šk školjke | Šk = shells | Muscheln | yes | medium | std |
| Hr hrid | Hr = rock (rocky islet) | Klippe (Felsen) | yes | medium | std |
| opasna podvodna stijena (točkasti krug s križićem) | dangerous underwater rock (cross in a dotted circle) | gefährlicher Unterwasserfelsen (Kreuz im gepunkteten Kreis) | no | low | APP; check against INT 1 / BSH Karte 1 |
| geografska širina, geografska dužina | latitude, longitude | geografische Breite, geografische Länge | no | high | W:Seemeile; std |
| nautička milja (NM) | nautical mile (NM) | Seemeile (sm, NM) | yes | high | W:Seemeile "exakt 1852 m" |
| kabel | cable (one tenth of a nautical mile) | Kabellänge | no | medium | W:Kabellänge; do not confuse with electric cable |
| čvor (kn) | knot (kn), unit of speed | Knoten (kn) | yes | high | W:Knoten_(Einheit); S |
| brzina kroz vodu (log) | speed through the water (log) | Fahrt durchs Wasser (Logge) | no | high | K Regel 35a "Fahrt durchs Wasser" |
| brzina preko dna (GPS) | speed over ground (SOG) | Fahrt über Grund | no | high | S "ground speed" |
| dubinomjer | echo sounder | Echolot | no | high | W:Echolot |
| MOB (tipka) | MOB button (person overboard) | MOB-Taste | no | medium | APP "tipka MOB na GPS-u" |
| šestar | dividers | Stechzirkel (Navigationszirkel) | no | medium | std |
| dva trokuta | two navigation set squares | zwei Kursdreiecke | no | medium | std |
| ruža (kompasa) | compass rose (compass card) | Kompassrose | no | medium | std |
| ruža vjetrova | wind rose | Windrose | no | medium | std |
| kurs | course | Kurs | yes | high | S "Course"; W:Kompasskurs |
| pravi kurs (Kp) | true course (Croatian abbreviation Kp) | rechtweisender Kurs (rwK) | yes | high | W:Kompasskurs "rwK = True Course" |
| magnetski kurs (Km) | magnetic course (Km) | missweisender Kurs (mwK) | yes | high | W:Kompasskurs "mwK" |
| kompasni kurs (Kk) | compass course (Kk) | Kompasskurs (KK) | yes | high | W:Kompasskurs |
| povratni kurs | reciprocal course | Gegenkurs | no | medium | std |
| azimut | bearing (azimut in the exam; true bearing 0 to 360 from north) | Peilung (Azimut) | yes | medium | W:Kreuzpeilung "cross bearing"; in German "Azimut" is mainly astronomical, so write "Peilung (azimut)" on first mention |
| istovremeni azimuti, dva azimuta | cross bearing (two simultaneous bearings) | Kreuzpeilung | yes | high | W:Kreuzpeilung |
| pramčani kut 45° pa 90° | running fix: bearing 45° on the bow, then abeam at 90° | Vierstrich-Peilung (45° und querab) | no | low | APP; verify the German term in a sports-navigation text |
| zbrojena pozicija | dead-reckoning (DR) position | Koppelort | yes | high | W:Koppelnavigation "Koppelort", "dead reckoning" |
| procijenjena pozicija | estimated position (EP, DR plus wind and current) | Besteckort (Koppelort mit Versetzung) | yes | low | W:Koppelnavigation mentions "Besteckversetzung" only; confirm term |
| varijacija | variation (magnetic declination) | Missweisung (MW) | yes | high | W:Missweisung "magnetic declination or variation" |
| devijacija | deviation | Deviation (Ablenkung) | yes | high | W:Deviation_(Navigation) |
| tablica devijacije | deviation table | Deviationstabelle | no | medium | std |
| kotao (kompasa) | compass bowl | Kompasskessel | no | medium | std |
| kardanski ovjes | gimbals | kardanische Aufhängung | no | medium | std |
| pramčanica | lubber line | Steuerstrich | no | medium | std |
| zanos (vjetrom ili strujom) | leeway (wind) and set (current) | Abdrift (Wind) und Stromversetzung | no | low | S "Leeway"; APP "Zanos"; German terms std |
| vjetar (odakle puše), struja (kamo teče) | wind: direction it blows from; current: direction it flows to | Wind: Richtung, aus der er weht; Strom: Richtung, in die er setzt | no | high | APP lesson "razlika 180°"; std |
| sjever, sjeveroistok, istok, jugoistok, jug, jugozapad, zapad, sjeverozapad | north, north-east, east, south-east, south, south-west, west, north-west | Nord, Nordost, Ost, Südost, Süd, Südwest, West, Nordwest | no | high | S "Cardinal points", "Half cardinal points" |

## 4. Buoyage (IALA) and lighthouses

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| balisaža | buoyage (system of aids to navigation) | Betonnung | yes | medium | W:Betonnung; I "Maritime Buoyage System" |
| IALA | IALA (international body for aids to navigation; its English name is now "International Organization for Marine Aids to Navigation") | IALA (internationale Organisation für Seezeichen) | no | medium | I footer "International Association of Marine Aids to Navigation and Lighthouse Authorities"; E:International_Organization_for_Marine_Aids_to_Navigation |
| IALA regija A, regija B | IALA Region A, Region B | IALA-Region A, B (Betonnungssystem A, B) | no | high | I; W:Betonnung "Betonnungssystem A und B" |
| plovna oznaka | aid to navigation (navigation mark) | Seezeichen (Schifffahrtszeichen) | no | high | W:Seezeichen |
| plutača | buoy (also mooring buoy) | Tonne (Boje, Festmachetonne) | no | medium | W:Schifffahrtszeichen; Croatian "plutača" is also the mooring buoy of a stern-to berth |
| lateralne oznake | lateral marks | Lateralzeichen | yes | high | I; W:Schifffahrtszeichen |
| lijeva (crvena) oznaka | port hand mark (red) | Backbordzeichen (rote Tonne) | yes | high | I "Port hand Marks"; W:Schifffahrtszeichen |
| desna (zelena) oznaka | starboard hand mark (green) | Steuerbordzeichen (grüne Tonne) | yes | high | I "Starboard hand Marks" |
| smjer označavanja (s mora prema luci) | conventional direction of buoyage (from seaward) | Betonnungsrichtung (von See kommend) | yes | medium | I 2.1 "conventional direction of buoyage"; German term not found in a source read |
| valjak (vršni znak) | cylinder (can) | Zylinder (Stumpftonne) | no | high | I "Single red cylinder (can)"; W:Schifffahrtszeichen "Stumpftonnen" |
| stožac vrhom gore | cone, point upward | Kegel, Spitze oben (Spitztonne) | no | high | I "Single green cone, point upward" |
| vršni znak | topmark | Toppzeichen | no | high | I; W:Schifffahrtszeichen |
| račvanje kanala, glavni kanal | preferred channel (channel junction) | Fahrwasserteilung (bevorzugtes Fahrwasser) | yes | medium | I 2.4.3 "preferred channel"; German term std |
| kardinalne oznake | cardinal marks | Kardinalzeichen | yes | high | I; W:Schifffahrtszeichen |
| sjeverna kardinalna oznaka (N) | north cardinal mark | Nordtonne (Kardinalzeichen Nord) | yes | medium | I; German "Nordtonne" from a search summary, not an opened page |
| istočna kardinalna oznaka (E) | east cardinal mark | Osttonne | yes | medium | same |
| južna kardinalna oznaka (S) | south cardinal mark | Südtonne | yes | medium | same |
| zapadna kardinalna oznaka (W) | west cardinal mark | Westtonne | yes | medium | same |
| usamljena opasnost | isolated danger mark | Einzelgefahrenzeichen (auch Einzelgefahrzeichen) | yes | high | I "Isolated Danger marks"; W:Schifffahrtszeichen "Einzelgefahrzeichen" |
| sigurne vode | safe water mark | Mitte-Fahrwasser-Zeichen (Sicherwasserzeichen) | yes | high | I "Safe Water marks"; W:Schifffahrtszeichen "Mitte-Fahrwasser-Zeichen"; "Sicherwasserzeichen" is common in course books |
| posebna oznaka | special mark | Sonderzeichen | yes | high | I "Special marks"; W:Schifffahrtszeichen |
| nova opasnost | new danger (emergency wreck marking buoy) | neue Gefahr (Notfall-Wracktonne) | yes | high | I 7 "New Dangers", "Emergency Wreck Marking Buoy"; W:Schifffahrtszeichen "Notfall-Wracktonne" |
| dvije crne kugle | two black spheres | zwei schwarze Kugeln | no | high | I "Two black spheres"; see trap table |
| žuti X (vršni znak) | yellow X-shaped topmark | gelbes Kreuz (Andreaskreuz) | no | high | I "Single yellow X shape"; W:Schifffahrtszeichen "Andreaskreuz" |
| žuti uspravni križ | yellow upright cross | gelbes aufrechtes Kreuz | no | high | I 7.3 "Yellow cross" |
| svjetionik | lighthouse | Leuchtturm | no | high | I 8.3 "Lighthouse"; W:Leuchtturm |
| karakteristika svjetla (ritam) | light characteristic (rhythm) | Kennung (Feuerkennung) | yes | medium | W:Leuchtfeuer; I "rhythm" |
| stalno svjetlo (F) | fixed light (F) | Festfeuer (F) | yes | high | W:Leuchtfeuer "F. Festfeuer" |
| bljesak (Bl, međunarodno Fl) | flash (Fl; Croatian chart abbreviation Bl) | Blitz (Blz) | yes | high | W:Leuchtfeuer "Blz. Blitz"; see trap table |
| dugi bljesak (DBl, međunarodno LFl) | long flash (LFl, at least 2 s) | Blink (Blk) | yes | high | W:Leuchtfeuer "Blk. Blink ... mindestens zwei Sekunden" |
| prekidno (Pk, međunarodno Oc) | occulting (Oc) | Unterbrochenes Feuer (Ubr) | yes | high | W:Leuchtfeuer "Ubr. Unterbrochenes Feuer" |
| izofazno (Izo, međunarodno Iso) | isophase (Iso) | Gleichtaktfeuer (Glt) | yes | high | W:Leuchtfeuer "Glt. Gleichtaktfeuer" |
| brzi bljesak (K, Q), vrlo brzi bljesak (VK, VQ) | quick (Q), very quick (VQ) flashing | Funkelfeuer (Fkl), sehr schnelles Funkelfeuer | yes | medium | W:Leuchtfeuer "Funkelfeuer"; the VQ German name was not read |
| Morseovo slovo A (Mo(A)) | Morse code light, letter A | Morsefeuer (Mo(A)) | yes | medium | W:Leuchtfeuer "Mo. Morsebuchstabe"; I safe water "Morse A" |
| skupina bljeskova Fl(2), Fl(2+1) | group flashing Fl(2), composite group Fl(2+1) | Gruppenblitzfeuer Fl(2), Fl(2+1) | yes | medium | I "Group flashing (2)"; German std |
| period (s), visina (m), domet (M) | period (s), elevation (m), range (M) | Wiederkehr (s), Feuerhöhe (m), Tragweite (sm) | no | medium | K Regel 22 "Tragweite"; period term std |
| sektor (bijeli sektor) | sector (white sector) | Sektor (weißer Sektor) | no | high | I 8.2 "Sector lights" |
| zatamnjenje (Pot) | obscured sector (Croatian chart abbreviation "Pot") | verdeckter Sektor | yes | low | APP; confirm against HHI chart legend |
| racon | racon (radar beacon, Morse D on a new danger) | Racon (Radarantwortbake) | no | medium | I 7.2.4 "Racon" |
| AIS | AIS (Automatic Identification System) | AIS | no | high | I 7.2.5; S glossary; not in the app text yet |

## 5. Lights and day shapes (COLREG Part C)

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| svjetla (plovila) | lights (navigation lights) | Lichter (Positionslichter) | yes | high | K Teil C "Lichter und Signalkörper"; C "Lights and Shapes" |
| jarbolno svjetlo (225°) | masthead light | Topplicht | yes | high | K Regel 21a; C Rule 21 |
| bočna svjetla (112,5°) | sidelights | Seitenlichter | yes | high | K Regel 21b; C Rule 21 |
| desno zeleno bočno svjetlo | green sidelight (starboard) | grünes Seitenlicht (Steuerbord) | yes | high | K Regel 21b |
| lijevo crveno bočno svjetlo | red sidelight (port) | rotes Seitenlicht (Backbord) | yes | high | K Regel 21b |
| krmeno svjetlo (135°) | sternlight | Hecklicht | yes | high | K Regel 21c; C Rule 21 |
| žuto svjetlo za tegljenje | towing light (yellow) | Schlepplicht | yes | high | K Regel 21d; C Rule 21 |
| kružno svjetlo (360°) | all-round light | Rundumlicht | yes | high | K Regel 21e; C Rule 21 |
| bljeskajuće svjetlo (120 ili više u minuti) | flashing light (120 or more flashes a minute) | Funkellicht | yes | high | K Regel 21f; C Rule 21; hovercraft carry a yellow one |
| trobojna svjetiljka | tricolour lantern (combined lantern) | Dreifarbenlaterne | yes | high | K Regel 25b; C Rule 25 "combined lantern" |
| svjetlo sidrenja (usidreno svjetlo) | anchor light | Ankerlicht | yes | medium | K Regel 30 "weißes Rundumlicht"; the word "Ankerlicht" is common usage, not in the KVR text |
| smanjena vidljivost | restricted visibility | verminderte Sicht | yes | high | K Regel 3l; C Rule 19 |
| u plovidbi | underway | in Fahrt | yes | high | K Regel 3i; S "Underway" |
| kreće se kroz vodu | making way through the water | Fahrt durchs Wasser machen | no | high | K Regel 35a |
| ribarsko plovilo (u ribolovu) | fishing vessel (engaged in fishing) | fischendes Fahrzeug | yes | high | K Regel 3d; C Rule 26 |
| koćar | trawler (vessel engaged in trawling) | fischender Trawler | yes | high | K Regel 26b; C Rule 26 |
| peljarski brod | pilot vessel (on pilotage duty) | Lotsenfahrzeug (im Lotsdienst) | yes | high | K Regel 29; C Rule 29 |
| nesposobno za manevar | vessel not under command (NUC) | manövrierunfähiges Fahrzeug | yes | high | K Regel 3f; C Rule 3f; S "Not under command" |
| ograničeno u manevriranju | vessel restricted in her ability to manoeuvre | manövrierbehindertes Fahrzeug | yes | high | K Regel 3g; C Rule 3g |
| ograničeno gazom | vessel constrained by her draught | tiefgangbehindertes Fahrzeug | yes | high | K Regel 3h; C Rule 28 |
| plovilo koje čisti mine | vessel engaged in mine clearance | Fahrzeug beim Minenräumen | no | high | K Regel 27f |
| usidreno | at anchor | vor Anker | yes | high | K Regel 30a; C Rule 30 |
| nasukano | aground | auf Grund | yes | high | K Regel 30d; C Rule 30 |
| ronioci (plovilo s roniocima) | vessel engaged in diving operations | Fahrzeug bei Taucherarbeiten | no | high | K Regel 27e; German text uses the noun "Taucherarbeiten", which is neutral |
| zastava A | flag A ("Alfa") | Flagge A | yes | high | K Regel 27e "Flagge A des Internationalen Signalbuchs" |
| zastava H (peljarski brod) | flag H ("Hotel") | Flagge H | yes | medium | APP lesson quoting the Croatian pilotage rule (NN 52/25); not in COLREG |
| ronilačka oznaka, balon (žuti ili narančasti, najmanje 30 cm) | diver's towed buoy (yellow or orange, at least 30 cm) | Tauchboje (gelb oder orange, mindestens 30 cm) | yes | high | NN 72/21, čl. 51 |
| plutača mjesta ronjenja (narančasta ili crvena, najmanje 30 cm) | dive-site marker buoy (orange or red, at least 30 cm) | Tauchstellenboje (orange oder rot, mindestens 30 cm) | yes | high | NN 47/99, čl. 4 |
| kugla | ball | Ball | yes | high | K Regel 27a; C Rule 27 |
| stožac vrhom dolje, vrhom gore | cone, apex down, apex up | Kegel, Spitze unten, Spitze oben | yes | high | K Regel 25e, 26c; C Rule 25 |
| valjak | cylinder | Zylinder | yes | high | K Regel 28; C Rule 28 |
| dvostruki stožac spojen bazama | diamond shape (two cones base to base) | Rhombus | yes | high | K Regel 27b "Rhombus"; C Rule 24 "diamond shape" |
| dva stošca spojena vrhovima (ribolov) | two cones apex to apex (fishing) | zwei Kegel Spitze an Spitze (Stundenglas) | yes | high | C Rule 26; K Regel 26b "Stundenglas" |

## 6. Sound and distress signals

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| kratki signal (oko 1 s) | short blast (about 1 second) | kurzer Ton | yes | high | K Regel 32b; C Rule 32 |
| dugi signal (4 do 6 s) | prolonged blast (4 to 6 seconds) | langer Ton | yes | high | K Regel 32c; C Rule 32 "prolonged" |
| zviždaljka (brodska), sirena | whistle (sound signalling appliance) | Pfeife (Schallsignalanlage) | yes | high | K Regel 32a; C Rule 32; "zviždaljka" is also the personal lifejacket whistle (Trillerpfeife) |
| zvono | bell | Glocke | yes | high | K Regel 33 |
| gong | gong | Gong | no | high | K Regel 33 |
| 1 kratki: mijenjam kurs udesno | one short blast: "I am altering my course to starboard" | ein kurzer Ton: "Ich ändere meinen Kurs nach Steuerbord" | yes | high | K Regel 34a; C Rule 34a |
| 2 kratka: mijenjam kurs ulijevo | two short blasts: "I am altering my course to port" | zwei kurze Töne: "Ich ändere meinen Kurs nach Backbord" | yes | high | K Regel 34a |
| 3 kratka: vozim krmom | three short blasts: "I am operating astern propulsion" | drei kurze Töne: "Ich arbeite rückwärts" | yes | high | K Regel 34a; C Rule 34a |
| 5 ili više kratkih i brzih | at least five short and rapid blasts (doubt or danger signal) | mindestens fünf kurze, rasch aufeinanderfolgende Töne | yes | high | K Regel 34d; C Rule 34d |
| 2 duga i 1 kratki (pretjecanje, desna strana) | two prolonged and one short: "I intend to overtake you on your starboard side" | zwei lange und ein kurzer Ton: Überholen an Steuerbord | yes | high | K Regel 34c; C Rule 34c; rewrite the German in du form |
| 2 duga i 2 kratka (pretjecanje, lijeva strana) | two prolonged and two short: "I intend to overtake you on your port side" | zwei lange und zwei kurze Töne: Überholen an Backbord | yes | high | K Regel 34c |
| dugi, kratki, dugi, kratki (pristanak) | prolonged, short, prolonged, short: agreement to be overtaken | lang, kurz, lang, kurz: Zustimmung | yes | high | K Regel 34c ii; C Rule 34c |
| 1 dugi (pred zavojem) | one prolonged blast near a bend or obstructed area; reply with one prolonged blast | ein langer Ton vor einer Krümmung; Antwort mit einem langen Ton | yes | high | K Regel 34e; C Rule 34e |
| zvučni signali u magli | sound signals in restricted visibility (fog signals) | Schallsignale bei verminderter Sicht (Nebelsignale) | yes | high | K Regel 35; C Rule 35 |
| 1 dugi svake 2 minute | one prolonged blast at least every 2 minutes (power-driven, making way) | ein langer Ton mindestens alle 2 Minuten | yes | high | K Regel 35a |
| 2 duga (razmak oko 2 s) | two prolonged blasts about 2 seconds apart (underway, stopped) | zwei lange Töne mit etwa 2 Sekunden Zwischenraum | yes | high | K Regel 35b |
| 1 dugi i 2 kratka | one prolonged and two short blasts (sailing, fishing, towing, NUC, RAM, constrained by draught) | lang, kurz, kurz | yes | high | K Regel 35c |
| brza zvonjava oko 5 s svake minute | rapid ringing of the bell about 5 seconds every minute (at anchor) | Glocke rasch läuten, etwa 5 Sekunden jede Minute | yes | high | K Regel 35g |
| tri odvojena udarca zvona prije i poslije zvonjave | three separate strokes of the bell before and after the rapid ringing (aground) | drei scharf getrennte Glockenschläge vor und nach dem raschen Läuten | yes | high | K Regel 35h |
| SOS: tri kratka, tri duga, tri kratka | SOS in Morse (three short, three long, three short) | SOS in Morsezeichen (kurz kurz kurz, lang lang lang, kurz kurz kurz) | yes | high | K Anlage IV d; C Annex IV |
| neprekidno trubljenje | continuous sounding of a fog-signalling apparatus | anhaltendes Ertönen eines Nebelsignalgeräts | yes | high | K Anlage IV b |
| pucnji u razmaku od oko minute | gun or other explosive signal at intervals of about a minute | Kanonenschüsse oder andere Knallsignale in Zwischenräumen von etwa einer Minute | yes | high | K Anlage IV a |
| crvena raketa | rocket or shell throwing red stars | Rakete oder Leuchtkugel mit roten Sternen | yes | high | K Anlage IV c |
| crvena padobranska raketa | red parachute flare | rote Fallschirm-Leuchtrakete | yes | high | K Anlage IV i |
| crvena buktinja | red hand flare | rote Handfackel | yes | high | K Anlage IV i |
| narančasti dim | orange smoke | orangefarbener Rauch | yes | high | K Anlage IV j |
| ruke gore-dolje | slowly and repeatedly raising and lowering outstretched arms | langsames, wiederholtes Heben und Senken der ausgestreckten Arme | yes | high | K Anlage IV k |
| kvadratna zastava s kuglom | square flag with a ball above or below | viereckige Flagge mit Ball darüber oder darunter | yes | high | K Anlage IV g |
| plamen na plovilu | flames on the vessel (burning tar or oil barrel) | Flammensignale auf dem Fahrzeug | yes | high | K Anlage IV h |

## 7. Rules of the road (collision avoidance)

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| COLREG, Međunarodna pravila o izbjegavanju sudara na moru | COLREG, International Regulations for Preventing Collisions at Sea | KVR (Kollisionsverhütungsregeln) | yes | high | C title; K title; use "KVR" in German text and mention "COLREG" once |
| osmatranje | look-out | Ausguck | yes | high | K Regel 5; C Rule 5 |
| sigurna brzina | safe speed | sichere Geschwindigkeit | yes | high | K Regel 6; C Rule 6; S "Safe speed" |
| rizik sudara | risk of collision | Möglichkeit der Gefahr eines Zusammenstoßes (Kollisionsgefahr) | yes | high | K Regel 7 title; "Kollisionsgefahr" is the short form used in teaching |
| manevar za izbjegavanje sudara | action to avoid collision | Manöver zur Vermeidung von Zusammenstößen | no | high | K Regel 8; C Rule 8 |
| uski kanal | narrow channel | enges Fahrwasser (Fahrrinne) | yes | high | K Regel 9; C Rule 9 |
| plovni put | fairway | Fahrwasser | no | high | S "Fairway"; O "Fahrwasser"; see trap table |
| sheme odvojene plovidbe | traffic separation schemes (TSS) | Verkehrstrennungsgebiete | yes | high | K Regel 10; C Rule 10; S "TSS" |
| susret u protukursu | head-on situation | entgegengesetzte Kurse | yes | high | K Regel 14; C Rule 14 |
| križanje kurseva | crossing situation | kreuzende Kurse | yes | high | K Regel 15; C Rule 15 |
| pretjecanje | overtaking | Überholen | yes | high | K Regel 13; C Rule 13 |
| plovilo koje pretječe | overtaking vessel | überholendes Fahrzeug | yes | high | K Regel 13b |
| plovilo koje se uklanja | give-way vessel | ausweichpflichtiges Fahrzeug (Ausweichpflichtiger) | yes | high | K Regel 16; C Rule 16; S "Give way" |
| plovilo koje zadržava kurs i brzinu | stand-on vessel | Kurshalter | yes | high | K Regel 17; C Rule 17; S "Stand on" |
| prednost | priority (stand-on status); COLREG avoids "right of way" | Vorrang (Kurshalter-Status) | yes | medium | see trap table; "Vorfahrt" is road-traffic wording |
| privjetrina | windward side (the side opposite the mainsail) | Luvseite | yes | high | K Regel 12b; C Rule 12; W:Luv_und_Lee |
| zavjetrina | leeward side | Leeseite | yes | high | W:Luv_und_Lee; S "Leeward" |
| vjetar s lijevog boka | wind on the port side | Wind von Backbord | no | high | K Regel 12a; C Rule 12 |
| ne presijecati pramac | avoid crossing ahead of the other vessel | den Bug des anderen Fahrzeugs nicht kreuzen | no | high | K Regel 15; C Rule 15 |
| radarski kontakt | radar contact (vessel detected by radar alone) | nur mit Radar geortetes Fahrzeug | no | medium | K Regel 19d |
| nema prednosti (u magli) | in restricted visibility no vessel has priority | bei verminderter Sicht hat kein Fahrzeug Vorrang | no | medium | K Regel 19 (conduct without sight of each other) |

## 8. Knots, ropes, mooring, anchoring and manoeuvring

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| uzao (uzlovi) | knot (rope knot) | Knoten (seemännisch Stek) | yes | high | W:Palstek; see trap table (čvor) |
| pašnjak | bowline | Palstek | yes | high | N; W:Palstek "häufigster Knoten in der Seefahrt" |
| muški uzao | reef knot (square knot) | Kreuzknoten | yes | high | N "reef knot"; W:Kreuzknoten |
| ženski uzao | granny knot | Altweiberknoten | no | medium | std; app says it slips easily |
| zastavni uzao | sheet bend | Schotstek | yes | high | N "sheet bend"; W:Schotstek |
| dvostruki zastavni uzao | double sheet bend | doppelter Schotstek | no | high | N; W:Doppelter_Schotstek |
| vrzni uzao | clove hitch | Webeleinstek | yes | high | N "clove hitch"; W:Webeleinstek |
| sidreni uzao | anchor bend (fisherman's bend) | Ankerstek (Roringstek, Fischerstek) | yes | high | N "fisherman's bend"; W:Ankerstek |
| osmica | figure-of-eight knot | Achtknoten | yes | high | W:Achtknoten "Stopperknoten am Seilende" |
| štipni uzao | rolling hitch | Stopperstek (Rollstek) | yes | medium | W:Stopperstek; the Croatian name was not found in a Croatian source, mapping inferred |
| plutačni uzao | buoy knot (the app does not describe it) | (kein Standardbegriff; Inhaltsverantwortliche fragen) | yes | low | APP mentions it once; ask the content owner which knot is meant |
| polu-uzao | half hitch | halber Schlag | no | medium | std |
| slobodni kraj | working end (free end) | laufendes Ende | no | medium | std |
| stojeći dio | standing part | stehendes Part (stehendes Ende) | no | medium | std |
| omča, petlja | loop, eye | Schlaufe, Auge | no | medium | W:Palstek "feste Schlaufe" |
| konop za vez | mooring line | Festmacher (Festmacheleine) | no | high | W:Festmacher |
| pramčani konop | bow line | Vorleine | yes | high | W:Festmacher "Vorleinen" |
| krmeni konop | stern line | Achterleine | yes | high | W:Festmacher "Achterleinen" |
| špring | spring line | Spring | yes | high | W:Festmacher "Vorsprings, Achtersprings" |
| vez bokom | alongside berth (side-to) | Längsseits festmachen | yes | high | W:Festmacher "Längsseits Festmachen" |
| četverovez | stern-to (Mediterranean) mooring | Mediterranes Festmachen (Heck zur Pier, Bug an Anker oder Muring) | yes | medium | std; no source read |
| mooring (plutača s konopom) | mooring line (lazy line) and mooring buoy | Muring (Muringleine, Muringtonne) | yes | medium | std; the app writes "mooring" in Latin letters |
| sidro | anchor | Anker | yes | high | S "anchor" glossary entries |
| sidreni lanac | anchor chain (cable) | Ankerkette | no | high | S "Cable: chain connecting a vessel to the anchor" |
| kolut sidra | anchor ring | Ankerring | no | medium | std |
| škopac (lanca) | shackle (joining shackle) | Schäkel | no | medium | std; S "Shackle" means a 15-fathom length of chain, a different sense |
| masa sidra | anchor mass (weight) | Ankergewicht | no | medium | APP Pravilnik table NN 13/20 |
| tradicionalno sidro | traditional (stocked) anchor | Stockanker | no | medium | std |
| Danforth | Danforth anchor | Danforth-Anker | no | medium | std |
| Hall | Hall anchor | Hall-Anker | no | medium | std |
| mačak | grapnel (four-fluke anchor) | Draggen (Dregganker) | no | low | std; confirm German term |
| zavlačno sidro | sea anchor (drogue) | Treibanker | no | medium | std |
| krug zaokreta | swinging circle | Schwojkreis | no | medium | std |
| dobro se ukopati, držati | to dig in (set) and hold | sich eingraben, halten | no | medium | std |
| dragging (sidro ne drži) | dragging (of anchor) | Ankerdriften (Anker slippt, Anker riegt) | no | low | S "Dragging (of anchor)"; German std, confirm |
| pramcem u vjetar | bow into the wind | mit dem Bug in den Wind | no | medium | std |
| krmom, vožnja krmom | astern, going astern | achteraus, rückwärts | no | high | K Regel 8e "Rückwärtsgehen" |
| cik-cak (bordižanje) | zigzag (tacking) | im Zickzack (kreuzen) | no | medium | std |
| čovjek u moru | person overboard (MOB) | Person über Bord (MOB) | yes | medium | S "man overboard"; use gender-neutral wording, see style rules |
| Williamsonov okret | Williamson turn | Williamson-Turn | no | medium | std |
| baciti kolut | throw the lifebuoy | Rettungsring werfen | no | high | W:Rettungsring |

## 9. Weather, wind, sea and tides

Beaufort names are translated by force number, not word for word: the Croatian label for force 10 is "orkanski vjetar" but the English and German names are "storm" and "schwerer Sturm". Adriatic wind names stay in Croatian; the explanation comes from the Croatian text and is never added by the translator. Sources differ on small details (for example the character of the levanat and the nevera); the descriptions below follow the app's lessons and agree with WIND.

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| tramontana (N) | tramontana: cold north wind, usually clear sky | Tramontana: kalter Nordwind | yes | high | WIND "cold wind ... from the north" |
| bura (NE) | bora (bura): cold, dry, gusty north-easterly from the land, the most dangerous Adriatic wind | Bora (Bura): kalter, trockener, böiger Nordostwind vom Land, der gefährlichste Wind der Adria | yes | high | WIND "very strong, dry and cold wind that blows in gusts"; APP lesson |
| levanat (E) | levanat (levant): easterly wind, often cloudy with rain | Levante (Levanat): Ostwind, oft bewölkt und regnerisch | yes | medium | WIND; sources differ on warm or cold |
| jugo (SE) | jugo (sirocco): warm, humid south-easterly, builds slowly, big seas | Jugo (Scirocco): warmer, feuchter Südostwind, baut sich langsam auf, hoher Seegang | yes | high | WIND "warm and humid"; APP lesson |
| oštro (S) | oštro (ostro): warm, humid south wind, strong but short | Ostro (Oštro): warmer, feuchter Südwind, stark, aber kurz | yes | medium | WIND "sharply warm and humid south wind" |
| lebić (SW) | lebić (libeccio, also garbin): stormy south-westerly, rough seas | Lebić (Libeccio, Garbin): stürmischer Südwestwind, raue See | yes | medium | WIND "stormy wind ... from the southwest" |
| ponente (W), pulenat | ponente (pulenat): westerly, sudden and short | Ponente (Pulenat): Westwind, plötzlich und kurz | yes | medium | WIND "Pulenat ... comes suddenly" |
| maestral (NW) | maestral: summer afternoon sea breeze from the NW, steady fair weather | Maestral: sommerlicher Nachmittagswind aus NW, beständiges Schönwetter | yes | high | WIND; APP lesson |
| burin | burin: weak night wind from the land | Burin: schwacher nächtlicher Landwind | yes | low | APP lesson only |
| široko, šilok | široko (= jugo) | Široko (= Jugo) | yes | medium | WIND "Jugo / široko" |
| nevera | nevera (no gloss; the meteorology lesson explains it) | Nevera (no gloss; the meteorology lesson explains it) | yes | medium | APP lesson; WIND does not mention it |
| kapa oblaka (znak bure) | cap cloud over the coastal mountains (bora sign) | Wolkenkappe über dem Küstengebirge (Bora-Zeichen) | no | low | APP lesson |
| Beaufortova ljestvica (UI: Bofori) | Beaufort scale | Beaufortskala | yes | high | E:Beaufort_scale; W:Beaufortskala |
| 0 tišina | 0 calm | 0 Windstille (Flaute) | no | high | E:Beaufort_scale; W:Beaufortskala |
| 1 lahor | 1 light air | 1 leiser Zug | no | high | same |
| 2 povjetarac | 2 light breeze | 2 leichte Brise | no | high | same |
| 3 slabi vjetar | 3 gentle breeze | 3 schwache Brise | no | high | same |
| 4 umjereni vjetar | 4 moderate breeze | 4 mäßige Brise | no | high | same |
| 5 umjereno jaki vjetar | 5 fresh breeze | 5 frische Brise | no | high | same |
| 6 jaki vjetar | 6 strong breeze | 6 starker Wind | no | high | same |
| 7 žestoki vjetar | 7 near gale (moderate gale) | 7 steifer Wind | no | high | same |
| 8 olujni vjetar | 8 gale | 8 stürmischer Wind | no | high | same |
| 9 jaki olujni vjetar | 9 strong gale (severe gale) | 9 Sturm | no | high | same |
| 10 orkanski vjetar | 10 storm (whole gale) | 10 schwerer Sturm | no | high | same |
| 11 jaki orkanski vjetar | 11 violent storm | 11 orkanartiger Sturm | no | high | same |
| 12 orkan | 12 hurricane force | 12 Orkan | no | high | same |
| anticiklona (visok tlak) | anticyclone (high pressure area) | Hochdruckgebiet (Antizyklone) | no | medium | std |
| ciklona (nizak tlak) | cyclone (low pressure area, depression) | Tiefdruckgebiet (Zyklone) | no | medium | std |
| magla (vidljivost manja od 1 km) | fog (visibility under 1 km) | Nebel (Sicht unter 1 km) | no | medium | K Regel 3l "Nebel"; limit from APP |
| sumaglica (1 do 10 km) | mist (visibility 1 to 10 km) | Dunst (Sicht 1 bis 10 km) | no | medium | APP; std |
| oblaci: cirus, stratus, kumulus, kumulonimbus | clouds: cirrus, stratus, cumulus, cumulonimbus | Wolken: Zirrus, Stratus, Kumulus, Kumulonimbus | no | high | std |
| živo more | wind sea (waves driven by the present wind) | Windsee | no | medium | std |
| mrtvo more | swell (waves with no wind) | Dünung | no | medium | std |
| visina, dužina, period (vala) | wave height, wavelength, wave period | Wellenhöhe, Wellenlänge, Wellenperiode | no | medium | std; see trap table (dužina) |
| plima | flood tide (high water) | Flut (Hochwasser) | no | high | W:Gezeiten |
| oseka | ebb tide (low water) | Ebbe (Niedrigwasser) | no | high | W:Gezeiten |
| morske mijene | tides | Gezeiten | no | high | W:Gezeiten |
| Jadranska struja | Adriatic current (flows anticlockwise) | Adriatische Strömung (gegen den Uhrzeigersinn) | no | medium | APP lesson |
| pomorska prognoza | marine forecast | Seewetterbericht | no | medium | search result for DHMZ "Marine Forecast for Small Crafts"; German std |
| DHMZ | Croatian Meteorological and Hydrological Service (DHMZ) | Kroatischer Meteorologischer und Hydrologischer Dienst (DHMZ) | yes | medium | English name from meteo.hr page title; German translated by us |
| PMC Split | Marine Meteorological Centre Split (PMC) | Seewetterzentrum Split (PMC) | yes | medium | English from a DHMZ forecast page; German translated by us |

## 10. Engine, fuel and electrical system

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| ugrađeni motor | inboard engine | Innenbordmotor | no | medium | std |
| vanbrodski motor | outboard engine | Außenbordmotor | no | high | W:Außenbordmotor |
| benzinski (Otto) motor | petrol engine (Otto engine) | Benzinmotor (Ottomotor) | no | high | std; British "petrol" |
| dizelski motor | diesel engine | Dieselmotor | no | high | std |
| četverotaktni motor | four-stroke engine | Viertaktmotor | no | high | W:Viertaktmotor |
| dvotaktni motor | two-stroke engine | Zweitaktmotor | no | high | W:Zweitaktmotor |
| takt (usis, kompresija, ekspanzija, ispuh) | stroke (intake, compression, power or expansion, exhaust) | Takt (Ansaugen, Verdichten, Arbeiten, Ausstoßen) | no | medium | std |
| radni takt (ekspanzija) | power stroke (expansion) | Arbeitstakt | no | medium | std |
| svjećica | spark plug | Zündkerze | no | high | W:Zündkerze |
| rasplinjač | carburettor | Vergaser | no | high | W:Vergaser; British spelling |
| rasprskač | injector (nozzle) | Einspritzdüse | no | medium | std |
| karter | crankcase (sump) | Kurbelgehäuse (Ölwanne) | no | medium | std |
| mjerna šipka | dipstick | Ölmessstab | no | medium | std |
| podmazivanje | lubrication | Schmierung | no | high | std |
| mješavina (ulje u gorivu) | fuel and oil mixture (premix) | Gemisch (Zweitaktgemisch) | no | medium | std |
| hlađenje (zračno, vodeno izravno, vodeno neizravno) | cooling (air, direct raw-water, indirect closed circuit) | Kühlung (Luft, direkte Seewasserkühlung, indirekte Kühlung mit Frischwasser) | no | medium | W:Kühlung_(Verbrennungsmotor) lists air and liquid cooling; marine wording std |
| usis morske vode | seawater intake | Seewassereinlass | no | medium | std |
| impeler | impeller | Impeller | no | high | W:Impeller |
| hladnjak | heat exchanger (radiator) | Wärmetauscher (Kühler) | no | medium | std |
| kontrolni mlaz | cooling-water tell-tale (check jet) | Kühlwasser-Kontrollstrahl | no | medium | std |
| manometar (tlak ulja) | oil pressure gauge | Öldruckanzeige (Manometer) | no | medium | std |
| termometar (temperatura) | temperature gauge | Temperaturanzeige | no | medium | std |
| brojač okretaja | rev counter (tachometer) | Drehzahlmesser | no | high | std |
| nivokaz goriva | fuel gauge | Tankanzeige (Kraftstoffanzeige) | no | medium | std |
| ler (neutralni položaj) | neutral (gearbox in neutral) | Neutralstellung (Leerlauf des Getriebes) | no | medium | std; see trap table |
| prazni hod | idle speed | Standgas (Leerlaufdrehzahl) | no | medium | std |
| gas | throttle | Gas (Gashebel) | no | high | std |
| mjenjač | gearbox | Getriebe | no | high | std |
| zamašnjak | flywheel | Schwungrad | no | high | std |
| dekompresor | decompression lever | Dekompressionshebel | no | medium | std |
| elektropokretač | electric starter | Elektrostarter (Anlasser) | no | medium | std |
| povlačenje užeta (pokretanje) | pull start (recoil starter) | Seilzugstarter | no | medium | std |
| sigurnosna vrpca | kill cord (engine safety lanyard) | Reißleine (Motorstoppleine) | no | medium | std |
| ventilator (provjetravanje) | blower (ventilate before starting) | Gebläse (vorher lüften) | no | medium | std |
| benzinske pare | petrol vapour | Benzindämpfe | no | high | std |
| pregrijavanje | overheating | Überhitzung | no | high | std |
| akumulator | battery (lead-acid accumulator) | Batterie (Akkumulator) | no | high | std |
| elektrolit | electrolyte | Elektrolyt | no | high | std |
| istosmjerna struja | direct current (DC) | Gleichstrom | no | high | std; see trap table (struja) |
| serijski spoj, paralelni spoj | series connection, parallel connection | Reihenschaltung, Parallelschaltung | no | high | std |
| minus pol (odspoji prvi) | negative terminal (disconnect first) | Minuspol (zuerst abklemmen) | no | high | std |

## 11. Safety equipment, fire, first aid and pollution

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| obavezna oprema | mandatory equipment | vorgeschriebene Ausrüstung (Pflichtausrüstung) | yes | medium | std |
| prsluk za spašavanje | lifejacket | Rettungsweste | no | high | W:Rettungsweste |
| kolut za spašavanje | lifebuoy | Rettungsring | no | high | W:Rettungsring |
| splav za spašavanje | liferaft | Rettungsinsel | no | high | W:Rettungsinsel |
| odijelo za preživljavanje | survival suit (immersion suit) | Überlebensanzug | no | medium | std |
| termozaštita | thermal protective aid | Wärmeschutz (Thermoschutz) | no | low | std; confirm the German item name |
| zviždaljka (na prsluku) | whistle (on the lifejacket) | Trillerpfeife | no | medium | std; do not confuse with the vessel whistle |
| kutija prve pomoći | first-aid kit (box) | Erste-Hilfe-Kasten | no | high | std |
| aparat za gašenje | fire extinguisher | Feuerlöscher | no | high | std |
| prah, pjena, CO2 | dry powder, foam, CO2 | Pulver, Schaum, CO2 | no | high | std |
| gorivo koje gori ne gasi se vodom | never put out burning fuel with water | brennenden Kraftstoff nie mit Wasser löschen | no | high | std |
| prodor vode | flooding (water ingress) | Wassereinbruch | no | high | S "Flooding" |
| nasukavanje | grounding (running aground) | Grundberührung (Auflaufen) | no | medium | std |
| pomorska nesreća | maritime accident | Seeunfall | yes | medium | std |
| pomorska nezgoda | marine incident | Seebetriebsunfall (Vorkommnis) | yes | low | APP Pravilnik terms "nesreća" and "nezgoda"; no English or German found |
| spašavanje (traganje i spašavanje, SAR) | rescue (search and rescue, SAR) | Rettung (Suche und Rettung, SAR) | yes | high | S "SAR"; R "Suche und Rettung (SAR)" |
| MRCC Rijeka | MRCC Rijeka (National Maritime Rescue Coordination Centre Rijeka) | MRCC Rijeka (Seenotleitung Rijeka) | yes | high | G; R "Seenotleitung (MRCC)" |
| 195 (telefon spašavanja na moru) | 195 (maritime search and rescue number) | 195 (Seenotruf Kroatien) | yes | high | G "toll-free number 195" |
| 112 | 112 (European emergency number) | 112 (europäische Notrufnummer) | yes | high | G |
| pogibelj | distress | Seenot | no | high | S "Distress"; R "Notmeldung" |
| signali pogibelji | distress signals | Notzeichen (Notsignale) | yes | high | K Anlage IV "Notzeichen"; C Annex IV |
| oživljavanje | resuscitation (CPR) | Wiederbelebung | no | high | std |
| 30 pritisaka i 2 upuha | 30 compressions and 2 rescue breaths | 30 Herzdruckmassagen und 2 Beatmungen | no | high | std |
| bočni (stabilni) položaj | recovery position | stabile Seitenlage | no | high | std |
| pothlađenost (hipotermija) | hypothermia | Unterkühlung (Hypothermie) | no | high | std |
| MARPOL | MARPOL (International Convention for the Prevention of Pollution from Ships) | MARPOL-Übereinkommen | yes | high | APP lesson; std |
| otpadno ulje | waste oil | Altöl | no | high | std |
| otpadne (crne) vode | sewage (black water) | Schwarzwasser (Fäkalien) | no | medium | std |
| izljev ulja | oil spill | Ölaustritt (Ölunfall) | no | medium | S "Spill" |
| alkohol u krvi (najviše 0,5 g/kg) | blood alcohol (limit 0.5 g/kg) | Blutalkohol (höchstens 0,5 g/kg, etwa 0,5 Promille) | yes | medium | APP lesson, Pomorski zakonik Art. 134 |

## 12. VHF radio, GMDSS and procedure words

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| radiotelefonija | radiotelephony | Sprechfunk | yes | high | S "radiotelephony"; R "Sprechfunk" |
| VHF (UKV) uređaj, VHF postaja | VHF radio (VHF set, station) | UKW-Seefunkanlage (UKW-Funkgerät) | no | high | R "UKW-Seefunkanlage"; keep the abbreviation VHF in English and "UKW" in German |
| obalna radijska postaja (ORP) | coast radio station (ORP) | Küstenfunkstelle | yes | high | R "Küstenfunkstelle"; ORP is the Croatian abbreviation |
| brodska postaja | ship station | Seefunkstelle (Schiffsfunkstelle) | no | high | R "Seefunkstelle" |
| Split radio, Rijeka radio, Dubrovnik radio | Split Radio, Rijeka Radio, Dubrovnik Radio (coast radio stations) | Split Radio, Rijeka Radio, Dubrovnik Radio | yes | high | APP; names are spoken as written |
| tipka za govor (PTT) | push-to-talk button (PTT) | Sprechtaste (PTT) | no | high | R "Sprechtaste" |
| squelch | squelch | Rauschsperre (Squelch) | no | high | R question 51 "Rauschsperre (Squelch)" |
| dual watch | dual watch | Zweikanalüberwachung (Dual Watch) | no | high | R "Zweikanal-Überwachung (Dual Watch)" |
| snaga 25 W, 1 W | power 25 W (high), 1 W (low) | Sendeleistung 25 W, 1 W | no | high | R "Sendeleistung ... 25 Watt" |
| simpleks, dupleks | simplex, duplex | Simplex, Duplex | no | high | R questions 72 and 73 |
| kanal 16 (156,8 MHz) | channel 16 (156.8 MHz): distress, safety and calling | Kanal 16 (156,8 MHz): Not-, Sicherheits- und Anrufkanal | yes | high | S "VHF Channel 16"; R lists "Kanal 16"; the frequency is from APP and the ITU channel plan |
| kanal 70 (samo DSC) | channel 70 (DSC only) | Kanal 70 (nur DSC) | yes | high | K Anlage IV l; R "Kanal 70" |
| radni kanal | working channel | Arbeitskanal | no | medium | std; S text uses "VHF Channel ..." |
| kanali 09, 10, 12, 17 (lučke uprave, kapetanija, peljari, marine) | channels 09, 10, 12, 17 (port authorities, harbour master, pilots, marinas) | Kanäle 09, 10, 12, 17 (Hafenbehörden, Hafenkapitanat, Lotsen, Marinas) | yes | medium | APP lesson; no outside check of the Croatian allocation |
| pozivni znak (9A...) | call sign (9A followed by four digits) | Rufzeichen | yes | high | R "Rufzeichen"; 9A prefix is Croatia |
| MMSI (238...) | MMSI (nine digits, 238 for Croatia) | MMSI (Rufnummer des mobilen Seefunkdienstes) | yes | high | S "Maritime Mobile Service Identity number"; R "Rufnummer des mobilen Seefunkdienstes (MMSI)" |
| DSC | DSC (Digital Selective Calling) | DSC (Digitaler Selektivruf) | yes | high | S "DSC"; R |
| tipka DISTRESS | DISTRESS button | DISTRESS-Taste | yes | high | S; K Anlage IV l "DSC-Notalarm" |
| kategorije DSC poziva (Distress, Urgency, Safety, Routine, Ship's business) | DSC call categories (Distress, Urgency, Safety, Routine, Ship's business) | DSC-Rufkategorien (Distress, Urgency, Safety, Routine, Ship's business) | no | medium | APP; keep the English labels as shown on the device |
| GMDSS | GMDSS (Global Maritime Distress and Safety System) | GMDSS (Weltweites Seenot- und Sicherheitsfunksystem) | yes | high | S "GMDSS"; R table of contents |
| GMDSS područje A1 | GMDSS sea area A1 | Seegebiet A1 | yes | high | R "Seegebiet A1" |
| MAYDAY | MAYDAY (announces a distress message) | MAYDAY (Seenotmeldung) | yes | high | S 5.1; R "Notmeldung" |
| MAYDAY RELAY | MAYDAY RELAY (you relay a distress for someone else) | MAYDAY RELAY (Weiterleitung einer Notmeldung) | yes | high | S "MAYDAY - RELAY" |
| PAN PAN | PAN-PAN (announces an urgency message) | PAN-PAN (Dringlichkeitsmeldung) | yes | high | S 5.2; R "Dringlichkeitsmeldung" |
| PAN PAN MEDICO | PAN-PAN MEDICO (request for radio medical advice) | PAN-PAN MEDICO (Medico-Gespräch, ärztlicher Funkrat) | yes | medium | S "radio medical advice"; R "Medico-Gespräch"; the word MEDICO itself is from the app |
| SECURITE | SECURITE (announces a safety message) | SECURITE (Sicherheitsmeldung) | yes | high | S 5.3; R "Sicherheitsmeldung" |
| SEELONCE MAYDAY | SEELONCE MAYDAY (stop transmitting, distress in progress) | SEELONCE MAYDAY (Funkstille gebieten) | yes | medium | E:Mayday cites the ITU Radio Regulations; German SRC text uses "SILENCE MAYDAY" (R question 145), keep the app spelling |
| SEELONCE FEENEE | SEELONCE FEENEE (distress traffic ended) | SEELONCE FEENEE (Ende der Funkstille) | yes | medium | E:Mayday; German SRC "SILENCE FINI" (R) |
| prijem (OVER), gotovo (OUT) | OVER (your turn), OUT (conversation finished) | OVER, OUT (as spoken words) | yes | medium | R mentions "OVER AND OUT"; keep the English words |
| ovdje (ime brodice triput) | THIS IS (followed by the vessel name three times) | HIER IST / THIS IS | yes | medium | APP; check the German wording in R before release |
| potvrda prijema | acknowledgement of receipt ("Received your MAYDAY") | Empfangsbestätigung | no | high | S "Received your MAYDAY" |
| radio dnevnik | radio log (radio entries in the ship's log) | Schiffstagebuch (Funkeinträge) | yes | medium | R question on entries in the "Schiffstagebuch" |
| dozvola za radijsku postaju na plovilu | ship radio licence | Genehmigung der Schiffsfunkstelle (Funkzulassung) | yes | low | APP; HAKOM document, no outside check |
| EPIRB | EPIRB (emergency position-indicating radio beacon) | Seenotfunkbake (EPIRB) | yes | high | S; R "Seenotfunkbake (EPIRB)"; K calls it "Seenotfunkboje" |
| SART | SART (search and rescue transponder) | Radartransponder (SART) | yes | high | S; R "Radartransponder (SART)" |
| NAVTEX | NAVTEX | NAVTEX | no | high | R; not in the app text yet |
| međunarodna tablica sricanja | international spelling alphabet | Buchstabiertafel | yes | medium | S 2.1 for the table itself; German name std |
| kvačica (č, ć, đ, š, ž) | diacritic (caron or stroke) | Hatschek (diakritisches Zeichen) | no | medium | APP; the exam spells the base letter and says it has a diacritic |

### ITU / IMO spelling alphabet

The words are the same in English and German. SMCP A.918(22) section 2.1 prints "Juliet" and "Whisky"; ITU uses "Juliett" and "Whiskey". The app uses "Juliett". Use the ITU spelling "Juliett" and "Whiskey" and do not copy the Croatian respellings in the third column (they are pronunciation aids for Croatian readers).

| Letter | Code word (EN and DE) | Respelling shown in the Croatian app |
| --- | --- | --- |
| A | Alfa | Alfa |
| B | Bravo | Bravo |
| C | Charlie | Čarli |
| D | Delta | Delta |
| E | Echo | Eko |
| F | Foxtrot | Fokstrot |
| G | Golf | Golf |
| H | Hotel | Hotel |
| I | India | Indija |
| J | Juliett | Džulijet |
| K | Kilo | Kilo |
| L | Lima | Lima |
| M | Mike | Majk |
| N | November | November |
| O | Oscar | Oskar |
| P | Papa | Papa |
| Q | Quebec | Kebek |
| R | Romeo | Romio |
| S | Sierra | Siera |
| T | Tango | Tango |
| U | Uniform | Juniform |
| V | Victor | Viktor |
| W | Whiskey | Viski |
| X | X-ray | Iksrej |
| Y | Yankee | Jenki |
| Z | Zulu | Zulu |

Source: S section 2.1 (letters; read from the IMO PDF, confidence high apart from the J and W spelling variants).

| Figure | ITU figure code word | IMO SMCP spoken form | Conf. |
| --- | --- | --- | --- |
| 0 | Nadazero | ZEERO | medium |
| 1 | Unaone | WUN | medium |
| 2 | Bissotwo | TOO | medium |
| 3 | Terrathree | TREE | medium |
| 4 | Kartefour | FOWER | medium |
| 5 | Pantafive | FIFE | medium |
| 6 | Soxisix | SIX | medium |
| 7 | Setteseven | SEVEN | medium |
| 8 | Oktoeight | AIT | medium |
| 9 | Novenine | NINER | medium |
| decimal point | Decimal | not listed | medium |
| full stop | Stop | not listed | medium |

The ITU compound figure words come from Radio Regulations Appendix 14 and are the ones the Croatian exam teaches; their page was unreachable (503), so the list rests on E:NATO_phonetic_alphabet (which lists the same ten words and "Decimal", "Stop"). The SMCP spoken forms come from S section 2.2 (high).

## 13. Institutions, documents, law and the exam

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| Ministarstvo mora, prometa i infrastrukture (MMPI) | Ministry of the Sea, Transport and Infrastructure | Ministerium für Meer, Verkehr und Infrastruktur | yes | high | G "Ministry of the Sea, Transport and Infrastructure"; German translated by us |
| lučka kapetanija | harbour master's office | Hafenkapitanat (auch: Hafenamt) | yes | medium | English used on M-related sites; German sports-boat sites use "Hafenamt"; pick one (see open decisions) |
| ispostava (lučke kapetanije) | branch office (of the harbour master's office) | Außenstelle (des Hafenkapitanats) | yes | medium | std |
| inspektor sigurnosti plovidbe | navigation safety inspection (inspector) | Sicherheitsinspektion der Schifffahrt | no | low | APP; write a neutral phrase |
| upravitelj luke (tijelo koje upravlja lukom) | port authority (body managing the port) | Hafenverwaltung | no | medium | std |
| Plovput | Plovput (Croatian service for aids to navigation, Split) | Plovput (kroatische Seezeichenverwaltung, Split) | yes | low | APP lesson; no official English or German name found |
| Hrvatski hidrografski institut (HHI) | Hydrographic Institute of the Republic of Croatia (HHI) | Hydrographisches Institut der Republik Kroatien (HHI) | yes | high | H "The Hydrographic Institute of the Republic of Croatia (HHI)"; German translated by us |
| HAKOM | Croatian Regulatory Authority for Network Industries (HAKOM) | Kroatische Regulierungsbehörde für Netzwerkindustrien (HAKOM) | yes | medium | English name from hakom.hr and E:Croatian_Regulatory_Authority_for_Network_Industries; German translated by us |
| Hrvatski registar brodova (HRB) | Croatian Register of Shipping (CRS; Croatian abbreviation HRB) | Kroatisches Schiffsregister (Klassifikationsgesellschaft HRB) | yes | medium | E:Croatian_Regulatory_Authority... not used; English from E:Croatian_Register_of_Shipping (crs.hr itself answered 503) |
| DHMZ | Croatian Meteorological and Hydrological Service (DHMZ) | Kroatischer Meteorologischer und Hydrologischer Dienst (DHMZ) | yes | medium | see section 9 |
| Narodne novine (NN) | Official Gazette (NN) | Amtsblatt (Narodne novine, NN) | yes | high | M "Official Gazette No. 27/05 ..."; keep numbers such as "NN 13/20" |
| Pomorski zakonik | Maritime Code | Seegesetzbuch (Pomorski zakonik) | yes | medium | search result "Maritime Code (Pomorski zakonik)"; German translated by us |
| Pravilnik o brodicama i jahtama | Ordinance on Boats and Yachts | Verordnung über Boote und Yachten | yes | high | M "The Ordinance on Boats and Yachts"; German translated by us |
| Pravilnik o brodicama, čamcima i jahtama (NN 13/20) | Ordinance on Boats, Small Craft and Yachts (NN 13/20) | Verordnung über Boote, kleine Fahrzeuge und Yachten (NN 13/20) | yes | low | current title; no official English title found, see open decisions |
| Pravilnik o sustavu obilježavanja plovnih putova (NN 39/20) | Ordinance on the System of Marking Navigable Waterways (NN 39/20) | Verordnung über das System der Kennzeichnung von Wasserstraßen (NN 39/20) | yes | low | APP lesson title; translated by us |
| uvjerenje o osposobljenosti za voditelja brodice | certificate of competence for boat skipper (boat skipper's certificate) | Befähigungsnachweis für Bootsführung (Küstenpatent Kroatien) | yes | medium | M "Certificate of competence" for foreign equivalents; German sports-boat sites use "Küstenpatent / Boat Skipper B" |
| voditelj brodice (kategorija A, B, C) | boat skipper (category A, B, C) | Skipper (Kategorie A, B, C) | yes | medium | M "skipper"; German uses a neutral loan word, see style rules |
| ispit za voditelja brodice | boat skipper exam (oral exam) | Prüfung zum Befähigungsnachweis (mündliche Prüfung) | yes | medium | APP lesson "Kako do dozvole" |
| povjerenstvo (tročlano) | examining board (three members) | Prüfungskommission (dreiköpfig) | no | medium | std |
| zadovoljio, nije zadovoljio | passed, not passed (satisfactory, not satisfactory) | bestanden, nicht bestanden | no | medium | APP lesson |
| upisni list brodice | boat registration certificate (certificate of registry) | Eintragungsbescheinigung des Bootes (Upisni list) | yes | low | APP; no official English found |
| upisnik brodica, upis | register of boats, registration | Bootsregister, Eintragung | yes | medium | std |
| luka upisa (ST, PU, RI, ZD, ŠI, PL, DU) | port of registry (letters on the hull) | Registerhafen (Buchstaben am Rumpf) | yes | medium | APP; keep the letter codes |
| NIB | NIB (national identification number of the boat) | NIB (nationale Identifikationsnummer des Bootes) | yes | medium | APP lesson |
| oznaka brodice (ST 123456) | boat marking (port of registry and NIB) | Bootskennzeichen (ST 123456) | yes | medium | APP lesson |
| polica obveznog osiguranja od odgovornosti | compulsory liability insurance policy | Haftpflicht-Pflichtversicherungspolice | no | medium | std |
| područje plovidbe (I, II, III, IIIa, IIIb, IIIc, IV) | area of navigation (I, II, III, IIIa, IIIb, IIIc, IV) | Fahrtgebiet (I, II, III, IIIa, IIIb, IIIc, IV) | yes | high | M "area of navigation III"; German "Fahrtgebiet" std |
| unutarnje vode i teritorijalno more | internal waters and territorial sea | Binnengewässer und Küstenmeer | no | high | M "internal waters and territorial sea"; German std |
| bruto tonaža (BT) | gross tonnage (GT; M writes "BT") | Bruttoraumzahl (BRZ) | yes | medium | M "up to 20 BT" |
| redovni pregled, osnovni pregled, izvanredni pregled | regular survey, initial survey, extraordinary survey | regelmäßige Prüfung, Erstprüfung, außerordentliche Prüfung | yes | low | APP lesson; no official wording found |

## 14. Abbreviations and units not covered above

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| UTC | UTC (Coordinated Universal Time) | UTC (koordinierte Weltzeit) | no | high | S "UTC" |
| NM, M | NM (nautical mile; "M" on light ranges) | sm oder NM (Seemeile) | yes | high | W:Seemeile "M, sm, NM, nm"; pick one German symbol, see open decisions |
| čv | kn (knots) | kn | no | high | W:Knoten_(Einheit) |
| kW, hPa, bar, V, Ah, MHz, °C, m, kg | kW, hPa, bar, V, Ah, MHz, °C, m, kg | kW, hPa, bar, V, Ah, MHz, °C, m, kg | no | high | symbols stay unchanged; write "metre" and "kilogram" in running English text |
| o/min (okretaja u minuti) | rpm | U/min | no | high | std |
| stupanj (°), kutna minuta (') | degree (°), minute of arc (') | Grad (°), Bogenminute (') | no | high | W:Seemeile "Winkelminute" |

## 15. App structure and UI wording (proposal, no external source)

Course area and exam subject names come from `areas/*/area.ts` and `subjects.ts`; UI wording from `src/messages/hr`. All rows are proposals for the product copy, so they carry no source and no confidence rating beyond "proposal".

| Croatian | English | German | Keep HR in brackets | Conf. | Source and note |
| --- | --- | --- | --- | --- | --- |
| Karte i navigacija | Charts and navigation | Seekarten und Navigation | no | proposal | area |
| Plovne oznake i svjetionici | Navigation marks and lighthouses | Seezeichen und Leuchttürme | no | proposal | area |
| Svjetla i znakovi | Lights and signals | Lichter und Signale | no | proposal | area |
| Izbjegavanje sudara | Collision avoidance | Kollisionsverhütung | no | proposal | area; K title "Kollisionsverhütungsregeln" |
| Meteorologija | Weather (meteorology) | Wetterkunde (Meteorologie) | no | proposal | area |
| Pomorstvo i manevriranje | Seamanship and manoeuvring | Seemannschaft und Manövrieren | no | proposal | area |
| Sigurnost i prva pomoć | Safety and first aid | Sicherheit und Erste Hilfe | no | proposal | area |
| Propisi | Regulations | Vorschriften | no | proposal | area |
| Motoristika i zaštitne mjere | Engines and protective measures | Motorkunde und Schutzmaßnahmen | no | proposal | area |
| Pomorska radiotelefonska služba (VHF) | Marine radiotelephone service (VHF) | Seefunkdienst (UKW-Sprechfunk) | no | proposal | area |
| Osnove plovidbe | Basics of navigation (category A exam) | Grundlagen der Navigation | no | proposal | exam subject |
| Pomorska plovidba | Marine navigation | Seeschifffahrt (Navigation) | no | proposal | exam subject |
| Motoristika | Engines | Motorkunde | no | proposal | exam subject |
| Pomorstvo, propisi i meteorologija | Seamanship, regulations and weather | Seemannschaft, Vorschriften und Wetterkunde | no | proposal | exam subject |
| Manevriranje, sigurnost i prva pomoć | Manoeuvring, safety and first aid | Manövrieren, Sicherheit und Erste Hilfe | no | proposal | exam subject |
| Radiotelefonija | Radiotelephony | Sprechfunk | no | proposal | exam subject |
| Učenje, Lekcije | Learn, Lessons | Lernen, Lektionen | no | proposal | UI |
| Vježba | Practice | Übung | no | proposal | UI |
| Probni ispit | Mock exam | Probeprüfung | no | proposal | UI |
| Brzi pregled | Quick review | Schnellübersicht | no | proposal | UI |
| Zapamti | Remember | Merke | no | proposal | UI block title |
| Pažnja | Careful | Achtung | no | proposal | UI block title |
| Primjer | Example | Beispiel | no | proposal | UI block title |
| Napomena | Note | Hinweis | no | proposal | UI block title |
| Redovito na ispitu | Often asked in the exam | Kommt oft in der Prüfung dran | no | proposal | UI label |
| Spremnost za ispit | Exam readiness | Prüfungsreife | no | proposal | UI |
| Predaj ispit | Submit exam | Prüfung abgeben | no | proposal | UI |
| Označeno za kasnije | Flagged for later | Für später markiert | no | proposal | UI |

## Open decisions (each with a recommended option)

1. German word for "lučka kapetanija": Hafenkapitanat or Hafenamt. Recommended: "Hafenkapitanat (lučka kapetanija)" on first mention, because it keeps the rank-based Croatian meaning; Hafenamt is what German course sites use, so the reviewer may prefer it.
2. German for the boat skipper: a loan word "Skipper" or a rephrase ("Person am Steuer"). Recommended: "Skipper" in headings and "du" sentences elsewhere, and avoid gender stars in the UI.
3. German abbreviation for nautical miles: "sm" (official German symbol) or "NM" (used on Croatian charts and in the exam). Recommended: "NM" everywhere, so the learner sees the same symbol as in the exam.
4. English title of the 2020 Pravilnik: "Ordinance on Boats, Small Craft and Yachts" is our translation; the ministry still prints "Ordinance on Boats and Yachts" for the older text. Recommended: keep the Croatian title and the NN number, add the English title in brackets only once per lesson.
5. German and English names for pasara, gajeta, guc, leut, batana. Recommended: keep the Croatian names with a one-line description (as in the table) and no translation of the names.
6. ITU figure code words (Nadazero ... Novenine) versus the plain SMCP digits. Recommended: teach the ITU words, because the Croatian exam asks for them, and add the SMCP pronunciation note once.
7. SEELONCE (app, ITU) versus SILENCE (German SRC catalogue). Recommended: keep SEELONCE in all languages, add one sentence for German readers.
8. Thousands separator in English for long numbers (chart scale 1:200 000). Recommended: keep the Croatian chart notation in all languages.

## Terms I am least sure about

Low confidence rows to confirm before release: izboj krme (propeller walk), pramčani kut 45° pa 90° (German name), procijenjena pozicija (German name), visina (depth), plutačni uzao and štipni uzao, mačak (grapnel), zanos, burin, kapa oblaka, zatamnjenje (Pot), the legal terms in section 13 (čamac, pomorska nezgoda, upisni list, inspektor, pregledi, dnevnik), the legal-class translations for brodica za javne namjene, and the ship radio licence. Medium rows that rest on a search summary only and were not opened: German cardinal names (Nordtonne and so on), German wind names, the English name of DHMZ and PMC Split, the Croatian channel allocation (09, 10, 12, 17).
