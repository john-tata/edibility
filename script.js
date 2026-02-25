/* ============================================================
   EDIBILITY — script.js  (v2)
   Handles: navbar, mobile menu, scroll reveal, menu filter,
   product modals, guide modals, contact form, smooth scroll.
   ============================================================ */

'use strict';

/* ============================================================
   PRODUCT DATA
   Each entry drives both the product detail modal and can be
   extended with backend data (prices, stock, ordering).
============================================================ */
const PRODUCTS = {
  brownies: {
    name: 'Signature Brownies',
    category: 'Brownies',
    images: ['chocolate.jpeg', 'brownies.jpeg', 'chocolate2.jpeg'],
    description: 'Our flagship product. Dense, fudgy brownies made from scratch in small batches — with real chocolate, quality butter, and precise infusion. Available in four flavours: Red Velvet, Chocolate, Vanilla, and Mixed. Each slice is individually dosed for a consistent, reliable experience.',
    flavours: ['Red Velvet', 'Chocolate', 'Vanilla', 'Mixed'],
    guideKey: 'brownies',
    pricing: [
      { label: '2 Slices',  price: '₦4,000' },
      { label: '3 Slices',  price: '₦6,000' },
      { label: '4 Slices',  price: '₦8,000' },
      { label: '6 Slices',  price: '₦12,000' },
      { label: 'Small Pan', price: '₦18,000' },
      { label: 'Big Pan',   price: '₦24,000' },
    ],
  },
  gummies: {
    name: 'Artisan Gummies',
    category: 'Other Treats',
    images: ['gummies2.jpeg', 'gummies.jpeg'],
    description: 'Soft, fruity infused gummies crafted for a discreet and fun experience. Made with real fruit flavours and precisely dosed — each pack contains a measured serving so you always know what you're getting. Great for first-timers who prefer a gentle approach.',
    flavours: ['Mixed Fruit', 'Green Apple', 'Citrus', 'Berry'],
    guideKey: 'gummies',
    pricing: [
      { label: 'Standard Pack', price: '₦7,000' },
    ],
  },
  cloudcream: {
    name: 'Cloudcream',
    category: 'Other Treats',
    images: ['cloudcream.jpeg'],
    description: 'Our signature infused ice cream, served on a beautifully crafted dark chocolate cone. Rich, creamy, and indulgent — the Cloudcream experience is like nothing else on our menu. Sip slowly, savour every layer, and give it 30–45 minutes to fully arrive.',
    flavours: ['Strawberry', 'Chocolate', 'Seasonal'],
    guideKey: 'cloudcream',
    pricing: [
      { label: 'Single Serving', price: '₦8,000' },
    ],
  },
  chinchin: {
    name: 'Infused Chin-Chin',
    category: 'Other Treats',
    images: ['chin-chin.jpeg', 'chinchin.jpeg', 'chinchin3.jpeg'],
    description: 'A Nigerian classic, reimagined. Crispy, golden, bite-sized chin chin that's been infused with care. Snackable, addictive, and hard to put down. Each bag is sealed for freshness and individually dosed — making it easy to stay in control of your experience.',
    flavours: ['Classic', 'Spiced'],
    guideKey: 'chinchin',
    pricing: [
      { label: 'Standard Bag', price: '₦8,000' },
    ],
  },
  chocolate: {
    name: 'Chocolate Bar',
    category: 'Other Treats',
    images: ['chocolate2.jpeg'],
    description: 'A premium infused chocolate bar available in Vanilla and Dark Chocolate. Smooth, richly flavoured, and broken into dosable segments — half a bar is the recommended starting point. Great as a standalone treat or paired with the rest of our lineup.',
    flavours: ['Dark Chocolate', 'Vanilla'],
    guideKey: 'chocolate',
    pricing: [
      { label: 'Single Bar', price: '₦7,000' },
    ],
  },
  cloudtails: {
    name: 'CloudTails',
    category: 'Other Treats',
    images: [],
    description: 'An elevated infused cocktail crafted for those who like to sip their way into the experience. Each pouch is pre-measured — half a pouch is the recommended starting dose. Smooth, flavourful, and a perfect addition to a chill evening.',
    flavours: ['Citrus Blend', 'Tropical'],
    guideKey: 'cloudtails',
    pricing: [
      { label: 'Per Pouch', price: '₦8,000' },
    ],
  },
  cookies: {
    name: 'Artisan Cookies',
    category: 'Cookies',
    images: [],
    description: 'Thick-cut artisan cookies with crisp, golden edges and a satisfying chewy centre. Available in Chocolate, Red Velvet, and Vanilla — with flavour combinations available on preorder. Each cookie is individually dosed so the experience is always predictable.',
    flavours: ['Chocolate', 'Red Velvet', 'Vanilla'],
    guideKey: 'cookies',
    pricing: [
      { label: '3 Pieces',  price: '₦5,000' },
      { label: '6 Pieces',  price: '₦10,000' },
      { label: '12 Pieces', price: '₦20,000' },
      { label: '24 Pieces', price: '₦40,000' },
    ],
  },
  cupcakes: {
    name: 'Velvet Cupcakes',
    category: 'Cupcakes',
    images: [],
    description: 'Beautifully frosted mini cakes — individually dosed and made to impress. Whether for a birthday, a gift, or a personal indulgence, our cupcakes bring the full bakery experience elevated. Ask about custom decorations for special occasions.',
    flavours: ['Red Velvet', 'Chocolate', 'Vanilla'],
    guideKey: null,
    pricing: [
      { label: '2 Pieces', price: '₦4,000' },
      { label: '3 Pieces', price: '₦6,000' },
      { label: '6 Pieces', price: '₦12,000' },
      { label: '8 Pieces', price: '₦18,000' },
    ],
  },
};

