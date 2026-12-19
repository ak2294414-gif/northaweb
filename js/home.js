/* ============================================================
   NorthWeb Co. — Homepage JavaScript
   ============================================================ */

/* Winter Arc Sale: every plan's one-time setup fee is automatically 30% off (shown was/now below).
   An additional coupon code (WINTERARC20) stacks a further 20% off on the solution page calculator. */
const HOME_SOLUTIONS = [
  { key: 'showcase',   icon: '🛍️', title: 'Collection Showcase', desc: 'For any store or brand that needs to show products online', priceWas: 'From ₹7,999',  price: 'From ₹5,600',  accent: '#0052CC' },
  { key: 'ecommerce',  icon: '🛒', title: 'D2C E-commerce Store',  desc: 'Full online shop with cart, checkout & UPI payment',       priceWas: 'From ₹29,999', price: 'From ₹21,000', accent: '#E8820C' },
  { key: 'restaurant', icon: '🍽️', title: 'Restaurant / Cafe',    desc: 'Digital menu, gallery, reservations, location',            priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#16A34A' },
  { key: 'business',   icon: '🏢', title: 'Business / Corporate',  desc: 'Professional company presence that builds credibility',    priceWas: 'From ₹11,999', price: 'From ₹8,400',  accent: '#7C3AED' },
  { key: 'portfolio',  icon: '🎨', title: 'Portfolio Website',     desc: 'Showcase your work and attract better clients',            priceWas: 'From ₹5,999',  price: 'From ₹4,200',  accent: '#DB2777' },
  { key: 'realestate', icon: '🏠', title: 'Real Estate / Property',desc: 'Property listings, photos, enquiry forms',                 priceWas: 'From ₹17,999', price: 'From ₹12,600', accent: '#0891B2' },
  { key: 'education',  icon: '📚', title: 'Educational / Coaching',desc: 'Courses, enrollment, faculty profiles, schedule',          priceWas: 'From ₹14,999', price: 'From ₹10,500', accent: '#D97706' },
  { key: 'gym',        icon: '💪', title: 'Gym / Fitness Studio',  desc: 'Membership plans, class schedule, trainer profiles',       priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#DC2626' },
  { key: 'salon',      icon: '💅', title: 'Salon / Beauty Parlor', desc: 'Services menu, gallery, appointment booking',             priceWas: 'From ₹7,999',  price: 'From ₹5,600',  accent: '#EC4899' },
  { key: 'medical',    icon: '🏥', title: 'Clinic / Medical',      desc: 'Doctor profiles, appointments, services listing',          priceWas: 'From ₹11,999', price: 'From ₹8,400',  accent: '#0D9488' },
  { key: 'event',      icon: '🎉', title: 'Event / Wedding',       desc: 'RSVP, schedule, countdown, gallery, packages',            priceWas: 'From ₹9,999',  price: 'From ₹7,000',  accent: '#6D28D9' },
  { key: 'hotel',      icon: '🏨', title: 'Hotel / Homestay / PG', desc: 'Room listings, amenities, booking inquiry',                priceWas: 'From ₹17,999', price: 'From ₹12,600', accent: '#1D4ED8' },
];

/* All 12 live demos on domeweb.shop */
const HOME_DEMOS = [
  {
    key: 'showcase',
    icon: '🛍️',
    title: 'Collection Showcase Website',
    type: 'Clothing Store — Retail / Brand',
    live: true,
    url: 'https://domeweb.shop/collection-showcase/',
    urlLabel: 'domeweb.shop/collection-showcase'
  },
  {
    key: 'ecommerce',
    icon: '🛒',
    title: 'D2C E-commerce Store',
    type: 'Online Shop — Direct to Consumer',
    live: true,
    url: 'https://domeweb.shop/d2c-ecommerce/',
    urlLabel: 'domeweb.shop/d2c-ecommerce'
  },
  {
    key: 'restaurant',
    icon: '🍽️',
    title: 'Restaurant & Cafe Website',
    type: 'Food & Beverage — Dine In / Takeaway',
    live: true,
    url: 'https://domeweb.shop/restaurant-cafe/',
    urlLabel: 'domeweb.shop/restaurant-cafe'
  },
  {
    key: 'business',
    icon: '🏢',
    title: 'Business / Corporate Website',
    type: 'Business Services — B2B / Local',
    live: true,
    url: 'https://domeweb.shop/business-corporate/',
    urlLabel: 'domeweb.shop/business-corporate'
  },
  {
    key: 'portfolio',
    icon: '🎨',
    title: 'Portfolio / Freelance Website',
    type: 'Creative — Designer / Freelancer',
    live: true,
    url: 'https://domeweb.shop/portfolio/',
    urlLabel: 'domeweb.shop/portfolio'
  },
  {
    key: 'realestate',
    icon: '🏠',
    title: 'Real Estate / Property Website',
    type: 'Property — Listings & Enquiry',
    live: true,
    url: 'https://domeweb.shop/real-estate/',
    urlLabel: 'domeweb.shop/real-estate'
  },
  {
    key: 'medical',
    icon: '🏥',
    title: 'Healthcare & Clinic Website',
    type: 'Medical — Doctor / Clinic / Hospital',
    live: true,
    url: 'https://domeweb.shop/healthcare-clinic/',
    urlLabel: 'domeweb.shop/healthcare-clinic'
  },
  {
    key: 'education',
    icon: '📚',
    title: 'Education / EdTech Website',
    type: 'Education — Coaching / Online Courses',
    live: true,
    url: 'https://domeweb.shop/education-edtech/',
    urlLabel: 'domeweb.shop/education-edtech'
  },
  {
    key: 'saas',
    icon: '💻',
    title: 'SaaS / Software Product Website',
    type: 'Tech — SaaS / App / Software',
    live: true,
    url: 'https://domeweb.shop/saas-software/',
    urlLabel: 'domeweb.shop/saas-software'
  },
  {
    key: 'event',
    icon: '🎉',
    title: 'Event & Wedding Planner Website',
    type: 'Events — Wedding / Corporate Events',
    live: true,
    url: 'https://domeweb.shop/event-wedding/',
    urlLabel: 'domeweb.shop/event-wedding'
  },
  {
    key: 'ngo',
    icon: '🤝',
    title: 'NGO / Non-profit Website',
    type: 'Social Impact — NGO / Charity / Trust',
    live: true,
    url: 'https://domeweb.shop/ngo-nonprofit/',
    urlLabel: 'domeweb.shop/ngo-nonprofit'
  },
  {
    key: 'gym',
    icon: '💪',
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
      <span class="shc-icon">${s.icon}</span>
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
        <div class="dc-thumb">${d.icon}</div>
        <div class="dc-info">
          <span class="dc-badge live-badge">🟢 Live Demo</span>
          <div class="dc-title">${d.title}</div>
          <div class="dc-type">${d.type}</div>
          <div class="dc-link">Visit ${d.urlLabel} ↗</div>
        </div>
      </a>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderSolutionCards();
  renderDemoGrid();
});
