# Read With Me — complete website guide

## 1. What this website is

**Read With Me** is a local, front-end digital library demo. It is designed as a calm reading room where a Reader can discover books, build a personal shelf and collections, record sessions, save passages, and keep a private journal and timeline. It also includes a separate Admin preview for managing the shared book catalog. The sign-in page keeps its existing illustrated book-wall design.

The project runs entirely in the browser. It has no database, API, server-side authentication, or payment flow. New demo accounts store salted password hashes in browser `localStorage`; account creation is local to this browser and does not create an online identity. Reading data is also local to this browser and origin.

## 2. Technology and how to run it

| Area | Implementation |
| --- | --- |
| Markup | Semantic HTML in `index.html` |
| Styling | CSS in `styles.css`, including responsive layouts, a distinct editorial SVG cover for each catalog title, and a separate preserved Login book wall |
| Behavior and state | Vanilla JavaScript in `app.js` |
| Local development server | `serve.ps1`, a dependency-free PowerShell loopback server |
| Data storage | Browser `localStorage` only |
| External dependencies | None |

Start the website from the project folder with:

```powershell
powershell -NoProfile -File .\serve.ps1
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173). Press `Ctrl+C` in the PowerShell window to stop the server.

## 3. Demo accounts

| Role | Email | Password | Destination |
| --- | --- | --- | --- |
| Reader | `reader@readwithme.com` | `chapterone` | Reader home |
| Admin | `admin@readwithme.test` | `libraryadmin` | Admin dashboard |

These are local mock credentials. They are not real accounts and are not sent anywhere.

Visitors can choose **Create an account** to add a Reader login in this browser. The form checks email uniqueness and password confirmation; the password is salted and hashed before the account record is stored. The demo account records and Reader data are local and are not online authentication or production security.

## 4. Main pages and navigation

### Login page

The separate Login page contains:

- Read With Me branding and navigation.
- A full illustrated book-wall background.
- Email and password fields.
- Password show/hide control.
- Remember Me checkbox.
- Forgot Password and Create an account links. Account creation opens a separate illustrated page and signs the new Reader in when saved.
- Reader and Admin preview credentials.
- A dedicated **Log in** action. About Us and Contact are available in the shared footer.

The public Home is the welcome page. It has its own Explore and Log in actions. The illustrated login scene remains available as a separate page and keeps its book-wall design. Create an account opens a separate illustrated registration page with book covers and placeholder guidance in each field.

Login validates that both fields are present, checks the email format and 254-character maximum, and requires a password with at least eight characters. A success or error message is announced through a live region.

### Reader pages

After Reader sign-in, the site shows a personal reading-room homepage with:

- Welcome message and account email.
- Live facts for catalog size, shelf size, and books in progress.
- A date-stable Book of the Day, Continue Reading, Recently Viewed, Recently Added, and book suggestions.
- Search across book title, author, category, mood, and visible book details.
- A single-select genre filter and a multi-select mood filter (up to five moods), with a choice to match any selected mood or all selected moods, alongside favorites.
- Sorting by curated order, newest, title, or author.
- A **Surprise me** action that opens a random visible book.
- Eight books per collection page, with previous and next pagination.
- Book details dialogs.
- Save and remove-from-shelf controls.
- Favorite controls.
- Four personal statuses, private status notes, last-page tracking, and progress sliders.
- Shelf search and collections with create, rename, delete, book ordering, color themes, and optional shareable exports.
- Optional yearly or seasonal intentions, a session calendar, and gentle weekly/monthly summaries.
- A private journal, a dedicated Quotes view, and a chronological Timeline with year and mood filters.
- Goodreads CSV import, JSON backup, Markdown export, printable PDF and journal pages, night mode, and page reminders.

The authenticated header keeps Home, Explore, My Library, Journal, Quotes, and Timeline visible. A profile menu on the right contains Settings and Log out. About Us and Contact are in the shared footer. My Library contains **My shelf**, **Reading progress**, and **My reviews** tabs.

Visitors can open **Explore**, **About Us**, and **Contact** as separate pages without signing in. Explore reuses the same catalog and illustrated cover system shown after sign-in. About describes the demo and its browser-only data model. Contact offers the email link; it does not send form data through a server.

### Admin dashboard

After Admin sign-in, the site shows:

- An Administrator account card.
- Live catalog count, shelf count, custom-book count, and logged reader sessions.
- Current reading summary and selected book progress.
- Catalog search and sorting.
- Add-book form.
- A live Reader-style book preview before saving.
- Edit and remove controls for every catalog record.
- A reset control that restores the 105-book catalog and sample reader shelf.

Admin navigation links to Admin Home and Manage Books. The profile menu contains Log out; About Us and Contact remain in the shared footer.

### About and Contact pages

About and Contact each have their own view. About explains the local demo, its catalog, and reading tools and includes Privacy and Terms dialogs. Contact explains that messages use the visitor’s email app and provides a `mailto:` link. The same footer appears on Home, Login, Explore, Reader, Admin, About, and Contact pages.

## 5. Reader functionality in detail

### Discovery and catalog browsing

The default catalog contains **105 books**. A reader can:

1. Search by title, author, genre, mood, year, ISBN, or book-card text.
2. Filter by one main genre from the fixed genre list.
3. Select up to five moods and choose Any (OR) or All (AND); mood filters combine with the genre filter using AND.
4. Show favorites only.
5. Sort by curated order, newest publication year, title, or author.
6. Clear all discovery filters.
7. Use pagination with eight books per page.
8. Open a random matching title with **Surprise me**.
9. See title-specific artwork throughout discovery, daily picks, suggestions, the saved shelf, registration, and Admin preview. All 105 catalog covers share one editorial jacket concept: portrait proportions, a left spine, consistent serif title and imprint placement, a centered illustration area, and an author line. The 12 books also shown on Login reuse those exact cover designs; the other 93 have distinct illustrations and coordinated individual colors. The Login wall keeps its original artwork.

The Reader home also shows a stable daily book, recent views, actual custom catalog additions, date-stable suggestions, and a reading-year snapshot with finished books, logged pages, streak, and goal progress.

Each book card provides its category and mood, author, optional publication year and page count, description, details dialog, shelf control, and favorite control.

### Personal shelf

Saving a title puts it on the Reader shelf. Every saved title can be marked as:

- **Want to read**
- **Currently reading**
- **Finished**
- **Abandoned**

A Reader can add a short private note for each status change, write a separate shelf note, or remove the title from the shelf. Removing a title also removes its progress, favorite state, shelf note, and status notes.

Books can be assigned to custom collections. Initial suggestions include Weekend Reads, Comfort Books, To Read Next, and Personal Favorites. Collections can be renamed, reordered, given a color theme, or marked shareable; deleting one keeps its books on the shelf.

### Progress tracking

Every title marked **Currently reading** gets a 0–100 progress slider and an optional last-page field. Reaching 100% marks it Finished. The shelf also supports Want to read and Abandoned, with an optional private note recorded for each status change.

Yearly and seasonal intentions count books with recorded completion dates in the selected period. Session summaries show the past seven days and current month; sessions supply the calendar and history. The app does not use streaks or achievements.

### Journal and backup

Journal entries include a title, date, optional associated book, mood, favorite line, page or chapter, and reflection. Entries can be edited or deleted and remain in localStorage. Quotes can be linked to entries or collections. JSON backups contain personal reading data, but not credentials or the shared catalog. Import validates the file and asks before replacing current personal data.

### Favorites

Favorites are separate from the shelf. A title can be favorited without being saved to the shelf. The Favorites-only filter uses this state.

## 6. Admin functionality in detail

The catalog manager lets the Admin create, find, edit, and remove books.

### Add or edit a book

Required fields:

- Title: maximum 120 characters.
- Author: maximum 100 characters.
- Genre: maximum 40 characters.

Optional fields:

- Reading mood: maximum 40 characters.
- First published: 1000–2100.
- Pages: 1–10,000.
- ISBN: maximum 20 characters.
- Story note: maximum 600 characters.
- Reader availability: Available, Coming Soon, or Hidden.
- Featured section membership: included or omitted from the Reader’s Featured picks.

The form rejects missing required fields and duplicate title-author pairs, requires one standard genre and one to three standard moods, supports sorting, and previews the Reader record before saving. Coming Soon books can be discovered but not added to the shelf. Hidden books are omitted from Reader discovery. Admins can choose a Book of the Day, while Featured picks appear on Reader Home.

### Reader suggestions and discovery labels

Suggestion records move through New, Approved, Not adding, and Added to catalog states. Admins can approve or reject a suggestion, convert it into a catalog form, then complete the book record. The genre and mood labels use a fixed shared vocabulary so catalog entries and Reader filters stay consistent.

### Admin overview

The Admin home summarizes saved and finished books, popular moods, recent reading activity, and local Reader account count. The demo stores this information in the current browser; it is not an online or multi-reader analytics service.

### Delete and reset behavior

Deleting a book asks for confirmation. Confirming deletion removes it from the catalog, shelf, progress data, favorites, notes, collections, sessions, and recent views. Journal entries remain, but their link to the deleted book is cleared.

**Reset demo catalog** restores all 105 curated records and the sample shelf, and clears custom books, favorites, notes, collections, goals, sessions, journal entries, saved passages, followed shelf files, recent views, and completion dates.

## 7. Default catalog

The initial collection contains these 105 titles. The exact collection can change if an Admin edits it in the browser.

| # | Title | Author | Main category | Reading mood |
| --- | --- | --- | --- | --- |
| 1 | Whispering Rooms | Genki Kawamura | Fiction | Quiet and curious |
| 2 | The Pearl | John Steinbeck | Classics | Bittersweet |
| 3 | A Perfect Day to Be Alone | Nanae Aoyama | Contemporary | Quiet and reflective |
| 4 | Before the Coffee Gets Cold | Toshikazu Kawaguchi | Fantasy | Cozy and curious |
| 5 | Sweet Bean Paste | Durian Sukegawa | Fiction | Gentle and hopeful |
| 6 | The Secret Garden | Frances Hodgson Burnett | Classics | Hopeful and green |
| 7 | Life of a Stupid Man | Ryunosuke Akutagawa | Classics | Thoughtful and spare |
| 8 | The Little Prince | Antoine de Saint-Exupéry | Fantasy | Wonder-filled |
| 9 | If Cats Disappeared from the World | Genki Kawamura | Magical Realism | Tender and strange |
| 10 | White Nights | Fyodor Dostoevsky | Classics | Dreamy and romantic |
| 11 | Schoolgirl | Osamu Dazai | Classics | Wry and introspective |
| 12 | When the Moon Sleeps | Mira Sol | Fantasy | Soft and dreamlike |
| 13 | The Hobbit | J. R. R. Tolkien | Fantasy | Cozy and adventurous |
| 14 | A Wizard of Earthsea | Ursula K. Le Guin | Fantasy | Mythic and thoughtful |
| 15 | Howl’s Moving Castle | Diana Wynne Jones | Fantasy | Whimsical and clever |
| 16 | The Starless Sea | Erin Morgenstern | Fantasy | Dreamy and labyrinthine |
| 17 | Stardust | Neil Gaiman | Fantasy | Fairy-tale and romantic |
| 18 | The Lion, the Witch and the Wardrobe | C. S. Lewis | Fantasy | Wintry and wondrous |
| 19 | The Book of Three | Lloyd Alexander | Fantasy | Brave and adventurous |
| 20 | The Ocean at the End of the Lane | Neil Gaiman | Fantasy | Eerie and tender |
| 21 | The Midnight Library | Matt Haig | Fantasy | Reflective and hopeful |
| 22 | The Book Thief | Markus Zusak | Historical Fiction | Moving and resilient |
| 23 | The Golden Compass | Philip Pullman | Fantasy | Bold and adventurous |
| 24 | The Invisible Life of Addie LaRue | V. E. Schwab | Fantasy | Longing and luminous |
| 25 | Pride and Prejudice | Jane Austen | Classics | Witty and warm |
| 26 | Little Women | Louisa May Alcott | Classics | Tender and hopeful |
| 27 | Alice’s Adventures in Wonderland | Lewis Carroll | Fantasy | Whimsical and strange |
| 28 | Anne of Green Gables | L. M. Montgomery | Classics | Bright and comforting |
| 29 | Treasure Island | Robert Louis Stevenson | Adventure | Bold and adventurous |
| 30 | The Time Machine | H. G. Wells | Science Fiction | Inventive and curious |
| 31 | The Wonderful Wizard of Oz | L. Frank Baum | Fantasy | Colorful and hopeful |
| 32 | The Wind in the Willows | Kenneth Grahame | Classics | Cozy and playful |
| 33 | The Call of the Wild | Jack London | Adventure | Wild and stirring |
| 34 | A Room with a View | E. M. Forster | Classics | Sunlit and reflective |
| 35 | The Railway Children | E. Nesbit | Classics | Kind and adventurous |
| 36 | Kitchen | Banana Yoshimoto | Contemporary Fiction | Quiet and tender |
| 37 | The Guest Cat | Takashi Hiraide | Literary Fiction | Quiet and reflective |
| 38 | Convenience Store Woman | Sayaka Murata | Literary Fiction | Wry and observant |
| 39 | The Housekeeper and the Professor | Yoko Ogawa | Literary Fiction | Gentle and thoughtful |
| 40 | The Travelling Cat Chronicles | Hiro Arikawa | Contemporary Fiction | Tender and hopeful |
| 41 | Days at the Morisaki Bookshop | Satoshi Yagisawa | Contemporary Fiction | Cozy and comforting |
| 42 | What You Are Looking For Is in the Library | Michiko Aoyama | Contemporary Fiction | Hopeful and kind |
| 43 | The Cat Who Saved Books | Sosuke Natsukawa | Fantasy | Whimsical and thoughtful |
| 44 | Jane Eyre | Charlotte Brontë | Classics | Passionate and resilient |
| 45 | Emma | Jane Austen | Classics | Witty and warm |
| 46 | A Christmas Carol | Charles Dickens | Classics | Hopeful and moving |
| 47 | Heidi | Johanna Spyri | Children’s Literature | Bright and comforting |
| 48 | The Enchanted April | Elizabeth von Arnim | Classics | Sunlit and restorative |
| 49 | I Capture the Castle | Dodie Smith | Classics | Witty and tender |
| 50 | 84, Charing Cross Road | Helene Hanff | Literary Fiction | Warm and bookish |
| 51 | Peter Pan | J. M. Barrie | Children’s Literature | Whimsical and adventurous |
| 52 | The Mystery of the Enchanted Forest | Tariq Al-Bakri | Children’s Literature | Whimsical & Playful |
| 53 | Winter Notes on Summer Impressions | Fyodor Dostoevsky | Classics | Thoughtful & Introspective |
| 54 | Infinity in the Palm of Her Hand | Gioconda Belli | Literary Fiction | Mysterious & Dreamy |
| 55 | A Necklace of Jewels | Jawahir Al-Qurashi | Poetry | Quiet & Reflective |
| 56 | Autumn of the Pomegranate Tree | Mahmoud Maher | Historical Fiction | Bittersweet & Moving |
| 57 | The Metamorphosis | Franz Kafka | Classics | Mysterious & Dreamy |
| 58 | The Stranger | Albert Camus | Classics | Thoughtful & Introspective |
| 59 | One Thousand and One Nights | Anonymous | Classics | Whimsical & Playful |
| 60 | One, No One, and One Hundred Thousand | Luigi Pirandello | Classics | Thoughtful & Introspective |
| 61 | Caligula | Albert Camus | Classics | Bittersweet & Moving |
| 62 | Black Coffee | Agatha Christie | Mystery | Mysterious & Dreamy |
| 63 | The Labours of Hercules | Agatha Christie | Mystery | Mysterious & Dreamy |
| 64 | They Came to Baghdad | Agatha Christie | Mystery | Adventurous & Bold |
| 65 | Parker Pyne Investigates | Agatha Christie | Mystery | Mysterious & Dreamy |
| 66 | Arsène Lupin Intervenes | Maurice Leblanc | Mystery | Adventurous & Bold |
| 67 | The Eight Strokes of the Clock | Maurice Leblanc | Mystery | Adventurous & Bold |
| 68 | A Study in Scarlet | Arthur Conan Doyle | Mystery | Mysterious & Dreamy |
| 69 | In the Presence of Crime | Khaled Al-Sulaili | Mystery | Mysterious & Dreamy |
| 70 | Notes from Underground | Fyodor Dostoevsky | Classics | Thoughtful & Introspective |
| 71 | The Art of Saying No | Damon Zahariades | Nonfiction | Thoughtful & Introspective |
| 72 | The Art of War | Sun Tzu | Nonfiction | Thoughtful & Introspective |
| 73 | Letters from the Ginza Shihodo Stationery Shop | Kenji Ueda | Contemporary Fiction | Hopeful & Tender |
| 74 | The Nine Lives of a Bookshop Cat | Kentaro Utsugi | Fantasy | Cozy & Comforting |
| 75 | Before I Knew I Loved You | Toshikazu Kawaguchi | Magical Realism | Hopeful & Tender |
| 76 | Self-Portraits | Osamu Dazai | Literary Fiction | Thoughtful & Introspective |
| 77 | No One Knows | Osamu Dazai | Literary Fiction | Bittersweet & Moving |
| 78 | Justice with a Smile | Osamu Dazai | Literary Fiction | Thoughtful & Introspective |
| 79 | Hot Chocolate on Thursday | Michiko Aoyama | Contemporary Fiction | Cozy & Comforting |
| 80 | It’s Okay Not to Get Along with Everyone | Dancing Snail | Nonfiction | Hopeful & Tender |
| 81 | The Healing Hippo of Hinode Park | Michiko Aoyama | Contemporary Fiction | Hopeful & Tender |
| 82 | Diary of a Cat | Mayumi Nagano | Contemporary Fiction | Cozy & Comforting |
| 83 | The Lantern of Lost Memories | Sanaka Hiiragi | Magical Realism | Bittersweet & Moving |
| 84 | A Tear and a Smile | Kahlil Gibran | Poetry | Bittersweet & Moving |
| 85 | An Apartment Called Freedom | Ghazi Algosaibi | Literary Fiction | Thoughtful & Introspective |
| 86 | The Insulted and Injured | Fyodor Dostoevsky | Classics | Bittersweet & Moving |
| 87 | Before We Forget Kindness | Toshikazu Kawaguchi | Magical Realism | Hopeful & Tender |
| 88 | Tyll | Daniel Kehlmann | Historical Fiction | Adventurous & Bold |
| 89 | Before Your Memory Fades | Toshikazu Kawaguchi | Magical Realism | Hopeful & Tender |
| 90 | Before We Say Goodbye | Toshikazu Kawaguchi | Magical Realism | Bittersweet & Moving |
| 91 | Journey to Tokyo | Sakunosuke Oda | Literary Fiction | Thoughtful & Introspective |
| 92 | Goat Songs | Chuya Nakahara | Poetry | Mysterious & Dreamy |
| 93 | The Haunting of Hill House | Shirley Jackson | Classics | Mysterious & Dreamy |
| 94 | Granada | Radwa Ashour | Historical Fiction | Bittersweet & Moving |
| 95 | The Tell-Tale Heart | Edgar Allan Poe | Classics | Mysterious & Dreamy |
| 96 | The Death of Ivan Ilyich | Leo Tolstoy | Classics | Bittersweet & Moving |
| 97 | The Complete Poems of Edgar Allan Poe | Edgar Allan Poe | Poetry | Mysterious & Dreamy |
| 98 | The Idiot | Fyodor Dostoevsky | Classics | Bittersweet & Moving |
| 99 | Crime and Punishment | Fyodor Dostoevsky | Classics | Thoughtful & Introspective |
| 100 | Rashomon and Seventeen Other Stories | Ryunosuke Akutagawa | Classics | Mysterious & Dreamy |
| 101 | 1984 | George Orwell | Classics | Mysterious & Dreamy |
| 102 | Palace of Desire | Naguib Mahfouz | Literary Fiction | Bittersweet & Moving |
| 103 | The Search | Naguib Mahfouz | Literary Fiction | Thoughtful & Introspective |
| 104 | The Place-aux-Herbes Bookshop | Éric de Kermel | Contemporary Fiction | Cozy & Comforting |
| 105 | Kafka on the Shore | Haruki Murakami | Magical Realism | Mysterious & Dreamy |

The default sample shelf starts with Whispering Rooms and Before the Coffee Gets Cold as Currently reading, plus White Nights as Finished.

## 8. Visual design and art direction

### Overall visual identity

The design is a warm, editorial reading room:

- **Tone:** quiet, literary, welcoming, and handcrafted.
- **Primary colors:** parchment, cream, warm beige, muted sage, dusty rose, ochre, and deep wine.
- **Primary ink:** dark brown `#392d28`.
- **Accent / buttons:** wine `#74464a`.
- **Typography:** Georgia for editorial headings and book titles; Avenir Next, Avenir, Segoe UI, or a system sans-serif for interface text.
- **Surfaces:** pale paper cards with soft border colors and low-contrast shadows.

