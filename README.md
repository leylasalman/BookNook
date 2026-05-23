# BookNook

A modern, visually stunning web application for tracking your reading list. Book Nook features a dark mode aesthetic with rich dark oak shelves and elegant hanging vines, providing a cozy atmosphere for book lovers.

## Features
- **Book Search**: Integrated with the OpenLibrary API to search for books by title or author.
- **Persistent Reading List**: Save books you want to read or have read to your personal Nook, powered by Firebase Firestore.
- **Status Tracking**: Easily toggle book statuses between "Want to Read" and "Read".
- **Cozy Aesthetics**: A beautiful, premium dark-themed UI built with custom CSS.

## Tech Stack
- **Frontend**: HTML5, Vanilla CSS3, Vanilla JavaScript (ES Modules).
- **Backend / Database**: Firebase Firestore (Cloud Database).
- **External API**: OpenLibrary Search API & Covers API.

## How to Run Locally
Since this project uses ES Modules (`type="module"`), it needs to be served via a local web server due to browser CORS policies.

1. Clone or download the repository.
2. Open a terminal in the project directory.
3. Run a local development server. If you have Node.js installed, you can use:
   ```bash
   npx serve
   ```
4. Open the provided `localhost` link in your web browser.