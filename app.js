// India–US Relations: Bilateral Policy Dossier (1946–2026)
// Author: Shubham Kumar

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");

  // 1. Theme Switcher
  const saved = localStorage.getItem("dossier-theme");
  if (saved === "dark") {
    html.setAttribute("data-theme", "dark");
    if (themeBtn) themeBtn.textContent = "Light Mode";
  }

  themeBtn?.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("dossier-theme", next);
    themeBtn.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
  });

  // 2. Era Filter Tabs
  const eraButtons = document.querySelectorAll("[data-era-btn]");
  const chronoCards = document.querySelectorAll(".chrono-card");

  eraButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-era-btn");
      eraButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      chronoCards.forEach((card) => {
        const era = card.getAttribute("data-era");
        const show = target === "all" || era === target;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 3. Interactive Case Study Tabs
  const caseButtons = document.querySelectorAll("[data-case-tab]");
  const casePanels = document.querySelectorAll(".case-panel");

  caseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-case-tab");
      caseButtons.forEach((b) => b.classList.remove("active"));
      casePanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(id)?.classList.add("active");
    });
  });

  // 4. Active Nav Pill on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-pills a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
});