/* ============================================================
   GUIDE DATA
   Maps guide keys to image filenames and dosage info.
============================================================ */
const GUIDES = {
  brownies: {
    name: 'Brownies',
    image: 'brownie-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: 'Half a Piece', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: 'One Full Piece', wait: '30–45 minutes' },
  },
  cookies: {
    name: 'Cookies',
    image: 'cookie-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: 'Half a Piece', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: 'A Full Piece', wait: '30–45 minutes' },
  },
  chinchin: {
    name: 'Chin-Chin',
    image: 'chinchin-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: '3–4 Pieces', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: '4–6 Pieces', wait: '30–45 minutes' },
  },
  gummies: {
    name: 'Gummies',
    image: 'gummie-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: '3–4 Pieces', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: '4–6 Pieces', wait: '30–45 minutes' },
  },
  chocolate: {
    name: 'Chocolate Bar',
    image: 'chocolate-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: 'Half a Bar', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: 'Same recommended', wait: '' },
  },
  cloudcream: {
    name: 'Cloudcream',
    image: 'cloudcream-guide.jpeg',
    low:  { title: 'Low Tolerance', dose: 'Half a Bowl', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: 'Same recommended', wait: '' },
  },
  cloudtails: {
    name: 'CloudTails',
    image: 'cloud-tails-guide.jpeg',
    low:  { title: 'Tolerance Consumer', dose: 'Half a Pouch', wait: '30–45 minutes' },
    high: { title: 'High Tolerance', dose: 'Same recommended', wait: '' },
  },
};


/* ============================================================
   DOM READY
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollReveal();
  initMenuFilter();
  initProductModal();
  initGuideModal();
  initContactForm();
  initSmoothScroll();
  initKeyboardNav();
  setupWhatsApp();
});


/* ============================================================
   1. NAVBAR — scroll state
============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}


/* ============================================================
   2. HAMBURGER — mobile menu
============================================================ */
function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

function closeMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.remove('open');
  if (hamburger)  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}
window.closeMobileMenu = closeMobileMenu;


