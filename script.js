/* ═══════════════════════════════════════════
   NAVBAR — shrink on scroll + mobile toggle
═══════════════════════════════════════════ */
const navbar = document.getElementById("navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true },
);

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile nav on link click
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ═══════════════════════════════════════════
   SCROLL FADE-IN — IntersectionObserver
═══════════════════════════════════════════ */
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 },
);

document.querySelectorAll(".fade-in").forEach((el) => fadeObserver.observe(el));

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK — highlights on scroll
═══════════════════════════════════════════ */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => {
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + entry.target.id,
          );
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);

sections.forEach((s) => activeObserver.observe(s));

/* ═══════════════════════════════════════════
   SKILL CHIPS — staggered entrance delay
═══════════════════════════════════════════ */
document.querySelectorAll(".skill-chip").forEach((chip, i) => {
  chip.style.transitionDelay = `${i * 55}ms`;
});

/* ═══════════════════════════════════════════
   CONTACT FORM — validation & submission
═══════════════════════════════════════════ */
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameEl = contactForm.querySelector("#name");
    const emailEl = contactForm.querySelector("#email");
    const messageEl = contactForm.querySelector("#message");
    const submitBtn = contactForm.querySelector(".form-submit");

    // Clear previous errors
    [nameEl, emailEl, messageEl].forEach((el) => el.classList.remove("error"));
    formNote.textContent = "";
    formNote.className = "form-note";

    // Validate
    let valid = true;

    if (!nameEl.value.trim()) {
      nameEl.classList.add("error");
      valid = false;
    }

    if (!emailEl.value.trim() || !isValidEmail(emailEl.value)) {
      emailEl.classList.add("error");
      valid = false;
    }

    if (!messageEl.value.trim()) {
      messageEl.classList.add("error");
      valid = false;
    }

    if (!valid) {
      formNote.textContent = "Please fill in all required fields correctly.";
      formNote.classList.add("error");
      return;
    }

    // Simulate submission (replace with your actual endpoint / EmailJS / Formspree)
    submitBtn.classList.add("loading");
    submitBtn.querySelector(".btn-text").textContent = "Sending…";

    try {
      // ── REPLACE THIS with your real form handler ──────────────────────────
      // Example with Formspree:
      //   const res = await fetch('https://formspree.io/f/YOUR_ID', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      //     body: JSON.stringify({
      //       name:    nameEl.value,
      //       email:   emailEl.value,
      //       subject: contactForm.querySelector('#subject').value,
      //       message: messageEl.value,
      //     }),
      //   });
      //   if (!res.ok) throw new Error('Server error');
      // ─────────────────────────────────────────────────────────────────────

      // Fake delay for demo
      await sleep(1200);

      formNote.textContent = "✓ Message sent! I'll get back to you soon.";
      formNote.classList.add("success");
      contactForm.reset();
    } catch {
      formNote.textContent =
        "Something went wrong. Please try emailing me directly.";
      formNote.classList.add("error");
    } finally {
      submitBtn.classList.remove("loading");
      submitBtn.querySelector(".btn-text").textContent = "Send Message";
    }
  });
}

// Helpers
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Date
const date = document.querySelector(".date");
const currentYear = new Date().getFullYear();
date.textContent = currentYear;

/* ═══════════════════════════════════════════
   SMOOTH SCROLL — offset for fixed navbar
═══════════════════════════════════════════ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();

    const navH = navbar.getBoundingClientRect().height;
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;

    window.scrollTo({ top, behavior: "smooth" });
  });
});
