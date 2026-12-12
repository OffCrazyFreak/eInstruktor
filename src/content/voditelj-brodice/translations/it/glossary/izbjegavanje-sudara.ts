import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "COLREG",
		aka: [
			"RIPAM",
			"Regolamento internazionale per prevenire gli abbordi in mare",
		],
		definition:
			"Le regole internazionali per prevenire gli abbordi in mare. Valgono per ogni unità in mare, dal pedalò alla petroliera.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "servizio di vedetta",
		aka: ["vedetta"],
		definition:
			"Guardare e ascoltare sempre tutto intorno, usando ogni mezzo, come radar e VHF. La maggior parte degli abbordi tra piccole unità avviene perché nessuno guardava.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "velocità di sicurezza",
		definition:
			"Velocità con cui puoi accostare o fermarti in tempo. Non è un numero fisso: dipende da visibilità, traffico, vento, mare e dalla tua unità.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "rischio di abbordaggio",
		definition:
			"Pericolo che due unità si scontrino. Esiste quando il rilevamento verso l'altra unità non cambia mentre si avvicina. Nel dubbio, considera che il rischio ci sia.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "rilevamento costante",
		definition:
			"Il rilevamento verso l'altra unità non cambia mentre si avvicina. Mostra che le rotte portano allo stesso punto, quindi c'è rischio di abbordaggio.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "manovra per evitare l'abbordaggio",
		definition:
			"Ciò che fai per evitare uno scontro: agisci per tempo e in modo chiaro, accosta tanto da farti notare subito dall'altra unità e, se serve, rallenta o fermati.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "canale stretto",
		definition:
			"Passaggio stretto in cui ti tieni sul bordo destro. Unità sotto i 20 m, barche a vela e unità da pesca non devono intralciare una nave che può navigare in sicurezza solo nel canale.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "canale di navigazione",
		definition:
			"Il percorso che usano le navi grandi. Con una piccola barca stanne ben lontano, soprattutto con la nebbia.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "schema di separazione del traffico",
		aka: ["TSS"],
		definition:
			"Corsie di traffico per le navi grandi, come autostrade. Navighi nel senso della corsia e la attraversi con una rotta il più possibile ad angolo retto. Le unità sotto i 20 m e a vela non devono intralciare le navi.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "situazione di rotte opposte",
		definition:
			"Due unità a motore vanno una verso l'altra, prua contro prua o quasi. Entrambe accostano a dritta e passano con il lato sinistro. Nessuna ha la precedenza.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "situazione di rotte incrociate",
		definition:
			"Le rotte di due unità a motore si incrociano. Dà strada quella che vede l'altra sulla propria dritta; l'altra mantiene rotta e velocità.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "sorpasso",
		definition:
			"Raggiungi un'altra unità da dietro, da una direzione oltre 22,5° dietro il suo traverso. Chi sorpassa dà sempre strada e non taglia la prua dell'altra.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "unità che sorpassa",
		definition:
			"Unità che raggiunge un'altra da dietro, oltre 22,5° dietro il suo traverso. Dà sempre strada, che sia a motore, a vela o altro.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "unità che dà strada",
		definition:
			"L'unità che deve evitare lo scontro. Agisce presto e in modo chiaro: accosta, rallenta o si ferma e non passa davanti alla prua dell'altra. Nell'incrocio di solito accosta a dritta e passa a poppa.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "unità che mantiene rotta e velocità",
		definition:
			"L'unità che mantiene rotta e velocità e osserva l'altra. Se l'altra non cede il passo, dà cinque suoni brevi e può manovrare; quando l'altra da sola non può evitare lo scontro, deve farlo.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "precedenza",
		definition:
			"La posizione dell'unità che mantiene rotta e velocità mentre l'altra dà strada. Non è un diritto allo scontro: se l'altra non dà strada, devi agire anche tu.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "lato sopravvento",
		definition:
			"Il lato di una barca a vela da cui arriva il vento, opposto a quello della randa. Con il vento dalla stessa parte, dà strada la barca più vicina al vento.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "lato sottovento",
		definition:
			"Il lato di una barca a vela lontano dal vento, quello della randa. Con il vento dalla stessa parte, la barca più lontana dal vento mantiene la rotta e quella più vicina dà strada.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "vento da sinistra",
		definition:
			"Una barca a vela ha il vento da sinistra quando la randa è a dritta. Con il vento da lati opposti, dà strada a quella che lo riceve da dritta.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "passare di prua all'altra unità",
		aka: ["non tagliare la prua"],
		definition:
			"Passare davanti alla prua dell'altra unità. Chi dà strada o sorpassa non deve farlo: passa a poppa dell'altra.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "contatto radar",
		definition:
			"Unità che con la nebbia vedi solo sul radar. Se è davanti al traverso non accostare a sinistra, salvo che la stia sorpassando; al traverso o dietro non accostare verso di essa.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "navigazione con la nebbia",
		aka: [
			"navigazione in visibilità ridotta",
			"nessuna precedenza con la nebbia",
		],
		definition:
			"Quando le unità non si vedono, nessuna ha la precedenza. Ognuna va a velocità di sicurezza adatta alla visibilità, tiene il motore pronto e dà segnali di nebbia.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "velocità minima di governo",
		definition:
			"La velocità più bassa con cui riesci ancora a governare l'unità. Con la nebbia rallenti fino a quella se senti un segnale davanti al traverso e, se serve, ti fermi.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "ordine di precedenza",
		definition:
			"La scala di chi dà strada a chi: unità che non governa e con manovrabilità limitata, pesca, barca a vela, unità a motore. Un'unità dà strada a quelle che stanno sopra di lei.",
		lesson: "redoslijed-prednosti",
	},
];

export default terms;
