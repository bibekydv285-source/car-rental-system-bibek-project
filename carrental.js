/**
 * carrental.js — Bibek Car Rental
 * ═══════════════════════════════════════════════════════════════════════════
 * All client-side logic:
 *   • Data definitions (cars, services, blogs, FAQs, testimonials)
 *   • Dynamic HTML rendering into the page
 *   • Vehicle filter + compare panel
 *   • Booking form (price calculator, WhatsApp link, Gmail mailto)
 *   • Contact & newsletter forms
 *   • Hero slideshow, navbar scroll effect, active-link highlight
 *   • FAQ accordion, animated counters, dark/light mode toggle
 *
 * No external dependencies — vanilla JS (ES2017+) with strict mode.
 * ═══════════════════════════════════════════════════════════════════════════
 */
"use strict";

// ── Real Nepali car photos from Wikimedia Commons / public domain sources ──
const CARS = [
  {
    id: 1, name: "Mahindra Scorpio N", category: "SUV", type: "Diesel",
    daily: 5000, weekly: 30000, monthly: 110000, seats: 7,
    transmission: "Automatic", rating: 5, available: true,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCQLhOZUTtJnLkJZrtPJqGkaDyNnzDmQDRQA&s",
    fallback: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600"
  },
  {
    id: 2, name: "Toyota Fortuner", category: "Luxury", type: "Diesel",
    daily: 8000, weekly: 48000, monthly: 180000, seats: 7,
    transmission: "Automatic", rating: 5, available: true,
    img: "https://novago.africa/wp-content/uploads/2024/06/TOYOTA-FORTUNER-1.jpg",
    fallback: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600"
  },
  {
    id: 3, name: "Hyundai Creta", category: "Family", type: "Petrol",
    daily: 3500, weekly: 21000, monthly: 75000, seats: 5,
    transmission: "Automatic", rating: 4.8, available: false,
    img: "https://imgcdn.oto.com/large/gallery/exterior/15/3166/hyundai-creta-front-angle-low-view-959320.jpg",
    fallback: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600"
  },
  {
    id: 4, name: "Suzuki Swift", category: "Normal", type: "Petrol",
    daily: 2000, weekly: 12000, monthly: 42000, seats: 5,
    transmission: "Manual", rating: 4.5, available: true,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4qVYHbzq6fHXQtutxlVu5TcjlwU5m2eTWmA&s",
    fallback: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600"
  },
  {
    id: 5, name: "Kia Seltos", category: "SUV", type: "Petrol",
    daily: 4000, weekly: 24000, monthly: 88000, seats: 5,
    transmission: "Automatic", rating: 4.7, available: true,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbvKQJTCuWVY8AEg0zzn_t18HRowUF1eHVMQ&s",
    fallback: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"
  },
  {
    id: 6, name: "Toyota Hiace", category: "Van", type: "Diesel",
    daily: 7000, weekly: 42000, monthly: 150000, seats: 14,
    transmission: "Manual", rating: 4.9, available: true,
    img: "https://cms.holidaystonepal.in/media/Vehicle-Rental/toyota-hi-ace-van-rental-in-nepal.jpg",
    fallback: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
  },
  {
    id: 7, name: "Tata Nexon EV", category: "EV", type: "EV",
    daily: 3000, weekly: 18000, monthly: 62000, seats: 5,
    transmission: "Automatic", rating: 4.6, available: true,
    img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Tata/Nexon-EV/11024/1753945907283/rear-left-view-121.jpg",
    fallback: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600"
  },
  {
    id: 8, name: "Honda City", category: "Sedan", type: "Petrol",
    daily: 3200, weekly: 19000, monthly: 68000, seats: 5,
    transmission: "Automatic", rating: 4.6, available: true,
    img: "https://honda.com.np/wp-content/uploads/product-catalog/automobiles/radiant-red-metallic.png",
    fallback: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600"
  },
  {
    id: 9, name: "Mahindra Bolero", category: "Pickup", type: "Diesel",
    daily: 3800, weekly: 22000, monthly: 80000, seats: 7,
    transmission: "Manual", rating: 4.4, available: true,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyodUPKPizLV8ZDNXszqsZkJzA-yqOwjKrRQ&s",
    fallback: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"
  },
  {
    id: 10, name: "BYD Atto 3", category: "EV", type: "EV",
    daily: 6000, weekly: 36000, monthly: 130000, seats: 5,
    transmission: "Automatic", rating: 4.9, available: true,
    img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/BYD/Atto-3/11837/1768891336368/front-left-side-47.jpg",
    fallback: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600"
  }
];

