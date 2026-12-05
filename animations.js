// Scroll-reveal: fades elements in as they enter the screen.
// Works on both index.html and about.html without editing their HTML.
(function () {
  const selector = [
    '.section-eyebrow', '.landmarks h2', '.card',
    '.about-text', '.about-figure',
    '.cta-text', '.cta-image'
  ].join(',');

  const items = document.querySelectorAll(selector);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);   // animate only once
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el) => {
    // stagger cards in each row (0s, 0.12s, 0.24s)
    if (el.classList.contains('card')) {
      const pos = [...el.parentNode.children].indexOf(el) % 3;
      el.style.setProperty('--d', (pos * 0.12) + 's');
    }
    el.classList.add('reveal');
    observer.observe(el);
  });
})();