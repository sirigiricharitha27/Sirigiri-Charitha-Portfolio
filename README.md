# Sirigiri Charitha — Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript.

## Week 2 features
- Responsive layout with mobile and tablet breakpoints.
- Mobile navigation menu that opens and closes with the menu button.
- Project cards generated from a JavaScript data array.
- Project category filters for Software, AI / ML, Cybersecurity, and Research.

## Week 3 features
- Fetches public repositories from the GitHub REST API using `fetch` and `async/await`.
- Displays repository name, description, primary language, star count, and repository link.
- Shows a loading message while repository data is being fetched.
- Displays a friendly error message if the API request fails.
- Sorts repositories by most recently updated and displays up to 12 non-fork repositories.
- Dark/light theme toggle with the selected preference saved in `localStorage`.

## Run locally
Open `index.html` in a browser. If you use VS Code, the Live Server extension is an optional alternative.

## Files
- `index.html` — page content and structure
- `style.css` — layout, responsive styles, repository cards, and themes
- `script.js` — project rendering, filters, mobile navigation, GitHub API, and theme preference
