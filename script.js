const KG_DATA = [
  {
    id: 'bronze',
    code: 'HT-100',
    durationType: 'long',
    nights: '38 Nights',
    name: 'Bronze Package',
    subtitle: '38-Night Hajj Tour (Hotel Changes Included)· Bronze Menu',
    badge: '38 Nights · Budget Option',
    badgeClass: '',
    featured: false,
    img: '../assets/mina-tents.jpg',
    dep: '11 May 2027',
    arr: '18 June 2027',
    campBase: 'Category-3 (Zone-5)',
    campUp: 116500,
    qurbani: 20500,
    rooms: [
      { label: '5–6 Room', price: 632000 },
      { label: '4 Sharing', price: 638500 },
      { label: '3 Sharing', price: 646500 },
      { label: '2 Sharing', price: 673500 }
    ],
    upgrades: [],
    airlines: [
      { label: 'Bom–Jed–Bom | Via Flight (Included)', extra: 0 },
      { label: 'Del–Jed–Del | Indigo or Similar (+₹10,000/-)', extra: 10000 },
      { label: 'Amd–Jed–Amd | Via Flight (+₹5,000/-)', extra: 5000 }
    ],
    stays: [
      { title: 'Stay in Makkah 01', text: '05–08 Zil Hajj (11–14 May) & 12–21 Zil Hajj (18–27 May 2027) · Apartment in Azizya / Rusaifa / Kakiya Area (Common Bathroom) · 5–6 Sharing · 5–7 Km from Haram (Bus Service)' },
      { title: 'Stay in Makkah 02', text: '21 Zil Hajj – 04 Moharam (27 May – 09 June 2027) · Hotel Snood Ajyad or Similar (1 Star) · 300 Mtrs to Haram' },
      { title: 'Stay in Madina', text: '04–13 Moharam (09–18 June 2027) · Hotel Mokhtara Diamond or Similar (2 Star) · 300 Mtrs from Haram' }
    ]
  },
  {
    id: 'silver',
    code: 'HT-06',
    durationType: 'long',
    nights: '38 Nights',
    name: 'Silver Package',
    subtitle:'38-Night Hajj Tour (Hotel Changes Included)· Silver Menu',
    badge: 'Summer Premium Package',
    badgeClass: 'em',
    featured: true,
    img: '../assets/makkah-hotel.jpg',
    dep: '12 April 2027',
    arr: '20 May 2027',
    campBase: 'Category-3 (Zone-5)',
    campUp: 107500,
    qurbani: 20500,
    rooms: [
      { label: '4 Sharing', price: 678000 },
      { label: '3 Sharing', price: 696500 },
      { label: '2 Sharing', price: 734000 }
    ],
    upgrades: [
      { label: 'Standard Room(Included)', extra: 0 },
      { label: 'Quad Upgrade (+₹20,000/-)', extra: 20000 },
      { label: 'Triple Upgrade (+₹40,000/-)', extra: 40000 },
      { label: 'Twin Upgrade (+₹95,000/-)', extra: 95000 }
    ],
    airlines: [
      { label: 'Bom–Jed–Bom | Akasa or Similar (Included)', extra: 0 },
      { label: 'Del–Jed–Del | Indigo or Similar (+₹10,000/-)', extra: 10000 },
      { label: 'Amd–Jed–Amd | Via Flight (+₹5,000/-)', extra: 5000 },
      { label: 'Bom–Jed–Bom | Saudia (+₹40,000/-)', extra: 40000 },
      { label: 'Del–Jed–Del | Saudia (+₹30,000/-)', extra: 30000 }
    ],
    stays: [
      { title: 'Stay in Madina', text: '05–14 Zil Qad (12–21 April 2027) · Hotel Ritz Al Madina or Similar (3 Star) · 250 Mtrs from Haram' },
      { title: 'Stay in Makkah 01', text: '14–25 Zil Qad (21 April – 02 May 2027) · Hotel Jabal Omar Marriott or Similar (5 Star) · 400 Mtrs from Haram' },
      { title: 'Stay in Makkah 02', text: '25 Zil Qad – 08 Zil Hajj (02–14 May) & 12–14 Zil Hajj (18–20 May 2027) · Hotel Azizia / Rusaifa / Kakiya Area (Attach Bathroom) · 5–6 Sharing · 5–7 Km (Bus Service)' }
    ]
  },
  {
    id: 'gold',
    code: 'HT-04',
    durationType: 'short',
    nights: '20 Nights',
    name: 'Gold Package',
    subtitle: '20-Night Hajj Tour (Hotel Changes Included)· Gold Full Board',
    badge: 'Special 20-Night Package',
    badgeClass: 'blue',
    featured: false,
    img: '../assets/madina-nabawi.jpg',
    dep: '03 May 2027',
    arr: '23 May 2027',
    campBase: 'Category-3 (Zone-5)',
    campUp: 107500,
    qurbani: 20500,
    rooms: [
      { label: '4 to 5 Room', price: 715500 },
      { label: 'Triple Room', price: 732500 },
      { label: 'Twin Room', price: 792500 }
    ],
    upgrades: [
      { label: 'Standard Room(Included)', extra: 0 },
      { label: '4 Sharing (+₹20,000/-)', extra: 20000 },
      { label: '3 Sharing (+₹40,000/-)', extra: 40000 },
      { label: '2 Sharing (+₹95,000/-)', extra: 95000 }
    ],
    airlines: [
      { label: 'Bom–Jed–Bom | Akasa or Similar (Included)', extra: 0 },
      { label: 'Del–Jed–Del | Indigo or Similar (+₹10,000/-)', extra: 10000 },
      { label: 'Amd–Jed–Amd | Via Flight (+₹10,000/-)', extra: 10000 }
    ],
    stays: [
      { title: 'Stay in Makkah 01', text: '26 Zil Qad – 03 Zil Hajj (03–09 May 2027) · Hotel Snood Ajyad or Similar (1 Star) · 300 Mtrs to Haram' },
      { title: 'Stay in Makkah 02', text: '03–08 Zil Hajj (09–14 May) & 12–14 Zil Hajj (18–20 May 2027) · Hotel Al Azizya / Rusaifa / Kakiya (Attach Bathroom) · 5–6 Sharing · 5–7 Km (No Transport)' },
      { title: 'Stay in Madina', text: '14–17 Zil Hajj (20–23 May 2027) · Hotel Ritz Al Madina or Similar (3 Star) · 250 Mtrs from Haram' }
    ]
  }
];