### Login-page composition

The login page has a centered, lightly translucent paper card surrounded by an illustrated wall of books. The surrounding wall uses layered gradients, a subtle paper or grain texture, and a soft central glow.

The card includes a small star ornament, eyebrow label, serif Welcome Back heading, italic subtitle, framed fields with icons, quiet account details, and a full-width wine-toned action button.

### Illustrated book wall

There are twelve original covers built with HTML, CSS, and inline SVG rather than external image files:

1. Whispering Rooms
2. The Pearl
3. A Perfect Day to Be Alone
4. Before the Coffee Gets Cold
5. Sweet Bean Paste
6. The Secret Garden
7. Life of a Stupid Man
8. The Little Prince
9. If Cats Disappeared from the World
10. White Nights
11. Schoolgirl
12. When the Moon Sleeps

The catalog covers have 2:3 portrait proportions, a left spine, soft physical shadows, a subtle paper texture, and a shared centered illustration area. Each book has an illustration tied to its title or story, with a coordinated muted jacket color. Cards lift gently on hover or keyboard focus, while the original Login wall artwork remains unchanged and separate from the catalog cover system.

### Reader and Admin design

The Reader home uses a spacious editorial grid, soft cards, subdued controls, book-color accents, rounded surfaces, and a calm blend of paper, sage, and warm amber. The Admin dashboard uses the same brand system, with denser catalog-management controls and status areas.

