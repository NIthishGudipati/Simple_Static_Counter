# Copilot Instructions for AI Agents

## Project Overview
This is a simple full-stack counter application consisting of three main files:
- `index.html`: The main HTML file containing the UI structure for the counter.
- `script.js`: Handles all client-side logic for incrementing, decrementing, and displaying the counter value.
- `styles.css`: Contains all styling for the counter UI.

## Architecture & Data Flow
- The application is a static frontend project (no backend detected).
- All state (the counter value) is managed in the browser using JavaScript.
- User interactions (button clicks) are handled by event listeners in `script.js`.
- The UI is updated dynamically by manipulating the DOM.

## Developer Workflows
- **No build step is required**: Open `index.html` directly in a browser to run the app.
- **No package manager or external dependencies**: All code is local and vanilla (HTML/CSS/JS).
- **Debugging**: Use browser DevTools (Console, Elements, Sources) for inspecting and debugging.
- **Testing**: No automated tests are present; manual testing is done via the browser.

## Project Conventions
- Keep all logic in `script.js` and avoid inline JavaScript in `index.html`.
- Use semantic HTML elements for accessibility.
- Use CSS classes for styling; avoid inline styles.
- Keep the UI minimal and focused on the counter functionality.

## Extending the Project
- To add features (e.g., reset button, persistent storage), update both `index.html` (for UI) and `script.js` (for logic).
- For new styles, add to `styles.css` and reference via class names in the HTML.

## Example Patterns
- Event listeners are attached in `script.js` using `document.getElementById` or `querySelector`.
- DOM updates are performed by setting `textContent` or `innerHTML` of elements.

## Key Files
- `index.html`: UI structure
- `script.js`: All interactive logic
- `styles.css`: Visual design

---
For questions about project structure or conventions, review this file and the three main source files. If extending, follow the established separation of concerns.
