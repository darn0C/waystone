// Stops are in suggested travel order. IDs stay stable when text or order changes.
export const actOne = [
  {
    id: 'riverbank',
    name: 'The Riverbank',
    area: 'Level 1',
    route: [
      { id: 'starter-weapon', text: 'Grab your starting weapon and equip your first skill.' },
      { id: 'bloated-miller', text: 'Defeat the Bloated Miller. Continue into Clearfell Encampment.' },
    ],
  },
  {
    id: 'clearfell-encampment',
    name: 'Clearfell Encampment',
    area: 'Town',
    route: [
      { id: 'renly-intro', text: 'Claim your Uncut Skill Gem from Renly, then head out to Clearfell.' },
    ],
  },
  {
    id: 'clearfell',
    name: 'Clearfell',
    area: 'Level 2',
    route: [
      { id: 'grelwood-exit', text: 'Grab the waypoint and find the exit to the Grelwood.' },
    ],
    bonuses: [
      { id: 'beira', text: 'Defeat Beira of the Rotten Pack and use the Head of the Winter Wolf.', reward: '+10% Cold Resistance' },
    ],
    finds: [
      { id: 'clearfell-stash', text: 'Open the Abandoned Stash at the Mysterious Campsite for an early Uncut Skill Gem.' },
    ],
  },
  {
    id: 'mud-burrow',
    returnToStopId: 'clearfell',
    name: 'Mud Burrow',
    area: 'Level 3 · From Clearfell',
    finds: [
      { id: 'devourer', text: 'Defeat the Devourer, then report to Renly in town.', reward: 'Uncut Support Gem' },
    ],
  },
  {
    id: 'grelwood',
    name: 'The Grelwood',
    area: 'Level 4',
    route: [
      { id: 'find-tree', text: 'Find the Tree of Souls and summon Una. Activate the Grelwood waypoint for the return trip.' },
      { id: 'red-vale-exit', text: 'Follow the river toward the Red Vale. If you find the Grim Tangle first, grab its waypoint before coming back.' },
    ],
    finds: [
      { id: 'witch-cauldron', text: 'Loot the cauldron in the Witch Hut for medium life and mana flasks. You can grab them without fighting Areagne.' },
      { id: 'areagne', text: 'Defeat Areagne, Forgotten Witch, for a first-kill Uncut Support Gem.' },
      { id: 'brambleghast', text: 'Look for the Brambleghast if you want an extra early Uncut Skill Gem.' },
    ],
  },
  {
    id: 'red-vale',
    name: 'The Red Vale',
    area: 'Level 5',
    route: [
      { id: 'rust-obelisks', text: 'Activate all three Obelisks of Rust. Defeat the Rust King at the third and collect a quest item from each encounter.' },
      { id: 'renly-spikes', text: 'Take all three quest items to Renly in Clearfell Encampment and collect the Runed Spikes.' },
    ],
  },
  {
    id: 'tree-of-souls',
    name: 'The Grelwood',
    visit: 'Tree of Souls',
    area: 'Return',
    route: [
      { id: 'free-hooded-one', text: 'Return to the tree and use the Runed Spikes on all three seals to free the Hooded One. Head straight to the Grim Tangle.' },
    ],
  },
  {
    id: 'grim-tangle',
    name: 'The Grim Tangle',
    area: 'Level 6',
    route: [
      { id: 'tangle-roots', text: 'Summon Una at the blocked roots and let her clear them.' },
      { id: 'cemetery-exit', text: 'Cross the Tangle and enter the Cemetery of the Eternals.' },
    ],
    finds: [
      { id: 'rotten-druid', text: 'Take the side path to Ervig, the Rotten Druid, for an Uncut Support Gem.' },
    ],
  },
  {
    id: 'cemetery',
    name: 'Cemetery of the Eternals',
    area: 'Level 7',
    route: [
      { id: 'lachlann-intro', text: 'Grab the waypoint near Lachlann. Find the Tomb and the Mausoleum and clear them in either order.' },
    ],
    finds: [
      { id: 'ancient-ruin', text: 'Check the sarcophagus in the Ancient Ruin for an early ring.' },
    ],
  },
  {
    id: 'mausoleum',
    name: 'Mausoleum of the Praetor',
    area: 'Level 8 · From the Cemetery',
    route: [
      { id: 'draven', text: 'Defeat Draven and take his Memorial Key Piece. Return to the Cemetery.' },
    ],
    finds: [
      { id: 'forgotten-riches', text: 'Look for the Forgotten Riches chest along the way.' },
    ],
  },
  {
    id: 'tomb',
    name: 'Tomb of the Consort',
    area: 'Level 8 · From the Cemetery',
    route: [
      { id: 'asinia', text: 'Defeat Asinia and take her Memorial Key Piece. Return to the Cemetery.' },
    ],
    finds: [
      { id: 'embattled-trove', text: 'Check the Embattled Trove for an extra loot stop.' },
    ],
  },
  {
    id: 'memorial-gate',
    name: 'Cemetery of the Eternals',
    visit: 'Memorial Gate',
    area: 'Return',
    route: [
      { id: 'lachlann-fight', text: 'Open the Memorial Gate with both pieces. Follow Lachlann, defeat him and take his ring.' },
    ],
  },
  {
    id: 'hunting-grounds',
    name: 'Hunting Grounds',
    area: 'Level 10',
    route: [
      { id: 'revive-hooded-one', text: 'Take the waypoint to Clearfell Encampment and give Una the ring to revive the Hooded One.' },
      { id: 'farmlands-exit', text: 'Return to the Hunting Grounds and locate the exit to Ogham Farmlands.' },
    ],
    bonuses: [
      { id: 'crowbell', text: 'Follow the Crowbell through its arenas. Defeat it and use the Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
    finds: [
      { id: 'dryadic-ritual', text: 'Clear the Dryadic Ritual encounter for an early Uncut Support Gem.' },
    ],
  },
  {
    id: 'freythorn',
    permanentUpgrade: true,
    returnToStopId: 'hunting-grounds',
    name: 'Freythorn',
    area: 'Level 11 · From Hunting Grounds',
    bonuses: [
      { id: 'king-in-the-mists', text: 'Clear the three small Ritual Altars, then use the large altar. Defeat the King in the Mists and use the Gembloom Skull.', reward: '+30 Spirit' },
    ],
    finds: [
      { id: 'spirit-gem', text: 'Pick up the Uncut Spirit Gem from the King in the Mists before you leave.' },
    ],
  },
  {
    id: 'ogham-farmlands',
    name: 'Ogham Farmlands',
    area: 'Level 12',
    route: [
      { id: 'village-exit', text: 'Cross the fields and enter Ogham Village.' },
    ],
    bonuses: [
      { id: 'unas-lute', text: 'Find Una’s Lute Box inside her house. Return the lute to Una in Clearfell Encampment and use the book she gives you.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'ogham-village',
    name: 'Ogham Village',
    area: 'Level 13',
    route: [
      { id: 'executioner', text: 'Defeat the Executioner, free Leitis on the platform and continue to the Manor Ramparts.' },
    ],
    bonuses: [
      { id: 'smithing-tools', text: 'Ask Renly about Finding the Forge after reviving the Hooded One. Pick up the Smithing Tools in the village and return them to him.', reward: 'Salvage Bench' },
    ],
    finds: [
      { id: 'blacksmith-chest', text: 'Open the Blacksmith’s Chest near the tools for an Artificer’s Orb and a Blank Rune.' },
      { id: 'leitis-gem', text: 'Speak to Leitis back in town to claim her Uncut Skill Gem.' },
    ],
  },
  {
    id: 'manor-ramparts',
    name: 'The Manor Ramparts',
    area: 'Level 14',
    route: [
      { id: 'manor-exit', text: 'Pass through the ramparts to Ogham Manor.' },
    ],
    finds: [
      { id: 'gallows', text: 'Look for the Gallows near a checkpoint for an Uncut Support Gem.' },
    ],
  },
  {
    id: 'ogham-manor',
    name: 'Ogham Manor',
    area: 'Level 15',
    route: [
      { id: 'geonor', text: 'Reach the final floor and defeat Count Geonor.' },
    ],
    bonuses: [
      { id: 'candlemass', text: 'On the first floor, interact with the Psalm of Madness. Defeat Candlemass and use his essence.', reward: '+20 Maximum Life' },
    ],
  },
  {
    id: 'act-one-finale',
    name: 'Clearfell Encampment',
    visit: 'Act 2 handoff',
    area: 'Return to town',
    route: [
      { id: 'vastiri', text: 'Speak to the Hooded One and choose to follow the Beast’s trail into the Vastiri Outskirts.' },
    ],
  },
];
