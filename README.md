# Sheikh Imran — Neobrutalism Portfolio

A responsive personal portfolio website built with vanilla **HTML5**, **CSS3**, and **JavaScript** in a **Neobrutalism UI** style.

## Features

- **Neobrutalism Design System**: High-contrast `#FFFDF5` cream background, `3px solid #000` borders, hard offset shadows, `Space Grotesk` + `JetBrains Mono` typography, and vibrant accent blocks.
- **Responsive Layout**: Desktop-first grid that adapts cleanly to mobile screens with a collapsible hamburger drawer.
- **Interactive Elements**:
  - Scrolling tech-stack marquee ticker
  - Project detail modal (supports close button, backdrop click, and `Escape` key)
  - One-click copy-to-clipboard for email and phone with toast notifications
  - Client-side validated contact form
- **Zero Dependencies**: No frameworks or build tools required.

## Project Structure

```text
portfolio/
├── index.html   # Semantic page structure & resume content
├── styles.css   # Neobrutalism design tokens, layout & responsive styles
├── script.js    # Mobile menu, modal, clipboard copy & form validation
└── README.md    # Project documentation
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser, or serve it with a local static server (e.g., VS Code Live Server).

## Customization

- Update the placeholder `GitHub`, `LinkedIn`, and project `Live Link` URLs in `index.html` with your actual links.
- Adjust colors, border widths, or shadow offsets in the `:root` variables inside `styles.css`.
