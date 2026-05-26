const scrollShells = document.querySelectorAll("[data-scroll-shell]");

scrollShells.forEach((shell) => {
  const track = shell.querySelector("[data-scroll]");
  const prev = shell.querySelector("[data-scroll-btn='prev']");
  const next = shell.querySelector("[data-scroll-btn='next']");

  if (!track) return;

  const getStep = () => {
    const firstCard = track.querySelector("li");
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || 0);
    const width = firstCard ? firstCard.getBoundingClientRect().width : 280;
    return width + gap;
  };

  const updateButtons = () => {
    if (!prev || !next) return;
    const maxScroll = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= maxScroll;
  };

  const scrollByCard = (direction) => {
    track.scrollBy({ left: getStep() * direction, behavior: "smooth" });
  };

  prev?.addEventListener("click", () => scrollByCard(-1));
  next?.addEventListener("click", () => scrollByCard(1));
  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();
});

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));
