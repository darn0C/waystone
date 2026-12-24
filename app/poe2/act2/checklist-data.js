// The caravan branches can be played in any order. This route collects both relics before the Valley.
export const actTwo = [
  {
    id: 'vastiri-outskirts',
    name: 'Vastiri Outskirts',
    area: 'Level 16',
    route: [
      { id: 'rathbreaker', text: 'Speak to the Hooded One, then defeat Rathbreaker at the end of the Outskirts.' },
      { id: 'meet-zarka', text: 'Report to Zarka and board the Ardura Caravan.', reward: 'Uncut Skill Gem' },
    ],
    finds: [
      { id: 'raided-camp', text: 'Search the Raided Camp for an Uncut Support Gem.' },
    ],
  },
  {
    id: 'ardura-caravan',
    name: 'The Ardura Caravan',
    area: 'Town',
    route: [
      { id: 'caravan-map', text: 'Speak to the Hooded One and Sekhema Asala. Use the Desert Map on the Ardura Caravan to travel to Mawdun Quarry.' },
    ],
  },
  {
    id: 'mawdun-quarry',
    name: 'Mawdun Quarry',
    area: 'Level 17',
    route: [
      { id: 'mawdun-mine-exit', text: 'Cross the quarry and enter Mawdun Mine.' },
    ],
    finds: [
      { id: 'faridun-war-cache', text: 'Look for the Faridun War Cache near a checkpoint.', reward: "Artificer's Orb" },
    ],
  },
  {
    id: 'mawdun-mine',
    name: 'Mawdun Mine',
    area: 'Level 18',
    route: [
      { id: 'rudja', text: 'Take the lift down and defeat Rudja, the Dread Engineer, in the Munitions Bunker.' },
      { id: 'rescue-risu', text: 'Free and speak to Risu. Return to the caravan’s lead cart and speak to Risu and Asala. Use the Desert Map to travel to the Halani Gates.' },
    ],
    finds: [
      { id: 'essence-of-insulation', text: 'Free the imprisoned monster for an Essence of Insulation if you pass it.' },
    ],
  },
  {
    id: 'closed-halani-gates',
    name: 'The Halani Gates',
    visit: 'Closed Gates',
    area: 'First visit · From the Desert Map',
    route: [
      { id: 'closed-gates-report', text: 'Approach Asala at the closed gates. Return to the caravan and speak to Risu, then Asala. Use the Desert Map to travel to Traitor’s Passage.' },
    ],
  },
  {
    id: 'traitors-passage',
    name: 'Traitor’s Passage',
    area: 'Level 19',
    route: [
      { id: 'halani-gates-exit', text: 'Pass through the caves to reach the Halani Gates.' },
    ],
    upgrades: [
      { id: 'balbala-barya', text: 'Open the sealed side chamber and defeat Balbala. Take her Barya and speak to Zarka to unlock the trial on the Desert Map.', reward: 'Ascendancy Trial Unlock' },
    ],
    finds: [
      { id: 'bell-chest', text: 'Look for the Bell Chest for an Uncut Skill Gem.' },
    ],
  },
  {
    id: 'halani-gates',
    name: 'The Halani Gates',
    area: 'Level 20',
    route: [
      { id: 'open-halani-gates', text: 'Summon Asala to open the gates. Follow her through the fortress.' },
      { id: 'risen-king', text: 'Fight Jamanra, the Risen King. After he retreats, approach the sandstorm, then return to the caravan. Speak to Zarka for the gem and Asala to unlock the three branches.' },
    ],
  },
  {
    id: 'trial-of-the-sekhemas',
    name: 'Trial of the Sekhemas',
    area: 'Level 22',
    returnToStopId: 'halani-gates',
    upgrades: [
      { id: 'travel-to-sekhemas', text: 'On the Ardura Caravan, use the Desert Map to travel to the Trial of the Sekhemas.' },
      { id: 'first-ascendancy', text: 'Use Balbala’s Barya at the Relic Altar. Defeat Rattlecage, the Earthbreaker, and use the Altar of Ascendancy to choose your class and claim your first points. You can return when your build is ready.', reward: '+2 Ascendancy Points' },
    ],
    finds: [
      { id: 'rattlecage-spirit-gem', text: 'Pick up the Uncut Spirit Gem from your first Rattlecage kill.' },
    ],
  },
  {
    id: 'keth',
    name: 'Keth',
    area: 'Desert Map · Level scales with branch progress',
    routeGroup: 'horn-parts',
    route: [
      { id: 'lost-city-exit', text: 'Use the Desert Map on the Ardura Caravan to travel to Keth. From Keth, find the entrance to the Lost City on foot. You can do the Horn branches in any order. Save the Valley of the Titans for last if you want to bring both relics.' },
    ],
    upgrades: [
      { id: 'kabala', text: 'Defeat Kabala, Constrictor Queen, in the Venom Pit and use the Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
    bonuses: [
      { id: 'kabala-clan-relic', text: 'Kill snakes and other monsters until the Kabala Clan Relic drops. It can also drop deeper in this branch. Keep it for Ancient Vows in the Valley of the Titans.', reward: 'Ancient Vows relic' },
    ],
    finds: [
      { id: 'abandoned-shrine', text: 'Search the Abandoned Shrine for a magic amulet.' },
    ],
  },
  {
    id: 'lost-city',
    name: 'The Lost City',
    area: 'Keth branch',
    routeGroup: 'horn-parts',
    route: [
      { id: 'buried-shrines-exit', text: 'Grab the Lost City waypoint, then continue on foot to Buried Shrines.' },
    ],
    finds: [
      { id: 'golden-tomb', text: 'Open the Golden Tomb guarded by scarabs.', reward: 'Uncut Spirit Gem' },
      { id: 'ninth-treasure', text: 'Defeat the Ninth Treasure of Keth in the Galleria if you want a jewel.' },
    ],
  },
  {
    id: 'buried-shrines',
    name: 'Buried Shrines',
    area: 'Keth branch',
    routeGroup: 'horn-parts',
    route: [
      { id: 'heart-of-keth-exit', text: 'Cross Buried Shrines on foot to reach the entrance to the Heart of Keth.' },
    ],
    finds: [
      { id: 'elemental-offering', text: 'Take one offering from the Elemental Shrine. Pick fire for a Ruby Ring if you need fire resistance for Azarian.' },
      { id: 'terracotta-sarcophagus', text: 'Open the sarcophagus guarded by the terracotta soldiers for an uncut gem.' },
    ],
  },
  {
    id: 'heart-of-keth',
    name: 'The Heart of Keth',
    area: 'Keth branch',
    routeGroup: 'horn-parts',
    route: [
      { id: 'azarian', text: 'Defeat Azarian, the Forsaken Son.' },
      { id: 'essence-of-water', text: 'Use the Everburning Cinders on the Water Goddess. Collect the Essence of Water and bring it to Zarka on the Ardura Caravan.' },
    ],
  },
  {
    id: 'mastodon-badlands',
    name: 'Mastodon Badlands',
    area: 'Desert Map · Level scales with branch progress',
    routeGroup: 'horn-parts',
    route: [
      { id: 'bone-pits-exit', text: 'Use the Desert Map on the Ardura Caravan to travel to Mastodon Badlands. From there, find the entrance to the Bone Pits.' },
    ],
    bonuses: [
      { id: 'sun-clan-relic', text: 'Kill hyenas here or in the Bone Pits for the Sun Clan Relic. Keep it for Ancient Vows in the Valley of the Titans.', reward: 'Ancient Vows relic' },
    ],
    finds: [
      { id: 'bone-effigy', text: 'Interact with the Bone Effigy at the Fossilised Memorial for an Uncut Support Gem.' },
      { id: 'runes-of-aldur', text: 'Check the Runes of Aldur for a Lesser Jeweller’s Orb.' },
    ],
  },
  {
    id: 'lightless-passage',
    name: 'The Lightless Passage',
    area: 'From Mastodon Badlands',
    routeGroup: 'horn-parts',
    returnToStopId: 'mastodon-badlands',
    finds: [
      { id: 'well-of-souls-exit', text: 'If you want Abyss crafting, follow the passage to the Well of Souls and grab its waypoint.' },
    ],
  },
  {
    id: 'well-of-souls',
    name: 'Well of Souls',
    area: 'From the Lightless Passage',
    routeGroup: 'horn-parts',
    returnToStopId: 'mastodon-badlands',
    bonuses: [
      { id: 'abyss-crafting', text: 'Speak to the Lurking Creature, then Sin, to unlock revealing Desecrated modifiers. Take the waypoint back to the Badlands.', reward: 'Abyss crafting' },
    ],
  },
  {
    id: 'bone-pits',
    name: 'The Bone Pits',
    area: 'Mastodon branch',
    routeGroup: 'horn-parts',
    route: [
      { id: 'mastodon-tusks', text: 'Defeat Iktab and Ekbab in the Blackrib Pit. Collect the Mastodon Tusks and take them to Zarka on the Ardura Caravan.' },
    ],
  },
  {
    id: 'valley-of-the-titans',
    name: 'Valley of the Titans',
    area: 'Desert Map · Level scales with branch progress',
    routeGroup: 'horn-parts',
    route: [
      { id: 'ancient-seals', text: 'Use the Desert Map on the Ardura Caravan to travel to the Valley of the Titans. Activate all three Ancient Seals, then return to the Clasped Entry and enter the Titan Grotto.' },
    ],
    upgrades: [
      { id: 'ancient-vows', text: 'Place the Kabala and Sun Clan Relics in the Medallion by the waypoint. Choose 30% increased Charm Charges gained or 30% increased Charm Effect Duration. You can swap the choice here later.', reward: '+1 Charm Slot and Charm bonus' },
    ],
    finds: [
      { id: 'essence-of-enhancement', text: 'Look for an imprisoned monster with an Essence of Enhancement.' },
    ],
  },
  {
    id: 'titan-grotto',
    name: 'The Titan Grotto',
    area: 'Valley of the Titans branch',
    routeGroup: 'horn-parts',
    route: [
      { id: 'zalmarath', text: 'Defeat Zalmarath, the Colossus. Collect the Flame Ruby and deliver it to Zarka on the Ardura Caravan.' },
    ],
    finds: [
      { id: 'titans-sword', text: 'Interact with the Titan’s Sword near a checkpoint for a Lesser Rune.' },
    ],
  },
  {
    id: 'horn-of-the-vastiri',
    name: 'The Ardura Caravan',
    visit: 'Horn of the Vastiri',
    area: 'Town · After all three branches',
    route: [
      { id: 'sound-the-horn', text: 'Collect the Horn of the Vastiri. Use the Desert Map to return to the Halani Gates and sound the horn at the front of the caravan. Speak to Asala, then use the Desert Map again to travel to Deshar.' },
    ],
  },
  {
    id: 'deshar',
    name: 'Deshar',
    area: 'Level 28',
    route: [
      { id: 'path-of-mourning-exit', text: 'Follow the ruins through Deshar to the Path of Mourning.' },
    ],
    upgrades: [
      { id: 'final-letter', text: 'Take the Final Letter from the Fallen Dekhara. Deliver it to Shambrin at the caravan and use the Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
    finds: [
      { id: 'unremembered-corpse', text: 'Check the Unremembered Corpse for an Artificer’s Orb.' },
      { id: 'hunin-and-mugin', text: 'Defeat Hunin and Mugin if you want a Djinn Barya for another trial.' },
    ],
  },
  {
    id: 'path-of-mourning',
    name: 'Path of Mourning',
    area: 'Level 29',
    route: [
      { id: 'spires-of-deshar-exit', text: 'Cross the elevated paths and enter the Spires of Deshar.' },
    ],
    finds: [
      { id: 'urnwalkers', text: 'Interact with the urn and defeat the Urnwalkers for an uncut gem.' },
    ],
  },
  {
    id: 'spires-of-deshar',
    name: 'The Spires of Deshar',
    area: 'Level 30',
    route: [
      { id: 'tor-gul', text: 'Defeat Tor Gul, the Defiler. Return to the Ardura Caravan and speak to Asala. Use the Desert Map to travel to the Dreadnought.' },
    ],
    upgrades: [
      { id: 'sisters-of-garukhan', text: 'Activate the Sisters of Garukhan shrine. The statues coming to life confirm the interaction.', reward: '+10% Lightning Resistance' },
    ],
  },
  {
    id: 'dreadnought',
    name: 'The Dreadnought',
    area: 'Level 31',
    route: [
      { id: 'jamanra-the-abomination', text: 'Cross the Dreadnought, defeat Jamanra, the Abomination, and speak to Asala at the arena.' },
    ],
  },
];
