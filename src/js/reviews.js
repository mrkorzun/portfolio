import axios from "axios";
import iziToast from "izitoast";
import Swiper from "swiper";
import { Navigation, Keyboard, A11y } from "swiper/modules";
import "swiper/css";

const swiperEl = document.querySelector(".reviews-swiper");
const list = document.querySelector(".reviews-list");
const empty = document.querySelector(".reviews-empty");
const nav = document.querySelector(".reviews-nav");

const createSlide = ({ author, avatar_url, review }) => `
  <li class="swiper-slide review-card">
    <p class="review-text">${review}</p>
    <div class="review-author">
      <img class="review-avatar" src="${avatar_url}" alt="${author}" width="40" height="40" loading="lazy" />
      <p class="review-name">${author}</p>
    </div>
  </li>`;

function showNotFound() {
  swiperEl.hidden = true;
  nav.hidden = true;
  empty.hidden = false;
}

async function loadReviews() {
  try {
    const { data } = await axios.get(
      "https://portfolio-js.b.goit.study/api/reviews",
    );
    if (!Array.isArray(data) || data.length === 0) return showNotFound();

    list.innerHTML = data.map(createSlide).join("");

    new Swiper(swiperEl, {
      modules: [Navigation, Keyboard, A11y],
      slidesPerView: 1,
      spaceBetween: 16,
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 24 },
        1280: { slidesPerView: 2, spaceBetween: 24 },
      },
      navigation: { prevEl: ".reviews-prev", nextEl: ".reviews-next" },
      keyboard: { enabled: true, onlyInViewport: true },
      a11y: { enabled: true },
    });
  } catch (error) {
    showNotFound();
    iziToast.error({
      message: "Failed to load reviews. Please try again later.",
      position: "topRight",
    });
  }
}

loadReviews();