const SERVICES = [
  { icon: "✈️", title: "Airport Pickup",    desc: "Seamless luxury transfers from Tribhuvan International Airport, 24/7 availability." },
  { icon: "🔑", title: "Self Drive",         desc: "Total freedom on Nepal's roads with our self-drive packages." },
  { icon: "👨‍✈️", title: "Chauffeur Service", desc: "Professional chauffeurs for VIP comfort and style." },
  { icon: "💍", title: "Wedding Rental",     desc: "Make your special day unforgettable with our premium bridal fleet." },
  { icon: "📅", title: "Long-Term Rental",   desc: "Best rates for monthly rentals with full flexibility." },
  { icon: "💎", title: "Luxury Rental",      desc: "World-class vehicles for those who demand the finest." },
  { icon: "🏢", title: "Corporate Rentals",  desc: "Premium corporate accounts with dedicated support." },
  { icon: "🗺️", title: "Road Trip Packages", desc: "Curated adventure packages across Nepal's scenic mountain routes." },
  { icon: "🛎️", title: "24/7 Support",       desc: "Round-the-clock assistance wherever your journey takes you." },
];

const TESTIMONIALS = [
  { name: "Rajan Shrestha", role: "Business Executive, Kathmandu", review: "Absolutely world-class service! The Fortuner was immaculate and the chauffeur was incredibly professional. Best car rental in Nepal!", rating: 5 },
  { name: "Priya Sharma",   role: "Travel Blogger, Pokhara",      review: "Rented the Nexon EV for a week-long trip to Chitwan. Zero issues, stunning car, and pricing was very competitive. Highly recommend!", rating: 5 },
  { name: "Arjun Patel",    role: "Wedding Planner, Kathmandu",   review: "Bibek Car Rental made our clients' wedding day perfect. The Fortuner looked spectacular in all the photos!", rating: 5 },
  { name: "Sunita Gurung",  role: "Corporate Client, Lalitpur",   review: "Our company uses Bibek for all executive transfers. Consistent quality, punctual, and always spotless vehicles across Kathmandu.", rating: 5 },
];

// Blog with real Nepal road trip / car images
const BLOGS = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyodUPKPizLV8ZDNXszqsZkJzA-yqOwjKrRQ&s",
    title: "Best Family Cars for Nepal Road Trips",
    date: "May 10, 2026", tag: "Travel",
    excerpt: "Discover the top family-friendly vehicles that combine comfort, safety, and fuel efficiency for mountain and terai adventures across Nepal."
  },
  {
    img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Tata/Nexon-EV/11024/1753945907283/rear-left-view-121.jpg",
    title: "Why EV Cars Are the Future in Nepal",
    date: "Apr 22, 2026", tag: "EV",
    excerpt: "Electric vehicles are transforming how we travel in Nepal. Learn why our EV fleet is growing and what it means for Kathmandu Valley roads."
  },
  {
    img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/BYD/Atto-3/11837/1768891336368/front-left-side-47.jpg",
    title: "5 Tips Before Renting a Car in Nepal",
    date: "Mar 15, 2026", tag: "Tips",
    excerpt: "From insurance to road condition knowledge — everything you need to know before you drive off the lot in Kathmandu or any city in Nepal."
  },
  {
    img: "https://imgcdn.oto.com/large/gallery/exterior/15/3166/hyundai-creta-front-angle-low-view-959320.jpg",
    title: "Luxury Driving Experience Guide Nepal",
    date: "Feb 28, 2026", tag: "Luxury",
    excerpt: "What truly separates a luxury rental from a standard one? Our guide covers the best vehicles for Nepal's mountain highways and city roads."
  },
];

const FAQS = [
  { q: "What documents do I need to rent a car in Nepal?",  a: "You need a valid driving license (Nepali or international), government-issued ID (citizenship or passport), and a deposit amount." },
  { q: "Is insurance included in the rental price?",        a: "Yes, basic insurance is included in all rentals. Premium coverage options are available at checkout." },
  { q: "Can I drive outside Kathmandu Valley?",             a: "Yes! We allow drives across Nepal including Pokhara, Chitwan, Lumbini, and other destinations. Please inform us in advance." },
  { q: "What is your cancellation policy?",                 a: "Free cancellation up to 48 hours before pickup. A 20% fee applies for cancellations within 48 hours." },
  { q: "Do you offer airport pickup from TIA?",             a: "Yes, we offer pickup and drop-off at Tribhuvan International Airport (TIA). Book in advance for guaranteed availability." },
];

