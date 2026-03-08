const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const jumpButtons = document.querySelectorAll('[data-jump]');
const glassCards = document.querySelectorAll('.glass-hover');

function showPage(pageId) {
  pages.forEach(page => page.classList.remove('active'));
  navButtons.forEach(button => button.classList.remove('active'));

  const targetPage = document.getElementById(pageId);
  const targetButton = document.querySelector(`.nav-btn[data-page="${pageId}"]`);

  if (targetPage) targetPage.classList.add('active');
  if (targetButton) targetButton.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

jumpButtons.forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.jump);
  });
});

glassCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.18), rgba(255,255,255,0.08) 18%, rgba(255,255,255,0.04) 36%),
      linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05))
    `;
  });

  card.addEventListener('mouseleave', () => {
    card.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0.045))';
  });
});
