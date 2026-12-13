// Grounded Property Data (Rack Rates ONLY per client instruction)
const HOTEL_INFO = {
  name: 'Hotel Sea & City',
  tagline: 'The Energy of the City & Calm of the Coast',
  address: 'Teja Tower, Opposite Candy Crush Cafe, Near Aberdeen Bazar Clock Tower, Port Blair 744101',
  mapsUrl: 'https://maps.app.goo.gl/TB4ZGEDztTtYdDHB8?g_st=iw',
  whatsappNumber: '919933594050',
  phones: ['9933594050', '9933222877'],
  email: 'hotelseaandcity@gmail.com',
  website: 'www.hotelseaandcity.com'
};

const ADDONS = {
  breakfast: { id: 'breakfast', label: 'Breakfast', price: 199, basis: 'per person / night' },
  food: { id: 'food', label: 'Food Add-On (Meals)', price: 400, basis: 'per person / night' },
  mattress: { id: 'mattress', label: 'Extra Mattress', price: 699, basis: 'per person / night' }
};

const ROOMS = [
  {
    id: 'sea-view',
    name: 'Premium Sea View Room',
    category: 'sea',
    badge: 'Most Requested',
    rackRate: 3499,
    shortSpec: 'Panoramic Ocean View · Private Balcony · Up to 2 Guests',
    viewLabel: 'Panoramic Ocean View',
    bedLabel: 'Double Bed · Fresh Linens',
    capacityLabel: 'Up to 2 Guests (+ Extra Mattress)',
    highlightSpec: 'Private Balcony Access',
    shortDesc: 'Wake up to sweeping Andaman Sea views through wrap-around windows with private balcony access, warm wood accents, and natural coastal light.',
    fullDesc: 'Positioned for uninterrupted ocean vistas, our Premium Sea View Rooms feature panoramic wrap-around windows and private balcony access. Thoughtfully appointed with plush double bedding, air conditioning, Smart TV, tea/coffee maker, and spacious wardrobe storage—offering a serene coastal retreat right in the heart of Port Blair.',
    highlights: [
      'Panoramic ocean view with private balcony access',
      'Air conditioning, Smart TV & tea/coffee maker'
    ],
    included: [
      'Panoramic ocean view & private balcony',
      'Air conditioning & ceiling fan',
      'Smart TV & in-room tea/coffee maker',
      'Spacious wardrobe & fresh linens',
      '24/7 reception & guest lounge access',
      'Personalized Andaman travel assistance'
    ],
    images: [
      {
        src: 'images/sea-view-balcony.jpg',
        caption: 'Premium Sea View Room — Daytime Balcony View'
      },
      {
        src: 'images/sea-view-windows.jpg',
        caption: 'Panoramic Wrap-Around Windows & Balcony'
      },
      {
        src: 'images/sea-view-layout.jpg',
        caption: 'Spacious Room Layout & Natural Light'
      },
      {
        src: 'images/sea-view-tv-tea.jpg',
        caption: 'Smart TV, Tea/Coffee Maker & Wardrobe'
      }
    ]
  },
  {
    id: 'city-view',
    name: 'Deluxe City Room',
    category: 'city',
    badge: 'Heart of Port Blair',
    rackRate: 2999,
    shortSpec: 'Aberdeen Bazar & City View · Wood Finish · Up to 2 Guests',
    viewLabel: 'Aberdeen Bazar & City View',
    bedLabel: 'Double Bed · Plush Bedding',
    capacityLabel: 'Up to 2 Guests (+ Extra Mattress)',
    highlightSpec: 'Modern Wood Finish & AC',
    shortDesc: 'Steps from Aberdeen Clock Tower, combining warm wood interiors, plush evening ambience, and effortless access to Port Blair attractions.',
    fullDesc: 'Overlooking central Aberdeen Bazar, our Deluxe City Rooms pair modern wood finishes with calm, comfortable interiors. Designed for island explorers and business travelers alike, each room features plush bedding, air conditioning, Smart TV, tea/coffee maker, and quick walking access to local dining and markets.',
    highlights: [
      'Central Aberdeen Bazar & Clock Tower view',
      'Modern wood finish, AC & Smart TV'
    ],
    included: [
      'Central Aberdeen Bazar & city view',
      'Air conditioning & ceiling fan',
      'Smart TV & in-room tea/coffee maker',
      'Wardrobe & fresh daily linens',
      '24/7 reception & guest lounge access',
      'Easy access to Cellular Jail & jetties'
    ],
    images: [
      {
        src: 'images/city-view-evening.jpg',
        caption: 'Deluxe Room — Plush Bedding & Evening Ambience'
      },
      {
        src: 'images/city-view-wood-ac.jpg',
        caption: 'Deluxe City Room — Modern Wood Finish & AC'
      },
      {
        src: 'images/city-view-bed.jpg',
        caption: 'Standard Double Bed Setup with Fresh Linens'
      },
      {
        src: 'images/reception-lounge.jpg',
        caption: 'Reception Desk & Guest Lounge Area'
      }
    ]
  }
];

const AMENITIES = [
  {
    icon: 'eye',
    title: 'Ocean & City Views',
    desc: 'Panoramic sea-view balconies and central Aberdeen Bazar vistas.'
  },
  {
    icon: 'tv',
    title: 'Smart TV & Wi-Fi',
    desc: 'In-room Smart TV entertainment and reliable connectivity.'
  },
  {
    icon: 'wind',
    title: 'AC & Ceiling Fans',
    desc: 'Climate-controlled rooms with modern wood finishes.'
  },
  {
    icon: 'coffee',
    title: 'Tea, Coffee & Dining',
    desc: 'In-room tea/coffee maker plus optional breakfast & meal plans.'
  },
  {
    icon: 'concierge-bell',
    title: 'Guest Lounge & Desk',
    desc: 'Warm, personalized reception & Andaman trip guidance.'
  }
];

