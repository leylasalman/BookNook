# AGENTS

This file provides context and rules for AI assistants and autonomous agents (like Antigravity) working on the BookNook project.

## Tech Stack Rules
1. **No Frameworks**: This project uses Vanilla JavaScript, HTML, and CSS. Do not introduce React, Vue, Angular, Tailwind, Bootstrap, or any other UI/JS frameworks unless explicitly requested by the user.
2. **Styling**: All styles are written in `style.css`. The aesthetic is "premium dark mode" featuring dark oak shelves, hanging vines, and cohesive deep green/brown colors. Maintain this aesthetic in all UI additions.
3. **Database**: We use Firebase Firestore. The configuration and initialization reside in `firebase.js`.
4. **Modules**: JavaScript files are treated as ES Modules (`type="module"` in HTML). Always use `import` and `export` for splitting code.

## Key Files
- `index.html`: The main entry point and semantic structure.
- `style.css`: All styling, CSS variables, and layout instructions.
- `app.js`: Main application logic, UI state, API fetches, and DOM manipulation.
- `firebase.js`: Firebase SDK setup and Firestore exports.

## APIs in Use
- **OpenLibrary Search API**: `https://openlibrary.org/search.json?q={query}`
- **OpenLibrary Covers API**: `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`
