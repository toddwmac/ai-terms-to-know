AI Terms — Learn AI Terminology

A lightweight, vanilla HTML/CSS/JS single-page app for learning AI terminology.

Quick start
- Open index.html in your browser (double-click) or serve it statically with a simple web server.
- Local server (optional):
  - Python 3: python -m http.server 8000
  - PowerShell: python -m http.server 8000

What this app does
- Searchable glossary of AI terms with expandable "Learn" pages.
- Add/remove terms to a personal Flashcard list (stored in localStorage).
- Flashcards view with flip, Mark Known (visual), Again, Shuffle, and an explicit "Show Flash Card List" to remove items.
- Quick Quiz: choose source (Full Glossary or Flashcard List), set number of questions, and run a multiple-choice quiz.
- Copy Prompt: on Learn pages, edit and copy a ready-to-use prompt for LLM exploration (e.g., "Tell me more about the AI term: Perceptron").

Project structure
- index.html — App shell and templates
- styles.css — Design tokens and component styles
- app.js — Data (TERMS array) and all app logic (routing, flashcards, quiz)

Customizing glossary
- TERMS are embedded in app.js. To externalize:
  1. Create data/terms.json with an array of term objects {id,term,def,examples,tags}.
  2. Replace the TERMS constant in app.js with a fetch('/data/terms.json') during initialization.

Persistence
- Flashcards and theme preference are stored in localStorage keys: ai.flashcards, ai.terms.theme.

Accessibility & Extending
- See session files/design_spec.md in the Copilot session folder for color tokens, component specs, and accessibility notes.

Deploy
- GitHub Pages: push the repo and enable Pages for the main branch (root).
- Netlify / Vercel: drag-and-drop the site folder or connect the repo (no build step required).

License
- MIT. Feel free to reuse and adapt.

Contributing
- Edit app.js to add or refine term entries, or externalize the data into data/terms.json for easier updates.