/* ============================================================
   3. SCROLL REVEAL
============================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  // Only animate elements that are below the fold — leave in-viewport ones visible
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('hidden');
        io.unobserve(e.target);
      }
    }),
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    // Only hide elements that start below the visible viewport
    if (rect.top > window.innerHeight) {
      el.classList.add('hidden');
      io.observe(el);
    }
    // Elements already in view stay visible (no hidden class added)
  });
}


/* ============================================================
   4. MENU FILTER
============================================================ */
function initMenuFilter() {
  const tabs    = document.querySelectorAll('.menu-tab');
  const cards   = document.querySelectorAll('.menu-card');
  const headers = document.querySelectorAll('.menu-category-header');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) { card.classList.remove('hidden'); }
      });

      headers.forEach(h => {
        h.style.display = filter === 'all' || h.dataset.cat === filter ? '' : 'none';
      });
    });
  });
}


/* ============================================================
   5. PRODUCT DETAIL MODAL
============================================================ */
function initProductModal() {
  const overlay  = document.getElementById('productModal');
  const closeBtn = document.getElementById('productModalClose');
  if (!overlay) return;

  closeBtn.addEventListener('click', closeProductModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeProductModal(); });
}

function openProductModal(key) {
  const product = PRODUCTS[key];
  if (!product) return;

  const overlay = document.getElementById('productModal');
  const content = document.getElementById('productModalContent');

  // Build image section
  const imgHtml = product.images.length > 0
    ? `<div class="pm-img"><img src="${product.images[0]}" alt="${product.name}" /></div>`
    : `<div class="pm-img-placeholder" style="background:linear-gradient(135deg,var(--brown-700),var(--brown-400))">🍫</div>`;

  // Build flavours
  const flavoursHtml = product.flavours.length
    ? `<div class="pm-flavours">${product.flavours.map(f => `<span class="pm-flavour-tag">${f}</span>`).join('')}</div>`
    : '';

  // Build pricing rows
  const pricingHtml = product.pricing.map(p =>
    `<div class="pm-price-row"><span>${p.label}</span><span>${p.price}</span></div>`
  ).join('');

  // Guide link
  const guideHtml = product.guideKey
    ? `<a class="pm-guide-link" onclick="closeProductModal();openGuideModal('${product.guideKey}')">📋 View Dosage Guide for ${product.name} →</a>`
    : '';

  content.innerHTML = `
    <div class="pm-grid">
      ${imgHtml}
      <div class="pm-info">
        <p class="pm-eyebrow">${product.category}</p>
        <h2 class="pm-title">${product.name}</h2>
        <p class="pm-desc">${product.description}</p>
        ${flavoursHtml}
        <div class="pm-pricing">
          <h5>Pricing</h5>
          <div class="pm-price-list">${pricingHtml}</div>
        </div>
        <div class="pm-actions">
          <button class="btn-primary" onclick="closeProductModal();scrollToSection('contact')">Order Now</button>
          <button class="btn-ghost" onclick="closeProductModal();scrollToSection('contact')">WhatsApp Us</button>
        </div>
        ${guideHtml}
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => document.getElementById('productModalClose')?.focus(), 100);
}

function closeProductModal() {
  const overlay = document.getElementById('productModal');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;


/* ============================================================
   6. GUIDE MODAL
============================================================ */
function initGuideModal() {
  const overlay  = document.getElementById('guideModal');
  const closeBtn = document.getElementById('guideModalClose');
  if (!overlay) return;
  closeBtn.addEventListener('click', closeGuideModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeGuideModal(); });
}

function openGuideModal(key) {
  const guide   = GUIDES[key];
  if (!guide) return;

  const overlay = document.getElementById('guideModal');
  const content = document.getElementById('guideModalContent');

  const waitLow  = guide.low.wait  ? ` — then give it <strong>${guide.low.wait}</strong> to hit` : '';
  const waitHigh = guide.high.wait ? ` — then give it <strong>${guide.high.wait}</strong> to hit` : '';

  content.innerHTML = `
    <div class="gm-img">
      <img src="${guide.image}" alt="${guide.name} dosage guide" />
    </div>
    <h2 class="gm-title">${guide.name} Guide</h2>
    <div class="gm-tiers">
      <div class="gm-tier low">
        <h6>${guide.low.title}</h6>
        <p><strong>${guide.low.dose}</strong>${waitLow}</p>
      </div>
      <div class="gm-tier high">
        <h6>${guide.high.title}</h6>
        <p><strong>${guide.high.dose}</strong>${waitHigh}</p>
      </div>
    </div>
    <p class="gm-note">⚠️ Always wait the full 30–45 min before taking more. Edibles can take up to 90 min to fully kick in. Start low, go slow.</p>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('guideModalClose')?.focus(), 100);
}

