/* ============================================================
   script.js  -  all the interactions for the portfolio
   1. Project data (edit this)
   2. Curtain (page wipe)
   3. Scroll fade-in
   4. Navigation
   5. Hero mouse movement
   6. Marquee
   7. About tabs
   8. Projects
   9. Contact (copy email + form)
   ============================================================ */

/* ---------- 1. YOUR PROJECTS (edit this) ---------- */
const PROJECTS = [
  { title: "Intercodam", year: "2026", text: "Built and maintained a GoHighLevel business website for Intercodam, a Netherlands-based tile and bathroom showroom. Configured website content and customer-facing pages while supporting the backend setup for appointments and lead management.", tags: ["GoHighLevel", "Website Management", "Backend", "CRM"], live: "https://intercodam.com/", code: "#", image: "assets/intercodam.webp", colors: ["#0c0f0d", "#18c964"] },
  { title: "BalayHub", year: "2026", text: "Created a browser-based real estate platform for residential and commercial listings in Butuan City. Users can browse properties, save favorites, and submit viewing requests through a responsive Vue 3 interface.", tags: ["Nuxt 3", "Vue 3", "Pinia", "Frontend"], live: "https://daijoubu-desuka.github.io/balay-hub/", code: "https://github.com/daijoubu-desuka/balay-hub", image: "assets/balay-hub.webp", colors: ["#0b8a43", "#b8f578"] },
  { title: "VisionGuard", year: "2026", text: "Developed a Python computer vision application for real-time drowsiness detection, facial expression analysis, motion-based people counting, color tracking, event logging, and screenshot capture.", tags: ["Python", "OpenCV", "Computer Vision", "Monitoring"], live: "#", code: "https://github.com/daijoubu-desuka/vision-guard", image: "assets/vision-guard.webp", colors: ["#14382a", "#6ee8be"] },
  { title: "Hakuchi", year: "2026", text: "Built a personal HTML and CSS web project showcasing a profile, technical skills, education, project experience, and contact section. It was created as a hands-on activity to practice basic web development and page structure.", tags: ["HTML", "CSS", "Web Design"], live: "https://daijoubu-desuka.github.io/hakuchi/", code: "https://github.com/daijoubu-desuka/hakuchi", image: "assets/hakuchi.webp", colors: ["#18c964", "#0c0f0d"] },
];

const EMAIL = "anthonyadlawon2005@gmail.com";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Small helper: restart a CSS animation on an element */
function replayAnimation(el) {
  el.style.animation = "none";
  requestAnimationFrame(() => {
    el.style.animation = "";
  });
}

/* ---------- Year in the page ---------- */
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

/* ---------- 2. CURTAIN ---------- */
const curtain = document.getElementById("curtain");

function setPhase(phase) {
  // phase is "intro", "cover", "reveal" or "idle"
  curtain.className = phase === "idle" ? "curtain" : "curtain " + phase;
}

if (reducedMotion) {
  setPhase("idle");
} else {
  // On first load: show the curtain, then lift it
  setTimeout(() => setPhase("reveal"), 950);
  setTimeout(() => setPhase("idle"), 1700);
}

/* ---------- 3. SCROLL FADE-IN ---------- */
const fadeEls = document.querySelectorAll(".fade");
if ("IntersectionObserver" in window) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach((el) => fadeObserver.observe(el));
} else {
  fadeEls.forEach((el) => el.classList.add("is-in"));
}

/* ---------- 4. NAVIGATION (shadow on scroll + active link) ---------- */
const nav = document.getElementById("nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("site-menu");

function clearUrlHash() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

clearUrlHash();
setTimeout(clearUrlHash, 0);
window.addEventListener("load", clearUrlHash, { once: true });

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  navLinks.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  navLinks.classList.toggle("open", !isExpanded);
});

