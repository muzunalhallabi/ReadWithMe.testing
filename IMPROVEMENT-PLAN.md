# Read With Me improvement plan

This plan is a review of the current site. Nothing in it has been implemented. The owner can pick items later.

The site is a local reading-room demo: public Home, Explore, About, and Contact; Reader shelf, progress, journal, quotes, and timeline; Admin catalog tools. Data stays in the browser. The catalog now holds 105 curated books with illustrated jackets.

Priority is website functionality: what readers and admins can and cannot do, and where a flow is incomplete, confusing, or too slow to use. Design, accessibility, performance, security, data, mobile, SEO, and code quality follow after that.

Each item lists what and why, user impact, effort (S/M/L), and design risk.

## Quick wins

### 1. Paginate or filter the Admin catalog
- **What & why:** Manage Books renders every catalog row at once. At 105 books the list is long to scan, and search is the only way to narrow it.
- **User impact:** Admins can find, edit, and hide a title without scrolling the whole catalog.
- **Effort:** S
- **Design risk:** Low, if the existing search and sort stay in place and pagination matches Explore.

### 2. Show a useful empty and loading state on Explore after a large catalog
- **What & why:** Explore still pages eight books at a time. With 105 titles, a reader who wants one book may click through many pages. The result count exists, but there is no jump-to-page control and no “showing” summary that stays visible while filters change.
- **User impact:** Readers reach a known title faster.
- **Effort:** S
- **Design risk:** Low.

### 3. Add “More by this author” on book details
- **What & why:** Several authors now have multiple catalog titles, including Dostoevsky, Christie, Kawaguchi, Aoyama, and Dazai. Details show one book and stop there.
- **User impact:** A reader who finishes one book can continue with the same author without a new search.
- **Effort:** S
- **Design risk:** Low, if the extra row uses the existing cover cards.

### 4. Group series on details and Explore
- **What & why:** Before the Coffee Gets Cold and its later volumes are separate catalog books with no series link. The same is true of related collections such as the Dazai story books.
- **User impact:** Readers can see reading order and open the next volume.
- **Effort:** S
- **Design risk:** Low.

### 5. Give every catalog book a details note
- **What & why:** Older titles have longer “about this book” notes in `book-details.js`. Newly added titles fall back to the short catalog description only.
- **User impact:** Book details feel equally complete across the catalog.
- **Effort:** M
- **Design risk:** None.

### 6. Make Forgot password explain the real limit
- **What & why:** The control opens a dialog that says recovery is not connected to email. It does not help a reader who created a local account and forgot the password.
- **User impact:** Readers understand whether the account can be recovered, and what to do next.
- **Effort:** S
- **Design risk:** None.

### 7. Let Admin preview a hidden or coming-soon book as a reader would see it
- **What & why:** Admin can set Available, Coming Soon, or Hidden, but checking the public result means signing out and searching Explore.
- **User impact:** Catalog care is faster and less error-prone.
- **Effort:** S
- **Design risk:** Low.

## High-impact features

### 8. Add catalog search that understands series, alternate titles, and authors
- **What & why:** Search matches stored title, author, genre, mood, and description text. It will miss a reader who types an Arabic title, an edition name, or “coffee book 4”.
- **User impact:** Discovery works for the way people actually remember books.
- **Effort:** M
- **Design risk:** Low.

### 9. Add an author page
- **What & why:** The catalog is book-first. There is no place to open an author and see every title, genre, and short note.
- **User impact:** Browsing becomes a real path, not only search and filters.
- **Effort:** M
- **Design risk:** Medium. A new page must use the existing reading-room layout.

### 10. Let readers follow a series and see the next unread volume
- **What & why:** Shelf status is per book. Nothing tells a reader that volume 2 is in the catalog and not yet on the shelf.
- **User impact:** Series reading becomes intentional instead of accidental.
- **Effort:** M
- **Design risk:** Low.

### 11. Make title suggestions reach the Admin from any browser
- **What & why:** A reader can suggest a missing title, and Admin can approve it, but both records live in the same browser. A suggestion made on another device never arrives.
- **User impact:** The suggestion queue only works as a real library workflow if the records are shared. Until there is a backend, the site should say that clearly and offer an export the Admin can import.
- **Effort:** M for export/import; L for a real shared queue.
- **Design risk:** Low for export/import.

### 12. Add catalog import and export for Admin
- **What & why:** Admin can add books one at a time. There is no spreadsheet or JSON catalog export, and no safe bulk import with duplicate checks.
- **User impact:** Adding or correcting many titles becomes practical.
- **Effort:** M
- **Design risk:** Low.