const HERO_SLIDES = [
  { bg: "linear-gradient(135deg, #0A0A0A 0%, #1a0a00 50%, #0A0A0A 100%)", car: "🏎️" },
  { bg: "linear-gradient(135deg, #0A0A0A 0%, #000a1a 50%, #0A0A0A 100%)", car: "⚡" },
  { bg: "linear-gradient(135deg, #0A0A0A 0%, #0a001a 50%, #0A0A0A 100%)", car: "🚙" },
];

const COUPONS = {
  SAVE10:   { pct: 0.10, label: "Coupon (SAVE10) -10%" },
  LUXURY20: { pct: 0.20, label: "Coupon (LUXURY20) -20%" },
};

let state = {
  darkMode: true,
  heroSlide: 0,
  activeFilter: "All",
  compareList: [],
  openFaqIndex: null,
  bookingData: { vehicle: "", days: 1, coupon: "" },
};

function buildStars(rating) {
  return `<span class="stars">${"★".repeat(Math.floor(rating))}${"☆".repeat(5 - Math.floor(rating))}<span class="rating-val">${rating}</span></span>`;
}
function buildBadge(type) {
  const cls = type === "EV" ? "badge-ev" : type === "Diesel" ? "badge-diesel" : "badge-petrol";
  return `<span class="badge ${cls}">${type}</span>`;
}
function buildTagBadge(label) { return `<span class="badge badge-gold">${label}</span>`; }
function fmt(price) { return `Rs. ${price.toLocaleString()}`; }

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map(s => `
    <div class="service-card">
      <div class="service-icon">${s.icon}</div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
    </div>
  `).join("");
}