function closeGuideModal() {
  document.getElementById('guideModal').classList.remove('open');
  document.body.style.overflow = '';
}

window.openGuideModal = openGuideModal;
window.closeGuideModal = closeGuideModal;


/* ============================================================
   7. KEYBOARD NAVIGATION (Escape to close modals)
============================================================ */
function initKeyboardNav() {
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.getElementById('productModal')?.classList.contains('open')) closeProductModal();
    if (document.getElementById('guideModal')?.classList.contains('open')) closeGuideModal();
    closeMobileMenu();
  });

  // Allow Enter/Space to trigger card clicks
  document.querySelectorAll('[role="button"]').forEach(el => {
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
}


/* ============================================================
   8. CONTACT FORM
   Replace simulateSend() with a real fetch() to your backend.
   Backend integration point clearly marked below.
============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearErrors();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const items   = document.getElementById('items').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;
    if (!name)  { showError('name',  'Please enter your name.'); valid = false; }
    if (!items && !message) { showError('message', 'Please tell us what you\'d like to order.'); valid = false; }
    if (!valid) return;

    const payload = { name, phone, items, message, timestamp: new Date().toISOString() };
    console.log('[Edibility Order]', payload); // Remove in production

    const btn = form.querySelector('.form-submit');
    btn.disabled    = true;
    btn.textContent = 'Sending...';

    /* ---- BACKEND INTEGRATION POINT ----
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Server error');
    } catch(err) {
      btn.disabled    = false;
      btn.textContent = 'Send Order Request';
      showError('message', 'Something went wrong. Please try WhatsApp instead.');
      return;
    }
    ----------------------------------- */

    await simulateSend(800); // REMOVE when live

    showFormSuccess(form, name);
    btn.disabled    = false;
    btn.textContent = 'Send Order Request';
  });
}

function simulateSend(ms) { return new Promise(r => setTimeout(r, ms)); }

function showFormSuccess(form, name) {
  let el = form.querySelector('.form-success');
  if (!el) { el = document.createElement('div'); el.className = 'form-success'; form.insertBefore(el, form.querySelector('.form-submit')); }
  el.innerHTML = `✓ Thanks, <strong>${escapeHtml(name)}</strong>! Your request is received — we'll confirm via WhatsApp shortly.`;
  el.classList.add('show');
  form.reset();
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => el.classList.remove('show'), 9000);
}

function showError(id, msg) {
  const f = document.getElementById(id);
  if (!f) return;
  f.style.borderColor = '#c0392b';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.style.cssText = 'color:#c0392b;font-size:.78rem;margin-top:4px;display:block;';
  err.textContent = msg;
  f.parentNode.appendChild(err);
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.remove());
  document.querySelectorAll('input,textarea').forEach(el => (el.style.borderColor = ''));
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(s));
  return d.innerHTML;
}


/* ============================================================
   9. SMOOTH SCROLL HELPER
============================================================ */
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const navH = document.getElementById('navbar')?.offsetHeight || 80;
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH - 16, behavior: 'smooth' });
  closeMobileMenu();
}
window.scrollToSection = scrollToSection;


/* ============================================================
   10. WHATSAPP PRE-POPULATED LINK
   Replace PHONE with the real number (country code + number,
   no '+', no spaces). e.g. '2348012345678'
============================================================ */
function setupWhatsApp() {
  const PHONE   = '2348000000000'; // ← REPLACE with real WhatsApp number
  const MESSAGE = encodeURIComponent('Hello! I\'d like to place an order from Edibility 🍫');
  const btn = document.getElementById('whatsappBtn');
  if (btn) btn.href = `https://wa.me/${PHONE}?text=${MESSAGE}`;
}
