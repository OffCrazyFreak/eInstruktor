import type { ICourseTranslation } from "@/content/voditelj-brodice/translations/types";

const REDDIT_RIJEKA = "https://www.reddit.com/r/askcroatia/comments/1y1hmbk/";
const REDDIT_ZADAR = "https://www.reddit.com/r/askcroatia/comments/1y6nxgl/";
const REDDIT_SPLIT = "https://www.reddit.com/r/Split/comments/1un8t7t/";
const REDDIT_PULA_PLOCE = "https://www.reddit.com/r/croatia/comments/ifbd0k/";
const REDDIT_ZAGREB = "https://www.reddit.com/r/askcroatia/comments/14xsbd1/";

const meta: Pick<
	ICourseTranslation,
	"subjectLabels" | "recurringTopics" | "examOffices"
> = {
	subjectLabels: {
		"osnove-plovidbe": "Basics of navigation",
		"pomorska-plovidba": "Marine navigation",
		motoristika: "Engines",
		"pomorstvo-propisi-meteorologija": "Seamanship, regulations and weather",
		"manevriranje-sigurnost-prva-pomoc": "Manoeuvring, safety and first aid",
		radiotelefonija: "Radiotelephony",
	},
	recurringTopics: [
		{
			id: "rad-na-karti",
			title: "Working on the nautical chart",
			perExam: 2,
			questionIds: [
				"karte-navigacija-002",
				"karte-navigacija-004",
				"karte-navigacija-005",
				"karte-navigacija-008",
				"karte-navigacija-010",
				"karte-navigacija-011",
				"karte-navigacija-012",
				"karte-navigacija-013",
				"karte-navigacija-014",
				"karte-navigacija-015",
				"karte-navigacija-018",
				"karte-navigacija-019",
				"karte-navigacija-022",
				"karte-navigacija-039",
				"karte-navigacija-041",
				"karte-navigacija-042",
			],
			cardIds: [
				"qa-001",
				"qa-002",
				"qa-003",
				"qa-045",
				"qa-067",
				"qa-069",
				"qa-074",
				"qa-075",
				"qa-094",
				"qa-095",
				"qa-096",
				"qa-097",
			],
		},
		{
			id: "izbjegavanje-sudara",
			title: "Collision avoidance",
			perExam: 1,
			questionIds: [
				"izbjegavanje-sudara-008",
				"izbjegavanje-sudara-012",
				"izbjegavanje-sudara-013",
				"izbjegavanje-sudara-016",
				"izbjegavanje-sudara-019",
				"izbjegavanje-sudara-020",
				"izbjegavanje-sudara-023",
				"izbjegavanje-sudara-024",
				"izbjegavanje-sudara-026",
			],
			cardIds: ["qa-033", "qa-051", "qa-063", "qa-088"],
		},
		{
			id: "plovne-oznake",
			title: "Cardinal and other navigation marks",
			perExam: 1,
			questionIds: [
				"plovne-oznake-005",
				"plovne-oznake-007",
				"plovne-oznake-013",
				"plovne-oznake-014",
				"plovne-oznake-015",
				"plovne-oznake-016",
				"plovne-oznake-017",
				"plovne-oznake-018",
				"plovne-oznake-019",
				"plovne-oznake-020",
				"plovne-oznake-026",
				"plovne-oznake-027",
				"plovne-oznake-030",
			],
			cardIds: ["qa-007", "qa-047", "qa-099"],
		},
		{
			id: "svjetla-noću",
			title: "Vessel lights at night",
			perExam: 1,
			questionIds: [
				"svjetla-znakovi-001",
				"svjetla-znakovi-002",
				"svjetla-znakovi-003",
				"svjetla-znakovi-006",
				"svjetla-znakovi-007",
				"svjetla-znakovi-010",
				"svjetla-znakovi-011",
				"svjetla-znakovi-013",
				"svjetla-znakovi-017",
				"svjetla-znakovi-021",
				"svjetla-znakovi-022",
			],
			cardIds: ["qa-034", "qa-048", "qa-062", "qa-093"],
		},
		{
			id: "broj-195",
			title: "Number 195 and MRCC Rijeka",
			perExam: 1,
			questionIds: ["sigurnost-prva-pomoc-018", "sigurnost-prva-pomoc-019"],
			cardIds: ["qa-036", "qa-052"],
		},
		{
			id: "pasnjak",
			title: "Bowline (pašnjak) and other knots",
			perExam: 1,
			questionIds: ["pomorstvo-manevriranje-010", "pomorstvo-manevriranje-034"],
			cardIds: ["qa-028", "qa-044", "qa-076", "qa-102"],
		},
		{
			id: "vjetrovi",
			title: "Bora (bura), sirocco (jugo) and maestral",
			perExam: 1,
			questionIds: [
				"meteorologija-001",
				"meteorologija-002",
				"meteorologija-003",
				"meteorologija-010",
				"meteorologija-011",
				"meteorologija-012",
				"meteorologija-013",
				"meteorologija-014",
				"meteorologija-017",
				"meteorologija-018",
			],
			cardIds: ["qa-030", "qa-055", "qa-068", "qa-100"],
		},
		{
			id: "radio-pogibelj",
			title: "Radio: MAYDAY, PAN PAN, SECURITE and spelling",
			perExam: 1,
			questionIds: [
				"vhf-radio-010",
				"vhf-radio-015",
				"vhf-radio-016",
				"vhf-radio-017",
				"vhf-radio-019",
				"vhf-radio-020",
				"vhf-radio-021",
				"vhf-radio-022",
				"vhf-radio-025",
				"vhf-radio-027",
				"vhf-radio-028",
			],
			cardIds: [
				"qa-073",
				"qa-081",
				"qa-103",
				"qa-104",
				"qa-109",
				"qa-110",
				"qa-111",
				"qa-113",
			],
		},
		{
			id: "plovidba-uz-obalu",
			title: "Distance from the shore and swimmers",
			perExam: 1,
			questionIds: [
				"propisi-028",
				"propisi-029",
				"propisi-030",
				"propisi-032",
				"propisi-036",
				"propisi-040",
				"propisi-041",
				"propisi-042",
				"propisi-043",
			],
			cardIds: ["qa-057", "qa-064"],
		},
	],
	examOffices: [
		{
			id: "pula",
			name: "Pula (and Poreč)",
			notes: [
				{
					when: "2020",
					text: "One candidate got one question on radiotelephony and one on the priority rules between vessels, and mostly chart work.",
					source: REDDIT_PULA_PLOCE,
				},
				{
					when: "2024, Poreč",
					text: "They asked about the winds pulenat and lebić. There was no plotting on the chart.",
					source: "https://womoguide.de/",
				},
			],
		},
		{
			id: "rijeka",
			name: "Rijeka",
			notes: [
				{
					when: "November 2026",
					text: "Chart work is the main filter. Everyone was asked to tie a bowline (pašnjak). They asked about cardinal marks, the number 195 and MRCC, and the winds (bura, jugo, maestral).",
					source: REDDIT_RIJEKA,
				},
				{
					when: "course advert",
					text: "The exam is on Sundays at 9:00.",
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
					when: "November 2026",
					text: "They did not ask about knots. They asked about coordinates and a course with dividers, cardinal marks and an isolated danger mark. There was a board with pictures of lights, models of boats and SECURITE.",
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
					when: "2026",
					text: "The exam is on Mondays at 15:00. In summer about 100 candidates come, and each gets about 4 questions.",
					source: REDDIT_SPLIT,
				},
			],
		},
		{
			id: "ploce",
			name: "Ploče",
			notes: [
				{
					when: "2020 and 2022",
					text: "Distances on the chart, priority and overtaking, chart symbols, VHF, bura and the length of the anchor chain for anchoring.",
					source: REDDIT_PULA_PLOCE,
				},
			],
		},
		{ id: "dubrovnik", name: "Dubrovnik", notes: [] },
		{
			id: "zagreb",
			name: "Ministry, Zagreb",
			notes: [
				{
					when: "2021",
					text: "Three or four examiners, each with their own subject: safety and engines, chart, weather and radio, knots.",
					source: REDDIT_ZAGREB,
				},
			],
		},
	],
};

export default meta;
