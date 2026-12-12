import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Boat types and construction",
		summary:
			"Pasara, gajeta, leut and others: how to recognise them and what they are built from.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Boats (brodice) can be divided in several ways:\n\n- by **purpose**: personal (osobne), commercial (gospodarske), public (javne);\n- by **propulsion**: oars, sails, engine;\n- by **hull shape**: displacement hulls (they move through the water), planing hulls (they rise up and skim over the surface), catamarans;\n- by **type**, which is where our traditional boats come in.",
			},
			{
				type: "table",
				level: "B",
				caption: "Traditional boat types",
				columns: ["Type", "How to recognise it"],
				rows: [
					[
						"Pasara",
						"flat, cut-off stern (krma), the transom (zrcalo); pointed bow (pramac); a common boat for day trips",
					],
					[
						"Gajeta",
						"pointed bow and pointed stern, wide and stable; a fishing boat",
					],
					["Guc", "similar to the gajeta, but narrower"],
					[
						"Leut",
						"pointed bow and stern, with a prominent beak (rilo) at the bow",
					],
					["Batana", "flat bottom and flat stern; a small fishing boat"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Boat types: tap a type and compare the hull from the side and from above",
				props: { type: "gajeta" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Besides these there are **planing boats**, **personal watercraft (skuteri)** and **sailing boats**.\n\n**Materials:** most often **fibreglass** and **wood**. Smaller boats are made of **rubber** (inflatable boats, often with a rigid floor and air tubes, called tubusi), and there are also aluminium, steel and waterproof plywood.\n\nWooden boats can have planks laid edge to edge or overlapping, and inflatable ones are glued.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"The pasara has a transom, a flat cut-off stern.",
					"The gajeta and the leut have a pointed bow and stern.",
					"The batana has a flat bottom.",
					"The most common materials: fibreglass and wood.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-001" },
		],
		cheatSheet: [
			"Pasara: transom at the stern.",
			"Gajeta: pointed bow and stern, wide.",
			"Guc: a narrower gajeta; leut: prominent beak at the bow.",
			"Batana: flat bottom, flat stern.",
			"Materials: fibreglass, wood, rubber, aluminium.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Dimensions and stability",
		summary:
			"Length, breadth, height and draught, and why a boat must not be loaded wrongly.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Main dimensions",
				columns: ["Dimension", "What it measures"],
				rows: [
					[
						"Hull length",
						"from the foremost point of the bow to the aftermost point of the stern of the hull, not including the rudder, bowsprit and stern platforms",
					],
					["Breadth", "the greatest distance between the sides"],
					["Height", "from the keel to the deck or the edge of the side"],
					[
						"Draught (gaz)",
						"from the keel to the waterline, how deep the boat sits in the water",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "Length, breadth, height and draught on a boat",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Stability** is the ability of a boat (brodica) to right itself when a wave, the wind or a sudden turn heels it over.\n\nThe biggest enemy of a small boat's stability is **people who gather on one side** or all stand up at once. The same goes for cargo that slides.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"How to load:\n\n- spread the load evenly along the length and across the breadth;\n- **heavier items low**, lighter ones higher up;\n- secure the load so that it cannot shift;\n- do not carry more people or cargo than the boat registration certificate (upisni list) allows.\n\nCommercial boats have a **load waterline** drawn on both sides. If it is under water, the boat is overloaded.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Sailing heeled over to one side, or with the bow too deep in the water or raised too high, is dangerous, uncomfortable and uses more fuel. Before you set out, arrange the people so that the boat sits level.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Draught is the distance from the keel to the waterline.",
					"Heavier items go low and in the middle.",
					"On a small boat, the most dangerous thing is people all on one side.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-005" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-007" },
		],
		cheatSheet: [
			"Dimensions: length, breadth, height, draught.",
			"Stability: the boat rights itself on its own.",
			"Load low, evenly, secured.",
			"Commercial boats: load waterline on both sides.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Ropes and looking after them",
		summary:
			"What ropes are made of, how to look after them and when to throw them away.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"On a boat (brodica) you use ropes to moor, anchor, tow and rescue. Today almost all ropes are made of **synthetic fibres**: they are strong, do not rot and do not soak up much water. Many also float, so they do not end up in the propeller.\n\n**Steel wire rope** is seen on fishing and cargo boats and on sailing boats. Ropes made of plant fibres are rare today because they rot.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"How to look after a rope:\n\n- keep it out of the **sun**, because UV rays weaken the fibres;\n- rinse it and dry it before storing;\n- do not drag it over sharp edges;\n- coil it in a circle so that it does not tangle.\n\nWhen you see **broken strands**, a worn section or a hard, cracked spot, replace the rope.",
			},
			{
				type: "remember",
				level: "common",
				title: "Remember",
				items: [
					"Ropes today are made of synthetic fibres.",
					"Sun and chafing are a rope's main enemies.",
					"Broken strands mean: replace the rope.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"Synthetic ropes: strong, do not rot.",
			"Steel wire rope: fishing and cargo boats and sailing boats.",
			"Keep away from sun and sharp edges.",
			"Broken strands: replace the rope straight away.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "Knots you need to know",
		summary:
			"Bowline, reef knot, sheet bend, clove hitch, anchor bend and figure-of-eight: how to tie them and what they are for.",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"At the exam you will probably tie one or two knots, most often the **bowline (pašnjak)**. A good seaman's knot holds under load and is easy to untie once you take the load off.\n\nTwo names you will hear: the **free end** is the end of the rope you tie with, and the **standing part** is the rest of the rope.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Bowline step by step",
				props: { knot: "pasnjak" },
			},
			{
				type: "example",
				level: "common",
				title: "Bowline in four steps",
				markdown:
					'1. On the standing part make a small loop (the "hole"). The part towards the free end lies over the standing part.\n2. Pass the free end up through the hole from below.\n3. Take the end behind the standing part.\n4. Bring the end back down through the same hole and pull tight.\n\nA memory aid: the rabbit comes out of the hole, goes round the tree and goes back into the hole.',
			},
			{
				type: "table",
				level: "common",
				caption: "Which knot for what",
				columns: ["Knot", "What it is for"],
				rows: [
					[
						"Bowline",
						"a firm loop at the end of a rope that does not tighten; for mooring to a bitt, for rescuing a person",
					],
					["Reef knot (muški uzao)", "joins two ropes of the same thickness"],
					[
						"Sheet bend (zastavni uzao)",
						"joins two ropes of different thickness, or a rope to the loop of a flag",
					],
					[
						"Clove hitch (vrzni uzao)",
						"a quick tie to a post, a rail or a bitt; hanging fenders",
					],
					[
						"Anchor bend (sidreni uzao)",
						"tying a rope to the ring (eye) of the anchor or to the shackle of the anchor chain",
					],
					[
						"Figure-of-eight (osmica)",
						"a thickening at the end so that the rope does not slip through a block or a hole",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Compare: reef knot, sheet bend and clove hitch",
				props: { knot: "muski", compare: ["muski", "zastavni", "vrzni"] },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					'You tie the reef knot like this: right end over the left, then left over the right. If both times you cross the same end over the same side, you get a "granny knot" that slips easily. The clove hitch can slip when the load keeps changing, so for a longer mooring secure it with another half hitch.',
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Sheet bend step by step: you make the loop on the thicker rope, and the thinner one goes round it",
				props: { knot: "zastavni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Clove hitch step by step",
				props: { knot: "vrzni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Figure-of-eight step by step",
				props: { knot: "osmica" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Anchor bend step by step: it holds even when the rope keeps pulling and slackening",
				props: { knot: "sidreni" },
			},
			{
				type: "example",
				level: "common",
				title: "Anchor bend in four steps",
				markdown:
					"1. Pass the free end **twice** through the anchor ring or the shackle of the chain. Leave the second turn slightly loose.\n2. Take the end over the standing part and pass it **under both turns**. This is the first half hitch.\n3. Take the end round the standing part once more and pass it through the loop you have just made. This is the second half hitch.\n4. Pull tight and seize the end to the standing part with thin cord, because you do not untie the anchor every day.\n\nPractise the knot on a real rope until the movements are in your hands.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"The most commonly asked are the reef knot, bowline, clove hitch and sheet bend. Alongside them, practise the figure-of-eight, the buoy knot (plutačni uzao, for the ring of a buoy), the anchor bend and the rolling hitch (štipni uzao).",
			},
			{
				type: "remember",
				level: "common",
				title: "Remember",
				items: [
					"Bowline: a loop that does not tighten.",
					"Reef knot: two equal ropes. Sheet bend: two different ropes.",
					"Clove hitch: quickly onto a post or a fender. Anchor bend: rope to the anchor.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-010",
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-012",
			},
		],
		cheatSheet: [
			"Bowline: a fixed loop, the key exam knot.",
			"Reef knot: two ropes of the same thickness.",
			"Sheet bend: two ropes of different thickness.",
			"Clove hitch: quick tie to a post or a fender.",
			"Anchor bend: two turns through the anchor ring, two half hitches, end seized.",
			"Figure-of-eight: the end cannot slip through.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "Forces on the boat, propeller and rudder",
		summary:
			"What pushes your boat around and how the propeller swings the stern when you go astern.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"When you manoeuvre, two kinds of forces act on the boat (brodica):\n\n- **external**: wind, current, waves and shallow water;\n- **internal**, which you control: propeller, rudder (kormilo), anchor and ropes.\n\nA good skipper uses the external forces when they help and reduces them when they get in the way.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **rudder** works because water flows over it. When you go ahead, the propeller's stream hits the rudder and the boat responds well. When you go **astern** (backwards), the rudder barely works at all.\n\nA conventional rudder turns to about 35 degrees on each side.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Propeller walk (izboj krme).** A propeller that turns clockwise (to the right) when you go ahead is called **right-handed**. When you go astern with it, the stern swings to **port (lijevi bok)**, to the left. A left-handed propeller swings the stern to starboard (desni bok).\n\nThat is why with a right-handed propeller it is easier to berth **port side to**: a short burst astern at the end stops the boat and pulls the stern towards the shore.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption:
					"Change the propeller and the gear and watch where the stern goes.",
				props: { propeller: "desnokretni", gear: "krmom" },
			},
			{
				type: "example",
				level: "B",
				title: "Two engines",
				markdown:
					"A boat with two propellers usually has propellers that turn outwards, so the walk cancels out. To turn on the spot to port: **starboard engine ahead, port engine astern**. To starboard, the other way round.\n\nSome boats also have a **bow thruster**, a small propeller in the bow that pushes the bow left or right.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"External forces: wind, current, waves, shallow water.",
					"Going astern: the rudder works poorly.",
					"A right-handed propeller swings the stern to port when going astern, so you berth port side to.",
					"Turning to starboard with two engines: port ahead, starboard astern.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-015" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-016" },
		],
		cheatSheet: [
			"External forces: wind, current, waves, shallow water.",
			"Internal forces: propeller, rudder, anchor, ropes.",
			"Right-handed propeller astern: the stern goes to port.",
			"Easier berthing: on the side opposite to the way the propeller turns.",
			"Two propellers, turn to starboard: port ahead, starboard astern.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Berthing and mooring",
		summary:
			"How to prepare, approach the shore and moor the boat with three lines or stern-to.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Prepare everything in good time before berthing: hang the **fenders** on the side you are berthing on, lay the ropes ready at the bow (pramac) and the stern (krma), and tell the crew who does what. Nobody jumps ashore until the boat (brodica) has stopped.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Approach **slowly**, with little throttle, because you can always correct a slow approach but not a fast one. Whenever you can, approach **bow into the wind** or current: that way it is easier to hold your position and you stay in control.\n\nIf the wind blows strongly off the shore or onto the shore and you cannot approach safely, turn round on the anchor and berth stern first.",
			},
			{
				type: "table",
				level: "B",
				caption: "Lines for an alongside berth",
				columns: ["Line", "What it is for"],
				rows: [
					["Bow line (pramčani konop)", "holds the bow against the shore"],
					["Stern line (krmeni konop)", "holds the stern against the shore"],
					[
						"Spring line (špring)",
						"stops the boat sliding forwards or backwards along the shore",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A boat can be moored:\n\n- **alongside (vez bokom)**, side-on to the shore or to another vessel;\n- **stern-to (četverovez)**: the stern tied to the shore, and the bow on the anchor or on a mooring buoy (mooring). That way more vessels fit along the same shore, and it is the most common berth in our harbours and marinas.\n\nWhen leaving, use the engine, the rudder and the ropes together. For example, with a spring line you can swing the bow or the stern away from the shore.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption: "Switch between an alongside berth and a stern-to berth.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Prepare fenders and ropes before the approach.",
					"Approach slowly, bow into the wind if possible.",
					"Alongside berth: bow line, stern line and spring line.",
					"Stern-to: stern to the shore, bow on the anchor or a mooring buoy.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-018" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-019" },
		],
		cheatSheet: [
			"Fenders and ropes ready before the approach.",
			"Approach slowly, bow into the wind or current.",
			"Three lines: bow, stern, spring.",
			"Stern-to: stern to shore, bow on anchor or mooring.",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Anchoring",
		summary:
			"Where to anchor, how heavy an anchor you need, how much chain to let out and how to check that the anchor holds.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"An anchor (sidro) has to do three things: **dig in well**, **hold well** and **come up easily**.\n\nThat is why the seabed matters:\n\n- **mud and sand**: best, the anchor digs in nicely;\n- **gravel**: holds less well, good only in calm weather;\n- **rock**: worst, the anchor does not hold or gets stuck.\n\nYou can see the type of seabed on the nautical chart (the letters M, P, Š and K, for mulj, pijesak, šljunak and kamen).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**How much chain or rope?** In good weather let out **3 to 4 times** the depth. When it is blowing, when you expect wind or when you stay overnight, let out even more.\n\nExample: a depth of 5 m means 15 to 20 m of chain.\n\nThink also of the **swinging circle**: the boat swings round the anchor in a circle whose radius is the distance from the anchor to the stern. No other vessels or shallows may be inside that circle.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Move the depth and see how much chain you need and how the boat swings around the anchor.",
				props: { depth: 5 },
			},
			{
				type: "example",
				level: "B",
				title: "Anchoring procedure",
				markdown:
					"1. On the chart check the seabed, the depth and the prohibited areas (cables, pipelines).\n2. Slowly approach the anchoring point **into the wind or current** (bow towards them).\n3. Stop the boat and **lower** the anchor, do not throw it.\n4. Let the wind push you back and pay out the chain.\n5. Gently go astern to dig the anchor in.\n6. Remember two points on the shore and check from time to time that you are not moving.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Do not anchor over **cables and pipelines** (see the lesson Chart symbols), in fairways or in places where anchoring is prohibited. A boat is normally anchored with one anchor, so that the chains do not tangle.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Well-known anchor types are the **Danforth** (flat, with two wide arms, good in sand and mud), the **Hall** (movable arms, for larger ships) and the **grapnel** (four arms, for small boats).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Minimum anchor mass by hull length (Pravilnik NN 13/20, the Ordinance on Boats, Small Craft and Yachts, Table 4.1.1-1)",
				columns: ["Hull length", "Main anchor", "Auxiliary anchor"],
				rows: [
					["3 m", "5 kg", "3 kg"],
					["4 m", "6 kg", "3 kg"],
					["5 m", "7 kg", "4 kg"],
					["6 m", "8 kg", "4 kg"],
					["7 m", "9 kg", "4 kg"],
					["8 m", "10 kg", "5 kg"],
					["9 m", "11 kg", "5 kg"],
					["10 m", "13 kg", "6 kg"],
					["11 m", "15 kg", "7 kg"],
					["12 m", "18 kg", "9 kg"],
					["13 m", "21 kg", "10 kg"],
					["14 m", "24 kg", "12 kg"],
					["15 m", "27 kg", "13 kg"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The table applies to modern anchors with increased holding power. For a **traditional anchor** (for example one with a stock) the mass must be **25% greater**. The rule is based on temporarily holding the boat at anchor **in a harbour or sheltered anchorage**, not on riding out bad weather far from the shore.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Larger ratios of 5 to 7 times are not an exam number. Anchor mass does not follow the rule "one kilogram per metre of length", but the table in the Pravilnik (NN 13/20).\n\nSand holds well only in stable, calm weather.',
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Best seabed: mud and sand. Worst: rock.",
					"Chain: 3 to 4 times the depth, more in wind.",
					"Anchor mass by the Pravilnik: for 7 m, main 9 kg, auxiliary 4 kg.",
					"Approach into the wind or current, lower the anchor, then go astern.",
					"Never over cables and pipelines.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-022" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-023" },
		],
		cheatSheet: [
			"Seabed: mud and sand best, rock worst.",
			"Chain 3 to 4 times the depth, more when it blows.",
			"Anchor mass: table in the Pravilnik NN 13/20 (7 m: 9 kg), traditional anchor +25%.",
			"Swinging circle: radius from the anchor to the stern.",
			"Approach bow into the wind or current, lower the anchor.",
			"Prohibited over cables and pipelines.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Sailing in waves and bad weather",
		summary:
			"How to position the boat to the waves, how to enter a harbour with a beam sea and what to do before bad weather catches you.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The best storm is the one you wait out in harbour. Before setting out, check the forecast, and when you see signs of the bora (bura, a cold, gusty north-easterly wind from the land) or a nevera, look for shelter at once.\n\nIf bad weather catches you anyway:\n\n- everyone puts on **lifejackets**;\n- stow and secure everything that can move;\n- close the openings and hatches;\n- **reduce speed**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**How to meet the waves?** Take waves and wind **on the bow (pramac), at a small angle** (up to about 30 degrees to the left or right of the bow). Also adjust the speed so that the bow does not slam hard into every wave.\n\n**Avoid waves on the beam (bok).** A beam sea most easily heels and capsizes a small boat. When the waves come from astern, take care that they do not turn you broadside to the waves.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Turn the wave to the bow, the side and the stern and see what the lesson says about each.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Entering a harbour or marina with a beam sea.** Even then, do not let the wind and waves hit the side. If the entrance is at an angle to the waves, do not go straight but **zigzag** (in Croatian "bordižanje"), so that you always take the waves at a slant.\n\nEnter and leave the harbour at the **lowest safe speed** and watch for ropes floating around other vessels and buoys, because they can wind round the propeller.\n\nIf you lose your engine, a **sea anchor** (a canvas "parachute" thrown from the bow) keeps the bow towards the waves and slows the drift.',
			},
			{
				type: "example",
				level: "B",
				title: "Practical tip (not exam material)",
				markdown:
					"Experienced boaters advise: prepare fenders and ropes **before** the entrance, not in it. Wait for a lull between sets of bigger waves and enter then. Keep enough speed for the boat to answer the rudder.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					'Do not try to "ride out" the bora on open water, but head for the nearest sheltered bay or harbour (see the lesson Bura and jugo).',
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"Waves on the bow at a small angle, reduced speed.",
					"A wave on the beam is the most dangerous.",
					"Lifejackets on, load secured, openings closed.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-027" },
		],
		cheatSheet: [
			"Before setting out: the forecast.",
			"Waves on the bow at a small angle, with reduced speed.",
			"Avoid waves on the beam.",
			"Entering a harbour with a beam sea: zigzag, lowest safe speed.",
			"At signs of the bora, go to shelter at once.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Person overboard",
		summary:
			"What to do in the first few seconds when someone falls off the boat and how to get them out safely.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"When a person falls overboard (čovjek u moru), the biggest danger in the first seconds is the **propeller**. That is why the first move is always the same: you must turn the stern (krma) away from the person, so that the propeller does not catch them. The first step of the sequence says how.",
			},
			{
				type: "example",
				level: "B",
				title: "Sequence",
				markdown:
					'1. Put the helm (kormilo) over at once, all the way to the side the person fell, and shout "Person overboard!".\n2. **Throw a lifebuoy** or anything that floats.\n3. One person **only watches and points** with an arm to where the person is in the water and never takes their eyes off them.\n4. Mark the position (the MOB button on the GPS, if you have one).\n5. Reduce speed and **return in a circle** to the place where they fell. This is an ordinary turn.\n6. Approach slowly, if possible with the bow into the wind and waves, so that the person ends up alongside next to you.\n7. Before you reach them, **switch off the engine or put it in neutral**, so that the propeller cannot injure them.',
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Go through the steps and see how the boat returns in a circle to the person in the water.",
				props: { side: "desno" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"If you lose sight of the person or cannot get them out, call for help at once: **MAYDAY on VHF channel 16** or call **195** (MRCC Rijeka, the maritime rescue coordination centre). The harbour master's office (kapetanija) takes over the search.\n\nLarge ships do a **Williamson turn** instead of an ordinary turn, because they need a lot of room to get back onto their track.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Never go astern towards a person in the water. Pull them out from the side or over the stern steps.",
			},
			{
				type: "remember",
				level: "B",
				title: "Remember",
				items: [
					"First the helm to the side of the fall, so that the propeller does not catch the person.",
					"Throw a lifebuoy and never take your eyes off the person.",
					"Return in a circle, approach slowly, switch the engine off before pulling them out.",
					"If you cannot find them: MAYDAY on channel 16 or 195.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-028" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-030" },
		],
		cheatSheet: [
			"Helm to the side of the fall at once.",
			"Throw a lifebuoy, one person keeps pointing at the person in the water.",
			"Ordinary turn: reduce speed, return in a circle.",
			"Engine in neutral or off before pulling them out.",
			"Person lost from sight: MAYDAY on channel 16 or 195.",
		],
		source: "original",
	},
];

export default lessons;
