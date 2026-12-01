const backdrop = document.querySelector("#mobile-menu");
const burger = document.querySelector(".burger");
const closeBtn = document.querySelector(".modal-close");

const desktop = window.matchMedia("(min-width: 1280px)");

function openMenu() {
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  burger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  burger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

burger.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);

// клик по пункту меню — закрыть
backdrop.querySelectorAll(".modal-nav-link, .btn-modal-order").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeMenu();
});

// ушли на десктоп — закрыть и снять блокировку скролла
desktop.addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});
