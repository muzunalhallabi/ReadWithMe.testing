# Read With Me

Read With Me is a local digital-library demonstration with an editorial reading-room design. It opens on a welcoming Home page, with separate Explore and Log in pages and About Us and Contact links in the shared footer. Readers can keep a shelf, log reading sessions, save passages, write private journal pages, and browse a personal reading timeline. Collections can be arranged, themed, and shared as a small file when the reader chooses. Reading data stays in this browser unless the Reader exports it.

The published site is a static GitHub Pages app: [https://muzunalhallabi.github.io/ReadWithMe.testing/](https://muzunalhallabi.github.io/ReadWithMe.testing/). No build step is required.

## Run locally

On Windows, start the PowerShell loopback server:

```powershell
powershell -NoProfile -File .\serve.ps1
```

On macOS or Linux:

```bash
python3 serve.py
```

Then open <http://127.0.0.1:4173>. Press **Ctrl+C** in the server window to stop it. Both servers listen on this computer's loopback address.

## Demo accounts

- Reader: `reader@readwithme.com` / `chapterone`
- Admin: `admin@readwithme.test` / `libraryadmin`

These are the seeded preview accounts. Visitors can also create Reader accounts stored in this browser. The front-end login is for local practice and is not production authentication. Anyone who can open the page source can see the preview passwords, and Admin access is enforced only in the browser.

A signed-in session is kept in `sessionStorage` for the current tab, so a reload stays in the reading room or Admin dashboard until Log out. Closing the tab ends that session.

## Try the system

- As Reader, search catalog details plus your private shelf notes, journal pages, reviews, and saved passages; filter by one standardized genre and up to five moods, choose whether mood matches use OR or AND, sort and paginate (eight books per page), and save, favorite, or inspect books. Home includes Continue Reading, recently finished, Featured picks, Book of the Day, and recommendations.
- Use the Reader navigation to move between Home, Explore, My Library, Journal, Quotes, and Timeline. The session-clock button beside Favorites opens a separate page for logging sessions and reviewing recent ones. My Library has **My shelf**, **Reading progress**, and **My reviews** tabs. Settings and Log out are in the profile menu at the right; About Us and Contact are in the shared footer.
- Visitors can browse Explore and open book details without signing in; shelf and favorite actions appear only after Reader sign-in. About and Contact are public pages. The Home page and header have a dedicated Log in action. **Create an account** opens an illustrated registration page, stores a local demo account in this browser, and opens a Reader room.
- In **My Library**, use Want to read, Currently reading, Finished, and Abandoned statuses; add private status notes; search, filter, and sort your shelf; and create, rename, theme, reorder, or mark collections shareable. Reader Home also shows this year’s finished books, logged pages, reading streak, and goal progress.
- Open any book’s details to save a private one-to-five-star rating and review note. Review cards are collected in **My Library → My reviews**.
- If Explore search has no match, a signed-in Reader can save a title suggestion. The Admin can approve, reject, convert it to a book, or remove it in **Manage Books → Titles to consider**. This queue is stored in the same browser and does not contact a real library.
- In **My Library → Reading progress**, set an optional yearly or seasonal intention, update percentage or last-page progress, and log or remove reading sessions. The calendar and weekly/monthly summaries reflect only activity you record.
- In **Reading Journal**, create, edit, and delete dated reflections, saved lines, and optional book-linked entries. Optional prompts are available when you want a place to begin.
- **Quotes** gathers saved passages and journal lines, with book, collection, and text filters. **Timeline** combines finished books and journal entries, with year and mood filters and an annual reflection.
- On **Home** and **Explore**, recommendations consider your saved shelf, ratings, moods, season, and time of day. **Surprise me** from Explore chooses from your Want to read shelf when that shelf has titles.
- In **Reading room settings**, import a Goodreads CSV; export a JSON backup, Markdown, or a printable PDF; print blank journal pages; choose night mode; and opt into a quiet page reminder.
- Collections marked shareable can be exported as a small JSON shelf file. A friend can share that file with you, and you can add it to your followed shelves. This local demonstration does not have live online following or cross-device sync.
- As Admin, search and sort the catalog, add, edit, and remove books with confirmation; set books as Featured, Hidden, Coming Soon, or Available; choose a Book of the Day; and assign one standard genre plus one to three standard moods. The Admin home summarizes shelves, completions, moods, activity, and Reader accounts using data in this browser.
- Use **Reset demo catalog** to restore the 105 curated books and sample shelf and clear demo reading records between runs.
- Check required fields, email and password validation, exact demo credentials, password visibility, Remember Me, sign-out, keyboard use, and responsive layouts.

## Add a book with a cover

Every catalog book uses the same jacket: a series line, the title, one illustration, and the author. The layout is shared, so covers line up on Home, Explore, the shelf, book details, Admin, and the login wall.

1. Add the book to `seedBooks` or `expandedSeedBooks` in `catalog-data.js`. Give it a stable `id`, title, author, genre, moods, and description.
2. Add a matching entry in `covers.js`, keyed by that same `id`:

```js
'new-book-id': {
  kicker: 'A SHORT SERIES LINE',
  palette: palettes.wheat,
  art: '<path d="M24 80V40h52v40Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/>'
}
```

3. Keep the illustration inside the `0 0 100 100` viewBox. Use `var(--ink)`, `var(--paper)`, `var(--accent)`, and `var(--shade)` so the drawing follows the palette. Available palettes are listed at the top of `covers.js`. Draw only objects, symbols, architecture, landscapes, celestial motifs, or abstract shapes. Do not draw faces, people, animals, or any other living being.
4. If a book has no cover entry, the site builds one automatically from its genre and title. That fallback is what Admin-added books and Goodreads imports use, so a new title still matches the jacket system.
5. Reload the page. Use **Reset demo catalog** if an older catalog is already stored in the browser.

To put a book on the login wall, give one of the twelve wall buttons a `data-book-id` that matches the catalog id. The wall then draws the same jacket as the rest of the site.

## Browser data and demo limits

The app uses versioned `localStorage` keys for the catalog, locally created demo accounts, and reading data. A signed-in preview session is stored in `sessionStorage`. It has no backend database, external authentication, or cross-device synchronization. Account passwords are salted and hashed in this browser, but the front-end account and Admin checks are still a local demonstration, not production security. Clearing site data removes the local records. The Privacy Policy and Terms dialogs describe these limits.

The first visit seeds a sample shelf: Whispering Rooms and Before the Coffee Gets Cold as Currently reading, and White Nights as Finished. **Reset my reading data** clears personal records without restoring that sample shelf. **Reset demo catalog** restores the sample shelf.

The Reader backup includes the shelf, progress, favorites, notes, status notes, ratings and reviews, title suggestions, collections, reading intentions, reading sessions, journal, passages, recent views, completion dates, and preferences. It does not include credentials or the shared catalog. References to books missing from the current catalog are skipped during restore.

User-entered titles, notes, journal pages, and imported shelf files are rendered as text. Print and PDF views escape HTML. This still is not a substitute for a server-side security model.

## Automation-friendly selectors

Important controls expose stable `data-testid` attributes, including `login-form`, `email-input`, `password-input`, `login-submit`, `login-message`, `mood-filter`, `book-sort`, `favorites-filter`, `surprise-book`, `book-card`, `book-details`, `favorite-book`, `save-book`, `book-note`, `saved-books`, `my-reviews`, `save-review`, `title-request-form`, `admin-title-requests`, `reading-progress`, `book-of-day`, `recently-viewed`, `recently-added`, `suggested-books`, `collection-form`, `reading-goal`, `session-form`, `reading-sessions`, `journal-form`, `journal-entries`, `export-data`, `import-data`, `reset-reader-data`, `book-form`, `book-title`, `book-author`, `book-category`, `book-submit`, `catalog-search`, `catalog-list`, `catalog-item`, and `reset-demo-data`. Dynamic cards and actions also expose test IDs and book IDs. Labels and accessible names are available for role-based locators.

## Project files

- `index.html` — Public Home, preserved Login, illustrated registration, Reader and Admin views, footer, and book form.
- `catalog-data.js` — curated catalog, sample shelf, and taxonomy.
- `covers.js` — illustrated jacket covers, shared layout, and the fallback used for newly added books.
- `book-details.js` — longer book and author notes used by the details dialog.
- `app.js` — demo login, local browser storage, rendering, and Reader/Admin behavior.
- `styles.css` — shared literary design system and responsive Reader/Admin styles. The login-page design is kept, with larger decorative wall covers.
- `serve.ps1` / `serve.py` — dependency-free local servers for browser and automation runs.
- `testing-defects.md` — the historical list of login defects that have been corrected.
- `testing-answer-guide.md` — suggested end-to-end Reader, Admin, and login regression flows.
- `testing-feature-coverage.md` — focused checks for the new Reader features and browser behavior.
