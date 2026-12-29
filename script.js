// ===== Settings you'll want to change =====
// Paste a YouTube or Vimeo EMBED url, e.g.
//   "https://www.youtube.com/embed/VIDEO_ID?autoplay=1"
//   "https://player.vimeo.com/video/VIDEO_ID?autoplay=1"
const SHOWREEL_URL = "";

// ===== Nav: background on scroll + mobile menu =====
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
  document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  })
);

// ===== Hero timecode (HH:MM:SS:FF at 24fps) =====
const timecodeEl = document.getElementById("timecode");
const start = performance.now();
const pad = (n) => String(n).padStart(2, "0");
function tick(now) {
  const t = (now - start) / 1000;
  const frames = Math.floor((t % 1) * 24);
  const s = Math.floor(t) % 60;
  const m = Math.floor(t / 60) % 60;
  const h = Math.floor(t / 3600);
  timecodeEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(frames)}`;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 80}ms`;
  revealObserver.observe(el);
});

// ===== Animated stat counters =====
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const duration = 1600;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

// ===== Work filters =====
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
    });
  })
);

// ===== Showreel modal =====
const modal = document.getElementById("modal");
const modalVideo = document.getElementById("modalVideo");
const placeholder = modalVideo.innerHTML;

function openModal() {
  if (SHOWREEL_URL) {
    modalVideo.innerHTML = `<iframe src="${SHOWREEL_URL}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalVideo.innerHTML = placeholder; // stops playback
}
document.getElementById("reelBtn").addEventListener("click", openModal);
cards.forEach((c) => c.addEventListener("click", openModal));
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ===== Contact form (front-end only for now) =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("formNote");
  note.textContent = "Thanks! We'll be in touch within 24 hours. 🎬";
  e.target.reset();
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
