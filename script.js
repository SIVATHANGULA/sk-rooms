const { useState, useEffect, useMemo } = React;
const html = htm.bind(React.createElement);

const ROOMS = [
  {
    id: "ac-standard",
    roomNumber: "101",
    name: "Standard AC Room",
    category: "ac",
    categoryLabel: "AC Room",
    pricePerNight: 1499,
    maxGuests: 2,
    bedType: "Queen Bed",
    sizeSqFt: 220,
    image: "images/ac-room.jpg",
    photos: ["images/ac-room.jpg", "images/ac-window-corner.jpg", "images/ac-deluxe.jpg"],
    description:
      "Cool, peaceful room with inverter split AC, crisp cotton linens, work desk, and attached hot-water bath.",
    amenities: ["Split AC", "Free Wi-Fi", "Smart TV", "Hot Water", "Power Backup"]
  },
  {
    id: "nonac-budget",
    roomNumber: "104",
    name: "Budget Non-AC Single Room",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    pricePerNight: 799,
    maxGuests: 1,
    bedType: "Single Bed",
    sizeSqFt: 165,
    image: "images/non-ac-single.jpg",
    photos: ["images/non-ac-single.jpg", "images/non-ac-study.jpg", "images/non-ac-room.jpg"],
    description:
      "Clean, economical room with high-speed ceiling fan, cross-ventilation window, study table, and attached bath.",
    amenities: ["Ceiling Fan", "Free Wi-Fi", "Hot Water", "Study Desk", "Power Backup"]
  },
  {
    id: "nonac-standard",
    roomNumber: "106",
    name: "Standard Non-AC Double Room",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    pricePerNight: 1099,
    maxGuests: 2,
    bedType: "Double Bed",
    sizeSqFt: 210,
    image: "images/non-ac-room.jpg",
    photos: ["images/non-ac-room.jpg", "images/non-ac-single.jpg", "images/non-ac-colorful.jpg"],
    description:
      "Bright, airy double room with mosquito-mesh windows, fresh linens, wardrobe, and 24-hour inverter backup.",
    amenities: ["Ceiling Fan", "Airy Window", "Free Wi-Fi", "LED TV", "Hot Water"]
  },
  {
    id: "nonac-comfort",
    roomNumber: "108",
    name: "Colorful Non-AC Comfort Room",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    pricePerNight: 1299,
    maxGuests: 2,
    bedType: "Double Bed",
    sizeSqFt: 230,
    image: "images/non-ac-colorful.jpg",
    photos: ["images/non-ac-colorful.jpg", "images/non-ac-room.jpg", "images/non-ac-single.jpg"],
    description:
      "Warm, vibrant room with double bed, ceiling fan, wardrobe, dressing mirror, and attached bathroom.",
    amenities: ["Ceiling Fan", "Wardrobe", "Free Wi-Fi", "Hot Water", "Power Backup"]
  },
  {
    id: "ac-deluxe",
    roomNumber: "202",
    name: "Deluxe AC Double Room",
    category: "ac",
    categoryLabel: "AC Room",
    pricePerNight: 2199,
    maxGuests: 3,
    bedType: "King Bed + Sofa",
    sizeSqFt: 290,
    image: "images/ac-deluxe.jpg",
    photos: ["images/ac-deluxe.jpg", "images/ac-window-corner.jpg", "images/ac-superior.jpg"],
    description:
      "Spacious air-conditioned stay with balcony glass doors, warm pendant lights, wardrobe, and morning tea service.",
    amenities: ["Inverter AC", "Free Wi-Fi", "Electric Kettle", "Mini Fridge", "Room Service"]
  },
  {
    id: "ac-twin",
    roomNumber: "204",
    name: "Superior AC Lounge Room",
    category: "ac",
    categoryLabel: "AC Room",
    pricePerNight: 2499,
    maxGuests: 3,
    bedType: "King Bed + Lounge Chair",
    sizeSqFt: 320,
    image: "images/ac-superior.jpg",
    photos: ["images/ac-superior.jpg", "images/ac-lounge-view.jpg", "images/ac-deluxe.jpg"],
    description:
      "Bright city-view air-conditioned room with velvet armchair, smart TV, and 24-hour room service.",
    amenities: ["Inverter AC", "City View", "Free Wi-Fi", "Smart TV", "Mini Fridge"]
  },
  {
    id: "nonac-family",
    roomNumber: "205",
    name: "Family Non-AC Twin Room",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    pricePerNight: 1499,
    maxGuests: 4,
    bedType: "Two Double Beds",
    sizeSqFt: 310,
    image: "images/non-ac-study.jpg",
    photos: ["images/non-ac-study.jpg", "images/non-ac-colorful.jpg", "images/non-ac-room.jpg"],
    description:
      "Generous floor space with cozy wooden furniture, ceiling fan, study nook, and cross-ventilation.",
    amenities: ["Ceiling Fan", "Study Nook", "Free Wi-Fi", "Attached Bath", "Daily Housekeeping"]
  },
  {
    id: "ac-suite",
    roomNumber: "301",
    name: "Executive AC Family Suite",
    category: "ac",
    categoryLabel: "AC Room",
    pricePerNight: 2999,
    maxGuests: 4,
    bedType: "King Bed + Twin Bed",
    sizeSqFt: 380,
    image: "images/ac-suite.jpg",
    photos: ["images/ac-suite.jpg", "images/ac-lounge-view.jpg", "images/ac-superior.jpg"],
    description:
      "Premium top-floor suite designed for families or long business trips with lounge seating and quiet comfort.",
    amenities: ["Dual-Zone AC", "Free Wi-Fi", "Smart TV", "Mini Fridge", "Complimentary Breakfast"]
  }
];

const GALLERY_PHOTOS = [
  {
    roomId: "ac-standard",
    title: "Standard AC Room",
    subtitle: "Inverter Split AC • Queen Bed • ₹1,499/night",
    category: "ac",
    categoryLabel: "AC Room",
    image: "images/ac-room.jpg"
  },
  {
    roomId: "ac-deluxe",
    title: "Deluxe AC Double Room",
    subtitle: "Teal Bedding • Balcony Door • ₹2,199/night",
    category: "ac",
    categoryLabel: "AC Room",
    image: "images/ac-deluxe.jpg"
  },
  {
    roomId: "ac-twin",
    title: "Superior AC Lounge Room",
    subtitle: "City View • Smart TV • ₹2,499/night",
    category: "ac",
    categoryLabel: "AC Room",
    image: "images/ac-superior.jpg"
  },
  {
    roomId: "ac-suite",
    title: "Executive AC Family Suite",
    subtitle: "Lounge Seating • King Bed • ₹2,999/night",
    category: "ac",
    categoryLabel: "AC Room",
    image: "images/ac-suite.jpg"
  },
  {
    roomId: "nonac-budget",
    title: "Budget Non-AC Single Room",
    subtitle: "Sky-Blue Bedding • Ceiling Fan • ₹799/night",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    image: "images/non-ac-single.jpg"
  },
  {
    roomId: "nonac-standard",
    title: "Standard Non-AC Double Room",
    subtitle: "Breezy Windows • Ceiling Fan • ₹1,099/night",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    image: "images/non-ac-room.jpg"
  },
  {
    roomId: "nonac-comfort",
    title: "Colorful Non-AC Comfort Room",
    subtitle: "Bright Decor • Double Bed • ₹1,299/night",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    image: "images/non-ac-colorful.jpg"
  },
  {
    roomId: "nonac-family",
    title: "Family Non-AC Study & Twin",
    subtitle: "Wooden Desk • Free Wi-Fi • ₹1,499/night",
    category: "non-ac",
    categoryLabel: "Non-AC Room",
    image: "images/non-ac-study.jpg"
  }
];

const STORAGE_KEY = "sk_rooms_bookings_v1";
const USERS_STORAGE_KEY = "sk_rooms_users_v1";
const CURRENT_USER_KEY = "sk_rooms_current_user_v1";
const GST_RATE = 0.12;
const OWNER_WHATSAPP_NUMBER = "916281324877";
const OWNER_EMAIL = "thangulasiva84@gmail.com";
const HAS_HTTP_BACKEND = window.location.protocol === "http:" || window.location.protocol === "https:";

