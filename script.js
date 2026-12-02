const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenuOpen(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

toggle.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("open"));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  setMenuOpen(false);
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenuOpen(false);
    toggle.focus();
  }
});
document.querySelectorAll("#year").forEach(year => {
  year.textContent = new Date().getFullYear();
});
