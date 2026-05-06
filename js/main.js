/* ==========================================
   GUADALUPE'S — MAIN JAVASCRIPT
   ========================================== */

/* =========================================
   TRANSLATIONS
   ========================================= */
const i18n = {
  en: {
    // Nav
    'nav-about':    'About',
    'nav-menu':     'Menu',
    'nav-reviews':  'Reviews',
    'nav-hours':    'Hours',
    'nav-contact':  'Order / Contact',
    // Hero
    'hero-eyebrow':  'Authentic Homemade Mexican Cooking',
    'hero-subtitle': 'Freshly made tortillas, bold flavors, and the warmth of home —<br />right here in Milbank, South Dakota.',
    'hero-btn-menu': 'See Our Menu',
    'hero-btn-hours':'Hours & Location',
    'badge-food':       'Food',
    'badge-atmosphere': 'Atmosphere',
    'badge-service':    'Service',
    'hero-scroll': 'Scroll to explore',
    // About
    'about-eyebrow': 'Our Story',
    'about-title':   'Sabor de casa.<br /><em>The taste of home.</em>',
    'about-text1':   'At Guadalupe\'s, every dish is a labor of love. We believe great Mexican food starts with great ingredients — and with hands that know the craft. From our handmade tortillas pressed fresh each day, to our vibrant Mexican fruit drinks and snow cones, everything is made the way it\'s meant to be: <strong>authentic and from scratch</strong>.',
    'about-text2':   'Located in the heart of Milbank at 105 S Main St, we\'re your neighborhood spot for a quick, delicious lunch or a full catered event. Come as you are and leave full and happy.',
    'about-h1':  'Handmade Tortillas',
    'about-h2':  'Mexican Fruit Drinks',
    'about-h3':  'Mexican Snow Cones',
    'about-h4':  'Catering Available',
    'about-stat':'Happy Reviews',
    // Menu
    'menu-eyebrow':  'What We Serve',
    'menu-title':    'Our Menu',
    'menu-subtitle': 'Fresh, bold, and made with love. Every bite tells a story.',
    'tab-mains':    'Main Dishes',
    'tab-drinks':   'Drinks & Desserts',
    'tab-catering': 'Catering',
    // Menu items
    'item-tacos-name':      'Street Tacos',
    'item-tacos-desc':      'Soft corn tortillas topped with your choice of filling, fresh cilantro, onion, and salsa verde.',
    'item-tacoplate-name':  'Taco Plate',
    'item-tacoplate-desc':  'A generous plate of tacos served with rice, beans, and all the fixings.',
    'item-burrito-name':    'Burritos',
    'item-burrito-desc':    'Packed with seasoned meat, rice, beans, cheese, sour cream, and pico de gallo — wrapped in a freshly made flour tortilla.',
    'item-quesadilla-name': 'Quesadilla Platter',
    'item-quesadilla-desc': 'Crispy quesadillas loaded with melted cheese and your choice of protein, served with guacamole and sour cream.',
    'item-tortilla-name':   'Homemade Tortillas',
    'item-tortilla-desc':   'Pressed and cooked fresh daily — soft, warm, and perfect for any meal. Available by the dozen for take-home.',
    'item-baked-name':      'Baked Goods',
    'item-baked-desc':      'Traditional Mexican baked goods made in-house. Ask us what\'s fresh today!',
    'item-drinks-name':     'Mexican Fruit Drinks',
    'item-drinks-desc':     'Refreshing agua fresca made with real fruit — Jamaica, Horchata, Tamarindo, and seasonal flavors.',
    'item-snowcones-name':  'Mexican Snow Cones',
    'item-snowcones-desc':  'Finely shaved ice drenched in vibrant Mexican syrups — a classic summer treat with a south-of-the-border twist.',
    'item-seasonal-name':   'Seasonal Specials',
    'item-seasonal-desc':   'Ask about our rotating seasonal drinks and desserts made with fresh, local ingredients when available.',
    'item-event-name':      'Event Catering',
    'item-event-desc':      'From family reunions to corporate events, we bring the flavors of Guadalupe\'s to your gathering. Contact us for a custom quote.',
    'item-tacobar-name':    'Taco Bar',
    'item-tacobar-desc':    'Set up a full DIY taco bar for your guests — includes tortillas, proteins, toppings, sides, and drinks. Perfect for large groups.',
    'item-takehome-name':   'Take-Home Orders',
    'item-takehome-desc':   'Pre-order trays of burritos, tortillas, and other favorites to enjoy at home or take to a potluck. Call ahead to place your order.',
    'menu-cta-text': 'Questions about the menu or dietary needs?',
    'menu-cta-btn':  'Call Us: (605) 438-5562',
    // Tags
    'tag-favorite':  'Fan Favorite',
    'tag-bestseller':'Bestseller',
    'tag-signature': 'Signature',
    'tag-refreshing':'Refreshing',
    'tag-summer':    'Summer Treat',
    'tag-available': 'Available',
    // Reviews
    'reviews-eyebrow': 'What People Say',
    'reviews-title':   'Customer Reviews',
    'reviews-count':   'Based on 42+ reviews',
    'bar-food':       'Food',
    'bar-atmosphere': 'Atmosphere',
    'bar-service':    'Service',
    'review1': '"The food was great and the service was exceptional! The street tacos are the best I\'ve had in South Dakota."',
    'review2': '"Absolutely love this place! The homemade tortillas are incredible — fresh, warm, and soft. Nothing like it around here."',
    'review3': '"Best Mexican food in the area, hands down. The burritos are huge and packed with flavor. We keep coming back every week!"',
    // Hours
    'hours-eyebrow': 'When to Visit',
    'hours-title':   'Hours of Operation',
    'day-mon': 'Monday',
    'day-tue': 'Tuesday',
    'day-wed': 'Wednesday',
    'day-thu': 'Thursday',
    'day-fri': 'Friday',
    'day-sat': 'Saturday',
    'day-sun': 'Sunday',
    'label-open':        'Open',
    'label-closed-word': 'Closed',
    // Location
    'loc-eyebrow':    'Where to Find Us',
    'loc-title':      'Location',
    'loc-inside':     '(Inside Milbank Mall)',
    'loc-directions': 'Get Directions on Google Maps',
    // Contact
    'contact-eyebrow':      'Get in Touch',
    'contact-title':        'Contact Us',
    'contact-subtitle':     'Questions? Catering request? We\'d love to hear from you.',
    'contact-call':         'Call Us',
    'contact-fb':           'Facebook',
    'contact-fb-sub':       'Message us on Facebook',
    'contact-visit':        'Visit Us',
    'contact-catering':     'Catering',
    'contact-catering-sub': 'Call to discuss your event',
    // Footer
    'footer-desc':         'Authentic, homemade Mexican cooking<br />in the heart of Milbank, South Dakota.',
    'footer-links-title':  'Quick Links',
    'footer-social-title': 'Follow Us',
    // Gallery
    'nav-gallery':       'Gallery',
    'gallery-eyebrow':   'Our Restaurant',
    'gallery-title':     'Photo Gallery',
    'gallery-subtitle':  'A taste of the experience, before your first bite.',
    'gallery-empty':     'Photos coming soon — check back!',
    // Live status (used by JS)
    'status-open':        '✔ We\'re open right now — come on in!',
    'status-closed-tom':  '✖ We\'re closed right now. See you tomorrow at 10 AM!',
    'status-closed-mon':  '✖ We\'re closed right now. See you Monday at 10 AM!',
  },

  es: {
    // Nav
    'nav-about':    'Nosotros',
    'nav-menu':     'Menú',
    'nav-reviews':  'Reseñas',
    'nav-hours':    'Horario',
    'nav-contact':  'Ordenar / Contacto',
    // Hero
    'hero-eyebrow':  'Cocina Mexicana Auténtica y Casera',
    'hero-subtitle': 'Tortillas recién hechas, sabores intensos y el calor del hogar —<br />aquí mismo en Milbank, Dakota del Sur.',
    'hero-btn-menu': 'Ver Nuestro Menú',
    'hero-btn-hours':'Horario y Ubicación',
    'badge-food':       'Comida',
    'badge-atmosphere': 'Ambiente',
    'badge-service':    'Servicio',
    'hero-scroll': 'Desplázate para explorar',
    // About
    'about-eyebrow': 'Nuestra Historia',
    'about-title':   'Sabor de casa.<br /><em>El gusto del hogar.</em>',
    'about-text1':   'En Guadalupe\'s, cada platillo es una labor de amor. Creemos que la buena comida mexicana comienza con grandes ingredientes — y con manos que conocen el oficio. Desde nuestras tortillas hechas a mano y prensadas frescas cada día, hasta nuestras vibrantes bebidas de fruta y raspados mexicanos, todo se hace como debe ser: <strong>auténtico y desde cero</strong>.',
    'about-text2':   'Ubicados en el corazón de Milbank en 105 S Main St, somos tu lugar del barrio para un almuerzo rápido y delicioso o un evento completo con catering. Llega como estás y vete satisfecho.',
    'about-h1':  'Tortillas Artesanales',
    'about-h2':  'Bebidas de Fruta Mexicanas',
    'about-h3':  'Raspados Mexicanos',
    'about-h4':  'Servicio de Catering',
    'about-stat':'Reseñas Felices',
    // Menu
    'menu-eyebrow':  'Lo Que Servimos',
    'menu-title':    'Nuestro Menú',
    'menu-subtitle': 'Fresco, atrevido y hecho con amor. Cada bocado cuenta una historia.',
    'tab-mains':    'Platillos Principales',
    'tab-drinks':   'Bebidas y Postres',
    'tab-catering': 'Catering',
    // Menu items
    'item-tacos-name':      'Tacos de la Calle',
    'item-tacos-desc':      'Tortillas de maíz suaves con tu elección de relleno, cilantro fresco, cebolla y salsa verde.',
    'item-tacoplate-name':  'Plato de Tacos',
    'item-tacoplate-desc':  'Un generoso plato de tacos servido con arroz, frijoles y todos los acompañamientos.',
    'item-burrito-name':    'Burritos',
    'item-burrito-desc':    'Rellenos de carne sazonada, arroz, frijoles, queso, crema agria y pico de gallo — envueltos en una tortilla de harina recién hecha.',
    'item-quesadilla-name': 'Plato de Quesadillas',
    'item-quesadilla-desc': 'Quesadillas crujientes cargadas de queso derretido y tu elección de proteína, servidas con guacamole y crema agria.',
    'item-tortilla-name':   'Tortillas Artesanales',
    'item-tortilla-desc':   'Prensadas y cocinadas frescas cada día — suaves, calientes y perfectas para cualquier comida. Disponibles por docena para llevar.',
    'item-baked-name':      'Pan y Antojitos',
    'item-baked-desc':      'Panadería mexicana tradicional hecha en casa. ¡Pregúntanos qué está fresco hoy!',
    'item-drinks-name':     'Bebidas de Fruta Mexicanas',
    'item-drinks-desc':     'Refrescante agua fresca hecha con fruta real — Jamaica, Horchata, Tamarindo y sabores de temporada.',
    'item-snowcones-name':  'Raspados Mexicanos',
    'item-snowcones-desc':  'Hielo finamente raspado bañado en vibrantes jarabes mexicanos — un clásico veraniego con sabor del sur.',
    'item-seasonal-name':   'Especiales de Temporada',
    'item-seasonal-desc':   'Pregunta por nuestras bebidas y postres de temporada hechos con ingredientes frescos y locales cuando estén disponibles.',
    'item-event-name':      'Catering para Eventos',
    'item-event-desc':      'Desde reuniones familiares hasta eventos corporativos, llevamos los sabores de Guadalupe\'s a tu celebración. Contáctanos para una cotización personalizada.',
    'item-tacobar-name':    'Barra de Tacos',
    'item-tacobar-desc':    'Monta una barra de tacos completa para tus invitados — incluye tortillas, proteínas, toppings, acompañamientos y bebidas. Perfecto para grupos grandes.',
    'item-takehome-name':   'Pedidos para Llevar',
    'item-takehome-desc':   'Pre-ordena charolas de burritos, tortillas y otros favoritos para disfrutar en casa o llevar a una reunión. Llama con anticipación para hacer tu pedido.',
    'menu-cta-text': '¿Preguntas sobre el menú o necesidades dietéticas?',
    'menu-cta-btn':  'Llámenos: (605) 438-5562',
    // Tags
    'tag-favorite':  'Favorito del Público',
    'tag-bestseller':'Más Vendido',
    'tag-signature': 'Especialidad',
    'tag-refreshing':'Refrescante',
    'tag-summer':    'Sabor de Verano',
    'tag-available': 'Disponible',
    // Reviews
    'reviews-eyebrow': 'Lo Que Dicen',
    'reviews-title':   'Reseñas de Clientes',
    'reviews-count':   'Basado en más de 42 reseñas',
    'bar-food':       'Comida',
    'bar-atmosphere': 'Ambiente',
    'bar-service':    'Servicio',
    'review1': '"¡La comida estuvo excelente y el servicio fue excepcional! Los tacos de la calle son los mejores que he probado en Dakota del Sur."',
    'review2': '"¡Me encanta este lugar! Las tortillas artesanales son increíbles — frescas, calientes y suaves. No hay nada igual por aquí."',
    'review3': '"La mejor comida mexicana de la zona, sin duda. Los burritos son enormes y llenos de sabor. ¡Seguimos regresando cada semana!"',
    // Hours
    'hours-eyebrow': 'Cuándo Visitarnos',
    'hours-title':   'Horario de Atención',
    'day-mon': 'Lunes',
    'day-tue': 'Martes',
    'day-wed': 'Miércoles',
    'day-thu': 'Jueves',
    'day-fri': 'Viernes',
    'day-sat': 'Sábado',
    'day-sun': 'Domingo',
    'label-open':        'Abierto',
    'label-closed-word': 'Cerrado',
    // Location
    'loc-eyebrow':    'Dónde Encontrarnos',
    'loc-title':      'Ubicación',
    'loc-inside':     '(Dentro del Milbank Mall)',
    'loc-directions': 'Cómo Llegar en Google Maps',
    // Contact
    'contact-eyebrow':      'Contáctanos',
    'contact-title':        'Contáctenos',
    'contact-subtitle':     '¿Preguntas? ¿Solicitud de catering? Nos encantaría escucharte.',
    'contact-call':         'Llámenos',
    'contact-fb':           'Facebook',
    'contact-fb-sub':       'Escríbenos en Facebook',
    'contact-visit':        'Visítanos',
    'contact-catering':     'Catering',
    'contact-catering-sub': 'Llama para hablar sobre tu evento',
    // Footer
    'footer-desc':         'Cocina mexicana auténtica y casera<br />en el corazón de Milbank, Dakota del Sur.',
    'footer-links-title':  'Enlaces Rápidos',
    'footer-social-title': 'Síguenos',
    // Gallery
    'nav-gallery':      'Galería',
    'gallery-eyebrow':  'Nuestro Restaurante',
    'gallery-title':    'Galería de Fotos',
    'gallery-subtitle': 'Un anticipo de la experiencia, antes de tu primer bocado.',
    'gallery-empty':    '¡Fotos próximamente — vuelve pronto!',
    // Live status
    'status-open':       '✔ ¡Estamos abiertos ahora — pasa adelante!',
    'status-closed-tom': '✖ Estamos cerrados ahora. ¡Nos vemos mañana a las 10 AM!',
    'status-closed-mon': '✖ Estamos cerrados ahora. ¡Nos vemos el lunes a las 10 AM!',
  },
};

