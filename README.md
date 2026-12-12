# JSON-Driven Personal Portfolio Website

**Author:** Mark Gabriel Pradel (IT 110-FVGW1)

## Description

A static, responsive personal portfolio website built for IT 110 using pure HTML5, CSS3, vanilla JavaScript, and a structured JSON data file (`data/portfolio.json`). All portfolio content—including profile information, about details, skills, projects, education, contact links, and footer identity—is fetched dynamically via the Fetch API and rendered into semantic HTML5 sections without hardcoding content in `index.html`.

## Technologies Used

- **HTML5** (semantic layout elements and accessible landmarks)
- **CSS3** (custom properties, Flexbox, CSS Grid, and responsive media queries)
- **Vanilla JavaScript (ES6+)** (`fetch()`, `async/await`, `try/catch`, DOM manipulation)
- **JSON** (`data/portfolio.json` for structured content storage)
- **GitHub Pages** (static site deployment)

## Features

### Core Data-Driven Features
- Fetches `data/portfolio.json` asynchronously using `fetch()` and validates `response.ok` before parsing with `response.json()`.
- Dynamically renders personal info, skills, projects, education, social links, and footer text using array iteration.
- Supports adding new projects, skills, education records, or social links directly in `data/portfolio.json` without modifying `index.html` or `js/script.js`.
- Displays a visible loading indicator while fetching data and a user-readable error state with a retry button if loading fails.

### Interactive JavaScript Features
1. **Mobile Navigation Menu Toggle** – Collapses navigation links into an accessible toggle menu on small screens.
2. **Active Navigation Highlighting** – Highlights the current section link in the navigation bar as you scroll through the page.
3. **Dynamic Project Category Filter** – Generates filter buttons (`All`, `Web Development`, `Prompt Engineering`, `Mobile App Development`) from `data/portfolio.json` and filters project cards in real time.
4. **Back-to-Top Button** – Appears after scrolling down and smoothly returns the viewport to the top of the page.
5. **Dark / Light Theme Toggle** – Icon-based sun/moon switch in the header that toggles between dark and light themes and saves the user's preference in `localStorage`.

## Folder Structure

```text
Pradel_MarkGabriel_IT110-FVGW1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── adsco-logo.png
    ├── csu-logo.png
    ├── profile.jpg
    ├── project1.jpg
    ├── project2.jpg
    └── project3.jpg
```

## Links

- **GitHub Repository:** https://github.com/markpradel8756/Pradel_MarkGabriel_IT110-FVGW1
- **Live Site (GitHub Pages):** https://markpradel8756.github.io/Pradel_MarkGabriel_IT110-FVGW1/
