import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "How to get your licence",
	summary:
		"A or B, where to apply, what to bring, roughly what it costs and what the oral exam is like.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"To be allowed to operate a boat (brodica) in Croatia, you need a **boat skipper's certificate (uvjerenje o osposobljenosti za voditelja brodice)**. Most people sit category **A** or **B**.\n\nA is the basic licence for a small boat close to the coast. B is broader and the better choice for most people: it covers everything A does and more. What exactly you are allowed to do (age, length, power, distance from the shore) is covered in the lesson Areas of navigation and powers of A, B and C. There is more to learn, but with good preparation it is not much harder.",
		},
		{
			type: "table",
			level: "common",
			caption: "A or B: exam, fee, course and validity",
			columns: ["", "Category A", "Category B"],
			rows: [
				["Exam", "1 subject: basics of navigation", "5 subjects"],
				["Exam fee", "about 23 EUR", "about 58 EUR"],
				["Course", "not compulsory", "not compulsory"],
				["Validity", "not specified", "not specified"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Category C exists, but it requires compulsory training at a maritime school (more in the lesson Areas of navigation and powers of A, B and C). Category D does not exist for boat skippers, and if you are here, you probably need neither of them.\n\n**Do you need a course?** Not for A and B: the only requirements are your age and a passed exam. You can study on your own and apply straight for the exam.\n\nA reform has been announced (a computer-based part of the exam and compulsory practical training for B, expected in 2027), but until it is adopted, what you are reading here applies.",
		},
		{
			type: "warning",
			level: "common",
			markdown:
				"**Prices are approximate:** the A exam about 23 EUR, the B exam about 58 EUR, a preparation course (if you want one) about 150 to 350 EUR. Amounts may change, especially when the announced new rules arrive.\n\nDo not pay on a guess: **the payment reference number (poziv na broj) differs from office to office**, and the office tells you the amount and the payment details when it gives you a date.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**The procedure in 8 steps**\n\n1. **Choose a category.** If you are not sure which one you need, take B.\n2. **Choose where to sit the exam:** the Ministry of the Sea, Transport and Infrastructure (Ministarstvo mora, prometa i infrastrukture) in Zagreb (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 or 01 6169 250) or a harbour master's office (lučka kapetanija) on the coast: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče or Dubrovnik.\n3. **Send a request for a date** (template below). Dates are not the same in all cities.\n4. **Prepare the documents** (list below).\n5. **Pay the fee** only when you have received the form and the payment details from the office.\n6. **Study the material:** go through the lessons, questions and mock exam in the app.\n7. **Come to the exam** at the agreed time, with your ID card. The office tells you the place and time in advance.\n8. **Result:** the examining board tells you straight after the exam, and you collect the certificate (in Croatian and English) at the office.",
		},
		{
			type: "example",
			level: "common",
			title: "Email template for applying",
			markdown:
				"**Subject:** Application for the boat skipper exam, category B\n\nHello,\n\nI would like to apply for the boat skipper exam, category B.\n\nPlease let me know the first available dates, the documents required and the payment details for the fee.\n\nKind regards,\nFirst name and surname\nMobile number",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"If you do not speak Croatian, write in English and ask in your message in which language you can sit the exam.",
		},
		{
			type: "remember",
			level: "common",
			title: "Documents they usually ask for",
			items: [
				"Completed application for the exam (the office sends you the form)",
				"Copy of your ID card",
				"Copy of your driving licence, as proof of passed first aid (if you do not have one, the office tells you what else it accepts)",
				"Two photographs, 3 x 3.5 cm",
				"Proof of payment of the fee",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**What does the exam look like?** The exam is **oral**, in front of a **three-member examining board**. For A you sit one subject (basics of navigation), and for B five: marine navigation; engines; seamanship, regulations and weather; manoeuvring, safety and first aid; radiotelephony. You often get a short task on the chart (course, distance, position) and tie a knot. There is no driving of a boat.\n\nFor each subject you get the grade “passed” or “not passed”, and the exam is passed only when all subjects are passed. There is no official list of questions and no prescribed number: candidates describe anything from six or seven to about thirty questions, and the exam, waiting included, lasts from about fifteen minutes to an hour. Examiners appreciate it when you explain a situation in your own words. If you do not pass, you apply for a new date and, as a rule, pay the fee again. Sitting the exam in a foreign language depends on the office and the date, so arrange it in advance.\n\n*Last checked 23 November 2026.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"For most people the best choice is category B; the authorisations A, B and C are in the lesson Areas of navigation and powers of A, B and C.",
		"A course is not compulsory for A and B.",
		"Applying: the Ministry in Zagreb or a harbour master's office.",
		"Documents: application, copy of your ID card, two photographs, payment and a copy of your driving licence, if you have one.",
		"Fee about 23 EUR (A) and about 58 EUR (B); the payment reference number comes from the office's form.",
		"The exam is oral, in front of a three-member board.",
	],
	source: "original",
};

export default lesson;