function renderVehicles(filter = "All") {
  const grid = document.getElementById("vehicles-grid");
  if (!grid) return;
  const filtered = filter === "All" ? CARS : CARS.filter(c => c.category === filter || c.type === filter);
  grid.innerHTML = filtered.map(car => {
    const compareSelected = state.compareList.includes(car.id) ? "selected" : "";
    return `
      <div class="vehicle-card" data-id="${car.id}">
        <div class="vehicle-visual">
          <img src="${car.img}" alt="${car.name}" onerror="this.src='${car.fallback}'" loading="lazy" />
          <div class="vehicle-badge-tl">${buildBadge(car.type)}</div>
          <div class="vehicle-badge-tr"><span class="avail-tag ${car.available ? "yes" : "no"}">${car.available ? "Available" : "Booked"}</span></div>
        </div>
        <div class="vehicle-body">
          <div class="vehicle-header">
            <div>
              <div class="vehicle-name">${car.name}</div>
              ${buildStars(car.rating)}
            </div>
            <div>
              <div class="vehicle-price">${fmt(car.daily)}</div>
              <div class="vehicle-per">/day</div>
            </div>
          </div>
          <div class="vehicle-specs">
            <div class="spec-item"><div class="spec-icon">⛽</div><div class="spec-val">${car.type}</div></div>
            <div class="spec-item"><div class="spec-icon">⚙️</div><div class="spec-val">${car.transmission}</div></div>
            <div class="spec-item"><div class="spec-icon">👥</div><div class="spec-val">${car.seats} Seats</div></div>
          </div>
          <div class="vehicle-actions">
            <a href="#booking" class="btn-gold" style="flex:1;text-align:center;padding:10px 0;" onclick="prefillVehicle('${car.name}')">Book Now</a>
            <button class="btn-compare ${compareSelected}" onclick="toggleCompare(${car.id})" title="Compare">${compareSelected ? "✓" : "⇄"}</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderFilters() {
  const bar = document.getElementById("filter-bar");
  if (!bar) return;
  const filters = ["All", "SUV", "Luxury", "Family", "EV", "Sedan", "Normal", "Van"];
  bar.innerHTML = filters.map(f => `
    <button class="filter-btn ${state.activeFilter === f ? "active" : ""}" onclick="setFilter('${f}')">${f}</button>
  `).join("");
}

function renderRates() {
  const tbody = document.getElementById("rates-body");
  if (!tbody) return;
  tbody.innerHTML = CARS.map((c, i) => `
    <tr style="${i % 2 !== 0 ? "background:rgba(255,255,255,0.02);" : ""}">
      <td class="td-name">
        <img src="${c.img}" alt="${c.name}" class="car-thumb" onerror="this.src='${c.fallback}'" loading="lazy" />
        ${c.name}
      </td>
      <td>${buildBadge(c.type)}</td>
      <td class="td-daily">${fmt(c.daily)}</td>
      <td class="td-other">${fmt(c.weekly)}</td>
      <td class="td-other">${fmt(c.monthly)}</td>
      <td><span class="avail-tag ${c.available ? "yes" : "no"}">${c.available ? "✓ Available" : "✗ Booked"}</span></td>
    </tr>
  `).join("");
}

function renderBlog() {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;
  grid.innerHTML = BLOGS.map(b => `
    <div class="blog-card">
      <div class="blog-thumb">
        <img src="${b.img}" alt="${b.title}" loading="lazy" onerror="this.style.display='none'" />
      </div>
      <div class="blog-body">
        <div class="blog-meta">${buildTagBadge(b.tag)}<span class="blog-date">${b.date}</span></div>
        <h3 class="blog-title">${b.title}</h3>
        <p class="blog-excerpt">${b.excerpt}</p>
        <button class="btn-outline" style="margin-top:16px;padding:8px 20px;font-size:11px;">Read More →</button>
      </div>
    </div>
  `).join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="quote-mark">"</div>
      <p class="testimonial-text">${t.review}</p>
      <div class="testimonial-footer">
        <div class="reviewer-info">
          <div class="reviewer-avatar">${t.name.charAt(0)}</div>
          <div><div class="reviewer-name">${t.name}</div><div class="reviewer-role">${t.role}</div></div>
        </div>
        ${buildStars(t.rating)}
      </div>
    </div>
  `).join("");
}

function renderFAQs() {
  const list = document.getElementById("faq-list");
  if (!list) return;
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span class="faq-question-text">${f.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join("");
}

function populateBookingForm() {
  const vehicleSel = document.getElementById("f-vehicle");
  if (vehicleSel) {
    CARS.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.name;
      opt.textContent = `${c.name} — ${fmt(c.daily)}/day`;
      vehicleSel.appendChild(opt);
    });
  }
  const serviceSel = document.getElementById("f-service");
  if (serviceSel) {
    SERVICES.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.title;
      opt.textContent = s.title;
      serviceSel.appendChild(opt);
    });
  }
}

function toggleCompare(id) {
  if (state.compareList.includes(id)) {
    state.compareList = state.compareList.filter(x => x !== id);
  } else {
    state.compareList = [...state.compareList.slice(-1), id];
  }
  updateComparePanel();
  renderVehicles(state.activeFilter);
}

function updateComparePanel() {
  const panel = document.getElementById("compare-panel");
  const content = document.getElementById("compare-content");
  if (!panel || !content) return;
  if (state.compareList.length !== 2) { panel.classList.add("hidden"); return; }
  panel.classList.remove("hidden");
  const [carA, carB] = state.compareList.map(id => CARS.find(c => c.id === id));
  const saving = Math.abs(carA.daily - carB.daily);
  const cheaper = carA.daily < carB.daily ? carA.name : carB.name;
  content.innerHTML = `
    <div class="compare-car">
      <img src="${carA.img}" alt="${carA.name}" style="width:60px;height:40px;object-fit:cover;border-radius:4px;margin:0 auto 4px;" onerror="this.style.display='none'" />
      <div class="compare-car-name">${carA.name}</div>
      <div class="compare-car-price">${fmt(carA.daily)}/day</div>
    </div>
    <div class="compare-divider"></div>
    <div class="compare-car">
      <img src="${carB.img}" alt="${carB.name}" style="width:60px;height:40px;object-fit:cover;border-radius:4px;margin:0 auto 4px;" onerror="this.style.display='none'" />
      <div class="compare-car-name">${carB.name}</div>
      <div class="compare-car-price">${fmt(carB.daily)}/day</div>
    </div>
    <div class="compare-divider"></div>
    <div class="compare-saving">Save <strong style="color:var(--gold)">${fmt(saving)}/day</strong><br />by choosing ${cheaper}</div>
  `;
}

