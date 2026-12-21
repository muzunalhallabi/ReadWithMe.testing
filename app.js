const root = document.documentElement;
const publicHome = document.querySelector('#public-home');
const loginScene = document.querySelector('#login-scene');
const registerScene = document.querySelector('#register-scene');
const readerHome = document.querySelector('#reader-home');
const dashboard = document.querySelector('#dashboard');
const form = document.querySelector('#login-form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const rememberInput = document.querySelector('#remember-me');
const message = document.querySelector('#message');
const showPassword = document.querySelector('#show');
const dialog = document.querySelector('#dialog');
const dialogOK = document.querySelector('#dialog-ok');
const dialogCancel = document.querySelector('#dialog-cancel');
const siteNav = document.querySelector('#site-nav');
const headerNote = document.querySelector('#header-note');
const headerLogin = document.querySelector('#header-login');
const headerAccount = document.querySelector('#header-account');
const headerAccountName = document.querySelector('#header-account-name');
const headerAccountAvatar = document.querySelector('#header-account-avatar');
const loggedOutNav = siteNav.innerHTML;
const STORAGE = {
  books: 'read-with-me-books-v3',
  accounts: 'read-with-me-accounts-v1',
  shelf: 'read-with-me-shelf-v3',
  progress: 'read-with-me-progress-v2',
  pageProgress: 'read-with-me-page-progress-v1',
  favorites: 'read-with-me-favorites-v1',
  notes: 'read-with-me-notes-v1',
  collections: 'read-with-me-collections-v1',
  goal: 'read-with-me-reading-goal-v1',
  sessions: 'read-with-me-reading-sessions-v1',
  journal: 'read-with-me-journal-v1',
  quotes: 'read-with-me-quotes-v1',
  statusNotes: 'read-with-me-status-notes-v1',
  goalPeriod: 'read-with-me-goal-period-v1',
  preferences: 'read-with-me-preferences-v1',
  followedShelves: 'read-with-me-followed-shelves-v1',
  reviews: 'read-with-me-book-reviews-v1',
  titleRequests: 'read-with-me-title-requests-v1',
  viewed: 'read-with-me-recently-viewed-v1',
  completed: 'read-with-me-completed-at-v1',
  catalogControls: 'read-with-me-catalog-controls-v1',
  taxonomy: 'read-with-me-catalog-taxonomy-v1',
  catalogChanges: 'read-with-me-catalog-changes-v1',
  analytics: 'read-with-me-local-analytics-v1',
  rememberedEmail: 'read-with-me-remembered-email'
};

const bookFormElement = document.querySelector('#book-form');
bookFormElement.insertBefore(bookFormElement.querySelector('.book-catalog-controls'), bookFormElement.querySelector('#book-preview'));

const seedBooks = [
  { id: 'whispering-rooms', cover: 'b1', title: 'Whispering Rooms', author: 'Genki Kawamura', category: 'Fiction', categories: ['fiction', 'mystery'], mood: 'Quiet and curious', description: 'A quiet, tender story about the rooms we keep inside ourselves.' },
  { id: 'pearl', cover: 'b2', title: 'The Pearl', author: 'John Steinbeck', category: 'Classics', categories: ['fiction', 'classics'], mood: 'Bittersweet', year: '1947', description: 'A luminous novella about family, fortune, and the price of a dream.' },
  { id: 'perfect-day', cover: 'b3', title: 'A Perfect Day to Be Alone', author: 'Nanae Aoyama', category: 'Contemporary', categories: ['fiction', 'contemporary'], mood: 'Quiet and reflective', year: '2007', description: 'A quietly observant coming-of-age story about finding room to be yourself.' },
  { id: 'before-coffee', cover: 'b4', title: 'Before the Coffee Gets Cold', author: 'Toshikazu Kawaguchi', category: 'Fantasy', categories: ['fiction', 'fantasy', 'magical-realism'], mood: 'Cozy and curious', year: '2015', description: 'In a small Tokyo café, a cup of coffee offers a brief journey through time.' },
  { id: 'pleasures-tokyo', cover: 'b5', title: 'Sweet Bean Paste', author: 'Durian Sukegawa', category: 'Fiction', categories: ['fiction', 'contemporary'], mood: 'Gentle and hopeful', year: '2015', description: 'An unlikely friendship grows around a tiny dorayaki shop and the quiet art of listening.' },
  { id: 'secret-garden', cover: 'b6', title: 'The Secret Garden', author: 'Frances Hodgson Burnett', category: 'Classics', categories: ['fiction', 'classics'], mood: 'Hopeful and green', year: '1911', description: 'A hidden garden helps three children find friendship, hope, and a fresh start.' },
  { id: 'stupid-man', cover: 'b7', title: 'Life of a Stupid Man', author: 'Ryunosuke Akutagawa', category: 'Classics', categories: ['fiction', 'classics', 'short-stories'], mood: 'Thoughtful and spare', year: '1927', description: 'A final collection of sharp, intimate reflections from a singular literary voice.' },
  { id: 'little-prince', cover: 'b8', title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', category: 'Fantasy', categories: ['fiction', 'fantasy', 'classics'], mood: 'Wonder-filled', year: '1943', description: 'A poetic fable about friendship, wonder, and the things that matter most.' },
  { id: 'cats-disappeared', cover: 'b9', title: 'If Cats Disappeared from the World', author: 'Genki Kawamura', category: 'Magical Realism', categories: ['fiction', 'magical-realism'], mood: 'Tender and strange', year: '2012', description: 'A thoughtful story about what makes an ordinary life precious.' },
  { id: 'white-nights', cover: 'b10', title: 'White Nights', author: 'Fyodor Dostoevsky', category: 'Classics', categories: ['fiction', 'romance', 'classics'], mood: 'Dreamy and romantic', year: '1848', description: 'A lonely dreamer meets a stranger during four luminous nights in St. Petersburg.' },
  { id: 'schoolgirl', cover: 'b11', title: 'Schoolgirl', author: 'Osamu Dazai', category: 'Classics', categories: ['fiction', 'classics'], mood: 'Wry and introspective', year: '1939', description: 'An observant day in the life of a young narrator, told with wit and candor.' },
  { id: 'moon-sleeps', cover: 'b12', title: 'When the Moon Sleeps', author: 'Mira Sol', category: 'Fantasy', categories: ['fiction', 'fantasy'], mood: 'Soft and dreamlike', description: 'A gentle nighttime fable about the dreams that appear after the moon goes quiet.' },
  { id: 'the-hobbit', title: 'The Hobbit', author: 'J. R. R. Tolkien', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure'], mood: 'Cozy and adventurous', year: '1937', description: 'Bilbo Baggins leaves his quiet home for a journey full of riddles, dwarves, and a dragon.' },
  { id: 'earthsea', title: 'A Wizard of Earthsea', author: 'Ursula K. Le Guin', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure'], mood: 'Mythic and thoughtful', year: '1968', description: 'A gifted young wizard learns that power, balance, and knowing oneself are bound together.' },
  { id: 'howls-moving-castle', title: 'Howl’s Moving Castle', author: 'Diana Wynne Jones', category: 'Fantasy', categories: ['fiction', 'fantasy', 'romance'], mood: 'Whimsical and clever', year: '1986', description: 'Sophie’s unexpected curse leads her to a wandering castle and its wonderfully difficult wizard.' },
  { id: 'starless-sea', title: 'The Starless Sea', author: 'Erin Morgenstern', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure'], mood: 'Dreamy and labyrinthine', year: '2019', description: 'A graduate student discovers a hidden underground library built from stories, secrets, and doorways.' },
  { id: 'stardust', title: 'Stardust', author: 'Neil Gaiman', category: 'Fantasy', categories: ['fiction', 'fantasy', 'romance'], mood: 'Fairy-tale and romantic', year: '1999', description: 'A young man crosses a guarded wall into Faerie to find a fallen star and discovers a world of wonder.' },
  { id: 'lion-witch-wardrobe', title: 'The Lion, the Witch and the Wardrobe', author: 'C. S. Lewis', category: 'Fantasy', categories: ['fiction', 'fantasy', 'classics'], mood: 'Wintry and wondrous', year: '1950', description: 'Four siblings step through a wardrobe into Narnia, a land held in a spell of endless winter.' },
  { id: 'book-of-three', title: 'The Book of Three', author: 'Lloyd Alexander', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure'], mood: 'Brave and adventurous', year: '1964', description: 'An eager assistant pig-keeper sets out on a quest that will test his courage and change his path.' },
  { id: 'ocean-at-end-of-lane', title: 'The Ocean at the End of the Lane', author: 'Neil Gaiman', category: 'Fantasy', categories: ['fiction', 'fantasy', 'magical-realism'], mood: 'Eerie and tender', year: '2013', description: 'A return to a childhood home opens a door to memory, old secrets, and the edge of the impossible.' },
  { id: 'midnight-library', title: 'The Midnight Library', author: 'Matt Haig', category: 'Fantasy', categories: ['fiction', 'fantasy', 'contemporary'], mood: 'Reflective and hopeful', year: '2020', description: 'Between life and death, a library offers Nora the chance to explore the lives she might have lived.' },
  { id: 'book-thief', title: 'The Book Thief', author: 'Markus Zusak', category: 'Historical Fiction', categories: ['fiction', 'historical', 'war'], mood: 'Moving and resilient', year: '2005', description: 'In wartime Germany, a girl finds refuge and connection in words, books, and her foster family.' },
  { id: 'golden-compass', title: 'The Golden Compass', author: 'Philip Pullman', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure'], mood: 'Bold and adventurous', year: '1995', description: 'Lyra follows a trail of secrets across a northern world accompanied by her dæmon and an alethiometer.' },
  { id: 'addie-larue', title: 'The Invisible Life of Addie LaRue', author: 'V. E. Schwab', category: 'Fantasy', categories: ['fiction', 'fantasy', 'historical'], mood: 'Longing and luminous', year: '2020', description: 'A woman makes a bargain for freedom and becomes a stranger to everyone she meets—until one person remembers.' }
];
const expandedSeedBooks = [
  { id: 'pride-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Classics', categories: ['fiction', 'romance', 'classics'], mood: 'Witty and warm', year: '1813', description: 'Elizabeth Bennet and Mr. Darcy discover how first impressions can change.' },
  { id: 'little-women', title: 'Little Women', author: 'Louisa May Alcott', category: 'Classics', categories: ['fiction', 'classics', 'family'], mood: 'Tender and hopeful', year: '1868', description: 'Four sisters grow up, find their way, and stay close through a changing world.' },
  { id: 'alice-wonderland', title: 'Alice’s Adventures in Wonderland', author: 'Lewis Carroll', category: 'Fantasy', categories: ['fiction', 'fantasy', 'classics'], mood: 'Whimsical and strange', year: '1865', description: 'Alice follows a white rabbit into a world where curiosity changes everything.' },
  { id: 'anne-green-gables', title: 'Anne of Green Gables', author: 'L. M. Montgomery', category: 'Classics', categories: ['fiction', 'classics', 'coming-of-age'], mood: 'Bright and comforting', year: '1908', description: 'An imaginative orphan finds a home, friendship, and room to grow on Prince Edward Island.' },
  { id: 'treasure-island', title: 'Treasure Island', author: 'Robert Louis Stevenson', category: 'Adventure', categories: ['fiction', 'adventure', 'classics'], mood: 'Bold and adventurous', year: '1883', description: 'A weathered map leads Jim Hawkins into a high-seas search for buried treasure.' },
  { id: 'time-machine', title: 'The Time Machine', author: 'H. G. Wells', category: 'Science Fiction', categories: ['fiction', 'science-fiction', 'classics'], mood: 'Inventive and curious', year: '1895', description: 'A daring inventor travels far into the future and finds a world transformed.' },
  { id: 'wizard-of-oz', title: 'The Wonderful Wizard of Oz', author: 'L. Frank Baum', category: 'Fantasy', categories: ['fiction', 'fantasy', 'adventure', 'classics'], mood: 'Colorful and hopeful', year: '1900', description: 'Dorothy and her friends follow a yellow brick road toward home and courage.' },
  { id: 'wind-willows', title: 'The Wind in the Willows', author: 'Kenneth Grahame', category: 'Classics', categories: ['fiction', 'classics', 'animals'], mood: 'Cozy and playful', year: '1908', description: 'Mole, Rat, and their friends find comfort and mischief along the riverbank.' },
  { id: 'call-of-wild', title: 'The Call of the Wild', author: 'Jack London', category: 'Adventure', categories: ['fiction', 'adventure', 'classics'], mood: 'Wild and stirring', year: '1903', description: 'Buck journeys from a comfortable home into the untamed Yukon wilderness.' },
  { id: 'room-with-view', title: 'A Room with a View', author: 'E. M. Forster', category: 'Classics', categories: ['fiction', 'classics', 'romance'], mood: 'Sunlit and reflective', year: '1908', description: 'A journey through Italy and England gives Lucy Honeychurch a chance to choose her own life.' },
  { id: 'railway-children', title: 'The Railway Children', author: 'E. Nesbit', category: 'Classics', categories: ['fiction', 'classics', 'family'], mood: 'Kind and adventurous', year: '1906', description: 'Three siblings build a new life near the railway and meet neighbors who change their world.' }
];
seedBooks.push(...expandedSeedBooks);
const seedShelf = {
};
const seedProgress = { 'whispering-rooms': 42, 'before-coffee': 18, 'white-nights': 100 };
const defaultCollections = () => [
  { id: 'weekend-reads', name: 'Weekend Reads', books: [] },
  { id: 'comfort-books', name: 'Comfort Books', books: [] },
  { id: 'to-read-next', name: 'To Read Next', books: [] },
  { id: 'personal-favorites', name: 'Personal Favorites', books: [] }
];
const STANDARD_GENRES = [
  'Classics', 'Contemporary Fiction', 'Fantasy', 'Science Fiction', 'Historical Fiction',
  'Adventure', 'Magical Realism', 'Literary Fiction', 'Children’s Literature'
];
const STANDARD_MOODS = [
  'Quiet & Reflective', 'Cozy & Comforting', 'Adventurous & Bold', 'Whimsical & Playful',
  'Thoughtful & Introspective', 'Hopeful & Tender', 'Romantic & Witty',
  'Mysterious & Dreamy', 'Bittersweet & Moving'
];
const MAIN_GENRE_OVERRIDES = {
  'alice-wonderland': 'Children’s Literature',
  'anne-green-gables': 'Children’s Literature',
  'little-prince': 'Children’s Literature',
  'railway-children': 'Children’s Literature',
  'secret-garden': 'Children’s Literature',
  'wind-willows': 'Children’s Literature',
  'wizard-of-oz': 'Children’s Literature',
  'stupid-man': 'Literary Fiction',
  schoolgirl: 'Literary Fiction'
};
const MOOD_PAIRINGS = {
  'Quiet & Reflective': ['Quiet & Reflective', 'Thoughtful & Introspective'],
  'Cozy & Comforting': ['Cozy & Comforting', 'Hopeful & Tender'],
  'Adventurous & Bold': ['Adventurous & Bold', 'Hopeful & Tender'],
  'Whimsical & Playful': ['Whimsical & Playful', 'Adventurous & Bold'],
  'Thoughtful & Introspective': ['Thoughtful & Introspective', 'Quiet & Reflective'],
  'Hopeful & Tender': ['Hopeful & Tender', 'Cozy & Comforting'],
  'Romantic & Witty': ['Romantic & Witty', 'Hopeful & Tender'],
  'Mysterious & Dreamy': ['Mysterious & Dreamy', 'Thoughtful & Introspective'],
  'Bittersweet & Moving': ['Bittersweet & Moving', 'Thoughtful & Introspective']
};
const coverSources = new Map([...document.querySelectorAll('#books .book')]
  .map((book) => [book.classList[1], book]));
const loginCoverBookIds = new Set([
  'whispering-rooms', 'pearl', 'perfect-day', 'before-coffee', 'pleasures-tokyo', 'secret-garden',
  'stupid-man', 'little-prince', 'cats-disappeared', 'white-nights', 'schoolgirl', 'moon-sleeps'
]);
const catalogStoryCovers = {
  "the-hobbit": {
    "skin": "cover-story-forest",
    "kicker": "A SMALL HOME, A GRAND ADVENTURE",
    "art": "<path d=\"M17 53c18-8 47-8 66 0l-5 7c-17-3-37-3-55 1Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"m31 52 19-31 8 23 24 8-5 7c-14-4-29-4-46-1Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 78h23c5 0 7-5 12-5 5 0 6 4 3 8H20Zm37 1h19c5 0 8-4 13-4 4 0 5 4 2 7H57Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M37 76v6m36-5v6\" stroke=\"var(--story-accent)\" stroke-width=\"3\"/>",
  },
  "earthsea": {
    "skin": "cover-story-sea",
    "kicker": "A WIZARD, A SHIP, AN UNKNOWN COAST",
    "art": "<path d=\"M10 70c13-8 25-8 38 0s25 8 38 0 25-8 38 0M8 83c13-8 25-8 38 0s25 8 38 0 25-8 38 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M52 31v39L26 63Zm4 6v33l22-7Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M84 38h15m-8-8v16m-7-12 14 8m0-8-14 8\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>"
  },
  "howls-moving-castle": {
    "skin": "cover-story-plum",
    "kicker": "A CASTLE ON THE MOVE",
    "art": "<path d=\"M12 88h76\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M18 86V55h64v31Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M22 56V43h17v13m22 0V43h17v13M38 55V31h24v55H38Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"m20 43 10-14 10 14m19 0 11-15 10 15M35 31l15-20 15 20Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M28 64h7v9h-7Zm36 0h7v9h-7Zm-17-17h7v8h-7Zm0 17v22a7 7 0 0 0 14 0V64Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M47 73h7\" stroke=\"var(--story-paper)\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  },
  "starless-sea": {
    "skin": "cover-story-sea",
    "kicker": "A SEA OF STORIES, A LOW SUN",
    "art": "<circle cx=\"70\" cy=\"34\" r=\"18\" fill=\"var(--story-accent)\"/><path d=\"M8 58c13-8 26-8 39 0s26 8 39 0 26-8 39 0v31H8Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M8 69c13-8 26-8 39 0s26 8 39 0 26-8 39 0M8 81c13-8 26-8 39 0s26 8 39 0 26-8 39 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M70 53V72\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/>",
  },
  "stardust": {
    "skin": "cover-story-wheat",
    "kicker": "A STAR JUST WITHIN REACH",
    "art": "<path d=\"m50 12 11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"m50 25 6 17 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1Z\" fill=\"var(--story-paper)\" opacity=\".65\"/><path d=\"M25 85h50\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>",
    "panel": true
  },
  "lion-witch-wardrobe": {
    "skin": "cover-story-blue",
    "kicker": "A WARDROBE OPENS INTO WINTER",
    "art": "<circle cx=\"72\" cy=\"31\" r=\"19\" fill=\"var(--story-accent)\"/><circle cx=\"80\" cy=\"25\" r=\"17\" fill=\"var(--story-paper)\"/><path d=\"M25 82V35h46v47Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M32 41h14v34H32Zm19 0h13v34H51Zm-3 41V62h6v20\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><circle cx=\"43\" cy=\"58\" r=\"2\" fill=\"var(--story-accent)\"/><circle cx=\"57\" cy=\"58\" r=\"2\" fill=\"var(--story-accent)\"/><path d=\"M15 88h74\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  },
  "book-of-three": {
    "skin": "cover-story-forest",
    "kicker": "THREE BOOKS. ONE GREAT QUEST.",
    "art": "<path d=\"M20 28c10-5 20-5 30 0v19c-10-5-20-5-30 0Zm30 0c10-5 20-5 30 0v19c-10-5-20-5-30 0Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M20 52c10-5 20-5 30 0v19c-10-5-20-5-30 0Zm30 0c10-5 20-5 30 0v19c-10-5-20-5-30 0Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M20 75c10-5 20-5 30 0v12c-10-4-20-4-30 0Zm30 0c10-5 20-5 30 0v12c-10-4-20-4-30 0Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M50 29v17m0 7v19m0 6v11\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/>",
  },
  "ocean-at-end-of-lane": {
    "skin": "cover-story-blue",
    "kicker": "A HOUSE BESIDE A DEEP OCEAN",
    "art": "<path d=\"M25 22a16 16 0 1 0 20 23 13 13 0 0 1-20-23Z\" fill=\"var(--story-paper)\"/><circle cx=\"76\" cy=\"31\" r=\"2\" fill=\"var(--story-accent)\"/><path d=\"M62 53 74 41l13 12v20H62Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"m58 53 16-16 17 16-4 3-13-12-12 12Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M81 45V37h5v10M68 59h5v6h-5Zm10 14V61h6v12\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M5 72c13-8 27-8 41 0s27 8 49 0M5 83c13-8 27-8 41 0s27 8 49 0M5 94c13-8 27-8 41 0s27 8 49 0\" fill=\"none\" stroke=\"var(--story-paper)\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M5 76c13-8 27-8 41 0s27 8 49 0M5 87c13-8 27-8 41 0s27 8 49 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>",
  },
  "midnight-library": {
    "skin": "cover-story-plum",
    "kicker": "A LIBRARY OF UNLIVED LIVES",
    "art": "<path d=\"M17 81V31h18v50m5 0V21h19v60m6 0V31h18v50m5 0V25h11v56Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 40h8m-8 8h8m16-17h9m-9 8h9m-9 8h9m12-16h9m-9 8h9m-9 8h9m12-12h5m-5 8h5\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M43 81V62a10 10 0 0 1 20 0v19Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M10 86h82\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
    "panel": true
  },
  "book-thief": {
    "skin": "cover-story-rose",
    "kicker": "WORDS KEPT SAFE IN WARTIME",
    "art": "<path d=\"M14 23c13-7 25-7 37 0v60c-12-7-24-7-37 0Zm37 0c13-7 25-7 37 0v60c-12-7-24-7-37 0Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M23 36h19m-19 9h19m-19 9h19m19-18h19m-19 9h19m-19 9h19\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M51 24v58\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/>",
    "panel": true
  },
  "golden-compass": {
    "skin": "cover-story-wheat",
    "kicker": "A COMPASS FOR THE NORTH",
    "art": "<circle cx=\"50\" cy=\"50\" r=\"39\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"50\" r=\"31\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"m50 17 10 32-10 34-10-34Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"4\" fill=\"var(--story-ink)\"/><path d=\"M50 9v8m0 66v8M9 50h8m66 0h8\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>",
    "panel": true
  },
  "addie-larue": {
    "skin": "cover-story-plum",
    "kicker": "A MEMORY THAT WILL NOT FADE",
    "art": "<path d=\"M22 28h56v58H22Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M29 35h42v42H29Z\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"M39 67c4-12 10-18 16-18s12 6 16 18\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M45 56c0-5 4-8 9-8s9 3 9 8\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"M17 89h66M31 82h38\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M80 36h8m-4-4v8\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/>",
  },
  "pride-prejudice": {
    "skin": "cover-story-rose",
    "kicker": "A COUNTRY ESTATE BEYOND THE TREES",
    "art": "<circle cx=\"50\" cy=\"24\" r=\"12\" fill=\"var(--story-panel)\"/><path d=\"M13 87h74M22 82h56\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M25 52 50 34l25 18Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/><path d=\"M28 53h44v28H28Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.8\"/><path d=\"M34 53v22m10-22v22m12-22v22m10-22v22M31 49h38\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M45 81V67a5 5 0 0 1 10 0v14M18 81V63m-6 8h12m58 10V63m-6 8h12\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M6 63c1-7 5-11 10-11s9 4 10 11Zm68 0c1-7 5-11 10-11s9 4 10 11Z\" fill=\"var(--story-accent)\" opacity=\".72\"/>",
  },
  "little-women": {
    "skin": "cover-story-coral",
    "kicker": "A HOME GROWING WITH FOUR SISTERS",
    "art": "<path d=\"M13 87h74M18 82h64\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M24 53V42l26-17 26 17v40H24Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/><path d=\"M19 43 50 21l31 22-4 5-27-19-27 19Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M31 47h13v13H31Zm25 0h13v13H56Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2.2\"/><path d=\"M37 47v13m-6-7h13m12-6v13m-6-7h13M44 82V64h12v18\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M20 78c3-8 8-9 12-2m37 2c4-9 9-9 13-2M15 88v-9m-4 4h8m65 5v-9m-4 4h8\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"72\" r=\"3\" fill=\"var(--story-accent)\"/><circle cx=\"84\" cy=\"70\" r=\"3\" fill=\"var(--story-accent)\"/>",
  },
  "alice-wonderland": {
    "skin": "cover-story-blue",
    "kicker": "A POCKET WATCH AMONG STRANGE TREES",
    "art": "<circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"50\" r=\"21\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"M50 36v15l10 7M50 23v-8m-6 0h12\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M14 84V47m-7 17h14m65 20V39m-7 18h14m-7-18-7-10m7 10 7-10\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M11 88h78\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/>",
    "panel": true
  },
  "anne-green-gables": {
    "skin": "cover-story-red",
    "kicker": "A LETTER, A TEAPOT, A RED-ROOFED HOME",
    "art": "<path d=\"M12 88h76M17 82h66\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M23 53V39l27-19 27 19v43H23Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/><path d=\"M18 41 50 17l32 24-4 5-28-21-28 21Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M68 31V19h9v19\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M31 46h13v13H31Zm25 0h13v13H56Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M37 46v13m-6-7h13m12-6v13m-6-7h13M45 82V63h11v19\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M12 70c4-8 9-8 13 0M75 70c4-8 9-8 13 0M15 74v10m-4-6h8m56 6v-9m-4 4h8\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M4 91h20M6 78v-2h8v2h4v7a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Zm12 2h2a3 3 0 0 1 0 6h-2M6 82H2\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M8 74v-4m6 4v-4\" stroke=\"var(--story-accent)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M80 74h15v12H80Zm0 0 7.5 6 7.5-6\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M83 83h9\" stroke=\"var(--story-accent)\" stroke-width=\"1.4\"/>",
  },
  "treasure-island": {
    "skin": "cover-story-wheat",
    "kicker": "A TREASURE MAP TO THE SHORE",
    "art": "<path d=\"M13 22c15-7 27 7 42 0s27 7 42 0v59c-15 7-27-7-42 0s-27-7-42 0Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M19 66c9-14 16-16 25-10 7 5 13 1 20-11 7-13 14-15 26-6\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-dasharray=\"2 5\" stroke-linecap=\"round\"/><path d=\"m69 35 11 13m0-13L69 48\" stroke=\"var(--story-ink)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M28 32h12m-6-6v12m31 39h12\" stroke=\"var(--story-ink)\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
    "panel": true
  },
  "time-machine": {
    "skin": "cover-story-blue",
    "kicker": "TIME HELD INSIDE A DIAL",
    "art": "<circle cx=\"50\" cy=\"50\" r=\"39\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"50\" r=\"31\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"M50 25v26l18 10M50 13v8m37 29h-8M50 87v-8M13 50h8\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M31 26 24 19m45 7 7-7M31 74l-7 7m45-7 7 7\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
    "panel": true
  },
  "wizard-of-oz": {
    "skin": "cover-story-wheat",
    "kicker": "A HOUSE, A HAT, A ROAD HOME",
    "art": "<path d=\"M12 86h48\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M18 60 39 44l22 16v26H18Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/><path d=\"M14 60 39 40l26 20-4 4-22-17-21 17Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M45 86V69h9v17M24 64h9v9h-9Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M28 64v9m-4-5h9m32 13c12-9 20-17 24-30\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M66 47c9-4 18-4 27 0l-4 4c-7-1-13-1-20 0Z\" fill=\"var(--story-ink)\"/><path d=\"m71 47 11-20 6 17 7 3-4 3c-7-1-13-1-19 0Z\" fill=\"var(--story-ink)\" stroke=\"var(--story-accent)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M11 91h40\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  },
  "wind-willows": {
    "skin": "cover-story-sea",
    "kicker": "FRIENDS ALONG THE RIVERBANK",
    "art": "<path d=\"M7 70c14-9 28-9 43 0s29 9 43 0m-86 14c14-8 28-8 43 0s29 8 43 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M24 57h53L65 74H35Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M49 28v30L30 52Zm4 7v23l16-7Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M16 76V39m-6 14h12m62 23V47m-6 14h12\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
  },
  "call-of-wild": {
    "skin": "cover-story-blue",
    "kicker": "A LONG ROAD THROUGH THE NORTH",
    "art": "<path d=\"m7 78 26-39 17 22 18-37 27 54Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"m33 39 8 13 9-8m18-20 8 12 8-5\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M15 86h75m-62 6h50\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M22 46V26m-7 11h14m43-15v18m-7-9h14m7 14V28m-6 10h12\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>",
  },
  "room-with-view": {
    "skin": "cover-story-wheat",
    "kicker": "A WINDOW OPEN TO ANOTHER LIFE",
    "art": "<path d=\"M23 83V44a27 27 0 0 1 54 0v39M50 19v64M25 53h24m2 0h24\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M29 77c6-8 12-8 18 0m10 0c6-8 12-8 18 0\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M14 85h72\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"69\" cy=\"34\" r=\"4\" fill=\"var(--story-accent)\"/>"
  },
  "railway-children": {
    "skin": "cover-story-forest",
    "kicker": "THREE CHILDREN BY THE RAILWAY",
    "art": "<path d=\"M18 40h57c10 0 15 6 15 15v16H18Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M26 48h16v13H26Zm24 0h16v13H50Zm-23 23a7 7 0 1 0 14 0m28 0a7 7 0 1 0 14 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M20 82h64M26 89h52m-40-7 5 7m14-7 5 7m14-7 5 7\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>"
  },
  "whispering-rooms": {
    "skin": "cover-story-whisper",
    "kicker": "A STORY OF QUIET ROOMS",
    "art": "<path d=\"M17 88V44a33 33 0 0 1 66 0v44Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 88V47a22 22 0 0 1 44 0v41Z\" fill=\"var(--story-accent)\"/><path d=\"M36 54h28v24H36Z\" fill=\"none\" stroke=\"var(--story-paper)\" stroke-width=\"3\"/><path d=\"M50 54v24M36 66h28\" stroke=\"var(--story-paper)\" stroke-width=\"2.5\"/><circle cx=\"50\" cy=\"42\" r=\"3\" fill=\"var(--story-accent)\"/><path d=\"M12 91h76\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "perfect-day": {
    "skin": "cover-story-perfect",
    "kicker": "AN AWARD-WINNING QUIET LIFE",
    "art": "<path d=\"M20 87V27h60v60Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M29 36h42v42H29Z\" fill=\"var(--story-panel)\"/><circle cx=\"60\" cy=\"48\" r=\"8\" fill=\"var(--story-accent)\"/><path d=\"M37 78V59h14v19m-18-18h22m-17 0v-7m10 7v-7\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M29 68h42\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/><path d=\"M15 91h70\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "before-coffee": {
    "skin": "cover-story-coffee",
    "kicker": "A CAFE AT THE EDGE OF TIME",
    "art": "<circle cx=\"71\" cy=\"32\" r=\"14\" fill=\"var(--story-accent)\"/><path d=\"M28 49h42v28a15 15 0 0 1-15 15H43a15 15 0 0 1-15-15Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M70 57h9a10 10 0 0 1 0 20h-9\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M39 43c-5-7 5-8 0-15m15 15c-5-7 5-8 0-15\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M22 94h57\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "secret-garden": {
    "skin": "cover-story-garden",
    "kicker": "AN EVERGREEN CLASSIC",
    "art": "<path d=\"M20 89V49a30 30 0 0 1 60 0v40Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M31 89V51a19 19 0 0 1 38 0v38Z\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\"/><path d=\"M50 88V41m0 24L37 53m13 21 14-13\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"36\" cy=\"39\" r=\"5\" fill=\"var(--story-accent)\"/><circle cx=\"65\" cy=\"44\" r=\"4\" fill=\"var(--story-accent)\"/><path d=\"M50 87h30\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "little-prince": {
    "skin": "cover-story-prince",
    "kicker": "WORDSWORTH CHILDREN’S CLASSICS",
    "art": "<ellipse cx=\"50\" cy=\"64\" rx=\"31\" ry=\"9\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\" transform=\"rotate(-18 50 64)\"/><circle cx=\"50\" cy=\"57\" r=\"19\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M50 68V53m0 8-9-7m9 12 9-8\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M50 50c-7-7-14 0 0 11 14-11 7-18 0-11Z\" fill=\"var(--story-accent)\"/><path d=\"m19 36 3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 8-1Zm61 1 2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1Z\" fill=\"var(--story-accent)\"/>"
  },
  "cats-disappeared": {
    "skin": "cover-story-cats",
    "kicker": "A NOVEL ABOUT WHAT REMAINS",
    "art": "<path d=\"M23 86V46h54v40Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M34 86V56h32v30Z\" fill=\"var(--story-accent)\"/><path d=\"M50 56v30\" stroke=\"var(--story-paper)\" stroke-width=\"2.5\"/><circle cx=\"44\" cy=\"71\" r=\"2\" fill=\"var(--story-ink)\"/><path d=\"M15 91h70\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><circle cx=\"73\" cy=\"34\" r=\"10\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><path d=\"m70 34 3 3 5-7\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  "white-nights": {
    "skin": "cover-story-white-nights",
    "kicker": "A CLASSIC NOVEL",
    "art": "<circle cx=\"68\" cy=\"32\" r=\"14\" fill=\"var(--story-paper)\"/><path d=\"M9 70c14-8 28-8 42 0s28 8 42 0v21H9Z\" fill=\"var(--story-accent)\"/><path d=\"M9 77c14-7 28-7 42 0s28 7 42 0M9 85c14-6 28-6 42 0s28 6 42 0\" fill=\"none\" stroke=\"var(--story-paper)\" stroke-width=\"2\"/><path d=\"M32 62V48h36v14M38 48V39m24 9V39M28 64h44\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M43 50v11m14-11v11\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/>"
  },
  "schoolgirl": {
    "skin": "cover-story-schoolgirl",
    "kicker": "MODERN JAPANESE CLASSICS",
    "art": "<path d=\"M17 42h66v45H17Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M26 51h48m-48 9h48m-48 9h29m-29 9h38\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"31\" r=\"9\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><circle cx=\"62\" cy=\"31\" r=\"9\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M47 31h6m-24 0h-5m47 0h5\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 91h56\" stroke=\"var(--story-accent)\" stroke-width=\"3\"/>"
  },
  "moon-sleeps": {
    "skin": "cover-story-moon",
    "kicker": "A NIGHTTIME FABLE",
    "art": "<path d=\"M71 28c-19 4-26 25-14 39 9 10 26 8 34-3-17 2-28-15-20-36Z\" fill=\"var(--story-paper)\"/><path d=\"M9 82c14-13 28-13 42 0s28 13 42 0v11H9Z\" fill=\"var(--story-accent)\"/><path d=\"M18 78c11-10 22-10 33 0m4 0c11-10 22-10 33 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"m32 34 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Zm47 7 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z\" fill=\"var(--story-paper)\"/>"
  },
  "pearl": {
    "skin": "cover-story-pearl",
    "kicker": "A SMALL PEARL, A WIDE SEA",
    "art": "<path d=\"M17 73c10-5 22-5 33 0s23 5 33 0v14H17Z\" fill=\"var(--story-accent)\"/><path d=\"M20 69c8-20 18-31 30-31s22 11 30 31Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M50 39v30M34 45l9 24m23-24-9 24M25 57l18 12m32-12L57 69\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.2\"/><circle cx=\"50\" cy=\"57\" r=\"8\" fill=\"#fff9e9\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M14 86c12-6 24-6 36 0s24 6 36 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/>"
  },
  "pleasures-tokyo": {
    "skin": "cover-story-bean",
    "kicker": "A STORY OF KINDNESS",
    "art": "<path d=\"M24 53h52v36H24Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M20 50h60v9H20Zm8-7h44\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"3\"/><path d=\"M33 70c6-8 13-8 19 0-6 9-13 9-19 0Zm17 10c6-8 13-8 19 0-6 9-13 9-19 0Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M18 93h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "stupid-man": {
    "skin": "cover-story-stupid",
    "kicker": "LITTLE BLACK CLASSICS",
    "art": "<path d=\"M18 30h64v57H18Z\" fill=\"var(--story-paper)\"/><path d=\"m27 76 13-29 14 13 17-22 8 38Z\" fill=\"var(--story-ink)\"/><path d=\"m38 40 11 16m15-20L49 54\" stroke=\"var(--story-accent)\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"75\" r=\"5\" fill=\"var(--story-accent)\"/><path d=\"M23 91h54\" stroke=\"var(--story-paper)\" stroke-width=\"2\"/>"
  }
};
const coverStoryMatchers = [
  [/moon|night|star|dream|sleep/i, 'starless-sea'],
  [/sea|ocean|river|tide|sail|island/i, 'starless-sea'],
  [/garden|flower|rose|forest|green/i, 'anne-green-gables'],
  [/library|book|story|shelf/i, 'midnight-library'],
  [/clock|time|coffee|hour/i, 'time-machine'],
  [/castle|wizard|magic|dragon|prince/i, 'howls-moving-castle'],
  [/train|railway|station/i, 'railway-children'],
  [/compass|map|treasure|voyage|adventure/i, 'treasure-island']
];

function findStoryCover(book) {
  if (catalogStoryCovers[book.id]) return catalogStoryCovers[book.id];
  const text = String(book.title || '') + ' ' + String(book.description || '');
  const match = coverStoryMatchers.find(([pattern]) => pattern.test(text));
  return match ? catalogStoryCovers[match[1]] : { skin: 'cover-story-paper', kicker: 'A STORY ALL ITS OWN', art: null };
}


function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const catalogExpansionKey = 'read-with-me-catalog-expansion-v2';
let registeredAccounts = readStorage(STORAGE.accounts, []);
if (!Array.isArray(registeredAccounts)) registeredAccounts = [];
registeredAccounts = registeredAccounts.filter((account) => account && typeof account.name === 'string' && typeof account.email === 'string' && typeof account.salt === 'string' && typeof account.passwordHash === 'string');

function createAccountSalt() {
  if (!globalThis.crypto?.getRandomValues) throw new Error('Account creation needs a secure browser context. Open this site on localhost and try again.');
  const values = new Uint8Array(16);
  crypto.getRandomValues(values);
  return [...values].map((value) => value.toString(16).padStart(2, '0')).join('');
}

async function derivePasswordHash(password, salt) {
  if (!globalThis.crypto?.subtle) throw new Error('Account creation needs a secure browser context. Open this site on localhost and try again.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return [...new Uint8Array(bits)].map((value) => value.toString(16).padStart(2, '0')).join('');
}

function slugify(value) {
  return value.toLocaleLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

const retiredBookIds = new Set(['princess-bride', 'night-circus', 'piranesi', 'cerulean-sea', 'last-unicorn', 'jonathan-strange', 'war-of-worlds']);

const bookCharacters = {
  'perfect-day': ['Chizu', 'Ginko'],
  'whispering-rooms': ['Miko'],
  pearl: ['Kino', 'Juana', 'Coyotito'],
  'before-coffee': ['Fumiko', 'Kazu', 'Kei', 'Nagare'],
  'pleasures-tokyo': ['Sentaro', 'Tokue', 'Wakana'],
  'secret-garden': ['Mary Lennox', 'Colin Craven', 'Dickon Sowerby'],
  'little-prince': ['The little prince', 'The pilot', 'The fox', 'The rose'],
  'cats-disappeared': ['The narrator', 'Cabbage'],
  'white-nights': ['The Dreamer', 'Nastenka'],
  'the-hobbit': ['Bilbo Baggins', 'Gandalf', 'Thorin Oakenshield', 'Smaug'],
  earthsea: ['Ged (Sparrowhawk)', 'Ogion', 'Vetch'],
  'howls-moving-castle': ['Sophie Hatter', 'Howl', 'Calcifer', 'Michael'],
  'starless-sea': ['Zachary Ezra Rawlins', 'Mirabel', 'Dorian'],
  stardust: ['Tristran Thorn', 'Yvaine', 'Septimus'],
  'lion-witch-wardrobe': ['Lucy Pevensie', 'Edmund Pevensie', 'Aslan', 'The White Witch'],
  'book-of-three': ['Taran', 'Eilonwy', 'Gurgi', 'Fflewddur Fflam'],
  'ocean-at-end-of-lane': ['The narrator', 'Lettie Hempstock', 'Ursula Monkton'],
  'midnight-library': ['Nora Seed', 'Mrs Elm', 'Joe Seed'],
  'book-thief': ['Liesel Meminger', 'Hans Hubermann', 'Rudy Steiner', 'Max Vandenburg'],
  'golden-compass': ['Lyra Belacqua', 'Pantalaimon', 'Lord Asriel', 'Mrs Coulter'],
  'addie-larue': ['Adeline “Addie” LaRue', 'Luc', 'Henry Strauss'],
  'pride-prejudice': ['Elizabeth Bennet', 'Fitzwilliam Darcy', 'Jane Bennet', 'Mr Bennet'],
  'little-women': ['Jo March', 'Meg March', 'Beth March', 'Amy March'],
  'alice-wonderland': ['Alice', 'The White Rabbit', 'The Cheshire Cat', 'The Mad Hatter'],
  'anne-green-gables': ['Anne Shirley', 'Marilla Cuthbert', 'Matthew Cuthbert', 'Diana Barry'],
  'treasure-island': ['Jim Hawkins', 'Long John Silver', 'Ben Gunn', 'Dr Livesey'],
  'time-machine': ['The Time Traveller', 'Weena'],
  'wizard-of-oz': ['Dorothy', 'The Scarecrow', 'The Tin Woodman', 'The Cowardly Lion'],
  'wind-willows': ['Mole', 'Rat', 'Toad', 'Badger'],
  'call-of-wild': ['Buck', 'John Thornton', 'Spitz'],
  'room-with-view': ['Lucy Honeychurch', 'George Emerson', 'Charlotte Bartlett', 'Cecil Vyse'],
  'railway-children': ['Roberta', 'Peter', 'Phyllis', 'Mother']
};

const editorialBookDetails = window.readingRoomBookDetails || {};

function cleanTaxonomyLabels(values, defaults) {
  const source = Array.isArray(values) ? values : defaults;
  const unique = [];
  source.forEach((value) => {
    const label = String(value || '').trim().slice(0, 48);
    if (label && !unique.some((item) => item.toLocaleLowerCase() === label.toLocaleLowerCase()) && unique.length < 40) unique.push(label);
  });
  return unique.length ? unique : [...defaults];
}

let catalogTaxonomy = (() => {
  const saved = readStorage(STORAGE.taxonomy, {});
  return {
    genres: cleanTaxonomyLabels(saved?.genres, STANDARD_GENRES),
    moods: cleanTaxonomyLabels(saved?.moods, STANDARD_MOODS)
  };
})();

function normalizeBook(book) {
  if (!book || typeof book !== 'object' || !book.id || retiredBookIds.has(String(book.id)) || !book.title || !book.author || !book.category) return null;
  const rawCategory = String(book.category).trim();
  const title = String(book.title).trim();
  const author = String(book.author).trim();
  if (!title || !author || !slugify(rawCategory)) return null;
  const editorial = editorialBookDetails[book.id] || {};
  const hasAssignedMoods = Array.isArray(book.moods) && book.moods.length > 0;
  const sourceGenre = hasAssignedMoods ? rawCategory : (MAIN_GENRE_OVERRIDES[book.id] || editorial.category || rawCategory);
  const exactGenre = catalogTaxonomy.genres.find((genre) => genre.toLocaleLowerCase() === String(sourceGenre).trim().toLocaleLowerCase());
  const genreAliases = {
    contemporary: 'Contemporary Fiction', fiction: 'Contemporary Fiction',
    historical: 'Historical Fiction', 'magical-realism': 'Magical Realism',
    'sci-fi': 'Science Fiction', science: 'Science Fiction'
  };
  const sourceAlias = genreAliases[slugify(sourceGenre)];
  const category = exactGenre || (sourceAlias ? catalogTaxonomy.genres.find((genre) => genreAliases[slugify(genre)] === sourceAlias) : null) || catalogTaxonomy.genres[0];
  const categories = Array.isArray(book.categories) && book.categories.length
    ? book.categories.map((item) => slugify(String(item))).filter(Boolean)
    : [slugify(category)];
  if (!categories.includes(slugify(category))) categories.push(slugify(category));
  const moodText = String(editorial.mood || book.mood || '').trim();
  const exactMood = catalogTaxonomy.moods.find((mood) => mood.toLocaleLowerCase() === moodText.toLocaleLowerCase());
  const moodAliases = [
    [/adventur|bold|wild/i, 'Adventurous & Bold'],
    [/whimsical|playful|wonder|fairy/i, 'Whimsical & Playful'],
    [/cozy|comfort|gentle|warm/i, 'Cozy & Comforting'],
    [/hope|tender|kind|bright|resilien/i, 'Hopeful & Tender'],
    [/romantic|witty/i, 'Romantic & Witty'],
    [/mysterious|dream|eerie/i, 'Mysterious & Dreamy'],
    [/bittersweet|moving/i, 'Bittersweet & Moving'],
    [/thoughtful|introspect|spare/i, 'Thoughtful & Introspective'],
    [/reflective|quiet|return/i, 'Quiet & Reflective']
  ];
  const inferredMood = exactMood || moodAliases.find(([pattern]) => pattern.test(moodText))?.[1] || 'Quiet & Reflective';
  const requestedMoods = Array.isArray(book.moods) && book.moods.length ? book.moods : (editorial.mood ? (MOOD_PAIRINGS[inferredMood] || [inferredMood]) : [inferredMood]);
  const moods = [...new Set(requestedMoods.map((item) => catalogTaxonomy.moods.find((mood) => mood.toLocaleLowerCase() === String(item).trim().toLocaleLowerCase())).filter(Boolean))].slice(0, 3);
  if (!moods.length) moods.push(catalogTaxonomy.moods[0]);
  return {
    id: String(book.id),
    title,
    author: String(editorial.author || author).trim(),
    category,
    detailCategory: category,
    detailMood: moods.join(' · '),
    categories,
    description: String(editorial.shortDescription || book.description || '').trim(),
    cover: coverSources.has(book.cover) ? book.cover : null,
    year: editorial.year || (book.year ? String(book.year) : ''),
    yearLabel: String(editorial.yearLabel || 'First published'),
    pages: editorial.pages || (book.pages ? String(book.pages) : ''),
    characters: Array.isArray(book.characters) ? book.characters.map((name) => String(name).trim()).filter(Boolean) : (bookCharacters[book.id] || []),
    moods,
    authorBio: String(editorial.authorBio || book.authorBio || '').trim(),
    aboutBook: String(editorial.aboutBook || book.aboutBook || '').trim(),
    mood: moods[0],
    isbn: String(editorial.isbn || book.isbn || '').trim(),
    custom: Boolean(book.custom),
    availability: ['available', 'coming-soon', 'hidden'].includes(book.availability) ? book.availability : 'available',
    featured: book.featured !== false
  };
}

function uniqueBooks(items) {
  const ids = new Set();
  const titles = new Set();
  return items.filter((book) => {
    if (!book || ids.has(book.id)) return false;
    const titleKey = book.title.trim().replace(/\s+/g, ' ').toLocaleLowerCase() + '|' + book.author.trim().replace(/\s+/g, ' ').toLocaleLowerCase();
    if (titles.has(titleKey)) return false;
    ids.add(book.id);
    titles.add(titleKey);
    return true;
  });
}

function loadBooks() {
  const stored = readStorage(STORAGE.books, null);
  if (Array.isArray(stored)) {
    const normalized = uniqueBooks(stored.map(normalizeBook).filter(Boolean));
    if (!readStorage(catalogExpansionKey, false)) {
      const ids = new Set(normalized.map((book) => book.id));
      expandedSeedBooks.map(normalizeBook).filter((book) => book && !ids.has(book.id)).forEach((book) => normalized.push(book));
      writeStorage(catalogExpansionKey, true);
    }
    const cleaned = uniqueBooks(normalized);
    writeStorage(STORAGE.books, cleaned);
    return cleaned;
  }

  const curatedBooks = [...seedBooks, ...expandedSeedBooks];
  const legacy = readStorage('read-with-me-books-v2', null);
  if (!Array.isArray(legacy)) {
    writeStorage(catalogExpansionKey, true);
    return uniqueBooks(curatedBooks.map(normalizeBook).filter(Boolean));
  }

  const oldBooks = new Map(legacy.map((book) => [book.id, book]));
  const seedIds = new Set(curatedBooks.map((book) => book.id));
  const migrated = curatedBooks.map((book) => {
    const oldBook = oldBooks.get(book.id);
    return normalizeBook(oldBook ? {
      ...book,
      ...oldBook,
      categories: oldBook.categories?.length ? oldBook.categories : book.categories,
      mood: oldBook.mood || book.mood,
      year: oldBook.year || book.year,
      description: oldBook.description || book.description
    } : book);
  });
  legacy.filter((book) => !seedIds.has(book.id)).forEach((book) => migrated.push(normalizeBook(book)));
  writeStorage(catalogExpansionKey, true);
  const cleanedMigration = uniqueBooks(migrated.filter(Boolean));
  writeStorage(STORAGE.books, cleanedMigration);
  return cleanedMigration;
}

let books = loadBooks();
let catalogIds = new Set(books.map((book) => book.id));
let catalogControls = readStorage(STORAGE.catalogControls, {});
if (!catalogControls || typeof catalogControls !== 'object' || Array.isArray(catalogControls)) catalogControls = {};
catalogControls = { bookOfDay: catalogIds.has(catalogControls.bookOfDay) ? catalogControls.bookOfDay : '' };
let shelf = readStorage(STORAGE.shelf, readStorage('read-with-me-shelf-v2', null));
if (!shelf || typeof shelf !== 'object' || Array.isArray(shelf)) shelf = { ...seedShelf };
shelf = Object.fromEntries(Object.entries(shelf).filter(([id, status]) => catalogIds.has(id) && ['reading', 'want', 'complete', 'abandoned'].includes(status)));
let progress = readStorage(STORAGE.progress, readStorage('read-with-me-progress-v1', null));
if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = { ...seedProgress };
  progress = Object.fromEntries(Object.entries(progress).filter(([id, value]) => catalogIds.has(id) && Object.hasOwn(shelf, id) && Number.isFinite(Number(value))).map(([id, value]) => [id, Math.min(100, Math.max(0, Number(value)))]));
let lastPages = readStorage(STORAGE.pageProgress, {});
if (!lastPages || typeof lastPages !== 'object' || Array.isArray(lastPages)) lastPages = {};
lastPages = Object.fromEntries(Object.entries(lastPages).filter(([id, value]) => catalogIds.has(id) && Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 10000).map(([id, value]) => [id, Number(value)]));
Object.entries(progress).forEach(([id, value]) => { if (value >= 100) shelf[id] = 'complete'; });
Object.entries(shelf).forEach(([id, status]) => { if (status === 'complete') progress[id] = 100; });
let favorites = readStorage(STORAGE.favorites, {});
if (!favorites || typeof favorites !== 'object' || Array.isArray(favorites)) favorites = {};
favorites = Object.fromEntries(Object.entries(favorites).filter(([id, value]) => catalogIds.has(id) && Boolean(value)));
let notes = readStorage(STORAGE.notes, {});
if (!notes || typeof notes !== 'object' || Array.isArray(notes)) notes = {};
notes = Object.fromEntries(Object.entries(notes).filter(([id, value]) => catalogIds.has(id) && typeof value === 'string').map(([id, value]) => [id, value.slice(0, 240)]));
let collections = readStorage(STORAGE.collections, null);
if (!Array.isArray(collections)) collections = defaultCollections();
collections = collections.slice(0, 30).map((collection, index) => ({
  id: String(collection?.id || `collection-${index + 1}`),
  name: String(collection?.name || '').trim().slice(0, 48),
  books: Array.isArray(collection?.books) ? [...new Set(collection.books.filter((id) => catalogIds.has(id) && Object.hasOwn(shelf, id)))] : [],
  color: ['sage', 'rose', 'blue', 'sand', 'lavender', 'clay', 'sea', 'olive', 'plum'].includes(collection?.color) ? collection.color : 'sage',
  isPublic: Boolean(collection?.isPublic)
})).filter((collection, index, list) => collection.name && list.findIndex((item) => item.name.toLocaleLowerCase() === collection.name.toLocaleLowerCase()) === index);
let readingGoal = Number(readStorage(STORAGE.goal, 24));
if (!Number.isFinite(readingGoal)) readingGoal = 24;
readingGoal = Math.min(365, Math.max(1, Math.round(readingGoal)));
let goalPeriod = readStorage(STORAGE.goalPeriod, 'year');
if (!['year', 'spring', 'summer', 'autumn', 'winter'].includes(goalPeriod)) goalPeriod = 'year';
let preferences = readStorage(STORAGE.preferences, {});
if (!preferences || typeof preferences !== 'object' || Array.isArray(preferences)) preferences = {};
preferences = { nightMode: Boolean(preferences.nightMode), reminders: Boolean(preferences.reminders) };
let followedShelves = readStorage(STORAGE.followedShelves, []);
if (!Array.isArray(followedShelves)) followedShelves = [];
followedShelves = followedShelves.filter((item) => item && typeof item.name === 'string' && Array.isArray(item.books)).slice(0, 50).map((item) => ({ ...item, id: String(item.id || makeId('follow')) }));
function isDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
let sessions = readStorage(STORAGE.sessions, []);
if (!Array.isArray(sessions)) sessions = [];
sessions = sessions.filter((item) => item && catalogIds.has(item.bookId) && isDateKey(item.date) && item.date <= dateKey() && Number.isInteger(Number(item.minutes)) && Number(item.minutes) >= 1 && Number(item.minutes) <= 1440).map((item) => ({
  id: String(item.id || `session-${Date.now()}-${Math.random().toString(16).slice(2)}`),
  bookId: item.bookId,
  date: item.date,
  minutes: Number(item.minutes),
  pages: Number.isInteger(Number(item.pages)) && Number(item.pages) > 0 ? Math.min(10000, Number(item.pages)) : 0,
  reflection: String(item.reflection || '').slice(0, 240)
}));
let journal = readStorage(STORAGE.journal, []);
if (!Array.isArray(journal)) journal = [];
journal = journal.filter((entry) => entry && isDateKey(entry.date) && entry.date <= dateKey() && String(entry.title || '').trim() && String(entry.body || '').trim()).map((entry) => ({
  id: String(entry.id || `entry-${Date.now()}-${Math.random().toString(16).slice(2)}`),
  date: entry.date,
  title: String(entry.title).trim().slice(0, 100),
  bookId: catalogIds.has(entry.bookId) ? entry.bookId : '',
  quote: String(entry.quote || '').slice(0, 400),
  page: Number.isInteger(Number(entry.page)) && Number(entry.page) > 0 ? Math.min(10000, Number(entry.page)) : 0,
  chapter: String(entry.chapter || '').slice(0, 80),
  mood: String(entry.mood || '').trim().slice(0, 40),
  body: String(entry.body).trim().slice(0, 2000)
}));
let quotes = readStorage(STORAGE.quotes, []);
if (!Array.isArray(quotes)) quotes = [];
quotes = quotes.filter((item) => item && typeof item.text === 'string' && item.text.trim() && item.text.length <= 1000 && catalogIds.has(item.bookId) && isDateKey(item.date) && item.date <= dateKey()).map((item) => ({
  id: String(item.id || makeId('quote')), text: item.text.trim(), bookId: item.bookId, date: item.date,
  page: Number.isInteger(Number(item.page)) && Number(item.page) > 0 ? Math.min(10000, Number(item.page)) : 0,
  chapter: String(item.chapter || '').slice(0, 80), collectionId: collections.some((collection) => collection.id === item.collectionId) ? item.collectionId : '',
  journalId: journal.some((entry) => entry.id === item.journalId) ? item.journalId : ''
}));
let statusNotes = readStorage(STORAGE.statusNotes, {});
if (!statusNotes || typeof statusNotes !== 'object' || Array.isArray(statusNotes)) statusNotes = {};
statusNotes = Object.fromEntries(Object.entries(statusNotes).filter(([id, entries]) => catalogIds.has(id) && Array.isArray(entries)).map(([id, entries]) => [id, entries.filter((item) => item && ['reading', 'want', 'complete', 'abandoned'].includes(item.status) && isDateKey(item.date) && typeof item.note === 'string').slice(-40).map((item) => ({ status: item.status, date: item.date, note: item.note.slice(0, 180) }))]));
let recentlyViewed = readStorage(STORAGE.viewed, []);
if (!Array.isArray(recentlyViewed)) recentlyViewed = [];
recentlyViewed = recentlyViewed.filter((item) => item && catalogIds.has(item.id) && isDateKey(item.date)).filter((item, index, list) => list.findIndex((view) => view.id === item.id) === index).slice(0, 8);
let completedAt = readStorage(STORAGE.completed, {});
if (!completedAt || typeof completedAt !== 'object' || Array.isArray(completedAt)) completedAt = {};
completedAt = Object.fromEntries(Object.entries(completedAt).filter(([id, date]) => catalogIds.has(id) && isDateKey(date)));
let reviews = readStorage(STORAGE.reviews, {});
if (!reviews || typeof reviews !== 'object' || Array.isArray(reviews)) reviews = {};
reviews = Object.fromEntries(Object.entries(reviews).filter(([id, item]) => catalogIds.has(id) && item && typeof item === 'object'
  && Number.isInteger(Number(item.rating)) && Number(item.rating) >= 0 && Number(item.rating) <= 5
  && typeof item.text === 'string' && item.text.length <= 1000 && (Number(item.rating) > 0 || item.text.trim()))
  .map(([id, item]) => [id, { rating: Number(item.rating), text: item.text.trim(), updatedAt: isDateKey(item.updatedAt) ? item.updatedAt : dateKey() }]));
let titleRequests = readStorage(STORAGE.titleRequests, []);
if (!Array.isArray(titleRequests)) titleRequests = [];
titleRequests = titleRequests.filter((item) => item && typeof item.title === 'string' && item.title.trim()
  && typeof item.author === 'string' && ['new', 'approved', 'rejected', 'added', 'reviewed'].includes(item.status))
  .slice(0, 500).map((item) => ({
    id: String(item.id || makeId('request')),
    title: item.title.trim().slice(0, 120),
    author: item.author.trim().slice(0, 100),
    status: item.status === 'reviewed' ? 'approved' : item.status,
    createdAt: isDateKey(item.createdAt) ? item.createdAt : dateKey(),
    addedBookId: catalogIds.has(item.addedBookId) ? item.addedBookId : ''
  }));
let readerAnalytics = readStorage(STORAGE.analytics, {});
if (!readerAnalytics || typeof readerAnalytics !== 'object' || Array.isArray(readerAnalytics)) readerAnalytics = {};
const cleanAnalyticsCounts = (value) => Object.fromEntries(Object.entries(value && typeof value === 'object' && !Array.isArray(value) ? value : {})
  .filter(([id, count]) => catalogIds.has(id) && Number.isSafeInteger(Number(count)) && Number(count) > 0)
  .map(([id, count]) => [id, Math.min(1_000_000, Number(count))]));
readerAnalytics = {
  saved: cleanAnalyticsCounts(readerAnalytics.saved),
  finished: cleanAnalyticsCounts(readerAnalytics.finished),
  activity: (Array.isArray(readerAnalytics.activity) ? readerAnalytics.activity : [])
    .filter((item) => item && ['saved', 'started', 'finished'].includes(item.type) && catalogIds.has(item.bookId) && isDateKey(item.date))
    .slice(0, 200)
    .map((item) => ({ id: String(item.id || makeId('activity')), type: item.type, bookId: item.bookId, date: item.date }))
};
let catalogChanges = readStorage(STORAGE.catalogChanges, []);
if (!Array.isArray(catalogChanges)) catalogChanges = [];
catalogChanges = catalogChanges.filter((item) => item && typeof item.title === 'string' && ['added', 'edited', 'removed', 'availability', 'featured', 'book-of-day', 'taxonomy'].includes(item.type) && isDateKey(item.date)).slice(0, 100);
let activeCategory = 'all';
let generalMoods = catalogTaxonomy.moods;
let activeMoods = new Set();
let moodMatchMode = 'any';
let favoritesOnly = false;
let activeCollectionFilter = 'all';
let currentPage = 1;
const booksPerPage = 8;
let dialogAction = null;
let currentReadingId = null;
let activeRole = 'guest';
let activeAccountName = '';
let activeAccountEmail = '';
let activePage = 'home';
let activeLibraryTab = 'shelf';
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let toastTimer = null;

// Remove the old demo's unconditional email persistence so the corrected Remember Me behavior starts cleanly.
try { localStorage.removeItem('read-with-me-last-email'); } catch { /* Storage may be unavailable. */ }

function persistBooks() {
  writeStorage(STORAGE.books, books);
}

function persistCatalogTaxonomy() {
  writeStorage(STORAGE.taxonomy, catalogTaxonomy);
}

function persistCatalogControls() {
  writeStorage(STORAGE.catalogControls, catalogControls);
}

function syncCatalogTaxonomy() {
  persistCatalogTaxonomy();
}

function persistShelf() {
  writeStorage(STORAGE.shelf, shelf);
}

function persistProgress() {
  writeStorage(STORAGE.progress, progress);
}

function persistFavorites() {
  writeStorage(STORAGE.favorites, favorites);
}

function persistNotes() {
  writeStorage(STORAGE.notes, notes);
}

function persistPersonalData() {
  const values = [
    [STORAGE.shelf, shelf], [STORAGE.progress, progress], [STORAGE.pageProgress, lastPages], [STORAGE.favorites, favorites], [STORAGE.notes, notes],
    [STORAGE.collections, collections], [STORAGE.goal, readingGoal], [STORAGE.sessions, sessions],
    [STORAGE.journal, journal], [STORAGE.viewed, recentlyViewed], [STORAGE.completed, completedAt],
    [STORAGE.reviews, reviews], [STORAGE.titleRequests, titleRequests],
    [STORAGE.quotes, quotes], [STORAGE.statusNotes, statusNotes], [STORAGE.goalPeriod, goalPeriod],
    [STORAGE.preferences, preferences], [STORAGE.followedShelves, followedShelves]
  ];
  const saved = values.map(([key, value]) => writeStorage(key, value)).every(Boolean);
  if (!saved) showToast('Your browser could not save all reading data. Free up storage space and try again.', 'error');
  return saved;
}

function dateKey(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function recordCatalogChange(type, title) {
  catalogChanges = [{ id: makeId('catalog-change'), type, title: String(title || 'Catalog settings'), date: dateKey() }, ...catalogChanges].slice(0, 100);
  writeStorage(STORAGE.catalogChanges, catalogChanges);
}

function recentCatalogChanges() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 6);
  const cutoffKey = dateKey(cutoff);
  return catalogChanges.filter((item) => item.date >= cutoffKey);
}

function readableDate(value, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  if (!isDateKey(value)) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, options).format(new Date(year, month - 1, day));
}

function makeId(prefix) {
  return `${prefix}-${globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
}

function recordLocalActivity(type, bookId) {
  if (!['saved', 'started', 'finished'].includes(type) || !catalogIds.has(bookId)) return;
  if (type === 'saved' || type === 'finished') {
    const key = type;
    readerAnalytics[key][bookId] = Math.min(1_000_000, (readerAnalytics[key][bookId] || 0) + 1);
  }
  readerAnalytics.activity.unshift({ id: makeId('activity'), type, bookId, date: dateKey() });
  readerAnalytics.activity = readerAnalytics.activity.slice(0, 200);
  writeStorage(STORAGE.analytics, readerAnalytics);
}

function showToast(copy, kind = 'success') {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = copy;
  toast.className = `toast${kind === 'error' ? ' toast-error' : ''} is-visible`;
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.textContent = '';
  }, 3600);
}

function recordViewed(bookId) {
  recentlyViewed = [{ id: bookId, date: dateKey() }, ...recentlyViewed.filter((item) => item.id !== bookId)].slice(0, 8);
  writeStorage(STORAGE.viewed, recentlyViewed);
  renderRecentlyViewed();
}

function recordCompletion(bookId) {
  if (completedAt[bookId]) return;
  completedAt[bookId] = dateKey();
  writeStorage(STORAGE.completed, completedAt);
}

function setBookStatus(bookId, status, note = '') {
  if (activeRole !== 'reader' || !catalogIds.has(bookId) || !['reading', 'want', 'complete', 'abandoned'].includes(status)) return;
  const changed = shelf[bookId] !== status;
  if (changed) {
    statusNotes[bookId] ||= [];
    statusNotes[bookId].push({ status, date: dateKey(), note: String(note || '').trim().slice(0, 180) });
    statusNotes[bookId] = statusNotes[bookId].slice(-40);
  }
  shelf[bookId] = status;
  if (changed && status === 'complete') recordLocalActivity('finished', bookId);
  else if (changed && status === 'reading') recordLocalActivity('started', bookId);
  if (status === 'complete') {
    progress[bookId] = 100;
    recordCompletion(bookId);
  } else if (Number(progress[bookId]) >= 100) { progress[bookId] = 0; delete lastPages[bookId]; }
  persistPersonalData();
  renderEverything();
}

function toggleShelfBook(bookId) {
  if (activeRole !== 'reader') return;
  const book = books.find((item) => item.id === bookId);
  if (!book || (book.availability !== 'available' && !Object.hasOwn(shelf, bookId))) return;
  if (Object.hasOwn(shelf, bookId)) {
    delete shelf[bookId];
    delete progress[bookId];
    delete lastPages[bookId];
    delete favorites[bookId];
    delete notes[bookId];
    delete statusNotes[bookId];
    collections.forEach((collection) => { collection.books = collection.books.filter((id) => id !== bookId); });
    persistPersonalData();
    renderEverything();
    showToast(`${book.title} was removed from your shelf.`);
    return;
  }
  shelf[bookId] = 'want';
  recordLocalActivity('saved', bookId);
  persistPersonalData();
  renderEverything();
  showToast(`${book.title} was saved to your shelf.`);
}

function clearBookTheme() {
  root.removeAttribute('data-book-theme');
}

document.querySelectorAll('#books .book').forEach((book) => {
  const applyTheme = () => { root.dataset.bookTheme = book.dataset.theme; };
  const restoreTheme = () => {
    if (document.activeElement !== book && !book.matches(':hover')) clearBookTheme();
  };
  book.addEventListener('pointerenter', applyTheme);
  book.addEventListener('focus', applyTheme);
  book.addEventListener('pointerleave', restoreTheme);
  book.addEventListener('blur', restoreTheme);
});

function openDialog(title, copy, options = {}) {
  dialog.classList.remove('book-details-dialog');
  dialog.setAttribute('aria-describedby', 'dialog-copy');
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-copy').textContent = copy;
  const meta = document.querySelector('#dialog-meta');
  meta.textContent = options.meta || '';
  meta.hidden = !options.meta;
  const bookInfo = document.querySelector('#dialog-book-info');
  bookInfo.replaceChildren();
  bookInfo.hidden = true;
  const bookActions = document.querySelector('#dialog-book-actions');
  bookActions.replaceChildren();
  bookActions.hidden = true;
  const inputWrap = document.querySelector('#dialog-input-wrap');
  inputWrap.hidden = !options.input;
  if (options.input) {
    document.querySelector('#dialog-input-label').textContent = options.input.label || 'Name';
    const input = document.querySelector('#dialog-input');
    input.value = options.input.value || '';
    input.maxLength = options.input.maxLength || 48;
    input.placeholder = options.input.placeholder || '';
  }
  dialogAction = options.action || null;
  dialogOK.textContent = options.confirmLabel || 'Close';
  dialogCancel.hidden = !dialogAction;
  if (!dialog.open) dialog.showModal();
  if (options.input) document.querySelector('#dialog-input').focus();
}

dialogOK.addEventListener('click', () => {
  const action = dialogAction;
  dialogAction = null;
  dialog.close();
  if (action) action();
});
dialogCancel.addEventListener('click', () => dialog.close());
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { dialogAction = null; });

document.querySelector('#forgot').addEventListener('click', () => {
  openDialog('Password help', 'Password recovery is not connected to email in this local demonstration. If you created an account in this browser, choose a password you can remember.');
});
document.querySelector('#create').addEventListener('click', () => {
  document.querySelector('#register-status').textContent = '';
  document.querySelector('#register-form').reset();
  navigateTo('register');
  window.requestAnimationFrame(() => document.querySelector('#register-name').focus());
});
document.querySelector('#register-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const nameInput = document.querySelector('#register-name');
  const emailInput = document.querySelector('#register-email');
  const passwordInput = document.querySelector('#register-password');
  const confirmInput = document.querySelector('#register-confirm');
  const status = document.querySelector('#register-status');
  const submit = document.querySelector('#register-submit');
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLocaleLowerCase();
  const password = passwordInput.value;
  status.textContent = '';
  if (name.length < 2) { status.textContent = 'Please enter a name with at least two characters.'; nameInput.focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = 'Enter a valid email address.'; emailInput.focus(); return; }
  if (password.length < 8) { status.textContent = 'Choose a password with at least eight characters.'; passwordInput.focus(); return; }
  if (password !== confirmInput.value) { status.textContent = 'Those passwords do not match yet.'; confirmInput.focus(); return; }
  if (['reader@readwithme.com', 'admin@readwithme.test'].includes(email)) { status.textContent = 'That address is reserved for a preview account.'; emailInput.focus(); return; }
  if (registeredAccounts.some((account) => account.email === email)) { status.textContent = 'An account with that email already exists in this browser.'; emailInput.focus(); return; }
  submit.disabled = true;
  try {
    const salt = createAccountSalt();
    const passwordHash = await derivePasswordHash(password, salt);
    const previous = registeredAccounts;
    registeredAccounts = [...registeredAccounts, { name, email, salt, passwordHash, createdAt: dateKey() }];
    if (!writeStorage(STORAGE.accounts, registeredAccounts)) {
      registeredAccounts = previous;
      throw new Error('Your browser could not save this account. Check its available storage and try again.');
    }
    event.target.reset();
    document.querySelector('#email').value = email;
    activeAccountName = name;
    activeAccountEmail = email;
    activeRole = 'reader';
    showReaderHome(email, name);
    showToast('Your reading room is ready.');
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : 'Your account could not be created.';
  } finally {
    submit.disabled = false;
  }
});
document.querySelectorAll('[data-legal]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openDialog(link.dataset.legal, 'Read With Me is a front-end demonstration. Reading data and any locally created demo account are stored in this browser’s localStorage. There is no backend database, external authentication service, or cross-device sync. Clearing this browser’s site data removes saved books, notes, journal entries, and activity. Account checks and the Admin role are not production security.');
  });
});

function showBookDetails(book) {
  recordViewed(book.id);
  const shelfStatus = activeRole === 'reader' ? shelf[book.id] : null;
  const statusLabels = { reading: 'Currently Reading', want: 'Want to Read', complete: 'Finished', abandoned: 'Abandoned' };
  openDialog(book.title, '');
  dialog.classList.add('book-details-dialog');
  const info = document.querySelector('#dialog-book-info');
  const card = document.createElement('article');
  card.className = 'dialog-detail-card';
  const author = document.createElement('p');
  author.className = 'dialog-author';
  author.textContent = `by ${book.author}`;
  card.append(author);

  const facts = [book.detailCategory || book.category, book.year && `${book.yearLabel || 'First published'} ${book.year}`, book.pages && `${book.pages} pages`, book.detailMood || book.mood, book.isbn && `ISBN ${book.isbn}`].filter(Boolean);
  if (facts.length) {
    const factList = document.createElement('ul');
    factList.className = 'dialog-facts';
    factList.setAttribute('aria-label', 'Book details');
    facts.forEach((fact) => {
      const item = document.createElement('li');
      item.textContent = fact;
      factList.append(item);
    });
    card.append(factList);
  }

  const storyHeading = document.createElement('h3');
  storyHeading.textContent = 'About the story';
  const story = document.createElement('p');
  story.className = 'dialog-story';
  story.textContent = book.aboutBook || book.description || 'A new story is waiting to be discovered.';
  card.append(storyHeading, story);

  if (book.authorBio) {
    const authorDetails = document.createElement('details');
    authorDetails.className = 'dialog-author-details';
    authorDetails.open = true;
    const summary = document.createElement('summary');
    summary.textContent = 'About the author';
    const biography = document.createElement('p');
    biography.textContent = book.authorBio;
    authorDetails.append(summary, biography);
    card.append(authorDetails);
  }

  if (shelfStatus) {
    const status = document.createElement('p');
    status.className = 'dialog-shelf-status';
    status.textContent = `On your shelf: ${statusLabels[shelfStatus]}${shelfStatus === 'reading' ? ` · ${lastPages[book.id] ? `page ${lastPages[book.id]} · ` : ''}${progress[book.id] ?? 0}% complete` : ''}`;
    card.append(status);
  }

  if (book.characters?.length) {
    const charactersHeading = document.createElement('h3');
    charactersHeading.textContent = 'Characters to meet';
    const characters = document.createElement('p');
    characters.className = 'dialog-characters';
    characters.textContent = book.characters.join(' · ');
    const note = document.createElement('small');
    note.className = 'dialog-spoiler-note';
    note.textContent = 'A few names, kept free of story turns.';
    card.append(charactersHeading, characters, note);
  }

  info.append(card);
  info.hidden = false;
  dialog.setAttribute('aria-describedby', 'dialog-book-info');
  renderBookDialogActions(book);
}

function renderBookDialogActions(book) {
  const actions = document.querySelector('#dialog-book-actions');
  actions.hidden = false;
  const rating = Number(book.averageRating ?? book.rating ?? 0);
  const stars = document.createElement('div');
  stars.className = 'dialog-rating';
  stars.setAttribute('aria-label', rating > 0 ? `Average reader rating ${rating.toFixed(1)} out of 5` : 'No average reader rating yet');
  const starLine = document.createElement('span');
  starLine.setAttribute('aria-hidden', 'true');
  const filledStars = Math.max(0, Math.min(5, Math.round(rating)));
  starLine.textContent = '★'.repeat(filledStars) + '☆'.repeat(5 - filledStars);
  const ratingNote = document.createElement('small'); ratingNote.textContent = rating > 0 ? `${rating.toFixed(1)} / 5 reader rating` : 'Reader rating not yet available';
  stars.append(starLine, ratingNote);
  actions.append(stars);
  if (activeRole === 'admin') return;
  const saved = Object.hasOwn(shelf, book.id);
  const save = document.createElement('button');
  save.type = 'button';
  save.className = 'primary-action dialog-shelf-action';
  save.dataset.dialogSave = book.id;
  save.textContent = activeRole === 'guest' ? 'Log in to add to my shelf' : saved ? 'On your shelf' : book.availability === 'coming-soon' ? 'Coming soon' : 'Add to my shelf';
  save.disabled = activeRole === 'reader' && book.availability === 'coming-soon' && !saved;
  actions.append(save);
}

function categoryLabel(key) {
  return catalogTaxonomy.genres.find((genre) => slugify(genre) === key) || 'All Genres';
}

function renderCategoryFilters() {
  const select = document.querySelector('#reader-category-select');
  const keys = catalogTaxonomy.genres.map((genre) => slugify(genre));
  if (activeCategory !== 'all' && !keys.includes(activeCategory)) activeCategory = 'all';
  select.replaceChildren(new Option('All Genres', 'all'));
  catalogTaxonomy.genres.forEach((genre) => select.append(new Option(genre, slugify(genre))));
  select.value = activeCategory;
}

const catalogCoverPanels = {
  frame: '<rect x="7" y="7" width="86" height="86" fill="var(--story-paper)" stroke="var(--story-panel-edge)" stroke-width="2"/>',
  round: '<circle cx="50" cy="52" r="43" fill="var(--story-paper)" stroke="var(--story-panel-edge)" stroke-width="2"/>',
  arch: '<path d="M9 93V49a41 41 0 0 1 82 0v44Z" fill="var(--story-paper)" stroke="var(--story-panel-edge)" stroke-width="2"/>',
  memory: '<rect x="11" y="8" width="78" height="85" rx="36" fill="var(--story-paper)" stroke="var(--story-panel-edge)" stroke-width="2"/><path d="M17 88h66" stroke="var(--story-panel-edge)" stroke-width="1.5"/>',
  oval: '<ellipse cx="50" cy="52" rx="43" ry="39" fill="var(--story-paper)" stroke="var(--story-panel-edge)" stroke-width="2"/>'
};

function createBookCover(book) {
  const cover = document.createElement('div');
  cover.className = 'book featured-cover catalog-book-cover';
  cover.setAttribute('aria-hidden', 'true');
  const source = book.cover ? coverSources.get(book.cover) : null;
  const mappedTheme = catalogStoryCovers[book.id];
  const theme = mappedTheme || findStoryCover(book);

  if (source) {
    // Reuse the authored Login jacket as the canonical cover for matching catalog books.
    cover.classList.add(source.classList[1]);
    [...source.children].forEach((child) => cover.append(child.cloneNode(true)));
    const sourceTitle = cover.querySelector('strong');
    const sourceAuthor = cover.querySelector('small');
    const sourceArtwork = cover.querySelector('.art');
    if (!loginCoverBookIds.has(book.id)) {
      if (sourceTitle) sourceTitle.textContent = book.title;
      if (sourceAuthor) sourceAuthor.textContent = book.author;
    }
    if (sourceArtwork) sourceArtwork.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    cover.dataset.coverTheme = source.dataset.theme || book.cover;
    return cover;
  }

  cover.classList.add(theme.skin);
  cover.dataset.coverTheme = mappedTheme ? book.id : 'title-matched';
  const imprint = document.createElement('em');
  imprint.textContent = theme.kicker;
  const title = document.createElement('strong');
  title.textContent = book.title;
  const artwork = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  artwork.classList.add('art');
  artwork.setAttribute('viewBox', '0 0 100 100');
  artwork.setAttribute('aria-hidden', 'true');
  if (theme.art) {
    const panel = typeof theme.panel === 'string' ? (catalogCoverPanels[theme.panel] || '') : theme.panel ? catalogCoverPanels.frame : '';
    artwork.innerHTML = `${panel}<g stroke-linecap="round" stroke-linejoin="round">${theme.art}</g>`;
  } else {
    const frame = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    frame.setAttribute('cx', '50'); frame.setAttribute('cy', '51'); frame.setAttribute('r', '27');
    frame.setAttribute('fill', 'none'); frame.setAttribute('stroke', 'var(--story-ink)'); frame.setAttribute('stroke-width', '2');
    const initial = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    initial.setAttribute('x', '50'); initial.setAttribute('y', '65'); initial.setAttribute('text-anchor', 'middle');
    initial.setAttribute('font-family', 'Georgia, serif'); initial.setAttribute('font-size', '39'); initial.setAttribute('fill', 'var(--story-accent)');
    initial.textContent = [...String(book.title || 'R')][0].toLocaleUpperCase();
    artwork.append(frame, initial);
  }
  const author = document.createElement('small');
  author.textContent = book.author;
  cover.append(imprint, title, artwork, author);
  return cover;
}
function renderBookShowcases() {
  const visibleBooks = books.filter((book) => book.availability !== 'hidden');
  [
    ['#home-featured-books', visibleBooks.slice(1, 4)],
    ['#register-featured-books', visibleBooks.slice(2, 6)]
  ].forEach(([selector, selection]) => {
    const stage = document.querySelector(selector);
    if (!stage) return;
    stage.replaceChildren();
    selection.forEach((book) => {
      const item = document.createElement('div');
      item.className = 'showcase-book';
      item.append(createBookCover(book));
      stage.append(item);
    });
  });
}

function renderMoodOptions() {
  const list = document.querySelector('#reader-mood-list');
  list.replaceChildren();
  activeMoods = new Set([...activeMoods].filter((mood) => generalMoods.includes(mood)));
  document.querySelectorAll('[data-mood-match]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.moodMatch === moodMatchMode));
  });
  generalMoods.forEach((mood) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mood-chip';
    button.dataset.moodFilter = mood;
    button.setAttribute('aria-pressed', String(activeMoods.has(mood)));
    button.textContent = mood;
    list.append(button);
  });
  const selectedWrap = document.querySelector('#selected-moods-wrap');
  const selectedList = document.querySelector('#selected-moods');
  selectedList.replaceChildren();
  [...activeMoods].forEach((mood) => {
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'selected-mood-chip';
    remove.dataset.removeMood = mood;
    remove.setAttribute('aria-label', `Remove ${mood} mood filter`);
    remove.append(document.createTextNode(mood));
    const mark = document.createElement('span'); mark.setAttribute('aria-hidden', 'true'); mark.textContent = '×';
    remove.append(mark);
    selectedList.append(remove);
  });
  selectedWrap.hidden = activeMoods.size === 0;
}

function renderFeaturedBooks() {
  const grid = document.querySelector('#featured-grid');
  grid.replaceChildren();
  const sortMode = document.querySelector('#reader-sort').value;
  const sortedBooks = books.filter((book) => book.availability !== 'hidden');
  if (sortMode === 'featured') sortedBooks.sort((a, b) => Number(b.featured) - Number(a.featured));
  if (sortMode === 'title') sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
  if (sortMode === 'author') sortedBooks.sort((a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title));
  if (sortMode === 'newest') sortedBooks.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || a.title.localeCompare(b.title));
  sortedBooks.forEach((book, index) => {
    const card = document.createElement('article');
    card.className = 'featured-card';
    card.dataset.bookId = book.id;
    card.dataset.testid = 'book-card';
    card.dataset.title = book.title.toLocaleLowerCase();
    card.dataset.author = book.author.toLocaleLowerCase();
    card.dataset.categories = book.categories.join(' ');
    card.dataset.category = slugify(book.category);
    card.dataset.moods = book.moods.join('|');
    card.dataset.searchText = [book.title, book.author, book.category, ...book.categories, ...book.moods, book.year, book.pages, book.isbn, book.description].filter(Boolean).join(' ').toLocaleLowerCase();

    const info = document.createElement('div');
    info.className = 'featured-info';
    const tag = document.createElement('p');
    tag.className = 'featured-tag';
    tag.textContent = [book.category, book.mood, book.availability === 'coming-soon' ? 'Coming soon' : book.featured ? 'Featured' : ''].filter(Boolean).join('  ·  ');
    const title = document.createElement('h3');
    title.textContent = book.title;
    const author = document.createElement('p');
    author.className = 'featured-author';
    author.textContent = [book.author, book.year, book.pages && `${book.pages} pages`].filter(Boolean).join('  ·  ');
    const description = document.createElement('p');
    description.className = 'featured-description';
    description.textContent = book.description || 'A new story is waiting to be discovered.';
    const actions = document.createElement('div');
    actions.className = 'featured-actions';
    const details = document.createElement('button');
    details.type = 'button';
    details.textContent = 'View details';
    details.dataset.details = book.id;
    details.dataset.testid = 'book-details';
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'save-button';
    save.dataset.save = book.id;
    save.dataset.testid = 'save-book';
    const isSaved = Object.hasOwn(shelf, book.id);
    save.classList.toggle('saved', isSaved);
    save.setAttribute('aria-pressed', String(isSaved));
    save.disabled = book.availability === 'coming-soon' && !isSaved;
    save.textContent = isSaved ? 'On your shelf' : book.availability === 'coming-soon' ? 'Coming soon' : 'Save to shelf';
    const favorite = document.createElement('button');
    favorite.type = 'button';
    favorite.className = 'favorite-button';
    favorite.dataset.favorite = book.id;
    favorite.dataset.testid = 'favorite-book';
    const isFavorite = Object.hasOwn(favorites, book.id);
    favorite.setAttribute('aria-pressed', String(isFavorite));
    favorite.setAttribute('aria-label', `${isFavorite ? 'Remove' : 'Add'} ${book.title} ${isFavorite ? 'from' : 'to'} favorites`);
    favorite.textContent = isFavorite ? '♥' : '♡';
    favorite.disabled = book.availability === 'coming-soon' && !isSaved;
    actions.append(details);
    if (activeRole === 'reader') {
      actions.append(save);
      favorite.classList.add('favorite-card-heart');
      card.append(favorite);
    }
    info.append(tag, title, author, description, actions);
    card.append(createBookCover(book), info);
    grid.append(card);
  });
  const favoriteCount = Object.keys(favorites).length;
  document.querySelector('#header-favorite-count').textContent = String(favoriteCount);
  document.querySelector('#profile-favorite-count').textContent = String(favoriteCount);
  updateFeaturedBooks();
}

function updateFeaturedBooks() {
  const term = document.querySelector('#reader-search').value.trim().toLocaleLowerCase();
  const matches = [...document.querySelectorAll('.featured-card')].filter((card) => {
    const bookId = card.dataset.bookId;
    const privateSearch = activeRole === 'reader' ? [
      notes[bookId], ...(statusNotes[bookId] || []).map((item) => item.note),
      reviews[bookId]?.text,
      ...quotes.filter((item) => item.bookId === bookId).map((item) => item.text),
      ...journal.filter((entry) => entry.bookId === bookId).flatMap((entry) => [entry.title, entry.body, entry.quote, entry.mood])
    ].filter(Boolean).join(' ').toLocaleLowerCase() : '';
    const textMatch = !term || `${card.dataset.searchText} ${privateSearch}`.includes(term);
    const categoryMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
    const cardMoods = (card.dataset.moods || '').split('|');
    const selectedMoods = [...activeMoods];
    const moodMatch = selectedMoods.length === 0 || (moodMatchMode === 'all'
      ? selectedMoods.every((mood) => cardMoods.includes(mood))
      : selectedMoods.some((mood) => cardMoods.includes(mood)));
    const favoriteMatch = !favoritesOnly || Object.hasOwn(favorites, card.dataset.bookId);
    return textMatch && categoryMatch && moodMatch && favoriteMatch;
  });
  const pageCount = Math.max(1, Math.ceil(matches.length / booksPerPage));
  if (currentPage > pageCount) currentPage = pageCount;
  const start = (currentPage - 1) * booksPerPage;
  const visibleIds = new Set(matches.slice(start, start + booksPerPage).map((card) => card.dataset.bookId));
  document.querySelectorAll('.featured-card').forEach((card) => { card.hidden = !visibleIds.has(card.dataset.bookId); });
  document.querySelector('#reader-no-results').hidden = matches.length > 0;
  const requestForm = document.querySelector('#title-request-form');
  requestForm.hidden = activeRole !== 'reader' || matches.length > 0 || !term;
  if (activeRole === 'reader' && term && document.activeElement !== document.querySelector('#request-title')) {
    document.querySelector('#request-title').value = term.slice(0, 120);
  }
  const filterLabels = [];
  if (activeCategory !== 'all') filterLabels.push(categoryLabel(activeCategory));
  if (activeMoods.size) filterLabels.push(...activeMoods);
  if (favoritesOnly) filterLabels.push('favorites');
  if (term) filterLabels.push(`“${term}”`);
  document.querySelector('#results-count').textContent = matches.length
    ? `Showing ${start + 1}–${Math.min(start + booksPerPage, matches.length)} of ${matches.length} books${filterLabels.length ? ` · Filters: ${filterLabels.join(', ')}` : ''}`
    : `No books found${filterLabels.length ? ` · Filters: ${filterLabels.join(', ')}` : ''}`;
  document.querySelector('#page-indicator').textContent = `Page ${currentPage} of ${pageCount}`;
  document.querySelector('#page-previous').disabled = currentPage <= 1 || matches.length === 0;
  document.querySelector('#page-next').disabled = currentPage >= pageCount || matches.length === 0;
  const favoritesButton = document.querySelector('#favorites-only');
  favoritesButton.setAttribute('aria-pressed', String(favoritesOnly));
  favoritesButton.textContent = favoritesOnly ? '♥ Showing favorites' : '♡ Favorites only';
}

function renderShelf() {
  const grid = document.querySelector('#saved-grid');
  grid.replaceChildren();
  if (activeCollectionFilter !== 'all' && !collections.some((collection) => collection.id === activeCollectionFilter)) activeCollectionFilter = 'all';
  const allSavedBooks = books.filter((book) => Object.hasOwn(shelf, book.id));
  const term = document.querySelector('#shelf-search').value.trim().toLocaleLowerCase();
  const savedBooks = allSavedBooks.filter((book) => {
    const collectionNames = collections.filter((collection) => collection.books.includes(book.id)).map((collection) => collection.name).join(' ');
    const collectionMatch = activeCollectionFilter === 'all' || collections.find((collection) => collection.id === activeCollectionFilter)?.books.includes(book.id);
    return collectionMatch && `${book.title} ${book.author} ${book.category} ${notes[book.id] || ''} ${collectionNames}`.toLocaleLowerCase().includes(term);
  });
  const activeCollection = collections.find((collection) => collection.id === activeCollectionFilter);
  const collectionNote = document.querySelector('#collection-view-note');
  collectionNote.hidden = !activeCollection;
  document.querySelector('#collection-view-name').textContent = activeCollection ? `Showing books in “${activeCollection.name}”` : '';
  savedBooks.forEach((book, index) => {
    const card = document.createElement('article');
    card.className = 'saved-book';
    card.dataset.bookId = book.id;
    card.dataset.testid = 'saved-book';
    const cover = createBookCover(book);
    cover.classList.add('saved-cover');
    const copy = document.createElement('div');
    const author = document.createElement('small');
    author.textContent = book.author.toLocaleUpperCase();
    const title = document.createElement('h3');
    title.textContent = book.title;
    const status = document.createElement('label');
    status.className = 'shelf-status';
    status.textContent = 'Reading status';
    const select = document.createElement('select');
    select.dataset.shelfStatus = book.id;
    select.setAttribute('aria-label', `Reading status for ${book.title}`);
    [['want', 'Want to read'], ['reading', 'Currently reading'], ['complete', 'Finished'], ['abandoned', 'Abandoned']].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.append(option);
    });
    select.value = shelf[book.id];
    status.append(select);
    const statusNoteLabel = document.createElement('label');
    statusNoteLabel.className = 'status-note';
    statusNoteLabel.textContent = 'A note for this change (optional)';
    const statusNote = document.createElement('textarea');
    statusNote.rows = 2;
    statusNote.maxLength = 180;
    statusNote.dataset.statusNote = book.id;
    statusNote.setAttribute('aria-label', `Private note when changing ${book.title} status`);
    statusNote.placeholder = 'A reason or feeling to remember';
    statusNoteLabel.append(statusNote);
    const lastStatusNote = [...(statusNotes[book.id] || [])].reverse().find((item) => item.note);
    if (lastStatusNote) {
      const notePreview = document.createElement('small');
      notePreview.className = 'status-note-preview';
      notePreview.textContent = `Last note · ${lastStatusNote.note}`;
      statusNoteLabel.append(notePreview);
    }
    const noteLabel = document.createElement('label');
    noteLabel.className = 'shelf-note';
    noteLabel.textContent = 'A note for later';
    const note = document.createElement('textarea');
    note.rows = 2;
    note.maxLength = 240;
    note.dataset.bookNote = book.id;
    note.dataset.testid = 'book-note';
    note.setAttribute('aria-label', `A note for ${book.title}`);
    note.placeholder = 'A thought, quote, or page to revisit…';
    note.value = notes[book.id] || '';
    noteLabel.append(note);
    const collectionLabel = document.createElement('label');
    collectionLabel.className = 'shelf-collection';
    collectionLabel.textContent = 'Collection';
    const collectionSelect = document.createElement('select');
    collectionSelect.dataset.bookCollection = book.id;
    collectionSelect.setAttribute('aria-label', `Collection for ${book.title}`);
    collectionSelect.append(new Option('No collection', ''));
    collections.forEach((collection) => collectionSelect.append(new Option(collection.name, collection.id)));
    collectionSelect.value = collections.find((collection) => collection.books.includes(book.id))?.id || '';
    collectionLabel.append(collectionSelect);
    const cardActions = document.createElement('div');
    cardActions.className = 'saved-actions';
    const details = document.createElement('button');
    details.type = 'button';
    details.className = 'secondary-action';
    details.dataset.savedDetails = book.id;
    details.textContent = 'View details';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-saved delete-action';
    remove.dataset.removeSaved = book.id;
    remove.textContent = 'Remove from shelf';
    remove.setAttribute('aria-label', `Remove ${book.title} from shelf`);
    cardActions.append(details, remove);
    copy.append(author, title, status, statusNoteLabel, collectionLabel, noteLabel, cardActions);
    card.append(cover, copy);
    grid.append(card);
  });
  document.querySelector('#saved-count').textContent = String(allSavedBooks.length);
  document.querySelector('#admin-saved-count').textContent = String(allSavedBooks.length);
  document.querySelector('#hero-shelf-total').textContent = String(allSavedBooks.length);
  document.querySelector('#saved-empty').hidden = allSavedBooks.length > 0;
  document.querySelector('#shelf-no-results').hidden = allSavedBooks.length === 0 || savedBooks.length > 0;
  renderCollections();
}

function renderMyReviews() {
  const list = document.querySelector('#my-reviews-list');
  list.replaceChildren();
  const reviewSelect = document.querySelector('#review-book');
  const selectedReviewBook = reviewSelect.value;
  reviewSelect.replaceChildren(new Option('Choose a book', ''));
  [...books].sort((a, b) => a.title.localeCompare(b.title)).forEach((book) => reviewSelect.append(new Option(`${book.title} — ${book.author}`, book.id)));
  if (catalogIds.has(selectedReviewBook)) reviewSelect.value = selectedReviewBook;
  const entries = Object.entries(reviews)
    .map(([id, review]) => ({ book: books.find((item) => item.id === id), review }))
    .filter((entry) => entry.book)
    .sort((a, b) => b.review.updatedAt.localeCompare(a.review.updatedAt) || a.book.title.localeCompare(b.book.title));
  entries.forEach(({ book, review }) => {
    const article = document.createElement('article');
    article.className = 'my-review-card';
    const title = document.createElement('h3');
    title.textContent = book.title;
    const author = document.createElement('p');
    author.textContent = book.author;
    const rating = document.createElement('p');
    rating.className = 'my-review-rating';
    rating.setAttribute('aria-label', review.rating ? `${review.rating} out of 5 stars` : 'No star rating');
    rating.textContent = review.rating ? `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)} · ${review.rating}/5` : 'No star rating';
    const note = document.createElement('p');
    note.className = 'my-review-text';
    note.textContent = review.text || 'No written note.';
    const date = document.createElement('small');
    date.textContent = `Updated ${readableDate(review.updatedAt, { month: 'short', day: 'numeric', year: 'numeric' })}`;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'secondary-action';
    edit.dataset.editReview = book.id;
    edit.textContent = 'Edit review';
    edit.setAttribute('aria-label', `Edit your review of ${book.title}`);
    const share = document.createElement('button');
    share.type = 'button'; share.className = 'text-action'; share.dataset.shareReview = book.id; share.textContent = 'Make a share card';
    article.append(title, author, rating, note, date, edit, share);
    list.append(article);
  });
  document.querySelector('#my-reviews-empty').hidden = entries.length > 0;
  document.querySelector('#my-reviews-count').textContent = String(entries.length);
}

function renderTitleRequests() {
  const readerList = document.querySelector('#reader-title-requests');
  const adminList = document.querySelector('#admin-title-requests');
  readerList.replaceChildren();
  adminList.replaceChildren();

  if (activeRole === 'reader') {
    const heading = document.createElement('h3');
    heading.textContent = 'Title suggestions on this browser';
    readerList.append(heading);
    titleRequests.forEach((request) => {
      const item = document.createElement('article');
      item.className = 'title-request-row';
      const copy = document.createElement('p');
      const author = request.author ? ` · ${request.author}` : '';
      const statusCopy = { new: 'Waiting for review', approved: 'Approved for consideration', rejected: 'Not adding at this time', added: 'Added to the catalog' }[request.status] || 'Waiting for review';
      copy.textContent = `${request.title}${author} · ${statusCopy}`;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'secondary-action';
      remove.dataset.cancelRequest = request.id;
      remove.textContent = 'Cancel request';
      remove.setAttribute('aria-label', `Cancel title request for ${request.title}`);
      remove.hidden = request.status === 'added';
      item.append(copy, remove);
      readerList.append(item);
    });
    readerList.hidden = titleRequests.length === 0;
  } else {
    readerList.hidden = true;
  }

  titleRequests.forEach((request) => {
    const item = document.createElement('article');
    item.className = 'admin-request-row';
    const copy = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = request.title;
    const details = document.createElement('small');
    const statusLabel = { new: 'New', approved: 'Approved', rejected: 'Not adding', added: 'Added to catalog' }[request.status] || 'New';
    details.textContent = `${request.author || 'Author not provided'} · Requested ${readableDate(request.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })} · ${statusLabel}`;
    copy.append(title, details);
    const actions = document.createElement('div');
    actions.className = 'admin-request-actions';
    const approve = document.createElement('button');
    approve.type = 'button'; approve.className = 'secondary-action'; approve.dataset.suggestionDecision = 'approved'; approve.dataset.suggestionId = request.id;
    approve.textContent = request.status === 'approved' ? 'Approved' : 'Approve'; approve.disabled = request.status === 'approved' || request.status === 'added';
    const reject = document.createElement('button');
    reject.type = 'button'; reject.className = 'secondary-action'; reject.dataset.suggestionDecision = 'rejected'; reject.dataset.suggestionId = request.id;
    reject.textContent = request.status === 'rejected' ? 'Not adding' : 'Reject'; reject.disabled = request.status === 'rejected' || request.status === 'added';
    const prepare = document.createElement('button');
    prepare.type = 'button';
    prepare.className = 'secondary-action';
    prepare.dataset.prepareRequest = request.id;
    prepare.textContent = request.status === 'added' ? 'Added' : 'Convert to book';
    prepare.disabled = request.status === 'added';
    prepare.setAttribute('aria-label', `Start adding ${request.title} to the catalog`);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-action';
    remove.dataset.deleteRequest = request.id;
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove title request for ${request.title}`);
    actions.append(approve, reject, prepare, remove);
    item.append(copy, actions);
    adminList.append(item);
  });
  document.querySelector('#admin-request-count').textContent = String(titleRequests.length);
  document.querySelector('#admin-requests-empty').hidden = titleRequests.length > 0;
  const pendingMetric = document.querySelector('#admin-pending-count');
  if (pendingMetric) pendingMetric.textContent = String(titleRequests.filter((request) => request.status === 'new').length);
}

function renderCollections() {
  const list = document.querySelector('#collections-list');
  list.replaceChildren();
  collections.forEach((collection) => {
    const card = document.createElement('article');
    card.className = `collection-card collection-${collection.color || 'sage'}`;
    card.dataset.collectionId = collection.id;
    const heading = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = collection.name;
    const count = document.createElement('span');
    const validBooks = collection.books.filter((id) => Object.hasOwn(shelf, id));
    count.textContent = `${validBooks.length} ${validBooks.length === 1 ? 'book' : 'books'}`;
    heading.append(title, count);
    const bookList = document.createElement('ol');
    bookList.className = 'collection-book-list';
    validBooks.forEach((id, index) => {
      const row = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = books.find((book) => book.id === id)?.title || '';
      const moveUp = document.createElement('button');
      moveUp.type = 'button'; moveUp.dataset.moveCollectionBook = 'up'; moveUp.dataset.collectionBook = id;
      moveUp.disabled = index === 0; moveUp.setAttribute('aria-label', `Move ${name.textContent} earlier`); moveUp.textContent = '↑';
      const moveDown = document.createElement('button');
      moveDown.type = 'button'; moveDown.dataset.moveCollectionBook = 'down'; moveDown.dataset.collectionBook = id;
      moveDown.disabled = index === validBooks.length - 1; moveDown.setAttribute('aria-label', `Move ${name.textContent} later`); moveDown.textContent = '↓';
      row.append(name, moveUp, moveDown); bookList.append(row);
    });
    if (!validBooks.length) { const empty = document.createElement('li'); empty.className = 'collection-empty'; empty.textContent = 'Choose a book from your shelf to add it here.'; bookList.append(empty); }
    const actions = document.createElement('div');
    actions.className = 'collection-actions';
    const theme = document.createElement('label');
    theme.className = 'collection-theme'; theme.textContent = 'Cover tone';
    const themeSelect = document.createElement('select'); themeSelect.dataset.collectionTheme = collection.id;
    [['sage', 'Sage'], ['rose', 'Rose'], ['blue', 'Blue'], ['sand', 'Sand'], ['lavender', 'Lavender'], ['clay', 'Clay'], ['sea', 'Sea glass'], ['olive', 'Olive'], ['plum', 'Plum']].forEach(([value, label]) => themeSelect.append(new Option(label, value)));
    themeSelect.value = collection.color || 'sage'; theme.append(themeSelect);
    const view = document.createElement('button'); view.type = 'button'; view.className = 'secondary-action'; view.dataset.viewCollection = collection.id; view.textContent = 'View books';
    const publicToggle = document.createElement('button'); publicToggle.type = 'button'; publicToggle.className = 'secondary-action'; publicToggle.dataset.toggleCollectionPublic = collection.id; publicToggle.textContent = collection.isPublic ? 'Keep private' : 'Make shareable';
    const rename = document.createElement('button');
    rename.type = 'button';
    rename.className = 'secondary-action';
    rename.dataset.renameCollection = collection.id;
    rename.textContent = 'Rename';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-action';
    remove.dataset.deleteCollection = collection.id;
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${collection.name} collection`);
    actions.append(view, theme, publicToggle, rename, remove);
    card.append(heading, bookList, actions);
    list.append(card);
  });
}

function renderBookOfDay() {
  const target = document.querySelector('#book-of-day-card');
  target.replaceChildren();
  const availableBooks = books.filter((book) => book.availability === 'available');
  if (!availableBooks.length) {
    target.textContent = 'The shelves are waiting for a book.';
    return;
  }
  const day = dateKey().replaceAll('-', '');
  const seed = [...day].reduce((value, digit) => value * 10 + Number(digit), 0);
  const book = availableBooks.find((item) => item.id === catalogControls.bookOfDay) || availableBooks[seed % availableBooks.length];
  const card = document.createElement('div');
  card.className = 'daily-book';
  card.append(createBookCover(book));
  const copy = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = book.title;
  const author = document.createElement('p');
  author.textContent = book.author;
  const description = document.createElement('p');
  description.textContent = book.description;
  const actions = document.createElement('div');
  actions.className = 'daily-actions';
  const details = document.createElement('button');
  details.type = 'button';
  details.className = 'secondary-action';
  details.dataset.openBook = book.id;
  details.textContent = 'Read the details';
  const save = document.createElement('button');
  save.type = 'button';
  save.className = 'text-action';
  save.dataset.quickSave = book.id;
  save.disabled = book.availability !== 'available';
  save.textContent = Object.hasOwn(shelf, book.id) ? 'On your shelf ✓' : 'Save for later +';
  actions.append(details, save);
  copy.append(title, author, description, actions);
  card.append(copy);
  target.append(card);
}

function renderCuratedPicks() {
  const target = document.querySelector('#reader-editor-picks');
  const picks = books.filter((book) => book.featured && book.availability === 'available').slice(0, 6);
  target.replaceChildren();
  document.querySelector('#reader-editor-picks-empty').hidden = picks.length > 0;
  picks.forEach((book) => {
    const item = document.createElement('button'); item.type = 'button'; item.className = 'curated-pick'; item.dataset.openBook = book.id;
    const title = document.createElement('b'); title.textContent = book.title;
    const detail = document.createElement('small'); detail.textContent = `${book.author} · ${book.mood}`;
    const arrow = document.createElement('span'); arrow.setAttribute('aria-hidden', 'true'); arrow.textContent = '→';
    item.append(title, detail, arrow); target.append(item);
  });
}

function renderRecentlyViewed() {
  const target = document.querySelector('#recently-viewed-list');
  target.replaceChildren();
  const entries = recentlyViewed.map((view) => ({ view, book: books.find((item) => item.id === view.id) })).filter((item) => item.book);
  document.querySelector('#recently-viewed-empty').hidden = entries.length > 0;
  entries.forEach(({ view, book }) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'recent-book';
    item.dataset.openBook = book.id;
    const cover = createBookCover(book);
    cover.classList.add('recent-cover');
    const title = document.createElement('b');
    title.textContent = book.title;
    const meta = document.createElement('small');
    meta.textContent = `${book.author} · ${readableDate(view.date, { month: 'short', day: 'numeric' })}`;
    const arrow = document.createElement('span');
    arrow.className = 'recent-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    item.append(cover, title, meta, arrow);
    target.append(item);
  });
}

function renderRecentlyFinished() {
  const target = document.querySelector('#recently-finished-list');
  const finished = books.filter((book) => shelf[book.id] === 'complete')
    .sort((a, b) => (completedAt[b.id] || '').localeCompare(completedAt[a.id] || '') || a.title.localeCompare(b.title)).slice(0, 3);
  target.replaceChildren();
  document.querySelector('#recently-finished-empty').hidden = finished.length > 0;
  finished.forEach((book) => {
    const item = document.createElement('button'); item.type = 'button'; item.className = 'finished-book'; item.dataset.openBook = book.id;
    const title = document.createElement('b'); title.textContent = book.title;
    const meta = document.createElement('small'); meta.textContent = completedAt[book.id] ? `${book.author} · ${readableDate(completedAt[book.id], { month: 'short', year: 'numeric' })}` : book.author;
    item.append(title, meta); target.append(item);
  });
}

function renderRecentlyAdded() {
  const target = document.querySelector('#recently-added-list');
  target.replaceChildren();
  const customBooks = books.filter((book) => book.custom && book.availability !== 'hidden').slice(0, 3);
  document.querySelector('#recently-added-empty').hidden = customBooks.length > 0;
  customBooks.forEach((book) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'recent-addition';
    item.dataset.openBook = book.id;
    const cover = createBookCover(book);
    cover.classList.add('recent-addition-cover');
    const copy = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = book.title;
    const meta = document.createElement('small');
    meta.textContent = `${book.author} · ${book.category}`;
    copy.append(title, meta);
    const arrow = document.createElement('span');
    arrow.className = 'recent-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    item.append(cover, copy, arrow);
    target.append(item);
  });
}

function renderSuggestions() {
  const target = document.querySelector('#suggested-books');
  target.replaceChildren();
  if (!books.length) return;
  const now = new Date();
  const season = now.getMonth() >= 2 && now.getMonth() <= 4 ? 'spring' : now.getMonth() >= 5 && now.getMonth() <= 7 ? 'summer' : now.getMonth() >= 8 && now.getMonth() <= 10 ? 'autumn' : 'winter';
  const hour = now.getHours();
  const moment = hour < 11 ? 'morning' : hour >= 18 ? 'evening' : 'afternoon';
  document.querySelector('#suggestion-context').textContent = `A ${season} ${moment}, with a few ideas shaped by your shelf and reading moods.`;
  const liked = books.filter((book) => (reviews[book.id]?.rating || 0) >= 4 || favorites[book.id] || book.id === currentReadingId);
  const preferredMoods = [...new Set(liked.map((book) => book.mood).filter(Boolean))];
  const preferredCategories = [...new Set(liked.flatMap((book) => book.categories || []))];
  const seasonalWords = { winter: ['winter', 'wintry', 'snow', 'night', 'cozy', 'warm'], spring: ['spring', 'green', 'garden', 'hopeful', 'bloom', 'fresh'], summer: ['summer', 'sun', 'adventure', 'bright', 'wonder'], autumn: ['autumn', 'fall', 'reflective', 'thoughtful', 'quiet', 'leaves'] }[season];
  const momentWords = moment === 'evening' ? ['night', 'dream', 'cozy', 'soft', 'quiet', 'gentle'] : moment === 'morning' ? ['hopeful', 'bright', 'fresh', 'wonder'] : ['curious', 'adventure', 'thoughtful'];
  const availableBooks = books.filter((book) => book.availability === 'available');
  if (!availableBooks.length) {
    const empty = document.createElement('p'); empty.className = 'muted-empty'; empty.textContent = 'The next suggestions will appear when books are available in the catalog.'; target.append(empty); return;
  }
  const candidates = availableBooks.filter((book) => !['want', 'reading', 'complete', 'abandoned'].includes(shelf[book.id]));
  const ranked = candidates.map((book) => {
    const moodMatch = preferredMoods.some((mood) => book.moods.includes(mood));
    const categoryMatch = (book.categories || []).some((category) => preferredCategories.includes(category));
    const reviewSignal = reviews[book.id]?.rating || 0;
    const moodText = (book.mood || '').toLocaleLowerCase();
    const seasonalMatch = seasonalWords.some((word) => moodText.includes(word));
    const momentMatch = momentWords.some((word) => moodText.includes(word));
    return { book, score: (moodMatch ? 4 : 0) + (categoryMatch ? 2 : 0) + reviewSignal * 0.2 + (seasonalMatch ? 1.5 : 0) + (momentMatch ? 1 : 0) + (recentlyViewed.some((view) => view.id === book.id) ? -1 : 0) };
  }).sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title));
  const candidatesToShow = ranked.length ? ranked : availableBooks.map((book) => ({ book, score: 0 }));
  const count = Math.min(3, candidatesToShow.length);
  for (let offset = 0; offset < count; offset += 1) {
    const book = candidatesToShow[offset].book;
    const card = document.createElement('article');
    card.className = 'suggestion-card';
    const cover = createBookCover(book);
    cover.classList.add('suggestion-cover');
    const copy = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = book.title;
    const author = document.createElement('small');
    author.textContent = book.author;
    const mood = document.createElement('span');
    mood.textContent = book.mood;
    const actions = document.createElement('div');
    const details = document.createElement('button');
    details.type = 'button';
    details.className = 'text-action';
    details.dataset.openBook = book.id;
    details.textContent = 'Explore';
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'text-action';
    save.dataset.quickSave = book.id;
    save.textContent = 'Save +';
    actions.append(details, save);
    copy.append(title, author, mood, actions);
    card.append(cover, copy);
    target.append(card);
  }
}

function renderContinueCard() {
  const target = document.querySelector('#reader-continue-card');
  target.replaceChildren();
  const book = books.find((item) => item.id === currentReadingId);
  const reminder = document.querySelector('#page-reminder');
  reminder.hidden = !(preferences.reminders && book && ((progress[book.id] || 0) > 0 || lastPages[book.id]));
  const page = book ? (lastPages[book.id] || (book.pages ? Math.round((progress[book.id] || 0) * Number(book.pages) / 100) : 0)) : 0;
  if (!reminder.hidden) reminder.textContent = page ? `You left off around page ${page}${book.pages ? ` of ${book.pages}` : ''} in “${book.title}”.` : `You left off at ${progress[book.id]}% in “${book.title}”.`;
  if (!book) {
    const empty = document.createElement('div');
    empty.className = 'continue-empty';
    const message = document.createElement('p');
    message.textContent = 'No book in progress yet. Choose a title from your shelf to continue it here.';
    const shelfLink = document.createElement('a');
    shelfLink.href = '#page-library';
    shelfLink.dataset.pageLink = 'library';
    shelfLink.textContent = 'Visit my shelf →';
    empty.append(message, shelfLink);
    target.append(empty);
    return;
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'continue-book';
  button.dataset.openBook = book.id;
  const cover = createBookCover(book);
  cover.classList.add('continue-cover');
  const copy = document.createElement('span');
  copy.className = 'continue-copy';
  const title = document.createElement('b');
  title.textContent = book.title;
  const byline = document.createElement('small');
  const currentPage = lastPages[book.id] || (book.pages ? Math.round((progress[book.id] || 0) * Number(book.pages) / 100) : 0);
  byline.textContent = `${book.author} · ${currentPage ? `page ${currentPage}${book.pages ? ` of ${book.pages}` : ''}` : `${progress[book.id] ?? 0}% complete`}`;
  const track = document.createElement('span');
  track.className = 'goal-track';
  const fill = document.createElement('span');
  fill.style.width = `${progress[book.id] ?? 0}%`;
  track.append(fill);
  copy.append(title, byline, track);
  const arrow = document.createElement('span');
  arrow.className = 'continue-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';
  button.append(cover, copy, arrow);
  target.append(button);
}

function goalRange() {
  const now = new Date(); const year = now.getFullYear(); const month = now.getMonth();
  if (goalPeriod === 'year') return [`${year}-01-01`, `${year + 1}-01-01`, String(year)];
  const startMonth = { spring: 2, summer: 5, autumn: 8, winter: 11 }[goalPeriod] ?? 2;
  let startYear = year;
  if (goalPeriod === 'winter') startYear = month <= 1 ? year - 1 : year;
  else if (month >= startMonth + 3) startYear = year + 1;
  const start = `${startYear}-${String(startMonth + 1).padStart(2, '0')}-01`;
  const endYear = goalPeriod === 'winter' ? startYear + 1 : startYear;
  const endMonth = goalPeriod === 'winter' ? 2 : startMonth + 3;
  const end = `${endYear}-${String(endMonth + 1).padStart(2, '0')}-01`;
  const label = goalPeriod === 'winter' ? `winter ${startYear}–${endYear}` : `${goalPeriod} ${startYear}`;
  return [start, end, label];
}

function renderReadingSummaries() {
  const target = document.querySelector('#reading-summaries');
  target.replaceChildren();
  const today = new Date();
  const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
  const weekKey = dateKey(weekStart);
  const monthKey = dateKey(new Date(today.getFullYear(), today.getMonth(), 1));
  const summarize = (label, predicate) => {
    const selected = sessions.filter((session) => predicate(session.date));
    const minutes = selected.reduce((sum, session) => sum + session.minutes, 0);
    const pages = selected.reduce((sum, session) => sum + session.pages, 0);
    const card = document.createElement('article'); card.className = 'reading-summary';
    const title = document.createElement('span'); title.textContent = label;
    const value = document.createElement('b'); value.textContent = `${selected.length} ${selected.length === 1 ? 'session' : 'sessions'}`;
    const detail = document.createElement('small'); detail.textContent = `${minutes} minutes${pages ? ` · ${pages} pages` : ''}`;
    card.append(title, value, detail); target.append(card);
  };
  summarize('Past seven days', (date) => date >= weekKey && date <= dateKey());
  summarize('This month', (date) => date >= monthKey && date <= dateKey());
}

function renderProgressFeatures() {
  const [start, end, label] = goalRange();
  const completeInPeriod = Object.values(completedAt).filter((date) => date >= start && date < end).length;
  const fraction = Math.min(1, completeInPeriod / readingGoal);
  document.querySelector('#goal-completed').textContent = String(completeInPeriod);
  document.querySelector('#goal-target-label').textContent = String(readingGoal);
  document.querySelector('#goal-year').textContent = label;
  document.querySelector('#goal-target').value = String(readingGoal);
  document.querySelector('#goal-period').value = goalPeriod;
  document.querySelector('label[for="goal-target"]').textContent = `Books in ${label}`;
  document.querySelector('#goal-fill').style.width = `${fraction * 100}%`;
  const track = document.querySelector('.goal-track[role="progressbar"]');
  track.setAttribute('aria-valuemax', String(readingGoal));
  track.setAttribute('aria-valuenow', String(Math.min(readingGoal, completeInPeriod)));
  renderReadingSummaries();
  renderReadingCalendar();
  renderSessionHistory();
  renderSessionBookOptions();
}

function renderReadingCalendar() {
  const heading = document.querySelector('#calendar-month');
  heading.textContent = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(calendarMonth);
  const calendar = document.querySelector('#reading-calendar');
  calendar.replaceChildren();
  const dayNames = [];
  for (let index = 0; index < 7; index += 1) {
    dayNames.push(new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(new Date(2024, 0, 7 + index)));
  }
  dayNames.forEach((name) => {
    const headingCell = document.createElement('span');
    headingCell.className = 'calendar-weekday';
    headingCell.setAttribute('role', 'columnheader');
    headingCell.textContent = name;
    calendar.append(headingCell);
  });
  const counts = new Map();
  sessions.forEach((session) => counts.set(session.date, (counts.get(session.date) || 0) + 1));
  const firstWeekday = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay();
  for (let blank = 0; blank < firstWeekday; blank += 1) {
    const spacer = document.createElement('span');
    spacer.className = 'calendar-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    calendar.append(spacer);
  }
  const dayCount = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  for (let day = 1; day <= dayCount; day += 1) {
    const key = dateKey(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day));
    const count = counts.get(key) || 0;
    const cell = document.createElement('span');
    cell.className = `calendar-day${count ? ' has-reading' : ''}${key === dateKey() ? ' is-today' : ''}`;
    cell.setAttribute('role', 'gridcell');
    cell.setAttribute('aria-label', `${readableDate(key, { month: 'long', day: 'numeric', year: 'numeric' })}${count ? `, ${count} reading ${count === 1 ? 'session' : 'sessions'}` : ', no reading session'}`);
    const label = document.createElement('span');
    label.textContent = String(day);
    cell.append(label);
    if (count) {
      const marker = document.createElement('i');
      marker.setAttribute('aria-hidden', 'true');
      cell.append(marker);
    }
    calendar.append(cell);
  }
}

function renderSessionBookOptions() {
  const sessionSelect = document.querySelector('#session-book');
  const journalSelect = document.querySelector('#journal-entry-book');
  const currentSession = sessionSelect.value;
  const currentJournal = journalSelect.value;
  const sorted = [...books].sort((a, b) => a.title.localeCompare(b.title));
  const shelfBooks = sorted.filter((book) => Object.hasOwn(shelf, book.id));
  sessionSelect.replaceChildren(new Option('Choose a book from your shelf', ''));
  journalSelect.replaceChildren(new Option('Choose a book', ''));
  shelfBooks.forEach((book) => sessionSelect.append(new Option(`${book.title} — ${book.author}`, book.id)));
  sorted.forEach((book) => {
    journalSelect.append(new Option(`${book.title} — ${book.author}`, book.id));
  });
  if (Object.hasOwn(shelf, currentSession)) sessionSelect.value = currentSession;
  if (catalogIds.has(currentJournal)) journalSelect.value = currentJournal;
}

function renderSessionHistory() {
  const history = document.querySelector('#session-history');
  document.querySelector('#header-session-count').textContent = String(sessions.length);
  history.replaceChildren();
  const ordered = [...sessions].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  document.querySelector('#session-empty').hidden = ordered.length > 0;
  ordered.slice(0, 12).forEach((session) => {
    const book = books.find((item) => item.id === session.bookId);
    if (!book) return;
    const card = document.createElement('article');
    card.className = 'session-entry';
    const copy = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = book.title;
    const detail = document.createElement('small');
    detail.textContent = `${readableDate(session.date)} · ${session.minutes} min${session.pages ? ` · ${session.pages} pages` : ''}`;
    copy.append(title, detail);
    if (session.reflection) {
      const note = document.createElement('p');
      note.textContent = session.reflection;
      copy.append(note);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-action';
    remove.dataset.deleteSession = session.id;
    remove.setAttribute('aria-label', `Delete reading session for ${book.title} on ${readableDate(session.date)}`);
    remove.textContent = 'Remove';
    card.append(copy, remove);
    history.append(card);
  });
}

function renderJournal() {
  const list = document.querySelector('#journal-entries');
  list.replaceChildren();
  const ordered = [...journal].sort((a, b) => b.date.localeCompare(a.date));
  document.querySelector('#journal-count').textContent = String(ordered.length);
  document.querySelector('#journal-empty').hidden = ordered.length > 0;
  ordered.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'journal-entry';
    const header = document.createElement('header');
    const date = document.createElement('small');
    date.textContent = readableDate(entry.date);
    const title = document.createElement('h4');
    title.textContent = entry.title;
    const book = books.find((item) => item.id === entry.bookId);
    const bookNote = document.createElement('p');
    bookNote.className = 'journal-book-note';
    bookNote.textContent = book ? `Reading notes · ${book.title}` : 'Reading journal';
    header.append(date, title, bookNote);
    if (entry.quote) {
      const quote = document.createElement('blockquote');
      quote.textContent = entry.quote;
      card.append(header, quote);
    } else card.append(header);
    const body = document.createElement('p');
    body.className = 'journal-reflection';
    body.textContent = entry.body;
    const actions = document.createElement('div');
    actions.className = 'journal-entry-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'secondary-action';
    edit.dataset.editJournal = entry.id;
    edit.textContent = 'Edit';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-action';
    remove.dataset.deleteJournal = entry.id;
    remove.textContent = 'Delete';
    const share = document.createElement('button');
    share.type = 'button'; share.className = 'text-action'; share.dataset.shareJournal = entry.id; share.textContent = 'Make a share card';
    actions.append(edit, share, remove);
    if (entry.page || entry.chapter || entry.mood) {
      const meta = document.createElement('small'); meta.className = 'journal-entry-meta';
      meta.textContent = [entry.page && `p. ${entry.page}`, entry.chapter, entry.mood].filter(Boolean).join(' · ');
      card.append(meta);
    }
    card.append(body, actions);
    list.append(card);
  });
}

function downloadShareCard(title, text, byline) {
  const xml = (value) => String(value || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
  const lines = String(text || '').match(/.{1,46}(?:\s|$)/g) || [String(text || '')];
  const visible = lines.slice(0, 8).map((line, index) => `<tspan x="72" dy="${index ? 34 : 0}">${xml(line.trim())}</tspan>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><rect width="1080" height="1350" fill="#f5eee2"/><rect x="42" y="42" width="996" height="1266" rx="12" fill="none" stroke="#c9b99f" stroke-width="2"/><circle cx="900" cy="190" r="88" fill="#dce4d7"/><circle cx="900" cy="190" r="52" fill="#f5eee2"/><text x="72" y="160" fill="#63746a" font-family="Georgia,serif" font-size="28" letter-spacing="6">READ WITH ME · THE READING ROOM</text><text x="72" y="420" fill="#453c32" font-family="Georgia,serif" font-size="46" font-style="italic">${visible}</text><path d="M72 850h180" stroke="#a77b58" stroke-width="3"/><text x="72" y="925" fill="#453c32" font-family="Georgia,serif" font-size="34">${xml(title)}</text><text x="72" y="985" fill="#777064" font-family="Arial,sans-serif" font-size="24">${xml(byline)}</text><text x="72" y="1220" fill="#8a7966" font-family="Georgia,serif" font-size="22">A thought kept close.</text></svg>`;
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = `reading-room-card-${dateKey()}.svg`;
  document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Your share card is ready to save or send.');
}

function quoteEntries() {
  const journalQuotes = journal.filter((entry) => entry.quote).map((entry) => ({
    id: `journal-${entry.id}`, text: entry.quote, bookId: entry.bookId, date: entry.date, page: entry.page,
    chapter: entry.chapter, collectionId: '', journalId: entry.id, source: 'Journal'
  }));
  const standalone = quotes.filter((quote) => !journalQuotes.some((entry) => entry.text === quote.text && entry.bookId === quote.bookId && entry.page === quote.page)).map((quote) => ({ ...quote, source: 'Saved passage' }));
  return [...journalQuotes, ...standalone];
}

function renderQuotes() {
  const list = document.querySelector('#quotes-list');
  if (!list) return;
  const bookFilter = document.querySelector('#quote-filter-book');
  const collectionFilter = document.querySelector('#quote-filter-collection');
  const priorBook = bookFilter.value || 'all'; const priorCollection = collectionFilter.value || 'all';
  bookFilter.replaceChildren(new Option('All books', 'all'));
  books.slice().sort((a, b) => a.title.localeCompare(b.title)).forEach((book) => bookFilter.append(new Option(book.title, book.id)));
  collectionFilter.replaceChildren(new Option('All collections', 'all'));
  collections.forEach((collection) => collectionFilter.append(new Option(collection.name, collection.id)));
  if ([...bookFilter.options].some((option) => option.value === priorBook)) bookFilter.value = priorBook;
  if ([...collectionFilter.options].some((option) => option.value === priorCollection)) collectionFilter.value = priorCollection;
  const term = document.querySelector('#quote-filter-search').value.trim().toLocaleLowerCase();
  const entries = quoteEntries().filter((quote) => (bookFilter.value === 'all' || quote.bookId === bookFilter.value)
    && (collectionFilter.value === 'all' || quote.collectionId === collectionFilter.value)
    && (!term || `${quote.text} ${books.find((book) => book.id === quote.bookId)?.title || ''} ${quote.chapter || ''}`.toLocaleLowerCase().includes(term)))
    .sort((a, b) => b.date.localeCompare(a.date));
  list.replaceChildren();
  entries.forEach((entry) => {
    const article = document.createElement('article'); article.className = 'saved-quote';
    const quote = document.createElement('blockquote'); quote.textContent = entry.text;
    const book = books.find((item) => item.id === entry.bookId);
    const source = document.createElement('p'); source.className = 'saved-quote-source';
    source.textContent = [book?.title, entry.page && `p. ${entry.page}`, entry.chapter, readableDate(entry.date), entry.source].filter(Boolean).join(' · ');
    article.append(quote, source);
    if (entry.journalId) {
      const link = document.createElement('button'); link.type = 'button'; link.className = 'text-action'; link.dataset.openJournalQuote = entry.journalId; link.textContent = 'Open journal page'; article.append(link);
    }
    if (entry.source === 'Saved passage') {
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete-action'; remove.dataset.deleteQuote = entry.id; remove.textContent = 'Remove passage'; article.append(remove);
    }
    if (entry.collectionId) { const group = collections.find((item) => item.id === entry.collectionId); if (group) { const tag = document.createElement('small'); tag.className = 'quote-collection-tag'; tag.textContent = group.name; article.append(tag); } }
    list.append(article);
  });
  document.querySelector('#quotes-empty').hidden = entries.length > 0;
  const quoteBook = document.querySelector('#quote-book');
  const quoteCollection = document.querySelector('#quote-collection');
  const quoteJournal = document.querySelector('#quote-journal');
  const selectedBook = quoteBook.value; const selectedCollection = quoteCollection.value; const selectedJournal = quoteJournal.value;
  quoteBook.replaceChildren(new Option('Choose a book', ''));
  books.slice().sort((a, b) => a.title.localeCompare(b.title)).forEach((book) => quoteBook.append(new Option(`${book.title} — ${book.author}`, book.id)));
  quoteCollection.replaceChildren(new Option('No collection', ''));
  collections.forEach((collection) => quoteCollection.append(new Option(collection.name, collection.id)));
  quoteJournal.replaceChildren(new Option('No journal entry', ''));
  journal.forEach((entry) => quoteJournal.append(new Option(`${readableDate(entry.date)} · ${entry.title}`, entry.id)));
  if (catalogIds.has(selectedBook)) quoteBook.value = selectedBook;
  if (collections.some((item) => item.id === selectedCollection)) quoteCollection.value = selectedCollection;
  if (journal.some((item) => item.id === selectedJournal)) quoteJournal.value = selectedJournal;
}

function renderTimeline() {
  const list = document.querySelector('#reading-timeline');
  if (!list) return;
  const events = [
    ...Object.entries(completedAt).map(([bookId, date]) => ({ id: `book-${bookId}`, type: 'book', date, book: books.find((item) => item.id === bookId) })).filter((item) => item.book),
    ...journal.map((entry) => ({ id: `journal-${entry.id}`, type: 'journal', date: entry.date, entry, book: books.find((item) => item.id === entry.bookId) }))
  ];
  const yearFilter = document.querySelector('#timeline-year'); const priorYear = yearFilter.value || 'all';
  const years = [...new Set(events.map((item) => item.date.slice(0, 4)))].sort().reverse();
  yearFilter.replaceChildren(new Option('Every year', 'all'), ...years.map((year) => new Option(year, year)));
  if (years.includes(priorYear)) yearFilter.value = priorYear;
  const moodFilter = document.querySelector('#timeline-mood'); const priorMood = moodFilter.value || 'all';
  const moods = [...new Set(events.map((item) => item.type === 'journal' ? (item.entry.mood || item.book?.mood) : item.book?.mood).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  moodFilter.replaceChildren(new Option('Every mood', 'all'), ...moods.map((mood) => new Option(mood, mood)));
  if (moods.includes(priorMood)) moodFilter.value = priorMood;
  const filtered = events.filter((item) => {
    const mood = item.type === 'journal' ? (item.entry.mood || item.book?.mood) : item.book?.mood;
    return (yearFilter.value === 'all' || item.date.startsWith(yearFilter.value)) && (moodFilter.value === 'all' || mood === moodFilter.value);
  }).sort((a, b) => b.date.localeCompare(a.date));
  list.replaceChildren();
  filtered.forEach((item) => {
    const article = document.createElement('article'); article.className = `timeline-entry timeline-${item.type}`;
    const date = document.createElement('time'); date.textContent = readableDate(item.date);
    const title = document.createElement('h3'); title.textContent = item.type === 'book' ? `Finished ${item.book.title}` : item.entry.title;
    const detail = document.createElement('p'); detail.textContent = item.type === 'book' ? `${item.book.author} · ${item.book.mood}` : [item.book?.title, item.entry.mood || item.book?.mood, item.entry.body].filter(Boolean).join(' · ');
    article.append(date, title, detail); list.append(article);
  });
  document.querySelector('#timeline-empty').hidden = filtered.length > 0;
  const selectedYear = yearFilter.value === 'all' ? String(new Date().getFullYear()) : yearFilter.value;
  const completed = events.filter((item) => item.type === 'book' && item.date.startsWith(selectedYear));
  const entries = events.filter((item) => item.type === 'journal' && item.date.startsWith(selectedYear));
  const sessionsInYear = sessions.filter((item) => item.date.startsWith(selectedYear));
  const totalMinutes = sessionsInYear.reduce((sum, item) => sum + item.minutes, 0);
  const reflection = document.querySelector('#yearly-reflection');
  reflection.replaceChildren();
  const heading = document.createElement('h3'); heading.textContent = `${selectedYear}, in reading`;
  const copy = document.createElement('p'); copy.textContent = `${completed.length} ${completed.length === 1 ? 'book' : 'books'} finished · ${entries.length} journal ${entries.length === 1 ? 'page' : 'pages'} · ${totalMinutes} minutes spent with books.`;
  reflection.append(heading, copy);
}

function renderFollowedShelves() {
  const list = document.querySelector('#followed-shelves');
  if (!list) return;
  list.replaceChildren();
  followedShelves.forEach((shelf) => {
    const card = document.createElement('article'); card.className = 'followed-shelf';
    const title = document.createElement('b'); title.textContent = shelf.name;
    card.dataset.followedShelf = shelf.id;
    card.append(title);
    (shelf.collections || [{ name: 'Books', books: shelf.books }]).forEach((collection) => {
      const group = document.createElement('section'); group.className = `followed-collection collection-${collection.color || 'sage'}`;
      const heading = document.createElement('h4'); heading.textContent = collection.name;
      const bookList = document.createElement('p'); bookList.textContent = collection.books.map((item) => `${item.title}${item.author ? ` — ${item.author}` : ''}`).join(' · ');
      group.append(heading, bookList); card.append(group);
    });
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'text-action'; remove.dataset.unfollowShelf = shelf.id; remove.textContent = 'Remove shared shelf';
    card.append(remove); list.append(card);
  });
}

document.querySelector('#followed-shelves').addEventListener('click', (event) => {
  const button = event.target.closest('[data-unfollow-shelf]');
  if (!button) return;
  followedShelves = followedShelves.filter((item) => item.id !== button.dataset.unfollowShelf);
  persistPersonalData(); renderFollowedShelves(); showToast('Shared shelf removed from your list.');
});

function makeReaderStat(label, value, note) {
  const card = document.createElement('article');
  card.className = 'reader-stat';
  const heading = document.createElement('span');
  heading.textContent = label;
  const count = document.createElement('b');
  count.textContent = String(value);
  const detail = document.createElement('small');
  detail.textContent = note;
  card.append(heading, count, detail);
  return card;
}

function renderReaderProgress() {
  const grid = document.querySelector('#reader-progress-grid');
  const reading = books.filter((book) => shelf[book.id] === 'reading');
  const completed = books.filter((book) => shelf[book.id] === 'complete').length;
  const toRead = books.filter((book) => shelf[book.id] === 'want').length;
  const abandoned = books.filter((book) => shelf[book.id] === 'abandoned').length;
  grid.replaceChildren(
    makeReaderStat('Books finished', completed, 'On your saved shelf'),
    makeReaderStat('Currently reading', reading.length, 'Stories in progress'),
    makeReaderStat('Want to read', toRead, 'Waiting for another day'),
    makeReaderStat('Set aside', abandoned, 'Books you chose to leave')
  );
  reading.forEach((book) => {
    const value = progress[book.id] ?? 0;
    const card = document.createElement('article');
    card.className = 'reader-progress-card';
    const heading = document.createElement('div');
    const title = document.createElement('span');
    title.textContent = book.title;
    const output = document.createElement('b');
    output.dataset.progressOutput = book.id;
    output.textContent = `${value}%`;
    heading.append(title, output);
    const slider = document.createElement('input');
    slider.className = 'progress-input';
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.step = '1';
    slider.value = String(value);
    slider.dataset.progressFor = book.id;
    slider.setAttribute('aria-label', `Reading progress for ${book.title}`);
    const track = document.createElement('div');
    track.className = 'reader-progress-track';
    const fill = document.createElement('span');
    fill.dataset.progressFill = book.id;
    fill.style.width = `${value}%`;
    track.append(fill);
    const author = document.createElement('small');
    author.textContent = book.author;
    const pageLabel = document.createElement('label'); pageLabel.className = 'progress-page-label'; pageLabel.textContent = 'Last page';
    const pageInput = document.createElement('input'); pageInput.type = 'number'; pageInput.min = '1'; pageInput.max = String(book.pages || 10000);
    pageInput.placeholder = book.pages ? `of ${book.pages}` : 'Page';
    pageInput.value = String(lastPages[book.id] || (book.pages ? Math.round(value * Number(book.pages) / 100) || '' : ''));
    pageInput.dataset.progressPage = book.id; pageInput.setAttribute('aria-label', `Last page read in ${book.title}`); pageLabel.append(pageInput);
    const statusNoteLabel = document.createElement('label'); statusNoteLabel.className = 'status-note progress-status-note'; statusNoteLabel.textContent = 'A note for this change (optional)';
    const statusNote = document.createElement('textarea'); statusNote.rows = 2; statusNote.maxLength = 180; statusNote.dataset.progressStatusNote = book.id;
    statusNote.setAttribute('aria-label', `Private note when finishing ${book.title}`); statusNote.placeholder = 'A thought to keep beside this book'; statusNoteLabel.append(statusNote);
    card.append(heading, slider, track, author, pageLabel, statusNoteLabel);
    grid.append(card);
  });

  currentReadingId = [...sessions].reverse().find((session) => shelf[session.bookId] === 'reading')?.bookId || reading[0]?.id || null;
  document.querySelector('#hero-book-total').textContent = String(books.length);
  document.querySelector('#hero-reading-total').textContent = String(reading.length);
  const current = reading[0];
  document.querySelector('#continue-title').textContent = current?.title || 'Choose a story to read';
  document.querySelector('#continue-author').textContent = current?.author || 'Save a book and set it to Currently Reading.';
  document.querySelector('#continue-percent').textContent = current ? `${progress[current.id] ?? 0}% complete` : 'No book in progress';
  document.querySelector('#continue-progress-bar').style.width = `${current ? progress[current.id] ?? 0 : 0}%`;
  document.querySelector('#continue').disabled = !current;
}

function renderAdminReading() {
  const list = document.querySelector('#admin-reading-list');
  const reading = books.filter((book) => shelf[book.id] === 'reading');
  list.replaceChildren();
  reading.forEach((book) => {
    const article = document.createElement('article');
    const title = document.createElement('b');
    title.textContent = book.title;
    const detail = document.createElement('small');
    detail.textContent = `${book.author} · ${progress[book.id] ?? 0}% complete`;
    article.append(title, detail);
    list.append(article);
  });
  document.querySelector('#admin-reading-count').textContent = `${reading.length} ${reading.length === 1 ? 'book' : 'books'}`;
}

function renderCategoryOptions() {
  const genreSelect = document.querySelector('#book-category');
  const previousGenre = genreSelect.value;
  genreSelect.replaceChildren(new Option('Choose a genre', ''), ...catalogTaxonomy.genres.map((genre) => new Option(genre, genre)));
  genreSelect.value = catalogTaxonomy.genres.includes(previousGenre) ? previousGenre : '';

  const moodList = document.querySelector('#book-mood-options');
  const selectedMoods = new Set([...moodList.querySelectorAll('[data-book-mood]:checked')].map((input) => input.value));
  moodList.replaceChildren();
  catalogTaxonomy.moods.forEach((mood, index) => {
    const label = document.createElement('label');
    label.className = 'book-mood-option';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'book-moods';
    input.value = mood;
    input.dataset.bookMood = mood;
    input.checked = selectedMoods.has(mood);
    input.id = `book-mood-${index + 1}`;
    const text = document.createElement('span'); text.textContent = mood;
    label.append(input, text);
    moodList.append(label);
  });
  renderTaxonomyLists();
}

function selectedBookMoods() {
  return [...document.querySelectorAll('#book-mood-options [data-book-mood]:checked')].map((input) => input.value);
}

function renderTaxonomyLists() {
  [['genre-list', 'genre', catalogTaxonomy.genres], ['mood-list', 'mood', catalogTaxonomy.moods]].forEach(([id, type, labels]) => {
    const target = document.querySelector(`#${id}`);
    target.replaceChildren();
    labels.forEach((label) => {
      const usage = type === 'genre'
        ? books.filter((book) => book.category === label).length
        : books.filter((book) => book.moods.includes(label)).length;
      const item = document.createElement('div');
      item.className = 'taxonomy-entry';
      const copy = document.createElement('div');
      copy.className = 'taxonomy-entry-copy';
      const name = document.createElement('b'); name.textContent = label;
      const count = document.createElement('small'); count.textContent = `${usage} ${usage === 1 ? 'book' : 'books'}`;
      copy.append(name, count);
      const actions = document.createElement('div'); actions.className = 'taxonomy-entry-actions';
      const rename = document.createElement('button'); rename.type = 'button'; rename.className = 'secondary-action'; rename.dataset.taxonomyRename = type; rename.dataset.taxonomyValue = label; rename.textContent = 'Rename';
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete-action'; remove.dataset.taxonomyRemove = type; remove.dataset.taxonomyValue = label; remove.textContent = 'Remove';
      remove.disabled = usage > 0 || labels.length <= 1;
      remove.title = usage ? 'Reassign books using this label before removing it.' : labels.length <= 1 ? 'At least one label must remain.' : `Remove ${label}`;
      actions.append(rename, remove);
      item.append(copy, actions);
      target.append(item);
    });
  });
  document.querySelector('#taxonomy-empty').hidden = catalogTaxonomy.genres.length > 0 || catalogTaxonomy.moods.length > 0;
  if (!document.querySelector('#taxonomy-add-form')) {
    const form = document.createElement('form');
    form.id = 'taxonomy-add-form';
    form.className = 'taxonomy-add-form';
    const typeLabel = document.createElement('label'); typeLabel.textContent = 'Label type';
    const type = document.createElement('select'); type.id = 'taxonomy-add-type'; type.name = 'type';
    type.append(new Option('Genre', 'genres'), new Option('Reading mood', 'moods'));
    typeLabel.append(type);
    const nameLabel = document.createElement('label'); nameLabel.textContent = 'New label';
    const name = document.createElement('input'); name.id = 'taxonomy-add-label'; name.name = 'label'; name.maxLength = 48; name.required = true; name.placeholder = 'A clear name for readers';
    nameLabel.append(name);
    const add = document.createElement('button'); add.type = 'submit'; add.className = 'secondary-action'; add.textContent = 'Add label';
    const status = document.createElement('p'); status.id = 'taxonomy-add-status'; status.className = 'form-status'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    form.append(typeLabel, nameLabel, add, status);
    document.querySelector('.admin-taxonomy').append(form);
  }
}

function commitTaxonomyChange(messageText) {
  generalMoods = catalogTaxonomy.moods;
  activeMoods = new Set([...activeMoods].filter((mood) => catalogTaxonomy.moods.includes(mood)));
  if (activeCategory !== 'all' && !catalogTaxonomy.genres.some((genre) => slugify(genre) === activeCategory)) activeCategory = 'all';
  persistCatalogTaxonomy();
  persistBooks();
  recordCatalogChange('taxonomy', 'Genre and mood labels');
  renderEverything();
  showToast(messageText);
}

function addTaxonomyLabel(type, value) {
  const label = String(value || '').trim().slice(0, 48);
  const labels = catalogTaxonomy[type];
  if (!['genres', 'moods'].includes(type) || !label) return 'Enter a label name first.';
  if (labels.some((item) => item.toLocaleLowerCase() === label.toLocaleLowerCase())) return 'That label is already in the list.';
  if (labels.length >= 40) return 'This list has reached its limit.';
  catalogTaxonomy[type] = [...labels, label];
  commitTaxonomyChange(`${label} was added to the shared labels.`);
  return '';
}

function renameTaxonomyLabel(type, previous, value) {
  const label = String(value || '').trim().slice(0, 48);
  const labels = catalogTaxonomy[type];
  if (!label) { showToast('Enter a label name first.', 'error'); return; }
  if (labels.some((item) => item !== previous && item.toLocaleLowerCase() === label.toLocaleLowerCase())) { showToast('That label is already in the list.', 'error'); return; }
  if (label === previous) return;
  catalogTaxonomy[type] = labels.map((item) => item === previous ? label : item);
  if (type === 'genres') {
    const previousKey = slugify(previous);
    books = books.map((book) => {
      if (book.category !== previous) return book;
      const categories = new Set((book.categories || []).filter((category) => category !== previousKey));
      categories.add(slugify(label));
      return normalizeBook({ ...book, category: label, categories: [...categories] });
    });
    if (activeCategory === previousKey) activeCategory = slugify(label);
  } else {
    books = books.map((book) => {
      if (!book.moods.includes(previous)) return book;
      const moods = [...new Set(book.moods.map((mood) => mood === previous ? label : mood))].slice(0, 3);
      return normalizeBook({ ...book, moods, mood: moods[0] });
    });
    activeMoods = new Set([...activeMoods].map((mood) => mood === previous ? label : mood));
  }
  commitTaxonomyChange(`${previous} is now ${label}.`);
}

function removeTaxonomyLabel(type, label) {
  const labels = catalogTaxonomy[type];
  if (!labels || labels.length <= 1) { showToast('Keep at least one label in each list.', 'error'); return; }
  const usage = type === 'genres'
    ? books.filter((book) => book.category === label).length
    : books.filter((book) => book.moods.includes(label)).length;
  if (usage) { showToast('Reassign books using this label before removing it.', 'error'); return; }
  openDialog('Remove this label?', `“${label}” will be removed from the shared discovery choices.`, {
    confirmLabel: 'Remove label',
    action: () => {
      catalogTaxonomy[type] = labels.filter((item) => item !== label);
      commitTaxonomyChange(`${label} was removed.`);
    }
  });
}

renderTaxonomyLists();
document.querySelector('#taxonomy-add-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#taxonomy-add-label');
  const status = document.querySelector('#taxonomy-add-status');
  const error = addTaxonomyLabel(document.querySelector('#taxonomy-add-type').value, input.value);
  status.textContent = error;
  status.classList.toggle('is-error', Boolean(error));
  if (!error) input.value = '';
});

document.querySelector('.admin-taxonomy').addEventListener('click', (event) => {
  const rename = event.target.closest('[data-taxonomy-rename]');
  if (rename) {
    const type = rename.dataset.taxonomyRename === 'genre' ? 'genres' : 'moods';
    const previous = rename.dataset.taxonomyValue;
    openDialog('Rename shared label', 'The new name will be applied to the books that use this label.', {
      input: { label: 'Label name', value: previous, maxLength: 48 },
      confirmLabel: 'Save name',
      action: () => renameTaxonomyLabel(type, previous, document.querySelector('#dialog-input').value)
    });
    return;
  }
  const remove = event.target.closest('[data-taxonomy-remove]');
  if (remove && !remove.disabled) removeTaxonomyLabel(remove.dataset.taxonomyRemove === 'genre' ? 'genres' : 'moods', remove.dataset.taxonomyValue);
});

function renderAdminCuration() {
  const select = document.querySelector('#admin-book-of-day');
  const available = books.filter((book) => book.availability === 'available');
  select.replaceChildren(new Option('Choose automatically each day', ''), ...available.map((book) => new Option(`${book.title} — ${book.author}`, book.id)));
  select.value = available.some((book) => book.id === catalogControls.bookOfDay) ? catalogControls.bookOfDay : '';
  document.querySelector('#curation-empty').hidden = available.length > 0;
  document.querySelector('#save-book-of-day').disabled = available.length === 0;
}

document.querySelector('#save-book-of-day').addEventListener('click', () => {
  const previous = catalogControls.bookOfDay;
  const selected = document.querySelector('#admin-book-of-day').value;
  catalogControls.bookOfDay = books.some((book) => book.id === selected && book.availability === 'available') ? selected : '';
  persistCatalogControls(); renderBookOfDay();
  if (previous !== catalogControls.bookOfDay) recordCatalogChange('book-of-day', books.find((book) => book.id === catalogControls.bookOfDay)?.title || 'Automatic daily selection');
  document.querySelector('#curation-status').textContent = selected ? 'The daily selection is saved.' : 'A fresh daily selection will be chosen each day.';
  renderAdminCatalogChanges();
});

function renderAdminCatalog() {
  const list = document.querySelector('#library-list');
  const term = document.querySelector('#search').value.trim().toLocaleLowerCase();
  const filtered = books.filter((book) => `${book.title} ${book.author} ${book.category} ${book.moods.join(' ')} ${book.description} ${book.year} ${book.pages} ${book.isbn} ${book.availability} ${book.featured ? 'featured' : ''}`.toLocaleLowerCase().includes(term));
  const sortMode = document.querySelector('#admin-sort').value;
  if (sortMode === 'featured') filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
  if (sortMode === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (sortMode === 'author') filtered.sort((a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title));
  if (sortMode === 'newest') filtered.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || a.title.localeCompare(b.title));
  list.replaceChildren();
  const tableHead = document.createElement('div');
  tableHead.className = 'admin-book-table-head';
  tableHead.setAttribute('aria-hidden', 'true');
  ['Title', 'Author', 'Genre', 'Reading moods', 'Reader status', 'Actions'].forEach((label) => {
    const cell = document.createElement('span'); cell.textContent = label; tableHead.append(cell);
  });
  list.append(tableHead);
  filtered.forEach((book) => {
    const row = document.createElement('article');
    row.className = 'admin-book-row';
    row.dataset.bookId = book.id;
    row.dataset.testid = 'catalog-item';
    const titleCell = document.createElement('div'); titleCell.className = 'admin-book-cell admin-book-title-cell'; titleCell.dataset.label = 'Title';
    const title = document.createElement('b'); title.textContent = book.title;
    const note = document.createElement('small'); note.textContent = book.year ? `First published ${book.year}` : (book.description || 'No story note');
    titleCell.append(title, note);
    const authorCell = document.createElement('span'); authorCell.className = 'admin-book-cell'; authorCell.dataset.label = 'Author'; authorCell.textContent = book.author;
    const genreCell = document.createElement('span'); genreCell.className = 'admin-book-cell'; genreCell.dataset.label = 'Genre'; genreCell.textContent = book.category;
    const moodCell = document.createElement('span'); moodCell.className = 'admin-book-cell admin-moods-cell'; moodCell.dataset.label = 'Reading moods'; moodCell.textContent = book.moods.join(' · ');
    const statusCell = document.createElement('div'); statusCell.className = 'admin-book-cell admin-status-cell'; statusCell.dataset.label = 'Reader status';
    const badges = document.createElement('div'); badges.className = 'admin-state-badges';
    const availabilityBadge = document.createElement('span'); availabilityBadge.className = `admin-status-badge ${book.availability}`;
    availabilityBadge.textContent = { available: 'Available', 'coming-soon': 'Coming soon', hidden: 'Hidden' }[book.availability] || 'Available';
    badges.append(availabilityBadge);
    if (book.featured) { const featuredBadge = document.createElement('span'); featuredBadge.className = 'admin-status-badge featured'; featuredBadge.textContent = 'Featured'; badges.append(featuredBadge); }
    const actions = document.createElement('div');
    actions.className = 'admin-book-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'secondary-action';
    edit.dataset.editBook = book.id;
    edit.dataset.testid = 'edit-book';
    edit.textContent = 'Edit';
    edit.setAttribute('aria-label', `Edit ${book.title}`);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-action';
    remove.dataset.deleteBook = book.id;
    remove.dataset.testid = 'delete-book';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${book.title}`);
    const availability = document.createElement('select');
    availability.dataset.bookAvailability = book.id;
    availability.setAttribute('aria-label', `Reader availability for ${book.title}`);
    [['available', 'Available'], ['coming-soon', 'Coming Soon'], ['hidden', 'Hidden']].forEach(([value, label]) => availability.append(new Option(label, value)));
    availability.value = book.availability;
    availability.dataset.label = 'Reader status';
    const featuredLabel = document.createElement('label'); featuredLabel.className = 'admin-featured-toggle';
    const featured = document.createElement('input'); featured.type = 'checkbox'; featured.checked = book.featured; featured.dataset.bookFeatured = book.id;
    featured.setAttribute('aria-label', `Include ${book.title} in Featured sections`);
    featuredLabel.append(featured, document.createTextNode(' Featured'));
    featuredLabel.dataset.label = 'Featured';
    statusCell.append(badges, availability, featuredLabel);
    actions.append(edit, remove);
    actions.dataset.label = 'Actions';
    row.append(titleCell, authorCell, genreCell, moodCell, statusCell, actions);
    list.append(row);
  });
  tableHead.hidden = filtered.length === 0;
  const emptyPanel = document.querySelector('#no-results');
  const hasCatalog = books.length > 0;
  emptyPanel.hidden = filtered.length > 0;
  document.querySelector('#no-results-copy').textContent = hasCatalog
    ? `No books match “${term}”. Clear the search to see the full catalog.`
    : 'The catalog is empty. Add a book when you are ready to begin.';
  document.querySelector('#clear-admin-search').hidden = !hasCatalog || !term;
  document.querySelector('#catalog-count').textContent = String(books.length);
  document.querySelector('#admin-session-count').textContent = String(sessions.length);
  const savedCount = Object.keys(shelf).filter((id) => catalogIds.has(id)).length;
  document.querySelector('#admin-saved-count').textContent = String(savedCount);
  renderAdminCatalogChanges();
  renderCategoryOptions();
}

function renderAdminCatalogChanges() {
  const list = document.querySelector('#admin-catalog-changes');
  if (!list) return;
  const recent = recentCatalogChanges();
  document.querySelector('#admin-recent-change-count').textContent = String(recent.length);
  list.replaceChildren();
  document.querySelector('#admin-catalog-changes-empty').hidden = recent.length > 0;
  const labels = { added: 'Added', edited: 'Updated', removed: 'Removed', availability: 'Changed reader status for', featured: 'Changed featured setting for', 'book-of-day': 'Set Book of the Day to', taxonomy: 'Updated shared labels' };
  recent.slice(0, 5).forEach((change) => {
    const item = document.createElement('article'); item.className = 'admin-change-row';
    const copy = document.createElement('p'); copy.textContent = `${labels[change.type] || 'Updated'} ${change.title}`;
    const date = document.createElement('time'); date.dateTime = change.date; date.textContent = readableDate(change.date, { month: 'short', day: 'numeric' });
    item.append(copy, date); list.append(item);
  });
}

function updateBookPreview() {
  const title = document.querySelector('#book-title').value.trim();
  const author = document.querySelector('#book-author').value.trim();
  const category = document.querySelector('#book-category').value || 'Choose a genre';
  const moods = selectedBookMoods();
  const mood = moods.length ? moods.join(' · ') : 'Choose one to three moods';
  const description = document.querySelector('#book-description').value.trim();
  document.querySelector('#preview-title').textContent = title || 'Your book will appear here';
  document.querySelector('#preview-author').textContent = author || 'Author name';
  document.querySelector('#preview-meta').textContent = `${category} · ${mood}`;
  document.querySelector('#preview-description').textContent = description || 'Add a few details to preview how this story will look in the collection.';
  const coverSlot = document.querySelector('#preview-cover-slot');
  const previewBook = { id: `preview-${title || 'new-story'}`, title: title || 'A New Story', author: author || 'Your Name', category, mood, moods, description };
  const cover = createBookCover(previewBook);
  cover.classList.add('preview-cover');
  coverSlot.replaceChildren(cover);
}

function renderInsightList(target, entries, emptyText, limit = 3) {
  target.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement('p'); empty.className = 'muted-empty'; empty.textContent = emptyText; target.append(empty); return;
  }
  const list = document.createElement('ol');
  entries.slice(0, limit).forEach((entry) => {
    const item = document.createElement('li'); item.textContent = entry; list.append(item);
  });
  target.append(list);
}

function renderAdminAnalytics() {
  const savedBooks = books.map((book) => ({
    book,
    count: Math.max(readerAnalytics.saved[book.id] || 0, Object.hasOwn(shelf, book.id) ? 1 : 0)
  })).filter((entry) => entry.count > 0).sort((a, b) => b.count - a.count || a.book.title.localeCompare(b.book.title));
  const saved = savedBooks.map(({ book, count }) => `${book.title} · ${count} ${count === 1 ? 'save' : 'saves'}`);
  renderInsightList(document.querySelector('#insight-most-saved'), saved, 'Saved titles will appear when a reader begins a shelf.');

  const finishedBooks = books.map((book) => ({
    book,
    count: Math.max(readerAnalytics.finished[book.id] || 0, Object.hasOwn(completedAt, book.id) || shelf[book.id] === 'complete' ? 1 : 0)
  })).filter((entry) => entry.count > 0).sort((a, b) => b.count - a.count || a.book.title.localeCompare(b.book.title));
  const finished = finishedBooks.map(({ book, count }) => `${book.title} · ${count} ${count === 1 ? 'finish' : 'finishes'}`);
  renderInsightList(document.querySelector('#insight-most-finished'), finished, 'Finished books will appear here when completion is recorded.');

  const moodCounts = new Map();
  savedBooks.forEach(({ book, count }) => {
    book.moods.forEach((mood) => moodCounts.set(mood, (moodCounts.get(mood) || 0) + count));
  });
  const popularMoods = [...moodCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([mood, count]) => `${mood} · ${count} ${count === 1 ? 'save' : 'saves'}`);
  renderInsightList(document.querySelector('#insight-popular-moods'), popularMoods, 'Reading moods will emerge as shelves take shape.');

  const activityItems = [
    ...readerAnalytics.activity.map((item) => ({ ...item })),
    ...sessions.map((item) => ({ id: item.id, type: 'session', bookId: item.bookId, date: item.date, minutes: item.minutes, pages: item.pages }))
  ].filter((item) => books.some((book) => book.id === item.bookId))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const activity = activityItems.map((item) => {
    const title = books.find((book) => book.id === item.bookId)?.title || 'A book';
    const date = readableDate(item.date, { month: 'short', day: 'numeric' });
    if (item.type === 'saved') return `${title} saved to a shelf · ${date}`;
    if (item.type === 'started') return `Started ${title} · ${date}`;
    if (item.type === 'finished') return `Finished ${title} · ${date}`;
    return `Read ${title} · ${item.minutes} min${item.pages ? ` · ${item.pages} pages` : ''} · ${date}`;
  });
  renderInsightList(document.querySelector('#insight-activity'), activity, 'Recent saves, finishes, and sessions will gather here.', 4);

  const accounts = readStorage(STORAGE.accounts, {});
  const readerCount = Array.isArray(accounts) ? accounts.length : Object.keys(accounts || {}).length;
  document.querySelector('#admin-reader-overview').textContent = `${readerCount} local ${readerCount === 1 ? 'reader account' : 'reader accounts'}`;
}

function renderEverything() {
  catalogIds = new Set(books.map((book) => book.id));
  renderCategoryFilters();
  renderMoodOptions();
  renderFeaturedBooks();
  renderBookShowcases();
  renderCuratedPicks();
  renderBookOfDay();
  renderShelf();
  renderMyReviews();
  renderTitleRequests();
  renderReaderProgress();
  renderContinueCard();
  renderRecentlyViewed();
  renderRecentlyFinished();
  renderRecentlyAdded();
  renderSuggestions();
  renderProgressFeatures();
  renderJournal();
  renderQuotes();
  renderTimeline();
  renderFollowedShelves();
  renderAdminReading();
  renderAdminCatalog();
  renderAdminCuration();
  renderAdminAnalytics();
  updateBookPreview();
}

let activeAdminPanel = 'catalog';
function setAdminPanel(panel) {
  activeAdminPanel = ['catalog', 'editor', 'curation', 'taxonomy', 'suggestions'].includes(panel) ? panel : 'catalog';
  document.querySelectorAll('#library [data-admin-panel]').forEach((section) => { section.hidden = section.dataset.adminPanel !== activeAdminPanel; });
  document.querySelectorAll('[data-admin-panel-button]').forEach((button) => {
    const selected = button.dataset.adminPanelButton === activeAdminPanel;
    button.setAttribute('aria-pressed', String(selected));
  });
  const context = document.querySelector('#admin-page-context');
  if (context && activeRole === 'admin' && activePage === 'manage') {
    const editorLabel = document.querySelector('#book-edit-id')?.value ? 'Edit book' : document.querySelector('#book-suggestion-id')?.value ? 'Convert suggestion' : 'Add book';
    const labels = { catalog: 'Catalog', curation: 'Featured & daily', taxonomy: 'Genres & moods', suggestions: 'Reader suggestions', editor: editorLabel };
    context.textContent = `Manage Books / ${labels[activeAdminPanel] || 'Catalog'}`;
  }
}

function prepareAdminWorkspace() {
  const dashboardTop = document.querySelector('.dashboard-top');
  const context = document.createElement('span');
  context.id = 'admin-page-context';
  context.className = 'admin-page-context';
  context.textContent = 'Admin Home';
  dashboardTop.insertBefore(context, document.querySelector('#logout'));

  const welcome = document.querySelector('.welcome-row[data-admin-view="home"]');
  welcome.querySelector('.eyebrow').textContent = 'A QUIET VIEW OF THE LIBRARY';
  welcome.querySelector('h1').firstChild.textContent = 'Admin Home';
  document.querySelector('#member-name').hidden = true;
  welcome.querySelector('p:not(.eyebrow)').textContent = 'A private overview of this browser’s catalog and reader activity.';
  const oldReaderDashboard = document.querySelector('.dashboard-grid[data-admin-view="home"]');
  oldReaderDashboard.dataset.adminView = 'legacy-reader-dashboard';
  oldReaderDashboard.hidden = true;

  const stats = document.querySelector('.admin-dashboard .stats');
  const changeCount = document.querySelector('#custom-book-count');
  changeCount.id = 'admin-recent-change-count';
  changeCount.closest('article').querySelector('span').textContent = 'Recent catalog changes';
  changeCount.closest('article').querySelector('small').textContent = 'In the past seven days';
  const pendingCard = document.createElement('article');
  pendingCard.innerHTML = '<span>Pending suggestions</span><b id="admin-pending-count">0</b><small>Awaiting a decision</small>';
  stats.insertBefore(pendingCard, stats.children[1]);

  const privacyNote = document.createElement('p');
  privacyNote.className = 'admin-local-note';
  privacyNote.textContent = 'Private local demo data — this dashboard reflects activity stored in this browser and is not a secure multi-user admin service.';
  stats.after(privacyNote);
  const changesPanel = document.createElement('section');
  changesPanel.className = 'admin-recent-changes';
  changesPanel.dataset.adminView = 'home';
  changesPanel.setAttribute('aria-labelledby', 'admin-recent-changes-title');
  changesPanel.innerHTML = '<div><p class="eyebrow">RECENT CATALOG CARE</p><h2 id="admin-recent-changes-title">Recent changes</h2></div><div id="admin-catalog-changes" aria-live="polite"></div><p class="muted-empty" id="admin-catalog-changes-empty">Catalog updates will gather here as you make them.</p>';
  document.querySelector('.admin-insights').after(changesPanel);

  const library = document.querySelector('#library');
  const tabs = document.createElement('nav');
  tabs.className = 'admin-section-tabs';
  tabs.setAttribute('aria-label', 'Manage Books sections');
  [['catalog', 'Books'], ['curation', 'Featured & daily'], ['taxonomy', 'Genres & moods'], ['suggestions', 'Reader suggestions']].forEach(([panel, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.adminPanelButton = panel;
    button.setAttribute('aria-pressed', String(panel === 'catalog'));
    button.textContent = label;
    tabs.append(button);
  });
  const intro = library.querySelector('.catalog-intro');
  intro.after(tabs);
  library.querySelector('.admin-curation').dataset.adminPanel = 'curation';
  library.querySelector('.admin-taxonomy').dataset.adminPanel = 'taxonomy';
  library.querySelector('.admin-title-requests').dataset.adminPanel = 'suggestions';
  library.querySelector('#book-form').dataset.adminPanel = 'editor';
  library.querySelector('.admin-catalog-controls').dataset.adminPanel = 'catalog';
  library.querySelector('#library-list').dataset.adminPanel = 'catalog';
  ['#no-results', '.reset-explainer', '#reset-demo-data'].forEach((selector) => { library.querySelector(selector).dataset.adminPanel = 'catalog'; });
  const add = document.createElement('button');
  add.type = 'button'; add.className = 'primary-action admin-add-book'; add.id = 'admin-add-book'; add.textContent = 'Add book';
  library.querySelector('.admin-catalog-controls').append(add);
  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-admin-panel-button]');
    if (button) setAdminPanel(button.dataset.adminPanelButton);
  });
  add.addEventListener('click', () => {
    resetBookForm();
    document.querySelector('#book-cancel').textContent = 'Cancel';
    document.querySelector('#book-cancel').hidden = false;
    setAdminPanel('editor');
    document.querySelector('#book-title').focus();
  });
  setAdminPanel('catalog');
}

prepareAdminWorkspace();
document.querySelector('#session-page-form').append(document.querySelector('#session-form'));
document.querySelector('#session-page-history').append(document.querySelector('#reader-progress .activity-history'));
renderEverything();
renderBookShowcases();
resetJournalForm();
document.querySelector('#session-date').value = dateKey();
document.querySelector('#quote-date').value = dateKey();
document.querySelector('#night-mode').checked = preferences.nightMode;
document.querySelector('#gentle-reminders').checked = preferences.reminders;
document.documentElement.classList.toggle('night-mode', preferences.nightMode);
document.querySelector('#reader-search').addEventListener('input', () => { currentPage = 1; updateFeaturedBooks(); });
document.querySelector('#reader-category-select').addEventListener('change', (event) => { activeCategory = event.target.value; currentPage = 1; updateFeaturedBooks(); });
document.querySelector('#reader-mood-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-mood-filter]');
  if (!button) return;
  const mood = button.dataset.moodFilter;
  if (activeMoods.has(mood)) activeMoods.delete(mood);
  else if (activeMoods.size < 5) activeMoods.add(mood);
  else { showToast('You can select up to five moods.', 'error'); return; }
  currentPage = 1;
  renderMoodOptions();
  updateFeaturedBooks();
});
document.querySelector('#mood-match-toggle').addEventListener('click', (event) => {
  const button = event.target.closest('[data-mood-match]');
  if (!button || button.dataset.moodMatch === moodMatchMode) return;
  moodMatchMode = button.dataset.moodMatch;
  currentPage = 1;
  renderMoodOptions();
  updateFeaturedBooks();
});
document.querySelector('#selected-moods').addEventListener('click', (event) => {
  const remove = event.target.closest('[data-remove-mood]');
  if (!remove) return;
  activeMoods.delete(remove.dataset.removeMood);
  currentPage = 1;
  renderMoodOptions();
  updateFeaturedBooks();
});
document.querySelector('#clear-moods').addEventListener('click', () => {
  activeMoods.clear();
  moodMatchMode = 'any';
  currentPage = 1;
  renderMoodOptions();
  updateFeaturedBooks();
});
document.querySelector('#reader-sort').addEventListener('change', () => { currentPage = 1; renderFeaturedBooks(); });
document.querySelector('#favorites-only').addEventListener('click', () => {
  if (activeRole !== 'reader') return;
  favoritesOnly = !favoritesOnly;
  currentPage = 1;
  updateFeaturedBooks();
});
function openFavoritesView() {
  if (activeRole !== 'reader') return;
  document.querySelector('#reader-search').value = '';
  document.querySelector('#reader-sort').value = 'featured';
  activeCategory = 'all';
  activeMoods.clear();
  moodMatchMode = 'any';
  favoritesOnly = true;
  currentPage = 1;
  renderCategoryFilters();
  renderMoodOptions();
  navigateTo('explore');
}
document.querySelector('#header-favorites').addEventListener('click', openFavoritesView);
document.querySelector('#profile-favorites').addEventListener('click', openFavoritesView);
document.querySelector('#header-log-session').addEventListener('click', () => {
  if (activeRole === 'reader') navigateTo('sessions');
});
function clearExploreFilters() {
  document.querySelector('#reader-search').value = '';
  document.querySelector('#reader-sort').value = 'featured';
  activeCategory = 'all';
  activeMoods.clear();
  moodMatchMode = 'any';
  favoritesOnly = false;
  currentPage = 1;
  renderCategoryFilters();
  renderMoodOptions();
  renderFeaturedBooks();
}
document.querySelector('#clear-discovery').addEventListener('click', clearExploreFilters);
document.querySelector('#clear-empty-filters').addEventListener('click', clearExploreFilters);
document.querySelector('#page-previous').addEventListener('click', () => { currentPage -= 1; updateFeaturedBooks(); });
document.querySelector('#page-next').addEventListener('click', () => { currentPage += 1; updateFeaturedBooks(); });
document.querySelector('#title-request-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (activeRole !== 'reader') return;
  const titleInput = document.querySelector('#request-title');
  const authorInput = document.querySelector('#request-author');
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  if (!title) { titleInput.focus(); return; }
  if (books.some((book) => book.title.toLocaleLowerCase() === title.toLocaleLowerCase())) {
    showToast('That title is already in the collection. Try its author or another search.', 'error');
    titleInput.focus();
    return;
  }
  if (titleRequests.some((request) => request.status === 'new' && request.title.toLocaleLowerCase() === title.toLocaleLowerCase() && request.author.toLocaleLowerCase() === author.toLocaleLowerCase())) {
    showToast('That title suggestion is already waiting for review.', 'error');
    return;
  }
  if (titleRequests.length >= 500) {
    showToast('This local suggestion list is full. Ask the library administrator to review it.', 'error');
    return;
  }
  titleRequests.unshift({ id: makeId('request'), title: title.slice(0, 120), author: author.slice(0, 100), status: 'new', createdAt: dateKey() });
  if (!persistPersonalData()) {
    titleRequests.shift();
    return;
  }
  event.currentTarget.reset();
  renderTitleRequests();
  showToast('Your title suggestion was added to this browser’s review queue.');
});

document.querySelector('#reader-title-requests').addEventListener('click', (event) => {
  const button = event.target.closest('[data-cancel-request]');
  if (!button || activeRole !== 'reader') return;
  const index = titleRequests.findIndex((request) => request.id === button.dataset.cancelRequest);
  if (index < 0) return;
  const [removed] = titleRequests.splice(index, 1);
  if (!persistPersonalData()) { titleRequests.splice(index, 0, removed); return; }
  renderTitleRequests();
  showToast('Your title suggestion was removed.');
});

document.querySelector('#featured-grid').addEventListener('click', (event) => {
  const detailsButton = event.target.closest('[data-details]');
  if (detailsButton) {
    const book = books.find((item) => item.id === detailsButton.dataset.details);
    if (!book) return;
    showBookDetails(book);
    return;
  }
  const favoriteButton = event.target.closest('[data-favorite]');
  if (favoriteButton) {
    if (activeRole !== 'reader') return;
    const id = favoriteButton.dataset.favorite;
    if (Object.hasOwn(favorites, id)) delete favorites[id];
    else favorites[id] = true;
    persistFavorites();
    renderFeaturedBooks();
    renderBookOfDay();
    showToast(Object.hasOwn(favorites, id) ? 'Added to your favorites.' : 'Removed from your favorites.');
    return;
  }
  const saveButton = event.target.closest('[data-save]');
  if (!saveButton) return;
  toggleShelfBook(saveButton.dataset.save);
});

document.querySelector('#saved-grid').addEventListener('change', (event) => {
  const note = event.target.closest('[data-book-note]');
  if (note) {
    notes[note.dataset.bookNote] = note.value.trim().slice(0, 240);
    persistNotes();
    showToast('Your shelf note has been saved.');
    return;
  }
  const collectionSelect = event.target.closest('[data-book-collection]');
  if (collectionSelect) {
    collections.forEach((collection) => { collection.books = collection.books.filter((id) => id !== collectionSelect.dataset.bookCollection); });
    const selected = collections.find((collection) => collection.id === collectionSelect.value);
    if (selected) selected.books.push(collectionSelect.dataset.bookCollection);
    persistPersonalData();
    renderCollections();
    showToast(selected ? `Added to ${selected.name}.` : 'Removed from its collection.');
    return;
  }
  const select = event.target.closest('[data-shelf-status]');
  if (!select) return;
  const noteInput = document.querySelector(`[data-status-note="${select.dataset.shelfStatus}"]`);
  setBookStatus(select.dataset.shelfStatus, select.value, noteInput?.value || '');
  showToast('Reading status updated.');
});
document.querySelector('#saved-grid').addEventListener('click', (event) => {
  const detailsButton = event.target.closest('[data-saved-details]');
  if (detailsButton) {
    const book = books.find((item) => item.id === detailsButton.dataset.savedDetails);
    if (book) showBookDetails(book);
    return;
  }
  const button = event.target.closest('[data-remove-saved]');
  if (!button) return;
  const book = books.find((item) => item.id === button.dataset.removeSaved);
  if (!book) return;
  openDialog(`Remove ${book.title} from your shelf?`, 'This also clears its progress, favorite, collection assignment, shelf note, and status notes in this browser. Journal entries stay in place.', {
    confirmLabel: 'Remove book',
    action: () => {
      delete shelf[book.id];
      delete progress[book.id];
      delete lastPages[book.id];
      delete favorites[book.id];
      delete notes[book.id];
      delete statusNotes[book.id];
      collections.forEach((collection) => { collection.books = collection.books.filter((id) => id !== book.id); });
      persistPersonalData();
      renderEverything();
      showToast(`${book.title} was removed from your shelf.`);
    }
  });
});

document.querySelector('#shelf-search').addEventListener('input', renderShelf);

document.querySelector('#collection-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#collection-name');
  const name = input.value.trim();
  if (!name) return;
  if (collections.some((collection) => collection.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    showToast('A collection with that name already exists.', 'error');
    input.focus();
    return;
  }
  if (collections.length >= 30) {
    showToast('You can keep up to 30 collections in this reading room.', 'error');
    return;
  }
  collections.push({ id: makeId('collection'), name: name.slice(0, 48), books: [], color: 'sage', isPublic: false });
  input.value = '';
  persistPersonalData();
  renderEverything();
  showToast(`${name} collection created.`);
});

document.querySelector('#collections-list').addEventListener('change', (event) => {
  const theme = event.target.closest('[data-collection-theme]');
  const collection = collections.find((item) => item.id === theme?.dataset.collectionTheme);
  if (!collection) return;
  if (theme) collection.color = theme.value;
  persistPersonalData(); renderCollections();
  showToast('Collection cover tone updated.');
});

document.querySelector('#collections-list').addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view-collection]');
  if (viewButton) {
    activeCollectionFilter = viewButton.dataset.viewCollection;
    renderShelf();
    document.querySelector('#saved-grid').scrollIntoView({ block: 'start', behavior: 'smooth' });
    return;
  }
  const publicButton = event.target.closest('[data-toggle-collection-public]');
  if (publicButton) {
    const collection = collections.find((item) => item.id === publicButton.dataset.toggleCollectionPublic);
    if (!collection) return;
    collection.isPublic = !collection.isPublic;
    persistPersonalData();
    renderCollections();
    showToast(collection.isPublic ? 'This collection can now be included in your shared shelf.' : 'This collection is private again.');
    return;
  }
  const moveButton = event.target.closest('[data-move-collection-book]');
  if (moveButton) {
    const card = moveButton.closest('[data-collection-id]');
    const collection = collections.find((item) => item.id === card?.dataset.collectionId);
    const index = collection?.books.indexOf(moveButton.dataset.collectionBook) ?? -1;
    if (index < 0) return;
    const target = moveButton.dataset.moveCollectionBook === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= collection.books.length) return;
    [collection.books[index], collection.books[target]] = [collection.books[target], collection.books[index]];
    persistPersonalData(); renderCollections(); return;
  }
  const renameButton = event.target.closest('[data-rename-collection]');
  if (renameButton) {
    const collection = collections.find((item) => item.id === renameButton.dataset.renameCollection);
    if (!collection) return;
    openDialog('Rename collection', 'Choose a short name that will feel at home on your shelf.', {
      confirmLabel: 'Save name',
      input: { label: 'Collection name', value: collection.name, maxLength: 48 },
      action: () => {
        const input = document.querySelector('#dialog-input');
        const name = input.value.trim();
        if (!name) { showToast('A collection name is required.', 'error'); return; }
        if (collections.some((item) => item.id !== collection.id && item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
          showToast('A collection with that name already exists.', 'error');
          return;
        }
        collection.name = name.slice(0, 48);
        persistPersonalData();
        renderEverything();
        showToast('Collection renamed.');
      }
    });
    return;
  }
  const removeButton = event.target.closest('[data-delete-collection]');
  if (!removeButton) return;
  const collection = collections.find((item) => item.id === removeButton.dataset.deleteCollection);
  if (!collection) return;
  openDialog(`Delete ${collection.name}?`, 'Books will remain on your shelf, but they will no longer belong to this collection.', {
    confirmLabel: 'Delete collection',
    action: () => {
      collections = collections.filter((item) => item.id !== collection.id);
      quotes = quotes.map((item) => item.collectionId === collection.id ? { ...item, collectionId: '' } : item);
      persistPersonalData();
      renderEverything();
      showToast(`${collection.name} collection deleted.`);
    }
  });
});

document.querySelector('#clear-collection-view').addEventListener('click', () => {
  activeCollectionFilter = 'all';
  renderShelf();
});

document.querySelector('#reader-progress-grid').addEventListener('input', (event) => {
  const slider = event.target.closest('[data-progress-for]');
  if (!slider) return;
  const id = slider.dataset.progressFor;
  const value = Number(slider.value);
  progress[id] = value;
  const progressBook = books.find((book) => book.id === id);
  if (progressBook?.pages) {
    lastPages[id] = Math.round(value * Number(progressBook.pages) / 100);
    const pageInput = slider.closest('.reader-progress-card').querySelector('[data-progress-page]');
    if (pageInput) pageInput.value = String(lastPages[id] || '');
  }
  persistProgress();
  writeStorage(STORAGE.pageProgress, lastPages);
  const progressCard = slider.closest('.reader-progress-card');
  progressCard.querySelector('[data-progress-output]').textContent = `${value}%`;
  progressCard.querySelector('[data-progress-fill]').style.width = `${value}%`;
  document.querySelector('#continue-percent').textContent = `${value}% complete`;
  document.querySelector('#continue-progress-bar').style.width = `${value}%`;
  const adminRow = [...document.querySelectorAll('#admin-reading-list article')].find((item) => item.querySelector('b')?.textContent === books.find((book) => book.id === id)?.title);
  if (adminRow) adminRow.querySelector('small').textContent = `${books.find((book) => book.id === id).author} · ${value}% complete`;
  if (value === 100) {
    setBookStatus(id, 'complete', slider.closest('.reader-progress-card').querySelector('[data-progress-status-note]')?.value || '');
    showToast('Book marked finished.');
  }
});
document.querySelector('#reader-progress-grid').addEventListener('change', (event) => {
  const pageInput = event.target.closest('[data-progress-page]');
  if (pageInput) {
    const id = pageInput.dataset.progressPage; const book = books.find((item) => item.id === id);
    const page = pageInput.value ? Number(pageInput.value) : 0;
    if (pageInput.value && (!Number.isInteger(page) || page < 1 || page > Number(book?.pages || 10000))) { showToast('Enter a valid page number.', 'error'); return; }
    if (page) lastPages[id] = page; else delete lastPages[id];
    if (book?.pages && page) {
      progress[id] = Math.min(100, Math.round(page / Number(book.pages) * 100));
      if (progress[id] >= 100) { setBookStatus(id, 'complete', pageInput.closest('.reader-progress-card').querySelector('[data-progress-status-note]')?.value || ''); showToast('Book marked finished.'); return; }
    }
    persistPersonalData(); renderEverything(); showToast(page ? `Last page updated to ${page}.` : 'Last page cleared.'); return;
  }
  const slider = event.target.closest('[data-progress-for]');
  if (slider && Number(slider.value) < 100) showToast('Reading progress updated.');
});

document.querySelector('.reader-highlights').addEventListener('click', (event) => {
  const details = event.target.closest('[data-open-book]');
  if (details) {
    const book = books.find((item) => item.id === details.dataset.openBook);
    if (book) showBookDetails(book);
    return;
  }
  const save = event.target.closest('[data-quick-save]');
  if (save) toggleShelfBook(save.dataset.quickSave);
});

document.querySelector('.reader-picks').addEventListener('click', (event) => {
  const details = event.target.closest('[data-open-book]');
  if (details) {
    const book = books.find((item) => item.id === details.dataset.openBook);
    if (book) showBookDetails(book);
    return;
  }
  const save = event.target.closest('[data-quick-save]');
  if (save) toggleShelfBook(save.dataset.quickSave);
});

document.querySelector('#dialog-book-actions').addEventListener('click', (event) => {
  const save = event.target.closest('[data-dialog-save]');
  if (save && activeRole === 'guest') { dialog.close(); navigateTo('login'); return; }
  if (activeRole !== 'reader') return;
  if (save) {
    const book = books.find((item) => item.id === save.dataset.dialogSave);
    if (!book) return;
    if (!Object.hasOwn(shelf, book.id)) {
      toggleShelfBook(book.id);
      showBookDetails(book);
    } else {
      dialog.close();
      navigateTo('library');
      showToast(`${book.title} is already on your shelf.`);
    }
  }
});

document.querySelector('#goal-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const target = Number(document.querySelector('#goal-target').value);
  if (!Number.isInteger(target) || target < 1 || target > 365) {
    showToast('Choose a yearly goal from 1 to 365 books.', 'error');
    return;
  }
  readingGoal = target;
  goalPeriod = document.querySelector('#goal-period').value;
  persistPersonalData();
  renderProgressFeatures();
  showToast('Your reading intention has been saved.');
});

document.querySelector('#goal-period').addEventListener('change', (event) => {
  goalPeriod = event.target.value;
  persistPersonalData();
  renderProgressFeatures();
});

document.querySelector('#calendar-previous').addEventListener('click', () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
  renderReadingCalendar();
});
document.querySelector('#calendar-next').addEventListener('click', () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
  renderReadingCalendar();
});

document.querySelector('#session-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const bookId = document.querySelector('#session-book').value;
  const date = document.querySelector('#session-date').value;
  const minutes = Number(document.querySelector('#session-minutes').value);
  const pagesInput = document.querySelector('#session-pages').value;
  const pages = pagesInput ? Number(pagesInput) : 0;
  if (!catalogIds.has(bookId) || !Object.hasOwn(shelf, bookId) || !isDateKey(date) || date > dateKey() || !Number.isInteger(minutes) || minutes < 1 || minutes > 1440 || (pagesInput && (!Number.isInteger(pages) || pages < 1 || pages > 10000))) {
    showToast('Check the book, date, minutes, and pages before saving.', 'error');
    return;
  }
  sessions.push({ id: makeId('session'), bookId, date, minutes, pages, reflection: document.querySelector('#session-reflection').value.trim().slice(0, 240) });
  if (pages && date === dateKey()) {
    const book = books.find((item) => item.id === bookId);
    const startPage = lastPages[bookId] || (book?.pages ? Math.round((progress[bookId] || 0) * Number(book.pages) / 100) : 0);
    lastPages[bookId] = Math.min(Number(book?.pages || 10000), startPage + pages);
    if (book?.pages) progress[bookId] = Math.min(99, Math.round(lastPages[bookId] / Number(book.pages) * 100));
  }
  const saved = persistPersonalData();
  if (!saved) return;
  document.querySelector('#session-form').reset();
  document.querySelector('#session-date').value = dateKey();
  renderEverything();
  showToast('Reading session saved.');
});

document.querySelector('#session-history').addEventListener('click', (event) => {
  const remove = event.target.closest('[data-delete-session]');
  if (!remove) return;
  const session = sessions.find((item) => item.id === remove.dataset.deleteSession);
  if (!session) return;
  const book = books.find((item) => item.id === session.bookId);
  openDialog('Remove this reading session?', 'This removes the session from your reading history and calendar.', {
    confirmLabel: 'Remove session',
    action: () => {
      sessions = sessions.filter((item) => item.id !== session.id);
      persistPersonalData();
      renderEverything();
      showToast(`Reading session${book ? ` for ${book.title}` : ''} removed.`);
    }
  });
});

function resetJournalForm() {
  document.querySelector('#journal-form').reset();
  document.querySelector('#journal-entry-id').value = '';
  document.querySelector('#journal-entry-date').value = dateKey();
  document.querySelector('#journal-prompt-text').hidden = true;
  document.querySelector('#journal-form-title').textContent = 'Write a new entry';
  document.querySelector('#journal-form-eyebrow').textContent = 'A FRESH PAGE';
  document.querySelector('#journal-submit').textContent = 'Save journal entry';
  document.querySelector('#journal-cancel').hidden = true;
}

document.querySelector('#journal-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const id = document.querySelector('#journal-entry-id').value;
  const date = document.querySelector('#journal-entry-date').value;
  const title = document.querySelector('#journal-entry-title').value.trim();
  const bookId = document.querySelector('#journal-entry-book').value;
  const quote = document.querySelector('#journal-entry-quote').value.trim();
  const body = document.querySelector('#journal-entry-body').value.trim();
  if (!isDateKey(date) || date > dateKey() || !title || !body || (bookId && !catalogIds.has(bookId))) {
    showToast('Add a title, reflection, and valid date before saving.', 'error');
    return;
  }
  const pageInput = document.querySelector('#journal-entry-page').value;
  const page = pageInput ? Number(pageInput) : 0;
  if (pageInput && (!Number.isInteger(page) || page < 1 || page > 10000)) { showToast('Choose a valid page number.', 'error'); return; }
  const entry = { id: id || makeId('journal'), date, title: title.slice(0, 100), bookId, quote: quote.slice(0, 400), page, chapter: document.querySelector('#journal-entry-chapter').value.trim().slice(0, 80), mood: document.querySelector('#journal-entry-mood').value.trim().slice(0, 40), body: body.slice(0, 2000) };
  const wasNew = !id;
  if (wasNew) journal.push(entry);
  else journal = journal.map((item) => item.id === id ? entry : item);
  if (!persistPersonalData()) return;
  resetJournalForm();
  renderEverything();
  showToast(wasNew ? 'Journal entry saved.' : 'Journal entry updated.');
});

document.querySelector('#journal-cancel').addEventListener('click', resetJournalForm);
document.querySelector('#journal-prompt').addEventListener('click', () => {
  const prompts = [
    'What did this book help you notice today?',
    'Which image or idea followed you after you stopped reading?',
    'Did a character or passage change how you saw something familiar?',
    'Where did you pause, and what made you stay there?',
    'What would you like to carry from these pages into tomorrow?'
  ];
  const prompt = document.querySelector('#journal-prompt-text');
  prompt.textContent = prompts[Math.floor(Math.random() * prompts.length)]; prompt.hidden = false;
});

document.querySelector('#quote-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = document.querySelector('#quote-text').value.trim();
  const bookId = document.querySelector('#quote-book').value;
  const date = document.querySelector('#quote-date').value;
  const pageInput = document.querySelector('#quote-page').value;
  const page = pageInput ? Number(pageInput) : 0;
  if (!text || text.length > 1000 || !catalogIds.has(bookId) || !isDateKey(date) || date > dateKey() || (pageInput && (!Number.isInteger(page) || page < 1 || page > 10000))) {
    showToast('Check the passage, book, date, and page before saving.', 'error'); return;
  }
  quotes.push({ id: makeId('quote'), text, bookId, date, page, chapter: document.querySelector('#quote-chapter').value.trim().slice(0, 80), collectionId: document.querySelector('#quote-collection').value, journalId: document.querySelector('#quote-journal').value });
  if (!persistPersonalData()) return;
  document.querySelector('#quote-form').reset(); document.querySelector('#quote-date').value = dateKey();
  renderQuotes(); showToast('Passage saved to your commonplace book.');
});

['#quote-filter-book', '#quote-filter-collection'].forEach((selector) => document.querySelector(selector).addEventListener('change', renderQuotes));
document.querySelector('#quote-filter-search').addEventListener('input', renderQuotes);
document.querySelector('#quotes-list').addEventListener('click', (event) => {
  const remove = event.target.closest('[data-delete-quote]');
  if (remove) {
    const quote = quotes.find((item) => item.id === remove.dataset.deleteQuote);
    if (!quote) return;
    openDialog('Remove this saved passage?', 'It will be taken out of your Quotes view.', { confirmLabel: 'Remove passage', action: () => { quotes = quotes.filter((item) => item.id !== quote.id); persistPersonalData(); renderQuotes(); showToast('Passage removed.'); } });
    return;
  }
  const open = event.target.closest('[data-open-journal-quote]');
  if (!open) return;
  const entry = journal.find((item) => item.id === open.dataset.openJournalQuote);
  if (entry) { navigateTo('journal'); window.setTimeout(() => document.querySelector(`[data-edit-journal="${entry.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80); }
});
document.querySelector('#timeline-year').addEventListener('change', renderTimeline);
document.querySelector('#timeline-mood').addEventListener('change', renderTimeline);

document.querySelector('#journal-entries').addEventListener('click', (event) => {
  const share = event.target.closest('[data-share-journal]');
  if (share) {
    const entry = journal.find((item) => item.id === share.dataset.shareJournal);
    if (entry) downloadShareCard(entry.title, entry.quote || entry.body, [books.find((book) => book.id === entry.bookId)?.title, readableDate(entry.date)].filter(Boolean).join(' · '));
    return;
  }
  const edit = event.target.closest('[data-edit-journal]');
  if (edit) {
    const entry = journal.find((item) => item.id === edit.dataset.editJournal);
    if (!entry) return;
    document.querySelector('#journal-entry-id').value = entry.id;
    document.querySelector('#journal-entry-date').value = entry.date;
    document.querySelector('#journal-entry-title').value = entry.title;
    document.querySelector('#journal-entry-book').value = entry.bookId;
    document.querySelector('#journal-entry-quote').value = entry.quote;
    document.querySelector('#journal-entry-page').value = entry.page || '';
    document.querySelector('#journal-entry-chapter').value = entry.chapter || '';
    document.querySelector('#journal-entry-mood').value = entry.mood || '';
    document.querySelector('#journal-entry-body').value = entry.body;
    document.querySelector('#journal-form-title').textContent = `Edit “${entry.title}”`;
    document.querySelector('#journal-form-eyebrow').textContent = 'TURN BACK A PAGE';
    document.querySelector('#journal-submit').textContent = 'Save changes';
    document.querySelector('#journal-cancel').hidden = false;
    document.querySelector('#journal-form-title').scrollIntoView({ block: 'center', behavior: 'smooth' });
    document.querySelector('#journal-entry-title').focus();
    return;
  }
  const remove = event.target.closest('[data-delete-journal]');
  if (!remove) return;
  const entry = journal.find((item) => item.id === remove.dataset.deleteJournal);
  if (!entry) return;
  openDialog(`Delete “${entry.title}”?`, 'This removes the journal entry from this browser.', {
    confirmLabel: 'Delete entry',
    action: () => {
      journal = journal.filter((item) => item.id !== entry.id);
      quotes = quotes.map((item) => item.journalId === entry.id ? { ...item, journalId: '' } : item);
      persistPersonalData();
      renderEverything();
      showToast('Journal entry deleted.');
    }
  });
});

function exportReaderData() {
  const backup = {
    app: 'Read With Me',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: { shelf, progress, pageProgress: lastPages, favorites, notes, collections, goal: readingGoal, goalPeriod, sessions, journal, quotes, statusNotes, preferences, followedShelves, recentlyViewed, completedAt, reviews, titleRequests }
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `read-with-me-backup-${dateKey()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Your reading data backup is ready.');
}

function downloadFile(name, content, type) {
  const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const link = document.createElement('a');
  link.href = url; link.download = name; document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportMarkdown() {
  const lines = ['# My Reading Room', '', '## My shelf', ''];
  books.filter((book) => Object.hasOwn(shelf, book.id)).forEach((book) => {
    const status = { want: 'Want to read', reading: 'Currently reading', complete: 'Finished', abandoned: 'Abandoned' }[shelf[book.id]];
    lines.push(`### ${book.title}`, `By ${book.author} · ${status}`, '');
    if (notes[book.id]) lines.push(`> ${notes[book.id]}`, '');
    if (reviews[book.id]?.text) lines.push(reviews[book.id].text, '');
  });
  lines.push('## Reading journal', '');
  [...journal].sort((a, b) => b.date.localeCompare(a.date)).forEach((entry) => {
    lines.push(`### ${entry.title} — ${readableDate(entry.date)}`, '');
    if (entry.bookId) lines.push(`_With ${books.find((book) => book.id === entry.bookId)?.title || 'a book'}_`, '');
    if (entry.quote) lines.push(`> ${entry.quote}`, '');
    lines.push(entry.body, '');
  });
  downloadFile(`reading-room-${dateKey()}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
  showToast('Your shelf and journal are ready as Markdown.');
}

function printPages() {
  const escape = (value) => String(value || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const entryMarkup = [...journal].sort((a, b) => b.date.localeCompare(a.date)).map((entry) => `<article><small>${escape(readableDate(entry.date))}</small><h2>${escape(entry.title)}</h2>${entry.quote ? `<blockquote>${escape(entry.quote)}</blockquote>` : ''}<p>${escape(entry.body)}</p></article>`).join('');
  const blankPages = Array.from({ length: 3 }, (_, index) => `<section class="blank"><h2>A page for reading</h2><p>Date ____________________ &nbsp;&nbsp; Book ____________________</p><p>What stayed with me?</p><div></div><p>A line to keep</p><div></div></section>`).join('');
  const printWindow = window.open('', '_blank', 'width=850,height=700');
  if (!printWindow) { showToast('Allow a new window to print your journal pages.', 'error'); return; }
  printWindow.document.write(`<!doctype html><html><head><title>Reading Room journal</title><style>body{font:16px Georgia,serif;color:#40382f;max-width:720px;margin:48px auto;line-height:1.7}h1{font-size:32px}article,.blank{break-inside:avoid;border-top:1px solid #cbbba2;padding:24px 0}blockquote{font-style:italic;color:#765a46}.blank{break-before:page;min-height:850px}.blank div{height:220px;border-bottom:1px solid #d9cdbb}@media print{body{margin:0 auto}}</style></head><body><h1>My Reading Room</h1><p>Journal pages, kept close.</p>${entryMarkup}${blankPages}<script>window.onload=()=>window.print()<\/script></body></html>`);
  printWindow.document.close();
}

function printReadingRoom() {
  const escape = (value) => String(value || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const shelfMarkup = books.filter((book) => Object.hasOwn(shelf, book.id)).map((book) => {
    const status = { want: 'Want to read', reading: 'Currently reading', complete: 'Finished', abandoned: 'Abandoned' }[shelf[book.id]];
    const review = reviews[book.id]?.text ? `<blockquote>${escape(reviews[book.id].text)}</blockquote>` : '';
    return `<article><h2>${escape(book.title)}</h2><small>${escape(book.author)} · ${status}</small>${notes[book.id] ? `<p>${escape(notes[book.id])}</p>` : ''}${review}</article>`;
  }).join('');
  const journalMarkup = [...journal].sort((a, b) => b.date.localeCompare(a.date)).map((entry) => `<article><small>${escape(readableDate(entry.date))}</small><h2>${escape(entry.title)}</h2>${entry.quote ? `<blockquote>${escape(entry.quote)}</blockquote>` : ''}<p>${escape(entry.body)}</p></article>`).join('');
  const printWindow = window.open('', '_blank', 'width=850,height=700');
  if (!printWindow) { showToast('Allow a new window to save your Reading Room as a PDF.', 'error'); return; }
  printWindow.document.write(`<!doctype html><html><head><title>My Reading Room</title><style>body{font:16px Georgia,serif;color:#40382f;max-width:720px;margin:48px auto;line-height:1.7}h1{font-size:32px}h2{font-size:20px;margin-bottom:3px}article{break-inside:avoid;border-top:1px solid #cbbba2;padding:18px 0}small{color:#817465}blockquote{font-style:italic;color:#765a46}section{break-before:page}@media print{body{margin:0 auto}}</style></head><body><h1>My Reading Room</h1><p>${escape(activeAccountName || 'A reader')} · ${dateKey()}</p><h2>My shelf</h2>${shelfMarkup || '<p>No books saved yet.</p>'}<section><h1>Reading journal</h1>${journalMarkup || '<p>No journal pages yet.</p>'}</section><script>window.onload=()=>window.print()<\/script></body></html>`);
  printWindow.document.close();
}

function parseCsv(text) {
  const rows = []; let row = []; let field = ''; let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted && char === '"' && text[index + 1] === '"') { field += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === ',' && !quoted) { row.push(field); field = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[index + 1] === '\n') index += 1;
      row.push(field); if (row.some((value) => value.trim())) rows.push(row); row = []; field = '';
    } else field += char;
  }
  row.push(field); if (row.some((value) => value.trim())) rows.push(row);
  return rows;
}

async function importGoodreadsCsv(file) {
  if (!file || file.size > 8_000_000) throw new Error('Choose a Goodreads CSV smaller than 8 MB.');
  const rows = parseCsv(await file.text());
  if (rows.length < 2) throw new Error('This CSV does not contain any book rows.');
  const headers = rows.shift().map((value) => value.replace(/^\uFEFF/, '').trim().toLocaleLowerCase());
  const col = (name) => headers.indexOf(name.toLocaleLowerCase());
  if (col('title') < 0 || col('author') < 0) throw new Error('The CSV needs Title and Author columns.');
  let importedCount = 0;
  rows.forEach((values) => {
    const get = (name) => { const index = col(name); return index < 0 ? '' : String(values[index] || '').trim(); };
    const title = get('title'); const author = get('author'); if (!title || !author) return;
    let book = books.find((item) => item.title.toLocaleLowerCase() === title.toLocaleLowerCase() && item.author.toLocaleLowerCase() === author.toLocaleLowerCase());
    if (!book) {
      let id = slugify(`${title}-${author}`) || makeId('imported-book');
      while (catalogIds.has(id)) id = `${id}-imported`;
      book = normalizeBook({ id, title, author, category: 'Imported', categories: ['imported'], mood: 'A story to return to', description: 'Imported from a personal Goodreads reading list.', year: get('original publication year'), pages: get('number of pages'), custom: true });
      if (!book) return;
      books.push(book); catalogIds.add(book.id);
    }
    const statusValue = get('exclusive shelf').toLocaleLowerCase().replaceAll('_', '-').replaceAll(' ', '-');
    const status = ['currently-reading', 'reading'].includes(statusValue) ? 'reading' : statusValue === 'read' ? 'complete' : statusValue === 'abandoned' ? 'abandoned' : 'want';
    shelf[book.id] = status;
    if (status === 'complete') {
      progress[book.id] = 100;
      const rawDate = get('date read'); const parsed = rawDate ? new Date(rawDate) : new Date();
      completedAt[book.id] = !Number.isNaN(parsed.getTime()) && dateKey(parsed) <= dateKey() ? dateKey(parsed) : dateKey();
    } else if (status === 'reading') progress[book.id] = progress[book.id] || 0;
    const rating = Number(get('my rating'));
    const reviewText = get('my review');
    if (Number.isInteger(rating) && rating >= 1 && rating <= 5 || reviewText) reviews[book.id] = { rating: Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : 0, text: reviewText.slice(0, 1000), updatedAt: dateKey() };
    importedCount += 1;
  });
  if (!importedCount) throw new Error('No usable book rows were found in this CSV.');
  persistBooks(); persistPersonalData(); renderEverything();
  showToast(`${importedCount} Goodreads ${importedCount === 1 ? 'book was' : 'books were'} brought onto your shelf.`);
}

function exportPublicShelves() {
  const shared = collections.filter((item) => item.isPublic).map((collection) => ({
    name: collection.name, color: collection.color,
    books: collection.books.map((id) => books.find((book) => book.id === id)).filter(Boolean).map((book) => ({ title: book.title, author: book.author, mood: book.mood }))
  }));
  if (!shared.length) { showToast('Mark a collection shareable before exporting a shelf.', 'error'); return; }
  downloadFile(`reading-room-shelf-${dateKey()}.json`, JSON.stringify({ app: 'Read With Me Public Shelves', schemaVersion: 1, name: activeAccountName || 'A reader', collections: shared }, null, 2), 'application/json');
  showToast('Your selected public shelves are ready to share.');
}

async function followSharedShelf(file) {
  if (!file || file.size > 2_000_000) throw new Error('Choose a shared shelf file smaller than 2 MB.');
  const data = JSON.parse(await file.text());
  if (data?.app !== 'Read With Me Public Shelves' || data.schemaVersion !== 1 || !Array.isArray(data.collections)) throw new Error('This is not a Reading Room public shelf file.');
  const collections = data.collections.filter((item) => item && typeof item.name === 'string' && Array.isArray(item.books)).map((item) => ({
    name: item.name.slice(0, 48), color: ['sage', 'rose', 'blue', 'sand', 'lavender', 'clay', 'sea', 'olive', 'plum'].includes(item.color) ? item.color : 'sage', books: item.books.filter((book) => book && typeof book.title === 'string').slice(0, 100).map((book) => ({ title: book.title.slice(0, 120), author: String(book.author || '').slice(0, 100) }))
  }));
  if (!collections.length) throw new Error('The shared shelf has no collections.');
  followedShelves = [{ id: makeId('follow'), name: String(data.name || 'A reader').slice(0, 60), collections, books: collections.flatMap((item) => item.books) }, ...followedShelves].slice(0, 50);
  persistPersonalData(); renderFollowedShelves(); showToast('You are now keeping this shared shelf nearby.');
}

function normalizeBackup(backup) {
  if (!backup || backup.app !== 'Read With Me' || backup.schemaVersion !== 1 || !backup.data || typeof backup.data !== 'object') throw new Error('This is not a supported Read With Me backup.');
  const data = backup.data;
  const requireMap = (value, label) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`The ${label} data is not valid.`);
    return value;
  };
  const clean = { skippedReferences: 0 };
  const sourceReviews = data.reviews === undefined ? {} : requireMap(data.reviews, 'reviews');
  clean.reviews = {};
  for (const [id, item] of Object.entries(sourceReviews)) {
    if (!item || !Number.isInteger(Number(item.rating)) || Number(item.rating) < 0 || Number(item.rating) > 5
      || typeof item.text !== 'string' || item.text.length > 1000 || (item.updatedAt && (!isDateKey(item.updatedAt) || item.updatedAt > dateKey()))) {
      throw new Error('A book review is not valid.');
    }
    if (catalogIds.has(id)) {
      if (Number(item.rating) || item.text.trim()) clean.reviews[id] = { rating: Number(item.rating), text: item.text.trim(), updatedAt: isDateKey(item.updatedAt) ? item.updatedAt : dateKey() };
    } else clean.skippedReferences += 1;
  }
  const sourceRequests = data.titleRequests === undefined ? [] : data.titleRequests;
  if (!Array.isArray(sourceRequests) || sourceRequests.length > 500) throw new Error('The title suggestion list is not valid.');
  clean.titleRequests = sourceRequests.map((item) => {
    if (!item || typeof item.id !== 'string' || !item.id || typeof item.title !== 'string' || !item.title.trim() || item.title.length > 120
      || typeof item.author !== 'string' || item.author.length > 100 || !['new', 'approved', 'rejected', 'added', 'reviewed'].includes(item.status)
      || !isDateKey(item.createdAt) || item.createdAt > dateKey()) throw new Error('A title suggestion is not valid.');
    return { id: item.id, title: item.title.trim(), author: item.author.trim(), status: item.status === 'reviewed' ? 'approved' : item.status, createdAt: item.createdAt, addedBookId: catalogIds.has(item.addedBookId) ? item.addedBookId : '' };
  });
  clean.shelf = {};
  for (const [id, status] of Object.entries(requireMap(data.shelf, 'shelf'))) {
    if (!['reading', 'want', 'complete', 'abandoned'].includes(status)) throw new Error('A shelf status is not valid.');
    if (catalogIds.has(id)) clean.shelf[id] = status;
    else clean.skippedReferences += 1;
  }
  clean.progress = {};
  for (const [id, value] of Object.entries(requireMap(data.progress, 'progress'))) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric < 0 || numeric > 100) throw new Error('A reading progress value is outside 0–100.');
    if (catalogIds.has(id) && Object.hasOwn(clean.shelf, id)) {
      clean.progress[id] = numeric;
      if (numeric >= 100) clean.shelf[id] = 'complete';
      else if (numeric > 0 && clean.shelf[id] === 'want') clean.shelf[id] = 'reading';
    }
    else clean.skippedReferences += 1;
  }
  Object.entries(clean.shelf).forEach(([id, status]) => { if (status === 'complete') clean.progress[id] = 100; });
  clean.pageProgress = {};
  const sourcePageProgress = data.pageProgress === undefined ? {} : requireMap(data.pageProgress, 'page progress');
  for (const [id, value] of Object.entries(sourcePageProgress)) {
    if (!Number.isInteger(Number(value)) || Number(value) < 1 || Number(value) > 10000) throw new Error('A last page value is not valid.');
    if (catalogIds.has(id)) clean.pageProgress[id] = Number(value); else clean.skippedReferences += 1;
  }
  clean.favorites = {};
  for (const [id, value] of Object.entries(requireMap(data.favorites, 'favorites'))) {
    if (value !== true && value !== false) throw new Error('A favorite value is not valid.');
    if (value && catalogIds.has(id)) clean.favorites[id] = true;
    else if (value) clean.skippedReferences += 1;
  }
  clean.notes = {};
  for (const [id, value] of Object.entries(requireMap(data.notes, 'notes'))) {
    if (typeof value !== 'string' || value.length > 240) throw new Error('A shelf note is longer than 240 characters or is not text.');
    if (catalogIds.has(id) && Object.hasOwn(clean.shelf, id)) clean.notes[id] = value;
    else clean.skippedReferences += 1;
  }
  if (!Array.isArray(data.collections) || data.collections.length > 30) throw new Error('The collection list is not valid.');
  clean.collections = [];
  const collectionNames = new Set();
  const collectionIds = new Set();
  data.collections.forEach((item) => {
    const name = String(item?.name || '').trim();
    if (!item || typeof item.id !== 'string' || !item.id || !name || name.length > 48 || !Array.isArray(item.books)) throw new Error('A collection is not valid.');
    const normalizedName = name.toLocaleLowerCase();
    if (collectionNames.has(normalizedName) || collectionIds.has(item.id)) throw new Error('Collection names and IDs must be unique.');
    collectionNames.add(normalizedName);
    collectionIds.add(item.id);
    const validBooks = item.books.filter((id) => {
      if (catalogIds.has(id) && Object.hasOwn(clean.shelf, id)) return true;
      clean.skippedReferences += 1;
      return false;
    });
    clean.collections.push({ id: item.id, name, color: ['sage', 'rose', 'blue', 'sand', 'lavender', 'clay', 'sea', 'olive', 'plum'].includes(item.color) ? item.color : 'sage', isPublic: Boolean(item.isPublic), books: [...new Set(validBooks)] });
  });
  const goal = Number(data.goal);
  if (!Number.isInteger(goal) || goal < 1 || goal > 365) throw new Error('The yearly reading goal must be from 1 to 365.');
  clean.goal = goal;
  clean.goalPeriod = ['year', 'spring', 'summer', 'autumn', 'winter'].includes(data.goalPeriod) ? data.goalPeriod : 'year';
  clean.preferences = data.preferences && typeof data.preferences === 'object' && !Array.isArray(data.preferences)
    ? { nightMode: Boolean(data.preferences.nightMode), reminders: Boolean(data.preferences.reminders) } : { nightMode: false, reminders: false };
  clean.followedShelves = Array.isArray(data.followedShelves) ? data.followedShelves.filter((item) => item && typeof item.name === 'string' && Array.isArray(item.books)).slice(0, 50).map((item) => ({ ...item, id: String(item.id || makeId('follow')), name: item.name.slice(0, 60) })) : [];
  if (!Array.isArray(data.sessions) || data.sessions.length > 5000) throw new Error('The reading session list is not valid.');
  clean.sessions = data.sessions.filter((item) => {
    if (!item || !isDateKey(item.date) || item.date > dateKey() || !Number.isInteger(Number(item.minutes)) || Number(item.minutes) < 1 || Number(item.minutes) > 1440 || !Number.isInteger(Number(item.pages || 0)) || Number(item.pages || 0) < 0 || Number(item.pages || 0) > 10000 || String(item.reflection || '').length > 240) throw new Error('A reading session is not valid.');
    if (!catalogIds.has(item.bookId)) { clean.skippedReferences += 1; return false; }
    return true;
  }).map((item) => ({ id: String(item.id || makeId('session')), bookId: item.bookId, date: item.date, minutes: Number(item.minutes), pages: Number(item.pages || 0), reflection: String(item.reflection || '') }));
  if (!Array.isArray(data.journal) || data.journal.length > 5000) throw new Error('The journal list is not valid.');
  clean.journal = data.journal.map((item) => {
    if (!item || !isDateKey(item.date) || item.date > dateKey() || !String(item.title || '').trim() || String(item.title).length > 100 || !String(item.body || '').trim() || String(item.body).length > 2000 || String(item.quote || '').length > 400) throw new Error('A journal entry is not valid.');
    let bookId = item.bookId || '';
    if (bookId && !catalogIds.has(bookId)) { clean.skippedReferences += 1; bookId = ''; }
    return { id: String(item.id || makeId('journal')), date: item.date, title: String(item.title).trim(), bookId, quote: String(item.quote || ''), page: Number.isInteger(Number(item.page)) && Number(item.page) > 0 ? Number(item.page) : 0, chapter: String(item.chapter || '').slice(0, 80), mood: String(item.mood || '').slice(0, 40), body: String(item.body).trim() };
  });
  const sourceQuotes = data.quotes === undefined ? [] : data.quotes;
  if (!Array.isArray(sourceQuotes) || sourceQuotes.length > 10000) throw new Error('The saved passages list is not valid.');
  clean.quotes = sourceQuotes.filter((item) => {
    if (!item || typeof item.text !== 'string' || !item.text.trim() || item.text.length > 1000 || !isDateKey(item.date) || item.date > dateKey() || !Number.isInteger(Number(item.page || 0)) || Number(item.page || 0) < 0 || Number(item.page || 0) > 10000) throw new Error('A saved passage is not valid.');
    if (!catalogIds.has(item.bookId)) { clean.skippedReferences += 1; return false; }
    return true;
  }).map((item) => ({ id: String(item.id || makeId('quote')), text: item.text.trim(), bookId: item.bookId, date: item.date, page: Number(item.page || 0), chapter: String(item.chapter || '').slice(0, 80), collectionId: clean.collections.some((collection) => collection.id === item.collectionId) ? item.collectionId : '', journalId: clean.journal.some((entry) => entry.id === item.journalId) ? item.journalId : '' }));
  clean.statusNotes = {};
  const sourceStatusNotes = data.statusNotes === undefined ? {} : requireMap(data.statusNotes, 'status notes');
  for (const [id, entries] of Object.entries(sourceStatusNotes)) {
    if (!Array.isArray(entries)) throw new Error('A book status note list is not valid.');
    if (!catalogIds.has(id)) { clean.skippedReferences += entries.length; continue; }
    clean.statusNotes[id] = entries.filter((item) => item && ['reading', 'want', 'complete', 'abandoned'].includes(item.status) && isDateKey(item.date) && typeof item.note === 'string' && item.note.length <= 180).slice(-40);
  }
  if (!Array.isArray(data.recentlyViewed) || data.recentlyViewed.length > 8) throw new Error('The recently viewed list is not valid.');
  clean.recentlyViewed = data.recentlyViewed.filter((item) => {
    if (!item || !isDateKey(item.date) || item.date > dateKey() || typeof item.id !== 'string') throw new Error('A recently viewed record is not valid.');
    if (!catalogIds.has(item.id)) { clean.skippedReferences += 1; return false; }
    return true;
  }).filter((item, index, list) => list.findIndex((view) => view.id === item.id) === index);
  clean.completedAt = {};
  for (const [id, date] of Object.entries(requireMap(data.completedAt, 'completion history'))) {
    if (!isDateKey(date) || date > dateKey()) throw new Error('A book completion date is not valid.');
    if (catalogIds.has(id)) clean.completedAt[id] = date;
    else clean.skippedReferences += 1;
  }
  return clean;
}

