// ---------- Hamburger menu (animasi slide) ----------
const btn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");

function setMenu(open) {
  menu.classList.toggle("grid-rows-[1fr]", open);
  menu.classList.toggle("grid-rows-[0fr]", !open);
  menu.classList.toggle("invisible", !open);
  iconOpen.classList.toggle("hidden", open);
  iconClose.classList.toggle("hidden", !open);
  btn.setAttribute("aria-expanded", open);
}

btn.addEventListener("click", () => {
  setMenu(btn.getAttribute("aria-expanded") !== "true");
});

// Tutup menu setelah link diklik
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});