/* =========================================
   LANGUAGE SWITCHER
   ========================================= */
let currentLang = localStorage.getItem('lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  const t = i18n[lang];

  // textContent elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // innerHTML elements (contain <br>, <em>, <strong>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Update toggle button label (show the OTHER language)
  document.getElementById('langLabel').textContent = lang === 'en' ? 'ES' : 'EN';

  // Re-run live status in new language
  updateHoursStatus();
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'es' : 'en');
});

/* =========================================
   NAVBAR SCROLL EFFECT
   ========================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 60);
}, { passive: true });

/* =========================================
   MOBILE NAV TOGGLE
   ========================================= */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('is-open'));
});

/* =========================================
   MENU TABS
   ========================================= */
const tabs     = document.querySelectorAll('.menu__tab');
const menuGrid = document.getElementById('menuGrid');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('menu__tab--active'));
    tab.classList.add('menu__tab--active');
    const category = tab.dataset.category;
    menuGrid.querySelectorAll('.menu-item').forEach(item => {
      item.style.display = (item.dataset.category === category) ? '' : 'none';
    });
  });
});

/* =========================================
   LIVE HOURS STATUS
   ========================================= */
function updateHoursStatus() {
  const el = document.getElementById('hoursStatus');
  if (!el) return;

  const t     = i18n[currentLang];
  const now   = new Date();
  const day   = now.getDay();
  const time  = now.getHours() + now.getMinutes() / 60;

  let isOpen = false;
  if (day >= 1 && day <= 5) isOpen = time >= 10 && time < 18;
  else if (day === 6)        isOpen = time >= 10 && time < 14;

  if (isOpen) {
    el.className   = 'hours__status is-open';
    el.textContent = t['status-open'];
  } else {
    el.className   = 'hours__status is-closed';
    const key = (day === 0 || day === 6) ? 'status-closed-mon' : 'status-closed-tom';
    el.textContent = t[key];
  }
}