document.querySelector('#export-data').addEventListener('click', exportReaderData);
document.querySelector('#export-markdown').addEventListener('click', exportMarkdown);
document.querySelector('#export-pdf').addEventListener('click', printReadingRoom);
document.querySelector('#print-journal').addEventListener('click', printPages);
document.querySelector('#goodreads-import').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; event.target.value = '';
  try { if (file) await importGoodreadsCsv(file); } catch (error) { showToast(error instanceof Error ? error.message : 'The Goodreads file could not be read.', 'error'); }
});
document.querySelector('#export-public-shelf').addEventListener('click', exportPublicShelves);
document.querySelector('#follow-shelf-import').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; event.target.value = '';
  try { if (file) await followSharedShelf(file); } catch (error) { showToast(error instanceof Error ? error.message : 'This shelf file could not be read.', 'error'); }
});
document.querySelector('#night-mode').addEventListener('change', (event) => {
  preferences.nightMode = event.target.checked; document.documentElement.classList.toggle('night-mode', preferences.nightMode);
  persistPersonalData(); showToast(preferences.nightMode ? 'Night mode is on.' : 'Night mode is off.');
});
document.querySelector('#gentle-reminders').addEventListener('change', (event) => {
  preferences.reminders = event.target.checked; persistPersonalData(); renderContinueCard();
  showToast(preferences.reminders ? 'Your page reminder will be here when you return.' : 'Page reminders are off.');
});
document.querySelector('#import-data').addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > 8_000_000) { showToast('Choose a backup smaller than 8 MB.', 'error'); return; }
  try {
    const imported = normalizeBackup(JSON.parse(await file.text()));
    const skipped = imported.skippedReferences;
    openDialog('Replace reading data?', `This backup contains a shelf, goals, collections, reading sessions, and journal entries. It will replace the current personal reading data.${skipped ? ` ${skipped} reference${skipped === 1 ? ' could not be matched' : 's could not be matched'} to this catalog and shelf and will be skipped.` : ''}`, {
      confirmLabel: 'Restore backup',
      action: () => {
        const previous = { shelf, progress, lastPages, favorites, notes, collections, readingGoal, goalPeriod, sessions, journal, quotes, statusNotes, preferences, followedShelves, recentlyViewed, completedAt, reviews, titleRequests };
        ({ shelf, progress, lastPages, favorites, notes, collections, readingGoal: readingGoal, goalPeriod, sessions, journal, quotes, statusNotes, preferences, followedShelves, recentlyViewed, completedAt, reviews, titleRequests } = {
          shelf: imported.shelf, progress: imported.progress, favorites: imported.favorites, notes: imported.notes,
          lastPages: imported.pageProgress,
          collections: imported.collections, readingGoal: imported.goal, goalPeriod: imported.goalPeriod, sessions: imported.sessions, journal: imported.journal,
          quotes: imported.quotes, statusNotes: imported.statusNotes, preferences: imported.preferences, followedShelves: imported.followedShelves,
          recentlyViewed: imported.recentlyViewed, completedAt: imported.completedAt,
          reviews: imported.reviews, titleRequests: imported.titleRequests
        });
        if (!persistPersonalData()) {
          ({ shelf, progress, lastPages, favorites, notes, collections, readingGoal, goalPeriod, sessions, journal, quotes, statusNotes, preferences, followedShelves, recentlyViewed, completedAt, reviews, titleRequests } = previous);
          persistPersonalData();
          renderEverything();
          return;
        }
        document.querySelector('#night-mode').checked = preferences.nightMode;
        document.querySelector('#gentle-reminders').checked = preferences.reminders;
        document.documentElement.classList.toggle('night-mode', preferences.nightMode);
        renderEverything();
        showToast('Reading data backup restored.');
      }
    });
  } catch (error) {
    showToast(error instanceof Error ? error.message : 'This backup could not be read.', 'error');
  }
});

