const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

const revealItems = [
  ...document.querySelectorAll(
    ".section-heading, .panel, .mini-card, .timeline article, .values-row div, .tag-cloud span, .hobbies span, .contact-form"
  ),
];

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
);

revealItems.forEach((item) => {
  item.classList.add("reveal");
  revealObserver.observe(item);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

  document.querySelector("#form-note").textContent = "Opening your email app with the message ready.";
  window.location.href = `mailto:surabhi.hatta@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector("#print-page").addEventListener("click", () => {
  window.print();
});

// Glittery cursor effect - optimized
const colors = ["#7d2839", "#d97f3a", "#a03850", "#e8a052", "#6b7d2a"];
let lastGlitterTime = 0;
const glitterDelay = 30; // Only create glitter every 30ms

document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastGlitterTime > glitterDelay) {
    createGlitter(e.clientX, e.clientY);
    lastGlitterTime = now;
  }
});

function createGlitter(x, y) {
  const glitter = document.createElement("div");
  const size = Math.random() * 6 + 2;
  const offsetX = (Math.random() - 0.5) * 40;
  const offsetY = (Math.random() - 0.5) * 40;
  const color = colors[Math.floor(Math.random() * colors.length)];
  const duration = Math.random() * 600 + 300;

  glitter.style.cssText = `
    position: fixed;
    left: ${x + offsetX}px;
    top: ${y + offsetY}px;
    width: ${size}px;
    height: ${size}px;
    background: ${color};
    border-radius: 50%;
    pointer-events: none;
    box-shadow: 0 0 ${size}px ${color};
    animation: glitterFloat ${duration}ms ease-out forwards;
    z-index: 9999;
    will-change: transform, opacity;
  `;

  document.body.appendChild(glitter);

  setTimeout(() => {
    if (glitter.parentNode) {
      glitter.remove();
    }
  }, duration);
}

// Add glitter animation to stylesheet dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes glitterFloat {
   0% {
     opacity: 1;
     transform: translate(0, 0) scale(1);
   }
   100% {
     opacity: 0;
     transform: translate(${(Math.random() - 0.5) * 80}px, ${Math.random() * 80 + 40}px) scale(0);
   }
  }
`;
document.head.appendChild(style);

// Interactive hover effects on buttons and links - reduced for performance
const interactiveElements = document.querySelectorAll("a, button, .button, .panel, .mini-card");

interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", (e) => {
   for (let i = 0; i < 5; i++) {
     createGlitter(e.clientX, e.clientY);
   }
  });
});

// Add subtle glow to hero portrait on hover
const heroPortrait = document.querySelector(".hero-portrait img");
if (heroPortrait) {
  heroPortrait.addEventListener("mouseenter", () => {
    heroPortrait.style.boxShadow = "0 0 30px rgba(217, 127, 58, 0.6)";
  });
  heroPortrait.addEventListener("mouseleave", () => {
    heroPortrait.style.boxShadow = "none";
  });
}
