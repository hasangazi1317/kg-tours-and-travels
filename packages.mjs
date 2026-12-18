const roomLabels = {
  quad: ['Quad', 'Triple', 'Twin'],
  fourToFive: ['4–5 sharing', 'Triple', 'Twin'],
  fiveToSix: ['5–6 sharing', 'Quad', 'Triple', 'Twin'],
};

const hotel = {
  snood: 'Hotel Snood Ajyad or similar (1★, 300 m from Masjid al-Haram)',
  safwa: 'Makkah Hotel or Safwa Towers or similar (5★, beside Masjid al-Haram)',
  marriott: 'Jabal Omar Marriott or similar (5★, 400 m from Masjid al-Haram)',
  saja: 'Saja Makkah or similar (3★, 2 km from Masjid al-Haram)',
  ritz: 'Ritz Al Madina or similar (3★, 250 m from Masjid an-Nabawi)',
  aqeeq: 'Al Aqeeq Madina or similar (5★, 25 m from Masjid an-Nabawi)',
  pullman: 'Zamzam Pullman Madina or similar (5★, 100 m from Masjid an-Nabawi)',
  mokhtara: 'Mokhtara Diamond or similar (2★, 300 m from Masjid an-Nabawi)',
  zowar: 'Grand Zowar or similar (1★, 600 m from Masjid an-Nabawi)',
  azizia: 'Hotel in Azizia, Rusaifa or Kakiya (attached bathroom, 5–7 km from Haram)',
  premiumAzizia: 'Premium hotel in Azizia, Rusaifa or Kakiya (attached bathroom, 5–7 km from Haram)',
  apartment: 'Apartment in Azizia, Rusaifa or Kakiya (shared bathroom, 5–7 km from Haram)',
};

const stay = (title, dates, accommodation, transport = '') => ({
  title, dates, accommodation, transport,
});

const makkah01 = (dates, accommodation, transport) => stay('Makkah stay 1', dates, accommodation, transport);
const makkah02 = (dates, accommodation, transport) => stay('Makkah stay 2', dates, accommodation, transport);
const madina = (dates, accommodation) => stay('Madina stay', dates, accommodation);
const earlyMadina = (accommodation) => madina('12–21 April 2027', accommodation);
const earlyMakkah = (accommodation) => makkah01('21 April–2 May 2027', accommodation);
const earlyAzizia = (accommodation) => makkah02('2–14 May and 18–20 May 2027', accommodation, 'Bus service');
const maySplitStay = '11–14 May and 18–20 May 2027';
const mayLongStay = '11–14 May and 18–27 May 2027';
const mayShiftStay = '11–14 May and 18–21 May 2027';
const mayMadina = (accommodation) => madina('20–23 May 2027', accommodation);
const lateMayMadina = (accommodation) => madina('27–30 May 2027', accommodation);
const juneMadina = (accommodation) => madina('9–18 June 2027', accommodation);
const longPullman = madina('7–16 June 2027', hotel.pullman);
const bronzeAzizia = makkah01(mayLongStay, hotel.apartment, '5–6 sharing · Bus service');

const travelWindows = {
  may12: ['11 May 2027', '23 May 2027'],
  may19: ['11 May 2027', '30 May 2027'],
  may20: ['3 May 2027', '23 May 2027'],
  june36: ['11 May 2027', '16 June 2027'],
  june38: ['11 May 2027', '18 June 2027'],
  april38: ['12 April 2027', '20 May 2027'],
};

const roomUpgrades = [
  { label: 'Standard (included)', extra: 0 },
  { label: 'Quad', extra: 20000 },
  { label: 'Triple', extra: 40000 },
  { label: 'Twin', extra: 95000 },
];

export const ZONE_TWO_CAMP = 'Category 1 (Zone 2)';
export const QURBANI_PRICE = 20500;
export const AHMEDABAD_FLIGHT_SURCHARGE = 5000;
export const WA_NUMBER = '919909739266';

