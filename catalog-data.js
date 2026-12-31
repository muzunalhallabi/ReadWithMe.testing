/* Static catalog, cover art, and taxonomy for Read With Me. Loaded before app.js. */
(() => {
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
  { id: 'railway-children', title: 'The Railway Children', author: 'E. Nesbit', category: 'Classics', categories: ['fiction', 'classics', 'family'], mood: 'Kind and adventurous', year: '1906', description: 'Three siblings build a new life near the railway and meet neighbors who change their world.' },
  { id: 'kitchen', title: 'Kitchen', author: 'Banana Yoshimoto', category: 'Contemporary Fiction', categories: ['fiction', 'contemporary'], mood: 'Quiet and tender', year: '1988', pages: '152', isbn: '9780802150870', description: 'A young woman finds shelter, grief, and a new kind of family in a friend’s kitchen.' },
  { id: 'guest-cat', title: 'The Guest Cat', author: 'Takashi Hiraide', category: 'Literary Fiction', categories: ['fiction', 'literary'], mood: 'Quiet and reflective', year: '2001', pages: '144', isbn: '9780811223667', description: 'A visiting cat draws a couple back toward the small wonders of their rented house and garden.' },
  { id: 'convenience-store-woman', title: 'Convenience Store Woman', author: 'Sayaka Murata', category: 'Literary Fiction', categories: ['fiction', 'literary', 'contemporary'], mood: 'Wry and observant', year: '2016', pages: '163', isbn: '9780802128251', description: 'A convenience-store worker finds order and belonging in a world that keeps asking her to change.' },
  { id: 'housekeeper-professor', title: 'The Housekeeper and the Professor', author: 'Yoko Ogawa', category: 'Literary Fiction', categories: ['fiction', 'literary'], mood: 'Gentle and thoughtful', year: '2003', pages: '180', isbn: '9780312427801', description: 'A housekeeper, her young son, and a professor who remembers only eighty minutes discover a quiet friendship through numbers and baseball.' },
  { id: 'travelling-cat', title: 'The Travelling Cat Chronicles', author: 'Hiro Arikawa', category: 'Contemporary Fiction', categories: ['fiction', 'contemporary'], mood: 'Tender and hopeful', year: '2012', pages: '288', isbn: '9780857524195', description: 'A man and his loyal cat take a journey across Japan to visit the people who shaped his life.' },
  { id: 'morisaki-bookshop', title: 'Days at the Morisaki Bookshop', author: 'Satoshi Yagisawa', category: 'Contemporary Fiction', categories: ['fiction', 'contemporary'], mood: 'Cozy and comforting', year: '2010', pages: '160', isbn: '9780063418340', description: 'A young woman takes refuge in her uncle’s secondhand bookshop and slowly finds her way back to herself.' },
  { id: 'library-answer', title: 'What You Are Looking For Is in the Library', author: 'Michiko Aoyama', category: 'Contemporary Fiction', categories: ['fiction', 'contemporary'], mood: 'Hopeful and kind', year: '2020', pages: '304', isbn: '9780593688336', description: 'Five visitors ask a Tokyo librarian for help and leave with unexpected books and a clearer sense of what they need.' },
  { id: 'cat-saved-books', title: 'The Cat Who Saved Books', author: 'Sosuke Natsukawa', category: 'Fantasy', categories: ['fiction', 'fantasy', 'magical-realism'], mood: 'Whimsical and thoughtful', year: '2017', pages: '224', isbn: '9781529044154', description: 'A reclusive boy and a talking cat set out to rescue books that have been mistreated or forgotten.' },
  { id: 'jane-eyre', title: 'Jane Eyre', author: 'Charlotte Brontë', category: 'Classics', categories: ['fiction', 'classics', 'romance'], mood: 'Passionate and resilient', year: '1847', pages: '532', isbn: '9780141441146', description: 'An orphaned governess claims her independence and love on her own terms.' },
  { id: 'emma', title: 'Emma', author: 'Jane Austen', category: 'Classics', categories: ['fiction', 'classics', 'romance'], mood: 'Witty and warm', year: '1815', pages: '474', isbn: '9780141439587', description: 'A clever young woman meddles in village matches and slowly learns to see herself more clearly.' },
  { id: 'christmas-carol', title: 'A Christmas Carol', author: 'Charles Dickens', category: 'Classics', categories: ['fiction', 'classics'], mood: 'Hopeful and moving', year: '1843', pages: '96', isbn: '9780141324524', description: 'A miserly man is visited by three spirits and offered a chance to change before Christmas morning.' },
  { id: 'heidi', title: 'Heidi', author: 'Johanna Spyri', category: 'Children’s Literature', categories: ['fiction', 'classics', 'family'], mood: 'Bright and comforting', year: '1881', pages: '352', isbn: '9780141322520', description: 'A girl sent to live with her grandfather in the Alps brings warmth to everyone around her.' },
  { id: 'enchanted-april', title: 'The Enchanted April', author: 'Elizabeth von Arnim', category: 'Classics', categories: ['fiction', 'classics'], mood: 'Sunlit and restorative', year: '1922', pages: '288', isbn: '9780141182582', description: 'Four women rent an Italian castle for April and find rest, friendship, and a gentler way of living.' },
  { id: 'i-capture-castle', title: 'I Capture the Castle', author: 'Dodie Smith', category: 'Classics', categories: ['fiction', 'classics', 'coming-of-age'], mood: 'Witty and tender', year: '1948', pages: '343', isbn: '9780312316167', description: 'A girl records her family’s eccentric life in a crumbling castle as first love and change arrive.' },
  { id: 'charing-cross', title: '84, Charing Cross Road', author: 'Helene Hanff', category: 'Literary Fiction', categories: ['fiction', 'literary'], mood: 'Warm and bookish', year: '1970', pages: '97', isbn: '9780140143508', description: 'A New York writer and a London bookseller build a lasting friendship through letters about books.' },
  { id: 'peter-pan', title: 'Peter Pan', author: 'J. M. Barrie', category: 'Children’s Literature', categories: ['fiction', 'fantasy', 'classics'], mood: 'Whimsical and adventurous', year: '1911', pages: '192', isbn: '9780141322575', description: 'Wendy and her brothers fly to Neverland with a boy who refuses to grow up.' }
];
seedBooks.push(...expandedSeedBooks);
const seedShelf = {
  'whispering-rooms': 'reading',
  'before-coffee': 'reading',
  'white-nights': 'complete'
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
  'heidi': 'Children’s Literature',
  'peter-pan': 'Children’s Literature',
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
  },
  "kitchen": {
    "skin": "cover-story-coral",
    "kicker": "A KITCHEN AFTER MIDNIGHT",
    "art": "<path d=\"M18 86V38h64v48Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 48h20v16H28Zm24 0h20v16H52Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M32 78h36v8H32Z\" fill=\"var(--story-accent)\"/><path d=\"M40 70c0-8 20-8 20 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 90h56\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "guest-cat": {
    "skin": "cover-story-sea",
    "kicker": "A CAT WHO CAME TO STAY",
    "art": "<path d=\"M22 84V40h56v44Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M30 48h40v22H30Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M38 78c4-10 8-14 12-14s8 4 12 14\" fill=\"var(--story-accent)\"/><path d=\"M44 64c0-6 4-10 6-10s6 4 6 10\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M46 58h2m6 0h2\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M18 88h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "convenience-store-woman": {
    "skin": "cover-story-wheat",
    "kicker": "A SMALL SHOP, A STEADY LIFE",
    "art": "<path d=\"M16 86V42h68v44Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M16 42h68v12H16Z\" fill=\"var(--story-accent)\"/><path d=\"M28 62h16v16H28Zm28 0h16v16H56Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M44 70h12v16H44Z\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M20 90h60\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "housekeeper-professor": {
    "skin": "cover-story-blue",
    "kicker": "NUMBERS, BASEBALL, EIGHTY MINUTES",
    "art": "<rect x=\"18\" y=\"24\" width=\"64\" height=\"48\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 38h18m-18 10h28m-28 10h14\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/><circle cx=\"68\" cy=\"58\" r=\"8\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 82h56M30 82v8m40-8v8\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/>"
  },
  "travelling-cat": {
    "skin": "cover-story-forest",
    "kicker": "A JOURNEY WITH A LOYAL CAT",
    "art": "<path d=\"M14 78h72\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M22 70h40l8-16h16v16\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"74\" r=\"6\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"74\" r=\"6\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M48 54c3-8 8-10 12-6 2-6 10-4 10 2 4 0 6 6 2 10H46c-4-4-2-8 2-6Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/>"
  },
  "morisaki-bookshop": {
    "skin": "cover-story-plum",
    "kicker": "A SECONDHAND SHOP AND A FRESH START",
    "art": "<path d=\"M20 86V40h60v46Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 50h12v28H28Zm16 0h12v28H44Zm16 0h12v28H60Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M24 44h52\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M18 90h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "library-answer": {
    "skin": "cover-story-wheat",
    "kicker": "A LIBRARIAN, A QUESTION, A BOOK",
    "art": "<path d=\"M18 84V30h18v54m8 0V22h18v62m8 0V34h16v50\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 40h10m-10 8h10m16-16h10m-10 8h10m16-6h8m-8 8h8\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/><circle cx=\"74\" cy=\"28\" r=\"8\" fill=\"var(--story-accent)\"/><path d=\"M14 88h72\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "cat-saved-books": {
    "skin": "cover-story-rose",
    "kicker": "A CAT, A BOY, A RESCUE OF BOOKS",
    "art": "<path d=\"M22 80V48h28v32Zm30 0V40h26v40Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M28 56h16m-16 8h16m22-16h14m-14 8h14\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/><path d=\"M58 78c3-9 8-12 12-12s8 4 10 12\" fill=\"var(--story-accent)\"/><path d=\"M64 66c0-5 3-8 6-8s6 3 6 8\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.2\"/><path d=\"M16 86h68\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "jane-eyre": {
    "skin": "cover-story-blue",
    "kicker": "A GOVERNESS AND A LOCKED ROOM",
    "art": "<path d=\"M24 84V36h52v48Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M34 46h32v22H34Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M50 46v22M34 57h32\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M46 78h8v6h-8Z\" fill=\"var(--story-accent)\"/><path d=\"M20 88h60\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "emma": {
    "skin": "cover-story-rose",
    "kicker": "A VILLAGE OF MATCHES AND MISCHIEF",
    "art": "<path d=\"M18 86h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 78V50l22-16 22 16v28Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M42 78V62h16v16\" fill=\"var(--story-accent)\"/><path d=\"M36 56h8v8h-8Zm20 0h8v8h-8Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M22 70c6-8 10-8 14 0m28 0c6-8 10-8 14 0\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/>"
  },
  "christmas-carol": {
    "skin": "cover-story-forest",
    "kicker": "THREE SPIRITS AND A SECOND CHANCE",
    "art": "<path d=\"M46 28h8v18h-8Z\" fill=\"var(--story-accent)\"/><path d=\"M40 46h20l-4 28H44Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><circle cx=\"50\" cy=\"58\" r=\"6\" fill=\"var(--story-accent)\"/><path d=\"M28 82c8-10 16-10 22 0 6-10 14-10 22 0\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M22 88h56\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "heidi": {
    "skin": "cover-story-sea",
    "kicker": "A GIRL, A GRANDFATHER, THE ALPS",
    "art": "<path d=\"m8 78 24-36 16 20 18-32 26 48Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M58 70V54l12-8 12 8v16Z\" fill=\"var(--story-accent)\" stroke=\"var(--story-ink)\" stroke-width=\"2.2\"/><path d=\"M16 86h68\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "enchanted-april": {
    "skin": "cover-story-coral",
    "kicker": "A CASTLE, A MONTH, A SOFTER LIFE",
    "art": "<path d=\"M18 86h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M26 78V42h48v36Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M34 50h12v12H34Zm20 0h12v12H54Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M44 78V64h12v14\" fill=\"var(--story-accent)\"/><path d=\"M22 42c8-10 16-8 20 0m16 0c6-10 16-10 22 0\" fill=\"none\" stroke=\"var(--story-accent)\" stroke-width=\"2.5\"/>"
  },
  "i-capture-castle": {
    "skin": "cover-story-wheat",
    "kicker": "A JOURNAL FROM A CRUMBLING CASTLE",
    "art": "<path d=\"M22 84V40h16v44m24 0V28h16v56m-40 0h40\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M28 48h6v8h-6Zm34-12h6v8h-6Z\" fill=\"var(--story-accent)\"/><path d=\"M42 84V62h16v22\" fill=\"none\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M16 88h68\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "charing-cross": {
    "skin": "cover-story-paper",
    "kicker": "LETTERS BETWEEN TWO BOOK LOVERS",
    "art": "<path d=\"M18 78h40v10H18Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"2.5\"/><path d=\"M24 40h28v38H24Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M30 50h16m-16 8h16m-16 8h10\" stroke=\"var(--story-accent)\" stroke-width=\"2\"/><path d=\"M58 48h24v22H58Zm0 0 12 10 12-10\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2.2\"/><path d=\"M16 90h68\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
  },
  "peter-pan": {
    "skin": "cover-story-blue",
    "kicker": "A WINDOW OPEN TO NEVERLAND",
    "art": "<path d=\"M24 84V40h52v44Z\" fill=\"var(--story-paper)\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/><path d=\"M34 50h32v22H34Z\" fill=\"var(--story-panel)\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"M50 50v22M34 61h32\" stroke=\"var(--story-ink)\" stroke-width=\"2\"/><path d=\"m68 28 3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 7-1Z\" fill=\"var(--story-accent)\"/><path d=\"M18 88h64\" stroke=\"var(--story-ink)\" stroke-width=\"3\"/>"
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
  'railway-children': ['Roberta', 'Peter', 'Phyllis', 'Mother'],
  kitchen: ['Mikage Sakurai', 'Yuichi Tanabe', 'Eriko'],
  'guest-cat': ['The narrator', 'Chibi'],
  'convenience-store-woman': ['Keiko Furukura', 'Shihara'],
  'housekeeper-professor': ['The housekeeper', 'Root', 'The Professor'],
  'travelling-cat': ['Satoru', 'Nana'],
  'morisaki-bookshop': ['Takako', 'Satoru'],
  'library-answer': ['Sayuri Komachi', 'Tomoka'],
  'cat-saved-books': ['Rintaro Natsuki', 'The cat'],
  'jane-eyre': ['Jane Eyre', 'Edward Rochester', 'Mrs Fairfax'],
  emma: ['Emma Woodhouse', 'Mr Knightley', 'Harriet Smith'],
  'christmas-carol': ['Ebenezer Scrooge', 'Bob Cratchit', 'Tiny Tim'],
  heidi: ['Heidi', 'Grandfather', 'Peter'],
  'enchanted-april': ['Lotty Wilkins', 'Rose Arbuthnot', 'Mrs Fisher', 'Lady Caroline'],
  'i-capture-castle': ['Cassandra Mortmain', 'Rose Mortmain', 'Topaz'],
  'charing-cross': ['Helene Hanff', 'Frank Doel'],
  'peter-pan': ['Peter Pan', 'Wendy Darling', 'Captain Hook', 'Tinker Bell']
};


window.ReadWithMeCatalog = {
  seedBooks,
  seedShelf,
  seedProgress,
  defaultCollections,
  STANDARD_GENRES,
  STANDARD_MOODS,
  MAIN_GENRE_OVERRIDES,
  MOOD_PAIRINGS,
  loginCoverBookIds,
  catalogStoryCovers,
  coverStoryMatchers,
  retiredBookIds,
  bookCharacters
};
})();