updateHoursStatus();

/* =========================================
   SCROLL FADE-IN ANIMATION
   ========================================= */
const fadeEls = document.querySelectorAll(
  '.about__grid, .menu-item, .review-card, .contact-card, .hours__card, .hours__map-card, .section__title, .section__eyebrow'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('is-visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* =========================================
   ACTIVE NAV LINK ON SCROLL
   ========================================= */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* =========================================
   INIT — apply saved language on load
   ========================================= */
applyLanguage(currentLang);

/* =========================================
   GALLERY
   ========================================= */
async function loadGallery() {
  const grid    = document.getElementById('galleryGrid');
  const empty   = document.getElementById('galleryEmpty');
  const loading = document.getElementById('galleryLoading');
  if (!grid) return;

  try {
    const res    = await fetch('/api/photos');
    if (!res.ok) throw new Error();
    const photos = await res.json();

    loading.style.display = 'none';

    if (photos.length === 0) {
      empty.style.display = 'block';
      return;
    }

    photos.forEach(photo => {
      const card = document.createElement('div');
      card.className = 'gallery-card fade-in';
      card.innerHTML = `
        <img src="/uploads/${photo.filename}" alt="${photo.caption || 'Restaurant photo'}" loading="lazy" />
        ${photo.caption ? `<div class="gallery-card__caption">${photo.caption}</div>` : ''}
      `;
      card.addEventListener('click', () => openLightbox('/uploads/' + photo.filename, photo.caption));
      grid.appendChild(card);

      // Trigger fade-in observer on dynamically added cards
      observer.observe(card);
    });
  } catch {
    // Server not running — hide loading, show placeholder text
    loading.style.display = 'none';
    empty.style.display   = 'block';
  }
}

/* =========================================
   LIGHTBOX
   ========================================= */
function openLightbox(src, caption) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <div class="lightbox__overlay"></div>
    <div class="lightbox__content">
      <button class="lightbox__close" aria-label="Close">✕</button>
      <img src="${src}" alt="${caption || ''}" />
      ${caption ? `<p class="lightbox__caption">${caption}</p>` : ''}
    </div>
  `;
  document.body.appendChild(lb);
  requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('is-open')));

  function close() {
    lb.classList.remove('is-open');
    lb.addEventListener('transitionend', () => lb.remove(), { once: true });
  }

  lb.querySelector('.lightbox__overlay').addEventListener('click', close);
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  document.addEventListener('keydown', function onEsc(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onEsc); }
  });
}

loadGallery();
