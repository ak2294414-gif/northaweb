/* ============================================================
   NorthWeb Co. — Shared UI Components
   v5 — Root-relative paths + base-href compatible
   ============================================================ */

const NAV_LINKS = [
  { label: 'Solutions',  href: '/index.html#solutions' },
  { label: 'Process',    href: '/index.html#process' },
  { label: 'Demos',      href: '/index.html#demos' },
  { label: 'Book Now',   href: '/pages/booking.html', highlight: true },
];

const WA_NUMBER  = '917637913832';
const WA_DISPLAY = '7637 913 832';
const EMAIL      = 'northwebco.shop@gmail.com';

/* All paths are now root-relative — base-detect.js handles GitHub Pages */
function getRelHref(path) { return path; }

/* ============================================================
   WINTER ARC SALE — site-wide promotion config + helpers
   Rule: a MANDATORY 30% off the one-time SETUP fee shown on
   every plan, everywhere (home cards, solution pages, calculator,
   booking) — no code needed for this part. On top of that, a
   coupon code unlocks a further 20% off. Monthly maintenance is
   never touched by either discount.

   The "struck-through" price shown is the list price (current
   price marked up by listInflatePct) so the 30% reads as a real
   saving. This is a deliberate price-anchoring choice — flagged
   to the business owner, who asked for it.

   This single config + helper set is the only place the discount
   math lives — every page renders through these so numbers can
   never drift out of sync.
   ============================================================ */
const WINTER_SALE = {
  active: true,
  listInflatePct:  10,      // "was" price = current setup fee marked up by this much
  saleDiscountPct: 30,      // mandatory, shown to every visitor, no code required
  couponCode:      'WINTERARC20',
  couponExtraPct:  20,      // extra off, stacked on the sale price, only after a valid coupon
  label: 'Winter Arc Sale'
};

let _winterCouponApplied = false;

/* The "was" price shown struck through */
function winterListPrice(amount) {
  if (!amount) return amount;
  return Math.round((amount * (1 + WINTER_SALE.listInflatePct / 100)) / 10) * 10;
}
/* Mandatory sale price — everyone sees this, always */
function winterSalePrice(amount) {
  if (!amount) return amount;
  return Math.round((winterListPrice(amount) * (1 - WINTER_SALE.saleDiscountPct / 100)) / 10) * 10;
}
/* Price after a valid coupon stacks its extra % on the sale price */
function winterCouponPrice(amount) {
  if (!amount) return amount;
  return Math.round((winterSalePrice(amount) * (1 - WINTER_SALE.couponExtraPct / 100)) / 10) * 10;
}
/* Back-compat alias used by older calls — now returns the final price (coupon-aware) */
function winterDiscount(amount) {
  if (!WINTER_SALE.active || !amount) return amount;
  return _winterCouponApplied ? winterCouponPrice(amount) : winterSalePrice(amount);
}

/* Pull a rupee amount out of a display string like '₹9,999' or '₹9,999/month' */
function parseRupee(str) {
  if (str === null || str === undefined) return null;
  const n = parseInt(String(str).replace(/[^\d]/g, ''), 10);
  return isNaN(n) ? null : n;
}

/* Inline markup: struck-through "was" price + current price + badge(s).
   `amount` must be a plain number (rupees) — the TRUE current setup fee. */
function winterPriceHTML(amount, extraCls) {
  if (amount === null || amount === undefined) return '';
  if (!WINTER_SALE.active) return '₹' + amount.toLocaleString('en-IN');
  const list = winterListPrice(amount);
  const sale = winterSalePrice(amount);
  if (_winterCouponApplied) {
    const withCoupon = winterCouponPrice(amount);
    return `<span class="wp-wrap wp-coupon-active ${extraCls || ''}">` +
      `<span class="wp-orig">₹${list.toLocaleString('en-IN')}</span>` +
      `<span class="wp-new">₹${withCoupon.toLocaleString('en-IN')}</span>` +
      `<span class="wp-badge">-${WINTER_SALE.saleDiscountPct}%</span>` +
      `<span class="wp-badge wp-badge-coupon">+${WINTER_SALE.couponExtraPct}% coupon</span>` +
      `</span>`;
  }
  return `<span class="wp-wrap ${extraCls || ''}">` +
    `<span class="wp-orig">₹${list.toLocaleString('en-IN')}</span>` +
    `<span class="wp-new">₹${sale.toLocaleString('en-IN')}</span>` +
    `<span class="wp-badge">-${WINTER_SALE.saleDiscountPct}%</span>` +
    `</span>`;
}

/* Same thing but for an already-formatted string like '₹9,999' */
function winterPriceHTMLFromString(str, extraCls) {
  const n = parseRupee(str);
  return n === null ? (str || '') : winterPriceHTML(n, extraCls);
}