document.querySelector('#reset-reader-data').addEventListener('click', () => {
  openDialog('Clear your personal reading data?', 'This removes your shelf, progress, favorites, notes, private reviews, title suggestions, collections, reading intentions, sessions, journal pages, saved passages, shared shelves, and reading history from this browser. The book catalog stays in place.', {
    confirmLabel: 'Clear reading data',
    action: () => {
      shelf = {};
      progress = {};
      lastPages = {};
      favorites = {};
      notes = {};
      collections = defaultCollections();
      readingGoal = 24;
      goalPeriod = 'year';
      sessions = [];
      journal = [];
      quotes = [];
      statusNotes = {};
      followedShelves = [];
      activeCollectionFilter = 'all';
      preferences = { nightMode: false, reminders: false };
      recentlyViewed = [];
      completedAt = {};
      reviews = {};
      titleRequests = [];
      readerAnalytics = { saved: {}, finished: {}, activity: [] };
      persistPersonalData();
      writeStorage(STORAGE.analytics, readerAnalytics);
      resetJournalForm();
      document.querySelector('#shelf-search').value = '';
      document.querySelector('#night-mode').checked = false;
      document.querySelector('#gentle-reminders').checked = false;
      document.documentElement.classList.remove('night-mode');
      renderEverything();
      showToast('Your personal reading data was cleared.');
    }
  });
});

