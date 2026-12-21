/* ============================================================
   NorthWeb Co. — Homepage JavaScript
   ============================================================ */

/* Sale: every plan's one-time setup fee is automatically 30% off (shown was/now below).
   An additional coupon code (WINTERARC20) stacks a further 20% off on the solution page calculator. */

/* Consistent inline-SVG icon set, keyed by plan key (replaces emoji category icons) */
const PLAN_ICONS = {
  showcase:   '<svg viewBox="0 0 24 24"><path d="M6 2 3 7v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V7l-3-5"/><path d="M3 7h18M8 11a4 4 0 0 0 8 0"/></svg>',
  ecommerce:  '<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.5 3h2l2.7 12.4a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.6L21 7H6"/></svg>',
  restaurant: '<svg viewBox="0 0 24 24"><path d="M3 2v7a2 2 0 0 0 2 2v11M7 2v7M11 2v7M16 2a4 4 0 0 0-4 4v4h4v11"/></svg>',
  business:   '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  portfolio:  '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
  realestate: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
  education:  '<svg viewBox="0 0 24 24"><path d="M2 8 12 3l10 5-10 5-10-5Z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/></svg>',
  gym:        '<svg viewBox="0 0 24 24"><path d="M4 8v8M20 8v8M2 10v4M22 10v4M7 7v10M17 7v10M7 12h10"/></svg>',
  salon:      '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.5 12 20 20M8.5 12 4.5 9"/></svg>',
  medical:    '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.5-8.5C.7 9 2 5.5 5.5 4.8 8 4.3 10 5.5 12 8c2-2.5 4-3.7 6.5-3.2C22 5.5 23.3 9 21.5 12.5 19 16.65 12 21 12 21Z"/><path d="M9 11h6M12 8v6"/></svg>',
  event:      '<svg viewBox="0 0 24 24"><path d="M4 11 7 4l10 5-3 7Z"/><path d="M4 11a6 6 0 0 0 10 6"/><circle cx="18" cy="19" r="2"/></svg>',
  hotel:      '<svg viewBox="0 0 24 24"><path d="M3 21V7a2 2 0 0 1 2-2h4v16M9 21h12v-7H9"/><path d="M13 11h4M13 15h4"/></svg>',
};
const HOME_SOLUTIONS = [
  { key: 'showcase',   title: 'Collection Showcase', desc: 'For any store or brand that needs to show products online', priceWas: 'From ₹7,999',  price: 'From ₹5,600',  accent: '#58633D' },
  { key: 'ecommerce',  title: 'D2C E-commerce Store',  desc: 'Full online shop with cart, checkout & UPI payment',       priceWas: 'From ₹29,999', price: 'From ₹21,000', accent: '#E8820C' },
  { key: 'restaurant', title: 'Restaurant / Cafe',    desc: 'Digital menu, gallery, reservations, location',            priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#16A34A' },
  { key: 'business',   title: 'Business / Corporate',  desc: 'Professional company presence that builds credibility',    priceWas: 'From ₹11,999', price: 'From ₹8,400',  accent: '#868B62' },
  { key: 'portfolio',  title: 'Portfolio Website',     desc: 'Showcase your work and attract better clients',            priceWas: 'From ₹5,999',  price: 'From ₹4,200',  accent: '#727850' },
  { key: 'realestate', title: 'Real Estate / Property',desc: 'Property listings, photos, enquiry forms',                 priceWas: 'From ₹17,999', price: 'From ₹12,600', accent: '#505C38' },
  { key: 'education',  title: 'Educational / Coaching',desc: 'Courses, enrollment, faculty profiles, schedule',          priceWas: 'From ₹14,999', price: 'From ₹10,500', accent: '#D97706' },
  { key: 'gym',        title: 'Gym / Fitness Studio',  desc: 'Membership plans, class schedule, trainer profiles',       priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#DC2626' },
  { key: 'salon',      title: 'Salon / Beauty Parlor', desc: 'Services menu, gallery, appointment booking',             priceWas: 'From ₹7,999',  price: 'From ₹5,600',  accent: '#8D9269' },
  { key: 'medical',    title: 'Clinic / Medical',      desc: 'Doctor profiles, appointments, services listing',          priceWas: 'From ₹11,999', price: 'From ₹8,400',  accent: '#0D9488' },
  { key: 'event',      title: 'Event / Wedding',       desc: 'RSVP, schedule, countdown, gallery, packages',            priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#727750' },
  { key: 'hotel',      title: 'Hotel / Homestay / PG', desc: 'Room listings, amenities, booking inquiry',                priceWas: 'From ₹17,999', price: 'From ₹12,600', accent: '#6B714A' },
];

/* All 12 live demos on domeweb.shop */
const HOME_DEMOS = [
  {
    key: 'showcase',
    title: 'Collection Showcase Website',
    type: 'Clothing Store — Retail / Brand',
    live: true,
    url: 'https://domeweb.shop/collection-showcase/',
    urlLabel: 'domeweb.shop/collection-showcase'
  },
  {
    key: 'ecommerce',
    title: 'D2C E-commerce Store',
    type: 'Online Shop — Direct to Consumer',
    live: true,
    url: 'https://domeweb.shop/d2c-ecommerce/',
    urlLabel: 'domeweb.shop/d2c-ecommerce'
  },
  {
    key: 'restaurant',
    title: 'Restaurant & Cafe Website',
    type: 'Food & Beverage — Dine In / Takeaway',
    live: true,
    url: 'https://domeweb.shop/restaurant-cafe/',
    urlLabel: 'domeweb.shop/restaurant-cafe'
  },
  {
    key: 'business',
    title: 'Business / Corporate Website',
    type: 'Business Services — B2B / Local',
    live: true,
    url: 'https://domeweb.shop/business-corporate/',
    urlLabel: 'domeweb.shop/business-corporate'
  },
  {
    key: 'portfolio',
    title: 'Portfolio / Freelance Website',
    type: 'Creative — Designer / Freelancer',
    live: true,
    url: 'https://domeweb.shop/portfolio/',
    urlLabel: 'domeweb.shop/portfolio'
  },
  {
    key: 'realestate',
    title: 'Real Estate / Property Website',
    type: 'Property — Listings & Enquiry',
    live: true,
    url: 'https://domeweb.shop/real-estate/',
    urlLabel: 'domeweb.shop/real-estate'
  },
  {
    key: 'medical',
    title: 'Healthcare & Clinic Website',
    type: 'Medical — Doctor / Clinic / Hospital',
    live: true,
    url: 'https://domeweb.shop/healthcare-clinic/',
    urlLabel: 'domeweb.shop/healthcare-clinic'
  },
  {
    key: 'education',
    title: 'Education / EdTech Website',
    type: 'Education — Coaching / Online Courses',
    live: true,
    url: 'https://domeweb.shop/education-edtech/',
    urlLabel: 'domeweb.shop/education-edtech'
  },
  {
    key: 'saas',
    title: 'SaaS / Software Product Website',
    type: 'Tech — SaaS / App / Software',
    live: true,
    url: 'https://domeweb.shop/saas-software/',
    urlLabel: 'domeweb.shop/saas-software'
  },
  {
    key: 'event',
    title: 'Event & Wedding Planner Website',
    type: 'Events — Wedding / Corporate Events',
    live: true,
    url: 'https://domeweb.shop/event-wedding/',
    urlLabel: 'domeweb.shop/event-wedding'
  },
  {
    key: 'ngo',
    title: 'NGO / Non-profit Website',
    type: 'Social Impact — NGO / Charity / Trust',
    live: true,
    url: 'https://domeweb.shop/ngo-nonprofit/',
    urlLabel: 'domeweb.shop/ngo-nonprofit'
  },
  {
    key: 'gym',
    title: 'Fitness & Wellness / Gym Website',
    type: 'Health — Gym / Yoga / Wellness Studio',
    live: true,
    url: 'https://domeweb.shop/fitness-wellness/',
    urlLabel: 'domeweb.shop/fitness-wellness'
  },
];

/* ---------- RENDER SOLUTION CARDS ---------- */
function renderSolutionCards() {
  const grid = document.getElementById('solutionsGrid');
  if (!grid) return;
  grid.innerHTML = HOME_SOLUTIONS.map(s => `
    <a href="pages/solutions/${s.key}.html" class="sol-home-card" style="--card-accent:${s.accent}">
      <span class="shc-icon nw-icon">${PLAN_ICONS[s.key] || ''}</span>
      <div class="shc-title">${s.title}</div>
      <div class="shc-desc">${s.desc}</div>
      <div class="shc-footer">
        <span class="shc-price"><span class="price-was">${s.priceWas}</span><span class="price-now">${s.price}</span><span class="discount-badge">30% OFF</span></span>
        <span class="shc-arrow">→</span>
      </div>
    </a>
  `).join('');
}

/* ---------- RENDER DEMO GRID ---------- */
function renderDemoGrid() {
  const grid = document.getElementById('demosGrid');
  if (!grid) return;
  grid.innerHTML = HOME_DEMOS.map(d => `
    <div class="demo-card live">
      <a href="${d.url}" target="_blank" rel="noopener noreferrer">
        <div class="dc-thumb nw-icon">${PLAN_ICONS[d.key] || ''}</div>
        <div class="dc-info">
          <span class="dc-badge live-badge">🟢 Live Demo</span>
          <div class="dc-title">${d.title}</div>
          <div class="dc-type">${d.type}</div>
          <div class="dc-link">Visit ${d.urlLabel} ↗</div>
        </div>
      </a>
    </div>`).join('');
}

/* ---------- COUNT-UP ANIMATION (0 → target%) ---------- */
function initCountUp() {
  const els = document.querySelectorAll('.h-stat-count');
  if (!els.length) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    if (reduceMotion) { el.textContent = target + '%'; return; }
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const val = Math.round(target * (1 - Math.pow(1 - p, 3))); // ease-out
      el.textContent = val + '%';
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(animate);
  }
}

/* ---------- HERO TICKER: rotates through website-type count labels ---------- */
function initHeroTicker() {
  const el = document.getElementById('heroTicker');
  if (!el) return;
  const values = ['12', '24hr', '100%'];
  const labels = ['Website Types', 'Response Time', 'Custom Coded'];
  const labelEl = el.parentElement.querySelector('.h-stat-label');
  let i = 0;
  setInterval(() => {
    i = (i + 1) % values.length;
    el.classList.remove('ticking'); void el.offsetWidth; el.classList.add('ticking');
    el.textContent = values[i];
    if (labelEl) labelEl.textContent = labels[i];
  }, 2600);
}

document.addEventListener('DOMContentLoaded', () => {
  renderSolutionCards();
  renderDemoGrid();
  initCountUp();
  initHeroTicker();
});
