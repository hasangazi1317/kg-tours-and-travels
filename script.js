import {
  KG_DATA, QURBANI_PRICE, WA_NUMBER, ZONE_TWO_CAMP, calculateHajjEstimate, formatINR,
  renderComparisonRows, renderPackageCards, renderPackageOptions,
} from './packages.mjs';

// Render Packages
const packagesGrid = document.getElementById('packagesGrid');
function renderPackages(filter = 'all', useBuiltCards = false) {
  const list = filter === 'all' ? KG_DATA : KG_DATA.filter((p) => p.durationType === filter);
  if (!useBuiltCards) packagesGrid.innerHTML = renderPackageCards(list);

  packagesGrid.querySelectorAll('.pkg-card').forEach((card) => {
    const pkg = KG_DATA.find((x) => x.id === card.dataset.id);
    const pEl = card.querySelector('.live-p');
    const lEl = card.querySelector('.live-l');
    const waEl = card.querySelector('.card-wa-link');
    card.querySelectorAll('.tier-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.tier-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const priceFmt = formatINR(btn.dataset.price);
        pEl.textContent = priceFmt;
        lEl.textContent = `${btn.dataset.label} / person`;
        waEl.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Assalamu Alaikum KG Tours & Travels, I am interested in ${pkg.name} (${pkg.code}) — ${btn.dataset.label} (${priceFmt}).`)}`;
      });
    });
  });
}
renderPackages('all', Boolean(packagesGrid.querySelector('.pkg-card')));

const packageFilters = document.querySelectorAll('.f-tab');
function selectPackageFilter(filter) {
  packageFilters.forEach((tab) => {
    const selected = tab.dataset.filter === filter;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
  renderPackages(filter);
}
packageFilters.forEach((tab) => {
  tab.addEventListener('click', () => selectPackageFilter(tab.dataset.filter));
});

const packageComparison = document.getElementById('packageComparison');
if (!packageComparison.rows.length) packageComparison.innerHTML = renderComparisonRows();
packageComparison.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#package-"]');
  if (link && !document.getElementById(link.hash.slice(1))) selectPackageFilter('all');
});

// Journey Phase Switcher
const journeyPhoto = document.getElementById('journeyPhoto');
const journeyCaption = document.getElementById('journeyCaption');
document.querySelectorAll('.phase-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.phase-item').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (journeyPhoto) journeyPhoto.src = btn.dataset.img;
    if (journeyCaption) journeyCaption.textContent = btn.dataset.cap;
  });
});

// Live Tariff Estimator
const estPkg = document.getElementById('estPkg');
const estRoom = document.getElementById('estRoom');
const estUpgWrap = document.getElementById('estUpgWrap');
const estUpg = document.getElementById('estUpg');
const estCamp = document.getElementById('estCamp');
const estAirline = document.getElementById('estAirline');
const estPax = document.getElementById('estPax');
const estQurbani = document.getElementById('estQurbani');

const callbackPackage = document.getElementById('cbPkg');
if (!estPkg.options.length) estPkg.innerHTML = renderPackageOptions();
if (callbackPackage.options.length === 1) {
  callbackPackage.insertAdjacentHTML('afterbegin', renderPackageOptions());
  callbackPackage.selectedIndex = 0;
}

function populateOptionsForPkg() {
  const p = KG_DATA.find((x) => x.id === estPkg.value);
  estRoom.innerHTML = p.rooms.map((r, i) => `<option value="${i}">${r.label} (${formatINR(r.price)})</option>`).join('');
  if (p.upgrades.length) {
    estUpgWrap.style.display = 'flex';
    estUpg.innerHTML = p.upgrades.map((u, i) => `<option value="${i}">${u.label}${u.extra ? ' (+' + formatINR(u.extra) + ')' : ''}</option>`).join('');
  } else {
    estUpgWrap.style.display = 'none';
    estUpg.innerHTML = '';
  }
  estCamp.replaceChildren(new Option(p.campBase + ' (included)', '0'));
  if (p.campUp) estCamp.add(new Option(ZONE_TWO_CAMP + ' (+' + formatINR(p.campUp) + ')', p.campUp));
  estAirline.innerHTML = p.airlines.map((a, i) => `<option value="${i}">${a.label}${a.extra ? ' (+' + formatINR(a.extra) + ')' : ' (included)'}</option>`).join('');
  updateEstimate();
}

