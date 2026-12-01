import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { projects } from "./projects-data.js";
import spriteUrl from "../img/icons.svg?url";

const STEP = 3;

// Vite не трогает пути в строках JS, поэтому картинки собираем через glob:
// так они попадут в сборку с правильными именами.
const images = import.meta.glob("../img/{320,768,1280}/*@{1x,2x}.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const imageUrl = (size, slug, scale) =>
  images[`../img/${size}/${slug}@${scale}x.jpg`];

//-------------------------------------------------------- //

const list = document.querySelector(".projects-list");
const moreBtn = document.querySelector(".projects-more");
let shown = 0;

function createCard({ slug, title, stack, github, height }) {
  const set = (size) =>
    `${imageUrl(size, slug, 1)} 1x, ${imageUrl(size, slug, 2)} 2x`;

  return `
    <li class="project-card">
      <picture>
        <source media="(min-width: 1280px)" srcset="${set(1280)}" />
        <source media="(min-width: 768px)" srcset="${set(768)}" />
        <img
          class="project-card-img"
          src="${imageUrl(320, slug, 1)}"
          srcset="${set(320)}"
          alt="${title} preview"
          width="320"
          height="${height}"
          loading="lazy"
        />
      </picture>
      <div class="project-card-info">
        <p class="project-card-stack">${stack}</p>
       <h3 class="project-card-title">
            <a
                class="project-card-title-link"
                href="${github}"
                target="_blank"
                rel="noopener noreferrer"
            >${title}</a>
        </h3>
        <a
          class="project-card-link"
          href="${github}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit ${title} on GitHub"
        >
          <svg width="24" height="24" aria-hidden="true">
            <use href="${spriteUrl}#icon-arrow-up-right"></use>
          </svg>
          Visit
        </a>
      </div>
    </li>`;
}

function showMore({ byClick }) {
  const step = projects.slice(shown, shown + STEP);
  const firstNewIndex = shown;

  list.insertAdjacentHTML("beforeend", step.map(createCard).join(""));
  shown += step.length;

  if (byClick && step.length) {
    const firstNew = list.children[firstNewIndex];
    firstNew.querySelector("a").focus({ preventScroll: true });
    firstNew.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (shown >= projects.length) {
    moreBtn.hidden = true;

    if (byClick) {
      iziToast.info({
        title: "That's all",
        message: "All projects are loaded.",
        position: "bottomCenter",
        timeout: 4000,
        backgroundColor: "var(--accent-green)",
        titleColor: "var(--on-accent)",
        messageColor: "var(--on-accent)",
        iconColor: "var(--on-accent)",
        progressBarColor: "var(--on-accent)",
        theme:
          document.documentElement.dataset.theme === "dark" ? "dark" : "light",
      });
    }
  }
}

if (list && moreBtn) {
  if (projects.length === 0) {
    moreBtn.hidden = true;
    iziToast.warning({ message: "No projects yet.", position: "topRight" });
  } else {
    showMore({ byClick: false });
    moreBtn.addEventListener("click", () => showMore({ byClick: true }));
  }
}
