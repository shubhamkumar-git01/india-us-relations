// Highlight active section in the sticky left sidebar
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("article section[id]");
  const tocLinks = document.querySelectorAll(".toc-list a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          tocLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-18% 0px -68% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
});