/* ---------- COUPON WIDGET (reusable, used on every price block) ---------- */
function winterCouponWidgetHTML(idSuffix) {
  idSuffix = idSuffix || '';
  if (_winterCouponApplied) {
    return `<div class="winter-coupon-box wc-unlocked" id="couponBox${idSuffix}">
      <span class="wc-unlocked-msg">❄️ Coupon applied — extra ${WINTER_SALE.couponExtraPct}% off unlocked!</span>
    </div>`;
  }
  return `
<div class="winter-coupon-box" id="couponBox${idSuffix}">
  <div class="wc-row">
    <input type="text" class="wc-input" id="couponInput${idSuffix}" placeholder="Have a coupon code?" maxlength="24" autocomplete="off">
    <button type="button" class="wc-btn" onclick="handleWinterCouponClick('${idSuffix}')">Apply</button>
  </div>
  <div class="wc-msg" id="couponMsg${idSuffix}"></div>
</div>`;
}

function applyWinterCoupon(code) {
  const ok = String(code || '').trim().toUpperCase() === WINTER_SALE.couponCode;
  if (ok) _winterCouponApplied = true;
  document.dispatchEvent(new CustomEvent('winter-coupon-changed', { detail: { applied: _winterCouponApplied, justApplied: ok } }));
  return ok;
}

function handleWinterCouponClick(idSuffix) {
  const input = document.getElementById('couponInput' + idSuffix);
  const msg   = document.getElementById('couponMsg' + idSuffix);
  if (!input) return;
  const ok = applyWinterCoupon(input.value);
  if (msg) {
    if (ok) {
      msg.innerHTML = `✅ Coupon applied! Extra ${WINTER_SALE.couponExtraPct}% off added.`;
      msg.className = 'wc-msg wc-msg-ok wc-pop';
    } else {
      msg.innerHTML = `That code isn't valid.`;
      msg.className = 'wc-msg wc-msg-err wc-shake';
    }
  }
}

function isWinterCouponApplied() { return _winterCouponApplied; }

