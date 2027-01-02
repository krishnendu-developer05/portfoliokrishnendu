# Krishnendu Roy — Engineering Portfolio

Personal engineering portfolio of **Krishnendu Roy** — Full-Stack Engineer and B.Tech CSE student (2025–2029) at **Academy of Technology**, Kolkata. Specializing in responsive web architecture, agentic AI systems, and spec-driven engineering.

**Live Deployment:** [https://krishnendu-developer05.github.io/portfoliokrishnendu/](https://krishnendu-developer05.github.io/portfoliokrishnendu/)

---

## Design: Sunrise Trek

The page is one mountain day, from sunrise to starlight, in light and dark mode.

- **Featured projects** hang on a ropeway: the scroll brings each card to the middle, and a mountain ridge opens it into a full-screen project, with a small second screen that plays its workflow. On phones one swipe shows one project.
- **Leadership & PR journey** is a scroll-driven climb: each role appears at its own stop on the trail.
- **Verified engineering stack** rises as mountains over a short film.
- **About** covers how I work, my strengths, education and what I enjoy outside code.
- **Contact form** delivers through Web3Forms, then a paper plane carries the message to the summit.
- **Love counter** is one public number in Cloud Firestore; `firestore.rules` only allows adding one at a time.

## Structure

- `index.html`: content, page styles and page script
- `css/base.css`: shared styles
- `js/`: `site.js` (helpers, dialogs, form), `journey.js` (the climb), `send.js` (message animation), `love.js` (counter), `flags.js`, `show.js` (the ropeway of projects), `micro.js`, `mascot.js` and `end.js` (the last screen: Krishnendu’s Camp), `cases.js` (project details)
- `img/`: photos, film and icons

Plain HTML, CSS and JavaScript. No build step. Font: Mona Sans.

## Deploy

```
npx -y firebase-tools deploy --only hosting
```

---

## Contact & Profiles

- **Website:** [krishnendu-developer05.github.io/portfoliokrishnendu](https://krishnendu-developer05.github.io/portfoliokrishnendu/)
- **GitHub:** [@krishnendu-developer05](https://github.com/krishnendu-developer05)
- **LinkedIn:** [linkedin.com/in/krishnendu-roy-975970386](https://www.linkedin.com/in/krishnendu-roy-975970386)
- **Email:** [krishnenduroy607@gmail.com](mailto:krishnenduroy607@gmail.com)

---

&copy; 2026 Krishnendu Roy. All rights reserved.