function hajjPackage({
  code, tier, nights, travel, prices, sharing = roomLabels.quad, stays,
  shifting = false, mainStay = 0, meals = tier, upgradeRoom = false,
  zoneTwo = false, viaMumbai = false, saudia = false,
  ahmedabadSurcharge = AHMEDABAD_FLIGHT_SURCHARGE,
}) {
  const [dep, arr] = travelWindows[travel];
  const longTour = nights >= 36;
  const ahmedabadFlight = {
    label: ahmedabadSurcharge === AHMEDABAD_FLIGHT_SURCHARGE ? 'Ahmedabad return flight' : 'Flight from Ahmedabad',
    extra: ahmedabadSurcharge,
  };
  const airlines = [
    { label: viaMumbai ? 'Mumbai via flight' : 'Mumbai · Akasa or similar', extra: 0 },
    { label: 'Delhi · IndiGo or similar', extra: 10000 },
    ahmedabadFlight,
  ];
  if (saudia) {
    airlines.push({ label: 'Mumbai · Saudia', extra: 40000 }, { label: 'Delhi · Saudia', extra: 30000 });
  }
  return {
    id: code.toLowerCase(), code, name: tier + ' Package', nights: nights + ' nights', dep, arr,
    durationType: longTour ? 'long' : 'short', tourType: shifting ? 'Shifting' : 'Non-shifting',
    rooms: prices.map((price, index) => ({ label: sharing[index], price })),
    stays, mainHotel: stays[mainStay].accommodation, meals, airlines, ahmedabadFlight,
    campBase: zoneTwo ? ZONE_TWO_CAMP : 'Category 3 (Zone 5)',
    campUp: zoneTwo ? 0 : tier === 'Bronze' ? 116500 : 107500,
    upgrades: upgradeRoom ? roomUpgrades : [],
    img: shifting ? 'assets/makkah-hotel.jpg' : 'assets/madina-nabawi.jpg',
    badgeClass: tier === 'Diamond' || tier === 'Platinum' ? 'blue' : tier === 'Gold' ? 'em' : '',
  };
}

