SINEKULTURA 2.0 - PROJECT FILES

1. Extract the SineKultura2.0 folder.
2. Open the folder in Visual Studio Code.
3. Install/use Live Server if your class setup allows it.
4. Right-click index.html and choose Open with Live Server.

FILES:
index.html   - Home page
all.html     - All films page
genres.html  - Films grouped by genre
reviews.html - General reviews page
movie.html   - Individual film details, synopsis, ratings and reviews
about.html   - About page
admin-login.html - Admin login page
admin.html   - Protected admin page to add, edit and delete films
style.css    - Shared website design and colors
movies.js    - Initial list of 54 films and genre names
common.js    - Shared navigation, search and movie card functions
home.js      - Home page functions
all.js       - All films page functions
genres.js    - Genre page functions
reviews.js   - General review page functions
movie.js     - Individual film page functions
admin.js     - Admin page functions

MOVIE POSTERS:
Create an "images" folder inside this project. Put each poster in it using a lowercase
filename made from the movie title, with spaces and punctuation replaced by hyphens,
and ending in .jpg. Example: heneral-luna.jpg

SYNOPSIS:
Synopsis fields are blank initially, as requested. You can add them later through Admin.

NOTE:
This version stores added films and reviews in the browser's localStorage. It is a
front-end project, not a shared database. Browser data is local to that browser/device.

ADMIN LOGIN:
Username: admin
Password: sinekultura2026

The Admin link in the navigation opens the login page. After a successful login,
the browser session can access admin.html. Use the Log Out button to end the session.

SECURITY NOTE:
This is a basic front-end demonstration only. The username and password are stored
in admin-login.js, so anyone who can inspect the source code can see them. A real
website needs server-side authentication and protected database access.

Recent Searches:
- Focus or click the empty search bar to view recent searches.
- Up to 6 recent search terms are saved in this browser.
- Select a recent term to search again, or choose Clear to remove the list.

Color palette:
- Warm pink, peach, soft gold, rose, burgundy, and deep wine across the website, matching your reference image.
- The search dropdown and Recent Searches use the same palette.

ADMIN POSTER AND TRENDING FEATURES:
- In Admin, paste a direct image URL into Movie Poster Image URL, or upload an image from your device.
- A preview appears before saving. Uploaded images must be 2 MB or smaller.
- Poster images are saved with the film in this browser's localStorage. A pasted image link must be a direct image URL that the browser can display.
- Tick "Feature this film in Trending" to select it for the Home page. The first selected film becomes the large Home hero feature; selected films also appear in the Trending Films row.
- Untick the option to remove the film from Trending.
- This is still a browser-only project. Data does not automatically sync to other devices or browsers.
