# IntoTheLLMs-NJR

A polished single-page visualizer for teaching LLM efficiency, optimization, adaptation, system design, and safety topics.

This project is built as a static frontend deck with a minimal black-and-white presentation style. It is designed for seminar delivery, classroom walkthroughs, self-study, and quick topic reviews.

## What This Project Includes

- an editorial-style hero section with seminar overview and taxonomy
- an interactive topic navigator with sticky section links
- eight LLM topic groups rendered from structured JavaScript data
- technique-level detail panels for what it is, practical meaning, examples, usage, and trade-offs
- a final summary section that helps frame the main takeaways
- a tiny local development server for easy previewing

## Covered Topic Areas

The visualizer currently covers:

- model compression
- parameter-efficient fine-tuning
- architecture-level efficiency
- inference-time optimization
- hardware-aware optimization
- system-level optimization
- data and training strategy
- knowledge control and safety alignment

## Project Structure

```text
.
├── dev-server.js
├── index.html
├── script.js
├── styles.css
└── README.md
```

## How To Run

This is a static frontend project, so there is no build step.

### Option 1: Use the included Node server

If Node.js is installed:

```bash
node dev-server.js
```

Then open:

```text
http://127.0.0.1:4173
```

### Option 2: Use any static server

Examples:

```bash
python -m http.server 8000
```

or

```bash
npx serve .
```

Then open the local URL shown by the server.

## How It Works

- `index.html` defines the page structure and entry points for the interactive sections.
- `styles.css` contains the full black-and-white visual system, responsive layout, and presentation styling.
- `script.js` stores the seminar content and renders the hero metrics, taxonomy tree, navigation, topic panels, and summary sections dynamically.
- `dev-server.js` serves the project locally for browser preview.

## Customization

You can adapt the visualizer by editing:

- `script.js` to add, remove, or rewrite LLM topics and techniques
- `styles.css` to change the visual style, spacing, and theme
- `index.html` if you want to restructure the page shell or static labels

## Best Use Cases

- seminar presentations
- workshop sessions
- academic demos
- personal revision
- internal team explainers for LLM optimization concepts

## Notes

- This repository is frontend-only.
- No backend or database is required.
- The interface works best when served through a local HTTP server instead of opened directly as a file.
