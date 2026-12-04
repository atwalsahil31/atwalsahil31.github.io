# Sahil Atwal — Portfolio

Personal portfolio covering web development, machine learning and AI projects.

**Live site:** https://atwalsahil31.github.io/

## Stack

A static site: hand-written HTML, CSS and a small amount of JavaScript, with no framework and no build step. It is served by GitHub Pages from the `main` branch (`.nojekyll` turns off Jekyll processing).

| File | Purpose |
|---|---|
| `index.html` | All content: about, projects, experience, contact |
| `style.css` | Layout, typography, light theme, responsive breakpoints |
| `script.js` | Small UI behaviour (navigation and scroll effects) |

## Preview locally

```bash
python -m http.server 8000
# open http://localhost:8000/
```

## Deployment

Every push to `main` is published automatically by GitHub Pages. Pages on a free account needs this repository to be **public**. Making it private takes the site offline.

## Projects linked from the site

- [tamcpo-nmt](https://github.com/atwalsahil31/tamcpo-nmt): TAM-targeted preference optimization for English→Hindi MT
- [cares-recsys](https://github.com/atwalsahil31/cares-recsys): decision-validity audit of trained and LLM user simulators
