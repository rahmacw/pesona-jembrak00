// Header shadow saat scroll
const header = document.querySelector(".header");
const onScrollHeader = () => {
  if (window.scrollY > 4) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
};
onScrollHeader();
window.addEventListener("scroll", onScrollHeader, { passive: true });

// Intersection Observer untuk animasi masuk
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("animated");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll("[data-animate]").forEach((el) => io.observe(el));

// Scroll to top
const toTop = document.getElementById("scrollToTop");
const onScrollTopBtn = () => {
  if (window.scrollY > 300) toTop.classList.add("show");
  else toTop.classList.remove("show");
};
onScrollTopBtn();
window.addEventListener("scroll", onScrollTopBtn, { passive: true });
toTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);