const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}/-`;
const WA_NUMBER = '919909739266';

// Render Packages
const packagesGrid = document.getElementById('packagesGrid');
function renderPackages(filter = 'all') {
  const list = filter === 'all' ? KG_DATA : KG_DATA.filter((p) => p.durationType === filter);
  packagesGrid.innerHTML = list.map((p) => {
    const firstRoom = p.rooms[0];
    const waText = encodeURIComponent(`Assalamu Alaikum KG Tours & Travels, I am interested in ${p.name} (${p.code}) — ${firstRoom.label} (${formatINR(firstRoom.price)}).`);
    return `
      <article class="pkg-card ${p.featured ? 'featured' : ''}" data-id="${p.id}">
        <div class="pkg-photo">
          <img src="${p.img}" alt="${p.name} destination preview" loading="lazy" />
          <span class="pkg-badge ${p.badgeClass}">${p.badge}</span>
        </div>
        <div class="pkg-body">
          <div class="pkg-title-row">
            <h3>${p.name}</h3>
            <span class="pkg-code">${p.code}</span>
          </div>
          <div class="pkg-dates">${p.dep} → ${p.arr} · ${p.nights}</div>
          <div class="tier-row">
            ${p.rooms.map((r, i) => `
              <button type="button" class="tier-pill ${i === 0 ? 'active' : ''}" data-price="${r.price}" data-label="${r.label}">${r.label}</button>
            `).join('')}
          </div>
          <div class="pkg-price-bar">
            <strong class="live-p">${formatINR(firstRoom.price)}</strong>
            <span class="live-l">${firstRoom.label} / person</span>
          </div>
          <ul class="pkg-stays-mini">
            <li><strong>Main Hotel Stay:</strong> ${p.stays[1].text.split('·')[1] || p.stays[0].text}</li>
            <li><strong>Camp:</strong> ${p.campBase} · <strong>Qurbani:</strong> ${formatINR(p.qurbani)}</li>
          </ul>
          <div class="pkg-actions">
            <button type="button" class="btn-soft open-dossier" data-id="${p.id}">Full Travel Plan</button>
            <a href="https://wa.me/${WA_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="btn-wa-card card-wa-link">Book On WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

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
renderPackages('all');

document.querySelectorAll('.f-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.f-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderPackages(tab.dataset.filter);
  });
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

estPkg.innerHTML = KG_DATA.map((p) => `<option value="${p.id}" ${p.id === 'silver' ? 'selected' : ''}>${p.name} (${p.code})</option>`).join('');

