// Header shadow saat scroll
const header = document.querySelector(".header");
const onScrollHeader = () => {
  if (window.scrollY > 4) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
};
onScrollHeader();
window.addEventListener("scroll", onScrollHeader, { passive: true });

// Searching
function searchKesenian() {
  let input = document.getElementById("searchKesenian").value.toLowerCase();
  let cards = document.querySelectorAll("#kesenianList .detail-card");

  cards.forEach((card) => {
    let text = card.textContent.toLowerCase();
    if (text.includes(input)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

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

// Toggle galeri mini (event delegation)
document.querySelector(".detail-list").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-gallery");
  if (!btn) return;
  const gallery = btn.nextElementSibling;
  if (!gallery || !gallery.classList.contains("gallery-mini")) return;

  gallery.classList.toggle("open");
  const isOpen = gallery.classList.contains("open");
  btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  gallery.setAttribute("aria-hidden", isOpen ? "false" : "true");
  btn.textContent = isOpen ? "Tutup Foto" : "Lihat Foto Selengkapnya";
});

function toggleContact(btn) {
  const card = btn.closest(".content");
  const contactBox = card.querySelector(".contact-container");

  if (contactBox.style.display === "block") {
    contactBox.style.display = "none";
    btn.textContent = "📞 Hubungi Kontak"; // kembali ke teks awal
  } else {
    contactBox.style.display = "block";
    btn.textContent = "❌ Tutup Kontak"; // berubah jadi tombol tutup
  }
}

function toggleMap(btn) {
  const card = btn.closest(".content");
  const mapBox = card.querySelector(".map-container");

  if (mapBox.style.display === "block") {
    mapBox.style.display = "none";
    btn.textContent = "📍 Lihat Lokasi"; // kembali ke teks awal
  } else {
    mapBox.style.display = "block";
    btn.textContent = "❌ Tutup Lokasi"; // berubah jadi tombol tutup
  }
}
