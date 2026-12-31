/* Illustrated jacket covers for Read With Me. Loaded after catalog-data.js and before app.js. */
(() => {
  const palette = (cover, text, ink, paper, accent, shade) => ({ cover, text, ink, paper, accent, shade });

  const palettes = {
    whisper: palette('linear-gradient(160deg, #2c6f74 0%, #4f9a96 58%, #d7a184 100%)', '#fff8ec', '#244e4c', '#f4ead6', '#e7b089', '#1d4544'),
    pearl: palette('#efe6cc', '#314650', '#3d5560', '#fff8e8', '#c4a15a', '#8d7a52'),
    alone: palette('#f3ebe1', '#2c282c', '#3a3438', '#fffaf3', '#d4654a', '#8d6a62'),
    coffee: palette('linear-gradient(165deg, #2f7472 0%, #5aa89a 62%, #d7c09a 100%)', '#fff8ec', '#245652', '#f6eedc', '#e0b56a', '#1f4c4a'),
    bean: palette('#d7a24a', '#2c3c44', '#31444c', '#f7efd8', '#3f5d66', '#8a6a32'),
    garden: palette('linear-gradient(160deg, #e7efd4 0%, #c5d7ae 100%)', '#314838', '#3d5644', '#f7f3e4', '#c9846c', '#6d8464'),
    stupid: palette('#1b1d20', '#f6efe2', '#f3ead8', '#f7f1e4', '#c46a58', '#0e1012'),
    prince: palette('linear-gradient(165deg, #f4e7b4 0%, #f7f0d4 100%)', '#3d3a52', '#45425c', '#fffaf0', '#c98478', '#8d8458'),
    cats: palette('#f4efe2', '#2f333c', '#343844', '#fffaf1', '#c4a15c', '#8a8170'),
    nights: palette('linear-gradient(165deg, #c48974 0%, #d7a892 100%)', '#243444', '#2c3e4c', '#f6efe0', '#f0e2b8', '#8a5c4c'),
    school: palette('linear-gradient(165deg, #d5ddd8 0%, #8ea0a4 100%)', '#2c3a40', '#33444a', '#f6f1e6', '#c98472', '#5c6e72'),
    moon: palette('linear-gradient(165deg, #24344c 0%, #4a4668 100%)', '#f8f0dc', '#f3ead4', '#f7f0de', '#e2c57a', '#182433'),
    forest: palette('#7d8d6c', '#fff7e8', '#314536', '#f4eddc', '#c4a06a', '#4e5c42'),
    sea: palette('#9aaba2', '#2c3e46', '#314850', '#f5efe0', '#b56d52', '#5d726c'),
    plum: palette('#34383c', '#fff4e4', '#2c2e32', '#f4ecdc', '#c4845c', '#222428'),
    rose: palette('#c4846c', '#243640', '#34444c', '#f6eedc', '#8d5648', '#8a5848'),
    blue: palette('#5a647c', '#fff6e6', '#334054', '#f3ecda', '#c4a05c', '#3a4356'),
    wheat: palette('#efe4bc', '#2a384c', '#314258', '#fff9ea', '#a56d58', '#8d7d52'),
    coral: palette('#b67c66', '#fff6e8', '#3a4448', '#f5eddc', '#4e6e6e', '#7a5246'),
    paper: palette('#f3eee0', '#3a3a36', '#42443e', '#fffaf0', '#a56c5c', '#8a8170'),
    red: palette('#c67c70', '#fff7ea', '#34444c', '#f6eedc', '#9a4c42', '#8a5248')
  };

  const shade = '<ellipse cx="50" cy="88" rx="30" ry="3.2" fill="var(--shade)" opacity=".22"/>';
  const ground = '<path d="M16 86h68" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>';

  const covers = {
    'whispering-rooms': {
      kicker: 'A STORY OF QUIET ROOMS',
      palette: palettes.whisper,
      art: `${shade}<path d="M22 84V46a28 28 0 0 1 56 0v38Z" fill="var(--paper)"/><path d="M32 84V50a18 18 0 0 1 36 0v34Z" fill="var(--accent)"/><path d="M40 58h20v18H40Z" fill="none" stroke="var(--paper)" stroke-width="2.2"/><path d="M50 58v18M40 67h20" stroke="var(--paper)" stroke-width="2"/><circle cx="50" cy="46" r="2.4" fill="var(--paper)"/>${ground}`
    },
    pearl: {
      kicker: 'PENGUIN MODERN CLASSICS',
      palette: palettes.pearl,
      art: `${shade}<path d="M18 74c10-4 22-4 32 0s22 4 32 0v12H18Z" fill="var(--accent)" opacity=".85"/><path d="M50 28c18 12 20 34 0 46-20-12-18-34 0-46Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 36v30M50 66 36 42m14 24 14-24M50 66 32 50m18 16 18-16" fill="none" stroke="var(--accent)" stroke-width="1.6"/><circle cx="50" cy="58" r="7" fill="#fffaf0" stroke="var(--ink)" stroke-width="1.8"/><circle cx="48" cy="56" r="1.6" fill="#fff"/>`
    },
    'perfect-day': {
      kicker: 'A QUIET COMING OF AGE',
      palette: palettes.alone,
      art: `${shade}<circle cx="72" cy="28" r="8" fill="var(--accent)" opacity=".9"/><path d="M24 84V52l26-20 26 20v32Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 54 50 30l30 24" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 84V66h16v18" fill="var(--accent)"/><path d="M32 60h10v10H32Zm26 0h10v10H58Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>${ground}`
    },
    'before-coffee': {
      kicker: 'A CAFÉ AT THE EDGE OF TIME',
      palette: palettes.coffee,
      art: `${shade}<circle cx="72" cy="30" r="11" fill="var(--accent)"/><path d="M30 48h36v26a14 14 0 0 1-14 14H44a14 14 0 0 1-14-14Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M66 56h8a8 8 0 0 1 0 16h-8" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M42 42c-4-6 4-7 0-13m14 13c-4-6 4-7 0-13" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>${ground}`
    },
    'pleasures-tokyo': {
      kicker: 'A STORY OF KINDNESS',
      palette: palettes.bean,
      art: `${shade}<path d="M26 50h48v34H26Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M22 46h56v8H22Z" fill="var(--accent)"/><path d="M34 66c5-7 12-7 17 0-5 8-12 8-17 0Zm16 8c5-7 12-7 17 0-5 8-12 8-17 0Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.6"/>${ground}`
    },
    'secret-garden': {
      kicker: 'AN EVERGREEN CLASSIC',
      palette: palettes.garden,
      art: `${shade}<path d="M24 84V50a26 26 0 0 1 52 0v34Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 84V42" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M50 58c-8-2-14-8-14-14 8 0 14 6 14 14Zm0 8c8-2 14-8 14-14-8 0-14 6-14 14Z" fill="var(--accent)"/><circle cx="36" cy="40" r="4" fill="var(--accent)"/><circle cx="66" cy="44" r="3.4" fill="var(--accent)"/>${ground}`
    },
    'stupid-man': {
      kicker: 'LITTLE BLACK CLASSICS',
      palette: palettes.stupid,
      art: `${shade}<rect x="22" y="28" width="56" height="56" rx="2" fill="var(--paper)"/><path d="M30 74c8-18 16-28 28-36-2 12 6 18 22 16-7 8-12 16-14 26-10-5-20-7-36-6Z" fill="var(--ink)"/><path d="M36 42c6 4 10 10 13 16M66 36c-6 6-10 12-13 18" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/><circle cx="68" cy="72" r="4" fill="var(--accent)"/>`
    },
    'little-prince': {
      kicker: 'A SMALL PLANET, A GREAT FRIENDSHIP',
      palette: palettes.prince,
      art: `${shade}<ellipse cx="50" cy="62" rx="28" ry="8" fill="none" stroke="var(--accent)" stroke-width="2.2" transform="rotate(-16 50 62)"/><circle cx="50" cy="54" r="16" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 64V50m0 7-7-6m7 10 7-6" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/><path d="M50 48c-6-6-12 0 0 9 12-9 6-15 0-9Z" fill="var(--accent)"/><path d="m24 34 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Zm50 2 1.6 4 4 .8-3.2 2.4.8 4-3.2-2.4-3.2 2.4.8-4-3.2-2.4 4-.8Z" fill="var(--accent)"/>`
    },
    'cats-disappeared': {
      kicker: 'A NOVEL ABOUT WHAT REMAINS',
      palette: palettes.cats,
      art: `${shade}<path d="M26 84V48h48v36Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M36 84V58h28v26Z" fill="var(--accent)"/><path d="M50 58v26" stroke="var(--paper)" stroke-width="2"/><circle cx="44" cy="70" r="1.8" fill="var(--ink)"/><circle cx="70" cy="34" r="9" fill="none" stroke="var(--accent)" stroke-width="2.2"/><path d="m67 34 2.4 2.4 4.2-5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round"/>${ground}`
    },
    'white-nights': {
      kicker: 'A CLASSIC NOVEL',
      palette: palettes.nights,
      art: `${shade}<circle cx="68" cy="30" r="12" fill="var(--paper)"/><path d="M14 72c12-7 24-7 36 0s24 7 36 0v14H14Z" fill="var(--accent)"/><path d="M30 64V50h40v14M36 50V42m28 8V42" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M26 66h48" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M18 78c10-5 20-5 30 0s20 5 30 0" fill="none" stroke="var(--paper)" stroke-width="1.8"/>`
    },
    schoolgirl: {
      kicker: 'MODERN JAPANESE CLASSICS',
      palette: palettes.school,
      art: `${shade}<circle cx="36" cy="32" r="8" fill="none" stroke="var(--ink)" stroke-width="2.2"/><circle cx="64" cy="32" r="8" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M44 32h12M28 32h-6m50 0h6" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><rect x="22" y="48" width="56" height="34" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M30 58h40M30 66h40M30 74h26" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'moon-sleeps': {
      kicker: 'A NIGHTTIME FABLE',
      palette: palettes.moon,
      art: `${shade}<path d="M64 28c-16 4-22 22-12 34 8 9 22 7 29-2-14 2-24-13-17-32Z" fill="var(--paper)"/><path d="M16 78c12-11 24-11 36 0s24 11 36 0v10H16Z" fill="var(--accent)" opacity=".9"/><path d="m28 36 1.6 4 4 .8-3.2 2.4.8 4-3.2-2.4-3.2 2.4.8-4-3.2-2.4 4-.8Zm46 8 1.4 3.4 3.4.7-2.7 2 .7 3.4-2.8-2-2.8 2 .7-3.4-2.7-2 3.4-.7Z" fill="var(--paper)"/>`
    },
    'the-hobbit': {
      kicker: 'A SMALL HOME, A GRAND ADVENTURE',
      palette: palettes.forest,
      art: `${shade}<path d="M16 78c18-16 50-16 68 0" fill="var(--accent)" opacity=".55"/><path d="M28 80V58a22 22 0 0 1 44 0v22Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="64" r="10" fill="var(--accent)" stroke="var(--ink)" stroke-width="2"/><circle cx="54" cy="64" r="1.6" fill="var(--paper)"/>${ground}`
    },
    earthsea: {
      kicker: 'A WIZARD AND AN UNKNOWN COAST',
      palette: palettes.sea,
      art: `${shade}<path d="M14 68c12-7 24-7 36 0s24 7 36 0M14 78c12-7 24-7 36 0s24 7 36 0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M50 30v36L28 60Zm3 6v30l18-6Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><path d="M78 36h12m-6-6v12" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'howls-moving-castle': {
      kicker: 'A CASTLE ON THE MOVE',
      palette: palettes.plum,
      art: `${shade}<path d="M22 84V56h56v28Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M28 56V44h14v12m16 0V44h14v12M40 56V34h20v50H40Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="m26 44 9-12 9 12m16 0 9-12 9 12M38 34l12-14 12 14Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M46 68h8v16h-8Z" fill="var(--accent)"/>${ground}`
    },
    'starless-sea': {
      kicker: 'A SEA OF STORIES',
      palette: palettes.sea,
      art: `${shade}<circle cx="68" cy="32" r="12" fill="var(--accent)"/><path d="M12 58c12-7 25-7 38 0s25 7 38 0v28H12Z" fill="var(--paper)"/><path d="M12 66c12-7 25-7 38 0s25 7 38 0M12 76c12-7 25-7 38 0s25 7 38 0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    stardust: {
      kicker: 'A STAR JUST WITHIN REACH',
      palette: palettes.wheat,
      art: `${shade}<path d="m50 18 8 20 22 2-17 14 5 21-18-11-18 11 5-21-17-14 22-2Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="m50 30 4.5 12 12 .8-9.5 7.4 3 12.4-10-6.2-10 6.2 3-12.4-9.5-7.4 12-.8Z" fill="var(--paper)" opacity=".8"/>${ground}`
    },
    'lion-witch-wardrobe': {
      kicker: 'A WARDROBE OPENS INTO WINTER',
      palette: palettes.blue,
      art: `${shade}<circle cx="72" cy="30" r="12" fill="var(--accent)"/><circle cx="78" cy="26" r="10" fill="var(--cover)"/><path d="M28 82V36h44v46Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M34 42h14v32H34Zm18 0h14v32H52Z" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="44" cy="58" r="1.8" fill="var(--accent)"/><circle cx="56" cy="58" r="1.8" fill="var(--accent)"/>${ground}`
    },
    'book-of-three': {
      kicker: 'THREE BOOKS, ONE QUEST',
      palette: palettes.forest,
      art: `${shade}<path d="M24 30c9-4 18-4 26 0v16c-8-4-17-4-26 0Zm26 0c9-4 18-4 26 0v16c-8-4-17-4-26 0Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><path d="M24 50c9-4 18-4 26 0v16c-8-4-17-4-26 0Zm26 0c9-4 18-4 26 0v16c-8-4-17-4-26 0Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="2"/><path d="M24 70c9-4 18-4 26 0v12c-8-3-17-3-26 0Zm26 0c9-4 18-4 26 0v12c-8-3-17-3-26 0Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><path d="M50 31v50" stroke="var(--ink)" stroke-width="1.8"/>`
    },
    'ocean-at-end-of-lane': {
      kicker: 'A HOUSE BESIDE DEEP WATER',
      palette: palettes.blue,
      art: `${shade}<path d="M28 26a13 13 0 1 0 16 18 11 11 0 0 1-16-18Z" fill="var(--paper)"/><path d="M58 54 70 42l14 12v22H58Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="m54 54 16-14 16 14" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 74c12-7 24-7 36 0s24 7 40 0M12 84c12-7 24-7 36 0s24 7 40 0" fill="none" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/>`
    },
    'midnight-library': {
      kicker: 'A LIBRARY BETWEEN LIVES',
      palette: palettes.plum,
      art: `${shade}<path d="M20 82V36h16v46m6 0V26h16v56m6 0V36h16v46" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M24 46h8m-8 8h8m14-16h8m-8 8h8m-8 8h8m14-14h8m-8 8h8" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><path d="M42 82V66a8 8 0 0 1 16 0v16Z" fill="var(--accent)"/>${ground}`
    },
    'book-thief': {
      kicker: 'WORDS KEPT SAFE',
      palette: palettes.rose,
      art: `${shade}<path d="M18 28c12-6 22-6 32 0v52c-10-6-20-6-32 0Zm32 0c12-6 22-6 32 0v52c-10-6-20-6-32 0Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M26 42h16m-16 8h16m16-8h16m-16 8h16" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><path d="M50 29v50" stroke="var(--ink)" stroke-width="2"/>`
    },
    'golden-compass': {
      kicker: 'A COMPASS FOR THE NORTH',
      palette: palettes.wheat,
      art: `${shade}<circle cx="50" cy="52" r="30" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="52" r="23" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="m50 28 8 24-8 26-8-26Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="50" cy="52" r="3.2" fill="var(--ink)"/><path d="M50 16v6m0 60v6M16 52h6m56 0h6" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'addie-larue': {
      kicker: 'A MEMORY THAT WILL NOT FADE',
      palette: palettes.plum,
      art: `${shade}<rect x="26" y="28" width="48" height="52" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><rect x="33" y="35" width="34" height="36" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="M42 62c4-10 12-10 16 0" fill="none" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="48" r="4" fill="var(--accent)"/><path d="M78 34h8m-4-4v8" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>${ground}`
    },
    'pride-prejudice': {
      kicker: 'FIRST IMPRESSIONS, LASTING CHANGE',
      palette: palettes.rose,
      art: `${shade}<path d="M28 54 50 36l22 18Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 54h36v28H32Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M38 54v22m8-22v22m8-22v22m8-22v22" stroke="var(--accent)" stroke-width="2.2"/><path d="M46 82V70a4 4 0 0 1 8 0v12" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M18 78c2-8 8-10 12-4m40 4c2-8 8-10 12-4" fill="var(--accent)" opacity=".75"/>${ground}`
    },
    'little-women': {
      kicker: 'FOUR SISTERS, ONE HOME',
      palette: palettes.coral,
      art: `${shade}<path d="M26 82V50l24-18 24 18v32Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 52 50 30l28 22" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 56h12v12H34Zm20 0h12v12H54Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M44 82V66h12v16" fill="var(--accent)"/>${ground}`
    },
    'alice-wonderland': {
      kicker: 'CURIOSITY CHANGES EVERYTHING',
      palette: palettes.blue,
      art: `${shade}<circle cx="50" cy="50" r="24" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="50" r="18" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="M50 38v13l9 6M50 26v-6m-5 0h10" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M18 82V52m-6 12h12m58 18V46m-6 12h12" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>${ground}`
    },
    'anne-green-gables': {
      kicker: 'A HOME WITH ROOM TO IMAGINE',
      palette: palettes.red,
      art: `${shade}<path d="M26 82V48l24-18 24 18v34Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 50 50 28l28 22" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/><path d="M66 40V28h8v16" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/><path d="M34 56h12v12H34Zm20 0h12v12H54Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M44 82V66h12v16" fill="var(--accent)"/>${ground}`
    },
    'treasure-island': {
      kicker: 'A MAP TO THE SHORE',
      palette: palettes.wheat,
      art: `${shade}<path d="M18 28c12-6 22 6 34 0s22 6 32 0v48c-10 6-20-6-32 0s-22-6-34 0Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M28 64c8-12 14-14 22-8 6 4 12 0 18-10 5-9 12-12 20-6" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="2 4" stroke-linecap="round"/><path d="m64 38 10 12m0-12L64 50" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>`
    },
    'time-machine': {
      kicker: 'TIME HELD INSIDE A DIAL',
      palette: palettes.blue,
      art: `${shade}<circle cx="50" cy="52" r="30" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="52" r="23" fill="none" stroke="var(--accent)" stroke-width="2"/><path d="M50 32v20l14 8" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M50 24v5m28 23h-5M50 80v-5M22 52h5" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'wizard-of-oz': {
      kicker: 'A ROAD HOME',
      palette: palettes.wheat,
      art: `${shade}<path d="M22 82V58l18-14 18 14v24Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 60 40 42l22 18" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/><path d="M36 82V68h8v14" fill="var(--accent)"/><path d="M58 84c6-10 12-18 22-28" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/><path d="M62 84c5-8 10-14 18-22" fill="none" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/>${ground}`
    },
    'wind-willows': {
      kicker: 'FRIENDS ALONG THE RIVER',
      palette: palettes.sea,
      art: `${shade}<path d="M12 70c12-7 24-7 38 0s24 7 38 0M12 80c12-6 24-6 38 0s24 6 38 0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M28 58h44l-8 14H36Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M48 32v26L34 52Zm3 6v20l12-5Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8"/>`
    },
    'call-of-wild': {
      kicker: 'A ROAD THROUGH THE NORTH',
      palette: palettes.blue,
      art: `${shade}<path d="m12 78 22-34 14 18 16-30 24 46Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="m34 44 6 10 8-6m16-16 6 10 7-4" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><path d="M18 84h64" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'room-with-view': {
      kicker: 'A WINDOW ONTO ANOTHER LIFE',
      palette: palettes.wheat,
      art: `${shade}<path d="M26 82V46a24 24 0 0 1 48 0v36" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 24v58M28 54h20m4 0h20" stroke="var(--ink)" stroke-width="2.2"/><path d="M32 74c5-6 10-6 15 0m10 0c5-6 10-6 15 0" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><circle cx="66" cy="36" r="3.2" fill="var(--accent)"/>${ground}`
    },
    'railway-children': {
      kicker: 'THREE CHILDREN BY THE RAILWAY',
      palette: palettes.forest,
      art: `${shade}<path d="M20 46h52c8 0 12 5 12 12v14H20Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M28 52h14v12H28Zm20 0h14v12H48Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><circle cx="34" cy="74" r="5" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="66" cy="74" r="5" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M18 84h64M24 84l4 6m16-6 4 6m16-6 4 6" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    kitchen: {
      kicker: 'A KITCHEN AFTER MIDNIGHT',
      palette: palettes.coral,
      art: `${shade}<path d="M22 84V40h56v44Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M30 48h16v14H30Zm22 0h16v14H52Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M34 74h32v8H34Z" fill="var(--accent)"/><path d="M40 68c0-7 20-7 20 0" fill="none" stroke="var(--ink)" stroke-width="2.2"/>${ground}`
    },
    'guest-cat': {
      kicker: 'A GARDEN ROOM, A QUIET VISIT',
      palette: palettes.sea,
      art: `${shade}<path d="M22 82V40h56v42Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M30 48h40v20H30Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 48v20M30 58h40" stroke="var(--ink)" stroke-width="1.6"/><path d="M28 78h12l4-8 6 8h14" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="70" cy="74" rx="7" ry="3.2" fill="var(--accent)"/>${ground}`
    },
    'convenience-store-woman': {
      kicker: 'A SMALL SHOP, A STEADY LIFE',
      palette: palettes.wheat,
      art: `${shade}<path d="M20 84V44h60v40Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M20 44h60v10H20Z" fill="var(--accent)"/><path d="M30 62h14v14H30Zm26 0h14v14H56Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M44 68h12v16H44Z" fill="none" stroke="var(--ink)" stroke-width="2"/>${ground}`
    },
    'housekeeper-professor': {
      kicker: 'NUMBERS AND EIGHTY MINUTES',
      palette: palettes.blue,
      art: `${shade}<rect x="20" y="28" width="60" height="42" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M28 40h18M28 50h26M28 60h12" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><circle cx="66" cy="56" r="7" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M24 80h52M32 80v8m36-8v8" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`
    },
    'travelling-cat': {
      kicker: 'A JOURNEY WITH A LOYAL CAT',
      palette: palettes.forest,
      art: `${shade}<path d="M24 68h36l8-14h14v14" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="36" cy="74" r="5.5" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="68" cy="74" r="5.5" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8"/><path d="M46 54c3-7 8-8 11-4 2-5 9-3 9 2 3 0 5 5 2 8H44c-3-3-1-7 2-6Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>${ground}`
    },
    'morisaki-bookshop': {
      kicker: 'A SECONDHAND SHOP',
      palette: palettes.plum,
      art: `${shade}<path d="M22 84V42h56v42Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M30 52h12v26H30Zm16 0h12v26H46Zm16 0h12v26H62Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.6"/><path d="M26 46h48" stroke="var(--ink)" stroke-width="2"/>${ground}`
    },
    'library-answer': {
      kicker: 'A QUESTION, THEN A BOOK',
      palette: palettes.wheat,
      art: `${shade}<path d="M20 82V34h16v48m8 0V26h16v56m8 0V38h14v44" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M24 44h8m-8 8h8m14-14h8m-8 8h8m14-4h6m-6 8h6" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/><circle cx="74" cy="28" r="6" fill="var(--accent)"/>${ground}`
    },
    'cat-saved-books': {
      kicker: 'A RESCUE MADE OF BOOKS',
      palette: palettes.rose,
      art: `${shade}<path d="M20 82V36h18v46m8 0V28h18v54m8 0V40h16v42" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M24 46h10m-10 8h10m16-14h10m-10 8h10m16-4h8m-8 8h8" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/><path d="M42 82V64a8 8 0 0 1 16 0v18Z" fill="var(--accent)"/><path d="M70 30h8v10h-8Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/><path d="M74 30v-6" stroke="var(--accent)" stroke-width="2"/>${ground}`
    },
    'jane-eyre': {
      kicker: 'A LIFE CLAIMED ON HER OWN TERMS',
      palette: palettes.blue,
      art: `${shade}<path d="M26 82V38h48v44Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M36 48h28v20H36Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 48v20M36 58h28" stroke="var(--ink)" stroke-width="1.8"/><path d="M46 76h8v6h-8Z" fill="var(--accent)"/>${ground}`
    },
    emma: {
      kicker: 'MATCHES, MISCHIEF, AND CLARITY',
      palette: palettes.rose,
      art: `${shade}<path d="M28 80V52l22-16 22 16v28Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M42 80V64h16v16" fill="var(--accent)"/><path d="M36 58h8v8h-8Zm20 0h8v8h-8Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M20 72c5-7 9-7 13 0m34 0c5-7 9-7 13 0" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>${ground}`
    },
    'christmas-carol': {
      kicker: 'A SECOND CHANCE AT CHRISTMAS',
      palette: palettes.forest,
      art: `${shade}<path d="M46 26h8v16h-8Z" fill="var(--accent)"/><path d="M40 42h20l-3 28H43Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="50" cy="54" r="5" fill="var(--accent)"/><path d="M28 80c7-9 14-9 22 0 7-9 14-9 22 0" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>${ground}`
    },
    heidi: {
      kicker: 'A GIRL AND THE ALPS',
      palette: palettes.sea,
      art: `${shade}<path d="m12 78 20-32 14 16 16-28 26 44Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M58 70V56l10-7 10 7v14Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.8"/>${ground}`
    },
    'enchanted-april': {
      kicker: 'A CASTLE AND A SOFTER MONTH',
      palette: palettes.coral,
      art: `${shade}<path d="M26 82V44h48v38Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M34 52h12v12H34Zm20 0h12v12H54Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M44 82V68h12v14" fill="var(--accent)"/><path d="M24 44c7-9 14-7 18 0m16 0c6-9 14-9 20 0" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>${ground}`
    },
    'i-capture-castle': {
      kicker: 'A JOURNAL FROM A CASTLE',
      palette: palettes.wheat,
      art: `${shade}<path d="M24 82V42h14v40m24 0V30h14v52M24 82h52" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M28 50h6v7h-6Zm34-12h6v7h-6Z" fill="var(--accent)"/><path d="M42 82V64h16v18" fill="none" stroke="var(--ink)" stroke-width="2"/>${ground}`
    },
    'charing-cross': {
      kicker: 'LETTERS BETWEEN BOOK LOVERS',
      palette: palettes.paper,
      art: `${shade}<path d="M22 74h34v10H22Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><path d="M28 38h26v36H28Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M34 48h14m-14 8h14m-14 8h9" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/><path d="M58 50h22v18H58Zm0 0 11 9 11-9" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>${ground}`
    },
    'peter-pan': {
      kicker: 'A WINDOW OPEN TO NEVERLAND',
      palette: palettes.blue,
      art: `${shade}<path d="M26 82V42h48v40Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M36 52h28v20H36Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 52v20M36 62h28" stroke="var(--ink)" stroke-width="1.8"/><path d="m68 28 2.4 6 6.2.8-4.8 3.6 1.6 6-5.4-3.4-5.4 3.4 1.6-6-4.8-3.6 6.2-.8Z" fill="var(--accent)"/>${ground}`
    },
    'enchanted-forest': {
      kicker: 'A FOREST WITH A LOCKED SECRET',
      palette: palettes.forest,
      art: `${shade}<path d='M18 78c10-22 18-34 32-46 14 12 22 24 32 46' fill='var(--accent)' opacity='.85'/><path d='M50 36v48' stroke='var(--ink)' stroke-width='2.2'/><path d='M34 70h32' stroke='var(--paper)' stroke-width='2'/><circle cx='68' cy='30' r='6' fill='var(--paper)'/>${ground}`
    },
    'winter-notes': {
      kicker: 'NOTES FROM A WINTER JOURNEY',
      palette: palettes.blue,
      art: `${shade}<path d='M22 34h40l8 10v40H22Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M62 34v10h8' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M30 54h28M30 64h22M30 74h16' stroke='var(--accent)' stroke-width='2' stroke-linecap='round'/><path d='M70 28c-8 2-10 12-4 16' fill='none' stroke='var(--paper)' stroke-width='2'/>`
    },
    'infinity-palm': {
      kicker: 'A BEGINNING HELD IN LIGHT',
      palette: palettes.wheat,
      art: `${shade}<circle cx='50' cy='48' r='18' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 36v24M40 48h20' stroke='var(--accent)' stroke-width='2'/><ellipse cx='50' cy='78' rx='22' ry='5' fill='none' stroke='var(--ink)' stroke-width='2'/><circle cx='72' cy='28' r='5' fill='var(--accent)'/>${ground}`
    },
    'necklace-of-jewels': {
      kicker: 'POEMS STRUNG LIKE LIGHT',
      palette: palettes.rose,
      art: `${shade}<path d='M28 40c8 22 36 22 44 0' fill='none' stroke='var(--ink)' stroke-width='2.2'/><circle cx='36' cy='52' r='4' fill='var(--accent)'/><circle cx='50' cy='60' r='5' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='64' cy='52' r='4' fill='var(--accent)'/><path d='M24 78h52' stroke='var(--ink)' stroke-width='2' opacity='.5'/>`
    },
    'autumn-pomegranate': {
      kicker: 'GRANADA IN ITS LAST AUTUMN',
      palette: palettes.coral,
      art: `${shade}<path d='M50 28c12 8 16 22 8 34-8-4-16-4-24 0-8-12-4-26 8-34 2 6 6 6 8 0Z' fill='var(--accent)' stroke='var(--ink)' stroke-width='2'/><path d='M50 30v8' stroke='var(--ink)' stroke-width='2'/><path d='M22 78h56' stroke='var(--ink)' stroke-width='2.2'/><path d='M30 70h10v8H30Zm20 0h10v8H50Zm20 0h10v8H70Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.6'/>${ground}`
    },
    'metamorphosis': {
      kicker: 'A ROOM THAT NO LONGER FITS',
      palette: palettes.plum,
      art: `${shade}<path d='M24 82V40h52v42Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M34 50h32v18H34Z' fill='none' stroke='var(--ink)' stroke-width='1.8'/><path d='M50 50v18M34 59h32' stroke='var(--ink)' stroke-width='1.6'/><path d='M40 78h20' stroke='var(--accent)' stroke-width='2.4'/>${ground}`
    },
    'the-stranger': {
      kicker: 'A COAST, A HARSH LIGHT',
      palette: palettes.wheat,
      art: `${shade}<circle cx='70' cy='30' r='10' fill='var(--accent)'/><path d='M14 70c12-6 24-6 36 0s24 6 36 0v16H14Z' fill='var(--paper)'/><path d='M14 78c12-5 24-5 36 0s24 5 36 0' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M28 62h18v8H28Z' fill='var(--accent)'/>`
    },
    'arabian-nights': {
      kicker: 'A THOUSAND NIGHTS OF STORIES',
      palette: palettes.moon,
      art: `${shade}<path d='M62 28c-14 4-20 20-10 32 8 8 20 6 26-2-12 2-20-12-16-30Z' fill='var(--paper)'/><path d='M24 78c8-16 16-24 26-28 4 10 10 16 22 20-10 4-16 10-18 16-10-2-20-4-30-8Z' fill='var(--accent)' stroke='var(--ink)' stroke-width='1.8'/><path d='m30 36 1.4 3.4 3.4.6-2.6 2 .6 3.4-2.8-1.8-2.8 1.8.6-3.4-2.6-2 3.4-.6Z' fill='var(--paper)'/>`
    },
    'one-no-one': {
      kicker: 'ONE FACE, MANY REFLECTIONS',
      palette: palettes.paper,
      art: `${shade}<rect x='22' y='30' width='24' height='40' rx='2' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><rect x='54' y='30' width='24' height='40' rx='2' fill='var(--accent)' stroke='var(--ink)' stroke-width='2'/><path d='M28 78h44' stroke='var(--ink)' stroke-width='2'/>`
    },
    'caligula': {
      kicker: 'A CROWN WITHOUT MERCY',
      palette: palettes.plum,
      art: `${shade}<path d='M28 58 36 34l14 16 14-16 8 24Z' fill='var(--accent)' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M30 58h40v16H30Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><circle cx='50' cy='66' r='3' fill='var(--accent)'/>${ground}`
    },
    'black-coffee': {
      kicker: 'A CUP, A FORMULA, A CLOSED ROOM',
      palette: palettes.plum,
      art: `${shade}<path d='M30 48h32v22a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M62 54h8a7 7 0 0 1 0 14h-8' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M40 40c-3-5 3-6 0-11m12 11c-3-5 3-6 0-11' fill='none' stroke='var(--accent)' stroke-width='2'/>${ground}`
    },
    'labours-hercules': {
      kicker: 'TWELVE CASES, ONE DETECTIVE',
      palette: palettes.wheat,
      art: `${shade}<circle cx='50' cy='52' r='26' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 32v8m0 24v8M30 52h8m24 0h8' stroke='var(--ink)' stroke-width='2'/><path d='m50 40 6 12-6 12-6-12Z' fill='var(--accent)'/>`
    },
    'they-came-baghdad': {
      kicker: 'A CITY OF GATES AND SECRETS',
      palette: palettes.coral,
      art: `${shade}<path d='M22 80V48h16v32m24 0V40h16v40M38 80V56h24v24' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M46 80V64h8v16' fill='var(--accent)'/><circle cx='72' cy='30' r='7' fill='var(--accent)'/>${ground}`
    },
    'parker-pyne': {
      kicker: 'A CARD FOR OTHER PEOPLE\'S TROUBLES',
      palette: palettes.paper,
      art: `${shade}<rect x='26' y='32' width='48' height='32' rx='2' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M34 44h32M34 52h20' stroke='var(--accent)' stroke-width='2'/><path d='M34 74h32v8H34Z' fill='var(--accent)'/>${ground}`
    },
    'lupin-intervenes': {
      kicker: 'A SMALL AGENCY, A HIDDEN NAME',
      palette: palettes.blue,
      art: `${shade}<path d='M24 80V42h52v38Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M32 50h36v8H32Z' fill='var(--accent)'/><path d='M44 80V62h12v18' fill='none' stroke='var(--ink)' stroke-width='2'/><circle cx='68' cy='34' r='5' fill='var(--accent)'/>${ground}`
    },
    'eight-strokes': {
      kicker: 'EIGHT HOURS, EIGHT PUZZLES',
      palette: palettes.wheat,
      art: `${shade}<circle cx='50' cy='52' r='26' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 52V34m0 18 12 8' stroke='var(--ink)' stroke-width='2.4' stroke-linecap='round'/><circle cx='50' cy='52' r='2.4' fill='var(--accent)'/>`
    },
    'study-in-scarlet': {
      kicker: 'A FIRST CASE IN SCARLET',
      palette: palettes.red,
      art: `${shade}<circle cx='42' cy='46' r='16' fill='none' stroke='var(--ink)' stroke-width='2.4'/><path d='M54 58 72 78' stroke='var(--ink)' stroke-width='3' stroke-linecap='round'/><circle cx='42' cy='46' r='6' fill='var(--accent)'/><path d='M24 82h52' stroke='var(--paper)' stroke-width='2'/>`
    },
    'presence-of-crime': {
      kicker: 'A ROOM AFTER THE FACT',
      palette: palettes.plum,
      art: `${shade}<path d='M26 80V38h48v42Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M36 50h28v16H36Z' fill='none' stroke='var(--ink)' stroke-width='1.8'/><path d='M46 74h8v6h-8Z' fill='var(--accent)'/><path d='M62 30h10v8H62Z' fill='var(--accent)'/>${ground}`
    },
    'notes-underground': {
      kicker: 'A VOICE FROM BELOW THE STREET',
      palette: palettes.blue,
      art: `${shade}<path d='M20 40h60v12H20Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M28 52v28h44V52' fill='var(--accent)' stroke='var(--ink)' stroke-width='2'/><path d='M36 64h28M36 72h18' stroke='var(--paper)' stroke-width='2'/>`
    },
    'art-of-saying-no': {
      kicker: 'A CLEAR BOUNDARY',
      palette: palettes.paper,
      art: `${shade}<rect x='24' y='32' width='52' height='40' rx='3' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M36 52h28' stroke='var(--accent)' stroke-width='3' stroke-linecap='round'/><path d='M32 80h36' stroke='var(--ink)' stroke-width='2'/>`
    },
    'art-of-war': {
      kicker: 'STRATEGY HELD IN FEW LINES',
      palette: palettes.forest,
      art: `${shade}<path d='M24 70 50 30l26 40Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M50 42v22' stroke='var(--accent)' stroke-width='2.4'/><path d='M34 78h32' stroke='var(--ink)' stroke-width='2'/>`
    },
    'ginza-stationery': {
      kicker: 'PAPER, INK, AND A CAREFUL LETTER',
      palette: palettes.wheat,
      art: `${shade}<path d='M28 30h32v48H28Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M36 42h16M36 52h16M36 62h10' stroke='var(--accent)' stroke-width='2'/><path d='M64 58h14v18H64Zm0 0 7 7 7-7' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.8'/>${ground}`
    },
    'nine-lives-bookshop': {
      kicker: 'A SHOP THAT NEVER EMPTIES',
      palette: palettes.rose,
      art: `${shade}<path d='M22 82V40h56v42Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M30 50h12v24H30Zm16 0h12v24H46Zm16 0h12v24H62Z' fill='var(--accent)' stroke='var(--ink)' stroke-width='1.5'/><path d='M26 44h48' stroke='var(--ink)' stroke-width='2'/>${ground}`
    },
    'before-i-knew': {
      kicker: 'A CUP BEFORE THE FEELING IS NAMED',
      palette: palettes.coffee,
      art: `${shade}<circle cx='72' cy='30' r='8' fill='var(--accent)'/><path d='M30 48h34v24a13 13 0 0 1-13 13H43a13 13 0 0 1-13-13Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M64 56h7a7 7 0 0 1 0 14h-7' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M42 42c-3-5 3-6 0-11' fill='none' stroke='var(--accent)' stroke-width='2'/>${ground}`
    },
    'self-portraits': {
      kicker: 'A MIRROR WITH NO FACE',
      palette: palettes.school,
      art: `${shade}<rect x='30' y='26' width='40' height='52' rx='20' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M40 78h20v6H40Z' fill='var(--accent)'/><path d='M42 48h16' stroke='var(--accent)' stroke-width='2'/>`
    },
    'no-one-knows': {
      kicker: 'A WINDOW ON A PRIVATE VOICE',
      palette: palettes.blue,
      art: `${shade}<path d='M26 80V44a24 24 0 0 1 48 0v36' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 22v58M28 52h20m4 0h20' stroke='var(--ink)' stroke-width='2'/><circle cx='66' cy='34' r='3' fill='var(--accent)'/>${ground}`
    },
    'justice-smile': {
      kicker: 'A STAGE BEFORE THE CHOICE',
      palette: palettes.coral,
      art: `${shade}<path d='M20 70h60v12H20Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M28 70V46h44v24' fill='none' stroke='var(--ink)' stroke-width='2.2'/><path d='M28 46c8-10 36-10 44 0' fill='var(--accent)'/><path d='M40 58h20' stroke='var(--accent)' stroke-width='2'/>${ground}`
    },
    'hot-chocolate': {
      kicker: 'A THURSDAY CUP',
      palette: palettes.coral,
      art: `${shade}<path d='M30 46h34v26a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M64 54h8a7 7 0 0 1 0 14h-8' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M38 46c8-8 20-8 28 0' fill='var(--accent)'/>${ground}`
    },
    'okay-not-along': {
      kicker: 'ROOM ENOUGH FOR DISTANCE',
      palette: palettes.sea,
      art: `${shade}<circle cx='36' cy='50' r='12' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><circle cx='64' cy='50' r='12' fill='var(--accent)' stroke='var(--ink)' stroke-width='2'/><path d='M48 50h4' stroke='var(--ink)' stroke-width='2'/><path d='M24 78h52' stroke='var(--ink)' stroke-width='2' opacity='.5'/>`
    },
    'healing-hippo': {
      kicker: 'A PARK BENCH AND A QUIET PROMISE',
      palette: palettes.garden,
      art: `${shade}<path d='M22 70h56v8H22Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M28 70V58h8v12m28 0V58h8v12' stroke='var(--ink)' stroke-width='2'/><path d='M40 48c8-12 20-12 28 0' fill='none' stroke='var(--accent)' stroke-width='2.4'/><circle cx='68' cy='32' r='6' fill='var(--accent)'/>${ground}`
    },
    'diary-of-a-cat': {
      kicker: 'A YEAR OF MEALS AND SEASONS',
      palette: palettes.wheat,
      art: `${shade}<path d='M28 28h36v52H28Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M36 40h20M36 50h20M36 60h14' stroke='var(--accent)' stroke-width='2'/><path d='M64 64h12v12H64Z' fill='var(--accent)'/>${ground}`
    },
    'lantern-memories': {
      kicker: 'A LANTERN OF CHOSEN DAYS',
      palette: palettes.moon,
      art: `${shade}<path d='M38 34h24v8H38Z' fill='var(--accent)'/><path d='M34 42h32v28a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 50v16' stroke='var(--accent)' stroke-width='2'/><circle cx='50' cy='58' r='4' fill='var(--accent)'/>${ground}`
    },
    'tear-and-smile': {
      kicker: 'SORROW AND DELIGHT, SIDE BY SIDE',
      palette: palettes.rose,
      art: `${shade}<path d='M36 34c0 14-10 16-10 26a10 10 0 0 0 20 0c0-10-10-12-10-26Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M58 62c6-8 16-8 22 0' fill='none' stroke='var(--accent)' stroke-width='2.4'/><circle cx='69' cy='48' r='8' fill='var(--accent)'/>`
    },
    'apartment-freedom': {
      kicker: 'A ROOM THAT LEARNED TO BE FREE',
      palette: palettes.blue,
      art: `${shade}<path d='M24 82V40h52v42Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M34 50h14v14H34Zm18 0h14v14H52Z' fill='none' stroke='var(--ink)' stroke-width='1.8'/><path d='M44 82V66h12v16' fill='var(--accent)'/>${ground}`
    },
    'insulted-injured': {
      kicker: 'A CITY OF CLOSED DOORS',
      palette: palettes.blue,
      art: `${shade}<path d='M20 80V46h18v34m8 0V36h18v44m8 0V50h16v30' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M26 56h6m16-10h6m16 14h6' stroke='var(--accent)' stroke-width='2'/>${ground}`
    },
    'before-forget-kindness': {
      kicker: 'KINDNESS, BEFORE IT COOLS',
      palette: palettes.coffee,
      art: `${shade}<path d='M28 50h36v22a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M64 56h8a7 7 0 0 1 0 14h-8' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M40 40c6 6 14 6 20 0' fill='none' stroke='var(--accent)' stroke-width='2.2'/>${ground}`
    },
    'tyll': {
      kicker: 'A ROAD THROUGH A LONG WAR',
      palette: palettes.forest,
      art: `${shade}<path d='M18 78c16-8 28-20 32-36 8 12 18 22 32 28' fill='none' stroke='var(--ink)' stroke-width='2.2'/><path d='M30 70h16l-4 10H28Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.8'/><circle cx='70' cy='30' r='6' fill='var(--accent)'/>${ground}`
    },
    'before-memory-fades': {
      kicker: 'A CHAIR BEFORE MEMORY THINS',
      palette: palettes.coffee,
      art: `${shade}<path d='M32 40h28v28H32Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M28 68h36v8H28Z' fill='var(--accent)'/><path d='M36 76v8m20-8v8' stroke='var(--ink)' stroke-width='2'/><circle cx='70' cy='32' r='7' fill='var(--accent)'/>${ground}`
    },
    'before-we-say-goodbye': {
      kicker: 'ONE MORE CUP, ONE FAREWELL',
      palette: palettes.nights,
      art: `${shade}<path d='M30 48h32v24a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M62 54h8a7 7 0 0 1 0 14h-8' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M24 34h16' stroke='var(--accent)' stroke-width='2.4'/>${ground}`
    },
    'journey-tokyo': {
      kicker: 'TRACKS BETWEEN TWO CITIES',
      palette: palettes.wheat,
      art: `${shade}<path d='M18 78c18-4 28-16 32-30 8 10 18 18 32 22' fill='none' stroke='var(--ink)' stroke-width='2.2'/><path d='M22 84h56M28 84l4-8m14 8 4-8m14 8 4-8' stroke='var(--accent)' stroke-width='2'/><circle cx='70' cy='30' r='6' fill='var(--paper)'/>`
    },
    'goat-songs': {
      kicker: 'A SONG UNDER A PALE MOON',
      palette: palettes.moon,
      art: `${shade}<path d='M60 28c-14 4-18 20-8 30 8 8 20 6 26-2-12 2-20-12-18-28Z' fill='var(--paper)'/><path d='M24 70c8-6 16-6 24 0s16 6 24 0' fill='none' stroke='var(--accent)' stroke-width='2.2'/><path d='M30 78h40' stroke='var(--paper)' stroke-width='2'/>`
    },
    'hill-house': {
      kicker: 'A HOUSE THAT KEEPS ITS OWN HOURS',
      palette: palettes.plum,
      art: `${shade}<path d='M24 82V50l26-20 26 20v32Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2' stroke-linejoin='round'/><path d='M44 82V64h12v18' fill='var(--accent)'/><path d='M34 56h10v10H34Zm22 0h10v10H56Z' fill='none' stroke='var(--ink)' stroke-width='1.6'/><path d='M68 28c-8 2-10 12-4 16' fill='none' stroke='var(--paper)' stroke-width='2'/>${ground}`
    },
    'granada': {
      kicker: 'COURTYARDS ABOVE THE CITY',
      palette: palettes.coral,
      art: `${shade}<path d='M20 80V52h18v28m8 0V40h16v40m8 0V48h18v32' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M46 40c4-8 12-8 16 0' fill='var(--accent)'/><path d='M28 62h6m20-12h6m16 10h6' stroke='var(--accent)' stroke-width='2'/>${ground}`
    },
    'tell-tale-heart': {
      kicker: 'A FLOORBOARD AND A LATE HOUR',
      palette: palettes.plum,
      art: `${shade}<path d='M22 70h56v12H22Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M30 70V58h40v12' fill='none' stroke='var(--ink)' stroke-width='2'/><circle cx='50' cy='42' r='10' fill='none' stroke='var(--accent)' stroke-width='2.2'/><path d='M50 36v6l4 3' stroke='var(--ink)' stroke-width='1.8'/>`
    },
    'ivan-ilyich': {
      kicker: 'A LIFE MEASURED TOO LATE',
      palette: palettes.paper,
      art: `${shade}<circle cx='50' cy='48' r='20' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M50 48V34m0 14 10 6' stroke='var(--ink)' stroke-width='2.2' stroke-linecap='round'/><path d='M28 80h44' stroke='var(--accent)' stroke-width='2.4'/>`
    },
    'poe-poems': {
      kicker: 'NIGHT VERSES AND A PALE STAR',
      palette: palettes.moon,
      art: `${shade}<path d='M28 30h32v48H28Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M36 42h16M36 52h16M36 62h10' stroke='var(--accent)' stroke-width='2'/><path d='m70 28 2 5 5 .6-4 3 1 5-4-2.6-4 2.6 1-5-4-3 5-.6Z' fill='var(--paper)'/>`
    },
    'the-idiot': {
      kicker: 'A QUIET LIGHT IN A HARD CITY',
      palette: palettes.blue,
      art: `${shade}<path d='M22 80V48h56v32Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M34 58h12v12H34Zm20 0h12v12H54Z' fill='none' stroke='var(--ink)' stroke-width='1.6'/><circle cx='70' cy='32' r='8' fill='var(--accent)'/>${ground}`
    },
    'crime-punishment': {
      kicker: 'A STAIR, A DOOR, A LONG NIGHT',
      palette: palettes.plum,
      art: `${shade}<path d='M28 80V36h20v44m8 0V48h20v32' fill='var(--paper)' stroke='var(--ink)' stroke-width='2'/><path d='M32 46h12m-12 10h12m-12 10h12' stroke='var(--accent)' stroke-width='2'/><path d='M62 80V62h8v18' fill='var(--accent)'/>${ground}`
    },
    'rashomon': {
      kicker: 'A GATE AND AN UNSETTLED STORY',
      palette: palettes.rose,
      art: `${shade}<path d='M22 78V46h56v32' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M18 46h64l-8-12H26Z' fill='var(--accent)' stroke='var(--ink)' stroke-width='1.8'/><path d='M42 78V58h16v20' fill='none' stroke='var(--ink)' stroke-width='2'/>${ground}`
    },
    'nineteen-eighty-four': {
      kicker: 'A SCREEN, A CLOCK, A WATCHED ROOM',
      palette: palettes.blue,
      art: `${shade}<rect x='24' y='30' width='52' height='36' rx='2' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><circle cx='50' cy='48' r='8' fill='none' stroke='var(--accent)' stroke-width='2'/><path d='M50 48V42' stroke='var(--ink)' stroke-width='2'/><path d='M32 76h36' stroke='var(--ink)' stroke-width='2'/>`
    },
    'palace-of-desire': {
      kicker: 'A CAIRO HOUSE OF MANY ROOMS',
      palette: palettes.coral,
      art: `${shade}<path d='M22 82V44h56v38Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M30 52h12v12H30Zm18 0h12v12H48Zm18 0h12v12H66Z' fill='none' stroke='var(--ink)' stroke-width='1.6'/><path d='M44 82V68h12v14' fill='var(--accent)'/>${ground}`
    },
    'the-search': {
      kicker: 'A ROAD TOWARD AN UNKNOWN NAME',
      palette: palettes.wheat,
      art: `${shade}<path d='M20 80c16-6 24-18 30-36 8 14 18 24 30 28' fill='none' stroke='var(--ink)' stroke-width='2.2'/><path d='M46 40h8v10h-8Z' fill='var(--accent)'/><circle cx='70' cy='30' r='5' fill='var(--paper)'/>${ground}`
    },
    'place-aux-herbes': {
      kicker: 'A BOOKSHOP ON A QUIET SQUARE',
      palette: palettes.garden,
      art: `${shade}<path d='M22 82V42h56v40Z' fill='var(--paper)' stroke='var(--ink)' stroke-width='2.2'/><path d='M22 42h56v10H22Z' fill='var(--accent)'/><path d='M32 60h14v14H32Zm22 0h14v14H54Z' fill='none' stroke='var(--ink)' stroke-width='1.8'/>${ground}`
    },
    'kafka-shore': {
      kicker: 'A SHORE BETWEEN TWO ROADS',
      palette: palettes.sea,
      art: `${shade}<path d='M14 68c12-6 24-6 36 0s24 6 36 0v18H14Z' fill='var(--paper)'/><path d='M14 76c12-5 24-5 36 0s24 5 36 0' fill='none' stroke='var(--ink)' stroke-width='2'/><path d='M28 52h18v12H28Z' fill='var(--accent)'/><circle cx='70' cy='30' r='7' fill='var(--paper)'/>`
    }
  };

  const genrePalette = {
    Classics: palettes.rose,
    'Contemporary Fiction': palettes.wheat,
    Fantasy: palettes.blue,
    'Science Fiction': palettes.plum,
    'Historical Fiction': palettes.coral,
    Adventure: palettes.forest,
    'Magical Realism': palettes.sea,
    'Literary Fiction': palettes.paper,
    'Children’s Literature': palettes.red,
    Mystery: palettes.plum,
    Poetry: palettes.wheat,
    Nonfiction: palettes.paper
  };

  const fallbackArt = {
    book: `${shade}<path d="M22 30c10-5 20-5 28 0v50c-8-5-18-5-28 0Zm28 0c10-5 20-5 28 0v50c-8-5-18-5-28 0Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 31v48" stroke="var(--ink)" stroke-width="2"/>`,
    window: `${shade}<path d="M28 82V44a22 22 0 0 1 44 0v38Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M50 24v58M30 56h18m4 0h18" stroke="var(--ink)" stroke-width="2"/>${ground}`,
    moon: `${shade}<path d="M62 28c-15 4-21 20-12 32 8 8 21 7 28-2-14 2-22-12-16-30Z" fill="var(--paper)"/><path d="m30 40 1.6 4 4 .8-3.2 2.4.8 4-3.2-2.4-3.2 2.4.8-4-3.2-2.4 4-.8Z" fill="var(--accent)"/>`,
    leaf: `${shade}<path d="M50 82V40" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M50 58c-12-2-20-12-18-22 12 2 20 12 18 22Zm0 6c12-2 20-12 18-22-12 2-20 12-18 22Z" fill="var(--accent)"/>${ground}`
  };

  const motifMatchers = [
    [/moon|night|star|dream|sleep/i, 'moon'],
    [/garden|flower|tree|forest|leaf/i, 'leaf'],
    [/window|room|house|home/i, 'window'],
    [/book|library|story|letter/i, 'book']
  ];

  function hash(text) {
    let value = 0;
    for (const char of String(text)) value = (value * 33 + char.charCodeAt(0)) >>> 0;
    return value;
  }

  function fallbackCover(book) {
    const text = `${book.title || ''} ${book.description || ''} ${book.category || ''}`;
    const motif = motifMatchers.find(([pattern]) => pattern.test(text))?.[1] || ['book', 'window', 'moon', 'leaf'][hash(book.id || book.title || 'story') % 4];
    const genre = book.category && genrePalette[book.category] ? book.category : null;
    const chosen = genre ? genrePalette[genre] : Object.values(palettes)[hash(book.id || book.title || 'story') % Object.values(palettes).length];
    const kicker = String(book.category || 'A story all its own').toLocaleUpperCase();
    return { kicker, palette: chosen, art: fallbackArt[motif] };
  }

  function resolveCover(book) {
    return covers[book.id] || fallbackCover(book);
  }

  function applyPalette(element, colors) {
    element.style.setProperty('--cover', colors.cover);
    element.style.setProperty('--text', colors.text);
    element.style.setProperty('--ink', colors.ink);
    element.style.setProperty('--paper', colors.paper);
    element.style.setProperty('--accent', colors.accent);
    element.style.setProperty('--shade', colors.shade);
  }

  function fillCover(element, book) {
    const cover = resolveCover(book);
    element.classList.add('jacket');
    element.dataset.coverId = book.id || '';
    applyPalette(element, cover.palette);
    const kicker = document.createElement('em');
    kicker.textContent = cover.kicker;
    const title = document.createElement('strong');
    title.textContent = book.title || 'Untitled story';
    const artwork = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    artwork.classList.add('art');
    artwork.setAttribute('viewBox', '0 0 100 100');
    artwork.setAttribute('aria-hidden', 'true');
    artwork.setAttribute('focusable', 'false');
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('stroke-linecap', 'round');
    group.setAttribute('stroke-linejoin', 'round');
    group.innerHTML = cover.art;
    artwork.append(group);
    const author = document.createElement('small');
    author.textContent = book.author || '';
    element.replaceChildren(kicker, title, artwork, author);
    return element;
  }

  window.ReadWithMeCovers = { covers, resolveCover, fillCover };
})();