document.querySelectorAll("[data-scroll]").forEach((control) => {
  control.addEventListener("click", () => {
    const target = document.getElementById(control.dataset.scroll);
    if (!target) return;
    closeMenu();
    clearUrlHash();
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});

const sectionLinks = [...navLinks.querySelectorAll(".nav-link[data-scroll]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const isActive = link.dataset.scroll === entry.target.id;
        link.classList.toggle("active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sectionLinks.forEach((link) => {
    const section = document.getElementById(link.dataset.scroll);
    if (section) sectionObserver.observe(section);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

/* ---------- 5. HERO MOUSE MOVEMENT ---------- */
const hero = document.getElementById("hero");
if (hero) {
  hero.addEventListener("mousemove", (e) => {
    if (reducedMotion) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 2);
    hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 2);
  });
}

/* ---------- 6. MARQUEE ---------- */
// Collect every real skill chip (skip the [placeholders]) and repeat them
// so the scrolling strip never runs out.
const skillNames = [...document.querySelectorAll("#skills .chip")]
  .map((chip) => chip.textContent.trim())
  .filter((name) => !name.startsWith("["));

const marqueeTrack = document.getElementById("marqueeTrack");
if (marqueeTrack) {
  marqueeTrack.replaceChildren();

  // Two identical groups keep the loop seamless: at -50%, the second
  // group is exactly where the first started.
  for (let i = 0; i < 2; i++) {
    const group = document.createElement("div");
    group.className = "marquee-group";
    group.setAttribute("aria-hidden", "true");
    skillNames.forEach((name) => {
      const item = document.createElement("span");
      item.className = "marquee-item";
      item.textContent = name;
      group.appendChild(item);
    });
    marqueeTrack.appendChild(group);
  }
}

/* ---------- 7. ABOUT TABS ---------- */
const aboutTabs = document.querySelectorAll("#aboutTabs .tab");
const aboutPanels = document.querySelectorAll("[data-panel]");

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateAboutTab(tab);
  });
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...aboutTabs];
    const currentIndex = tabs.indexOf(tab);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    activateAboutTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });

  function activateAboutTab(activeTab) {
    aboutTabs.forEach((t) => {
      const isActive = t === activeTab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", isActive);
      t.setAttribute("tabindex", isActive ? "0" : "-1");
    });
    aboutPanels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== activeTab.dataset.tab;
    });
  }
});

/* ---------- 8. PROJECTS ---------- */
const projectList = document.getElementById("projectList");
const projectPic = document.getElementById("projectPic");
const projectInfo = document.getElementById("projectInfo");

if (projectList) {
  // Build one button per project
  PROJECTS.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-tab";
    btn.setAttribute("role", "tab");
    btn.id = "projectTab-" + i;
    btn.setAttribute("aria-controls", "projectInfo");
    btn.setAttribute("aria-selected", "false");
    btn.setAttribute("tabindex", "-1");
    btn.textContent = p.title;
    btn.addEventListener("click", () => showProject(i));
    btn.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const buttons = [...projectList.children];
      let nextIndex = i;
      if (event.key === "ArrowRight") nextIndex = (i + 1) % buttons.length;
      if (event.key === "ArrowLeft") nextIndex = (i - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = buttons.length - 1;
      showProject(nextIndex);
      buttons[nextIndex].focus();
    });
    projectList.appendChild(btn);
  });

  function showProject(index) {
    const p = PROJECTS[index];

    // highlight the active button
    [...projectList.children].forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
      btn.setAttribute("aria-selected", i === index);
      btn.setAttribute("tabindex", i === index ? "0" : "-1");
    });
    projectInfo.setAttribute("aria-labelledby", "projectTab-" + index);

    // fill in the text
    document.getElementById("projectYear").textContent = p.year;
    document.getElementById("projectTitle").textContent = p.title;
    document.getElementById("projectText").textContent = p.text;
    document.getElementById("projectCaption").textContent = p.title;
    const liveLink = document.getElementById("projectLive");
    const codeLink = document.getElementById("projectCode");
    liveLink.href = p.live;
    codeLink.href = p.code;
    liveLink.hidden = p.live === "#";
    codeLink.hidden = p.code === "#";
    const projectShot = document.getElementById("projectShot");
    projectShot.style.background =
      "linear-gradient(150deg, " + p.colors[0] + ", " + p.colors[1] + ")";
    const projectImage = document.createElement("img");
    projectImage.src = p.image;
    projectImage.alt = p.title + " project screenshot";
    projectImage.width = 1000;
    projectImage.height = 625;
    projectImage.loading = "lazy";
    projectImage.decoding = "async";
    projectShot.replaceChildren(projectImage);

    const tags = document.getElementById("projectTags");
    tags.innerHTML = "";
    p.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    });

    // replay the little entrance animations
    replayAnimation(projectPic);
    replayAnimation(projectInfo);
  }

  showProject(0);
}

/* ---------- 9. CONTACT ---------- */
const emailLink = document.getElementById("emailLink");
if (emailLink) {
  emailLink.href = "mailto:" + EMAIL;
  emailLink.textContent = EMAIL;

  const copyBtn = document.getElementById("copyBtn");
  copyBtn.addEventListener("click", async () => {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copied = true;
      } catch (_) {}
    }
    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
      textarea.remove();
    }
    copyBtn.textContent = copied ? "Copied" : "Copy failed";
    setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
  });

  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent("Portfolio inquiry from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + senderEmail + "\n\n" + message
    );
    formNote.textContent = "Opening your email app to send this message.";
    formNote.hidden = false;
    window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  });
}
