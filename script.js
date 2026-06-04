const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
const professionChips = document.querySelectorAll('.profession-chip');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });
}

if (professionChips.length) {
  professionChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.add('jump');
      setTimeout(() => chip.classList.remove('jump'), 400);
    });
  });
}