/* ---------- WINTER ARC BANNER ---------- */
function renderWinterBanner() {
  if (!WINTER_SALE.active || document.getElementById('winterBanner')) return;
  const html = `
<div id="winterBanner" class="winter-banner" role="region" aria-label="Winter Arc sale announcement">
  <span class="winter-banner-text">❄️ <strong>Winter Arc is here</strong> — ${WINTER_SALE.saleDiscountPct}% OFF the one-time setup fee on all 12 website plans, guaranteed. Have a coupon? Apply it for ${WINTER_SALE.couponExtraPct}% extra off. Monthly maintenance stays the same.</span>
  <div class="winter-banner-coupon">${winterCouponWidgetHTML('-banner')}</div>
  <a href="/pages/booking.html" class="winter-banner-cta">Claim Offer →</a>
  <button type="button" class="winter-banner-close" aria-label="Close banner" onclick="document.getElementById('winterBanner').remove()">✕</button>
</div>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}

/* ---------- WINTER ARC SNOWFALL ACCENT ---------- */
function renderSnowfall(count) {
  if (!WINTER_SALE.active || document.getElementById('snowfallLayer')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  count = count || (window.innerWidth < 640 ? 18 : 34);
  let flakes = '';
  for (let i = 0; i < count; i++) {
    const left  = (Math.random() * 100).toFixed(1);
    const dur   = (9 + Math.random() * 11).toFixed(1);
    const delay = (Math.random() * 14).toFixed(1);
    const size  = (6 + Math.random() * 11).toFixed(0);
    const opac  = (0.25 + Math.random() * 0.5).toFixed(2);
    flakes += `<span class="snowflake" style="left:${left}%;animation-duration:${dur}s;animation-delay:-${delay}s;font-size:${size}px;opacity:${opac}">❄</span>`;
  }
  document.body.insertAdjacentHTML('beforeend', `<div id="snowfallLayer" class="snowfall-layer winter-arc" aria-hidden="true">${flakes}</div>`);
  document.body.classList.add('winter-arc-mode');
}

/* Refresh every coupon widget box on the page (whichever suffix it uses)
   the moment a coupon is applied anywhere — banner, calculator, booking. */
document.addEventListener('winter-coupon-changed', () => {
  document.querySelectorAll('[id^="couponBox"]').forEach(box => {
    const suffix = box.id.replace('couponBox', '');
    box.outerHTML = winterCouponWidgetHTML(suffix);
  });
});

window.WINTER_SALE                = WINTER_SALE;
window.winterListPrice            = winterListPrice;
window.winterSalePrice            = winterSalePrice;
window.winterCouponPrice          = winterCouponPrice;
window.winterDiscount             = winterDiscount;
window.parseRupee                 = parseRupee;
window.winterPriceHTML            = winterPriceHTML;
window.winterPriceHTMLFromString  = winterPriceHTMLFromString;
window.winterCouponWidgetHTML     = winterCouponWidgetHTML;
window.applyWinterCoupon          = applyWinterCoupon;
window.handleWinterCouponClick    = handleWinterCouponClick;
window.isWinterCouponApplied      = isWinterCouponApplied;

/* ---------- NAV ---------- */
function renderNav(activePage) {
  const linksHTML = NAV_LINKS.map(l => {
    const isAct = activePage && l.href.includes(activePage);
    const cls   = [l.highlight ? 'btn-nav' : '', isAct ? 'active' : ''].filter(Boolean).join(' ');
    return `<li role="none"><a href="${l.href}" class="${cls}" role="menuitem">${l.label}</a></li>`;
  }).join('');

  const html = `
<a class="skip-link" href="#main-content">Skip to main content</a>
<nav role="navigation" aria-label="Main navigation">
  <a href="/index.html" class="logo" aria-label="NorthWeb Co. home">NorthWeb <span>Co.</span></a>
  <ul class="nav-links" id="navLinks" role="menubar">${linksHTML}</ul>
  <div class="nav-actions">
    <a href="https://wa.me/${WA_NUMBER}?text=Hi+Ankur%2C+I+want+a+free+consultation+for+my+business+website." class="nav-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      ${WA_DISPLAY}
    </a>
  </div>
  <button class="hamburger" id="hamburger" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="navLinks">
    <span></span><span></span><span></span>
  </button>
</nav>`;

  const t = document.getElementById('nav-root');
  if (t) t.innerHTML = html;

  const ham  = document.getElementById('hamburger');
  const navL = document.getElementById('navLinks');
  if (ham && navL) {
    ham.addEventListener('click', () => {
      const open = navL.classList.toggle('open');
      ham.setAttribute('aria-expanded', String(open));
    });
    navL.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navL.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  const html = `
<footer role="contentinfo">
  <div class="footer-top">
    <div class="footer-brand">
      <a href="/index.html" class="logo footer-logo" aria-label="NorthWeb Co. home">NorthWeb <span>Co.</span></a>
      <p>Professional websites for local businesses across Northeast India. Built by Ankur.</p>
    </div>
    <div class="footer-col">
      <h4>Solutions</h4>
      <ul>
        <li><a href="/pages/solutions/showcase.html">Collection Showcase</a></li>
        <li><a href="/pages/solutions/ecommerce.html">D2C E-commerce</a></li>
        <li><a href="/pages/solutions/restaurant.html">Restaurant / Cafe</a></li>
        <li><a href="/pages/solutions/business.html">Business / Corporate</a></li>
        <li><a href="/index.html#solutions">All 12 Solutions →</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="/index.html#demos">Live Demos</a></li>
        <li><a href="/index.html#process">Our Process</a></li>
        <li><a href="/pages/booking.html">Book a Consultation</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Legal</h4>
      <ul>
        <li><a href="/pages/policies.html#privacy">Privacy Policy</a></li>
        <li><a href="/pages/policies.html#terms">Terms of Service</a></li>
        <li><a href="/pages/policies.html#refund">Refund Policy</a></li>
        <li><a href="/pages/policies.html#cookie">Cookie Policy</a></li>
        <li><a href="https://wa.me/${WA_NUMBER}?text=I+want+to+request+deletion+of+my+data" target="_blank" rel="noopener noreferrer">Data Deletion Request</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} NorthWeb Co. · Ankur · Northeast India · <a href="mailto:${EMAIL}">${EMAIL}</a></span>
    <span>
      <a href="https://wa.me/${WA_NUMBER}?text=Hi+Ankur%2C+I+want+a+free+consultation+for+my+business+website." target="_blank" rel="noopener noreferrer">WhatsApp: ${WA_DISPLAY}</a>
      &nbsp;·&nbsp;<a href="/pages/policies.html">Privacy</a>
      &nbsp;·&nbsp;<a href="/pages/policies.html#terms">Terms</a>
    </span>
  </div>
</footer>
<a href="https://wa.me/${WA_NUMBER}?text=Hi+Ankur%2C+I+want+a+free+consultation+for+my+business+website." class="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat with NorthWeb Co. on WhatsApp">
  <svg width="23" height="23" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>`;

  const t = document.getElementById('footer-root');
  if (t) t.innerHTML = html;
}

/* ---------- COOKIE BANNER ---------- */
function renderCookieBanner() {
  const html = `
<div id="cookieBanner" role="dialog" aria-label="Cookie consent">
  <span>We use cookies to improve your experience. See our <a href="/pages/policies.html#cookie">Cookie Policy</a>.</span>
  <div class="cookie-actions">
    <button class="cookie-btn decline" onclick="dismissCookie('decline')">Decline</button>
    <button class="cookie-btn accept"  onclick="dismissCookie('accept')">Accept</button>
  </div>
</div>`;

  const t = document.getElementById('cookie-root');
  if (t) {
    t.innerHTML = html;
    try {
      if (localStorage.getItem('cookieConsent')) {
        document.getElementById('cookieBanner').style.display = 'none';
      }
    } catch(e) {}
  }
}

window.dismissCookie = function(choice) {
  try { localStorage.setItem('cookieConsent', choice); } catch(e) {}
  const b = document.getElementById('cookieBanner');
  if (b) b.style.display = 'none';
};

/* ---------- AUTO-INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  let activePage = '';
  if (path.includes('booking'))  activePage = 'booking';
  if (path.includes('policies')) activePage = 'policies';

  renderNav(activePage);
  renderFooter();
  renderCookieBanner();
  renderWinterBanner();
  renderSnowfall();
});