## 9. Responsive behavior

The app starts with a 320px minimum viewport width and includes responsive adjustments around 1800px, 1280px, 1080px, 900px, 720px, 520px, and 390px.

- Large screens show the full book wall around the login card and multi-column Reader and Admin layouts.
- Mid-sized screens reduce cover sizes and reorganize the wall to protect the central sign-in area.
- Tablet widths move book groups into tighter grids and reduce navigation spacing.
- On mobile, the book wall becomes a two-column grid above the sign-in card.
- Reader, shelf, progress, and Admin catalog areas collapse into fewer columns as space becomes limited.
- `prefers-reduced-motion` is respected to reduce animated transitions.

## 10. Accessibility and automation support

The interface uses semantic headings, labelled form inputs, buttons, dialogs, accessible names, live-region status messages, visible focus styles, and keyboard-operable controls. Dialogs provide close buttons and confirm/cancel actions when needed.

The project also exposes stable `data-testid` attributes for browser automation. Important examples include:

- Login: `login-form`, `email-input`, `password-input`, `login-submit`, `login-message`
- Reader discovery: `book-category-filter`, `mood-filter`, `book-sort`, `favorites-filter`, `clear-empty-filters`, `book-card`, `book-details`, `favorite-book`, `save-book`
- Reader highlights: `book-of-day`, `recently-viewed`, `recently-finished`, `recently-added`, `suggested-books`, `reader-editor-picks`
- Shelf and tracking: `saved-books`, `saved-book`, `book-note`, `reading-progress`, `collection-form`, `reading-goal`, `session-form`, `reading-sessions`, `journal-form`, `journal-entries`, `export-data`, `import-data`, `reset-reader-data`
- Admin: `book-form`, `book-title`, `book-author`, `book-category`, `book-mood-options`, `book-availability`, `book-featured`, `book-submit`, `catalog-search`, `catalog-list`, `catalog-item`, `edit-book`, `delete-book`, `admin-title-requests`, `admin-book-of-day`, `admin-insights-title`, `reset-demo-data`

