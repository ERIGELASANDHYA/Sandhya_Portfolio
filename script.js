const year = document.getElementById('year');
const revealItems = document.querySelectorAll('.reveal');
const quickButtons = document.querySelectorAll('.circle-btn');
const trackedSections = Array.from(quickButtons)
  .map((button) => document.querySelector(button.getAttribute('href')))
  .filter(Boolean);

if (year) {
  year.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      quickButtons.forEach((button) => {
        const isActive = button.getAttribute('href') === `#${entry.target.id}`;
        button.classList.toggle('active', isActive);
      });
    });
  },
  { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
);

trackedSections.forEach((section) => sectionObserver.observe(section));