function setNavigation(mode) {
  const siteHeader = document.querySelector('.site-header');
  siteHeader.classList.toggle('is-authenticated', mode !== 'login');
  headerLogin.hidden = mode !== 'login' || activePage === 'login';
  headerAccount.hidden = mode === 'login';
  document.querySelector('#account-settings-link').hidden = mode !== 'reader';
  document.querySelector('#header-favorites').hidden = mode !== 'reader';
  document.querySelector('#header-log-session').hidden = mode !== 'reader';
  headerAccountName.textContent = activeAccountName || (mode === 'admin' ? 'Admin' : 'Reader');
  headerAccountAvatar.textContent = (activeAccountName || (mode === 'admin' ? 'Admin' : 'Reader')).charAt(0).toLocaleUpperCase();
  if (mode === 'reader') {
    siteNav.innerHTML = '<a href="#page-home" data-page-link="home">Home</a><a href="#page-explore" data-page-link="explore">Explore</a><a href="#page-library" data-page-link="library">My Library</a><a href="#page-journal" data-page-link="journal">Journal & quotes</a><a href="#page-timeline" data-page-link="timeline">Timeline</a>';
    headerNote.href = '#page-explore';
  } else if (mode === 'admin') {
    siteNav.innerHTML = '<a href="#page-home" data-page-link="home">Admin Home</a><a href="#page-manage" data-page-link="manage">Manage Books</a>';
    headerNote.href = '#page-manage';
  } else {
    siteNav.innerHTML = loggedOutNav;
    headerNote.href = '#page-home';
  }
}

