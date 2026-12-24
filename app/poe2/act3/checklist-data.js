// Stops follow the story through the present and past. Side zones point back to the route they branch from.
export const actThree = [
  {
    id: 'sandswept-marsh',
    name: 'Sandswept Marsh',
    area: 'Level 33',
    route: [
      { id: 'ziggurat-exit', text: 'Speak to the Hooded One, cross the marsh, and enter Ziggurat Encampment.' },
    ],
    finds: [
      { id: 'orok-campfire', text: 'Open the basket near the Orok Campfire.', reward: 'Lesser Jeweller’s Orb' },
      { id: 'hanging-tree', text: 'Check the corpses at the Hanging Tree for magic rings.' },
      { id: 'rootdredge', text: 'Defeat Rootdredge if you want another Uncut Skill Gem.' },
    ],
  },
  {
    id: 'ziggurat-encampment',
    name: 'Ziggurat Encampment',
    area: 'Town',
    route: [
      { id: 'ziggurat-intro', text: 'Speak to Alva, Oswald, and the Hooded One. Take the upper exit to Jungle Ruins.' },
    ],
  },
  {
    id: 'jungle-ruins',
    name: 'Jungle Ruins',
    area: 'Level 34',
    route: [
      { id: 'infested-barrens-exit', text: 'Activate the waypoint and find the exit to Infested Barrens. You’ll come back here to open the Matlan Waterways.' },
    ],
    upgrades: [
      { id: 'silverfist', text: 'Defeat Mighty Silverfist at the Temple Ruins and use the Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
    finds: [
      { id: 'jungle-grave', text: 'Search the Jungle Grave and summon Servi to choose a rare belt.' },
      { id: 'jungle-ruins-beacon', text: 'Clear and activate the Vaal Beacon if you’re collecting crystals for the Vaal Ruins.' },
    ],
  },
  {
    id: 'venom-crypts',
    name: 'The Venom Crypts',
    area: 'Level 35 · From Jungle Ruins',
    returnToStopId: 'jungle-ruins',
    upgrades: [
      { id: 'venom-draught', text: 'Enter the crypts near the Jungle Ruins waypoint. Take the Orok Poison to Servi in town, then choose and drink a Venom Draught for stun threshold, elemental ailment threshold, or mana regeneration.', reward: 'Venom Draught choice' },
    ],
    finds: [
      { id: 'venom-crypts-beacon', text: 'Clear and activate the Vaal Beacon for an Energised Crystal.' },
    ],
  },
  {
    id: 'infested-barrens',
    name: 'Infested Barrens',
    area: 'Level 35',
    route: [
      { id: 'chimeral-wetlands-exit', text: 'Activate the waypoint and speak to Alva when prompted. Take the exit to Chimeral Wetlands.' },
    ],
    finds: [
      { id: 'barrens-camp', text: 'Check the chest and vendor if you pass the Troubled Camp.' },
      { id: 'infested-barrens-beacon', text: 'Clear and activate the Vaal Beacon for an Energised Crystal.' },
    ],
  },
  {
    id: 'mystic-refuge',
    name: 'Mystic Refuge',
    area: 'Level 35 · From Infested Barrens',
    returnToStopId: 'infested-barrens',
    finds: [
      { id: 'scrying-pool', text: 'Find the Scrying Pool inside Mystic Refuge, then return to Infested Barrens.' },
    ],
  },
  {
    id: 'chimeral-wetlands',
    name: 'Chimeral Wetlands',
    area: 'Level 36',
    route: [
      { id: 'xyclucian', text: 'Defeat Xyclucian, the Chimera, near the path to Jiquani’s Machinarium.' },
      { id: 'machinarium-exit', text: 'Follow the path past the Chimera to Jiquani’s Machinarium and activate the waypoint inside.' },
    ],
    upgrades: [
      { id: 'chimeral-ultimatum', text: 'Pick up the Chimeral Inscribed Ultimatum before leaving the Wetlands. Keep it for the Trial of Chaos when you’re ready to return.', reward: 'Ascendancy Trial Unlock' },
    ],
    finds: [
      { id: 'ravaged-camp', text: 'Check the Ravaged Camp chest for a rare item.' },
      { id: 'toxic-bloom', text: 'Defeat the rare monster at Toxic Bloom for a magic amulet.' },
      { id: 'chimeral-wetlands-beacon', text: 'Clear and activate the Vaal Beacon for an Energised Crystal.' },
    ],
  },
  {
    id: 'jiquanis-machinarium',
    name: 'Jiquani’s Machinarium',
    area: 'Level 37',
    route: [
      { id: 'machinarium-first-door', text: 'Speak to Alva and find a Small Soul Core to open the first door.' },
      { id: 'jiquanis-sanctum-exit', text: 'Find another Small Soul Core and use it to open Jiquani’s Sanctum.' },
    ],
    upgrades: [
      { id: 'blackjaw', text: 'Use an extra Small Soul Core to open Blackjaw’s chamber. Defeat Blackjaw, the Remnant, and use the Flame Core.', reward: '+10% Fire Resistance' },
    ],
    finds: [
      { id: 'machinarium-treasure', text: 'Use a spare Small Soul Core on the optional treasure room if you find it.' },
    ],
  },
  {
    id: 'jiquanis-sanctum',
    name: 'Jiquani’s Sanctum',
    area: 'Level 38',
    route: [
      { id: 'sanctum-generators', text: 'Summon Alva, then find two Medium Soul Cores and use them to power both generators.' },
      { id: 'large-soul-core', text: 'Return to Alva and interact with the Large Soul Core. Defeat Zicoatl, Warden of the Core, and take the core.' },
    ],
    finds: [
      { id: 'paquates-mechanism', text: 'Find Paquate’s Mechanism if you want to corrupt an item. The result can be harmful and can’t be undone.' },
      { id: 'jiquanis-sanctum-beacon', text: 'Clear and activate the Vaal Beacon for an Energised Crystal.' },
    ],
  },
  {
    id: 'temple-of-chaos',
    name: 'The Temple of Chaos',
    area: 'Level 38 · From Chimeral Wetlands',
    returnToStopId: 'chimeral-wetlands',
    upgrades: [
      { id: 'travel-to-chaos', text: 'When you’re ready for the trial, use the waypoint to return to Chimeral Wetlands. Take the side exit to the Temple of Chaos and activate its waypoint.' },
      { id: 'chaos-ascendancy', text: 'Place the Chimeral Inscribed Ultimatum in the Temple Offering. Clear the four rounds and use the Altar of Ascendancy. This can grant your first pair of points, or your second pair if you already completed Act 2’s trial.', reward: '+2 Ascendancy Points' },
    ],
  },
  {
    id: 'jungle-ruins-return',
    name: 'Jungle Ruins',
    visit: 'Stone Altar',
    area: 'Return from Jiquani’s Sanctum',
    route: [
      { id: 'matlan-waterways-exit', text: 'Use the waypoint to return to Jungle Ruins. Place the Large Soul Core in the Stone Altar and enter the Matlan Waterways.' },
    ],
  },
  {
    id: 'matlan-waterways',
    name: 'The Matlan Waterways',
    area: 'Level 39',
    route: [
      { id: 'drain-waterways', text: 'Follow the canals and step on the pressure plates along the way. Pull the final Canal Lever to drain the water around the Ziggurat.' },
    ],
    finds: [
      { id: 'narags-hut', text: 'Defeat Narag of the Vile Word at Narag’s Hut for a rare weapon.' },
      { id: 'matlan-waterways-beacon', text: 'Clear and activate the Vaal Beacon. With all six crystals, you can open the portal to the Vaal Ruins.' },
    ],
  },
  {
    id: 'azak-bog',
    name: 'The Azak Bog',
    area: 'Level 40 · From the Matlan Waterways',
    returnToStopId: 'matlan-waterways',
    upgrades: [
      { id: 'ignagduk', text: 'Take the side exit from the Matlan Waterways. Summon Servi, defeat Ignagduk, the Bog Witch, and use the Gemrot Skull.', reward: '+30 Spirit' },
    ],
    finds: [
      { id: 'flameskin-ritual', text: 'Interact with the effigies at the Flameskin Ritual before the boss for temporary fire resistance.' },
      { id: 'ignagduks-spear', text: 'Take Ignagduk’s Ghastly Spear to Servi for a charm reward.' },
    ],
  },
  {
    id: 'ziggurat-drained',
    name: 'Ziggurat Encampment',
    visit: 'Lower stairs',
    area: 'Return after draining the Waterways',
    route: [
      { id: 'drowned-city-exit', text: 'Return to town and go down the southwestern stairs. Speak to Alva at the base of the Ziggurat and enter the Drowned City.' },
    ],
  },
  {
    id: 'drowned-city',
    name: 'The Drowned City',
    area: 'Level 40',
    route: [
      { id: 'apex-of-filth-exit', text: 'Activate the waypoint and find the exit to Apex of Filth.' },
    ],
    finds: [
      { id: 'drowned-city-cellars', text: 'Explore the underground cellars if you pass them and want extra gold or loot.' },
    ],
  },
  {
    id: 'molten-vault',
    name: 'The Molten Vault',
    area: 'Level 41 · From the Drowned City',
    returnToStopId: 'drowned-city',
    bonuses: [
      { id: 'mektul', text: 'Follow the channel of molten gold to the Sluice Gate Lever. Defeat Mektul, the Forgemaster, and bring the Hammer of Kamasa to Oswald.', reward: 'Forgemaster’s Bench' },
    ],
  },
  {
    id: 'apex-of-filth',
    name: 'Apex of Filth',
    area: 'Level 41',
    route: [
      { id: 'queen-of-filth', text: 'Defeat the Queen of Filth and pick up the Temple Door Idol.' },
      { id: 'temple-of-kopec-exit', text: 'Return to Alva at the Ziggurat Encampment. Place the idol in the door and enter the Temple of Kopec.' },
    ],
    finds: [
      { id: 'cauldron-keeper', text: 'Bring a red, green, and blue mushroom to the Cauldron Keeper for life and mana flasks.' },
    ],
  },
  {
    id: 'temple-of-kopec',
    name: 'Temple of Kopec',
    area: 'Level 42',
    route: [
      { id: 'ketzuli', text: 'Use the stairs to reach the top floor and defeat Ketzuli, High Priest of the Sun. Stay in the shade when crossing the sunlit rooms.' },
      { id: 'kopec-elevator', text: 'Summon and speak to Alva after the fight. Ride the elevator back to the Ziggurat Encampment.' },
    ],
  },
  {
    id: 'ziggurat-gateway',
    name: 'Ziggurat Encampment',
    visit: 'Time portal',
    area: 'Return from the Temple of Kopec',
    route: [
      { id: 'utzaal-exit', text: 'Take the Time Portal at the Ziggurat to travel into the past. Go down the steps into Utzaal.' },
    ],
  },
  {
    id: 'utzaal',
    name: 'Utzaal',
    area: 'Level 43 · Past',
    route: [
      { id: 'viper-napuatzi', text: 'Defeat Viper Napuatzi, then follow the path to Aggorat to find Alva.' },
    ],
    bonuses: [
      { id: 'sacrificial-heart', text: 'Collect a Sacrificial Heart dropped by Vaal Goliaths in Utzaal or Aggorat. Keep it for the altar in Aggorat.' },
    ],
    finds: [
      { id: 'chaos-statue', text: 'Check the Chaos Statue for an Inscribed Ultimatum.' },
      { id: 'utzaal-idols', text: 'Collect golden idols from Peculiar Fortunes to sell to Oswald.' },
    ],
  },
  {
    id: 'aggorat',
    name: 'Aggorat',
    area: 'Level 44 · Past',
    route: [
      { id: 'black-chambers-exit', text: 'Activate the waypoint and find the entrance to the Black Chambers.' },
    ],
    upgrades: [
      { id: 'blood-sacrifice', text: 'Find the Sacrificial Dais. Place the heart on the altar, take the Sacrificial Dagger, and use it to stab the heart.', reward: '+2 Weapon Set Passives' },
    ],
    finds: [
      { id: 'aggorat-idols', text: 'Collect golden idols from Peculiar Fortunes to sell to Oswald.' },
    ],
  },
  {
    id: 'black-chambers',
    name: 'The Black Chambers',
    area: 'Level 45 · Past',
    route: [
      { id: 'doryani', text: 'Find the Testing Pit and defeat Doryani, Royal Thaumaturge, and Doryani’s Triumph. Speak to Doryani after freeing Alva.' },
    ],
  },
  {
    id: 'ziggurat-return',
    name: 'Ziggurat Encampment',
    visit: 'Return to the present',
    area: 'Town',
    route: [
      { id: 'kingsmarch-travel', text: 'Return to the Ziggurat and speak to Doryani. Follow the Gateway sequence back to the present, then speak to Doryani and Alva to sail to Kingsmarch.' },
    ],
  },
];
