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

## Week 4 features
- Contact form with name, email, and minimum 20-character message validation.
- Field-specific error messages, keyboard focus on the first invalid field, and an accessible live status message.
- Visible keyboard focus styles for links, buttons, and form controls.
- Responsive contact form styling for desktop and mobile.
- The form is a front-end validation demo; it does not send email without a backend or form service.

## Live portfolio
https://sirigiricharitha27.github.io/Sirigiri-Charitha-Portfolio/

## Screenshot
Add a current screenshot of the completed portfolio to `screenshots/week4-portfolio.png` and embed it here before submitting Week 4.

## What I learned
- Validating form inputs with JavaScript and displaying useful field-level feedback.
- Improving keyboard accessibility with labels, focus indicators, and live status announcements.
- Preparing a responsive static portfolio for deployment with GitHub Pages.

## Run locally
Open `index.html` in a browser. If you use VS Code, the Live Server extension is an optional alternative.

## Files
- `index.html` — page content and structure
- `style.css` — layout, responsive styles, repository cards, and themes
- `script.js` — project rendering, filters, mobile navigation, GitHub API, and theme preference
