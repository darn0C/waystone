export const actFive = [
  {
    id: 'oriath-harbour',
    name: 'Oriath Harbour',
    area: 'Level 54',
    route: [
      { id: 'free-cedrus', text: 'Head inland, speak to the Hooded One, and free Cedrus at the city walls. Speak to him and follow him toward his hideaway.' },
      { id: 'odyg', text: 'Defeat Odyg, the Watch Sergeant, and enter the Hideaway.' },
    ],
    finds: [
      { id: 'harbour-shipwrecks', text: 'Search the Admiral and the Fair Marylene for a key and a locked chest.' },
    ],
  },
  {
    id: 'the-hideaway',
    name: 'The Hideaway',
    area: 'Town',
    route: [
      { id: 'hideaway-intro', text: 'Follow Cedrus inside and speak to him and the Hooded One. Leave for the Slums of Theopolis.' },
    ],
  },
  {
    id: 'slums-of-theopolis',
    name: 'Slums of Theopolis',
    area: 'Level 54 · No waypoint',
    route: [
      { id: 'cisterns-exit', text: 'Cross the Slums and enter the Cisterns.' },
    ],
    finds: [
      { id: 'ursea', text: 'Look for Ursea, Matron of the Slumborn, before leaving if you want to fight the area boss.' },
    ],
  },
  {
    id: 'the-cisterns',
    name: 'The Cisterns',
    area: 'Level 55',
    route: [
      { id: 'vermin-lord', text: 'Defeat the Vermin Lord and find the entrance to the Plaza of Patrons.' },
    ],
    upgrades: [
      { id: 'restoring-the-supply', text: 'Ask Elwynian in the Hideaway about the Well. In the Cisterns, clear the Roach Nests from the Waterwheel, then return to Elwynian and drink the Mysterious Vial.', reward: '+5% Maximum Life' },
    ],
    finds: [
      { id: 'smugglers-stashes', text: 'Look for the Smugglers’ Stashes while exploring the Cisterns.' },
      { id: 'rafes-confession', text: 'For The Rat Eater, return here after speaking to Rafe in the Undercroft and look for Rafe’s Confession.' },
    ],
  },
  {
    id: 'plaza-of-patrons',
    name: 'Plaza of Patrons',
    area: 'Level 55',
    route: [
      { id: 'plaza-of-patrons-waypoint', text: 'Activate the Plaza of Patrons waypoint.' },
    ],
    detour: [
      { id: 'dear-veronica-start', text: 'For Dear Veronica, summon Cedrus here in the plaza and speak to him about Veronica, then enter the Grand Arena.' },
    ],
    finds: [
      { id: 'profane-colossus', text: 'Look for the Profane Colossus if you want to fight the plaza’s area boss.' },
    ],
  },
  {
    id: 'the-grand-arena',
    name: 'The Grand Arena',
    area: 'Level 56 · From Plaza of Patrons',
    returnToStopId: 'plaza-of-patrons',
    upgrades: [
      { id: 'dear-veronica', text: 'Defeat Thrax, Cyclops of Trarthus, and pick up Veronica. Take her back to Cedrus and Elwynian in the Hideaway and use the Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'eternal-pantheon',
    name: 'Eternal Pantheon',
    area: 'Level 56',
    route: [
      { id: 'eternal-pantheon-exit', text: 'From the Plaza of Patrons, find the entrance to the Eternal Pantheon and go inside.' },
      { id: 'temple-of-innocence', text: 'Find the Temple of Innocence, then summon Cedrus and the Hooded One and follow them inside.' },
      { id: 'hallowed-tombs-exit', text: 'Speak to Innocence and enter the Hallowed Tombs.' },
    ],
    finds: [
      { id: 'phanos', text: 'Look for Phanos, Last Disciple of Auria, in the neglected temple.' },
    ],
  },
  {
    id: 'hallowed-tombs',
    name: 'The Hallowed Tombs',
    area: 'Level 56',
    route: [
      { id: 'gardens-of-cecilia-exit', text: 'Activate the waypoint and find the exit to the Gardens of Cecilia.' },
    ],
    detour: [
      { id: 'blighted-crypt-entrance', text: 'Find the side entrance to the Blighted Crypt.' },
    ],
    finds: [
      { id: 'caelus', text: 'Look for Caelus, Blighted Knight, while exploring the tombs.' },
    ],
  },
  {
    id: 'blighted-crypt',
    name: 'Blighted Crypt',
    area: 'Level 58 · From The Hallowed Tombs',
    returnToStopId: 'hallowed-tombs',
    upgrades: [
      { id: 'gemcrust-skull', text: 'Enter the Blighted Crypt from the Hallowed Tombs. Summon and speak to Elwynian, then destroy the Heart of the Blight and use the Gemcrust Skull.', reward: '+40 Spirit' },
    ],
    finds: [
      { id: 'blighted-gem', text: 'After using the skull, speak to Elwynian in the Hideaway for the quest reward.', reward: 'Level 14 Uncut Skill Gem' },
    ],
  },
  {
    id: 'gardens-of-cecilia',
    name: 'Gardens of Cecilia',
    area: 'Level 57',
    route: [
      { id: 'fallen-estates-exit', text: 'Cross the gardens and enter the Fallen Estates.' },
    ],
    finds: [
      { id: 'hedge-maze', text: 'Check the Hedge Maze for chests before leaving the gardens.' },
    ],
  },
  {
    id: 'fallen-estates',
    name: 'Fallen Estates',
    area: 'Level 57',
    route: [
      { id: 'high-templar-estate-exit', text: 'Reach the gate and summon Cedrus and Elwynian. Speak to Cedrus, then enter the Estate of the High Templar.' },
    ],
    finds: [
      { id: 'fallen-estates-wine-cellar', text: 'Look for stairs leading down to the Wine Cellar and open the chest in the corner.' },
    ],
  },
  {
    id: 'estate-of-the-high-templar',
    name: 'Estate of the High Templar',
    area: 'Level 58',
    route: [
      { id: 'high-templar-busts', text: 'Speak to Elwynian and collect the four busts. Meet her in the Dining Hall and place the busts on their plinths.' },
      { id: 'siro', text: 'Defeat Siro, the Tortured Beast, then continue into the Undercroft.' },
    ],
    finds: [
      { id: 'inert-map-device', text: 'Look for the Inert Map Device while searching the estate.' },
    ],
  },
  {
    id: 'the-undercroft',
    name: 'The Undercroft',
    area: 'Level 58',
    route: [
      { id: 'cradle-of-the-nine-exit', text: 'Activate the waypoint and find the exit to the Cradle of the Nine. If you’re skipping the Den of Pleasure, go straight into the Cradle.' },
    ],
    finds: [
      { id: 'the-rat-eater', text: 'Find the Deranged Man in the Makeshift Prison and speak to him to start Rafe’s quest, The Rat Eater.' },
    ],
  },
  {
    id: 'den-of-pleasure',
    name: 'Den of Pleasure',
    area: 'Level 59 · From Fallen Estates or The Undercroft',
    returnToStopId: 'the-undercroft',
    detour: [
      { id: 'den-of-pleasure-entrance', text: 'In the Undercroft, look near a checkpoint for a wooden panel with a red glow behind it, interact with the panel to open the hidden passage to the Den of Pleasure. If coming from Fallen Estates, read Valora’s Diary and look for the doorway with a red lantern.' },
    ],
    upgrades: [
      { id: 'pleasure-and-pain', text: 'Defeat Armando, the Showman, in the Theater of Flesh and use his Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'cradle-of-the-nine',
    name: 'Cradle of the Nine',
    area: 'Level 59',
    route: [
      { id: 'choosing-ceremony', text: 'Explore the Cradle, summon Cedrus and speak to him, then find and witness the Choosing Ceremony.' },
      { id: 'paulius', text: 'Reach the sarcophagus, speak to Essie, and defeat Paulius, Protector of the Nine.' },
      { id: 'the-transference', text: 'Investigate the sarcophagus and speak to Innocence. After the Transference, speak to the Hooded One and Innocence, then enter the Procession Hall.' },
    ],
    finds: [
      { id: 'orianas-office', text: 'Look for Oriana’s Office if you want to explore the Cradle’s side rooms.' },
    ],
  },
  {
    id: 'the-procession-hall',
    name: 'The Procession Hall',
    area: 'Level 59',
    route: [
      { id: 'nero', text: 'Defeat Nero, Pontifex of Utopia, then continue through the hall and enter the Noble Terraces.' },
    ],
    finds: [
      { id: 'forgotten-tithings', text: 'Open the Forgotten Tithings chest if you find it along the way.' },
    ],
  },
  {
    id: 'noble-terraces',
    name: 'Noble Terraces',
    area: 'Level 60',
    route: [
      { id: 'magnus', text: 'Head toward the Sea Gate, witness Lumerius’s speech, and defeat Magnus, Gavel of the Saviour.' },
      { id: 'sea-gate', text: 'Use the lever to open the Sea Gate, then enter the Square of the Saviour.' },
    ],
    finds: [
      { id: 'tolling-bells', text: 'Look for the Tolling Bells marked on the zone map.' },
    ],
  },
  {
    id: 'square-of-the-saviour',
    name: 'Square of the Saviour',
    area: 'Level 60',
    route: [
      { id: 'lumerius', text: 'Speak to the Hooded One, fight your way to the Beast, and defeat Lumerius, the Saviour.' },
      { id: 'oriath-aftermath', text: 'Witness what happens to Oriana and the Beast, then continue to All That Remains for Act 6.' },
    ],
  },
];