## 11. Data and privacy

All state remains on the same browser and local origin. The project stores:

| Local-storage key | Purpose |
| --- | --- |
| `read-with-me-books-v3` | Catalog, including custom books |
| `read-with-me-shelf-v3` | Saved titles and their statuses |
| `read-with-me-progress-v2` | Reading percentages |
| `read-with-me-favorites-v1` | Favorite titles |
| `read-with-me-notes-v1` | Shelf notes |
| `read-with-me-collections-v1` | Named collections and book assignments |
| `read-with-me-reading-goal-v1` | Reading intention target |
| `read-with-me-goal-period-v1` | Year or season chosen for the intention |
| `read-with-me-page-progress-v1` | Last page recorded for a book |
| `read-with-me-status-notes-v1` | Private notes saved with status changes |
| `read-with-me-quotes-v1` | Saved passages and their links |
| `read-with-me-preferences-v1` | Night mode and page reminder preferences |
| `read-with-me-followed-shelves-v1` | Shared shelf files kept in this browser |
| `read-with-me-reading-sessions-v1` | Reader-entered activity used by the calendar and summaries |
| `read-with-me-journal-v1` | Private journal entries |
| `read-with-me-recently-viewed-v1` | Recently opened book details |
| `read-with-me-completed-at-v1` | Actual completion dates for the yearly goal |
| `read-with-me-remembered-email` | Remembered email when Remember Me is selected |