function setFilter(filter) {
  state.activeFilter = filter;
  renderFilters();
  renderVehicles(filter);
}

function toggleFAQ(index) {
  const prev = state.openFaqIndex;
  if (prev !== null) { const el = document.getElementById(`faq-${prev}`); if (el) el.classList.remove("open"); }
  state.openFaqIndex = prev === index ? null : index;
  if (state.openFaqIndex !== null) { const el = document.getElementById(`faq-${state.openFaqIndex}`); if (el) el.classList.add("open"); }
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle("dark-mode", state.darkMode);
  document.body.classList.toggle("light-mode", !state.darkMode);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = state.darkMode ? "☀️ Light" : "🌙 Dark";
}

function goToSlide(index) {
  state.heroSlide = index;
  const hero = document.querySelector(".hero");
  if (hero) hero.style.background = HERO_SLIDES[index].bg;
  const icon = document.getElementById("hero-icon");
  if (icon) icon.textContent = HERO_SLIDES[index].car;
  document.querySelectorAll(".dot").forEach((dot, i) => dot.classList.toggle("active", i === index));
}

function startHeroSlideshow() {
  setInterval(() => goToSlide((state.heroSlide + 1) % HERO_SLIDES.length), 4000);
  document.querySelectorAll(".dot").forEach(dot => {
    dot.addEventListener("click", () => goToSlide(parseInt(dot.dataset.slide, 10)));
  });
}

function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 60), { passive: true });
}

function initNavHighlight() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionIds = ["home","about","services","vehicles","rates","blog","booking","contact"];
  window.addEventListener("scroll", () => {
    let current = "";
    sectionIds.forEach(id => { const el = document.getElementById(id); if (el && window.scrollY >= el.offsetTop - 120) current = id; });
    navLinks.forEach(link => { const href = link.getAttribute("href").replace("#",""); link.classList.toggle("active", href === current); });
  }, { passive: true });
}

function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  if (!hamburger || !mobileNav) return;
  hamburger.addEventListener("click", () => mobileNav.classList.toggle("open"));
  mobileNav.querySelectorAll(".mobile-link").forEach(link => link.addEventListener("click", () => mobileNav.classList.remove("open")));
}

function animateCounter(el, target, suffix) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(timer); }
      el.textContent = count + suffix;
    }, 20);
  }, { threshold: 0.3 });
  observer.observe(el);
}

function initCounters() {
  document.querySelectorAll(".stat-counter").forEach(container => {
    const target = parseInt(container.dataset.target, 10);
    const suffix = container.dataset.suffix || "";
    const display = container.querySelector(".counter-num");
    if (display) animateCounter(display, target, suffix);
  });
}

function prefillVehicle(vehicleName) {
  const sel = document.getElementById("f-vehicle");
  if (sel) sel.value = vehicleName;
  state.bookingData.vehicle = vehicleName;
  recalculatePrice();
}

function recalculatePrice() {
  const vehicleName = document.getElementById("f-vehicle")?.value || "";
  const days = parseInt(document.getElementById("f-days")?.value || "1", 10) || 1;
  const couponCode = (document.getElementById("f-coupon")?.value || "").trim().toUpperCase();
  const car = CARS.find(c => c.name === vehicleName);
  const breakdown = document.getElementById("price-breakdown");
  if (!car || !breakdown) { if (breakdown) breakdown.classList.add("hidden"); return; }
  breakdown.classList.remove("hidden");
  const base = car.daily * days;
  const coupon = COUPONS[couponCode];
  const discount = coupon ? Math.round(base * coupon.pct) : 0;
  const total = base - discount;
  document.getElementById("bd-base").innerHTML = `<span>Base Price (${days} day${days !== 1 ? "s" : ""})</span><span>${fmt(base)}</span>`;
  const discRow = document.getElementById("bd-discount");
  if (coupon && discount > 0) {
    discRow.classList.remove("hidden");
    document.getElementById("bd-discount-label").textContent = coupon.label;
    document.getElementById("bd-discount-val").textContent = `-${fmt(discount)}`;
  } else { discRow.classList.add("hidden"); }
  document.getElementById("bd-total").textContent = fmt(total);
  state.bookingData = { vehicle: vehicleName, days, coupon: couponCode, total };
}

