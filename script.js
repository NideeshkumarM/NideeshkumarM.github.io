document.documentElement.classList.add("js");

// Phone menu
const button = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
  button.textContent = open ? "Close" : "Menu";
}
button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); button.focus(); }
});

// Fade in blocks that start below the screen
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("wait");
        observer.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add("wait");
      observer.observe(el);
    }
  });
}

// Highlight the menu item for the section on screen
const links = [...menu.querySelectorAll('a[href^="#"]')];
function markCurrent() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = links[0];
  links.forEach((link) => {
    const top = document.querySelector(link.hash).getBoundingClientRect().top;
    // About and Skills sit side by side on wide screens, so keep the first one
    if (top < 160 && top > document.querySelector(current.hash).getBoundingClientRect().top + 4) current = link;
  });
  if (atEnd && scrollY > 0) current = links[links.length - 1];
  links.forEach((link) => link === current ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current"));
}
addEventListener("scroll", markCurrent, { passive: true });
markCurrent();