No browser state is shared with another device. Clearing browser storage or using Reset demo catalog changes the local demo state. The application does not send credentials or personal data over a network. LocalStorage and the simulated Admin role are not production security.

## 12. Login and account behavior

- Email is trimmed and lowercased before credential comparison.
- Email must match a basic address pattern and must be 254 characters or fewer.
- Password must be at least eight characters and no more than 128 characters in the input.
- Password visibility has a Show/Hide toggle with matching accessible text.
- Remember Me persists only the email address when selected.
- Signing out clears the password field, resets password visibility, clears the status message, and removes the email unless Remember Me is still selected.
- Standard login failure shows an error and keeps the visitor on the login page.
- Reader and Admin use different post-login navigation and page content.

## 13. Regression and testing status

`testing-defects.md` is a **historical regression document**, not a list of active issues. It records 23 original login-page cases that have been corrected in the current app. `testing-answer-guide.md` summarizes those regression areas.

Suggested regression checks are:

1. Empty and malformed login inputs.
2. Email and password boundaries.
3. Correct and incorrect credentials.
4. Remember Me persistence.
5. Keyboard-only sign-in.
6. Responsive sign-in at narrow widths.
7. Reader shelf, note, favorite, status, and progress persistence.
8. Admin add, edit, search, sort, preview, delete, and reset behavior.
9. Collection, intention, session, calendar, journal, quote, timeline, backup, and import flows in [testing-feature-coverage.md](testing-feature-coverage.md).

