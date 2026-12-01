import axios from "axios";
import iziToast from "izitoast";

const API_URL = "https://portfolio-js.b.goit.study/api/requests";

const form = document.querySelector(".contacts-form");
const submitBtn = form.querySelector(".contacts-btn");
const backdrop = document.querySelector("#success-modal");
const titleEl = backdrop.querySelector(".success-title");
const textEl = backdrop.querySelector(".success-text");
const closeBtn = backdrop.querySelector(".success-close");

let lastFocused = null;

function openModal({ title, message }) {
  titleEl.textContent = title ?? "Thank you for your interest in cooperation!";
  textEl.textContent = message ?? "The manager will contact you shortly.";

  lastFocused = document.activeElement;
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closeModal() {
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocused?.focus();
}

closeBtn.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && backdrop.classList.contains("is-open"))
    closeModal();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // нативная валидация, включая pattern для email
  if (!form.reportValidity()) return;

  const email = form.elements.email.value.trim();
  const comment = form.elements.message.value.trim();

  if (!comment) {
    iziToast.warning({
      message: "Please enter your message.",
      position: "topRight",
    });
    return;
  }

  submitBtn.disabled = true; // защита от двойной отправки

  try {
    const { data } = await axios.post(API_URL, { email, comment });
    form.reset(); // очищаем форму только при успехе
    openModal(data);
  } catch (error) {
    // форму НЕ очищаем: пользователь может поправить данные и отправить снова
    const message =
      error.response?.status === 400
        ? "Invalid data. Please check your email and message and try again."
        : "Something went wrong. Please try again later.";
    iziToast.error({ message, position: "topRight" });
  } finally {
    submitBtn.disabled = false;
  }
});
