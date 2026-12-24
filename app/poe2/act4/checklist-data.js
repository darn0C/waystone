// Suggested order for a full 1.0 run. The three weapon-piece islands can be cleared in any order.
export const actFour = [
  {
    id: 'kingsmarch',
    name: 'Kingsmarch',
    area: 'Town',
    route: [
      { id: 'kingsmarch-intro', text: 'Speak to Doryani and Alva about the search, then meet Kanu and Makoru at the docks.' },
      { id: 'boat-charter', text: 'Take the Boat Charter from Rog and hand it to Makoru at the ship. Use her sailing map for island travel. The suggested route collects upgrades before tackling the three weapon-piece islands.' },
    ],
    finds: [
      { id: 'kingsmarch-runeseeker', text: 'Speak to Farrow if you want to follow The Runeseeker to Plunder’s Point.' },
    ],
  },
  {
    id: 'kedge-bay',
    name: 'Kedge Bay',
    area: 'Island · From Kingsmarch',
    detour: [
      { id: 'journeys-end-exit', text: 'Speak to Makoru to sail to Kedge Bay. Cross the shoreline to Journey’s End for the Dark Mists quest.' },
    ],
    finds: [
      { id: 'ripped-map-piece', text: 'Open the Dead Man’s Chest for the Ripped Map Piece for Plunder’s Point.' },
      { id: 'abandoned-ship', text: 'Check the Abandoned Ship for a rare chest.' },
    ],
  },
  {
    id: 'journeys-end',
    name: 'Journey’s End',
    area: 'From Kedge Bay',
    detour: [
      { id: 'hartlin-verisium', text: 'Summon Tujen near Freya Hartlin. Defeat Captain Hartlin, take his Verisium, and bring it to Dannig in Kingsmarch for Verisium Spikes.' },
    ],
    upgrades: [
      { id: 'dark-mists', text: 'Use the waypoint to return to Journey’s End. Use the spikes on the Karui totems to free Freya, defeat Omniphobia, and return to Tujen in town. Use the Mist-shrouded Tome.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'isle-of-kin',
    name: 'Isle of Kin',
    area: 'Island · From Kingsmarch',
    detour: [
      { id: 'volcanic-warrens-exit', text: 'Speak to Makoru to sail to the Isle of Kin. Cross the quarry to the Volcanic Warrens to rescue Matiki.' },
    ],
    finds: [
      { id: 'torn-map-piece', text: 'Search the Flayed Sailor by the wrecked boat for the Torn Map Piece.' },
      { id: 'blind-beast', text: 'Defeat the Blind Beast in the Primal Arena.', reward: 'Blank Greater Rune' },
      { id: 'fossilised-formation', text: 'Search the Fossilised Formation at the abandoned delving site.', reward: 'Lesser Jeweller’s Orb' },
      { id: 'voltaxic-spire', text: 'Activate a Voltaxic Spire for a temporary movement, damage, and resistance buff in the zone.' },
    ],
  },
  {
    id: 'volcanic-warrens',
    name: 'Volcanic Warrens',
    area: 'From Isle of Kin',
    detour: [
      { id: 'rescue-matiki', text: 'Defeat Krutog, Lord of Kin, and free Matiki from his cage. Return to the ship in Kingsmarch and speak to Matiki to unlock the Eye of Hinekora.', reward: 'Eye of Hinekora access' },
    ],
    finds: [
      { id: 'volcanic-nest', text: 'Defeat the two rare golems at the Volcanic Nest for ring loot.' },
    ],
  },
  {
    id: 'eye-of-hinekora',
    name: 'Eye of Hinekora',
    area: 'Island · After rescuing Matiki',
    detour: [
      { id: 'well-of-passing', text: 'Use Makoru’s sailing map after speaking to Matiki. At the Eye, speak to Matiki and Navali and look into the Well of Passing.' },
    ],
    upgrades: [
      { id: 'silent-hall', text: 'Pass Kaom’s, Maata’s, and Rakiata’s tests. Look for the Silent Hall past the third test and pay your respects at Navali’s Rest. Then find the entrance to the Halls of the Dead.', reward: '+5% Maximum Mana' },
    ],
  },
  {
    id: 'halls-of-the-dead',
    name: 'Halls of the Dead',
    area: 'From Eye of Hinekora',
    upgrades: [
      { id: 'tawhoa-tattoo', text: 'Complete Tawhoa’s test and use its tattoo for either +5 Dexterity or +5% Lightning Resistance.', reward: 'Tawhoa’s Tattoo' },
      { id: 'tasalio-tattoo', text: 'Complete Tasalio’s test and use its tattoo for either +5 Intelligence or +5% Cold Resistance.', reward: 'Tasalio’s Tattoo' },
      { id: 'ngamahu-tattoo', text: 'Complete Ngamahu’s test and use its tattoo for either +5 Strength or +5% Fire Resistance.', reward: 'Ngamahu’s Tattoo' },
    ],
  },
  {
    id: 'trial-of-the-ancestors',
    name: 'Trial of the Ancestors',
    area: 'From Halls of the Dead',
    detour: [
      { id: 'yama-silver-coin', text: 'In the Halls of the Dead, defeat Yama the White, collect the Silver Coin, and enter the Trial of the Ancestors.' },
    ],
    upgrades: [
      { id: 'hinekora-tattoo', text: 'Speak to Navali and claim and use the Tattoo of Hinekora. Return to Kingsmarch when finished.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'whakapanu-island',
    name: 'Whakapanu Island',
    area: 'Weapon-piece island · From Kingsmarch',
    routeGroup: 'weapon-pieces',
    route: [
      { id: 'singing-caverns-exit', text: 'Speak to Makoru to sail to Whakapanu Island. Follow the island path to the Singing Caverns. You can do the three weapon-piece islands in any order.' },
    ],
    upgrades: [
      { id: 'shark-fin', text: 'Defeat the Great White One in the Shark Pit and keep the Shark Fin. Bring it to Kaimana on Ngakanu or at the Kingsmarch docks after Tavakai.', reward: 'Tribal Medicine quest item' },
    ],
    finds: [
      { id: 'frayed-map-piece', text: 'Search the Petrified Pirate for the Frayed Map Piece.' },
      { id: 'crabshell-cavern', text: 'Check Crabshell Cavern for the rare crab and its Uncut Support Gem.' },
    ],
  },
  {
    id: 'singing-caverns',
    name: 'Singing Caverns',
    area: 'From Whakapanu Island',
    routeGroup: 'weapon-pieces',
    route: [
      { id: 'diamora-weapon-piece', text: 'Defeat Diamora, Song of Death. Summon the Hooded One and wait for the weapon piece to be collected before returning to Kingsmarch.' },
    ],
    finds: [
      { id: 'humming-pearl', text: 'Use the Beckoning Clam, defeat the ambush, and open it again. Take the Humming Pearl to Rog.', reward: 'Rare Pearlescent Amulet' },
    ],
  },
  {
    id: 'shrike-island',
    name: 'Shrike Island',
    area: 'Weapon-piece island · From Kingsmarch',
    routeGroup: 'weapon-pieces',
    route: [
      { id: 'scourge-weapon-piece', text: 'Speak to Makoru to sail to Shrike Island. Defeat the Scourge of the Skies, then summon the Hooded One and wait for the weapon piece to be collected.' },
    ],
    finds: [
      { id: 'ragged-map-piece', text: 'Search the Corpse Nest for the Ragged Map Piece.' },
    ],
  },
  {
    id: 'abandoned-prison',
    name: 'Abandoned Prison',
    area: 'Weapon-piece island · From Kingsmarch',
    routeGroup: 'weapon-pieces',
    route: [
      { id: 'solitary-confinement-exit', text: 'Speak to Makoru to sail to the Abandoned Prison. Find the entrance to Solitary Confinement.' },
    ],
    upgrades: [
      { id: 'goddess-of-justice', text: 'Find a Chapel Key and open the Chapel. Clear the encounter and speak to the Goddess of Justice. Choose 30% increased Life or Mana Recovery from Flasks. You can change the choice here later.', reward: 'Flask recovery choice' },
    ],
    finds: [
      { id: 'prison-armoury', text: 'Use the lever at the Armoury to open the gear room.' },
    ],
  },
  {
    id: 'solitary-confinement',
    name: 'Solitary Confinement',
    area: 'From Abandoned Prison',
    routeGroup: 'weapon-pieces',
    route: [
      { id: 'prisoner-weapon-piece', text: 'Defeat the Prisoner. Use the arena’s ballistae when the boss stops taking damage and starts to heal. Summon the Hooded One and wait for the weapon piece to be collected.' },
    ],
  },
  {
    id: 'plunders-point',
    name: 'Plunder’s Point',
    area: 'Level 53 · After collecting four map pieces',
    finds: [
      { id: 'plunders-expedition', text: 'Bring the map pieces from Kedge Bay, Isle of Kin, Whakapanu Island, and Shrike Island to the crew in Kingsmarch, then sail with Makoru. Summon Dannig at Plunder’s Point to set up the Expedition.' },
    ],
  },
  {
    id: 'deserted-post',
    name: 'Deserted Post',
    area: 'From Plunder’s Point',
    finds: [
      { id: 'deserted-post-runeseeker', text: 'Enter the Deserted Post after the Expedition. Summon Farrow and study the Runic Knowledge. Follow up with Farrow at the Verisium Anvil in Kingsmarch to finish the quest.' },
    ],
  },
  {
    id: 'arastas',
    name: 'Arastas',
    area: 'Level 52 · After collecting three weapon pieces',
    route: [
      { id: 'arastas-travel', text: 'With all three weapon pieces collected, speak to the Hooded One and Makoru in Kingsmarch. Sail to Arastas, then follow Missionary Lorandis.' },
      { id: 'arastas-ambush', text: 'Break the barrier and survive the ambush. Follow the path toward the Excavation.' },
      { id: 'torvian', text: 'Defeat Torvian, Hand of the Saviour, then enter the Excavation. If his casters empower him, bait his thrown boulder toward their platforms.' },
    ],
    finds: [
      { id: 'morning-bell', text: 'Ring the Morning Bell at the Town Square.', reward: '3 Regal Orbs' },
      { id: 'evening-bell', text: 'Ring the Evening Bell at the Cliffside.', reward: '3 Exalted Orbs' },
    ],
  },
  {
    id: 'excavation',
    name: 'The Excavation',
    area: 'Level 52 · From Arastas',
    route: [
      { id: 'benedictus', text: 'Reach the Precursor Forge and defeat Benedictus, First Herald of Utopia.' },
      { id: 'reforge-weapon', text: 'Follow Tavakai and Makoru into the Excavated Site. Witness the reforging, then speak to the Hooded One and return to Kingsmarch.' },
    ],
  },
  {
    id: 'ngakanu',
    name: 'Ngakanu',
    area: 'Level 53 · After the Excavation',
    route: [
      { id: 'heart-of-the-tribe-exit', text: 'Talk to the Hooded One in Kingsmarch and ask Rhodri at the ship to sail to Ngakanu. Cross the village and enter the Heart of the Tribe.' },
    ],
    upgrades: [
      { id: 'kaimana-lesson', text: 'Give the Shark Fin to Kaimana on Ngakanu, or find her at the far platform of the Kingsmarch docks after Tavakai. Choose either Kaom’s Lesson for armour, evasion, and energy shield, or Rakiata’s Lesson for elemental armour, deflection, and faster energy shield recharge.', reward: 'Defence Lesson choice' },
    ],
  },
  {
    id: 'heart-of-the-tribe',
    name: 'Heart of the Tribe',
    area: 'Level 53 · From Ngakanu',
    route: [
      { id: 'tavakai', text: 'Defeat Tavakai, the Chieftain. Wait for the Hooded One to cure Tavakai and Makoru, then speak to Tavakai.' },
    ],
    finds: [
      { id: 'meeting-house', text: 'Look for the Meeting House and its loot chests before taking on Tavakai.' },
    ],
  },
  {
    id: 'kingsmarch-return',
    name: 'Kingsmarch',
    visit: 'Voyage to Oriath',
    area: 'Town · After Tavakai',
    route: [
      { id: 'oriath-travel', text: 'Return to Kingsmarch and speak to the Hooded One. Talk to Makoru at the docks to set sail to Oriath.' },
    ],
  },
];
