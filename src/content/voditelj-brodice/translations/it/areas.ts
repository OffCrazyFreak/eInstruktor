import type { IAreasTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: IAreasTranslation = {
	areas: [
		{
			slug: "karte-navigacija",
			title: "Carte nautiche e navigazione",
			summary:
				"Leggere una carta nautica, rotta, distanza, bussola e determinazione della posizione.",
			subject: "pomorska-plovidba",
			order: 1,
			icon: "Map",
		},
		{
			slug: "plovne-oznake",
			title: "Segnalamento marittimo e fari",
			summary:
				"Segnali IALA in mare, boe laterali e cardinali e lettura della caratteristica di una luce.",
			subject: "pomorska-plovidba",
			order: 2,
			icon: "Signpost",
		},
		{
			slug: "svjetla-znakovi",
			title: "Fanali e segnali",
			summary:
				"Fanali di navigazione, segnali diurni e segnali sonori con cui riconosci le altre unità.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 3,
			icon: "Lightbulb",
		},
		{
			slug: "izbjegavanje-sudara",
			title: "Prevenzione degli abbordi",
			summary:
				"Chi ha la precedenza, chi deve lasciare libera la rotta e come farlo in tempo.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 4,
			icon: "ShieldAlert",
		},
		{
			slug: "meteorologija",
			title: "Meteorologia",
			summary:
				"I venti dell'Adriatico, i segni di un cambio del tempo e dove trovare le previsioni.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 5,
			icon: "Wind",
		},
		{
			slug: "pomorstvo-manevriranje",
			title: "Marineria e manovre",
			summary:
				"Tipi di barca, stabilità, cime e nodi, ancoraggio, ormeggio e il recupero di una persona in mare.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 6,
			icon: "Anchor",
		},
		{
			slug: "sigurnost-prva-pomoc",
			title: "Sicurezza e primo soccorso",
			summary:
				"Dotazioni, segnali di soccorso, il servizio di ricerca e soccorso, incendio e via d'acqua, sopravvivenza e primo soccorso.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 7,
			icon: "LifeBuoy",
		},
		{
			slug: "propisi",
			title: "Normativa",
			summary:
				"Termini, aree di navigazione, abilitazioni A, B e C, documenti, visite e le regole lungo la costa e in porto.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 8,
			icon: "Scale",
		},
		{
			slug: "motoristika",
			title: "Motori e misure di protezione",
			summary:
				"Come funziona il motore di una barca, come prepararlo, tenerlo sotto controllo e ripararlo, fare rifornimento in sicurezza e proteggere il mare.",
			subject: "motoristika",
			order: 9,
			icon: "Cog",
		},
		{
			slug: "vhf-radio",
			title: "Servizio radiotelefonico marittimo (VHF)",
			summary:
				"L'apparato VHF, i canali, la compitazione e le chiamate MAYDAY, PAN PAN e SECURITE, più la normale conversazione via radio.",
			subject: "radiotelefonija",
			order: 10,
			icon: "Radio",
		},
	],
};

export default translation;