const REVIEWS = [
  {
    quote: 'Waking up to the sea breeze from our balcony and stepping right out into Aberdeen Bazar made our Port Blair stay effortless.',
    author: 'Ananya Sharma',
    meta: 'Premium Sea View Room · Nov 2026'
  },
  {
    quote: 'Spotless rooms, warm wooden interiors, and super helpful staff at the desk who guided us to Cellular Jail and the ferry jetty.',
    author: 'Rohan Mehta',
    meta: 'Deluxe City Room · Oct 2026'
  },
  {
    quote: 'Ideal central base near the Clock Tower. Great value rack rates, fresh linens, and seamless WhatsApp booking confirmation.',
    author: 'Priya & Vikram Nair',
    meta: 'Premium Sea View Room · Sep 2026'
  }
];

const LANDMARKS = [
  { name: 'Aberdeen Clock Tower', dist: 'Steps away', note: 'Right in the heart of Aberdeen Bazar' },
  { name: 'Cellular Jail National Memorial', dist: '700 m · 3 min', note: 'Drive via Rina Rd · Evening Light & Sound Show' },
  { name: 'Anthropological Museum', dist: '750 m · 2 min', note: 'Drive via Rina Rd · Tribal & island heritage' },
  { name: 'Marina Park & Jetty', dist: '900 m · 2 min', note: 'Seafront promenade & Ross Island boats' },
  { name: 'Phoenix Bay Jetty', dist: '1.8 km · 5 min', note: 'Drive via Foreshore Rd · Havelock & Neil ferries' },
  { name: 'Veer Savarkar Int’l Airport (IXZ)', dist: '2.4 km · 5 min', note: 'Drive via VIP Rd' }
];

// Application State
const state = {
  view: 'home', // 'home' | 'rooms' | 'detail' | 'booking'
  filter: 'all', // 'all' | 'sea' | 'city'
  selectedRoomId: 'sea-view',
  activePhotoIdx: 0,
  checkIn: '2026-12-18',
  checkOut: '2026-12-21',
  rooms: 1,
  guests: 2,
  addons: {
    breakfast: false,
    food: false,
    mattress: false
  },
  editingDates: false,
  dateNotice: '',
  guestForm: {
    firstName: '',
    lastName: '',
    whatsapp: '',
    email: '',
    requests: ''
  }
};