const readerPageNames = new Set(['home', 'explore', 'library', 'journal', 'quotes', 'timeline', 'sessions', 'settings']);
const validPageNames = new Set([...readerPageNames, 'about', 'contact', 'manage', 'login', 'register']);

function setLibraryTab(tab) {
  activeLibraryTab = ['progress', 'reviews'].includes(tab) ? tab : 'shelf';
  document.querySelectorAll('[data-library-panel]').forEach((panel) => { panel.hidden = panel.dataset.libraryPanel !== activeLibraryTab; });
  document.querySelectorAll('[data-library-tab]').forEach((button) => {
    const selected = button.dataset.libraryTab === activeLibraryTab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
}

document.querySelector('.library-tabs').addEventListener('click', (event) => {
  const button = event.target.closest('[data-library-tab]');
  if (button) setLibraryTab(button.dataset.libraryTab);
});

document.querySelector('.library-tabs').addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const tabs = [...document.querySelectorAll('[data-library-tab]')];
  const current = tabs.indexOf(document.activeElement);
  if (current < 0) return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
    : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].focus();
  setLibraryTab(tabs[next].dataset.libraryTab);
});

function setReaderView(page) {
  document.querySelectorAll('[data-reader-view]').forEach((section) => { section.hidden = section.dataset.readerView !== page; });
  document.querySelector('#reader-progress').hidden = page !== 'library' || activeLibraryTab !== 'progress';
  const favoritesFilter = document.querySelector('#favorites-only');
  favoritesFilter.hidden = activeRole !== 'reader';
  document.querySelector('#header-log-session').hidden = activeRole !== 'reader';
  if (activeRole !== 'reader') {
    favoritesOnly = false;
    favoritesFilter.setAttribute('aria-pressed', 'false');
    favoritesFilter.textContent = '♡ Favorites only';
  }
  readerHome.classList.toggle('is-public-explore', activeRole === 'guest' && page === 'explore');
  readerHome.dataset.page = page;
}

