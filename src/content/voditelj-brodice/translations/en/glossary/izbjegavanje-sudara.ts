import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "COLREG",
		aka: ["International Regulations for Preventing Collisions at Sea"],
		definition:
			"The international rules for preventing collisions at sea. They apply to every vessel at sea, from a pedalo to a tanker.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "look-out",
		aka: ["keeping a look-out"],
		definition:
			"Watching and listening all around you all the time, using everything you have, such as radar and VHF. Most collisions of small vessels happen because someone was not watching.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "safe speed",
		definition:
			"A speed at which you can turn or stop in time. It is not a fixed number: it depends on visibility, traffic, wind, sea and your vessel.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "risk of collision",
		definition:
			"The danger that two vessels will hit each other. It exists when the bearing to the other vessel does not change while it gets closer. If in doubt, assume the risk exists.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "constant bearing",
		definition:
			"The bearing to the other vessel does not change as it comes closer. This shows that the courses lead to the same point, so there is a risk of collision.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "action to avoid collision",
		definition:
			"What you do to avoid a collision: act in good time and clearly, turn enough that the other vessel sees the change at once, and slow down or stop if needed.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "narrow channel",
		definition:
			"A narrow waterway in which you keep to the starboard side. Vessels under 20 m, sailing vessels and fishing vessels must not impede a ship that can safely sail only inside the channel.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "fairway",
		definition:
			"The route that large ships use. In a small boat keep well away from it, especially in fog.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "traffic separation scheme",
		aka: ["TSS"],
		definition:
			"Traffic lanes for large ships, like motorways. You sail in the direction of the lane and cross it on a course as close to a right angle as possible. Vessels under 20 m and sailing vessels must not impede ships.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "head-on situation",
		definition:
			"Two power-driven vessels meet bow to bow, or nearly so. Both turn to starboard and pass port side to port side. Neither has priority.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "crossing situation",
		definition:
			"The courses of two power-driven vessels cross. The one that sees the other on its starboard side gives way; the other keeps its course and speed.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "overtaking",
		definition:
			"You come up on another vessel from behind, from more than 22.5° abaft its beam. The overtaking vessel always gives way and does not cross ahead of the other vessel's bow.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "overtaking vessel",
		definition:
			"A vessel coming up on another from more than 22.5° abaft its beam. It always gives way, whether it is power-driven, a sailing vessel or anything else.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "give-way vessel",
		definition:
			"The vessel that must avoid the collision. It acts early and clearly: it turns, slows down or stops, and does not cross ahead of the other. In a crossing it usually turns to starboard and passes astern.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "stand-on vessel",
		definition:
			"The vessel that keeps its course and speed and watches the other. If the other does not give way, it gives five short blasts and may manoeuvre; when the other alone cannot avoid a collision, it must.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "priority",
		definition:
			"The position of the vessel that keeps its course and speed while the other gives way. It is no right to a collision: if the other does not give way, you must act too.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "windward side",
		definition:
			"The side of a sailing vessel the wind comes from, opposite the side with the mainsail. With the wind on the same side, the vessel closer to the wind gives way.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "leeward side",
		definition:
			"The side of a sailing vessel away from the wind, the one with the mainsail. With the wind on the same side, the vessel farther from the wind keeps its course and the closer one gives way.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "wind on the port side",
		aka: ["wind from the left"],
		definition:
			"A sailing vessel has the wind on its port side when its mainsail is on the starboard side. With the wind on different sides, it gives way to the one that has it on the starboard side.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "crossing ahead of the bow",
		aka: ["do not cut across the bow"],
		definition:
			"Passing in front of the other vessel's bow. A give-way or overtaking vessel must not do this: it passes astern of the other vessel.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "radar contact",
		definition:
			"A vessel you detect in fog by radar alone. If it is forward of the beam, do not turn to port unless you are overtaking it; if abeam or abaft the beam, do not turn towards it.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "navigating in fog",
		aka: ["navigating in restricted visibility", "no priority in fog"],
		definition:
			"When vessels cannot see each other, none has priority. Each goes at a safe speed suited to the visibility, has its engine ready and gives fog signals.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "steerage way",
		aka: ["minimum speed to keep steerage"],
		definition:
			"The lowest speed at which you can still steer the vessel. In fog you slow down to it when you hear a signal forward of the beam, and stop if necessary.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "order of priority",
		definition:
			"The ladder of who gives way to whom: not under command and restricted in ability to manoeuvre, fishing vessel, sailing vessel, power-driven vessel. A vessel gives way to those above it.",
		lesson: "redoslijed-prednosti",
	},
];

export default terms;
