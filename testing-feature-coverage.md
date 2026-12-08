# Read With Me — feature coverage

Manual regression checklist for the Reader and Admin redesign. The app intentionally has no test framework or external dependencies. Use a fresh local browser profile when checking first-run data and use **Reset demo catalog** between catalog runs.

## Status

Static verification in this pass: `node --check app.js`, `git diff --check`, 206 unique HTML IDs, 172 JavaScript ID selectors resolved (optional controls accounted for), 35 curated books, responsive cover/grid width checks, the enlarged centered art zone, and an isolated backup-normalization harness covering new review/request data, older backups, and invalid review ratings. Interactive browser and screenshot review remain pending because the environment previously blocked the local server and browser access.

| Area | Check | Result |
| --- | --- | --- |
| Static structure | JavaScript syntax, unique HTML IDs, selector and route coverage, visible footer, three library tabs, and 35 seeded books | Pass |
| Startup | 35 catalog books load; no reading sessions or journal entries are invented | Pending |
| Login | Empty fields, invalid email, short password, unknown credentials, Reader and Admin accounts | Pending |
| Login | Show/hide password, Remember Me persistence, success message before route change, logout clears password | Pending |
| Registration | Full illustrated account page, placeholders, required fields, duplicate email, password confirmation, account creation, and later sign-in | Pending |
| Public Home | Welcome page opens by default, offers a separate Log in route, Explore action, and featured book covers | Pending |
| Public pages | Explore opens as a separate view; About and Contact work from the same footer shown on Login and Reader | Pending |
| Explore | Search title, author, category, mood, year, ISBN, and description; clear filters | Pending |
| Explore | Styled toolbar, category, mood, favorite filter, sort, eight-book pagination, Surprise Me | Pending |
| Guest Explore | Public visitors can search and view details but cannot save or favorite books | Pending |
| Covers | All 35 catalog covers use the same editorial hierarchy and centered art zone; the 12 Login titles reuse their exact cover artwork and the other 23 use distinct illustrations and colors; card and cover widths match at mobile breakpoints | Static pass; browser rendering review pending |
| Reader navigation | Home, Explore, My Library, and Journal are in the header; Settings and Log out are in the profile menu | Pending |
| My Library | My shelf, Reading progress, and My reviews tabs switch; progress is hidden when leaving the Library page; arrow/Home/End keyboard support | Static pass; browser interaction pending |
| My reviews | Save or clear a personal 1–5 star rating and written review; edit it from the review list | Static wiring pass; UI interaction pending |
| Title suggestions | No-result search form, duplicate checks, reader cancellation, Admin catalog prefill/review status/removal | Static wiring pass; UI interaction pending |
| Footer and profile | About and Contact work from the shared footer; profile shows the Reader and exposes Settings and Log out | Pending |
| Reader length | Switching views hides the previous panel instead of extending one long page, including the Library progress panel | Static route check pass; browser interaction pending |
| Book details | Metadata and current status/progress appear; shelf and favorite actions update immediately | Pending |
| Reader home | Date-stable Book of the Day, recent views, suggestions, and actual custom-book additions render | Pending |
| Shelf | Save/remove, status transition, progress reset, note persistence, shelf search | Pending |
| Collections | Create, rename, assign a saved book, delete with confirmation | Pending |
| Reading progress | Yearly goal persists; completion at 100% records a real completion and updates achievement | Pending |
| Reading activity | Session validation, session history, calendar markers, current/longest streak, session removal | Pending |
| Journal | Create, edit, delete, date and book association, first-entry achievement | Pending |
| Backup | JSON export contains shelf, reviews, title suggestions, and other personal data; invalid review input is rejected; restore asks before replacing data and accepts older backups | Normalization harness pass; UI interaction pending |
| Admin | Search, sort, live book preview, required fields, duplicate title/author, add/edit/delete | Pending |
| Admin reset | Restores all 35 curated books and sample shelf; clears demo activity and personal records | Pending |
| Accessibility | Keyboard interaction including arrow-key library tabs, visible focus, native dialog Escape/close, live notifications, reduced motion | Pending |
| Responsive | Home, Login, registration, Reader, and Admin at 320, 390, 520, 768, 1024, 1280, and 1440px | Pending |
| Persistence | Reload retains catalog and personal data; broken book references are discarded safely | Pending |

## New stable selectors

`my-reviews`, `save-review`, `title-request-form`, `admin-title-requests`, `book-of-day`, `recently-viewed`, `recently-added`, `suggested-books`, `collection-form`, `reading-goal`, `session-form`, `reading-sessions`, `achievements`, `journal-form`, `journal-entries`, `export-data`, `import-data`, and `reset-reader-data` are available in addition to the original selectors listed in the README.

