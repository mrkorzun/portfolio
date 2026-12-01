import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import spriteUrl from "../img/icons.svg?url";
import { projects } from "./projects-data.js";

const STEP = 3;

const list = document.querySelector(".projects-list");
const moreBtn = document.querySelector(".projects-more");

const createCard = ({ title, stack, github, img }) => `
  <li class="project-card">
    <img
      class="project-card-img"
      src="${img.l}"
      srcset="${img.s} 320w, ${img.s2} 640w, ${img.m} 704w, ${img.m2} 1408w, ${img.l} 1008w, ${img.l2} 2016w"
      sizes="(min-width: 1280px) 1008px, (min-width: 768px) 704px, calc(100vw - 40px)"
      alt="${title} preview"
      loading="lazy"
    />
    <div class="project-card-info">
      <p class="project-card-stack">${stack}</p>
      <h3 class="project-card-title">
        <a class="project-card-title-link" href="${github}" target="_blank" rel="noopener noreferrer">${title}</a>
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

let loadedCount = 0;

function loadMoreProjects() {
  const projectsToLoad = projects.slice(loadedCount, loadedCount + STEP);

  list.insertAdjacentHTML("beforeend", projectsToLoad.map(createCard).join(""));
  loadedCount += projectsToLoad.length;

  moreBtn.hidden = loadedCount >= projects.length;
}

loadMoreProjects();

moreBtn.addEventListener("click", () => {
  loadMoreProjects();

  if (moreBtn.hidden) {
    iziToast.info({
      message: "All projects are loaded.",
      position: "bottomCenter",
      backgroundColor: "var(--accent-green)",
      messageColor: "var(--on-accent)",
      iconColor: "var(--on-accent)",
    });
  }
});
