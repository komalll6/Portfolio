// Add your real URLs here before publishing.
const LINKS = {
  phone: "tel:+917696690412",
  email: "mailto:komalkalra698@gmail.com",
  linkedin: "https://www.linkedin.com/in/komal-kalra-6040312a7/",
  github: "https://github.com/komalll6",
  githubCode: "https://github.com/komalll6/Github-Analyser-using-react",
  githubDemo: "https://githubanalyser-react.netlify.app",
  komsifyCode: "https://github.com/komalll6/Movie-Dashboard-MERN",
  komsifyDemo: "https://YOUR-KOMSIFY-LIVE-URL",
  jewelleryCode: "https://github.com/komalll6/Jewellery-website",
  jewelleryDemo: "https://diamondjewellery-komal.netlify.app",
  scamlensCode: "https://github.com/komalll6",
  scamlensDemo: "https://github.com/komalll6",
  rajhansCode: "https://github.com/komalll6/Premium-React",
  rajhansDemo: "https://rajhanstailor.netlify.app",
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const header = $("#header");
const menuBtn = $("#menuBtn");
const themeToggle = $("#themeToggle");
const themeModes = [
  { name: "Neon", icon: "✦", value: "purple" },
  { name: "Dark", icon: "☾", value: "dark" },
  { name: "Light", icon: "☼", value: "light" },
];
let activeTheme = localStorage.getItem("komal-portfolio-theme") || "purple";

function applyTheme(theme) {
  const selected = themeModes.find((mode) => mode.value === theme) || themeModes[0];
  activeTheme = selected.value;
  document.documentElement.dataset.theme = activeTheme;
  if (themeToggle) {
    themeToggle.querySelector(".theme-icon").textContent = selected.icon;
    themeToggle.querySelector(".theme-label").textContent = selected.name;
    themeToggle.setAttribute("aria-label", `Current theme: ${selected.name}. Click to change theme.`);
    themeToggle.setAttribute("aria-pressed", String(activeTheme !== "light"));
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      activeTheme === "light" ? "#f6f3ff" : activeTheme === "dark" ? "#0d1117" : "#090612"
    );
}

applyTheme(activeTheme);
themeToggle?.addEventListener("click", () => {
  const currentIndex = themeModes.findIndex((mode) => mode.value === activeTheme);
  const nextTheme = themeModes[(currentIndex + 1) % themeModes.length].value;
  applyTheme(nextTheme);
  localStorage.setItem("komal-portfolio-theme", nextTheme);
});

const toastEl = $("#toast");
let toastTimer;

function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// Populate links. Empty project links remain safe and explain what needs adding.
$$("[data-link]").forEach((anchor) => {
  const value = LINKS[anchor.dataset.link];
  if (value) {
    anchor.href = value;
    if (value.startsWith("http")) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
  } else {
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      toast("Add your link in js/script.js to activate this.");
    });
  }
});

// Mobile navigation.
function closeMenu() {
  header?.classList.remove("menu-open");
  menuBtn?.setAttribute("aria-expanded", "false");
  menuBtn?.setAttribute("aria-label", "Open menu");
}

menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  header?.classList.toggle("menu-open", open);
});

$$("#navLinks a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 680) closeMenu();
});

// Smooth, cancelable anchor glide (never blocks trackpad/wheel scrolling)
let anchorRaf = null;
function glideToElement(targetEl) {
  if (!targetEl) return;
  if (anchorRaf) cancelAnimationFrame(anchorRaf);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targetEl.scrollIntoView({ behavior: "auto", block: "start" });
    return;
  }
  const offset = (header?.offsetHeight || 72) + 16;
  const startY = window.scrollY;
  const targetY = Math.max(0, targetEl.getBoundingClientRect().top + startY - offset);
  const distance = targetY - startY;
  const duration = Math.min(780, Math.max(360, Math.abs(distance) * 0.32));
  let startTime = null;
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const cancelGlide = () => {
    if (anchorRaf) {
      cancelAnimationFrame(anchorRaf);
      anchorRaf = null;
    }
  };
  window.addEventListener("wheel", cancelGlide, { passive: true, once: true });
  window.addEventListener("touchstart", cancelGlide, { passive: true, once: true });

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easeOutQuart(progress));
    if (progress < 1) {
      anchorRaf = requestAnimationFrame(step);
    } else {
      anchorRaf = null;
    }
  }
  anchorRaf = requestAnimationFrame(step);
}

$$('#navLinks a[href^="#"], a.scroll-smooth[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const id = anchor.getAttribute("href");
    const target = id && id.length > 1 ? document.querySelector(id) : null;
    if (!target) return;
    event.preventDefault();
    closeMenu();
    glideToElement(target);
  });
});

// Scroll progress, sticky header, active section state, and lightweight parallax.
const progress = $("#scrollProgress");
const sectionLinks = $$("#navLinks a");
let scrollTicking = false;