function populateOptionsForPkg() {
  const p = KG_DATA.find((x) => x.id === estPkg.value);
  estRoom.innerHTML = p.rooms.map((r, i) => `<option value="${i}">${r.label} (${formatINR(r.price)})</option>`).join('');
  if (p.upgrades.length) {
    estUpgWrap.style.display = 'flex';
    estUpg.innerHTML = p.upgrades.map((u, i) => `<option value="${i}">${u.label}</option>`).join('');
  } else {
    estUpgWrap.style.display = 'none';
    estUpg.innerHTML = '';
  }
  estCamp.innerHTML = `
    <option value="0">${p.campBase} (Included)</option>
    <option value="${p.campUp}">Zone-II, Category-1 Mina Camp(+${formatINR(p.campUp)})</option>
  `;
  estAirline.innerHTML = p.airlines.map((a, i) => `<option value="${i}">${a.label}</option>`).join('');
  updateEstimate();
}

function updateEstimate() {
  const p = KG_DATA.find((x) => x.id === estPkg.value);
  const r = p.rooms[Number(estRoom.value) || 0];
  const u = p.upgrades.length ? p.upgrades[Number(estUpg.value) || 0] : { label: 'None', extra: 0 };
  const campExtra = Number(estCamp.value) || 0;
  const air = p.airlines[Number(estAirline.value) || 0];
  const qurb = estQurbani.checked ? p.qurbani : 0;
  const pax = Number(estPax.value) || 1;
  const per = r.price + u.extra + campExtra + air.extra + qurb;
  const total = per * pax;

  document.getElementById('estCode').textContent = `${p.code} · ${p.nights.toUpperCase()}`;
  document.getElementById('estTitle').textContent = p.name;
  document.getElementById('estDates').textContent = `${p.dep} → ${p.arr}`;
  document.getElementById('estBreakdown').innerHTML = `
    <div><span>Package Price (${r.label})</span><strong>${formatINR(r.price)}</strong></div>
    <div><span>Makkah 01 Upgrade</span><strong>${u.extra ? '+' + formatINR(u.extra) : 'Included'}</strong></div>
    <div><span>Hajj Camp</span><strong>${campExtra ? '+' + formatINR(campExtra) : 'Cat-3 Included'}</strong></div>
    <div><span>Flight Route</span><strong>${air.extra ? '+' + formatINR(air.extra) : 'Included'}</strong></div>
    <div><span>Qurbani</span><strong>${qurb ? '+' + formatINR(qurb) : 'Not Included'}</strong></div>
  `;
  document.getElementById('estPer').textContent = formatINR(per);
  document.getElementById('estTotal').textContent = formatINR(total);

  const msg = `Assalamu Alaikum KG Tours & Travels, quote inquiry:\nPackage: ${p.name} (${p.code})\nRoom: ${r.label}\nAirline: ${air.label}\nPilgrims: ${pax}\nTotal Estimate: ${formatINR(total)}`;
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
  dCode.textContent = `${p.code} · ${p.badge}`;
  dBody.innerHTML = `
    <h2 style="margin:0 0 6px;font-family:'Fraunces',serif;">${p.name}</h2>
    <p style="margin:0 0 14px;color:#475569;">${p.subtitle} · ${p.dep} → ${p.arr}</p>
    ${p.stays.map((s) => `<div class="d-block"><h4>${s.title}</h4><p>${s.text}</p></div>`).join('')}
    <div class="d-block">
      <h4>Mina Camp, Qurbani &amp; Flights</h4>
      <p style="margin-bottom:6px;">Camp: ${p.campBase} (Upgrade: Zone-II Cat-1 at ${formatINR(p.campUp)})</p>
      <p style="margin-bottom:6px;">Qurbani Charge: ${formatINR(p.qurbani)}</p>
      ${p.upgrades.length ? `<p style="margin-bottom:6px;">Makkah 01 Upgrades: Quad +₹20,000/- · Triple +₹40,000/- · Twin +₹95,000/-</p>` : ''}
      <ul>${p.airlines.map((a) => `<li>${a.label}</li>`).join('')}</ul>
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
  const text = `Assalamu Alaikum KG Tours & Travels, callback request from ${fd.get('name')} (${fd.get('phone')}) for ${fd.get('pkg')} departing ${fd.get('city')}.`;
  document.getElementById('cbStatus').textContent = 'Opening WhatsApp with your details...';
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

// Clean GSAP ScrollTrigger Choreography (Zero jitter)
if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
    const target = document.querySelector(window.location.hash);
    if (target) setTimeout(() => { target.scrollIntoView({ behavior: 'auto' }); ScrollTrigger.refresh(); }, 100);
  }
}
