import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "navigation light",
		aka: ["running light"],
		definition:
			"A light a vessel shows at night to tell others what it is and where it is going. It burns from sunset to sunrise, and by day when visibility is poor, for example in fog.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "masthead light",
		definition:
			"White light on the mast that shines ahead and to both sides, to just abaft the beam (225°). A power-driven vessel shows it; a sailing vessel under sail does not.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "sidelight",
		definition:
			"Green light on the starboard side and red on the port side, each covering 112.5° from ahead to just abaft the beam. If you see both together, the vessel is heading straight for you.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "sternlight",
		definition:
			"White light shining astern (135°). If it is the only light you see, you are looking at the vessel from behind: it is moving away from you or you are catching it up.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "towing light",
		definition:
			"Yellow light above the sternlight that shines astern (135°). It shows that the vessel is towing something.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "all-round light",
		definition:
			"Light that shines in every direction (360°), white, red, green or yellow. A vertical row of them shows what the vessel is doing.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "flashing light",
		definition:
			"Light that flashes 120 times a minute or more. A hovercraft running above the water shows a yellow flashing all-round light besides the lights of a power-driven vessel.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "tricolour lantern",
		definition:
			"One lantern at the masthead that combines the sidelights and the sternlight. A sailing vessel under 20 m may use it, and while it burns the separate sidelights and sternlight must be off.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "anchor light",
		definition:
			"White all-round light shown at the bow by a vessel at anchor. From 50 m a second, lower white one is shown at the stern. A vessel aground shows it together with two red lights.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "restricted visibility",
		aka: ["poor visibility"],
		definition:
			"Conditions in which vessels see each other poorly because of fog, heavy rain or snow. Lights are on and fog signals are given. While vessels cannot see each other, none has priority.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "underway",
		definition:
			"A vessel is underway when it is not at anchor, made fast to the shore or aground. It may be moving or lying still in the water.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "making way through the water",
		definition:
			"The vessel is actually moving through the water. Besides any special lights it then shows its ordinary lights, and in fog it gives a different signal than when it lies still.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "fishing vessel",
		definition:
			"A vessel fishing with gear that restricts its manoeuvring (trolling lines do not). At night red over white (a trawler green over white), by day two cones joined at the points. Power-driven and sailing vessels give way to it.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "trawler",
		definition:
			"A fishing vessel that tows a net. At night it shows green over white all-round lights.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "pilot vessel",
		definition:
			"A vessel on pilotage duty. At night it shows white over red all-round lights, by day it flies flag H.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "vessel not under command",
		aka: ["NUC"],
		definition:
			"A vessel that cannot manoeuvre or get out of the way because of a breakdown or similar event. At night it shows two red all-round lights one above the other, by day two balls. In fog: one prolonged, two short blasts.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "vessel restricted in ability to manoeuvre",
		aka: ["RAM"],
		definition:
			"A vessel that cannot turn as it wants because of the work it is doing. At night it shows red, white, red all-round lights, by day a ball, a diamond shape and a ball.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "vessel constrained by her draught",
		definition:
			"A vessel whose deep draught (how far it sits below the water) limits its room to turn. At night it shows three red all-round lights, by day a cylinder. Do not impede it.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "vessel engaged in mine clearance",
		definition:
			"A vessel that is clearing mines. At night it shows three green lights, by day three balls (masthead and one at each side). Do not come closer than 1000 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "vessel at anchor",
		definition:
			"A vessel lying at anchor. At night it shows a white all-round light, by day one black ball forward. In fog it rings its bell rapidly for about 5 seconds every minute.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "vessel aground",
		definition:
			"A vessel that has run onto the bottom. At night it shows anchor lights and two red all-round lights, by day three balls. In fog it gives three strokes of the bell, ringing, then three strokes.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "vessel engaged in diving operations",
		definition:
			"A vessel engaged in diving work. It shows a rigid flag A at least 1 m high, and it must do so even if it is shorter than 12 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "flag A",
		aka: ["diver's flag"],
		definition:
			"White and blue signal flag that shows divers are in the water. A vessel busy with diving work flies it. Keep at least 50 m away from flag A or from a diver's marker buoy.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "flag H",
		definition:
			'White and red signal flag that a pilot vessel flies by day. In the International Code of Signals it means "I have a pilot on board".',
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "diver's marker buoy",
		aka: ["diver's marker"],
		definition:
			"Yellow or orange buoy, at least 30 cm across, that a diver tows on the surface and that shows where the diver is. A dive site is marked with an orange or red buoy. When you see them, slow down and pass in a wide arc, at least 50 m away.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "ball",
		definition:
			"Round black day shape. One ball means at anchor, two not under command, three aground; a mine-clearing vessel also shows three.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "cone (day shape)",
		definition:
			"A black cone used as a day shape. With the point down it shows a sailing vessel that is also running its engine.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "cylinder (day shape)",
		definition:
			"A black cylinder used as a day shape. A vessel constrained by her draught shows it.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "diamond shape",
		aka: ["double cone"],
		definition:
			"Black day shape of two cones joined base to base. A vessel restricted in ability to manoeuvre shows it between two balls; a tug and its tow show it when the tow is longer than 200 m.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "hourglass",
		aka: ["two cones apex to apex"],
		definition:
			"Two black cones joined at their points, one above the other. It is the day shape of a vessel that is fishing, whatever its length.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "day shape",
		definition:
			"Black shape (ball, cone, cylinder or diamond shape) that a vessel hoists by day, usually on the mast, in place of its special lights. It tells you what the vessel is doing.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "hovercraft",
		definition:
			"A vessel carried on a cushion of air. When it runs above the water without displacing it, it shows a yellow flashing all-round light besides the lights of a power-driven vessel.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "minimum range of lights",
		definition:
			"The least distance in nautical miles at which a light must be visible. A bigger vessel has a longer range: the masthead light is 2 NM under 12 m and 6 NM from 50 m.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "short blast",
		definition:
			"Sound of the whistle that lasts about 1 second, while a prolonged blast lasts 4 to 6 seconds.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "prolonged blast",
		aka: ["long blast"],
		definition:
			"Sound of the whistle that lasts 4 to 6 seconds. It is the same length when manoeuvring and in fog.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "ship's whistle",
		aka: ["whistle", "siren"],
		definition:
			"Device a vessel uses to give sound signals. A vessel of 12 m or more must have one; from 20 m it also needs a bell, and from 100 m a gong.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "bell",
		definition:
			"Ship's bell used for fog signals. A vessel of 20 m or more must have one; vessels at anchor and aground announce themselves with it.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "gong",
		definition:
			"Metal sound device next to the bell. A vessel of 100 m or more must have one, and at anchor in fog it is sounded at the stern.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "one short blast",
		definition:
			'Means "I am altering my course to starboard". A power-driven vessel gives it when vessels can see each other.',
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "two short blasts",
		definition:
			'Mean "I am altering my course to port". A power-driven vessel gives them when vessels can see each other.',
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "three short blasts",
		definition:
			'Mean "I am operating astern propulsion". A power-driven vessel gives them when vessels can see each other.',
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "five short blasts",
		aka: ["5 short blasts"],
		definition:
			'Warning (five or more short, rapid blasts): "I do not understand your intention, take care". You also give them when a vessel that should give way does not.',
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "one prolonged blast at a bend",
		aka: ["1 prolonged"],
		definition:
			"Signal you give when you near a bend or headland that hides other vessels from you. A vessel on the other side answers with one prolonged blast too.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "two prolonged and one short blast",
		aka: ["2 prolonged and 1 short"],
		definition:
			"Overtaking in a narrow channel: the vessel behind asks to pass on the starboard side of the vessel ahead.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "two prolonged and two short blasts",
		aka: ["2 prolonged and 2 short"],
		definition:
			"Overtaking in a narrow channel: the vessel behind asks to pass on the port side of the vessel ahead.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "prolonged, short, prolonged, short blast",
		aka: ["agreement to overtake"],
		definition:
			'Answer of the vessel ahead: "I agree to be overtaken". Without this agreement you do not overtake in a narrow channel.',
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "fog signals",
		aka: ["sound signals in restricted visibility"],
		definition:
			"Signals with which vessels announce themselves when they cannot see each other. They repeat at intervals of no more than 2 minutes; vessels at anchor and aground ring at least once a minute.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "one prolonged blast in fog",
		definition:
			"Given by a power-driven vessel that is making way through the water. It repeats at intervals of no more than 2 minutes.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "two prolonged blasts in fog",
		definition:
			"Given by a power-driven vessel that is underway but lies still. It repeats at intervals of no more than 2 minutes.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "one prolonged and two short blasts",
		definition:
			"In fog this is given by a sailing vessel, a fishing vessel, a tug, and a vessel not under command, restricted in ability to manoeuvre or constrained by her draught.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "rapid ringing of the bell",
		definition:
			"Ringing the bell quickly for about 5 seconds every minute. This is how a vessel at anchor announces itself in fog; from 100 m it also sounds a gong at the stern.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "three strokes of the bell",
		definition:
			"Three separate strokes of the bell before and after the rapid ringing. This is how a vessel aground announces itself in fog.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["three short, three long, three short"],
		definition:
			"Distress signal by light or sound: three short, three long, three short (... --- ...). Give it only when lives are in serious danger.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "continuous sounding",
		definition:
			"Distress signal: a sound that does not stop, from a siren or any other sound device.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "gunshots a minute apart",
		definition:
			"Distress signal: shots fired about one minute apart. Give it only when lives are in serious danger.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "red parachute rocket",
		aka: ["red rocket"],
		definition:
			"Distress signal: a rocket that climbs high and drifts down slowly on a parachute, burning red.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "red hand flare",
		definition:
			"Distress signal: a red light that you hold in your hand and that burns brightly.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "orange smoke",
		definition:
			"Distress signal: orange smoke from a smoke canister. Give it only when lives are in serious danger.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "raising and lowering outstretched arms",
		definition:
			"Distress signal that needs no equipment: slowly and repeatedly raising and lowering your outstretched arms.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "square flag with a ball",
		definition:
			"Distress signal from COLREG: a square flag with a ball, or anything that looks like a ball, above or below it.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "fire on the boat",
		aka: ["flames on the vessel"],
		definition:
			"Distress signal: a fire on the boat that gives thick smoke. Never use petrol for it, because it explodes.",
		lesson: "signali-pogibelji",
	},
];

export default terms;