function updateEstimate() {
  const p = KG_DATA.find((x) => x.id === estPkg.value);
  const r = p.rooms[Number(estRoom.value) || 0];
  const u = p.upgrades.length ? p.upgrades[Number(estUpg.value) || 0] : { label: 'None', extra: 0 };
  const campExtra = Number(estCamp.value) || 0;
  const air = p.airlines[Number(estAirline.value) || 0];
  const qurb = estQurbani.checked ? QURBANI_PRICE : 0;
  const pax = Number(estPax.value) || 1;
  const { subtotal, gst, tcs, perPerson, total } = calculateHajjEstimate(
    r.price + u.extra + campExtra + air.extra + qurb, pax
  );

  document.getElementById('estCode').textContent = `${p.code} · ${p.nights.toUpperCase()}`;
  document.getElementById('estTitle').textContent = p.name;
  document.getElementById('estDates').textContent = `${p.dep} → ${p.arr}`;
  document.getElementById('estBreakdown').innerHTML = `
    <div><span>Package Price (${r.label})</span><strong>${formatINR(r.price)}</strong></div>
    <div><span>Makkah 01 Upgrade</span><strong>${u.extra ? '+' + formatINR(u.extra) : 'Included'}</strong></div>
    <div><span>Hajj Camp</span><strong>${campExtra ? '+' + formatINR(campExtra) : 'Included'}</strong></div>
    <div><span>Flight Route</span><strong>${air.extra ? '+' + formatINR(air.extra) : 'Included'}</strong></div>
    <div><span>Qurbani</span><strong>${qurb ? '+' + formatINR(qurb) : 'Not selected'}</strong></div>
    <div><span>Subtotal per person</span><strong>${formatINR(subtotal)}</strong></div>
    <div><span>GST (5%)</span><strong>${formatINR(gst)}</strong></div>
    <div><span>TCS (2%)</span><strong>${formatINR(tcs)}</strong></div>
  `;
  document.getElementById('estPer').textContent = formatINR(perPerson);
  document.getElementById('estTotal').textContent = formatINR(total);

  const msg = `Assalamu Alaikum KG Tours & Travels, quote inquiry:\nPackage: ${p.name} (${p.code})\nRoom: ${r.label}\nMakkah room upgrade: ${u.label}\nMina camp: ${campExtra ? ZONE_TWO_CAMP : p.campBase}\nAirline: ${air.label}\nQurbani: ${qurb ? "Included in estimate" : "Not selected"}\nPilgrims: ${pax}\nGST per person (5%): ${formatINR(gst)}\nTCS per person (2%): ${formatINR(tcs)}\nTotal estimate including GST and TCS: ${formatINR(total)}`;
  document.getElementById('estWaBtn').href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

estPkg.addEventListener('change', populateOptionsForPkg);
[estRoom, estUpg, estCamp, estAirline, estPax, estQurbani].forEach((el) => el.addEventListener('change', updateEstimate));
populateOptionsForPkg();

// Dossier Drawer
const overlay = document.getElementById('dossierOverlay');
const dBody = document.getElementById('dBody');
const dCode = document.getElementById('dCode');

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.open-dossier');
  if (!btn) return;
  const p = KG_DATA.find((x) => x.id === btn.dataset.id);
  if (!p) return;
  dCode.textContent = `${p.code} · ${p.nights}`;
  dBody.innerHTML = `
    <h2 style="margin:0 0 6px;font-family:'Fraunces',serif;">${p.name}</h2>
    <p style="margin:0 0 14px;color:#475569;">${p.tourType} · ${p.dep} → ${p.arr}</p>
    ${p.stays.map((s) => `<div class="d-block"><h4>${s.title}</h4><p>${s.dates} · ${s.accommodation}${s.transport ? ' · ' + s.transport : ''}</p></div>`).join('')}
    <div class="d-block">
      <h4>Mina Camp, Qurbani &amp; Flights</h4>
      <p>Camp included: ${p.campBase}</p>
      ${p.campUp ? `<p>Camp upgrade: ${ZONE_TWO_CAMP} (+${formatINR(p.campUp)} per person)</p>` : ''}
      <p>Meal plan: ${p.meals}</p>
      <p>Optional Qurbani: ${formatINR(QURBANI_PRICE)} per person</p>
      ${p.upgrades.length ? `<p>Makkah room upgrades: ${p.upgrades.slice(1).map((upgrade) => upgrade.label + ' +' + formatINR(upgrade.extra)).join(' · ')}</p>` : ''}
      <ul>${p.airlines.map((airline) => `<li>${airline.label} ${airline.extra ? '(+' + formatINR(airline.extra) + ')' : '(included)'}</li>`).join('')}</ul>
    </div>
  `;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
});

function closeDossier() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}
document.getElementById('dClose').addEventListener('click', closeDossier);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDossier(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDossier(); });

// Mobile Navigation
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
burgerBtn.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mainNav.classList.remove('open')));

// Callback Form -> WhatsApp redirect
document.getElementById('callbackForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const packageLabel = callbackPackage.selectedOptions[0].textContent;
  const text = `Assalamu Alaikum KG Tours & Travels, callback request from ${fd.get('name')} (${fd.get('phone')}) for ${packageLabel} departing ${fd.get('city')}.`;
  document.getElementById('cbStatus').textContent = 'Opening WhatsApp with your details...';
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

document.getElementById('callbackSubmit').disabled = false;

document.documentElement.classList.add('has-package-controls');

// Scroll animations are optional when the external scripts are unavailable.
if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.h-anim', {
    y: 22,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power3.out'
  });

  gsap.to('#heroParallax', {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero-stage',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      immediateRender: false,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) setTimeout(() => { target.scrollIntoView({ behavior: 'auto' }); ScrollTrigger.refresh(); }, 100);
  }
}
