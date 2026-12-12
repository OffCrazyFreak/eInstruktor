import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Ordinance on Boats and Yachts (Pravilnik o brodicama i jahtama), Annex 7, area 5";
const ITU = "ITU Radio Regulations (distress, urgency and safety procedures)";

const questions: IQuestion[] = [
	{
		id: "vhf-radio-001",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"Who issues the ship radio licence (dozvola za radijsku postaju na plovilu)?",
		options: [
			{ id: "a", text: "HAKOM", correct: true },
			{
				id: "b",
				text: "Harbour master's office (lučka kapetanija)",
				correct: false,
			},
			{ id: "c", text: "Plovput", correct: false },
			{
				id: "d",
				text: "Hydrographic Institute of the Republic of Croatia (Hrvatski hidrografski institut)",
				correct: false,
			},
		],
		explanation:
			"The licence is issued by HAKOM (Croatian Regulatory Authority for Network Industries). It states the call sign, the details of the vessel and its owner, and the permitted channels.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-002",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt:
			"What does the call sign (pozivni znak) of a Croatian boat look like?",
		options: [
			{ id: "a", text: "9A and four digits", correct: true },
			{
				id: "b",
				text: "HR and the name of the port of registry (luka upisa)",
				correct: false,
			},
			{ id: "c", text: "Nine digits starting with 238", correct: false },
			{
				id: "d",
				text: "Two letters of the port of registry and the NIB",
				correct: false,
			},
		],
		explanation:
			"The call sign starts with 9A, the code for Croatia. Nine digits starting with 238 are the MMSI, and the letters of the port and the NIB make up the boat marking (oznaka brodice) on the hull.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-003",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "multi",
		prompt:
			"The boat has a VHF station. Which documents must be on board when under way? (Select all that are correct.)",
		options: [
			{
				id: "a",
				text: "Boat registration certificate (upisni list brodice)",
				correct: true,
			},
			{
				id: "b",
				text: "Certificate of competence for boat skipper (uvjerenje o osposobljenosti za voditelja brodice)",
				correct: true,
			},
			{
				id: "c",
				text: "Ship radio licence (dozvola za radijsku postaju na plovilu)",
				correct: true,
			},
			{
				id: "d",
				text: "Receipt for the purchase of the VHF set",
				correct: false,
			},
		],
		explanation:
			"When under way you need the boat registration certificate, your own certificate and, if you have VHF, the ship radio licence. A receipt is not a document for navigation.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-004",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "true-false",
		prompt:
			"A wrong entry in the radio log (radio dnevnik) must be crossed out so that it stays legible.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The radio log is evidence before the harbour master's office (lučka kapetanija) and the court. Nothing is erased or torn out: a mistake is crossed out and stays visible.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-005",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "How do you set the squelch correctly?",
		options: [
			{
				id: "a",
				text: "To maximum, so that there is no noise at all",
				correct: false,
			},
			{
				id: "b",
				text: "Only so far that the noise just disappears",
				correct: true,
			},
			{ id: "c", text: "Always to zero", correct: false },
			{
				id: "d",
				text: "Squelch is for volume, so as you like",
				correct: false,
			},
		],
		explanation:
			"Squelch at maximum cuts off weak, distant signals too, and those can be distress calls. Set it just high enough that the noise stops being a nuisance.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-006",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "What is the Dual watch button for?",
		options: [
			{
				id: "a",
				text: "You listen to channel 16 and one other channel at the same time",
				correct: true,
			},
			{
				id: "b",
				text: "It raises the transmitting power to 50 W",
				correct: false,
			},
			{
				id: "c",
				text: "It records conversations for the radio log",
				correct: false,
			},
			{ id: "d", text: "It switches on two microphones", correct: false },
		],
		explanation:
			"Dual watch alternately monitors channel 16 and a second channel you choose, for example the harbour master's office channel. This way you do not miss a distress call.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-007",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "What is the maximum permitted power of a ship's VHF station?",
		options: [
			{ id: "a", text: "1 W", correct: false },
			{ id: "b", text: "5 W", correct: false },
			{ id: "c", text: "25 W", correct: true },
			{ id: "d", text: "100 W", correct: false },
		],
		explanation:
			"A ship station may have 25 W at most and must be able to switch down to 1 W. Handheld sets usually have 1 to 5 W.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-008",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "true-false",
		prompt: "You may test your VHF station on channel 16.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Channel 16 is reserved for distress, safety and calling. Test calls on it are forbidden.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-009",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Where is the best place to mount the VHF antenna?",
		options: [
			{ id: "a", text: "As high as possible on the boat", correct: true },
			{
				id: "b",
				text: "In the cabin, to protect it from salt",
				correct: false,
			},
			{ id: "c", text: "Next to the engine, near the battery", correct: false },
			{
				id: "d",
				text: "At the bow, as low as possible by the water",
				correct: false,
			},
		],
		explanation:
			"VHF waves travel almost in a straight line, so the range depends on the height of the antenna. A higher antenna means a longer range.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-010",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "What is VHF channel 16 used for?",
		options: [
			{ id: "a", text: "For distress, safety and calling", correct: true },
			{ id: "b", text: "For talking to a marina", correct: false },
			{ id: "c", text: "For digital calling (DSC)", correct: false },
			{ id: "d", text: "For the weather forecast", correct: false },
		],
		explanation:
			"Channel 16 (156.8 MHz) is the international channel for distress, safety and calling. Marinas are on 17 and DSC is on 70.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-011",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"On which channel do harbour master's offices (lučke kapetanije) keep watch?",
		options: [
			{ id: "a", text: "10", correct: true },
			{ id: "b", text: "17", correct: false },
			{ id: "c", text: "70", correct: false },
			{ id: "d", text: "12", correct: false },
		],
		explanation:
			"Harbour master's offices (lučke kapetanije) listen on channel 10 continuously, and their branch offices (ispostave) during working hours. Channel 17 is for marinas, 12 for pilots and 70 for DSC.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-012",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "What is the longest a call on channel 16 may last?",
		options: [
			{ id: "a", text: "One minute", correct: true },
			{ id: "b", text: "Five minutes", correct: false },
			{ id: "c", text: "Until the other side answers", correct: false },
			{ id: "d", text: "There is no limit", correct: false },
		],
		explanation:
			"A call on 16 may last one minute at most, and the conversation then continues on a working channel. Breaking this rule is a maritime offence.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-013",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "What is the correct order of priority of messages?",
		options: [
			{ id: "a", text: "MAYDAY, PAN PAN, SECURITE", correct: true },
			{ id: "b", text: "PAN PAN, MAYDAY, SECURITE", correct: false },
			{ id: "c", text: "SECURITE, PAN PAN, MAYDAY", correct: false },
			{ id: "d", text: "MAYDAY, SECURITE, PAN PAN", correct: false },
		],
		explanation:
			"Distress (MAYDAY) has the highest priority, then urgency (PAN PAN), then safety (SECURITE). Routine conversations come last.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-014",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"You are entering a marina. Which channel is the marina on and what power do you use?",
		options: [
			{ id: "a", text: "Channel 17, low power (1 W)", correct: true },
			{ id: "b", text: "Channel 16, full power (25 W)", correct: false },
			{ id: "c", text: "Channel 70, full power", correct: false },
			{ id: "d", text: "Channel 10, low power", correct: false },
		],
		explanation:
			"Marinas and small harbours keep watch on channel 17. The distance is short, so you use 1 W and do not disturb other stations.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-015",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "How do you spell out the name of the island HVAR?",
		options: [
			{ id: "a", text: "Hotel, Victor, Alfa, Romeo", correct: true },
			{ id: "b", text: "Hotel, Whiskey, Alfa, Romeo", correct: false },
			{ id: "c", text: "Hotel, Victor, Alfa, Radio", correct: false },
			{ id: "d", text: "Havana, Victor, America, Rome", correct: false },
		],
		explanation:
			"H is Hotel, V is Victor, A is Alfa, R is Romeo. Whiskey is the letter W, and Radio and names of cities are not in the table.",
		ruleRef: "ITU Radio Regulations, Appendix 14 (spelling table)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-016",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Which word in the spelling table stands for the letter J?",
		options: [
			{ id: "a", text: "Juliett", correct: true },
			{ id: "b", text: "Yankee", correct: false },
			{ id: "c", text: "Uniform", correct: false },
			{ id: "d", text: "Jadran", correct: false },
		],
		explanation:
			"J is Juliett. Yankee is Y and Uniform is U. Both begin with a y sound, the sound that Croatian writes as j.",
		ruleRef: "ITU Radio Regulations, Appendix 14 (spelling table)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-017",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "The call sign is 9A5306. Which spelling is correct?",
		options: [
			{ id: "a", text: "Nove, Alfa, Panta, Tera, Nada, Soksi", correct: true },
			{ id: "b", text: "Nove, Alfa, Panta, Tera, Okto, Soksi", correct: false },
			{ id: "c", text: "Nove, Alfa, Sete, Tera, Nada, Soksi", correct: false },
			{ id: "d", text: "Nove, Alfa, Panta, Biso, Nada, Sete", correct: false },
		],
		explanation:
			"9 is nove (nine), A is Alfa, 5 is panta (five), 3 is tera (three), 0 is nada (zero), 6 is soksi (six). Okto is 8 (eight), sete is 7 (seven) and biso is 2 (two).",
		ruleRef: "ITU Radio Regulations, Appendix 14 (spelling table)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-018",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "multi",
		prompt:
			"When is spelling out letters necessary? (Select all that are correct.)",
		options: [
			{ id: "a", text: "When reception is poor", correct: true },
			{
				id: "b",
				text: "When you say a difficult name, an abbreviation or a call sign",
				correct: true,
			},
			{
				id: "c",
				text: "Only in a MAYDAY call, never otherwise",
				correct: false,
			},
			{
				id: "d",
				text: "Never, because everybody understands numbers and letters",
				correct: false,
			},
		],
		explanation:
			"You spell when there is a risk of being misunderstood: poor reception, unfamiliar names, abbreviations, numbers and call signs.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-019",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "In which situation do you send MAYDAY?",
		options: [
			{
				id: "a",
				text: "A fire is spreading and you are getting ready to abandon the boat",
				correct: true,
			},
			{
				id: "b",
				text: "The engine has broken down, but the boat is safely at anchor",
				correct: false,
			},
			{
				id: "c",
				text: "You see a log floating in the channel",
				correct: false,
			},
			{ id: "d", text: "You need a berth in a marina", correct: false },
		],
		explanation:
			"MAYDAY is only for immediate danger to life, for people or for the vessel. An engine failure while safe is PAN PAN, a log is SECURITE, and a berth is a routine call.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-020",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "In what order does a MAYDAY call begin?",
		options: [
			{
				id: "a",
				text: "MAYDAY three times, THIS IS (ovdje), the name of the boat three times",
				correct: true,
			},
			{
				id: "b",
				text: "Name of the boat, position, MAYDAY once",
				correct: false,
			},
			{
				id: "c",
				text: "MAYDAY once, then the position straight away",
				correct: false,
			},
			{
				id: "d",
				text: "All stations, then PAN PAN three times",
				correct: false,
			},
		],
		explanation:
			"The call begins with MAYDAY three times, the words THIS IS (ovdje) and the name three times (together with the call sign). Only then comes the message with the position, the danger and the help you need.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-021",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "multi",
		prompt:
			"What must a distress message contain? (Select all that are correct.)",
		options: [
			{ id: "a", text: "The name or call sign of the vessel", correct: true },
			{ id: "b", text: "The position", correct: true },
			{
				id: "c",
				text: "The kind of danger and the help you need",
				correct: true,
			},
			{
				id: "d",
				text: "The number of the boat skipper's certificate",
				correct: false,
			},
		],
		explanation:
			"Rescuers need to know who you are, where you are, what is happening and what help is needed. The number of people on board is also useful, but the certificate number is not.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-022",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"You see a red parachute rocket and nobody answers on the radio. What do you send on channel 16?",
		options: [
			{
				id: "a",
				text: "MAYDAY RELAY with the approximate position",
				correct: true,
			},
			{ id: "b", text: "SECURITE", correct: false },
			{
				id: "c",
				text: "Nothing, that is the job of the coast station",
				correct: false,
			},
			{ id: "d", text: "SEELONCE FEENEE", correct: false },
		],
		explanation:
			"A red rocket is a distress signal. When the vessel does not call for itself, you send MAYDAY RELAY on its behalf and give the approximate position and the time.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-023",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "What does SEELONCE MAYDAY mean?",
		options: [
			{
				id: "a",
				text: "Channel 16 is silent, only traffic related to the distress is allowed",
				correct: true,
			},
			{ id: "b", text: "The distress is over", correct: false },
			{
				id: "c",
				text: "The vessel in distress has stopped responding",
				correct: false,
			},
			{
				id: "d",
				text: "Everybody must switch to channel 70",
				correct: false,
			},
		],
		explanation:
			"The station in charge of the rescue uses it to ask the others not to disturb channel 16. The end of the silence is announced with SEELONCE FEENEE.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-024",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "A MAYDAY has arrived from a vessel near you. What is your duty?",
		options: [
			{
				id: "a",
				text: "Acknowledge receipt, set off to help, report your arrival time and inform the harbour master's office",
				correct: true,
			},
			{
				id: "b",
				text: "Only write the call in the radio log",
				correct: false,
			},
			{
				id: "c",
				text: "Switch off the radio so as not to interfere",
				correct: false,
			},
			{
				id: "d",
				text: "Help only if the vessel calls you by name",
				correct: false,
			},
		],
		explanation:
			"A skipper who receives a MAYDAY must help if this does not endanger their own vessel and the people on it. You report that you are coming and how long it will take, and inform the harbour master's office (kapetanija) directly or through the coast radio station.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-025",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"The boat has lost its rudder, but it is stable and nobody is injured. Which signal do you use?",
		options: [
			{ id: "a", text: "MAYDAY", correct: false },
			{ id: "b", text: "PAN PAN", correct: true },
			{ id: "c", text: "SECURITE", correct: false },
			{
				id: "d",
				text: "None, you call the marina on channel 17",
				correct: false,
			},
		],
		explanation:
			"Losing the rudder is a serious problem and you need help, but people are not in immediate danger to life. That is urgency, so PAN PAN.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-026",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt: "How do you ask for medical advice by radio?",
		options: [
			{
				id: "a",
				text: "PAN PAN, then MEDICO and a description of the person and their condition",
				correct: true,
			},
			{ id: "b", text: "SECURITE MEDICO", correct: false },
			{ id: "c", text: "MAYDAY RELAY", correct: false },
			{
				id: "d",
				text: "A routine call on channel 17",
				correct: false,
			},
		],
		explanation:
			"Medical advice counts as urgency. After PAN PAN you add MEDICO and briefly describe the person (sex, age) and the symptoms.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-027",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"You see a broken-off buoy floating in the fairway. Which signal do you use?",
		options: [
			{ id: "a", text: "SECURITE", correct: true },
			{ id: "b", text: "PAN PAN", correct: false },
			{ id: "c", text: "MAYDAY", correct: false },
		],
		explanation:
			"A floating object is a danger to others, but nobody is in trouble. This is a warning about the safety of navigation, so SECURITE.",
		ruleRef: ITU,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-028",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "true-false",
		prompt:
			"SECURITE is announced on channel 16, and the notice itself is given on a working channel.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"On channel 16 you only announce the warning and name the working channel, so that 16 stays free. You give the details with the position and the time on the working channel.",
		ruleRef: ITU,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-029",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: 'What does the word "OVER" (prijem) at the end of a sentence mean?',
		options: [
			{ id: "a", text: "I have finished, now you speak", correct: true },
			{
				id: "b",
				text: "The conversation is over, I am switching off the radio",
				correct: false,
			},
			{ id: "c", text: "I have received MAYDAY", correct: false },
			{ id: "d", text: "Switch to another channel", correct: false },
		],
		explanation:
			"On a simplex channel only one side speaks. OVER (prijem) hands the turn to the other side, and OUT (gotovo) ends the conversation.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-030",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt:
			"You call another boat on channel 16 and it answers. What comes next?",
		options: [
			{
				id: "a",
				text: "You agree on a working channel and continue the conversation on it",
				correct: true,
			},
			{
				id: "b",
				text: "You talk on channel 16 for as long as needed",
				correct: false,
			},
			{ id: "c", text: "You switch to channel 70", correct: false },
			{
				id: "d",
				text: "You break off contact and send a text message",
				correct: false,
			},
		],
		explanation:
			"Channel 16 is only for establishing contact. The conversation moves straight to a working channel (e.g. ship-to-ship channel 72), and 70 is for DSC, not for speech.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-031",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Which channel does DSC (Digital Selective Calling, digitalno selektivno pozivanje) work on?",
		options: [
			{ id: "a", text: "70", correct: true },
			{ id: "b", text: "16", correct: false },
			{ id: "c", text: "10", correct: false },
			{ id: "d", text: "17", correct: false },
		],
		explanation:
			"DSC sends digital calls on channel 70, which is therefore not for speech. Speech after a DSC call goes on channel 16 or a working channel.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-032",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Which GMDSS sea area (područje) is the Croatian sea in?",
		options: [
			{ id: "a", text: "A1, range of VHF coast stations", correct: true },
			{ id: "b", text: "A2, range of MF stations", correct: false },
			{ id: "c", text: "A3, satellite area", correct: false },
			{ id: "d", text: "A4, polar areas", correct: false },
		],
		explanation:
			"Croatian coast radio stations cover our sea with VHF and DSC, so this is sea area A1 (područje A1).",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-033",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"The boat is sinking, so you press the DSC DISTRESS button. What do you do right after that?",
		options: [
			{
				id: "a",
				text: "You say the MAYDAY call on channel 16",
				correct: true,
			},
			{
				id: "b",
				text: "You switch off the radio to save the battery",
				correct: false,
			},
			{
				id: "c",
				text: "You switch to channel 70 and wait",
				correct: false,
			},
			{ id: "d", text: "You send SECURITE", correct: false },
		],
		explanation:
			"A DSC call only alerts stations and sends your MMSI and position. You give the details by voice: MAYDAY on channel 16.",
		ruleRef: ITU,
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-034",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "How many digits does an MMSI number have and what is it for?",
		options: [
			{
				id: "a",
				text: "Nine digits, it identifies a DSC station; the first three are the country",
				correct: true,
			},
			{
				id: "b",
				text: "Six digits, it is the registration number of the boat",
				correct: false,
			},
			{
				id: "c",
				text: "Four digits after 9A, it is the call sign",
				correct: false,
			},
			{
				id: "d",
				text: "Twelve digits, it is the serial number of the device",
				correct: false,
			},
		],
		explanation:
			"An MMSI has nine digits and uniquely identifies a radio station in the DSC system. Croatian numbers start with 238.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
];

export default questions;