### 13. Detect duplicate titles when Admin adds or imports a book
- **What & why:** The catalog loader already drops duplicate id or title-and-author pairs, but the Admin form does not warn before save.
- **User impact:** The public catalog stays free of repeated titles.
- **Effort:** S
- **Design risk:** None.

### 14. Let Admin assign or replace a cover
- **What & why:** Curated books have jackets in `covers.js`. Admin-added books get a genre fallback. There is no Admin control to choose a motif or palette, and no warning if a custom drawing would break the no-living-beings cover rule.
- **User impact:** New books can match the rest of the shelf without a code change.
- **Effort:** M
- **Design risk:** Medium. The jacket grid must stay identical.

### 15. Add a reader “continue this series” card on Home
- **What & why:** Home shows Continue Reading for books in progress. It does not suggest the next catalog volume after a finished series book.
- **User impact:** Home becomes more useful after a book is finished.
- **Effort:** S
- **Design risk:** Low.

### 16. Make reading progress work when a book has no page count
- **What & why:** Many newer catalog books have no page count. Progress can still use a percentage, but session logging and “pages read this year” become uneven.
- **User impact:** Yearly stats stay meaningful for the whole catalog.
- **Effort:** S
- **Design risk:** None.

### 17. Add a simple reading-order shelf for unfinished series
- **What & why:** My Library can filter by status, but it cannot show “started series with a later volume still waiting”.
- **User impact:** Readers can resume a series without searching the catalog again.
- **Effort:** M
- **Design risk:** Low.

### 18. Let visitors save a book only after a clear sign-in prompt that returns them to the same book
- **What & why:** Visitors can open details, but shelf actions require sign-in. The return path after login should reopen that book, not only the reading-room home.
- **User impact:** The public catalog converts into a personal shelf without losing the reader’s place.
- **Effort:** S
- **Design risk:** None.

## Polish

### 19. Keep Explore filters visible and sticky on long result pages
- **What & why:** Genre, mood, sort, and favorites sit above the grid. After paging, a reader has to scroll back up to change them.
- **User impact:** Filtering stays available while browsing.
- **Effort:** S
- **Design risk:** Low, if the sticky bar does not cover covers.

### 20. Show series and genre on the cover card, not only in details
- **What & why:** Cards show title and author through the jacket. Genre is easy to miss until details open.
- **User impact:** Scanning a mixed shelf is easier.
- **Effort:** S
- **Design risk:** Medium. The jacket grid is intentional and should not get crowded.

### 21. Improve mobile Admin catalog rows
- **What & why:** Admin rows carry cover, title, author, genre, moods, status, and actions. On a narrow screen those actions are easy to miss.
- **User impact:** Catalog care works on a phone.
- **Effort:** S
- **Design risk:** Low.

### 22. Add keyboard shortcuts for search and shelf actions
- **What & why:** Reader search and book details are mouse-first. A slash-to-search and Escape-to-close pattern would speed repeat use.
- **User impact:** Frequent readers move faster.
- **Effort:** S
- **Design risk:** None.

### 23. Make night mode cover contrast consistent
- **What & why:** Jackets use their own palettes. Night mode changes the page, but some light jackets and dark jackets need a contrast check for title and author text.
- **User impact:** Covers stay readable in both modes.
- **Effort:** S
- **Design risk:** Low.

### 24. Tighten empty states for journal, quotes, and timeline
- **What & why:** These pages work, but an empty shelf or empty journal gives little next step beyond the form.
- **User impact:** New readers know what to do first.
- **Effort:** S
- **Design risk:** Low.

## Technical / foundation

### 25. Replace browser-only accounts with real authentication before any public launch
- **What & why:** Preview passwords are visible in the page source. Admin access is enforced only in the browser. Local accounts cannot sync or recover.
- **User impact:** Shelves, notes, and Admin changes become private and durable.
- **Effort:** L
- **Design risk:** Low if the current screens stay the same.

### 26. Move the catalog and reader data to a server store
- **What & why:** `localStorage` cannot share a catalog, a suggestion queue, or a shelf across devices. Reset and backup already exist because the browser is the only database.
- **User impact:** The site can behave like a library rather than a single-browser demo.
- **Effort:** L
- **Design risk:** Low.

### 27. Split `app.js` by feature
- **What & why:** Catalog rendering, shelf, journal, admin, auth, and backup all live in one large file. Catalog growth makes that harder to change safely.
- **User impact:** Future fixes are less likely to break unrelated flows.
- **Effort:** M
- **Design risk:** None.

### 28. Add automated checks for catalog integrity
- **What & why:** Every seed book needs a unique id, a standard genre, and a cover. A small script can fail if a title is missing a jacket or a genre is unknown.
- **User impact:** Catalog additions stay consistent.
- **Effort:** S
- **Design risk:** None.