function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
  header?.classList.toggle("scrolled", window.scrollY > 12);
  document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);

  let current = "";
  $$("main section[id]").forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.42) current = section.id;
  });
  sectionLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${current}`));
  scrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  },
  { passive: true }
);
window.addEventListener("resize", updateScrollUI, { passive: true });
updateScrollUI();

// Scroll reveal with guaranteed fallback so content never stays stuck invisible.
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px 80px 0px" }
  );
  revealEls.forEach((element, index) => {
    if (element.closest(".project-list")) element.style.transitionDelay = `${(index % 3) * 70}ms`;
    if (element.getBoundingClientRect().top < window.innerHeight * 1.05) {
      element.classList.add("is-visible");
    } else {
      revealObserver.observe(element);
    }
  });
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.scrollY + window.innerHeight + 120) {
        el.classList.add("is-visible");
      }
    });
  }, 600);
} else {
  revealEls.forEach((element) => element.classList.add("is-visible"));
}

// Gentle pointer glow on devices with a fine pointer.
const glow = $("#cursorGlow");
if (window.matchMedia("(pointer: fine)").matches && glow) {
  window.addEventListener(
    "pointermove",
    (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.style.opacity = "1";
    },
    { passive: true }
  );
  document.addEventListener("pointerleave", () => {
    glow.style.opacity = "0";
  });
}

const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// =========================================================
// MERN Zoom-In Reveal & Scroll Parallax
// =========================================================
const heroSection = document.getElementById("home");
const zoomBtn = document.getElementById("zoomRevealBtn");
const zoomLabel = document.getElementById("zoomLabel");

const baseDpr = window.devicePixelRatio || 1;
let manualZoom = false;

function setZoomState(active) {
  document.documentElement.classList.toggle("is-zoomed", active);
  if (heroSection) heroSection.classList.toggle("zoom-active", active);
  if (zoomBtn) zoomBtn.setAttribute("aria-pressed", String(active));
  if (zoomLabel) {
    zoomLabel.textContent = active ? "MERN REVEALED (ZOOMED)" : "ZOOM IN FOR MERN";
  }
}

function checkBrowserZoom() {
  const visualScale = window.visualViewport ? window.visualViewport.scale : 1;
  const dprRatio = (window.devicePixelRatio || 1) / baseDpr;
  setZoomState(manualZoom || visualScale > 1.08 || dprRatio > 1.08);
}

zoomBtn?.addEventListener("click", () => {
  manualZoom = !manualZoom;
  checkBrowserZoom();
});

window.addEventListener("resize", checkBrowserZoom, { passive: true });
window.visualViewport?.addEventListener("resize", checkBrowserZoom, { passive: true });
checkBrowserZoom();

// =========================================================
// Interactive Futuristic Hero Particle Constellation
// =========================================================
const heroCanvas = document.getElementById("heroCanvas");
if (heroCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = heroCanvas.getContext("2d");
  let w = 0,
    h = 0;
  const mouse = { x: -9999, y: -9999 };
  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0005,
    vy: (Math.random() - 0.5) * 0.0005,
    r: Math.random() * 1.7 + 0.9,
  }));

  function resizeCanvas() {
    const parent = heroCanvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    w = heroCanvas.width = rect.width || window.innerWidth;
    h = heroCanvas.height = rect.height || window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  heroCanvas.parentElement?.addEventListener(
    "pointermove",
    (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    },
    { passive: true }
  );
  heroCanvas.parentElement?.addEventListener("pointerleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isPurple = document.documentElement.dataset.theme === "purple";
    const dotColor = isPurple ? "rgba(192, 132, 252, 0.7)" : "rgba(130, 135, 120, 0.35)";
    const lineRgb = isPurple ? "139, 92, 246" : "130, 135, 120";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > 1) p.vx *= -1;
      if (p.y < 0 || p.y > 1) p.vy *= -1;

      const px = p.x * w;
      const py = p.y * h;

      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const qx = q.x * w;
        const qy = q.y * h;
        const d = Math.hypot(px - qx, py - qy);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(qx, qy);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - d / 130) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      const md = Math.hypot(px - mouse.x, py - mouse.y);
      if (md < 155) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = isPurple
          ? `rgba(34, 211, 238, ${(1 - md / 155) * 0.45})`
          : `rgba(130, 135, 120, ${(1 - md / 155) * 0.3})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// Automatic resume download handler (works over http(s) and file://)
$$("[data-download-resume]").forEach((btn) => {
  btn.addEventListener("click", async (event) => {
    const url = btn.getAttribute("href") || "assets/resume.pdf";
    const filename = btn.getAttribute("download") || "Komal-Kalra-Resume.pdf";
    if (window.location.protocol === "file:") {
      toast("Downloading resume...");
      return;
    }
    event.preventDefault();
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not ok");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      toast("Downloading resume...");
    } catch (_) {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast("Downloading resume...");
    }
  });
});

// Smooth Back to Top glide (works with Lenis and native/rAF fallback)
const backToTopEls = $$('a[href="#top"], a[href="#home"], [data-back-to-top], #backToTop');
backToTopEls.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const href = btn.getAttribute("href");
    if (href && href.startsWith("#")) event.preventDefault();
    closeMenu();

    const homeTarget = document.getElementById("home") || document.documentElement;
    if (typeof lenisInstance !== "undefined" && lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.15 });
      history.replaceState(null, "", "#home");
      return;
    }

    if (typeof glideToElement === "function") {
      glideToElement(homeTarget);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    history.replaceState(null, "", "#home");
  });
});