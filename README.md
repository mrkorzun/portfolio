<div align="center">

# Portfolio — Romario Korzun

**A responsive portfolio website with light and dark themes and live data from a
REST API, built with HTML, CSS, vanilla JavaScript and Vite.**

[**Live demo**](https://mrkorzun.github.io/portfolio/) ·
[Report an issue](https://github.com/mrkorzun/portfolio/issues)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-6332F6?logo=swiper&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

[![Portfolio preview on desktop and phone](docs/preview.jpg)](https://mrkorzun.github.io/portfolio/)

</div>

---

## About the project

A single-page website that presents a full-stack developer: skills, projects,
benefits of working together, answers to common questions and client reviews.
Visitors can send a collaboration request straight from the page.

|             |                                                                    |
| ----------- | ------------------------------------------------------------------ |
| **Type**    | Personal portfolio, single page                                    |
| **Role**    | Front-end development: layout, scripting, API work and deployment  |
| **Design**  | Figma mockup                                                       |
| **Layouts** | Mobile-first, fluid from 320px; breakpoints at 768px and 1280px    |

## Skills demonstrated

- **Design to code:** a Figma mockup turned into a responsive page with two
  colour themes.
- **API integration:** reading and sending data, with every failure handled.
- **JavaScript:** modular code that renders content and manages page state.
- **Choosing libraries:** ready solutions for sliders and accordions, own code
  for the rest.
- **Accessibility and performance:** keyboard support and images sized for each
  screen.
- **Delivery:** automatic build and deployment on every push.

## Screenshots

<p align="center">
  <img src="docs/mobile.jpg" width="260" alt="Portfolio on a phone" />
  &nbsp;&nbsp;
  <img src="docs/mobile-menu.jpg" width="260" alt="Full-screen mobile menu" />
</p>

![Dark theme on desktop](docs/dark.jpg)

## Challenges and solutions

| Challenge | Solution |
| --- | --- |
| The reviews API may fail or return nothing. | The slider is replaced with a "Not found" message, and a failed request also shows a notification. |
| A failed form submission must not cost the visitor their text. | The form is cleared only on success; errors explain what to fix, and the button is disabled while sending to prevent duplicates. |
| The chosen theme should survive a reload, even if storage is blocked. | The choice is saved in `localStorage` with safe fallbacks, and both theme switches stay in sync. |
| Project images must look sharp without wasting traffic. | `srcset` and `sizes` offer six widths per card, and cards load three at a time. |
| The running line of skills needs to loop without a gap. | The script clones the list and hides the copy from screen readers. |
| An open menu or dialog should not leave the page in a broken state. | Page scroll is locked while open, `Escape` closes it, and the menu closes itself when the screen reaches desktop width. |

## Tech stack

| Area | Tools |
| --- | --- |
| Markup | HTML5, `<picture>` / `srcset`, SVG sprite |
| Styles | Native CSS: custom properties for themes, nesting, Grid, Flexbox |
| Scripts | JavaScript (ES modules) |
| Libraries | [Swiper](https://swiperjs.com/) (reviews), [Accordion](https://github.com/michu2k/Accordion) (FAQ), [Axios](https://axios-http.com/) (requests), [iziToast](https://izitoast.marcelodolza.com/) (notifications) |
| API | [GoIT portfolio API](https://portfolio-js.b.goit.study/api-docs): `GET /reviews`, `POST /requests` |
| Build | Vite 8 |
| Delivery | GitHub Actions, GitHub Pages |

## Accessibility

- Labels for icon buttons; the menu button announces whether it is open.
- Visible keyboard focus on navigation, buttons and form fields.
- Reviews can be browsed with arrow keys.
- Focus returns to its previous place after the success dialog closes.
- The running line stops for users who prefer reduced motion.

## Project structure

```text
portfolio
├── .github/workflows/  # build and deploy to GitHub Pages
├── docs/               # images used in this README
├── public/             # favicon and static files
├── src/
│   ├── css/            # one stylesheet per section
│   ├── img/            # responsive images and the SVG sprite
│   ├── js/             # one module per feature
│   ├── main.js         # script entry point
│   └── style.css       # imports all stylesheets
├── index.html
└── vite.config.js
```

## Getting started

Requires [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
git clone https://github.com/mrkorzun/portfolio.git
cd portfolio
npm install
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Author

**Romario Korzun**, front-end developer

[GitHub](https://github.com/mrkorzun) ·
[LinkedIn](https://www.linkedin.com/in/mrkorzun)

## License

The source code is released under the [MIT License](LICENSE). Photos, personal
texts and project images are not covered by it. See also the
[Security Policy](SECURITY.md).

---

<sub>Completed as part of the <a href="https://goit.global/">GoIT</a> Fullstack
Developer course.</sub>
