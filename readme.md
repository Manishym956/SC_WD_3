# Quiz Game Application (React + Vite)

An interactive multiple-choice quiz game built with React and Vite. It displays questions, collects answers, and shows a score at the end. Includes single-select, multi-select, and fill-in-the-blank question types.

## Features

- Single-select questions
- Multi-select questions
- Fill-in-the-blank text questions (case-insensitive)
- Progress indicator and navigation (Back/Next/Finish)
- Instant scoring with results review (your answers vs correct answers)
- Play Again to restart

## Getting Started

Prerequisites:
- Node.js 18+

Install dependencies and run the dev server:

```bash
cd quiz
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Project Structure

```
quiz/
  src/
    App.jsx        # Quiz logic, questions data, scoring, UI
    App.css        # Styling for the quiz UI
    main.jsx       # React entry
    index.css      # Global styles
  index.html       # App shell
```

## How It Works

- Questions are defined in `src/App.jsx` as an array with three types: `single`, `multi`, and `text`.
- Answers are stored in component state and evaluated on the results screen.
- Scoring: 1 point per question when the selected/typed answer fully matches the correct answer.

## Customization

- Add or edit questions in `src/App.jsx` within the `QUESTIONS` array.
- Adjust styling in `src/App.css` (colors, spacing, typography).

## Build

```bash
cd quiz
npm run build
npm run preview
```

## Tech Stack

- React 18
- Vite