// Helpers
function formatINR(num) {
  return '₹' + Number(num || 0).toLocaleString('en-IN');
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(iso, days) {
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return getTodayISO();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function updateDates(newIn, newOut) {
  const today = getTodayISO();
  let notice = '';

  if (newIn !== null) {
    if (!newIn || newIn < today) {
      state.checkIn = today;
      notice = 'Check-in cannot be in the past; adjusted to today.';
    } else {
      state.checkIn = newIn;
    }
    if (!state.checkOut || state.checkOut <= state.checkIn) {
      state.checkOut = addDaysISO(state.checkIn, 1);
      notice = notice || 'Check-out was adjusted to at least 1 night after check-in.';
    }
  }

  if (newOut !== null) {
    const minOut = addDaysISO(state.checkIn, 1);
    if (!newOut || newOut <= state.checkIn) {
      state.checkOut = minOut;
      notice = 'Check-out must be after check-in; adjusted to 1 night after check-in.';
    } else {
      state.checkOut = newOut;
    }
  }

  state.dateNotice = notice;
  render();
}

function getNights() {
  const d1 = new Date(state.checkIn + 'T00:00:00');
  const d2 = new Date(state.checkOut + 'T00:00:00');
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function formatDateShort(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getRoom(id) {
  return ROOMS.find(r => r.id === id) || ROOMS[0];
}

function getRequiredMattresses() {
  return Math.max(0, state.guests - state.rooms * 2);
}

function updateRoomsAndGuests(newRooms, newGuests) {
  if (newRooms !== null) {
    state.rooms = Math.max(1, Math.min(6, Number(newRooms) || 1));
    const maxGuests = state.rooms * 3;
    if (state.guests > maxGuests) {
      state.guests = maxGuests;
    }
  }
  if (newGuests !== null) {
    const maxGuests = state.rooms * 3;
    state.guests = Math.max(1, Math.min(maxGuests, Number(newGuests) || 1));
  }
  const reqMattresses = getRequiredMattresses();
  state.addons.mattress = reqMattresses > 0;
  render();
}

function calculateEstimate(room) {
  const nights = getNights();
  const roomSubtotal = room.rackRate * state.rooms * nights;
  const breakfastTotal = state.addons.breakfast ? ADDONS.breakfast.price * state.guests * nights : 0;
  const foodTotal = state.addons.food ? ADDONS.food.price * state.guests * nights : 0;
  const reqMattresses = getRequiredMattresses();
  const mattressCount = reqMattresses > 0 ? reqMattresses : (state.addons.mattress ? 1 : 0);
  const mattressTotal = mattressCount * ADDONS.mattress.price * nights;
  const total = roomSubtotal + breakfastTotal + foodTotal + mattressTotal;
  return { nights, roomSubtotal, breakfastTotal, foodTotal, mattressCount, reqMattresses, mattressTotal, total };
}

function navigateTo(view, roomId, scrollSectionId) {
  state.view = view;
  if (roomId) {
    state.selectedRoomId = roomId;
    state.activePhotoIdx = 0;
  }
  render();
  if (scrollSectionId) {
    setTimeout(() => {
      const el = document.getElementById(scrollSectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateNavActive() {
  document.querySelectorAll('[data-nav]').forEach(btn => {
    const target = btn.getAttribute('data-nav');
    const isActive =
      (state.view === 'rooms' || state.view === 'detail') && target === 'rooms';
    btn.classList.toggle('nav-link-active', isActive);
  });
}

// View Renderers
function renderHomeView() {
  const nights = getNights();
  const seaRoom = ROOMS[0];
  const cityRoom = ROOMS[1];

  return `
    <!-- Hero Section -->
    <section class="relative bg-navy text-white overflow-hidden">
      <div class="absolute inset-0 opacity-25">
        <img src="${seaRoom.images[1].src}" alt="Hotel Sea & City Panoramic View" class="w-full h-full object-cover" />
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="max-w-2xl">
          <span class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber mb-3">
            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
            Aberdeen Bazar · Port Blair, Andaman Islands
          </span>
          <h1 class="font-serif text-4xl sm:text-5xl font-semibold leading-tight mb-5">
            Where City Energy Meets the Calm of the Andaman Coast
          </h1>
          <p class="text-base sm:text-lg text-white/85 leading-relaxed mb-8">
            Right near Aberdeen Clock Tower, Hotel Sea &amp; City pairs panoramic ocean-view rooms with effortless access to Port Blair’s iconic landmarks and warm, personalized service.
          </p>
          <div class="flex flex-wrap items-center gap-3.5">
            <button type="button" onclick="navigateTo('rooms')" class="bg-amber hover:bg-amber-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md">
              Explore Rooms &amp; Rates
            </button>
            <button type="button" onclick="navigateTo('booking', 'sea-view')" class="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium px-6 py-3 rounded-lg transition-colors">
              Request via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Rooms & Suites Preview -->
    <section id="home-rooms" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-2">Rooms &amp; Suites</h2>
          <p class="text-muted max-w-2xl">
            Thoughtfully appointed coastal and city-view rooms near Aberdeen Clock Tower, featuring fresh linens, AC, Smart TV, and tea/coffee makers.
          </p>
        </div>
        <button type="button" onclick="navigateTo('rooms')" class="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-amber transition-colors whitespace-nowrap">
          View All Rooms <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${[seaRoom, cityRoom].map(room => `
          <div class="bg-white rounded-2xl border border-borderwarm overflow-hidden card-shadow flex flex-col">
            <div class="relative h-64 overflow-hidden cursor-pointer" onclick="navigateTo('detail', '${room.id}')">
              <img src="${room.images[0].src}" alt="${room.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              <span class="absolute top-3.5 left-3.5 bg-white/95 text-navy text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                ${room.badge}
              </span>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-3 mb-2">
                  <h3 class="font-serif text-2xl font-semibold text-navy">${room.name}</h3>
                  <div class="text-right shrink-0">
                    <span class="text-xl font-bold text-navy">${formatINR(room.rackRate)}</span>
                    <span class="text-xs text-muted block">/ night</span>
                  </div>
                </div>
                <p class="text-xs font-medium text-muted mb-3">${room.shortSpec}</p>
                <p class="text-sm text-ink/80 leading-relaxed mb-5">${room.shortDesc}</p>
              </div>
              <div class="grid grid-cols-2 gap-3 pt-2">
                <button type="button" onclick="navigateTo('detail', '${room.id}')" class="bg-navy hover:bg-navy-light text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors">
                  View Details
                </button>
                <button type="button" onclick="navigateTo('booking', '${room.id}')" class="bg-amber hover:bg-amber-dark text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors">
                  Reserve Room
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Experience & Central Port Blair Location -->
    <section id="experience" class="bg-white border-y border-borderwarm py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span class="text-xs font-semibold uppercase tracking-widest text-amber block mb-2">The Sea &amp; City Experience</span>
          <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-4">Your Ideal Base in Central Port Blair</h2>
          <p class="text-muted leading-relaxed mb-6">
            Located at Teja Tower opposite Candy Crush Cafe near Aberdeen Bazar Clock Tower, you are minutes from Port Blair’s vibrant market, historic memorials, and ferry jetties to Havelock and Neil Island.
          </p>
          <div class="space-y-3 mb-6">
            ${LANDMARKS.map(lm => `
              <div class="flex items-center justify-between py-2 border-b border-borderwarm/70 text-sm">
                <div>
                  <span class="font-semibold text-navy">${lm.name}</span>
                  <span class="text-xs text-muted block">${lm.note}</span>
                </div>
                <span class="text-xs font-semibold bg-sand px-2.5 py-1 rounded-full text-navy shrink-0">${lm.dist}</span>
              </div>
            `).join('')}
          </div>
          <a href="${HOTEL_INFO.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-amber-dark">
            <i data-lucide="map-pin" class="w-4 h-4"></i>
            Open Directions in Google Maps
          </a>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <img src="${ROOMS[0].images[1].src}" alt="Panoramic Wrap-Around Windows" class="rounded-2xl h-56 w-full object-cover border border-borderwarm" />
          <img src="${ROOMS[1].images[3].src}" alt="Reception Desk & Guest Lounge Area" class="rounded-2xl h-56 w-full object-cover border border-borderwarm mt-6" />
        </div>
      </div>
    </section>

    <!-- Signature Amenities (Dark Navy Band matching video) -->
    <section id="amenities" class="bg-navy text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="font-serif text-3xl sm:text-4xl font-semibold mb-3">Signature Amenities</h2>
        <p class="text-white/75 max-w-2xl mx-auto mb-10 text-sm sm:text-base">
          Every stay includes thoughtful coastal and urban comforts designed around your Andaman itinerary.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-left">
          ${AMENITIES.map(a => `
            <div class="bg-navy-light/70 border border-white/10 rounded-xl p-5 flex flex-col items-center text-center">
              <div class="w-10 h-10 rounded-lg bg-white/10 text-amber flex items-center justify-center mb-3">
                <i data-lucide="${a.icon}" class="w-5 h-5"></i>
              </div>
              <h3 class="font-semibold text-sm text-white mb-1.5">${a.title}</h3>
              <p class="text-xs text-white/70 leading-relaxed">${a.desc}</p>
            </div>
          `).join('')}
        </div>

        <!-- Add-On Rates Strip -->
        <div class="mt-10 bg-white/5 border border-white/10 rounded-xl p-5 max-w-3xl mx-auto">
          <div class="text-xs uppercase tracking-widest text-amber font-semibold mb-3">Optional Meal &amp; Stay Add-Ons</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div class="bg-navy/60 rounded-lg p-3 border border-white/10">
              <div class="font-semibold text-white">Breakfast</div>
              <div class="text-amber font-bold mt-0.5">₹199 <span class="text-xs font-normal text-white/65">/ person</span></div>
            </div>
            <div class="bg-navy/60 rounded-lg p-3 border border-white/10">
              <div class="font-semibold text-white">Food Add-On</div>
              <div class="text-amber font-bold mt-0.5">₹400 <span class="text-xs font-normal text-white/65">/ person</span></div>
            </div>
            <div class="bg-navy/60 rounded-lg p-3 border border-white/10">
              <div class="font-semibold text-white">Extra Mattress</div>
              <div class="text-amber font-bold mt-0.5">₹699 <span class="text-xs font-normal text-white/65">/ person</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Guest Reviews -->
    <section id="reviews" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="mb-10">
        <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-2">Guest Reviews</h2>
        <p class="text-muted text-sm sm:text-base">Warm hospitality in the heart of Port Blair.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${REVIEWS.map(rev => `
          <div class="bg-white rounded-2xl border border-borderwarm p-6 card-shadow flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-1 text-amber mb-4">
                ${'<i data-lucide="star" class="w-4 h-4 fill-current"></i>'.repeat(5)}
              </div>
              <p class="text-sm text-ink/85 leading-relaxed mb-6">"${rev.quote}"</p>
            </div>
            <div class="pt-4 border-t border-borderwarm/70">
              <div class="font-semibold text-sm text-navy">${rev.author}</div>
              <div class="text-xs text-muted">${rev.meta}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderRoomsView() {
  const nights = getNights();
  const filtered = ROOMS.filter(r => state.filter === 'all' || r.category === state.filter);

  return `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Top Header + Date/Guest Pill -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span class="text-xs font-semibold uppercase tracking-widest text-amber block mb-1.5">Curated Accommodations</span>
          <h1 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-2">Rooms &amp; Suites Collection</h1>
          <p class="text-sm text-muted max-w-xl">
            Every stay includes central Aberdeen Bazar access, air conditioning, Smart TV, and warm concierge assistance.
          </p>
        </div>

        <!-- Interactive Dates & Stay Bar -->
        <div class="bg-white border border-borderwarm rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 flex-1">
            <div class="flex items-center gap-2.5 sm:pr-4 sm:border-r sm:border-borderwarm">
              <i data-lucide="calendar" class="w-4 h-4 text-amber shrink-0"></i>
              <div>
                <div class="text-[11px] uppercase tracking-wider text-muted font-semibold">Dates</div>
                <div class="text-xs font-semibold text-navy">${formatDateShort(state.checkIn)} – ${formatDateShort(state.checkOut)}</div>
              </div>
            </div>
            <div class="flex items-center gap-2.5">
              <i data-lucide="users" class="w-4 h-4 text-amber shrink-0"></i>
              <div>
                <div class="text-[11px] uppercase tracking-wider text-muted font-semibold">Stay</div>
                <div class="text-xs font-semibold text-navy">${state.rooms} Room${state.rooms > 1 ? 's' : ''} &middot; ${state.guests} Guest${state.guests > 1 ? 's' : ''} &middot; ${nights} Night${nights > 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>
          <button type="button" id="toggleEditDatesBtn" class="w-full sm:w-auto justify-center bg-sand hover:bg-sand-dark text-navy text-xs font-semibold px-4 py-2.5 rounded-lg border border-borderwarm transition-colors inline-flex items-center gap-1.5 shrink-0">
            <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5"></i>
            ${state.editingDates ? 'Done' : 'Edit Dates'}
          </button>
        </div>
      </div>

      <!-- Inline Date Editor Drawer -->
      ${state.editingDates ? `
        <div class="bg-white border border-borderwarm rounded-xl p-4 mb-8 shadow-sm">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Check-in</label>
              <input type="date" id="colCheckIn" min="${getTodayISO()}" value="${state.checkIn}" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Check-out</label>
              <input type="date" id="colCheckOut" min="${addDaysISO(state.checkIn, 1)}" value="${state.checkOut}" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Rooms</label>
              <select id="colRooms" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber">
                ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${state.rooms === n ? 'selected' : ''}>${n} Room${n > 1 ? 's' : ''}</option>`).join('')}
              </select>
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Guests</label>
              <select id="colGuests" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber">
                ${Array.from({length: state.rooms * 3}, (_, i) => i + 1).map(g => `<option value="${g}" ${state.guests === g ? 'selected' : ''}>${g} Guest${g > 1 ? 's' : ''}</option>`).join('')}
              </select>
            </div>
          </div>
          <p class="text-[11px] text-muted mt-2.5">Double occupancy (2 guests/room) + up to 1 extra guest per room with Extra Mattress (₹699/night).</p>
          ${state.dateNotice ? `<p class="text-xs text-amber font-medium mt-3">${state.dateNotice}</p>` : ''}
        </div>
      ` : ''}

      <!-- Filter Bar -->
      <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="setFilter('all')" class="px-4 py-2 rounded-full text-xs font-semibold transition-colors ${state.filter === 'all' ? 'bg-navy text-white' : 'bg-white text-navy border border-borderwarm hover:bg-sand-dark'}">
            All Rooms (${ROOMS.length})
          </button>
          <button type="button" onclick="setFilter('sea')" class="px-4 py-2 rounded-full text-xs font-semibold transition-colors ${state.filter === 'sea' ? 'bg-navy text-white' : 'bg-white text-navy border border-borderwarm hover:bg-sand-dark'}">
            Sea View
          </button>
          <button type="button" onclick="setFilter('city')" class="px-4 py-2 rounded-full text-xs font-semibold transition-colors ${state.filter === 'city' ? 'bg-navy text-white' : 'bg-white text-navy border border-borderwarm hover:bg-sand-dark'}">
            City View
          </button>
        </div>
        <div class="text-xs text-muted">Showing ${filtered.length} available room categor${filtered.length === 1 ? 'y' : 'ies'}</div>
      </div>

      <!-- Room Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${filtered.map(room => {
          const estTotal = room.rackRate * state.rooms * nights;
          return `
            <div class="bg-white rounded-2xl border border-borderwarm overflow-hidden card-shadow flex flex-col">
              <div class="relative h-72 overflow-hidden cursor-pointer" onclick="navigateTo('detail', '${room.id}')">
                <img src="${room.images[0].src}" alt="${room.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <span class="absolute top-4 left-4 bg-white/95 text-navy text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  ${room.badge}
                </span>
              </div>
              <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between gap-3 mb-1.5">
                    <h2 class="font-serif text-2xl font-semibold text-navy">${room.name}</h2>
                    <div class="text-right shrink-0">
                      <div class="text-xl font-bold text-navy">${formatINR(room.rackRate)}<span class="text-xs font-normal text-muted">/night</span></div>
                      <div class="text-xs text-muted">Est. ${formatINR(estTotal)} (${state.rooms}r &times; ${nights}n)</div>
                    </div>
                  </div>
                  <div class="text-xs text-muted font-medium mb-3">${room.shortSpec}</div>
                  <p class="text-sm text-ink/80 leading-relaxed mb-4">${room.shortDesc}</p>
                  <ul class="space-y-1.5 mb-6">
                    ${room.highlights.map(h => `
                      <li class="flex items-center gap-2 text-xs text-navy/85">
                        <i data-lucide="check" class="w-3.5 h-3.5 text-amber shrink-0"></i>
                        <span>${h}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
                <div class="grid grid-cols-2 gap-3 pt-2 border-t border-borderwarm/70">
                  <button type="button" onclick="navigateTo('detail', '${room.id}')" class="bg-navy hover:bg-navy-light text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors">
                    View Room Details
                  </button>
                  <button type="button" onclick="navigateTo('booking', '${room.id}')" class="bg-amber hover:bg-amber-dark text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors">
                    Reserve Room
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderDetailView() {
  const room = getRoom(state.selectedRoomId);
  const otherRoom = ROOMS.find(r => r.id !== room.id) || ROOMS[0];
  const activeImg = room.images[state.activePhotoIdx] || room.images[0];
  const calc = calculateEstimate(room);

  return `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <!-- Back Link -->
      <button type="button" onclick="navigateTo('rooms')" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-navy mb-6 transition-colors">
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
        Back to Rooms &amp; Suites
      </button>

      <!-- 1 + 3 Interactive Photo Gallery (matching video) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        <div class="lg:col-span-2 relative rounded-2xl overflow-hidden bg-navy/5 border border-borderwarm h-72 sm:h-[430px]">
          <img src="${activeImg.src}" alt="${activeImg.caption}" class="w-full h-full object-cover" />
          <div class="absolute bottom-4 left-4 bg-navy/85 backdrop-blur-sm text-white text-xs font-medium px-3.5 py-2 rounded-lg">
            ${activeImg.caption}
          </div>
          <div class="absolute bottom-4 right-4 bg-navy/85 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
            ${state.activePhotoIdx + 1} / ${room.images.length}
          </div>
        </div>
        <div class="grid grid-cols-3 lg:grid-cols-1 gap-3">
          ${room.images.map((img, idx) => `
            <button type="button" onclick="setPhoto(${idx})" class="relative rounded-xl overflow-hidden border-2 transition-all h-24 lg:h-[100px] ${idx === state.activePhotoIdx ? 'border-amber shadow-md' : 'border-transparent opacity-80 hover:opacity-100'}">
              <img src="${img.src}" alt="${img.caption}" class="w-full h-full object-cover" />
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Two Column Body: Details Left + Sticky Booking Calculator Right -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <!-- Left 2 Columns -->
        <div class="lg:col-span-2 space-y-8">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-amber mb-1">${room.viewLabel} &middot; Port Blair</div>
            <h1 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-4">${room.name}</h1>
            <p class="text-ink/85 leading-relaxed">${room.fullDesc}</p>
          </div>

          <!-- 4-Box Spec Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div class="bg-white rounded-xl border border-borderwarm p-4">
              <i data-lucide="compass" class="w-4 h-4 text-amber mb-2"></i>
              <div class="text-xs font-semibold text-navy">${room.viewLabel}</div>
              <div class="text-[11px] text-muted mt-0.5">Aberdeen Bazar</div>
            </div>
            <div class="bg-white rounded-xl border border-borderwarm p-4">
              <i data-lucide="bed-double" class="w-4 h-4 text-amber mb-2"></i>
              <div class="text-xs font-semibold text-navy">${room.bedLabel}</div>
              <div class="text-[11px] text-muted mt-0.5">Plush Bedding</div>
            </div>
            <div class="bg-white rounded-xl border border-borderwarm p-4">
              <i data-lucide="users" class="w-4 h-4 text-amber mb-2"></i>
              <div class="text-xs font-semibold text-navy">${room.capacityLabel}</div>
              <div class="text-[11px] text-muted mt-0.5">Extra Mattress Option</div>
            </div>
            <div class="bg-white rounded-xl border border-borderwarm p-4">
              <i data-lucide="sparkles" class="w-4 h-4 text-amber mb-2"></i>
              <div class="text-xs font-semibold text-navy">${room.highlightSpec}</div>
              <div class="text-[11px] text-muted mt-0.5">AC &amp; Smart TV</div>
            </div>
          </div>

          <!-- Included With Your Stay -->
          <div class="bg-white rounded-2xl border border-borderwarm p-6">
            <h2 class="font-serif text-xl font-semibold text-navy mb-4">Included With Your Stay</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${room.included.map(item => `
                <div class="flex items-center gap-2.5 text-sm text-ink/85">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-amber shrink-0"></i>
                  <span>${item}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Compare Other Room -->
          <div>
            <h2 class="font-serif text-xl font-semibold text-navy mb-3">Compare Other Room Category</h2>
            <button type="button" onclick="navigateTo('detail', '${otherRoom.id}')" class="w-full sm:w-auto text-left bg-white hover:border-amber rounded-xl border border-borderwarm p-4 flex items-center gap-4 transition-colors">
              <img src="${otherRoom.images[0].src}" alt="${otherRoom.name}" class="w-20 h-16 rounded-lg object-cover shrink-0" />
              <div>
                <div class="font-serif font-semibold text-navy">${otherRoom.name}</div>
                <div class="text-xs text-muted">${formatINR(otherRoom.rackRate)} / night &middot; ${otherRoom.viewLabel}</div>
              </div>
              <i data-lucide="arrow-right" class="w-4 h-4 text-amber ml-2 shrink-0"></i>
            </button>
          </div>
        </div>

        <!-- Right Sticky Booking Calculator Card -->
        <div class="bg-white rounded-2xl border border-borderwarm p-6 card-shadow lg:sticky lg:top-24">
          <div class="flex items-baseline justify-between pb-4 mb-4 border-b border-borderwarm">
            <div>
              <span class="text-2xl font-bold text-navy">${formatINR(room.rackRate)}</span>
              <span class="text-xs text-muted">/ night (Rack Rate)</span>
            </div>
            <span class="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">Direct Desk</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Check-in</label>
              <input type="date" id="detCheckIn" min="${getTodayISO()}" value="${state.checkIn}" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2.5 text-sm sm:text-xs font-medium text-navy focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Check-out</label>
              <input type="date" id="detCheckOut" min="${addDaysISO(state.checkIn, 1)}" value="${state.checkOut}" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2.5 text-sm sm:text-xs font-medium text-navy focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
          </div>
          ${state.dateNotice ? `<p class="text-xs text-amber font-medium mb-3">${state.dateNotice}</p>` : ''}

          <div class="grid grid-cols-2 gap-3 mb-2">
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Rooms</label>
              <select id="detRooms" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber">
                ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${state.rooms === n ? 'selected' : ''}>${n} Room${n > 1 ? 's' : ''}</option>`).join('')}
              </select>
            </div>
            <div class="min-w-0">
              <label class="block text-xs font-semibold text-muted mb-1">Guests</label>
              <select id="detGuests" class="w-full min-w-0 bg-white rounded-lg border border-borderwarm px-3 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-amber">
                ${Array.from({length: state.rooms * 3}, (_, i) => i + 1).map(g => `<option value="${g}" ${state.guests === g ? 'selected' : ''}>${g} Guest${g > 1 ? 's' : ''}</option>`).join('')}
              </select>
            </div>
          </div>
          <p class="text-[11px] text-muted mb-4">
            Double occupancy (2/room) + 1 extra guest/room with mattress.${calc.reqMattresses > 0 ? ` <span class="text-amber font-semibold">${calc.reqMattresses} Extra Mattress${calc.reqMattresses > 1 ? 'es' : ''} included.</span>` : ''}
          </p>

          <!-- Optional Add-ons -->
          <div class="mb-5 space-y-2 pt-2 border-t border-borderwarm/70">
            <div class="text-xs font-semibold text-navy mb-1">Optional Meal &amp; Stay Add-Ons</div>
            <label class="flex items-center justify-between text-xs cursor-pointer py-1">
              <span class="flex items-center gap-2 text-ink/85">
                <input type="checkbox" id="addonBreakfast" ${state.addons.breakfast ? 'checked' : ''} class="rounded text-amber focus:ring-amber" />
                Breakfast
              </span>
              <span class="font-medium text-navy">₹199 / pp</span>
            </label>
            <label class="flex items-center justify-between text-xs cursor-pointer py-1">
              <span class="flex items-center gap-2 text-ink/85">
                <input type="checkbox" id="addonFood" ${state.addons.food ? 'checked' : ''} class="rounded text-amber focus:ring-amber" />
                Food Add-On
              </span>
              <span class="font-medium text-navy">₹400 / pp</span>
            </label>
            <label class="flex items-center justify-between text-xs cursor-pointer py-1">
              <span class="flex items-center gap-2 text-ink/85">
                <input type="checkbox" id="addonMattress" ${calc.mattressCount > 0 ? 'checked' : ''} ${calc.reqMattresses > 0 ? 'disabled' : ''} class="rounded text-amber focus:ring-amber" />
                Extra Mattress${calc.reqMattresses > 0 ? ` (${calc.reqMattresses} req.)` : ''}
              </span>
              <span class="font-medium text-navy">₹699 / pp</span>
            </label>
          </div>

          <!-- Price Breakdown -->
          <div class="space-y-2 text-sm pt-3 border-t border-borderwarm mb-5">
            <div class="flex justify-between text-ink/80">
              <span>${formatINR(room.rackRate)} &times; ${state.rooms}r &times; ${calc.nights}n</span>
              <span class="font-medium text-navy">${formatINR(calc.roomSubtotal)}</span>
            </div>
            ${calc.breakfastTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Breakfast (${state.guests} guest${state.guests > 1 ? 's' : ''} &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.breakfastTotal)}</span>
              </div>
            ` : ''}
            ${calc.foodTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Food Add-On (${state.guests} guest${state.guests > 1 ? 's' : ''} &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.foodTotal)}</span>
              </div>
            ` : ''}
            ${calc.mattressTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Extra Mattress (${calc.mattressCount} &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.mattressTotal)}</span>
              </div>
            ` : ''}
            <div class="flex justify-between items-baseline pt-3 border-t border-borderwarm font-semibold text-navy">
              <span>Estimated Total</span>
              <span class="text-xl font-bold">${formatINR(calc.total)}</span>
            </div>
          </div>

          <button type="button" onclick="navigateTo('booking', '${room.id}')" class="w-full bg-amber hover:bg-amber-dark text-white font-semibold py-3 px-4 rounded-xl transition-colors shadow-sm">
            Proceed to Booking Request
          </button>
          <p class="text-[11px] text-muted text-center mt-3 leading-relaxed">
            No payment required today. You will finalize details directly with our reservation desk on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderBookingView() {
  const room = getRoom(state.selectedRoomId);
  const calc = calculateEstimate(room);

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button type="button" onclick="navigateTo('detail', '${room.id}')" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-navy mb-6 transition-colors">
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
        Back to Room Detail
      </button>

      <div class="mb-8">
        <h1 class="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-2">Request Your Stay via WhatsApp</h1>
        <p class="text-sm text-muted">
          Share your guest details below—no online payment required. Our reservation desk (+91 99335 94050) will confirm availability and finalize your stay on WhatsApp.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <!-- Left Form -->
        <form id="bookingForm" class="lg:col-span-2 bg-white rounded-2xl border border-borderwarm p-6 sm:p-8 card-shadow space-y-5">
          <h2 class="font-serif text-xl font-semibold text-navy pb-3 border-b border-borderwarm">Guest Details &amp; Arrival Preferences</h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-navy mb-1.5">First name *</label>
              <input type="text" id="bfFirstName" required value="${state.guestForm.firstName}" placeholder="e.g. Ananya" class="w-full rounded-lg border border-borderwarm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-navy mb-1.5">Last name *</label>
              <input type="text" id="bfLastName" required value="${state.guestForm.lastName}" placeholder="e.g. Sharma" class="w-full rounded-lg border border-borderwarm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-navy mb-1.5">WhatsApp phone number *</label>
              <input type="tel" id="bfWhatsapp" required value="${state.guestForm.whatsapp}" placeholder="+91 98765 43210" class="w-full rounded-lg border border-borderwarm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-navy mb-1.5">Email address (optional)</label>
              <input type="email" id="bfEmail" value="${state.guestForm.email}" placeholder="guest@example.com" class="w-full rounded-lg border border-borderwarm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-navy mb-1.5">Arrival time or special requests</label>
            <textarea id="bfRequests" rows="3" placeholder="Estimated flight/ferry arrival time, early check-in request, or local sightseeing questions..." class="w-full rounded-lg border border-borderwarm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber">${state.guestForm.requests}</textarea>
          </div>

          <div class="pt-2 border-t border-borderwarm/70 space-y-2.5">
            <div class="text-xs font-semibold text-navy">Include Optional Add-Ons</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label class="flex items-center gap-2 text-xs bg-sand/70 border border-borderwarm rounded-lg p-3 cursor-pointer">
                <input type="checkbox" id="bfBreakfast" ${state.addons.breakfast ? 'checked' : ''} class="rounded text-amber focus:ring-amber" />
                <span><strong>Breakfast</strong> (₹199 pp)</span>
              </label>
              <label class="flex items-center gap-2 text-xs bg-sand/70 border border-borderwarm rounded-lg p-3 cursor-pointer">
                <input type="checkbox" id="bfFood" ${state.addons.food ? 'checked' : ''} class="rounded text-amber focus:ring-amber" />
                <span><strong>Food Add-On</strong> (₹400 pp)</span>
              </label>
              <label class="flex items-center gap-2 text-xs bg-sand/70 border border-borderwarm rounded-lg p-3 cursor-pointer">
                <input type="checkbox" id="bfMattress" ${calc.mattressCount > 0 ? 'checked' : ''} ${calc.reqMattresses > 0 ? 'disabled' : ''} class="rounded text-amber focus:ring-amber" />
                <span><strong>Extra Mattress</strong>${calc.reqMattresses > 0 ? ` (${calc.reqMattresses} req.)` : ''} (₹699 pp)</span>
              </label>
            </div>
          </div>
        </form>

        <!-- Right Stay Summary Card -->
        <div class="bg-white rounded-2xl border border-borderwarm p-6 card-shadow">
          <div class="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Your Stay</div>
          <img src="${room.images[0].src}" alt="${room.name}" class="w-full h-40 object-cover rounded-xl mb-4 border border-borderwarm" />

          <div class="mb-3">
            <label class="block text-[11px] font-semibold text-muted mb-1">Selected Room Category</label>
            <select id="bfRoomSelect" class="w-full rounded-lg border border-borderwarm px-3 py-2 text-sm font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-amber">
              ${ROOMS.map(r => `<option value="${r.id}" ${r.id === room.id ? 'selected' : ''}>${r.name} (${formatINR(r.rackRate)}/night)</option>`).join('')}
            </select>
          </div>

          <div class="text-xs text-muted mb-4">
            ${formatDateShort(state.checkIn)} – ${formatDateShort(state.checkOut)} &middot; ${calc.nights} Night${calc.nights > 1 ? 's' : ''} &middot; ${state.rooms} Room${state.rooms > 1 ? 's' : ''} &middot; ${state.guests} Guest${state.guests > 1 ? 's' : ''}
          </div>

          <div class="space-y-2 text-sm py-3 border-y border-borderwarm mb-4">
            <div class="flex justify-between text-ink/80">
              <span>${formatINR(room.rackRate)} &times; ${state.rooms}r &times; ${calc.nights}n</span>
              <span class="font-medium text-navy">${formatINR(calc.roomSubtotal)}</span>
            </div>
            ${calc.breakfastTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Breakfast (${state.guests}p &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.breakfastTotal)}</span>
              </div>
            ` : ''}
            ${calc.foodTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Food Add-On (${state.guests}p &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.foodTotal)}</span>
              </div>
            ` : ''}
            ${calc.mattressTotal > 0 ? `
              <div class="flex justify-between text-ink/80 text-xs">
                <span>Extra Mattress (${calc.mattressCount} &times; ${calc.nights}n)</span>
                <span>${formatINR(calc.mattressTotal)}</span>
              </div>
            ` : ''}
            <div class="flex justify-between items-baseline pt-2 font-semibold text-navy">
              <span>Estimated Total</span>
              <span class="text-xl font-bold">${formatINR(calc.total)}</span>
            </div>
          </div>

          <button type="button" id="submitWhatsappBtn" class="w-full bg-amber hover:bg-amber-dark text-white font-semibold py-3 px-4 rounded-xl transition-colors shadow-sm inline-flex items-center justify-center gap-2">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            Continue on WhatsApp
          </button>
          <p class="text-[11px] text-muted text-center mt-3 leading-relaxed">
            No payment is collected here. Final confirmation &amp; payment are arranged directly with our reservation desk on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  `;
}

// Event Binding & Actions
window.setFilter = function(f) {
  state.filter = f;
  render();
};

window.setPhoto = function(idx) {
  state.activePhotoIdx = idx;
  render();
};

window.navigateTo = navigateTo;

function bindViewEvents() {
  const toggleEditDatesBtn = document.getElementById('toggleEditDatesBtn');
  if (toggleEditDatesBtn) {
    toggleEditDatesBtn.addEventListener('click', () => {
      state.editingDates = !state.editingDates;
      render();
    });
  }

  const colCheckIn = document.getElementById('colCheckIn');
  const colCheckOut = document.getElementById('colCheckOut');
  const colRooms = document.getElementById('colRooms');
  const colGuests = document.getElementById('colGuests');
  if (colCheckIn) colCheckIn.addEventListener('change', e => updateDates(e.target.value, null));
  if (colCheckOut) colCheckOut.addEventListener('change', e => updateDates(null, e.target.value));
  if (colRooms) colRooms.addEventListener('change', e => updateRoomsAndGuests(e.target.value, null));
  if (colGuests) colGuests.addEventListener('change', e => updateRoomsAndGuests(null, e.target.value));

  const detCheckIn = document.getElementById('detCheckIn');
  const detCheckOut = document.getElementById('detCheckOut');
  const detRooms = document.getElementById('detRooms');
  const detGuests = document.getElementById('detGuests');
  if (detCheckIn) detCheckIn.addEventListener('change', e => updateDates(e.target.value, null));
  if (detCheckOut) detCheckOut.addEventListener('change', e => updateDates(null, e.target.value));
  if (detRooms) detRooms.addEventListener('change', e => updateRoomsAndGuests(e.target.value, null));
  if (detGuests) detGuests.addEventListener('change', e => updateRoomsAndGuests(null, e.target.value));

  const addonMap = [
    ['addonBreakfast', 'breakfast'],
    ['addonFood', 'food'],
    ['addonMattress', 'mattress'],
    ['bfBreakfast', 'breakfast'],
    ['bfFood', 'food'],
    ['bfMattress', 'mattress']
  ];
  addonMap.forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el) {
      el.addEventListener('change', e => {
        state.addons[key] = e.target.checked;
        render();
      });
    }
  });

  const bfRoomSelect = document.getElementById('bfRoomSelect');
  if (bfRoomSelect) {
    bfRoomSelect.addEventListener('change', e => {
      state.selectedRoomId = e.target.value;
      render();
    });
  }

  const formInputs = [
    ['bfFirstName', 'firstName'],
    ['bfLastName', 'lastName'],
    ['bfWhatsapp', 'whatsapp'],
    ['bfEmail', 'email'],
    ['bfRequests', 'requests']
  ];
  formInputs.forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el) {
      el.addEventListener('input', e => {
        state.guestForm[key] = e.target.value;
      });
    }
  });

  const submitWhatsappBtn = document.getElementById('submitWhatsappBtn');
  if (submitWhatsappBtn) {
    submitWhatsappBtn.addEventListener('click', handleBookingSubmit);
  }
}

function handleBookingSubmit() {
  const form = document.getElementById('bookingForm');
  if (form && !form.reportValidity()) return;

  const room = getRoom(state.selectedRoomId);
  const calc = calculateEstimate(room);
  const fullName = `${state.guestForm.firstName.trim()} ${state.guestForm.lastName.trim()}`.trim() || 'Guest';

  const selectedAddons = [];
  if (state.addons.breakfast) selectedAddons.push(`Breakfast (₹199 pp)`);
  if (state.addons.food) selectedAddons.push(`Food Add-On (₹400 pp)`);
  if (calc.mattressCount > 0) selectedAddons.push(`Extra Mattress x${calc.mattressCount} (₹699 pp)`);

  const msgLines = [
    `Hello Hotel Sea & City Reservation Desk,`,
    `I would like to request a stay:`,
    ``,
    `• Room: ${room.name} (${formatINR(room.rackRate)}/night)`,
    `• Rooms: ${state.rooms}`,
    `• Check-in: ${formatDateShort(state.checkIn)}`,
    `• Check-out: ${formatDateShort(state.checkOut)} (${calc.nights} night${calc.nights > 1 ? 's' : ''})`,
    `• Guests: ${state.guests}`,
    `• Add-ons: ${selectedAddons.length ? selectedAddons.join(', ') : 'None'}`,
    `• Estimated Total: ${formatINR(calc.total)}`,
    ``,
    `Guest Details:`,
    `• Name: ${fullName}`,
    `• WhatsApp: ${state.guestForm.whatsapp}`,
    state.guestForm.email ? `• Email: ${state.guestForm.email}` : null,
    state.guestForm.requests ? `• Notes: ${state.guestForm.requests}` : null
  ].filter(Boolean).join('\n');

  const waUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(msgLines)}`;

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <p class="text-sm text-ink/85">
      Your booking request for <strong>${room.name}</strong> (${formatINR(calc.total)}) is ready to send to our Port Blair reservation desk.
    </p>
    <pre class="bg-sand border border-borderwarm rounded-xl p-3.5 text-xs text-navy whitespace-pre-wrap font-sans max-h-52 overflow-y-auto">${msgLines.replace(/</g, '&lt;')}</pre>
    <div class="flex flex-col sm:flex-row gap-3 pt-2">
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 bg-amber hover:bg-amber-dark text-white text-sm font-semibold py-2.5 px-4 rounded-xl text-center transition-colors">
        Open WhatsApp Chat
      </a>
      <button type="button" id="copyMsgBtn" class="bg-navy hover:bg-navy-light text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors">
        Copy Summary
      </button>
    </div>
  `;
  document.getElementById('modalOverlay').classList.remove('hidden');

  document.getElementById('copyMsgBtn').addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msgLines).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = msgLines;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    document.getElementById('copyMsgBtn').textContent = 'Copied!';
  });
}

function render() {
  const root = document.getElementById('appRoot');
  if (state.view === 'home') root.innerHTML = renderHomeView();
  else if (state.view === 'rooms') root.innerHTML = renderRoomsView();
  else if (state.view === 'detail') root.innerHTML = renderDetailView();
  else if (state.view === 'booking') root.innerHTML = renderBookingView();

  updateNavActive();
  bindViewEvents();
  if (window.lucide) window.lucide.createIcons();
}

// Global Header & Footer Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('brandBtn').addEventListener('click', () => navigateTo('home'));
  document.getElementById('headerBookBtn').addEventListener('click', () => navigateTo('booking', state.selectedRoomId));
  document.getElementById('footerWhatsappBtn').addEventListener('click', () => navigateTo('booking', state.selectedRoomId));

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-nav');
      mobileMenu.classList.add('hidden');
      if (target === 'rooms') {
        navigateTo('rooms');
      } else if (target === 'contact') {
        document.getElementById('siteFooter').scrollIntoView({ behavior: 'smooth' });
      } else {
        navigateTo('home', null, target);
      }
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('modalOverlay').classList.add('hidden');
  });
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') {
      document.getElementById('modalOverlay').classList.add('hidden');
    }
  });

  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const msg = document.getElementById('newsletterMsg');
    if (emailInput.value.trim()) {
      msg.textContent = `Thank you! ${emailInput.value.trim()} has been added to our seasonal invitations list.`;
      msg.classList.remove('hidden');
      emailInput.value = '';
    }
  });

  const today = getTodayISO();
  if (state.checkIn < today) {
    state.checkIn = today;
    state.checkOut = addDaysISO(today, 3);
  } else if (state.checkOut <= state.checkIn) {
    state.checkOut = addDaysISO(state.checkIn, 1);
  }
  render();
});
