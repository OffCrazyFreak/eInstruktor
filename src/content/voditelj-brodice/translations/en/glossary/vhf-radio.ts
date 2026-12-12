import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "radiotelephony",
		aka: ["radio communication", "voice radio"],
		definition:
			"Spoken communication by radio. In the Croatian category B exam it is a separate subject, because categories B and C allow you to operate a VHF station and category A does not.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "VHF set",
		aka: ["VHF radio", "ship station", "VHF station"],
		definition:
			"The boat's radio for voice communication. It has four parts: the transceiver, the handset, the antenna and the power supply, usually a 12 V battery.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "coast radio station",
		aka: ["ORP", "Split Radio", "Rijeka Radio", "Dubrovnik Radio"],
		definition:
			"A radio station ashore that listens to channel 16 all the time. Croatia has three, run by Plovput: Split Radio, Rijeka Radio and Dubrovnik Radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "VHF antenna",
		aka: ["aerial"],
		definition:
			"A whip antenna transmits and receives in all directions. Mount it as high as you can, and earth the station, especially on a plastic boat.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "VHF range",
		aka: ["radio range"],
		definition:
			"How far a VHF station reaches. It depends mostly on the height of the antenna; for a boat 20 to 30 NM is usually given.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "push-to-talk button",
		aka: ["PTT", "talk button"],
		definition:
			"The button on the microphone. While you hold it down you are speaking and Tx lights up; when you let go, you listen.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "squelch",
		aka: ["noise control"],
		definition:
			"The control that removes background noise. Turn it only until the noise disappears; at maximum it blocks weak and distant calls, which may be distress calls.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "dual watch",
		aka: ["dual-channel watch"],
		definition:
			"A function that lets you listen to channel 16 and one more channel at the same time. Under way you follow a working channel without missing calls on 16.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "transmitting power",
		aka: ["1/25 W", "output power", "L/H"],
		definition:
			"The highest power of a ship's VHF station is 25 W, and it must be able to switch to 1 W. Use low power for nearby talks, high power for long range and for distress, urgency and safety.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "simplex",
		aka: ["single frequency"],
		definition:
			"Transmitting and receiving on the same frequency, so one side speaks and then the other. A ship-to-ship link is always simplex.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "duplex",
		aka: ["two frequencies"],
		definition:
			"Transmitting and receiving on two frequencies, so you talk as on a telephone. It is used to reach a coast station, for example channel 23 for Split Radio.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "channel 16",
		aka: ["156.8 MHz", "distress channel"],
		definition:
			"The international channel (156.8 MHz) for distress, safety and calling. Coast stations listen to it all the time, and a call on it may last one minute at most.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "channel 70",
		aka: ["DSC channel"],
		definition:
			"A channel for digital selective calling (DSC) only, not for speech. A distress call goes out on it, and then you speak MAYDAY by voice on channel 16.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "working channel",
		aka: ["traffic channel"],
		definition:
			"The channel on which you hold an ordinary conversation after calling on channel 16. Distress traffic stays on 16 unless the station in charge says otherwise.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "one-minute rule",
		aka: ["one minute on channel 16"],
		definition:
			"An ordinary call on channel 16 may last one minute at most, and as soon as contact is made you switch to a working channel. This does not apply to distress.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "channel 09",
		aka: ["channel 9"],
		definition:
			"The VHF channel on which the port authorities, that is the port operations centre, listen all the time.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "channel 10",
		aka: ["harbour master's channel"],
		definition:
			"The VHF channel of the harbour master's office, which listens to it all the time (24 h). A branch office listens during working hours.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "channel 12",
		aka: ["pilots' channel"],
		definition:
			"The VHF channel of the pilots, who monitor it while on duty. The harbour master's office uses channel 10 and marinas channel 17.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "channel 17",
		aka: ["marina channel"],
		definition:
			"The VHF channel of marinas and small harbours, which listen to it all the time. To call a marina use low power, up to 1 W.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "message priority",
		aka: ["order of priority", "priority of messages"],
		definition:
			"The order of importance on the radio: MAYDAY (distress), PAN PAN (urgency), SECURITE (safety), and only then everything else, routine talk.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "call sign",
		aka: ["callsign"],
		definition:
			"The identifier by which a station introduces itself. A Croatian boat has 9A and four digits, for example 9A2817 (9A means Croatia); coast stations have 9A and the first letter of the town.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["maritime mobile service identity"],
		definition:
			"The nine-digit number of a station, needed for DSC. For a ship station the first three digits show the country; for Croatia they are 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["digital selective calling"],
		definition:
			"Digital selective calling: a short digital message on channel 70. The set sends your MMSI and, if a GPS is connected, your position.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "DISTRESS button",
		aka: ["red button"],
		definition:
			"The red button under a cover on a DSC set. Hold it down for a few seconds, and right afterwards speak MAYDAY by voice on channel 16.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "DSC call categories",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"The kinds of DSC call: Distress, Urgency, Safety, Routine (an ordinary call) and Ship's business.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "false alert",
		aka: ["false alarm", "accidental distress alert"],
		definition:
			"A DSC distress alert sent by mistake. Cancel the alert on the set and at once tell all stations on channel 16 your name, call sign and MMSI and that you are cancelling it.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["global maritime distress and safety system"],
		definition:
			"The worldwide maritime system for distress and safety, in full use since 1999-02-01. It links satellite and terrestrial links so that a distress call always reaches someone.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "GMDSS sea area A1",
		aka: ["area A1", "A1"],
		definition:
			"The area within range of a VHF coast station that keeps a continuous DSC watch (channel 70). Croatian waters are A1, so VHF is enough for you.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "GMDSS sea areas A2, A3 and A4",
		aka: ["A2", "A3", "A4"],
		definition:
			"A2 is the range of an MF coast station outside A1. A3 is the range of the recognised satellite service the ship carries, outside A1 and A2. A4 is everything else, usually the polar regions.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["distress call"],
		definition:
			"The distress call. You send it only when people or the vessel are in immediate danger to life: MAYDAY three times on channel 16, at full power (25 W), to all stations.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["relay of a distress call"],
		definition:
			"The call you send to report a distress for someone else, when the vessel in trouble cannot do it itself. You also send it when you hear a MAYDAY that nobody acknowledges within about 5 minutes.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["urgency call"],
		definition:
			"The urgency call: a serious problem, but no immediate danger to life, for example engine failure or the loss of the propeller or rudder. It is sent on channel 16.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["radio medical advice"],
		definition:
			"PAN PAN with the word MEDICO when you need medical advice by radio. In the call you describe the person, their condition and your position.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["safety call"],
		definition:
			"The safety call: a warning to others, for example about a floating log. You announce it on channel 16 and say on which working channel you give the notice.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["radio silence"],
		definition:
			"The words with which the station running the operation asks for silence on channel 16 while the distress lasts. All other calls are then forbidden.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["end of radio silence"],
		definition:
			"The words that lift the silence on channel 16 when the operation is over. Only then is channel 16 again free for ordinary calls.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "OVER",
		aka: ["your turn"],
		definition:
			"The word with which you hand over to the other side and wait for a reply: your turn is finished, the other side speaks. The conversation is not over.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "OUT",
		aka: ["conversation finished"],
		definition:
			"The word with which you end the conversation. While it goes on, you finish each message with OVER, not with OUT.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "THIS IS",
		aka: ["introducing your own station"],
		definition:
			"The words in a call after which you say the name of your boat three times, then the call sign (and the MMSI if you have one). That is how the other side knows who is calling.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "acknowledgement of receipt",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"The reply with which you confirm receiving a distress call (RECEIVED MAYDAY), adding that you are coming to help and how long you will take.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "radio log",
		aka: ["station log"],
		definition:
			"The book in which you enter switching the station on and off, radio checks and every distress, urgency and safety signal. The harbour master's office certifies it.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "ship radio licence",
		aka: ["radio licence", "station licence"],
		definition:
			"The document issued by HAKOM, the Croatian network regulator. It shows the vessel's name and marking, call sign, owner and permitted channels. It is valid until struck off; a new owner needs a new one.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["emergency beacon", "distress beacon"],
		definition:
			"A floating radio beacon that reports distress and position via satellite (406 MHz). It is mandatory only in area of navigation I.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["radar transponder", "search and rescue transponder"],
		definition:
			"A radar transponder: on a rescuer's radar it shows a line of dots leading to you. That helps the rescuers find you more easily.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "international spelling alphabet",
		aka: ["phonetic alphabet", "ITU alphabet", "NATO alphabet"],
		definition:
			"The table of words for letters and figures (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...) used to spell when the link is poor or a word is hard. Spell only with it.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "diacritic",
		aka: ["caron", "háček"],
		definition:
			"A mark above or through a letter (Č, Ć, Đ, Š, Ž). The spelling table does not have these letters, so you spell the base letter and, if needed, say that it has a diacritic.",
		lesson: "sricanje",
	},
];

export default terms;
