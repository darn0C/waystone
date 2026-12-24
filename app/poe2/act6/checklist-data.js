export const actSix = [
  {
    id: 'all-that-remains',
    name: 'All That Remains',
    area: 'Town',
    route: [
      { id: 'corrupted-expanse-exit', text: 'Speak to the Hooded One in town, then enter the Corrupted Expanse.' },
    ],
  },
  {
    id: 'corrupted-expanse',
    name: 'Corrupted Expanse',
    area: 'Level 61',
    route: [
      { id: 'corrupted-expanse-waypoint', text: 'Activate the waypoint and find the Hooded One in the Expanse. Free Asala, Doryani, and Tavakai in any order. Return to the Expanse between dreams.' },
    ],
  },
  {
    id: 'asalas-dream',
    name: 'Asala’s Dream',
    area: 'From the Corrupted Expanse',
    routeGroup: 'rescue-dreams',
    route: [
      { id: 'asalas-dream-entry', text: 'Enter Asala’s Dream from the Corrupted Expanse. Find the Hooded One and speak to him.' },
      { id: 'divine-sekhema', text: 'Defeat Asala, the Divine Sekhema.' },
      { id: 'free-asala', text: 'Open the cocoon and speak to Asala. Return to the Corrupted Expanse.' },
    ],
    finds: [
      { id: 'kaladi', text: 'At the Serene Interloper marker, look for the Court of Sacred Waters and speak to Kaladi, the Water Priestess.' },
      { id: 'ivory-allegiance', text: 'Look for the Ivory Allegiance rare encounter while exploring the dream.' },
    ],
  },
  {
    id: 'doryanis-dream',
    name: 'Doryani’s Dream',
    area: 'From the Corrupted Expanse',
    routeGroup: 'rescue-dreams',
    route: [
      { id: 'doryanis-dream-entry', text: 'Enter Doryani’s Dream from the Corrupted Expanse. Find the Hooded One and speak to him.' },
      { id: 'prodigium', text: 'Defeat Doryani, the Prodigium.' },
      { id: 'free-doryani', text: 'Open the cocoon and speak to Doryani. Return to the Corrupted Expanse.' },
    ],
    finds: [
      { id: 'discarded-prototype', text: 'Check the large open area for the Discarded Prototype rare encounter.' },
    ],
  },
  {
    id: 'tavakais-dream',
    name: 'Tavakai’s Dream',
    area: 'From the Corrupted Expanse',
    routeGroup: 'rescue-dreams',
    route: [
      { id: 'tavakais-dream-entry', text: 'Enter Tavakai’s Dream from the Corrupted Expanse. Find the Hooded One and speak to him.' },
      { id: 'ngakuramakoi', text: 'Defeat Tavakai, the Ngakuramakoi.' },
      { id: 'free-tavakai', text: 'Open the cocoon and speak to Tavakai. Return to the Corrupted Expanse.' },
    ],
    finds: [
      { id: 'jade-legacy', text: 'Look for the Jade Legacy rare encounter while exploring the dream.' },
    ],
  },
  {
    id: 'corrupted-expanse-return',
    name: 'Corrupted Expanse',
    visit: 'Return from the dreams',
    area: 'Level 61',
    route: [
      { id: 'orianas-dream-entry', text: 'Once all three dreamers are free, speak to the Hooded One in the Corrupted Expanse and enter Oriana’s Dream.' },
    ],
  },
  {
    id: 'orianas-dream',
    name: 'Oriana’s Dream',
    area: 'Level 63',
    route: [
      { id: 'church-of-the-fractured', text: 'Find Oriana in the Church of the Fractured. Speak to her and listen before the fight.' },
      { id: 'oriana-the-fractured', text: 'Defeat Oriana, the Fractured.' },
    ],
    upgrades: [
      { id: 'orianas-book', text: 'Pick up and use Oriana’s Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
  },
  {
    id: 'domain-of-the-beast',
    name: 'Domain of the Beast',
    area: 'Level 64',
    route: [
      { id: 'nexus-of-nightmare-exit', text: 'Enter the Domain of the Beast from Oriana’s Dream and find the entrance to the Nexus of Nightmare.' },
    ],
    finds: [
      { id: 'domain-essences', text: 'Look for Essence crystals on the way to the Nexus and free the trapped monsters for their Essences.' },
    ],
  },
  {
    id: 'nexus-of-nightmare',
    name: 'Nexus of Nightmare',
    area: 'Level 64',
    route: [
      { id: 'the-beast', text: 'Find and defeat the Beast.' },
      { id: 'nexus-doryani', text: 'Watch the scene with the Hooded One, then speak to Doryani.' },
    ],
    finds: [
      { id: 'nexus-strongboxes', text: 'Check for Strongboxes in the Nexus before leaving for the Ziggurat Refuge.' },
    ],
  },
  {
    id: 'the-ziggurat-refuge',
    name: 'The Ziggurat Refuge',
    area: 'Town · Endgame',
    route: [
      { id: 'ziggurat-refuge-travel', text: 'After speaking to Doryani in the Nexus, open the World Map and use it to travel to the Ziggurat Refuge.' },
    ],
    upgrades: [
      { id: 'doryanis-book', text: 'Speak to Doryani in the Refuge and use the final Book of Specialisation.', reward: '+2 Weapon Set Passives' },
    ],
  },
];
