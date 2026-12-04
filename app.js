// India – US Relations (1946–2026) | Interactive Reader Controls
// Author: Shubham Kumar | Reg. No. 12325343 | Course: SSC233 (CA III)

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const progressBar = document.getElementById("progressBar");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const printBtn = document.getElementById("printBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const copyCitationBtn = document.getElementById("copyCitationBtn");

  // 1. Theme Toggle with localStorage persistence
  const savedTheme = localStorage.getItem("ssc233-theme");
  if (savedTheme === "dark") {
    html.setAttribute("data-theme", "dark");
    if (themeLabel) themeLabel.textContent = "Light";
  }

  themeToggle?.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    html.setAttribute("data-theme", nextTheme);
    localStorage.setItem("ssc233-theme", nextTheme);
    if (themeLabel) themeLabel.textContent = nextTheme === "dark" ? "Light" : "Dark";
  });

  // 2. Print / Save PDF
  printBtn?.addEventListener("click", () => {
    window.print();
  });

  // 3. Mobile Navigation Toggle
  mobileMenuBtn?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // 4. Reading Progress Bar
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) {
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // 5. Active Section Highlighting in TOC & Header
  const sections = document.querySelectorAll("section[id]");
  const tocLinks = document.querySelectorAll(".toc-list a, .nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          tocLinks.forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-20% 0px -68% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));

  // 6. Interactive Timeline Era Filter
  const timelineButtons = document.querySelectorAll("[data-timeline-filter]");
  const timelineItems = document.querySelectorAll(".timeline-item");

  timelineButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-timeline-filter");
      timelineButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      timelineItems.forEach((item) => {
        const era = item.getAttribute("data-era");
        const visible = filter === "all" || era === filter;
        item.classList.toggle("hidden", !visible);
      });
    });
  });

  // 7. Interactive Policy Status Clarifier Filter
  const statusButtons = document.querySelectorAll("[data-status-filter]");
  const statusCards = document.querySelectorAll(".status-card");

  statusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-status-filter");
      statusButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      statusCards.forEach((card) => {
        const type = card.getAttribute("data-status");
        const visible = filter === "all" || type === filter;
        card.classList.toggle("hidden", !visible);
      });
    });
  });

  // 8. Copy Citation Helper
  copyCitationBtn?.addEventListener("click", async () => {
    const url = window.location.href;
    const citation = `Kumar, Shubham (Reg. No. 12325343). "India – US Relations: Diplomacy, trade, defence and scientific cooperation." Course SSC233 (CA III), December 2026. ${url}`;
    try {
      await navigator.clipboard.writeText(citation);
      const original = copyCitationBtn.textContent;
      copyCitationBtn.textContent = "Citation Copied";
      setTimeout(() => {
        copyCitationBtn.textContent = original;
      }, 2000);
    } catch {
      copyCitationBtn.textContent = "Copy manually above";
    }
  });
});
