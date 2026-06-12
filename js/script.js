// Initialize scroll animations
AOS.init({
  duration: 800,
  easing: 'ease-out',
  once: true,
  offset: 60
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});
backToTop.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Toggle "Show All Experience"
const toggleBtn = document.getElementById('toggleBtn');
const hiddenItems = document.querySelectorAll('.hidden-item');

toggleBtn.addEventListener('click', () => {
  const isShown = hiddenItems[0].classList.contains('show');
  hiddenItems.forEach(item => item.classList.toggle('show'));
  toggleBtn.textContent = isShown ? 'Show All Experience' : 'Show Less';

  // Refresh AOS so newly visible items animate
  setTimeout(() => AOS.refreshHard(), 50);
});

// Close mobile nav menu after clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(menu);
      bsCollapse.hide();
    }
  });
});
