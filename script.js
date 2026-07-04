/* ===========================
   LOADER
=========================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
  }
});

/* ===========================
   STICKY NAVBAR
=========================== */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (!navbar) return;
  navbar.classList.toggle("scrolled", window.scrollY > 80);
});

/* ===========================
   MOBILE MENU
=========================== */
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuBtn.querySelector("i")?.classList.toggle("fa-bars");
    menuBtn.querySelector("i")?.classList.toggle("fa-xmark");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  });
}

/* ===========================
   SMOOTH SCROLL
=========================== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ===========================
   SCROLL REVEAL
=========================== */
const reveals = document.querySelectorAll(".fade-up");
function revealElements() {
  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
}
window.addEventListener("scroll", revealElements);
revealElements();

/* ===========================
   ACTIVE NAVIGATION
=========================== */
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

/* ===========================
   BACK TO TOP BUTTON
=========================== */
const topBtn = document.createElement("button");
topBtn.id = "topBtn";
topBtn.innerHTML = "↑";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 500 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===========================
   IMAGE HOVER EFFECT
=========================== */
document.querySelectorAll(".gallery img").forEach((image) => {
  image.addEventListener("click", () => {
    image.classList.toggle("zoom");
  });
});

/* ===========================
   CONTACT FORM
=========================== */
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    alert("Thank you! Your message has been sent.");
    form.reset();
  });
}

/* ===========================
   MENU CARD ANIMATION
=========================== */
document.querySelectorAll(".menu-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-15px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

/* ===========================
   CURRENT YEAR
=========================== */
const footer = document.querySelector("footer p");
if (footer) {
  footer.innerHTML = `© ${new Date().getFullYear()} Villa 167 Cafe. All Rights Reserved.`;
}

