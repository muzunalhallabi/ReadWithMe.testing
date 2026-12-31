# Read With Me — regression and automation guide

The original 23 sign-in defects listed in [testing-defects.md](testing-defects.md) have been corrected. Use that file for the original reproduction steps, expected behavior, severity, and priority.

## Suggested practice flows

1. **Login and registration:** confirm Home is the public welcome page, follow Log in to the preserved illustrated sign-in scene, then open the full illustrated account-creation page. Check its placeholders, submit empty and malformed fields, try a short password and mismatched confirmation, then create an account and verify the Reader name appears.
2. **Public pages:** open Explore from Home, and About Us and Contact from the shared footer. Confirm each is a separate view and the same footer appears on Home, Login, Explore, Reader, and public pages. As a guest, verify book details open but Save to shelf and Favorite controls are absent; sign in as Reader and confirm they appear.
3. **Discovery:** sign in as Reader, verify 105 books and eight results per page, then search title, author, mood, year, ISBN, and description. Try category/mood/favorite filters, sort, Surprise Me, Book of the Day, suggestions, and recently viewed. Confirm all catalog covers share the same title, centered illustration, and author hierarchy while keeping story-specific artwork; confirm the Login wall retains its original design.
4. **Shelf and collections:** save a book, assign it to a collection, edit its notes and status, add a status-change note, search the shelf, reorder books, choose a collection color, and mark a collection shareable.
5. **Progress and activity:** set a yearly or seasonal intention, update progress or last page, log a dated session, inspect weekly/monthly summaries and the calendar, then remove the session and confirm the activity updates.
6. **Journal, quotes, and timeline:** create a journal page with a favorite line, mood, and page reference; save a standalone passage linked to a collection; browse filters on Quotes and Timeline; create a share card.
7. **Data and print:** import a Goodreads CSV, export Markdown and a printable PDF, print blank journal pages, and restore a JSON backup after confirmation.
8. **Preferences and sharing:** toggle night mode and page reminders; export a public shelf file from one browser and follow it from another local profile.
9. **Catalog management:** sign in as Admin, search and sort books, preview and add a book, find it in Reader's recent additions, edit it, then remove it with confirmation.
10. **Repeatable data:** select **Reset demo catalog**, confirm the action, and check that all 105 curated books and the sample shelf return while added catalog and reader records are cleared.
11. **Reader navigation:** move through Home, Explore, My Library, Journal, Quotes, and Timeline. In My Library, switch between My shelf, Reading progress, and My reviews. Open Settings and Log out from the profile menu.
12. **Responsive and keyboard checks:** verify login visual parity, use Tab from page load, submit from the keyboard, and inspect Home, Login, registration, Reader, and Admin at 320, 390, 520, 768, 1024, 1280, and 1440px.

Use the stable `data-testid` attributes and accessible labels documented in [README.md](README.md). The login design remains the original book-wall composition. The app stores demo data in the current browser; no server-side account or reading database is used. See [testing-feature-coverage.md](testing-feature-coverage.md) for focused checks and results.