// Package detail sheets on pages 4–20 of the 14 December 2026 Hajj brochure.
export const KG_DATA = [
  hajjPackage({
    code: 'HT-01', tier: 'Gold', nights: 12, travel: 'may12', sharing: roomLabels.fourToFive,
    prices: [804000, 831500, 974500], meals: 'Gold full board',
    stays: [makkah01(maySplitStay, hotel.snood), mayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-09', tier: 'Silver', nights: 12, travel: 'may12', sharing: roomLabels.fiveToSix,
    prices: [644500, 660000, 697000, 771000], meals: 'Silver full board',
    stays: [makkah01(maySplitStay, hotel.azizia, 'No bus service'), mayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-15', tier: 'Gold', nights: 12, travel: 'may12',
    prices: [671500, 711500, 791500], meals: 'Gold full board',
    stays: [makkah01(maySplitStay, hotel.premiumAzizia, 'No bus service'), mayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-08', tier: 'Silver', nights: 19, travel: 'may19', sharing: roomLabels.fiveToSix,
    ahmedabadSurcharge: 10000,
    prices: [646500, 659500, 692000, 757000], meals: 'Silver full board',
    stays: [makkah01(mayLongStay, hotel.azizia, 'Bus service'), lateMayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-12', tier: 'Platinum', nights: 19, travel: 'may19', shifting: true, mainStay: 1,
    ahmedabadSurcharge: 10000,
    prices: [768000, 804000, 875500], meals: 'Gold full board', upgradeRoom: true,
    stays: [makkah01(mayShiftStay, hotel.premiumAzizia, '5–6 sharing · No bus service'), makkah02('21–27 May 2027', hotel.safwa), lateMayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-13', tier: 'Diamond', nights: 19, travel: 'may19', shifting: true, mainStay: 1,
    ahmedabadSurcharge: 10000,
    prices: [919500, 984500, 1114000], meals: 'Gold full board', zoneTwo: true,
    stays: [makkah01(mayShiftStay, hotel.premiumAzizia, 'No bus service'), makkah02('21–27 May 2027', hotel.safwa), lateMayMadina(hotel.aqeeq)],
  }),
  hajjPackage({
    code: 'HT-14', tier: 'Platinum', nights: 19, travel: 'may19',
    ahmedabadSurcharge: 10000,
    prices: [674500, 710000, 781000], meals: 'Gold full board',
    stays: [makkah01(mayLongStay, hotel.premiumAzizia, 'Bus service'), lateMayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-02', tier: 'Gold', nights: 20, travel: 'may20', sharing: roomLabels.fourToFive,
    ahmedabadSurcharge: 10000,
    prices: [862500, 892500, 1056500], meals: 'Gold full board',
    stays: [makkah01('3–14 May and 18–20 May 2027', hotel.snood), mayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-04', tier: 'Gold', nights: 20, travel: 'may20', sharing: roomLabels.fourToFive, shifting: true,
    ahmedabadSurcharge: 10000,
    prices: [735500, 752500, 812500], meals: 'Gold full board', upgradeRoom: true,
    stays: [makkah01('3–9 May 2027', hotel.snood), makkah02('9–14 May and 18–20 May 2027', hotel.azizia, '5–6 sharing · No bus service'), mayMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-10', tier: 'Gold', nights: 36, travel: 'june36', shifting: true, mainStay: 1,
    prices: [768000, 783000, 814000], upgradeRoom: true, saudia: true,
    stays: [makkah01(mayLongStay, hotel.premiumAzizia, '5–6 sharing · Bus service'), makkah02('27 May–7 June 2027', hotel.safwa), longPullman],
  }),
  hajjPackage({
    code: 'HT-11', tier: 'Platinum', nights: 36, travel: 'june36', shifting: true, mainStay: 1,
    prices: [870000, 913500, 1000000], meals: 'Gold', upgradeRoom: true, saudia: true,
    stays: [makkah01(mayShiftStay, hotel.premiumAzizia, '5–6 sharing · No bus service'), makkah02('21 May–7 June 2027', hotel.safwa), longPullman],
  }),
  hajjPackage({
    code: 'HT-300', tier: 'Bronze', nights: 38, travel: 'june38', sharing: roomLabels.fiveToSix, shifting: true, mainStay: 1,
    prices: [640000, 642500, 648000, 666500], viaMumbai: true,
    stays: [bronzeAzizia, makkah02('27 May–9 June 2027', hotel.saja), juneMadina(hotel.zowar)],
  }),
  hajjPackage({
    code: 'HT-200', tier: 'Bronze', nights: 38, travel: 'april38', sharing: roomLabels.fiveToSix, shifting: true, mainStay: 1,
    prices: [640000, 640500, 645500, 662500], viaMumbai: true,
    stays: [earlyMadina(hotel.zowar), earlyMakkah(hotel.saja), earlyAzizia(hotel.apartment)],
  }),
  hajjPackage({
    code: 'HT-100', tier: 'Bronze', nights: 38, travel: 'june38', sharing: roomLabels.fiveToSix, shifting: true, mainStay: 1,
    prices: [652000, 658500, 666500, 693500], viaMumbai: true,
    stays: [bronzeAzizia, makkah02('27 May–9 June 2027', hotel.snood), juneMadina(hotel.mokhtara)],
  }),
  hajjPackage({
    code: 'HT-05', tier: 'Silver', nights: 38, travel: 'june38', shifting: true, mainStay: 1,
    prices: [703000, 723500, 764500], upgradeRoom: true, saudia: true,
    stays: [makkah01(mayLongStay, hotel.azizia, '5–6 sharing · Bus service'), makkah02('27 May–9 June 2027', hotel.marriott, 'Golf carts or shuttle service'), juneMadina(hotel.ritz)],
  }),
  hajjPackage({
    code: 'HT-06', tier: 'Silver', nights: 38, travel: 'april38', shifting: true, mainStay: 1,
    prices: [698000, 716500, 754000], upgradeRoom: true, saudia: true,
    stays: [earlyMadina(hotel.ritz), earlyMakkah(hotel.marriott), earlyAzizia(hotel.azizia)],
  }),
  hajjPackage({
    code: 'HT-07', tier: 'Gold', nights: 38, travel: 'april38', shifting: true, mainStay: 1,
    prices: [772500, 788000, 818500], upgradeRoom: true, saudia: true,
    stays: [earlyMadina(hotel.pullman), earlyMakkah(hotel.safwa), earlyAzizia(hotel.premiumAzizia)],
  }),
];

export const STARTING_PRICE = Math.min(...KG_DATA.map((pkg) => pkg.rooms[0].price));

export function calculateHajjEstimate(subtotalPerPerson, travellers) {
  const subtotal = Math.round(subtotalPerPerson * 100);
  const gst = Math.round(subtotal * 5 / 100);
  const tcs = Math.round((subtotal + gst) * 2 / 100);
  const personTotal = subtotal + gst + tcs;
  return {
    subtotal: subtotal / 100,
    gst: gst / 100,
    tcs: tcs / 100,
    perPerson: personTotal / 100,
    total: personTotal * travellers / 100,
  };
}

export function formatINR(amount) {
  const digits = Number.isInteger(Number(amount)) ? 0 : 2;
  return '₹' + Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + '/-';
}

export function renderPackageCards(packages) {
  return packages.map((p) => {
    const firstRoom = p.rooms[0];
    const waText = encodeURIComponent(`Assalamu Alaikum KG Tours & Travels, I am interested in ${p.name} (${p.code}) — ${firstRoom.label} (${formatINR(firstRoom.price)}).`);
    return `
      <article id="package-${p.id}" aria-labelledby="package-title-${p.id}" class="pkg-card" data-id="${p.id}">
        <div class="pkg-photo">
          <img src="${p.img}" alt="${p.name} destination preview" width="1376" height="768" loading="lazy" />
          <span class="pkg-badge ${p.badgeClass}">${p.tourType} · ${p.nights}</span>
        </div>
        <div class="pkg-body">
          <div class="pkg-title-row">
            <h3 id="package-title-${p.id}">${p.name}</h3>
            <span class="pkg-code">${p.code}</span>
          </div>
          <div class="pkg-dates">${p.dep} → ${p.arr} · ${p.nights}</div>
          <div class="tier-row">
            ${p.rooms.map((r, i) => `
              <button type="button" class="tier-pill ${i === 0 ? 'active' : ''}" data-track-button="package_${p.id}_room_${i + 1}" data-price="${r.price}" data-label="${r.label}">${r.label}</button>
            `).join('')}
          </div>
          <div class="pkg-price-bar">
            <strong class="live-p">${formatINR(firstRoom.price)}</strong>
            <span class="live-l">${firstRoom.label} / person</span>
          </div>
          <ul class="pkg-stays-mini">
            <li><strong>Main Hotel Stay:</strong> ${p.mainHotel}</li>
            <li><strong>Camp:</strong> ${p.campBase} · <strong>Meals:</strong> ${p.meals}</li>
            ${p.ahmedabadFlight.extra !== AHMEDABAD_FLIGHT_SURCHARGE
              ? `<li><strong>${p.ahmedabadFlight.label}</strong> · ${formatINR(p.ahmedabadFlight.extra)} extra per person</li>`
              : ''}
          </ul>
          <div class="pkg-actions">
            <button type="button" class="btn-soft open-dossier" data-track-button="package_${p.id}_travel_plan" data-id="${p.id}">Full Travel Plan</button>
            <a href="https://wa.me/${WA_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="btn-wa-card card-wa-link" data-track-button="package_${p.id}_whatsapp">Enquire on WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

export function renderPackageOptions() {
  return KG_DATA.map((pkg) => '<option value="' + pkg.id + '">' + pkg.code + ' · ' + pkg.name + ' (' + pkg.nights + ')</option>').join('');
}

export function renderComparisonRows() {
  return KG_DATA.map((pkg) => `
    <tr>
      <th scope="row"><a data-track-button="compare_${pkg.id}" href="#package-${pkg.id}">${pkg.code} · ${pkg.name}</a></th>
      <td>${pkg.nights} · ${pkg.tourType}</td>
      <td>${pkg.dep} – ${pkg.arr}</td>
      <td>${pkg.mainHotel}</td>
      <td>${pkg.campBase}</td>
      <td><strong>${formatINR(pkg.rooms[0].price)}</strong> (${pkg.rooms[0].label})</td>
    </tr>`).join('');
}