function renderPage(page, scroll = false) {
  if (!validPageNames.has(page)) page = 'home';
  if (['library', 'journal', 'quotes', 'timeline', 'sessions', 'settings'].includes(page) && activeRole !== 'reader') page = 'home';
  if (page === 'manage' && activeRole !== 'admin') page = 'home';
  if (['login', 'register'].includes(page) && activeRole !== 'guest') page = 'home';
  activePage = page;
  const publicHomeVisible = activeRole === 'guest' && page === 'home';
  publicHome.hidden = !publicHomeVisible;
  const readerVisible = page === 'explore' || (activeRole === 'reader' && readerPageNames.has(page));
  const adminVisible = activeRole === 'admin' && ['home', 'manage'].includes(page);
  loginScene.hidden = activeRole !== 'guest' || page !== 'login';
  registerScene.hidden = activeRole !== 'guest' || page !== 'register';
  readerHome.hidden = !readerVisible;
  dashboard.hidden = !adminVisible;
  document.querySelector('#about-page').hidden = page !== 'about';
  document.querySelector('#contact-page').hidden = page !== 'contact';
  if (readerVisible) {
    setReaderView(page);
    if (page === 'explore') renderFeaturedBooks();
    if (page === 'library') setLibraryTab(activeLibraryTab);
  }
  if (adminVisible) document.querySelectorAll('[data-admin-view]').forEach((section) => { section.hidden = section.dataset.adminView !== (page === 'manage' ? 'manage' : 'home'); });
  const adminContext = document.querySelector('#admin-page-context');
  if (adminContext && activeRole === 'admin') {
    const editorLabel = document.querySelector('#book-edit-id')?.value ? 'Edit book' : document.querySelector('#book-suggestion-id')?.value ? 'Convert suggestion' : 'Add book';
    const labels = { catalog: 'Catalog', curation: 'Featured & daily', taxonomy: 'Genres & moods', suggestions: 'Reader suggestions', editor: editorLabel };
    adminContext.textContent = page === 'manage' ? `Manage Books / ${labels[activeAdminPanel] || 'Catalog'}` : 'Admin Home';
  }
  setNavigation(activeRole === 'reader' ? 'reader' : activeRole === 'admin' ? 'admin' : 'login');
  headerAccount.open = false;
  siteNav.querySelectorAll('[data-page-link]').forEach((link) => {
    link.removeAttribute('aria-current');
    if (link.dataset.pageLink === page) link.setAttribute('aria-current', 'page');
  });
  headerLogin.removeAttribute('aria-current');
  if (page === 'login') headerLogin.setAttribute('aria-current', 'page');
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(page, { replace = false, updateHistory = true } = {}) {
  if (!validPageNames.has(page)) page = 'home';
  if (['library', 'journal', 'quotes', 'timeline', 'sessions', 'settings'].includes(page) && activeRole !== 'reader') page = 'home';
  if (page === 'manage' && activeRole !== 'admin') page = 'home';
  if (['login', 'register'].includes(page) && activeRole !== 'guest') page = 'home';
  if (updateHistory && window.location.hash !== `#page-${page}`) {
    const url = `${window.location.pathname}${window.location.search}#page-${page}`;
    window.history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  renderPage(page, true);
}

function pageFromLocation() {
  const page = window.location.hash.replace(/^#page-/, '');
  renderPage(validPageNames.has(page) ? page : 'home');
}

function displayNameFor(email) {
  const localPart = email.split('@')[0].split(/[._-]/).filter(Boolean)[0] || 'Reader';
  return localPart.charAt(0).toLocaleUpperCase() + localPart.slice(1);
}

function showReaderHome(email, name = displayNameFor(email)) {
  activeRole = 'reader';
  activeAccountName = name;
  activeAccountEmail = email;
  document.querySelector('#reader-name').textContent = name;
  document.querySelector('#reader-email').textContent = email;
  document.querySelector('#reader-avatar').textContent = name.charAt(0).toLocaleUpperCase();
  navigateTo('home', { replace: true });
}

function showAdminDashboard(email) {
  activeRole = 'admin';
  activeAccountName = 'Admin';
  activeAccountEmail = email;
  document.querySelector('#member-name').textContent = 'Admin';
  document.querySelector('#account-email').textContent = email;
  document.querySelector('#account-badge').textContent = 'ADMIN TEST ACCOUNT';
  document.querySelector('#account-role').textContent = 'Administrator';
  document.querySelector('#avatar').textContent = 'A';
  document.querySelector('#dashboard-notice').hidden = true;
  navigateTo('home', { replace: true });
}

function returnToLogin() {
  activeRole = 'guest';
  activeAccountName = '';
  activeAccountEmail = '';
  passwordInput.value = '';
  passwordInput.type = 'password';
  showPassword.textContent = 'Show';
  showPassword.setAttribute('aria-pressed', 'false');
  showPassword.setAttribute('aria-label', 'Show password');
  message.textContent = '';
  if (!rememberInput.checked) emailInput.value = '';
  navigateTo('home', { replace: true });
  headerLogin.focus();
}

document.addEventListener('click', (event) => {
  const logout = event.target.closest('[data-header-logout]');
  if (logout) { returnToLogin(); return; }
  const link = event.target.closest('[data-page-link]');
  if (!link) return;
  event.preventDefault();
  navigateTo(link.dataset.pageLink);
});
window.addEventListener('popstate', pageFromLocation);
window.addEventListener('hashchange', pageFromLocation);
document.querySelector('#logout').addEventListener('click', returnToLogin);
document.querySelector('#reader-logout')?.addEventListener('click', returnToLogin);

showPassword.addEventListener('click', () => {
  const visible = passwordInput.type === 'password';
  passwordInput.type = visible ? 'text' : 'password';
  showPassword.textContent = visible ? 'Hide' : 'Show';
  showPassword.setAttribute('aria-pressed', String(visible));
  showPassword.setAttribute('aria-label', `${visible ? 'Hide' : 'Show'} password`);
});

function validateLogin(email, password) {
  if (!email && !password) return 'Enter your email address and password.';
  if (!email) return 'Please enter your email address.';
  if (!password) return 'Please enter your password.';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  return '';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (form.dataset.pending === 'true') return;
  const email = emailInput.value.trim().toLocaleLowerCase();
  const password = passwordInput.value;
  const validationError = validateLogin(email, password);
  if (validationError) {
    message.textContent = validationError;
    message.className = 'message';
    return;
  }
  const submit = form.querySelector('[type="submit"]');
  form.dataset.pending = 'true';
  submit.disabled = true;
  try {
    const isAdmin = email === 'admin@readwithme.test' && password === 'libraryadmin';
    const previewReader = email === 'reader@readwithme.com' && password === 'chapterone';
    const account = registeredAccounts.find((item) => item.email === email);
    const matchesAccount = account && (await derivePasswordHash(password, account.salt)) === account.passwordHash;
    const isReader = previewReader || matchesAccount;
    if (!isReader && !isAdmin) {
      message.textContent = 'Those details do not match an account in this browser.';
      message.className = 'message';
      return;
    }
    message.textContent = 'Welcome back. Your reading room is ready.';
    message.className = 'message success';
    if (rememberInput.checked) {
      try { localStorage.setItem(STORAGE.rememberedEmail, email); } catch { /* Storage may be unavailable. */ }
    } else {
      try { localStorage.removeItem(STORAGE.rememberedEmail); } catch { /* Storage may be unavailable. */ }
    }
    if (isReader) activeAccountName = account?.name || displayNameFor(email);
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    passwordInput.value = '';
    if (isAdmin) showAdminDashboard(email);
    else showReaderHome(email, activeAccountName || displayNameFor(email));
  } catch (error) {
    message.textContent = error instanceof Error ? error.message : 'Your account could not be checked.';
    message.className = 'message';
  } finally {
    form.dataset.pending = 'false';
    submit.disabled = false;
  }
});

document.querySelector('#continue').addEventListener('click', () => {
  const book = books.find((item) => item.id === currentReadingId);
  if (book) showBookDetails(book);
});

function resetBookForm() {
  document.querySelector('#book-form').reset();
  document.querySelector('#book-edit-id').value = '';
  document.querySelector('#book-suggestion-id').value = '';
  document.querySelector('#book-availability').value = 'available';
  document.querySelector('#book-featured').checked = false;
  document.querySelector('#book-form-title').textContent = 'Add a book';
  document.querySelector('#book-submit').textContent = 'Add book to catalog';
  document.querySelector('#book-cancel').hidden = true;
  document.querySelector('#book-cancel').textContent = 'Cancel';
  setBookFormMessage('');
  updateBookPreview();
}

function setBookFormMessage(copy, error = false) {
  const status = document.querySelector('#book-form-message');
  status.textContent = copy;
  status.classList.toggle('error', error);
}

document.querySelector('#book-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const currentId = document.querySelector('#book-edit-id').value;
  const suggestionId = document.querySelector('#book-suggestion-id').value;
  const title = document.querySelector('#book-title').value.trim();
  const author = document.querySelector('#book-author').value.trim();
  const category = document.querySelector('#book-category').value;
  const moods = selectedBookMoods();
  const mood = moods[0] || 'Quiet & Reflective';
  if (!title || !author || !catalogTaxonomy.genres.includes(category) || moods.length < 1 || moods.length > 3) {
    setBookFormMessage('Choose a title, author, one genre, and one to three reading moods.', true);
    return;
  }
  const duplicate = books.find((book) => book.id !== currentId && book.title.toLocaleLowerCase() === title.toLocaleLowerCase() && book.author.toLocaleLowerCase() === author.toLocaleLowerCase());
  if (duplicate) {
    setBookFormMessage('That title and author are already in the catalog.', true);
    return;
  }
  const original = books.find((book) => book.id === currentId);
  const book = {
    id: currentId || (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `book-${Date.now()}-${Math.random().toString(16).slice(2)}`),
    title,
    author,
    category,
    categories: original ? [...new Set([...original.categories.filter((item) => item !== slugify(original.category)), slugify(category)])] : [slugify(category)],
    mood,
    moods,
    description: document.querySelector('#book-description').value.trim(),
    year: document.querySelector('#book-year').value,
    pages: document.querySelector('#book-pages').value,
    isbn: document.querySelector('#book-isbn').value.trim(),
    cover: original && original.title === title && original.author === author ? original.cover : null,
    custom: original?.custom ?? true,
    availability: document.querySelector('#book-availability').value,
    featured: document.querySelector('#book-featured').checked
  };
  const normalized = normalizeBook(book);
  if (currentId) books = books.map((item) => item.id === currentId ? normalized : item);
  else books = [normalized, ...books];
  recordCatalogChange(currentId ? 'edited' : 'added', normalized.title);
  if (catalogControls.bookOfDay === normalized.id && normalized.availability !== 'available') catalogControls.bookOfDay = '';
  syncCatalogTaxonomy();
  if (!currentId && suggestionId) {
    const request = titleRequests.find((item) => item.id === suggestionId);
    if (request) { request.status = 'added'; request.addedBookId = normalized.id; }
  }
  persistBooks();
  persistCatalogControls();
  if (suggestionId) persistPersonalData();
  renderEverything();
  resetBookForm();
  setAdminPanel('catalog');
  showToast(currentId ? `${normalized.title} was updated in the catalog.` : `${normalized.title} was added to the catalog.`);
  document.querySelector('#catalog-count').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

document.querySelector('#book-form').addEventListener('input', updateBookPreview);
document.querySelector('#book-mood-options').addEventListener('change', (event) => {
  if (event.target.matches('[data-book-mood]') && selectedBookMoods().length > 3) {
    event.target.checked = false;
    showToast('Choose no more than three moods for a book.', 'error');
  }
  updateBookPreview();
});
document.querySelector('#admin-sort').addEventListener('change', renderAdminCatalog);

document.querySelector('#book-cancel').addEventListener('click', () => {
  resetBookForm();
  setAdminPanel('catalog');
  showToast('Book changes were not saved.');
});

document.querySelector('#library-list').addEventListener('click', (event) => {
  const editButton = event.target.closest('[data-edit-book]');
  if (editButton) {
    const book = books.find((item) => item.id === editButton.dataset.editBook);
    if (!book) return;
    document.querySelector('#book-edit-id').value = book.id;
    document.querySelector('#book-title').value = book.title;
    document.querySelector('#book-author').value = book.author;
    document.querySelector('#book-category').value = book.category;
    document.querySelectorAll('#book-mood-options [data-book-mood]').forEach((input) => { input.checked = book.moods.includes(input.value); });
    document.querySelector('#book-year').value = book.year;
    document.querySelector('#book-pages').value = book.pages;
    document.querySelector('#book-isbn').value = book.isbn;
    document.querySelector('#book-description').value = book.description;
    document.querySelector('#book-availability').value = book.availability;
    document.querySelector('#book-featured').checked = book.featured;
    document.querySelector('#book-form-title').textContent = `Edit ${book.title}`;
    document.querySelector('#book-submit').textContent = 'Save changes';
    document.querySelector('#book-cancel').hidden = false;
    document.querySelector('#book-cancel').textContent = 'Cancel edit';
    setBookFormMessage('');
    setAdminPanel('editor');
    document.querySelector('#book-form-title').scrollIntoView({ block: 'center', behavior: 'smooth' });
    document.querySelector('#book-title').focus();
    return;
  }
  const removeButton = event.target.closest('[data-delete-book]');
  if (!removeButton) return;
  const book = books.find((item) => item.id === removeButton.dataset.deleteBook);
  if (!book) return;
  openDialog(`Remove ${book.title}?`, 'This removes the book from the catalog and shelf, along with its saved passages and reading progress.', {
    confirmLabel: 'Remove book',
    action: () => {
      books = books.filter((item) => item.id !== book.id);
      recordCatalogChange('removed', book.title);
      if (catalogControls.bookOfDay === book.id) catalogControls.bookOfDay = '';
      delete shelf[book.id];
      delete progress[book.id];
      delete lastPages[book.id];
      delete favorites[book.id];
      delete notes[book.id];
      delete statusNotes[book.id];
      delete reviews[book.id];
      delete completedAt[book.id];
      delete readerAnalytics.saved[book.id];
      delete readerAnalytics.finished[book.id];
      readerAnalytics.activity = readerAnalytics.activity.filter((item) => item.bookId !== book.id);
      writeStorage(STORAGE.analytics, readerAnalytics);
      quotes = quotes.filter((item) => item.bookId !== book.id);
      recentlyViewed = recentlyViewed.filter((item) => item.id !== book.id);
      sessions = sessions.filter((item) => item.bookId !== book.id);
      journal = journal.map((entry) => entry.bookId === book.id ? { ...entry, bookId: '' } : entry);
      collections.forEach((collection) => { collection.books = collection.books.filter((id) => id !== book.id); });
      persistBooks();
      persistCatalogControls();
      persistPersonalData();
      renderEverything();
      showToast(`${book.title} was removed from the catalog.`);
    }
  });
});

document.querySelector('#admin-title-requests').addEventListener('click', (event) => {
  const prepareButton = event.target.closest('[data-prepare-request]');
  const decisionButton = event.target.closest('[data-suggestion-decision]');
  const removeButton = event.target.closest('[data-delete-request]');
  if (prepareButton) {
    const request = titleRequests.find((item) => item.id === prepareButton.dataset.prepareRequest);
    if (!request) return;
    resetBookForm();
    document.querySelector('#book-title').value = request.title;
    document.querySelector('#book-author').value = request.author;
    document.querySelector('#book-suggestion-id').value = request.id;
    document.querySelector('#book-form-title').textContent = 'Convert reader suggestion';
    document.querySelector('#book-cancel').textContent = 'Cancel';
    document.querySelector('#book-cancel').hidden = false;
    updateBookPreview();
    setAdminPanel('editor');
    document.querySelector('#book-form-title').scrollIntoView({ block: 'center', behavior: 'smooth' });
    document.querySelector('#book-category').focus();
    setBookFormMessage('Suggestion copied into the catalog form. Add its genre, then save.');
    return;
  }
  if (decisionButton) {
    const request = titleRequests.find((item) => item.id === decisionButton.dataset.suggestionId);
    if (!request) return;
    const previousStatus = request.status;
    request.status = decisionButton.dataset.suggestionDecision;
    if (!persistPersonalData()) { request.status = previousStatus; renderTitleRequests(); return; }
    renderTitleRequests();
    showToast(request.status === 'approved' ? 'Suggestion approved for consideration.' : 'Suggestion marked as not adding at this time.');
    return;
  }
  if (removeButton) {
    const index = titleRequests.findIndex((item) => item.id === removeButton.dataset.deleteRequest);
    if (index < 0) return;
    const [removed] = titleRequests.splice(index, 1);
    if (!persistPersonalData()) { titleRequests.splice(index, 0, removed); return; }
    renderTitleRequests();
    showToast('Title suggestion removed.');
  }
});

document.querySelector('#my-reviews-list').addEventListener('click', (event) => {
  const share = event.target.closest('[data-share-review]');
  if (share) {
    const book = books.find((item) => item.id === share.dataset.shareReview);
    const review = reviews[share.dataset.shareReview];
    if (book && review) downloadShareCard(book.title, review.text || `${review.rating}/5 stars`, [book.author, review.rating ? `${review.rating}/5 stars` : 'Reading note'].filter(Boolean).join(' · '));
    return;
  }
  const button = event.target.closest('[data-edit-review]');
  if (!button) return;
  const review = reviews[button.dataset.editReview];
  if (!review) return;
  document.querySelector('#review-book').value = button.dataset.editReview;
  document.querySelector('#review-rating').value = String(review.rating || 0);
  document.querySelector('#review-text').value = review.text || '';
  document.querySelector('#review-form-title').textContent = 'Edit your private review';
  document.querySelector('#review-form').hidden = false;
  document.querySelector('#review-form').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

document.querySelector('#add-review-button').addEventListener('click', () => {
  const form = document.querySelector('#review-form');
  form.reset();
  document.querySelector('#review-form-title').textContent = 'Write a private review';
  form.hidden = false;
  document.querySelector('#review-book').focus();
});

document.querySelector('#review-cancel').addEventListener('click', () => {
  document.querySelector('#review-form').reset();
  document.querySelector('#review-form').hidden = true;
});

document.querySelector('#review-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const bookId = document.querySelector('#review-book').value;
  const rating = Number(document.querySelector('#review-rating').value) || 0;
  const text = document.querySelector('#review-text').value.trim().slice(0, 1000);
  if (!bookId) { document.querySelector('#review-book').focus(); return; }
  if (!rating && !text) { showToast('Add a star rating or a few words before saving.', 'error'); return; }
  const previous = reviews[bookId];
  reviews[bookId] = { rating, text, updatedAt: dateKey() };
  if (!persistPersonalData()) {
    if (previous) reviews[bookId] = previous; else delete reviews[bookId];
    return;
  }
  document.querySelector('#review-form').reset();
  document.querySelector('#review-form').hidden = true;
  renderEverything();
  showToast('Your private review was saved.');
});

document.querySelector('#library-list').addEventListener('change', (event) => {
  const availabilityControl = event.target.closest('[data-book-availability]');
  const featuredControl = event.target.closest('[data-book-featured]');
  const bookId = availabilityControl?.dataset.bookAvailability || featuredControl?.dataset.bookFeatured;
  const book = books.find((item) => item.id === bookId);
  if (!book) return;
  const previousAvailability = book.availability;
  const previousFeatured = book.featured;
  if (availabilityControl) {
    book.availability = availabilityControl.value;
    if (book.availability !== 'available' && catalogControls.bookOfDay === book.id) catalogControls.bookOfDay = '';
    persistCatalogControls();
    if (previousAvailability !== book.availability) recordCatalogChange('availability', book.title);
  }
  if (featuredControl) {
    book.featured = featuredControl.checked;
    if (previousFeatured !== book.featured) recordCatalogChange('featured', book.title);
  }
  persistBooks(); renderEverything();
  showToast(`${book.title} catalog settings were updated.`);
});

document.querySelector('#search').addEventListener('input', renderAdminCatalog);
document.querySelector('#clear-admin-search').addEventListener('click', () => {
  document.querySelector('#search').value = '';
  renderAdminCatalog();
  document.querySelector('#search').focus();
});
document.querySelector('#reset-demo-data').addEventListener('click', () => {
  openDialog('Reset the demo catalog?', 'This restores all 35 curated books and the sample reader shelf. It also clears custom books, favorites, notes, private reviews, title suggestions, collections, reading goals, sessions, journal entries, and reading history in this browser.', {
    confirmLabel: 'Reset demo data',
    action: () => {
      catalogTaxonomy = { genres: [...STANDARD_GENRES], moods: [...STANDARD_MOODS] };
      generalMoods = catalogTaxonomy.moods;
      books = seedBooks.map(normalizeBook).filter(Boolean);
      catalogControls = { bookOfDay: '' };
      shelf = { ...seedShelf };
      progress = { ...seedProgress };
      lastPages = {};
      favorites = {};
      notes = {};
      collections = defaultCollections();
      readingGoal = 24;
      goalPeriod = 'year';
      sessions = [];
      journal = [];
      quotes = [];
      statusNotes = {};
      followedShelves = [];
      preferences = { nightMode: false, reminders: false };
      recentlyViewed = [];
      completedAt = {};
      reviews = {};
      titleRequests = [];
      readerAnalytics = { saved: {}, finished: {}, activity: [] };
      catalogChanges = [];
      persistBooks();
      persistCatalogControls();
      persistCatalogTaxonomy();
      writeStorage(STORAGE.catalogChanges, catalogChanges);
      persistPersonalData();
      writeStorage(STORAGE.analytics, readerAnalytics);
      document.querySelector('#search').value = '';
      document.querySelector('#reader-search').value = '';
      activeCategory = 'all';
      activeMoods.clear();
      moodMatchMode = 'any';
      favoritesOnly = false;
      activeCollectionFilter = 'all';
      document.querySelector('#reader-sort').value = 'featured';
      document.querySelector('#favorites-only').setAttribute('aria-pressed', 'false');
      document.querySelector('#shelf-search').value = '';
      resetBookForm();
      resetJournalForm();
      document.querySelector('#session-date').value = dateKey();
      document.querySelector('#quote-date').value = dateKey();
      document.querySelector('#night-mode').checked = false;
      document.querySelector('#gentle-reminders').checked = false;
      document.documentElement.classList.remove('night-mode');
      renderEverything();
      setAdminPanel('catalog');
      showToast('The demo catalog and shelf are restored.');
    }
  });
});

try {
  const rememberedEmail = localStorage.getItem(STORAGE.rememberedEmail);
  if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberInput.checked = true;
  }
} catch { /* Storage may be unavailable. */ }

document.querySelector('#year').textContent = String(new Date().getFullYear());
pageFromLocation();