### 29. Lazy-render offscreen covers
- **What & why:** Explore, Home, and Admin now draw many SVG jackets. Rendering only nearby covers would keep scrolling smooth as the catalog grows.
- **User impact:** Large catalog pages stay responsive.
- **Effort:** M
- **Design risk:** Low.

### 30. Give hash routes real document titles and shareable book links
- **What & why:** Views already update the document title, but a book has no stable public URL a reader can share.
- **User impact:** A book can be opened directly from a link.
- **Effort:** M
- **Design risk:** None.

### 31. Audit keyboard and screen-reader flow for dialogs, filters, and Admin forms
- **What & why:** The site has a skip link and labeled controls, but book details, mood filters, and Admin edit forms should be checked as complete tasks, not only as individual controls.
- **User impact:** The reading room works without a mouse.
- **Effort:** M
- **Design risk:** None.

### 32. Document the cover rule in the Admin add-book flow
- **What & why:** Jackets must not show faces, people, animals, or other living beings. Admin-added books use a fallback drawing, but the rule is only in the README.
- **User impact:** Future catalog additions keep the same cover standard.
- **Effort:** S
- **Design risk:** None.

### 33. Add a backup reminder before Reset demo catalog
- **What & why:** Reset clears reader data in this browser. The confirmation is clear, but there is no one-click export immediately before the reset.
- **User impact:** A tester or owner is less likely to lose a shelf by accident.
- **Effort:** S
- **Design risk:** None.

### 34. Review contact and suggestion flows for spam and empty messages
- **What & why:** Contact opens a mail app. Title suggestions are local. Neither path validates much beyond required fields.
- **User impact:** Messages and suggestions stay usable if the site later becomes shared.
- **Effort:** S
- **Design risk:** None.

## Suggested order

1. Admin catalog paging, duplicate warning, and series links.
2. Author pages, series progress, and better search.
3. Details notes for every book, and a return-to-book sign-in path.
4. Catalog import/export and a clearer suggestion handoff.
5. Only after the owner wants a real shared library: authentication and a server store.

## Implementation prompt

Copy the prompt below into a coding agent after the owner chooses items. Delete any numbered item that should not be built. Do not implement items that are not listed in the chosen set.

```text
You are working on the Read With Me static site. Keep the current reading-room design, jacket covers, and local demo behavior unless an item below explicitly changes a flow. Do not add personal library categories, read/owned labels from any private tracking app, or page counts copied from screenshots. Catalog books are public titles only.

Cover rule for every jacket, including fallbacks: no faces, no people, no animals, no creatures, and no other living beings. Use objects, symbols, architecture, landscapes, celestial motifs, or abstract shapes. Keep the shared jacket grid.

Implement only the items selected from this list:

1. Paginate or filter Manage Books so Admin can work through the full catalog without one endless list. Keep search and sort.
2. Add Explore page jumping or a clearer result summary so a 105-book catalog is practical at eight books per page.
3. On book details, show other catalog titles by the same author.
4. Add series metadata and show series order plus the next volume on details and, where useful, Explore.
5. Add longer details notes for every catalog book that currently falls back to the short description.
6. Make Forgot password explain that local accounts cannot be recovered by email, and say what the reader can do.
7. Add an Admin preview that shows how a hidden or coming-soon book appears to a reader.
8. Improve search so series names, alternate titles, and author names find the right books.
9. Add an author page that lists every catalog title by that author.
10. Let a reader see the next unread volume in a series from the shelf or Home.
11. Make title suggestions exportable and importable so an Admin can receive them from another browser, and state the local-only limit until a backend exists.
12. Add Admin catalog JSON export and a validated import with a preview before save.
13. Warn Admin before saving a book whose title and author already exist.
14. Let Admin choose a fallback cover motif and palette for a new book, without breaking the jacket grid or the no-living-beings rule.
15. After a reader finishes a series book, offer the next catalog volume on Home.
16. Make yearly reading stats honest for books that have no page count.
17. Add a My Library view for unfinished series.
18. After a visitor signs in from a book action, return them to that same book.
19. Keep Explore filters available while paging.
20. Improve narrow-screen Admin rows so actions stay reachable.
21. Check night-mode contrast on every jacket.
22. Add a backup export action inside the Reset demo catalog confirmation.
23. Add a catalog integrity check: unique ids, known genres, and a cover or fallback for every seed book.
24. Do not start real authentication or a server database unless the owner explicitly selects that work.

When finished, verify the changed reader and Admin flows in the browser, including Explore, book details, My Library, and Manage Books. Report what changed, what was left out, and any remaining limit of the local demo.
```
