document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventEvent?.();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