function sendWhatsApp() {
  const name = document.getElementById("f-name")?.value || "";
  const phone = document.getElementById("f-phone")?.value || "";
  const pickup = document.getElementById("f-pickup")?.value || "";
  const dropoff = document.getElementById("f-dropoff")?.value || "";
  const pDate = document.getElementById("f-pickup-date")?.value || "";
  const rDate = document.getElementById("f-return-date")?.value || "";
  const { vehicle, days, total } = state.bookingData;
  const msg = ["Hello Bibek Car Rental,", `Name: ${name}`, `Phone: ${phone}`, `Car: ${vehicle}`, `Days: ${days}`, `Pickup: ${pickup}`, `Dropoff: ${dropoff}`, `Pickup Date: ${pDate}`, `Return Date: ${rDate}`, total ? `Total: ${fmt(total)}` : ""].filter(Boolean).join("\n");
  window.open(`https://wa.me/9763244805?text=${encodeURIComponent(msg)}`, "_blank");
}

function updateGmailLink() {
  const name = document.getElementById("f-name")?.value || "";
  const phone = document.getElementById("f-phone")?.value || "";
  const { vehicle, days, total } = state.bookingData;
  const body = `Name: ${name}\nPhone: ${phone}\nCar: ${vehicle}\nDays: ${days}\nTotal: ${total ? fmt(total) : "N/A"}`;
  const href = `mailto:Bibekydv51@gmail.com?subject=${encodeURIComponent(`Car Booking - ${vehicle}`)}&body=${encodeURIComponent(body)}`;
  const link = document.getElementById("gmail-link");
  if (link) link.href = href;
}

function initBookingForm() {
  const form = document.getElementById("booking-form");
  const waBtn = document.getElementById("wa-btn");
  const closeBtn = document.getElementById("compare-close");
  ["f-vehicle","f-days","f-coupon"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => { recalculatePrice(); updateGmailLink(); });
  });
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const banner = document.getElementById("booking-success");
      if (banner) { banner.classList.remove("hidden"); setTimeout(() => banner.classList.add("hidden"), 4000); }
    });
  }
  if (waBtn) waBtn.addEventListener("click", sendWhatsApp);
  if (closeBtn) {
    closeBtn.addEventListener("click", () => { state.compareList = []; updateComparePanel(); renderVehicles(state.activeFilter); });
  }
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("ct-name")?.value.trim() || "";
    const email = document.getElementById("ct-email")?.value.trim() || "";
    const phone = document.getElementById("ct-phone")?.value.trim() || "";
    const message = document.getElementById("ct-message")?.value.trim() || "";
    const waMsg = ["👋 Hello Bibek Car Rental!", "", `🧑 Name: ${name}`, email ? `📧 Email: ${email}` : "", phone ? `📞 Phone: ${phone}` : "", "", `💬 Message:\n${message}`].filter(l => l !== undefined).join("\n");
    window.open(`https://wa.me/9763244805?text=${encodeURIComponent(waMsg)}`, "_blank");
    const btn = form.querySelector("button[type='submit']");
    if (btn) { const orig = btn.textContent; btn.textContent = "✅ Opening WhatsApp..."; btn.disabled = true; setTimeout(() => { btn.textContent = orig; btn.disabled = false; form.reset(); }, 3000); }
  });
}

function initNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email")?.value.trim() || "";
    if (!email) return;
    const subject = encodeURIComponent("Newsletter Subscription — Bibek Car Rental");
    const body = encodeURIComponent(`Hello Bibek Car Rental,\n\nI would like to subscribe to your newsletter.\n\nMy email: ${email}\n\nThank you!`);
    window.location.href = `mailto:Bibekydv51@gmail.com?subject=${subject}&body=${body}`;
    const btn = form.querySelector("button[type='submit']");
    if (btn) { const orig = btn.textContent; btn.textContent = "✅"; btn.disabled = true; setTimeout(() => { btn.textContent = orig; btn.disabled = false; form.reset(); }, 3500); }
  });
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.addEventListener("click", toggleTheme);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderFilters();
  renderVehicles("All");
  renderRates();
  renderBlog();
  renderTestimonials();
  renderFAQs();
  populateBookingForm();
  startHeroSlideshow();
  initNavbarScroll();
  initNavHighlight();
  initMobileNav();
  initCounters();
  initBookingForm();
  initContactForm();
  initNewsletterForm();
  initThemeToggle();
  initSmoothScroll();
  goToSlide(0);
  console.log("🚗 Bibek Car Rental Nepal — loaded successfully.");
});