import type { IExamOffice } from "@/content/course-types";

const REDDIT_RIJEKA = "https://www.reddit.com/r/askcroatia/comments/1y1hmbk/";
const REDDIT_ZADAR = "https://www.reddit.com/r/askcroatia/comments/1y6nxgl/";
const REDDIT_SPLIT = "https://www.reddit.com/r/Split/comments/1un8t7t/";
const REDDIT_PULA_PLOCE = "https://www.reddit.com/r/croatia/comments/ifbd0k/";
const REDDIT_ZAGREB = "https://www.reddit.com/r/askcroatia/comments/14xsbd1/";

/** Collected on 2026-12-07 from public candidate posts; unofficial, and every examiner asks differently. */
export const EXAM_OFFICES_CHECKED_ON = "2026-12-07";

const examOffices: IExamOffice[] = [
	{
		id: "pula",
		name: "Pula (i Poreč)",
		notes: [
			{
				when: "2020.",
				text: "Kandidat je dobio jedno pitanje iz radiotelefonije i jedno iz pravila prednosti, a većinom kartografija.",
				source: REDDIT_PULA_PLOCE,
			},
			{
				when: "2024., Poreč",
				text: "Pitali su vjetrove pulenat i lebić. Konstrukcija na karti nije bilo.",
				source: "https://womoguide.de/",
			},
		],
	},
	{
		id: "rijeka",
		name: "Rijeka",
		notes: [
			{
				when: "studeni 2026.",
				text: "Rad na karti je glavna selekcija. Pašnjak su tražili od svih. Pitali su kardinalne oznake, broj 195 i MRCC te vjetrove (bura, jugo, maestral).",
				source: REDDIT_RIJEKA,
			},
			{
				when: "oglas tečaja",
				text: "Ispit je nedjeljom u 9:00.",
				source: "https://nautika-klub.hr/?page_id=56",
			},
		],
	},
	{ id: "senj", name: "Senj", notes: [] },
	{
		id: "zadar",
		name: "Zadar",
		notes: [
			{
				when: "studeni 2026.",
				text: "Čvorove nisu pitali. Pitali su koordinate i kurs šestarom, kardinalne oznake i usamljenu opasnost. Bila je ploča sa slikama svjetala, makete brodica i SECURITE.",
				source: REDDIT_ZADAR,
			},
		],
	},
	{ id: "sibenik", name: "Šibenik", notes: [] },
	{
		id: "split",
		name: "Split",
		notes: [
			{
				when: "2026.",
				text: "Ispit je ponedjeljkom u 15:00. Ljeti dođe oko 100 kandidata, a svatko dobije otprilike 4 pitanja.",
				source: REDDIT_SPLIT,
			},
		],
	},
	{
		id: "ploce",
		name: "Ploče",
		notes: [
			{
				when: "2020. i 2022.",
				text: "Udaljenosti na karti, prednost i pretjecanje, znakovi na karti, VHF, bura i duljina lanca za sidrenje.",
				source: REDDIT_PULA_PLOCE,
			},
		],
	},
	{ id: "dubrovnik", name: "Dubrovnik", notes: [] },
	{
		id: "zagreb",
		name: "Ministarstvo, Zagreb",
		notes: [
			{
				when: "2021.",
				text: "Tri ili četiri ispitivača, svaki za svoje: sigurnost i motori, karta, meteorologija i radio, čvorovi.",
				source: REDDIT_ZAGREB,
			},
		],
	},
];

export default examOffices;