## 14. Project file guide

| File | Role |
| --- | --- |
| `index.html` | Page structure, login, Reader home, Admin dashboard, About section, footer, dialog, and inline book artwork |
| `styles.css` | Brand tokens, book-wall art layout, login UI, Reader and Admin components, responsive rules, and accessibility focus styles |
| `catalog-data.js` | Curated catalog, sample shelf, taxonomy, and illustrated cover artwork |
| `book-details.js` | Longer book and author notes used by the details dialog |
| `app.js` | Local state, rendering, search, filters, shelf and collection actions, progress, sessions, journal, backups, authentication, dialogs, and catalog management |
| `serve.ps1` | Local loopback development server on port 4173 by default |
| `serve.py` | Cross-platform local development server on port 4173 by default |
| `README.md` | Short project overview, credentials, run instructions, and automation selector summary |
| `testing-defects.md` | Resolved login regression history |
| `testing-answer-guide.md` | Compact testing and automation guide |
| `testing-feature-coverage.md` | Manual feature checklist and browser-check results |

## 15. Current limitations

- The application is a front-end demo, not production authentication.
- Preview accounts and Admin permissions are hard-coded demo pairs. Readers can create local demo accounts in this browser, but no account is verified by a server.
- A signed-in session lasts for the current browser tab and survives reload; it is still only a client-side demo check.
- Data is browser-local and can disappear when storage is cleared.
- Password recovery is not connected to email. Account creation saves a local demo account in this browser; it does not create an online identity.
- There is no backend catalog, collaboration, or multi-device synchronization.
- Backups are tied to the current catalog; missing book references are skipped after the Reader confirms restore.
- The `mailto:` footer link opens the visitor’s email application; it does not send mail from the site.

## 16. Short project description you can reuse

> Read With Me is a responsive front-end digital library that combines a calm editorial reading-room design with practical library management. Readers can discover, save, organize, track, and journal about books, while an Admin can manage a shared 105-book catalog. The application uses vanilla HTML, CSS, and JavaScript, stores demo state in browser localStorage, and includes stable selectors for browser automation and regression testing.
