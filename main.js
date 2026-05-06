// Init Lucide icons
if (typeof lucide !== 'undefined') lucide.createIcons();

// ===== PROBLEM CARD STAGGER — samo na mobilnom =====
(function() {
  // Samo na mobilnom (≤768px), bez uticaja na desktop
  if (window.innerWidth > 768) return;

  const section = document.querySelector('.problem');
  if (!section) return;

  const cards = section.querySelectorAll('.problem-card');
  if (!cards.length) return;

  // Dodaj početno stanje (skrivene kartice)
  cards.forEach(card => card.classList.add('card-anim'));

  // IntersectionObserver — fire kada 25% sekcije bude vidljivo
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;

      // Stagger: svaka kartica sa malim odmakom
      cards.forEach(function(card, i) {
        setTimeout(function() {
          card.classList.add('card-in');

          // Oslobodi will-change posle animacije (performance)
          card.addEventListener('animationend', function() {
            card.style.willChange = 'auto';
          }, { once: true });
        }, i * 0); // delay je u CSS-u, ovde samo triggering
      });

      // Unobserve posle prvog okidanja
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.25,
    rootMargin: '0px 0px -40px 0px'
  });

  observer.observe(section);
})();

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  navMenu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.section, .service-card, .review-card, .product-card, .value-card, .problem-card, .info-card');
revealEls.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// Filter buttons (shop page)
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Add to cart
let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', function() {
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;
    this.textContent = '✓ Dodato';
    this.style.background = '#22a99d';
    setTimeout(() => {
      this.textContent = 'Dodaj u Korpu';
      this.style.background = '';
    }, 1800);
  });
});

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('[type="submit"]');
    btn.textContent = '✓ Poruka poslata!';
    btn.style.background = '#22a99d';
    setTimeout(() => {
      btn.textContent = 'Pošalji Poruku';
      btn.style.background = '';
      this.reset();
    }, 3000);
  });
}

// Booking form
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('[type="submit"]');
    btn.textContent = '✓ Termin zakazan!';
    btn.style.background = '#22a99d';
    setTimeout(() => {
      btn.textContent = 'Zakaži Pregled';
      btn.style.background = '';
      this.reset();
    }, 3000);
  });
}
