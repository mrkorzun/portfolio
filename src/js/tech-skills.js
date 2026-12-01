document.querySelectorAll(".tech-skills-list").forEach((list) => {
  const clone = list.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  list.after(clone);
});