async function apiRequest(endpoint, options = {}) {
  if (!HAS_HTTP_BACKEND) return null;
  const response = await fetch(endpoint, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function buildBookingMessage(booking) {
  return [
    "Hello SK Rooms,",
    "New Room Booking Request:",
    `Booking ID: ${booking.bookingId}`,
    `Room: ${booking.roomName} (${booking.categoryLabel})`,
    `Guest Name: ${booking.guestName}`,
    `Phone: ${booking.guestPhone}`,
    `Email: ${booking.guestEmail}`,
    `Guests: ${booking.guests}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut} (${booking.nights} ${booking.nights === 1 ? "night" : "nights"})`,
    `Total Payable (incl. GST): ₹${Number(booking.total).toLocaleString("en-IN")}`,
    booking.requests ? `Special Requests: ${booking.requests}` : null
  ]
    .filter(Boolean)
    .join("\n");
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getEmailUrl(subject, body) {
  return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function sendBackgroundEmail(payload) {
  try {
    await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch {
    // Ignore network/CORS errors when running offline or from local file://
  }
}

const ASR_LANDMARKS = [
  {
    id: "sk-rooms",
    name: "SK Rooms — Paderu (ASR District HQ)",
    distance: "0 km • Stay Location",
    note: "Main Bazaar Road, Near Central Bus Stand, Paderu",
    mapQuery: "Paderu, Alluri Sitharama Raju District, Andhra Pradesh"
  },
  {
    id: "vanajangi",
    name: "Vanajangi Hills Sunrise Point",
    distance: "12 km • ~30 mins",
    note: "Famous cloud-view & sunrise hill station near Paderu",
    mapQuery: "Vanajangi Hills, Paderu, Andhra Pradesh"
  },
  {
    id: "lambasinghi",
    name: "Lambasinghi",
    distance: "38 km • ~1 hr",
    note: "Misty coffee hills known as Kashmir of Andhra Pradesh",
    mapQuery: "Lambasinghi, Alluri Sitharama Raju District, Andhra Pradesh"
  },
  {
    id: "araku",
    name: "Araku Valley",
    distance: "42 km • ~1 hr 10 mins",
    note: "Coffee Museum, Padmapuram Gardens & Tribal Museum",
    mapQuery: "Araku Valley, Alluri Sitharama Raju District, Andhra Pradesh"
  },
  {
    id: "chaparai",
    name: "Chaparai Waterfalls",
    distance: "52 km • ~1 hr 25 mins",
    note: "Scenic natural forest water cascade along Araku road",
    mapQuery: "Chaparai Water Cascade, Araku, Andhra Pradesh"
  },
  {
    id: "borra-caves",
    name: "Borra Caves",
    distance: "58 km • ~1 hr 40 mins",
    note: "Iconic million-year-old limestone caves in ASR District",
    mapQuery: "Borra Caves, Alluri Sitharama Raju District, Andhra Pradesh"
  }
];

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function calculateNights(checkInStr, checkOutStr) {
  if (!checkInStr || !checkOutStr) return 0;
  const start = new Date(`${checkInStr}T00:00:00`);
  const end = new Date(`${checkOutStr}T00:00:00`);
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

function Header({
  bookingCount,
  currentUser,
  onOpenBookings,
  onOpenDashboard,
  onOpenAuth,
  onLogout
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return html`
    <header className="header">
      <div className="container nav">
        <a href="#home" className="brand">
          <img src="images/sk-logo.png" alt="SK Rooms Logo" className="brand-logo" />
          <span>SK Rooms</span>
        </a>

        <ul className=${`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#home" onClick=${closeMenu}>Home</a></li>
          <li><a href="#rooms" onClick=${closeMenu}>AC & Non-AC Rooms</a></li>
          <li><a href="#gallery" onClick=${closeMenu}>Room Photos</a></li>
          <li><a href="#compare" onClick=${closeMenu}>Compare</a></li>
          <li><a href="#facilities" onClick=${closeMenu}>Facilities</a></li>
          <li><a href="#location" onClick=${closeMenu}>Location & Map</a></li>
          <li><a href="#contact" onClick=${closeMenu}>Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button type="button" className="btn btn-outline desktop-only-action" onClick=${onOpenBookings}>
            My Bookings <span className="badge-count">${bookingCount}</span>
          </button>
          ${currentUser
            ? html`
                <div className="user-pill desktop-only-action">
                  <span>👤 ${currentUser.name.split(" ")[0]}</span>
                  <button type="button" className="logout-mini-btn" onClick=${onLogout} title="Logout">
                    Logout
                  </button>
                </div>
              `
            : html`
                <button type="button" className="btn btn-primary desktop-only-action" onClick=${onOpenAuth}>
                  Login / Register
                </button>
              `}
          <a href="#rooms" className="btn btn-accent desktop-only-action">Book Now</a>
          <button
            type="button"
            className="dash-dots-btn"
            aria-label="Open SK Rooms Dashboard"
            title="SK Rooms Dashboard"
            onClick=${onOpenDashboard}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="5" cy="6" r="1.5" fill="currentColor" stroke="none" />
              <line x1="10" y1="6" x2="20" y2="6" />
              <circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none" />
              <line x1="10" y1="12" x2="20" y2="12" />
              <circle cx="5" cy="18" r="1.5" fill="currentColor" stroke="none" />
              <line x1="10" y1="18" x2="20" y2="18" />
            </svg>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick=${() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  `;
}

const HERO_SLIDES = [
  { image: "images/ac-suite.jpg", label: "Executive AC Suite" },
  { image: "images/ac-room.jpg", label: "Standard AC Room" },
  { image: "images/ac-deluxe.jpg", label: "Deluxe AC Double Room" },
  { image: "images/ac-superior.jpg", label: "Superior AC Lounge Room" },
  { image: "images/non-ac-room.jpg", label: "Standard Non-AC Room" },
  { image: "images/non-ac-single.jpg", label: "Budget Non-AC Single Room" }
];

function Hero({ onQuickFilter, onOpenDetails }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return html`
    <section className="hero" id="home">
      <div className="hero-slider" aria-hidden="true">
        <div
          className="hero-slider-track"
          style=${{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          ${HERO_SLIDES.map(
            (slide, idx) => html`
              <div key=${`hero-slide-${idx}`} className="hero-slide">
                <img src=${slide.image} alt=${slide.label} />
              </div>
            `
          )}
        </div>
      </div>

      <div className="hero-slider-controls" aria-label="Hero background slide controls">
        <button type="button" className="hero-slide-arrow" aria-label="Previous slide" onClick=${goPrev}>
          ‹
        </button>
        <span className="hero-slide-label">${HERO_SLIDES[activeSlide].label}</span>
        <div className="hero-slide-dots">
          ${HERO_SLIDES.map(
            (slide, idx) => html`
              <button
                key=${`dot-${idx}`}
                type="button"
                className=${`hero-slide-dot ${activeSlide === idx ? "active" : ""}`}
                aria-label=${`Show ${slide.label}`}
                onClick=${() => setActiveSlide(idx)}
              />
            `
          )}
        </div>
        <button type="button" className="hero-slide-arrow" aria-label="Next slide" onClick=${goNext}>
          ›
        </button>
      </div>

      <div className="container hero-grid">
        <div className="hero-main">
          <span className="hero-pill">✨ 24/7 Check-In • ASR District • Best Tariff</span>
          <h1>Stay Comfortable at SK Rooms — AC & Non-AC Rooms</h1>
          <p className="hero-lead">
            Choose between cool inverter AC rooms and breezy, budget-friendly Non-AC rooms.
            Enjoy spotless interiors, high-speed Wi-Fi, 24-hour power backup, and warm hospitality.
          </p>

          <div className="card-actions" style=${{ flexWrap: "wrap" }}>
            <a href="#rooms" className="btn btn-emerald" onClick=${() => onQuickFilter("ac")}>
              Explore AC Rooms
            </a>
            <a href="#rooms" className="btn btn-red" onClick=${() => onQuickFilter("non-ac")}>
              Explore Non-AC Rooms
            </a>
            <a href="#gallery" className="btn btn-outline">View Room Photos</a>
          </div>

          <div className="hero-photo-strip" aria-label="Featured room photos">
            <div className="hero-thumb" onClick=${() => onOpenDetails("ac-standard")}>
              <img src="images/ac-room.jpg" alt="Standard AC Room" />
              <span>AC • ₹1,499</span>
            </div>
            <div className="hero-thumb" onClick=${() => onOpenDetails("nonac-standard")}>
              <img src="images/non-ac-room.jpg" alt="Standard Non-AC Room" />
              <span>Non-AC • ₹1,099</span>
            </div>
            <div className="hero-thumb" onClick=${() => onOpenDetails("ac-suite")}>
              <img src="images/ac-suite.jpg" alt="Executive AC Suite" />
              <span>AC Suite • ₹2,999</span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>8 Categories</strong>
              <span>4 AC & 4 Non-AC rooms</span>
            </div>
            <div className="stat">
              <strong>From ₹799</strong>
              <span>Per night tariff</span>
            </div>
            <div className="stat">
              <strong>Instant Desk</strong>
              <span>Easy online booking</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function DashboardDrawer({ isOpen, rooms, bookings, onClose, onOpenBooking, onOpenBookings }) {
  const bookedIds = useMemo(() => new Set(bookings.map((b) => b.roomId)), [bookings]);
  if (!isOpen) return null;

  const acCount = rooms.filter((r) => r.category === "ac").length;
  const nonAcCount = rooms.filter((r) => r.category === "non-ac").length;
  const availableCount = rooms.filter((r) => !bookedIds.has(r.id)).length;

  return html`
    <div
      className="dashboard-backdrop open"
      aria-hidden="false"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="dashboard-drawer" role="dialog" aria-modal="true" aria-label="SK Rooms Dashboard">
        <div className="dash-header">
          <div>
            <span className="dash-eyebrow">Live Property Overview</span>
            <h2>SK Rooms Dashboard</h2>
          </div>
          <div style=${{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="dash-live-pill">● 24/7 Open</span>
            <button type="button" className="close-btn" aria-label="Close Dashboard" onClick=${onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="dash-kpi-grid">
          <div className="dash-kpi">
            <span>Total Rooms</span>
            <strong>${rooms.length}</strong>
            <small>${acCount} AC • ${nonAcCount} Non-AC</small>
          </div>
          <div className="dash-kpi kpi-green">
            <span>Available Now</span>
            <strong>${availableCount}</strong>
            <small>Ready for check-in</small>
          </div>
          <button
            type="button"
            className="dash-kpi dash-kpi-btn"
            onClick=${() => {
              onClose();
              onOpenBookings();
            }}
          >
            <span>Active Bookings</span>
            <strong>${bookings.length}</strong>
            <small>Click to manage →</small>
          </button>
          <div className="dash-kpi kpi-gold">
            <span>Starting Tariff</span>
            <strong>₹799</strong>
            <small>AC from ₹1,499</small>
          </div>
        </div>

        <div className="dash-board-head">
          <span>All Rooms Live Status</span>
          <a href="#rooms" onClick=${onClose}>Jump to Rooms →</a>
        </div>

        <div className="dash-room-list">
          ${rooms.map((room) => {
            const isBooked = bookedIds.has(room.id);
            return html`
              <div key=${`dash-${room.id}`} className="dash-room-row">
                <div className="dash-room-info">
                  <strong>Room ${room.roomNumber} • ${room.name}</strong>
                  <span>${room.categoryLabel} • ${formatINR(room.pricePerNight)}/night</span>
                </div>
                <div className="dash-room-actions">
                  <span className=${`dash-status ${isBooked ? "booked" : "open"}`}>
                    ${isBooked ? "Booked" : "Available"}
                  </span>
                  <button
                    type="button"
                    className="btn btn-accent dash-book-btn"
                    onClick=${() => {
                      onClose();
                      onOpenBooking(room.id);
                    }}
                  >
                    Book
                  </button>
                </div>
              </div>
            `;
          })}
        </div>
      </aside>
    </div>
  `;
}

function RoomCard({ room, isBooked, onOpenDetails, onOpenBooking }) {
  const [activePhoto, setActivePhoto] = useState(room.image);
  const badgeClass = room.category === "ac" ? "ac" : "non-ac";
  const cardClass = room.category === "ac" ? "ac-card" : "nonac-card";
  const bookBtnClass = room.category === "ac" ? "btn-primary" : "btn-emerald";
  const photos = room.photos || [room.image];

  return html`
    <article className=${`room-card ${cardClass}`}>
      <div className="room-media" onClick=${() => onOpenDetails(room.id)}>
        <img src=${activePhoto} alt=${room.name} loading="lazy" />
        <div className="room-badges">
          <span className=${`type-badge ${badgeClass}`}>${room.categoryLabel}</span>
          <span className=${`status-badge ${isBooked ? "booked" : ""}`}>
            ${isBooked ? "Booked" : "Available"}
          </span>
        </div>
      </div>

      <div className="card-photo-thumbs" aria-label=${`${room.name} photos`}>
        ${photos.map(
          (photoUrl, idx) => html`
            <button
              key=${`${room.id}-thumb-${idx}`}
              type="button"
              className=${`thumb-btn ${activePhoto === photoUrl ? "active" : ""}`}
              onClick=${() => setActivePhoto(photoUrl)}
              aria-label=${`View photo ${idx + 1} of ${room.name}`}
            >
              <img src=${photoUrl} alt=${`${room.name} view ${idx + 1}`} loading="lazy" />
            </button>
          `
        )}
      </div>

      <div className="room-body">
        <div className="room-head">
          <h3>${room.name}</h3>
          <span className="room-number">Room ${room.roomNumber}</span>
        </div>

        <p className="room-desc">${room.description}</p>

        <div className="room-meta">
          <span>🛏️ ${room.bedType}</span>
          <span>👥 Up to ${room.maxGuests} ${room.maxGuests === 1 ? "Guest" : "Guests"}</span>
          <span>📐 ${room.sizeSqFt} sq.ft</span>
        </div>

        <div className="amenity-list">
          ${room.amenities.map(
            (item) => html`<span key=${item} className="amenity-chip">${item}</span>`
          )}
        </div>

        <div className="room-footer">
          <div className="price-block">
            <strong>${formatINR(room.pricePerNight)}</strong>
            <span>/ night</span>
          </div>

          <div className="card-actions">
            <button type="button" className="btn btn-outline" onClick=${() => onOpenDetails(room.id)}>
              Photo & Info
            </button>
            <button
              type="button"
              className=${`btn ${bookBtnClass}`}
              onClick=${() => onOpenBooking(room.id)}
            >
              ${isBooked ? "Book Again" : "Book Now"}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function RoomsSection({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  minGuests,
  onMinGuestsChange,
  maxPrice,
  onMaxPriceChange,
  sort,
  onSortChange,
  rooms,
  bookings,
  onOpenDetails,
  onOpenBooking,
  onResetFilters
}) {
  return html`
    <section className="section" id="rooms">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Accommodations</span>
          <h2 className="section-title">Choose Your AC or Non-AC Room</h2>
          <p className="section-subtitle">
            Search rooms by name, guest capacity, budget, or amenities and book online instantly.
          </p>
        </div>
      </div>

      <div className="rooms-left-wrap">
        <div className="rooms-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Room category filter">
            <button
              type="button"
              className=${`tab-btn ${filter === "all" ? "active" : ""}`}
              data-filter="all"
              onClick=${() => onFilterChange("all")}
            >
              All Rooms
            </button>
            <button
              type="button"
              className=${`tab-btn ${filter === "ac" ? "active" : ""}`}
              data-filter="ac"
              onClick=${() => onFilterChange("ac")}
            >
              AC Rooms
            </button>
            <button
              type="button"
              className=${`tab-btn ${filter === "non-ac" ? "active" : ""}`}
              data-filter="non-ac"
              onClick=${() => onFilterChange("non-ac")}
            >
              Non-AC Rooms
            </button>
          </div>

          <div className="toolbar-right">
            <input
              type="search"
              className="search-input"
              placeholder="Search rooms, beds, Wi-Fi..."
              aria-label="Search rooms"
              value=${search}
              onChange=${(e) => onSearchChange(e.target.value)}
            />
            <select
              className="sort-select"
              aria-label="Filter by guests"
              value=${minGuests}
              onChange=${(e) => onMinGuestsChange(Number(e.target.value))}
            >
              <option value="1">Guests: Any</option>
              <option value="2">2+ Guests</option>
              <option value="3">3+ Guests</option>
              <option value="4">4 Guests</option>
            </select>
            <select
              className="sort-select"
              aria-label="Filter by max price"
              value=${maxPrice}
              onChange=${(e) => onMaxPriceChange(Number(e.target.value))}
            >
              <option value="0">Budget: Any</option>
              <option value="1500">Under ₹1,500</option>
              <option value="2200">Under ₹2,200</option>
              <option value="3000">Under ₹3,000</option>
            </select>
            <select
              className="sort-select"
              aria-label="Sort rooms"
              value=${sort}
              onChange=${(e) => onSortChange(e.target.value)}
            >
              <option value="default">Sort: Room Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity-desc">Capacity: Most Guests</option>
            </select>
          </div>
        </div>

        ${(() => {
          const acRooms = rooms.filter((room) => room.category === "ac");
          const nonAcRooms = rooms.filter((room) => room.category === "non-ac");

          if (rooms.length === 0) {
            return html`
              <div className="rooms-grid">
                <div className="empty-state">
                  <h3>No rooms match your filter</h3>
                  <p style=${{ margin: "8px 0 16px" }}>
                    Try switching between AC & Non-AC or clearing your search.
                  </p>
                  <button type="button" className="btn btn-primary" onClick=${onResetFilters}>
                    Show All Rooms
                  </button>
                </div>
              </div>
            `;
          }

          const renderColumn = (title, icon, sideClass, badgeClass, list) => html`
            <div className=${`rooms-side-panel ${sideClass}`}>
              <div className="side-panel-header">
                <div>
                  <span className="side-panel-tag">${badgeClass === "ac" ? "Climate Controlled" : "Budget & Breezy"}</span>
                  <h3>${icon} ${title}</h3>
                </div>
                <span className=${`type-badge ${badgeClass}`}>
                  ${list.length} ${list.length === 1 ? "Room" : "Rooms"}
                </span>
              </div>
              <div className="rooms-grid">
                ${list.map(
                  (room) => html`
                    <${RoomCard}
                      key=${room.id}
                      room=${room}
                      isBooked=${bookings.some((b) => b.roomId === room.id)}
                      onOpenDetails=${onOpenDetails}
                      onOpenBooking=${onOpenBooking}
                    />
                  `
                )}
              </div>
            </div>
          `;

          return html`
            <div className=${`rooms-split ${filter !== "all" ? "single-side" : ""}`}>
              ${filter !== "non-ac" && acRooms.length > 0
                ? renderColumn("AC Rooms", "❄️", "ac-side", "ac", acRooms)
                : null}
              ${filter !== "ac" && nonAcRooms.length > 0
                ? renderColumn("Non-AC Rooms", "🌿", "nonac-side", "non-ac", nonAcRooms)
                : null}
            </div>
          `;
        })()}
      </div>
    </section>
  `;
}

function GallerySection({ onOpenDetails }) {
  return html`
    <section className="section section-alt" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Photo Tour</span>
          <h2 className="section-title">Explore Our Room Photos</h2>
          <p className="section-subtitle">
            Take a closer look inside our AC and Non-AC rooms. Click any photo to view details or book.
          </p>
        </div>

        <div className="gallery-grid">
          ${GALLERY_PHOTOS.map(
            (item, idx) => html`
              <div
                key=${`${item.roomId}-${idx}`}
                className="gallery-card"
                onClick=${() => onOpenDetails(item.roomId)}
              >
                <img src=${item.image} alt=${item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <div>
                    <h4>${item.title}</h4>
                    <span>${item.subtitle}</span>
                  </div>
                  <span className=${`type-badge ${item.category === "ac" ? "ac" : "non-ac"}`}>
                    ${item.categoryLabel}
                  </span>
                </div>
              </div>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function CompareSection({ onQuickFilter }) {
  return html`
    <section className="section" id="compare">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Side-by-Side Guide</span>
          <h2 className="section-title">AC Rooms vs Non-AC Rooms</h2>
          <p className="section-subtitle">
            Every room at SK Rooms meets our strict cleanliness and safety standards. Pick the climate setup that fits your budget.
          </p>
        </div>

        <div className="compare-grid">
          <article className="compare-card ac-theme">
            <div className="compare-header">
              <h3>AC Rooms</h3>
              <span className="compare-price">₹1,499 – ₹2,999 / night</span>
            </div>
            <p>
              Ideal for warm days, business travelers, and families seeking silent split air-conditioning and extra indoor comfort.
            </p>
            <ul className="compare-list">
              <li><span className="check-dot ac">✓</span> Whisper-quiet Inverter Split AC</li>
              <li><span className="check-dot ac">✓</span> Smart LED TV & High-Speed Wi-Fi</li>
              <li><span className="check-dot ac">✓</span> 24/7 Hot & Cold Attached Bathroom</li>
              <li><span className="check-dot ac">✓</span> Mini-fridge & Electric Kettle (Deluxe/Suite)</li>
              <li><span className="check-dot ac">✓</span> Complimentary Morning Tea & Toiletries</li>
            </ul>
            <a href="#rooms" className="btn btn-primary" onClick=${() => onQuickFilter("ac")}>
              View AC Rooms
            </a>
          </article>

          <article className="compare-card nonac-theme">
            <div className="compare-header">
              <h3>Non-AC Rooms</h3>
              <span className="compare-price">₹799 – ₹1,499 / night</span>
            </div>
            <p>
              Great value for solo travelers, students, and short stays featuring high-speed ceiling fans and airy cross-ventilated windows.
            </p>
            <ul className="compare-list">
              <li><span className="check-dot non-ac">✓</span> High-Speed Ceiling Fan & Mosquito-Mesh Windows</li>
              <li><span className="check-dot non-ac">✓</span> Free High-Speed Wi-Fi & Study Desk</li>
              <li><span className="check-dot non-ac">✓</span> Clean Attached Bathroom with Hot Water</li>
              <li><span className="check-dot non-ac">✓</span> Fresh Sanitized Linens & Daily Housekeeping</li>
              <li><span className="check-dot non-ac">✓</span> Uninterrupted Inverter Power Backup</li>
            </ul>
            <a href="#rooms" className="btn btn-emerald" onClick=${() => onQuickFilter("non-ac")}>
              View Non-AC Rooms
            </a>
          </article>
        </div>
      </div>
    </section>
  `;
}

function FacilitiesSection() {
  return html`
    <section className="section section-alt" id="facilities">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Why Stay With Us</span>
          <h2 className="section-title">Included Property Facilities</h2>
          <p className="section-subtitle">
            Thoughtful essentials available for both AC and Non-AC guests throughout your stay.
          </p>
        </div>

        <div className="facilities-grid">
          <div className="facility-card">
            <div className="facility-icon">📶</div>
            <h3>Free High-Speed Wi-Fi</h3>
            <p>Reliable fiber internet across all floors for work calls and streaming.</p>
          </div>
          <div className="facility-card">
            <div className="facility-icon">⚡</div>
            <h3>24/7 Power Backup</h3>
            <p>Automatic generator and inverter support so lights, fans, and AC stay steady.</p>
          </div>
          <div className="facility-card">
            <div className="facility-icon">🚗</div>
            <h3>Free Safe Parking</h3>
            <p>Dedicated two-wheeler and car parking with 24-hour CCTV surveillance.</p>
          </div>
          <div className="facility-card">
            <div className="facility-icon">🧼</div>
            <h3>Daily Housekeeping</h3>
            <p>Freshly laundered towels, sanitized bathrooms, and spotless room upkeep.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function LocationSection() {
  const [selectedPlace, setSelectedPlace] = useState(ASR_LANDMARKS[0]);
  const encodedQuery = encodeURIComponent(selectedPlace.mapQuery);
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return html`
    <section className="section" id="location">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Alluri Sitharama Raju (ASR) District</span>
          <h2 className="section-title">Location & Surrounding Places</h2>
          <p className="section-subtitle">
            Located in Paderu, ASR District, Andhra Pradesh — close to Araku Valley, Lambasinghi, Vanajangi Hills, and Borra Caves.
          </p>
        </div>

        <div className="location-grid">
          <div className="landmarks-card">
            <h3>Nearby Attractions in ASR District</h3>
            <p className="landmarks-sub">
              Click any place below to preview its location on the map.
            </p>

            <div className="landmarks-list">
              ${ASR_LANDMARKS.map(
                (place) => html`
                  <button
                    key=${place.id}
                    type="button"
                    className=${`landmark-item ${selectedPlace.id === place.id ? "active" : ""}`}
                    onClick=${() => setSelectedPlace(place)}
                  >
                    <div className="landmark-top">
                      <strong>📍 ${place.name}</strong>
                      <span className="distance-pill">${place.distance}</span>
                    </div>
                    <span className="landmark-note">${place.note}</span>
                  </button>
                `
              )}
            </div>
          </div>

          <div className="map-card">
            <div className="map-card-head">
              <div>
                <h3>Map Location</h3>
                <p>${selectedPlace.name}</p>
              </div>
              <a
                href=${externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Open Google Maps
              </a>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title=${`Map of ${selectedPlace.name}`}
                src=${embedUrl}
                className="map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function ContactSection({ onNotify }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const sender = name.trim();
    const senderPhone = phone.trim();
    const msgText = message.trim();

    sendBackgroundEmail({
      _subject: `SK Rooms Inquiry from ${sender}`,
      name: sender,
      phone: senderPhone,
      message: msgText
    });

    apiRequest("/api/inquiries", {
      method: "POST",
      body: JSON.stringify({ name: sender, phone: senderPhone, message: msgText })
    }).catch(() => {});

    const whatsappText = `Hello SK Rooms,\nNew Inquiry from ${sender} (${senderPhone}):\n${msgText}`;
    window.open(getWhatsAppUrl(whatsappText), "_blank", "noopener,noreferrer");

    setName("");
    setPhone("");
    setMessage("");
    onNotify(`Thank you, ${sender}! Opening WhatsApp & sending inquiry to SK Rooms.`);
  };

  return html`
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact SK Rooms</h2>
          <p className="section-subtitle">
            Planning a group booking, early check-in, or extended stay? Send us a quick message.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 style=${{ fontFamily: "'Playfair Display', serif", color: "#ffffff", fontSize: "1.4rem" }}>
              Front Desk & Location
            </h3>
            <p style=${{ color: "var(--text-muted)", fontSize: "0.92rem", marginTop: "6px" }}>
              Walk-ins are welcome 24 hours a day. Advance booking is recommended on weekends.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <strong>Address</strong>
                <span>No. 42, Main Bazaar Road, Near Central Bus Stand, Paderu, ASR District, AP 531024</span>
              </div>
              <div className="contact-item">
                <strong>Phone / WhatsApp</strong>
                <span>6281324877</span>
              </div>
              <div className="contact-item">
                <strong>Email</strong>
                <span>thangulasiva84@gmail.com</span>
              </div>
              <div className="contact-item">
                <strong>Check-in / Check-out</strong>
                <span>Check-in: 12:00 PM • Check-out: 11:00 AM</span>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <form className="quick-form" onSubmit=${handleSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contactName">Your Name</label>
                  <input
                    type="text"
                    id="contactName"
                    placeholder="e.g. Karthik R."
                    required
                    value=${name}
                    onChange=${(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contactPhone">Phone Number</label>
                  <input
                    type="tel"
                    id="contactPhone"
                    placeholder="e.g. 9876543210"
                    required
                    value=${phone}
                    onChange=${(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="contactMessage">Inquiry Details</label>
                <textarea
                  id="contactMessage"
                  rows="4"
                  placeholder="Ask about AC/Non-AC availability, group rates, or early check-in..."
                  required
                  value=${message}
                  onChange=${(e) => setMessage(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-accent">Send Inquiry via WhatsApp</button>
              <div className="notify-actions">
                <a
                  href=${getWhatsAppUrl(`Hello SK Rooms, I would like to inquire about AC/Non-AC rooms.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  💬 Chat on WhatsApp
                </a>
                <a
                  href=${getEmailUrl("SK Rooms Room Inquiry", "Hello SK Rooms,\nI would like to inquire about room availability.")}
                  className="btn btn-outline"
                >
                  ✉️ Email Us
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

function DetailsModal({ room, onClose, onBook }) {
  const [activePhoto, setActivePhoto] = useState("");

  useEffect(() => {
    if (room) setActivePhoto(room.image);
  }, [room]);

  if (!room) return null;
  const badgeClass = room.category === "ac" ? "ac" : "non-ac";
  const photos = room.photos || [room.image];

  return html`
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="detailsModalTitle">
        <div className="modal-header">
          <h3 id="detailsModalTitle">${room.name} (Room ${room.roomNumber})</h3>
          <button type="button" className="close-btn" aria-label="Close" onClick=${onClose}>✕</button>
        </div>
        <div className="modal-body">
          <img src=${activePhoto || room.image} alt=${room.name} className="details-image" />
          <div className="modal-photo-thumbs">
            ${photos.map(
              (photoUrl, idx) => html`
                <button
                  key=${`detail-thumb-${idx}`}
                  type="button"
                  className=${`thumb-btn ${(activePhoto || room.image) === photoUrl ? "active" : ""}`}
                  onClick=${() => setActivePhoto(photoUrl)}
                >
                  <img src=${photoUrl} alt=${`${room.name} photo ${idx + 1}`} />
                </button>
              `
            )}
          </div>
          <div style=${{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <span className=${`type-badge ${badgeClass}`}>${room.categoryLabel}</span>
            <strong style=${{ fontSize: "1.3rem", color: "var(--primary)" }}>
              ${formatINR(room.pricePerNight)} / night
            </strong>
          </div>
          <p style=${{ color: "var(--text-muted)", marginBottom: "14px" }}>${room.description}</p>
          <div className="room-meta" style=${{ marginBottom: "16px" }}>
            <span>🛏️ ${room.bedType}</span>
            <span>👥 Max ${room.maxGuests} Guests</span>
            <span>📐 ${room.sizeSqFt} sq.ft</span>
          </div>
          <h4 style=${{ fontSize: "0.92rem", color: "#ffffff", marginBottom: "8px" }}>
            Room Amenities
          </h4>
          <div className="amenity-list" style=${{ marginBottom: "20px" }}>
            ${room.amenities.map(
              (item) => html`<span key=${item} className="amenity-chip">${item}</span>`
            )}
          </div>
          <button type="button" className="btn btn-accent" style=${{ width: "100%" }} onClick=${() => onBook(room.id)}>
            Proceed to Book This Room
          </button>
        </div>
      </div>
    </div>
  `;
}

function BookingModal({ room, currentUser, defaultCheckIn, defaultCheckOut, onClose, onConfirm }) {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [requests, setRequests] = useState("");
  const [paymentMode, setPaymentMode] = useState("UPI / GPay / PhonePe");
  const [notifyVia, setNotifyVia] = useState("whatsapp");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [activePhoto, setActivePhoto] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (room) {
      setGuests(Math.min(2, room.maxGuests));
      setCheckIn(defaultCheckIn);
      setCheckOut(defaultCheckOut);
      setActivePhoto(room.image);
      setConfirmedBooking(null);
      setError("");
      if (currentUser) {
        setGuestName(currentUser.name || "");
        setGuestPhone(currentUser.phone || "");
        setGuestEmail(currentUser.email || "");
      }
    }
  }, [room, currentUser, defaultCheckIn, defaultCheckOut]);

  const pricing = useMemo(() => {
    if (!room) return { nights: 0, subtotal: 0, tax: 0, total: 0 };
    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) return { nights: 0, subtotal: 0, tax: 0, total: 0 };
    const subtotal = room.pricePerNight * nights;
    const tax = Math.round(subtotal * GST_RATE);
    return { nights, subtotal, tax, total: subtotal + tax };
  }, [room, checkIn, checkOut]);

  if (!room) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (pricing.nights <= 0) {
      setError("Please choose a check-out date after the check-in date.");
      return;
    }

    const phoneClean = guestPhone.replace(/\D/g, "");
    if (phoneClean.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const bookingPayload = {
      roomId: room.id,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim(),
      guests: Number(guests),
      checkIn,
      checkOut,
      paymentMode,
      requests: requests.trim()
    };

    let newBooking = null;
    try {
      const apiRes = await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify(bookingPayload)
      });
      if (apiRes && apiRes.booking) {
        newBooking = apiRes.booking;
      }
    } catch (err) {
      if (!err.message.includes("Failed to fetch")) {
        setError(err.message);
        return;
      }
    }

    if (!newBooking) {
      newBooking = {
        bookingId: `SKR-${Math.floor(1000 + Math.random() * 9000)}`,
        roomId: room.id,
        roomName: `${room.name} (Room ${room.roomNumber})`,
        category: room.category,
        categoryLabel: room.categoryLabel,
        ...bookingPayload,
        nights: pricing.nights,
        total: pricing.total,
        statusStep: 1,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
    }

    const msgText = buildBookingMessage(newBooking);

    sendBackgroundEmail({
      _subject: `New SK Rooms Booking: ${newBooking.bookingId} - ${newBooking.roomName}`,
      bookingId: newBooking.bookingId,
      room: newBooking.roomName,
      category: newBooking.categoryLabel,
      guestName: newBooking.guestName,
      phone: newBooking.guestPhone,
      email: newBooking.guestEmail,
      guests: newBooking.guests,
      checkIn: newBooking.checkIn,
      checkOut: newBooking.checkOut,
      nights: newBooking.nights,
      totalPayable: formatINR(newBooking.total),
      specialRequests: newBooking.requests || "None"
    });

    if (notifyVia === "whatsapp") {
      window.open(getWhatsAppUrl(msgText), "_blank", "noopener,noreferrer");
    } else if (notifyVia === "email") {
      window.location.href = getEmailUrl(
        `Room Booking ${newBooking.bookingId} - ${newBooking.roomName}`,
        msgText
      );
    }

    onConfirm(newBooking);
    setConfirmedBooking(newBooking);
  };

  return html`
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle">
        <div className="modal-header">
          <h3 id="bookingModalTitle">
            ${confirmedBooking ? "Booking Confirmed!" : "Book Your Room"}
          </h3>
          <button type="button" className="close-btn" aria-label="Close" onClick=${onClose}>✕</button>
        </div>
        <div className="modal-body">
          ${confirmedBooking
            ? html`
                <div className="confirm-box">
                  <span className="confirm-badge">✓ Reservation Saved</span>
                  <h4>Booking ID: ${confirmedBooking.bookingId}</h4>
                  <p>
                    ${confirmedBooking.roomName} • ${confirmedBooking.checkIn} to{" "}
                    ${confirmedBooking.checkOut} (${confirmedBooking.nights}{" "}
                    ${confirmedBooking.nights === 1 ? "night" : "nights"})
                  </p>
                  <p style=${{ fontWeight: 800, color: "#ffffff", marginTop: "6px" }}>
                    Total: ${formatINR(confirmedBooking.total)}
                  </p>
                </div>

                <p style=${{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "12px" }}>
                  Send this booking message directly to SK Rooms on WhatsApp or Email:
                </p>

                <div className="notify-actions" style=${{ marginBottom: "10px" }}>
                  <a
                    href=${getWhatsAppUrl(buildBookingMessage(confirmedBooking))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    💬 Send on WhatsApp (6281324877)
                  </a>
                  <a
                    href=${getEmailUrl(
                      `Room Booking ${confirmedBooking.bookingId} - ${confirmedBooking.roomName}`,
                      buildBookingMessage(confirmedBooking)
                    )}
                    className="btn btn-primary"
                  >
                    ✉️ Send via Email
                  </a>
                </div>

                <button type="button" className="btn btn-outline" style=${{ width: "100%" }} onClick=${onClose}>
                  Done
                </button>
              `
            : html`
                <div className="booking-photo-preview">
                  <img src=${activePhoto || room.image} alt=${room.name} className="booking-preview-main" />
                  <div className="modal-photo-thumbs">
                    ${(room.photos || [room.image]).map(
                      (photoUrl, idx) => html`
                        <button
                          key=${`book-thumb-${idx}`}
                          type="button"
                          className=${`thumb-btn ${(activePhoto || room.image) === photoUrl ? "active" : ""}`}
                          onClick=${() => setActivePhoto(photoUrl)}
                        >
                          <img src=${photoUrl} alt=${`${room.name} photo ${idx + 1}`} />
                        </button>
                      `
                    )}
                  </div>
                </div>
                <form className="quick-form" onSubmit=${handleSubmit}>
            <div className="field">
              <label htmlFor="bookingRoomName">Selected Room</label>
              <input
                type="text"
                id="bookingRoomName"
                readOnly
                style=${{ background: "#18181d", color: "#ffffff", fontWeight: 700 }}
                value=${`${room.name} (${room.categoryLabel} • ${formatINR(room.pricePerNight)}/night)`}
              />
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="guestName">Full Name</label>
                <input
                  type="text"
                  id="guestName"
                  placeholder="Enter your full name"
                  required
                  value=${guestName}
                  onChange=${(e) => setGuestName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="guestPhone">Mobile Number</label>
                <input
                  type="tel"
                  id="guestPhone"
                  placeholder="10-digit phone number"
                  required
                  value=${guestPhone}
                  onChange=${(e) => setGuestPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="guestEmail">Email Address</label>
                <input
                  type="email"
                  id="guestEmail"
                  placeholder="you@example.com"
                  required
                  value=${guestEmail}
                  onChange=${(e) => setGuestEmail(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="bookingGuests">Number of Guests</label>
                <select
                  id="bookingGuests"
                  value=${guests}
                  onChange=${(e) => setGuests(Number(e.target.value))}
                >
                  ${Array.from({ length: room.maxGuests }, (_, idx) => {
                    const count = idx + 1;
                    return html`
                      <option key=${count} value=${count}>
                        ${count} ${count === 1 ? "Guest" : "Guests"}
                      </option>
                    `;
                  })}
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="bookingCheckIn">Check-in Date</label>
                <input
                  type="date"
                  id="bookingCheckIn"
                  min=${defaultCheckIn}
                  required
                  value=${checkIn}
                  onChange=${(e) => setCheckIn(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="bookingCheckOut">Check-out Date</label>
                <input
                  type="date"
                  id="bookingCheckOut"
                  min=${defaultCheckOut}
                  required
                  value=${checkOut}
                  onChange=${(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="guestRequests">Special Requests (Optional)</label>
              <input
                type="text"
                id="guestRequests"
                placeholder="Early check-in, extra pillow, ground floor..."
                value=${requests}
                onChange=${(e) => setRequests(e.target.value)}
              />
            </div>

            <div className="price-summary">
              <div className="summary-line">
                <span>
                  ${pricing.nights > 0
                    ? `${formatINR(room.pricePerNight)} × ${pricing.nights} ${pricing.nights === 1 ? "night" : "nights"}`
                    : "Select valid check-out date"}
                </span>
                <strong>${formatINR(pricing.subtotal)}</strong>
              </div>
              <div className="summary-line">
                <span>GST (12%)</span>
                <span>${formatINR(pricing.tax)}</span>
              </div>
              <div className="summary-line total">
                <span>Total Payable</span>
                <span>${formatINR(pricing.total)}</span>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="paymentMode">Online Payment Mode</label>
                <select
                  id="paymentMode"
                  value=${paymentMode}
                  onChange=${(e) => setPaymentMode(e.target.value)}
                >
                  <option value="UPI / GPay / PhonePe">UPI / GPay / PhonePe</option>
                  <option value="Debit / Credit Card">Debit / Credit Card</option>
                  <option value="Pay at Hotel Desk">Pay at Hotel Desk</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="notifyVia">Send Booking Message Via</label>
                <select
                  id="notifyVia"
                  value=${notifyVia}
                  onChange=${(e) => setNotifyVia(e.target.value)}
                >
                  <option value="whatsapp">WhatsApp (6281324877)</option>
                  <option value="email">Email (thangulasiva84@gmail.com)</option>
                </select>
              </div>
            </div>

            <p className="form-error">${error}</p>

            <button type="submit" className="btn btn-accent" style=${{ width: "100%" }}>
              Confirm Booking & Send Message
            </button>
          </form>
        `}
        </div>
      </div>
    </div>
  `;
}

function MyBookingsModal({ isOpen, bookings, onClose, onCancelBooking }) {
  if (!isOpen) return null;

  return html`
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="myBookingsTitle">
        <div className="modal-header">
          <h3 id="myBookingsTitle">My Bookings</h3>
          <button type="button" className="close-btn" aria-label="Close" onClick=${onClose}>✕</button>
        </div>
        <div className="modal-body">
          ${bookings.length === 0
            ? html`
                <div style=${{ textAlign: "center", padding: "24px 8px", color: "var(--text-muted)" }}>
                  <p style=${{ marginBottom: "14px" }}>You haven't booked any rooms yet.</p>
                  <a href="#rooms" className="btn btn-accent" onClick=${onClose}>
                    Browse AC & Non-AC Rooms
                  </a>
                </div>
              `
            : html`
                <div className="booking-list">
                  ${bookings.map(
                    (booking) => html`
                      <div key=${booking.bookingId} className="booking-item">
                        <div className="booking-item-head">
                          <div>
                            <span className="booking-id">Booking ID: ${booking.bookingId}</span>
                            <h4 style=${{ color: "#ffffff", marginTop: "2px" }}>
                              ${booking.roomName}
                            </h4>
                          </div>
                          <span className=${`type-badge ${booking.category === "ac" ? "ac" : "non-ac"}`}>
                            ${booking.categoryLabel}
                          </span>
                        </div>
                        <div className="booking-details-text">
                          <span><strong>Guest:</strong> ${booking.guestName} (${booking.guestPhone})</span>
                          <span>
                            <strong>Dates:</strong> ${booking.checkIn} to ${booking.checkOut} (${booking.nights}{" "}
                            ${booking.nights === 1 ? "night" : "nights"})
                          </span>
                          <span>
                            <strong>Guests:</strong> ${booking.guests} • <strong>Total Paid:</strong>{" "}
                            ${formatINR(booking.total)}
                          </span>
                          ${booking.requests
                            ? html`<span><strong>Notes:</strong> ${booking.requests}</span>`
                            : null}
                        </div>
                        <div className="notify-actions">
                          <a
                            href=${getWhatsAppUrl(buildBookingMessage(booking))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp"
                            style=${{ padding: "7px 14px", fontSize: "0.84rem" }}
                          >
                            💬 WhatsApp
                          </a>
                          <a
                            href=${getEmailUrl(
                              `Room Booking ${booking.bookingId} - ${booking.roomName}`,
                              buildBookingMessage(booking)
                            )}
                            className="btn btn-outline"
                            style=${{ padding: "7px 14px", fontSize: "0.84rem" }}
                          >
                            ✉️ Email
                          </a>
                          <button
                            type="button"
                            className="btn btn-danger-outline"
                            onClick=${() => onCancelBooking(booking.bookingId)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    `
                  )}
                </div>
              `}
        </div>
      </div>
    </div>
  `;
}

function AuthModal({ isOpen, users, onClose, onRegisterUser, onLoginUser }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) setError("");
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register") {
      const phoneClean = phone.replace(/\D/g, "");
      if (phoneClean.length < 10) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }
      if (password.length < 4) {
        setError("Password must be at least 4 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      const normalizedEmail = email.trim().toLowerCase();

      try {
        const apiRes = await apiRequest("/api/auth/register", {
          method: "POST",
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            email: normalizedEmail,
            password
          })
        });
        if (apiRes && apiRes.user) {
          onRegisterUser(apiRes.user);
          setName("");
          setPhone("");
          setEmail("");
          setPassword("");
          setConfirmPassword("");
          return;
        }
      } catch (err) {
        if (!err.message.includes("Failed to fetch")) {
          setError(err.message);
          return;
        }
      }

      const exists = users.some(
        (u) => u.email.toLowerCase() === normalizedEmail || u.phone === phone.trim()
      );
      if (exists) {
        setError("An account with this email or mobile number already exists. Please login.");
        return;
      }

      onRegisterUser({
        id: `USR-${Date.now()}`,
        name: name.trim(),
        phone: phone.trim(),
        email: normalizedEmail,
        password
      });
      setName("");
      setPhone("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      return;
    }

    const identifier = email.trim().toLowerCase();
    try {
      const apiRes = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier: email.trim(), password })
      });
      if (apiRes && apiRes.user) {
        onLoginUser(apiRes.user);
        setEmail("");
        setPassword("");
        return;
      }
    } catch (err) {
      if (!err.message.includes("Failed to fetch")) {
        setError(err.message);
        return;
      }
    }

    const matched = users.find(
      (u) =>
        (u.email.toLowerCase() === identifier || u.phone === email.trim()) &&
        u.password === password
    );
    if (!matched) {
      setError("Invalid email/mobile or password. Please register if you are a new user.");
      return;
    }

    onLoginUser(matched);
    setEmail("");
    setPassword("");
  };

  return html`
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <div className="modal-header">
          <h3 id="authModalTitle">${mode === "login" ? "Guest Login" : "Guest Registration"}</h3>
          <button type="button" className="close-btn" aria-label="Close" onClick=${onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="auth-tabs">
            <button
              type="button"
              className=${`tab-btn ${mode === "login" ? "active" : ""}`}
              onClick=${() => setMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className=${`tab-btn ${mode === "register" ? "active" : ""}`}
              onClick=${() => setMode("register")}
            >
              Register
            </button>
          </div>

          <form className="quick-form" onSubmit=${handleSubmit}>
            ${mode === "register"
              ? html`
                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="authName">Full Name</label>
                      <input
                        type="text"
                        id="authName"
                        placeholder="Your full name"
                        required
                        value=${name}
                        onChange=${(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="authPhone">Mobile Number</label>
                      <input
                        type="tel"
                        id="authPhone"
                        placeholder="10-digit number"
                        required
                        value=${phone}
                        onChange=${(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                `
              : null}

            <div className="field">
              <label htmlFor="authEmail">
                ${mode === "login" ? "Email or Mobile Number" : "Email Address"}
              </label>
              <input
                type=${mode === "login" ? "text" : "email"}
                id="authEmail"
                placeholder=${mode === "login" ? "Enter email or mobile number" : "you@example.com"}
                required
                value=${email}
                onChange=${(e) => setEmail(e.target.value)}
              />
            </div>

            <div className=${mode === "register" ? "form-row-2" : ""}>
              <div className="field">
                <label htmlFor="authPassword">Password</label>
                <input
                  type="password"
                  id="authPassword"
                  placeholder="Enter password"
                  required
                  value=${password}
                  onChange=${(e) => setPassword(e.target.value)}
                />
              </div>
              ${mode === "register"
                ? html`
                    <div className="field">
                      <label htmlFor="authConfirm">Confirm Password</label>
                      <input
                        type="password"
                        id="authConfirm"
                        placeholder="Re-enter password"
                        required
                        value=${confirmPassword}
                        onChange=${(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  `
                : null}
            </div>

            <p className="form-error">${error}</p>

            <button type="submit" className="btn btn-accent" style=${{ width: "100%" }}>
              ${mode === "login" ? "Login to SK Rooms" : "Create Account & Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}

function buildOfflineChatReply(rawMessage, bookings, currentUser) {
  const q = String(rawMessage || "").trim().toLowerCase();
  const bookedIds = new Set((bookings || []).map((b) => b.roomId));
  const availableRooms = ROOMS.filter((r) => !bookedIds.has(r.id));
  const acRooms = ROOMS.filter((r) => r.category === "ac");
  const nonAcRooms = ROOMS.filter((r) => r.category === "non-ac");

  if (/^(hi|hello|hey|namaste|hii+|good\s*(morning|afternoon|evening))\b/.test(q)) {
    return {
      reply: `${currentUser ? `Hello ${currentUser.name}! ` : "Hello! "}Welcome to SK Rooms in Paderu, ASR District. ${availableRooms.length}/${ROOMS.length} rooms are open right now. Ask me about AC/Non-AC rooms, tariffs, ASR spots, or booking!`,
      action: null,
      quickReplies: ["AC Rooms", "Non-AC Budget", "ASR Location", "Contact Owner"]
    };
  }
  if (/(non[\s-]*ac|budget|cheap|low price|799|104|106|108|205)/.test(q)) {
    const freeNonAc = nonAcRooms.find((r) => !bookedIds.has(r.id)) || nonAcRooms[0];
    return {
      reply: `Non-AC Rooms start at ₹799/night with ceiling fan, ventilation & Wi-Fi:\n${nonAcRooms
        .map((r) => `• Room ${r.roomNumber} (${r.name}): ₹${r.pricePerNight}/night`)
        .join("\n")}`,
      action: { type: "filter", value: "non-ac", label: "Explore Non-AC Rooms", roomId: freeNonAc.id },
      quickReplies: ["Book Budget ₹799", "AC Rooms", "Facilities"]
    };
  }
  if (/(\bac\b|air\s*condition|deluxe|suite|lounge|101|202|204|301)/.test(q)) {
    const freeAc = acRooms.find((r) => !bookedIds.has(r.id)) || acRooms[0];
    return {
      reply: `AC Rooms feature inverter cooling & hot water starting at ₹1,499/night:\n${acRooms
        .map((r) => `• Room ${r.roomNumber} (${r.name}): ₹${r.pricePerNight}/night`)
        .join("\n")}`,
      action: { type: "filter", value: "ac", label: "Explore AC Rooms", roomId: freeAc.id },
      quickReplies: ["Book Standard AC", "Family Rooms", "Check Prices"]
    };
  }
  if (/(family|3\s*guest|4\s*guest|three|four|group|big room)/.test(q)) {
    return {
      reply: "Top picks for 3–4 guests or families:\n• Room 205 Family Non-AC Twin — ₹1,499/night\n• Room 202 Deluxe AC Double — ₹2,199/night\n• Room 301 Executive AC Suite — ₹2,999/night",
      action: { type: "book", roomId: "ac-suite", label: "Book Family Suite (301)" },
      quickReplies: ["Non-AC Budget", "Check Prices", "Facilities"]
    };
  }
  if (/(where|location|address|map|asr|paderu|araku|lambasing|vanajangi|borra|chaparai|distance)/.test(q)) {
    return {
      reply: "Located at Main Bazaar Road, Paderu (ASR District HQ). Nearby: Vanajangi (12 km), Lambasinghi (38 km), Araku Valley (42 km), Chaparai (52 km), Borra Caves (58 km).",
      action: { type: "scroll", target: "#location", label: "View ASR District Map" },
      quickReplies: ["AC Rooms", "Non-AC Budget", "Contact Owner"]
    };
  }
  if (/(contact|phone|call|number|whatsapp|email|owner|help|support)/.test(q)) {
    return {
      reply: "Reach SK Rooms directly:\n• Phone / WhatsApp: +91 6281324877\n• Email: thangulasiva84@gmail.com",
      action: { type: "whatsapp", label: "Chat on WhatsApp" },
      quickReplies: ["AC Rooms", "Non-AC Budget", "ASR Location"]
    };
  }
  const suggested = availableRooms[0] || ROOMS[0];
  return {
    reply: `${availableRooms.length}/${ROOMS.length} rooms are ready in Paderu, ASR District (₹799 – ₹2,999/night). Ask about AC rooms, Non-AC rooms, family stays, or nearby places!`,
    action: { type: "book", roomId: suggested.id, label: `Book ${suggested.name}` },
    quickReplies: ["AC Rooms", "Non-AC Budget", "Family Rooms", "ASR Location"]
  };
}

function sanitizeSpeechText(text) {
  return String(text || "")
    .replace(/₹\s*(\d[\d,]*)/g, "$1 rupees")
    .replace(/[•|]/g, ", ")
    .replace(/\[Available\]/g, "Available")
    .replace(/\[Booked\]/g, "Booked")
    .replace(/\n+/g, ". ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function ChatWidget({
  isOpen,
  onToggle,
  onClose,
  currentUser,
  bookings,
  onFilterAndScroll,
  onOpenBooking,
  onOpenBookings
}) {
  const initialGreeting = useMemo(
    () => ({
      id: "bot-welcome",
      sender: "bot",
      text: `Namaste${currentUser ? ` ${currentUser.name}` : ""}! I'm the SK Rooms Assistant. Tap the mic to speak or ask me about AC & Non-AC rooms, tariffs, or quick booking!`,
      quickReplies: ["AC Rooms", "Non-AC Budget", "Family Rooms", "ASR Location", "Contact Owner"],
      action: null,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }),
    []
  );

  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const SpeechRecApi =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition || null
      : null;

  const [messages, setMessages] = useState([initialGreeting]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");
  const messagesEndRef = React.useRef(null);
  const recognitionRef = React.useRef(null);
  const sendMessageRef = React.useRef(null);

  const stopSpeaking = React.useCallback(() => {
    if (ttsSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore TTS cancel errors
      }
    }
    setSpeakingId(null);
  }, [ttsSupported]);

  const speakMessage = React.useCallback(
    (msgId, text) => {
      if (!ttsSupported || !text) return;
      stopSpeaking();
      try {
        const clean = sanitizeSpeechText(text);
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "en-IN";
        utterance.rate = 1;
        utterance.pitch = 1;

        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-in")) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onstart = () => setSpeakingId(msgId);
        utterance.onend = () => setSpeakingId((cur) => (cur === msgId ? null : cur));
        utterance.onerror = () => setSpeakingId((cur) => (cur === msgId ? null : cur));

        setSpeakingId(msgId);
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeakingId(null);
      }
    },
    [ttsSupported, stopSpeaking]
  );

  const stopListening = React.useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setVoiceNote("");
  }, []);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      stopListening();
    }
  }, [isOpen, stopSpeaking, stopListening]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, sending]);

  const handleAction = (action) => {
    if (!action) return;
    if (action.type === "filter") {
      onFilterAndScroll(action.value);
      if (window.innerWidth <= 768) onClose();
    } else if (action.type === "book" && action.roomId) {
      onOpenBooking(action.roomId);
    } else if (action.type === "bookings") {
      onOpenBookings();
    } else if (action.type === "scroll" && action.target) {
      const el = document.querySelector(action.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      if (window.innerWidth <= 768) onClose();
    } else if (action.type === "whatsapp") {
      window.open(getWhatsAppUrl("Hello SK Rooms, I have a question about booking a room."), "_blank", "noopener,noreferrer");
    }
  };

  const sendMessage = async (textOverride, forceSpeak = false) => {
    const trimmed = String(textOverride ?? input).trim();
    if (!trimmed || sending) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: nowTime
    };

    setMessages((prev) => [...prev, userMsg]);
    if (textOverride === undefined) setInput("");

    if (trimmed.toLowerCase() === "my bookings") {
      const replyId = `bot-${Date.now()}`;
      const replyText =
        bookings.length > 0
          ? `You have ${bookings.length} booking(s). Latest: ${bookings[0].bookingId} (${bookings[0].roomName}).`
          : "You don't have any active bookings yet. Would you like to browse AC or Non-AC rooms?";
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          sender: "bot",
          text: replyText,
          action:
            bookings.length > 0
              ? { type: "bookings", label: "Open My Bookings" }
              : { type: "filter", value: "all", label: "Browse All Rooms" },
          quickReplies: ["AC Rooms", "Non-AC Budget", "ASR Location"],
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
      if (autoSpeak || forceSpeak) speakMessage(replyId, replyText);
      return;
    }

    if (trimmed.toLowerCase() === "book budget ₹799") {
      onOpenBooking("nonac-budget");
      return;
    }
    if (trimmed.toLowerCase() === "book standard ac") {
      onOpenBooking("ac-standard");
      return;
    }
    if (trimmed.toLowerCase() === "book executive suite" || trimmed.toLowerCase() === "book room 301 (ac)") {
      onOpenBooking("ac-suite");
      return;
    }
    if (trimmed.toLowerCase() === "book room 205 (non-ac)") {
      onOpenBooking("nonac-family");
      return;
    }

    setSending(true);
    let botData = null;

    try {
      const apiRes = await apiRequest("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          message: trimmed,
          userName: currentUser ? currentUser.name : ""
        })
      });
      if (apiRes && apiRes.reply) {
        botData = apiRes;
      }
    } catch {
      // Fallback to local helper when offline
    }

    if (!botData) {
      botData = buildOfflineChatReply(trimmed, bookings, currentUser);
    }

    const botMsgId = `bot-${Date.now()}`;
    setSending(false);
    setMessages((prev) => [
      ...prev,
      {
        id: botMsgId,
        sender: "bot",
        text: botData.reply,
        action: botData.action || null,
        quickReplies: Array.isArray(botData.quickReplies) ? botData.quickReplies : [],
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
    if (autoSpeak || forceSpeak) {
      speakMessage(botMsgId, botData.reply);
    }
  };

  sendMessageRef.current = sendMessage;

  const handleToggleMic = () => {
    if (!SpeechRecApi) {
      setVoiceNote("Voice input works best in Chrome / Edge / Android Chrome.");
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }

    stopSpeaking();
    setVoiceNote("Listening... speak now");

    try {
      const recognition = new SpeechRecApi();
      recognition.lang = "en-IN";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      let latestFinal = "";

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceNote("🎙️ Listening... say your question");
      };

      recognition.onresult = (event) => {
        let interim = "";
        let finalChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += transcript;
          } else {
            interim += transcript;
          }
        }
        if (finalChunk) {
          latestFinal = `${latestFinal} ${finalChunk}`.trim();
          setInput(latestFinal);
        } else if (interim) {
          setInput(`${latestFinal} ${interim}`.trim());
        }
      };

      recognition.onerror = (event) => {
        const msg =
          event.error === "not-allowed"
            ? "Microphone permission denied. Please allow mic access."
            : event.error === "no-speech"
            ? "No speech heard. Tap mic and try again."
            : "Could not capture voice. Try again.";
        setVoiceNote(msg);
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
        if (latestFinal.trim() && sendMessageRef.current) {
          setVoiceNote("");
          setInput("");
          sendMessageRef.current(latestFinal.trim(), true);
        } else {
          setTimeout(() => setVoiceNote(""), 2500);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNote("Unable to start voice recognition.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleReset = () => {
    stopSpeaking();
    stopListening();
    setMessages([initialGreeting]);
  };

  return html`
    <div className="chatbot-root">
      ${isOpen
        ? html`
            <section className="chatbot-panel" role="dialog" aria-label="SK Rooms Chat Assistant">
              <div className="chatbot-header">
                <div className="chatbot-title-wrap">
                  <div className="chatbot-avatar">🤖</div>
                  <div>
                    <strong>SK Rooms Assistant</strong>
                    <span className="chatbot-status">
                      <em className="chatbot-online-dot"></em>
                      Voice & Text • AC / Non-AC Help
                    </span>
                  </div>
                </div>
                <div className="chatbot-head-actions">
                  ${ttsSupported
                    ? html`
                        <button
                          type="button"
                          className=${`chatbot-icon-btn ${autoSpeak ? "active" : ""}`}
                          onClick=${() => {
                            if (autoSpeak) stopSpeaking();
                            setAutoSpeak((prev) => !prev);
                          }}
                          title=${autoSpeak ? "Mute auto voice replies" : "Enable auto voice replies"}
                          aria-label=${autoSpeak ? "Mute voice replies" : "Unmute voice replies"}
                        >
                          ${autoSpeak ? "🔊" : "🔇"}
                        </button>
                      `
                    : null}
                  <button type="button" className="chatbot-icon-btn" onClick=${handleReset} title="Reset chat">
                    ↺
                  </button>
                  <button type="button" className="chatbot-icon-btn" onClick=${onClose} aria-label="Close chat">
                    ✕
                  </button>
                </div>
              </div>

              ${voiceNote
                ? html`
                    <div className=${`chatbot-voice-banner ${isListening ? "listening" : ""}`}>
                      <span>${voiceNote}</span>
                      ${isListening
                        ? html`
                            <button type="button" className="chatbot-stop-voice" onClick=${stopListening}>
                              Stop
                            </button>
                          `
                        : null}
                    </div>
                  `
                : null}

              <div className="chatbot-messages">
                ${messages.map(
                  (msg) => html`
                    <div key=${msg.id} className=${`chat-msg ${msg.sender === "user" ? "chat-msg-user" : "chat-msg-bot"}`}>
                      <div className="chat-bubble">
                        <p className="chat-text">${msg.text}</p>
                        ${msg.action
                          ? html`
                              <button
                                type="button"
                                className="chat-action-btn"
                                onClick=${() => handleAction(msg.action)}
                              >
                                ${msg.action.label} →
                              </button>
                            `
                          : null}
                        <div className="chat-msg-meta">
                          <span className="chat-time">${msg.time}</span>
                          ${msg.sender === "bot" && ttsSupported
                            ? html`
                                <button
                                  type="button"
                                  className=${`chat-speak-btn ${speakingId === msg.id ? "speaking" : ""}`}
                                  onClick=${() => {
                                    if (speakingId === msg.id) {
                                      stopSpeaking();
                                    } else {
                                      speakMessage(msg.id, msg.text);
                                    }
                                  }}
                                >
                                  ${speakingId === msg.id ? "⏹ Stop" : "🔊 Listen"}
                                </button>
                              `
                            : null}
                        </div>
                      </div>
                      ${msg.sender === "bot" && msg.quickReplies && msg.quickReplies.length > 0
                        ? html`
                            <div className="chat-chips">
                              ${msg.quickReplies.map(
                                (chip) => html`
                                  <button
                                    key=${chip}
                                    type="button"
                                    className="chat-chip"
                                    onClick=${() => sendMessage(chip)}
                                  >
                                    ${chip}
                                  </button>
                                `
                              )}
                            </div>
                          `
                        : null}
                    </div>
                  `
                )}
                ${sending
                  ? html`
                      <div className="chat-msg chat-msg-bot">
                        <div className="chat-bubble chat-typing">SK Assistant is typing...</div>
                      </div>
                    `
                  : null}
                <div ref=${messagesEndRef}></div>
              </div>

              <form className="chatbot-input-row" onSubmit=${handleSubmit}>
                <button
                  type="button"
                  className=${`chatbot-mic-btn ${isListening ? "listening" : ""}`}
                  onClick=${handleToggleMic}
                  title=${isListening ? "Stop voice input" : "Speak your question (Speech-to-Text)"}
                  aria-label=${isListening ? "Stop listening" : "Start voice input"}
                >
                  ${isListening ? "🎙️" : "🎤"}
                </button>
                <input
                  type="text"
                  placeholder=${isListening ? "Listening... speak now" : "Type or tap 🎤 to speak..."}
                  value=${input}
                  onChange=${(e) => setInput(e.target.value)}
                  aria-label="Type your message"
                />
                <button type="submit" className="chatbot-send-btn" disabled=${sending || !input.trim()}>
                  Send
                </button>
              </form>
            </section>
          `
        : null}

      <button
        type="button"
        className="chatbot-fab"
        onClick=${onToggle}
        aria-label=${isOpen ? "Close chat assistant" : "Open chat assistant"}
      >
        <span>${isOpen ? "✕" : "💬"}</span>
        <strong>${isOpen ? "Close" : "Chat Help"}</strong>
      </button>
    </div>
  `;
}

function App() {
  const today = useMemo(() => new Date(), []);
  const defaultCheckIn = useMemo(() => formatDateInput(today), [today]);
  const defaultCheckOut = useMemo(() => {
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return formatDateInput(tomorrow);
  }, [today]);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [minGuests, setMinGuests] = useState(1);
  const [maxPrice, setMaxPrice] = useState(0);
  const [sort, setSort] = useState("default");
  const [bookings, setBookings] = useState(loadBookings);
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(loadCurrentUser);
  const [detailsRoomId, setDetailsRoomId] = useState(null);
  const [bookingRoomId, setBookingRoomId] = useState(null);
  const [bookingsModalOpen, setBookingsModalOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    apiRequest("/api/bookings")
      .then((data) => {
        if (data && Array.isArray(data.bookings)) {
          setBookings(data.bookings);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage errors
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(""), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setDetailsRoomId(null);
        setBookingRoomId(null);
        setBookingsModalOpen(false);
        setDashboardOpen(false);
        setAuthModalOpen(false);
        setChatOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredRooms = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = ROOMS.filter((room) => {
      const matchesCategory = filter === "all" || room.category === filter;
      const matchesGuests = room.maxGuests >= minGuests;
      const matchesPrice = maxPrice === 0 || room.pricePerNight <= maxPrice;
      const matchesSearch =
        !query ||
        room.name.toLowerCase().includes(query) ||
        room.categoryLabel.toLowerCase().includes(query) ||
        room.bedType.toLowerCase().includes(query) ||
        room.roomNumber.includes(query) ||
        room.amenities.some((item) => item.toLowerCase().includes(query));
      return matchesCategory && matchesGuests && matchesPrice && matchesSearch;
    });

    if (sort === "price-asc") {
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sort === "price-desc") {
      list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sort === "capacity-desc") {
      list.sort((a, b) => b.maxGuests - a.maxGuests);
    }
    return list;
  }, [filter, search, minGuests, maxPrice, sort]);

  const detailsRoom = useMemo(
    () => ROOMS.find((r) => r.id === detailsRoomId) || null,
    [detailsRoomId]
  );

  const bookingRoom = useMemo(
    () => ROOMS.find((r) => r.id === bookingRoomId) || null,
    [bookingRoomId]
  );

  const handleConfirmBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setToastMessage(`Booking confirmed! ID: ${newBooking.bookingId}`);
  };

  const handleCancelBooking = async (targetId) => {
    try {
      await apiRequest(`/api/bookings/${encodeURIComponent(targetId)}`, { method: "DELETE" });
    } catch {
      // Fallback to local state when running offline/file://
    }
    setBookings((prev) => prev.filter((item) => item.bookingId !== targetId));
    setToastMessage(`Booking ${targetId} cancelled.`);
  };

  const handleRegisterUser = (newUser) => {
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    setAuthModalOpen(false);
    setToastMessage(`Welcome, ${newUser.name}! Account created.`);
  };

  const handleLoginUser = (user) => {
    setCurrentUser(user);
    setAuthModalOpen(false);
    setToastMessage(`Welcome back, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToastMessage("Logged out successfully.");
  };

  return html`
    <${React.Fragment}>
      <${Header}
        bookingCount=${bookings.length}
        currentUser=${currentUser}
        onOpenBookings=${() => setBookingsModalOpen(true)}
        onOpenDashboard=${() => setDashboardOpen(true)}
        onOpenAuth=${() => setAuthModalOpen(true)}
        onLogout=${handleLogout}
      />

      <${Hero}
        onQuickFilter=${setFilter}
        onOpenDetails=${setDetailsRoomId}
      />

      <${RoomsSection}
        filter=${filter}
        onFilterChange=${setFilter}
        search=${search}
        onSearchChange=${setSearch}
        minGuests=${minGuests}
        onMinGuestsChange=${setMinGuests}
        maxPrice=${maxPrice}
        onMaxPriceChange=${setMaxPrice}
        sort=${sort}
        onSortChange=${setSort}
        rooms=${filteredRooms}
        bookings=${bookings}
        onOpenDetails=${setDetailsRoomId}
        onOpenBooking=${setBookingRoomId}
        onResetFilters=${() => {
          setFilter("all");
          setSearch("");
          setMinGuests(1);
          setMaxPrice(0);
          setSort("default");
        }}
      />

      <${GallerySection} onOpenDetails=${setDetailsRoomId} />

      <${CompareSection} onQuickFilter=${setFilter} />

      <${FacilitiesSection} />

      <${LocationSection} />

      <${ContactSection} onNotify=${setToastMessage} />

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>SK Rooms</strong> — Colorful & Comfortable AC & Non-AC Stays
          </div>
          <div>© ${new Date().getFullYear()} SK Rooms. All rights reserved.</div>
        </div>
      </footer>

      <${DetailsModal}
        room=${detailsRoom}
        onClose=${() => setDetailsRoomId(null)}
        onBook=${(roomId) => {
          setDetailsRoomId(null);
          setBookingRoomId(roomId);
        }}
      />

      <${BookingModal}
        room=${bookingRoom}
        currentUser=${currentUser}
        defaultCheckIn=${defaultCheckIn}
        defaultCheckOut=${defaultCheckOut}
        onClose=${() => setBookingRoomId(null)}
        onConfirm=${handleConfirmBooking}
      />

      <${MyBookingsModal}
        isOpen=${bookingsModalOpen}
        bookings=${bookings}
        onClose=${() => setBookingsModalOpen(false)}
        onCancelBooking=${handleCancelBooking}
      />

      <${AuthModal}
        isOpen=${authModalOpen}
        users=${users}
        onClose=${() => setAuthModalOpen(false)}
        onRegisterUser=${handleRegisterUser}
        onLoginUser=${handleLoginUser}
      />

      <${DashboardDrawer}
        isOpen=${dashboardOpen}
        rooms=${ROOMS}
        bookings=${bookings}
        onClose=${() => setDashboardOpen(false)}
        onOpenBooking=${setBookingRoomId}
        onOpenBookings=${() => setBookingsModalOpen(true)}
      />

      <${ChatWidget}
        isOpen=${chatOpen}
        onToggle=${() => setChatOpen((prev) => !prev)}
        onClose=${() => setChatOpen(false)}
        currentUser=${currentUser}
        bookings=${bookings}
        onFilterAndScroll=${(cat) => {
          setFilter(cat || "all");
          const roomsEl = document.getElementById("rooms");
          if (roomsEl) roomsEl.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenBooking=${setBookingRoomId}
        onOpenBookings=${() => setBookingsModalOpen(true)}
      />

      <nav className="mobile-bottom-nav" aria-label="Mobile app navigation">
        <a href="#home" className="mobile-nav-item">
          <span className="mobile-nav-icon">🏠</span>
          <span>Home</span>
        </a>
        <a href="#rooms" className="mobile-nav-item">
          <span className="mobile-nav-icon">🛏️</span>
          <span>Rooms</span>
        </a>
        <button type="button" className="mobile-nav-item" onClick=${() => setBookingsModalOpen(true)}>
          <span className="mobile-nav-icon">
            🧾
            ${bookings.length > 0
              ? html`<em className="mobile-nav-badge">${bookings.length}</em>`
              : null}
          </span>
          <span>Bookings</span>
        </button>
        <button
          type="button"
          className="mobile-nav-item"
          onClick=${() => {
            if (currentUser) {
              handleLogout();
            } else {
              setAuthModalOpen(true);
            }
          }}
        >
          <span className="mobile-nav-icon">👤</span>
          <span>${currentUser ? currentUser.name.split(" ")[0] : "Login"}</span>
        </button>
      </nav>

      <div className=${`toast ${toastMessage ? "show" : ""}`} role="status" aria-live="polite">
        ${toastMessage}
      </div>
    <//>
  `;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
