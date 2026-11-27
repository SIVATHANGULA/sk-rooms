const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const GST_RATE = 0.12;

const ROOMS_CATALOG = [
  { id: "ac-standard", roomNumber: "101", name: "Standard AC Room", category: "ac", categoryLabel: "AC Room", pricePerNight: 1499, maxGuests: 2 },
  { id: "nonac-budget", roomNumber: "104", name: "Budget Non-AC Single Room", category: "non-ac", categoryLabel: "Non-AC Room", pricePerNight: 799, maxGuests: 1 },
  { id: "nonac-standard", roomNumber: "106", name: "Standard Non-AC Double Room", category: "non-ac", categoryLabel: "Non-AC Room", pricePerNight: 1099, maxGuests: 2 },
  { id: "nonac-comfort", roomNumber: "108", name: "Colorful Non-AC Comfort Room", category: "non-ac", categoryLabel: "Non-AC Room", pricePerNight: 1299, maxGuests: 2 },
  { id: "ac-deluxe", roomNumber: "202", name: "Deluxe AC Double Room", category: "ac", categoryLabel: "AC Room", pricePerNight: 2199, maxGuests: 3 },
  { id: "ac-twin", roomNumber: "204", name: "Superior AC Lounge Room", category: "ac", categoryLabel: "AC Room", pricePerNight: 2499, maxGuests: 3 },
  { id: "nonac-family", roomNumber: "205", name: "Family Non-AC Twin Room", category: "non-ac", categoryLabel: "Non-AC Room", pricePerNight: 1499, maxGuests: 4 },
  { id: "ac-suite", roomNumber: "301", name: "Executive AC Family Suite", category: "ac", categoryLabel: "AC Room", pricePerNight: 2999, maxGuests: 4 }
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon"
};

function ensureDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify({ users: [], bookings: [], inquiries: [] }, null, 2),
      "utf8"
    );
  }
}

function readDb() {
  ensureDatabase();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : []
    };
  } catch {
    return { users: [], bookings: [], inquiries: [] };
  }
}

function writeDb(db) {
  ensureDatabase();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, storedHash) {
  const { hash } = hashPassword(password, salt);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(storedHash, "hex"));
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    createdAt: user.createdAt
  };
}

function calculateNights(checkInStr, checkOutStr) {
  if (!checkInStr || !checkOutStr) return 0;
  const start = new Date(`${checkInStr}T00:00:00`);
  const end = new Date(`${checkOutStr}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });

    req.on("error", reject);
  });
}

async function handleApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      service: "SK Rooms API",
      roomsCount: ROOMS_CATALOG.length,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === "GET" && pathname === "/api/rooms") {
    const db = readDb();
    const bookedIds = new Set(db.bookings.map((b) => b.roomId));
    return sendJson(res, 200, {
      rooms: ROOMS_CATALOG.map((room) => ({ ...room, isBooked: bookedIds.has(room.id) }))
    });
  }

  if (req.method === "POST" && pathname === "/api/auth/register") {
    const body = await parseJsonBody(req);
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name || phone.replace(/\D/g, "").length < 10 || !email.includes("@") || password.length < 4) {
      return sendJson(res, 400, { error: "Please enter valid name, 10-digit phone, email, and password (4+ chars)." });
    }

    const db = readDb();
    const exists = db.users.some((u) => u.email.toLowerCase() === email || u.phone === phone);
    if (exists) {
      return sendJson(res, 409, { error: "An account with this email or mobile number already exists." });
    }

    const { salt, hash } = hashPassword(password);
    const newUser = {
      id: `USR-${Date.now()}`,
      name,
      phone,
      email,
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString()
    };

    db.users.unshift(newUser);
    writeDb(db);

    return sendJson(res, 201, {
      user: sanitizeUser(newUser),
      token: crypto.randomBytes(24).toString("hex")
    });
  }

  if (req.method === "POST" && pathname === "/api/auth/login") {
    const body = await parseJsonBody(req);
    const identifier = String(body.identifier || body.email || "").trim();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return sendJson(res, 400, { error: "Email/mobile and password are required." });
    }

    const db = readDb();
    const lowerId = identifier.toLowerCase();
    const user = db.users.find((u) => u.email.toLowerCase() === lowerId || u.phone === identifier);

    if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
      return sendJson(res, 401, { error: "Invalid email/mobile or password." });
    }

    return sendJson(res, 200, {
      user: sanitizeUser(user),
      token: crypto.randomBytes(24).toString("hex")
    });
  }

  if (req.method === "GET" && pathname === "/api/bookings") {
    const db = readDb();
    return sendJson(res, 200, { bookings: db.bookings });
  }

  if (req.method === "POST" && pathname === "/api/bookings") {
    const body = await parseJsonBody(req);
    const room = ROOMS_CATALOG.find((r) => r.id === body.roomId);
    if (!room) {
      return sendJson(res, 404, { error: "Selected room does not exist." });
    }

    const guestName = String(body.guestName || "").trim();
    const guestPhone = String(body.guestPhone || "").trim();
    const guestEmail = String(body.guestEmail || "").trim();
    const guests = Math.min(Math.max(Number(body.guests) || 1, 1), room.maxGuests);
    const checkIn = String(body.checkIn || "");
    const checkOut = String(body.checkOut || "");
    const nights = calculateNights(checkIn, checkOut);

    if (!guestName || guestPhone.replace(/\D/g, "").length < 10 || !guestEmail.includes("@")) {
      return sendJson(res, 400, { error: "Valid guest name, 10-digit mobile, and email are required." });
    }

    if (nights <= 0) {
      return sendJson(res, 400, { error: "Check-out date must be after check-in date." });
    }

    const subtotal = room.pricePerNight * nights;
    const tax = Math.round(subtotal * GST_RATE);
    const total = subtotal + tax;

    const newBooking = {
      bookingId: `SKR-${Math.floor(1000 + Math.random() * 9000)}`,
      roomId: room.id,
      roomName: `${room.name} (Room ${room.roomNumber})`,
      category: room.category,
      categoryLabel: room.categoryLabel,
      guestName,
      guestPhone,
      guestEmail,
      guests,
      checkIn,
      checkOut,
      nights,
      total,
      paymentMode: String(body.paymentMode || "UPI / GPay / PhonePe"),
      statusStep: 1,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      requests: String(body.requests || "").trim()
    };

    const db = readDb();
    db.bookings.unshift(newBooking);
    writeDb(db);

    return sendJson(res, 201, { booking: newBooking });
  }

  const bookingMatch = pathname.match(/^\/api\/bookings\/([^/]+)$/);
  if (bookingMatch) {
    const targetId = decodeURIComponent(bookingMatch[1]).toUpperCase();
    const db = readDb();

    if (req.method === "GET") {
      const booking = db.bookings.find((b) => b.bookingId.toUpperCase() === targetId);
      if (!booking) return sendJson(res, 404, { error: "Booking not found." });
      return sendJson(res, 200, { booking });
    }

    if (req.method === "DELETE") {
      const nextList = db.bookings.filter((b) => b.bookingId.toUpperCase() !== targetId);
      if (nextList.length === db.bookings.length) {
        return sendJson(res, 404, { error: "Booking not found." });
      }
      db.bookings = nextList;
      writeDb(db);
      return sendJson(res, 200, { ok: true, deletedId: targetId });
    }
  }

  if (req.method === "POST" && pathname === "/api/inquiries") {
    const body = await parseJsonBody(req);
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !message) {
      return sendJson(res, 400, { error: "Name, phone, and inquiry details are required." });
    }

    const db = readDb();
    const inquiry = {
      id: `INQ-${Date.now()}`,
      name,
      phone,
      message,
      createdAt: new Date().toISOString()
    };
    db.inquiries.unshift(inquiry);
    writeDb(db);

    return sendJson(res, 201, { inquiry });
  }

  if (req.method === "POST" && pathname === "/api/chat") {
    const body = await parseJsonBody(req);
    const rawMessage = String(body.message || "").trim();
    const userName = String(body.userName || "").trim();

    if (!rawMessage) {
      return sendJson(res, 400, { error: "Message is required." });
    }

    const db = readDb();
    const bookedIds = new Set(db.bookings.map((b) => b.roomId));
    const q = rawMessage.toLowerCase();

    const availableRooms = ROOMS_CATALOG.filter((r) => !bookedIds.has(r.id));
    const acRooms = ROOMS_CATALOG.filter((r) => r.category === "ac");
    const nonAcRooms = ROOMS_CATALOG.filter((r) => r.category === "non-ac");

    let reply = "";
    let recommendedRoomId = null;
    let action = null;
    let quickReplies = ["AC Rooms", "Non-AC Budget", "ASR Location", "Contact Owner"];

    if (/^(hi|hello|hey|namaste|hii+|good\s*(morning|afternoon|evening))\b/.test(q)) {
      reply = `${userName ? `Hello ${userName}! ` : "Hello! "}Welcome to SK Rooms in Paderu, ASR District. I can help you compare AC & Non-AC rooms, check live availability (${availableRooms.length}/${ROOMS_CATALOG.length} rooms free), plan sightseeing, or start a booking.`;
      quickReplies = ["Show AC Rooms", "Show Non-AC Rooms", "Cheapest Room", "Book a Room"];
    } else if (/(non[\s-]*ac|budget|cheap|low price|799|104|106|108|205)/.test(q)) {
      const list = nonAcRooms
        .map((r) => `• Room ${r.roomNumber} (${r.name}): ₹${r.pricePerNight}/night, max ${r.maxGuests} guests${bookedIds.has(r.id) ? " [Booked]" : " [Available]"}`)
        .join("\n");
      reply = `Our Non-AC Rooms start at ₹799/night with high-speed ceiling fans, fresh ventilation & free Wi-Fi:\n${list}`;
      const freeNonAc = nonAcRooms.find((r) => !bookedIds.has(r.id)) || nonAcRooms[0];
      recommendedRoomId = freeNonAc.id;
      action = { type: "filter", value: "non-ac", label: "Explore Non-AC Rooms" };
      quickReplies = ["Book Budget ₹799", "AC Rooms", "Facilities"];
    } else if (/(\bac\b|air\s*condition|deluxe|suite|lounge|101|202|204|301)/.test(q)) {
      const list = acRooms
        .map((r) => `• Room ${r.roomNumber} (${r.name}): ₹${r.pricePerNight}/night, max ${r.maxGuests} guests${bookedIds.has(r.id) ? " [Booked]" : " [Available]"}`)
        .join("\n");
      reply = `Our AC Rooms feature quiet inverter cooling & hot water starting at ₹1,499/night:\n${list}`;
      const freeAc = acRooms.find((r) => !bookedIds.has(r.id)) || acRooms[0];
      recommendedRoomId = freeAc.id;
      action = { type: "filter", value: "ac", label: "Explore AC Rooms" };
      quickReplies = ["Book Standard AC", "Book Executive Suite", "Compare Prices"];
    } else if (/(family|3\s*guest|4\s*guest|three|four|group|big room)/.test(q)) {
      reply = "For 3–4 guests or families, I recommend:\n• Family Non-AC Twin Room (Room 205) — ₹1,499/night (Two Double Beds, 4 guests)\n• Executive AC Family Suite (Room 301) — ₹2,999/night (King + Twin Bed, 4 guests, Complimentary Breakfast)\n• Deluxe AC Double Room (Room 202) — ₹2,199/night (3 guests)";
      recommendedRoomId = "ac-suite";
      action = { type: "book", roomId: "ac-suite", label: "Book Family Suite (301)" };
      quickReplies = ["Book Room 205 (Non-AC)", "Book Room 301 (AC)", "Facilities"];
    } else if (/(price|rate|cost|tarif|gst|tax|compare|under)/.test(q)) {
      reply = "Room tariffs at SK Rooms (12% GST added at checkout):\n• Non-AC: ₹799 (Single 104), ₹1,099 (Double 106), ₹1,299 (Comfort 108), ₹1,499 (Family Twin 205)\n• AC: ₹1,499 (Standard 101), ₹2,199 (Deluxe 202), ₹2,499 (Superior Lounge 204), ₹2,999 (Executive Suite 301)";
      action = { type: "scroll", target: "#compare", label: "Compare AC vs Non-AC" };
      quickReplies = ["AC Rooms", "Non-AC Budget", "Book a Room"];
    } else if (/(where|location|address|map|asr|paderu|araku|lambasing|vanajangi|borra|chaparai|distance)/.test(q)) {
      reply = "SK Rooms is located at Main Bazaar Road, Near Central Bus Stand, Paderu — Alluri Sitharama Raju (ASR) District, Andhra Pradesh.\nNearby spots:\n• Vanajangi Sunrise Hills: 12 km (~30 mins)\n• Lambasinghi: 38 km (~1 hr)\n• Araku Valley: 42 km (~1 hr 10 mins)\n• Chaparai Waterfalls: 52 km | Borra Caves: 58 km";
      action = { type: "scroll", target: "#location", label: "View ASR District Map" };
      quickReplies = ["AC Rooms", "Contact Owner", "Book a Room"];
    } else if (/(wifi|wi-fi|parking|food|breakfast|water|backup|check.?in|check.?out|facilit|amenit)/.test(q)) {
      reply = "Included at SK Rooms: Free high-speed Wi-Fi, 24-hr power backup, hot water geysers, Smart/LED TVs, CCTV security, gated parking, and laundry/room service. Standard check-in is 12:00 PM & check-out is 11:00 AM.";
      action = { type: "scroll", target: "#facilities", label: "See All Facilities" };
      quickReplies = ["Check Prices", "AC Rooms", "Non-AC Budget"];
    } else if (/(contact|phone|call|number|whatsapp|email|owner|help|support)/.test(q)) {
      reply = "You can reach the SK Rooms owner directly:\n• Phone / WhatsApp: +91 6281324877\n• Email: thangulasiva84@gmail.com\nOr ask me here to pick & book a room right away!";
      action = { type: "whatsapp", label: "Chat on WhatsApp" };
      quickReplies = ["AC Rooms", "Non-AC Budget", "ASR Location"];
    } else if (/(book|reserve|availability|available|how to|my booking)/.test(q)) {
      reply = `Currently ${availableRooms.length} out of ${ROOMS_CATALOG.length} rooms are open for instant booking! Tap 'Book Now' on any room card, choose check-in/check-out dates & payment mode (UPI/Card/Pay at Hotel), and confirm immediately. Want me to open a room for you?`;
      const suggested = availableRooms[0] || ROOMS_CATALOG[0];
      recommendedRoomId = suggested.id;
      action = { type: "book", roomId: suggested.id, label: `Book ${suggested.name}` };
      quickReplies = ["Book Budget ₹799", "Book Standard AC", "My Bookings"];
    } else {
      reply = `I'm the SK Rooms Assistant! Currently ${availableRooms.length}/${ROOMS_CATALOG.length} AC & Non-AC rooms are available in Paderu, ASR District (₹799 – ₹2,999/night). Ask me about room prices, AC vs Non-AC, family rooms, ASR sightseeing, or booking help.`;
      quickReplies = ["AC Rooms", "Non-AC Budget", "Family Rooms", "ASR Location"];
    }

    return sendJson(res, 200, {
      reply,
      recommendedRoomId,
      action,
      quickReplies
    });
  }

  return sendJson(res, 404, { error: "API route not found." });
}

function serveStaticFile(req, res, pathname) {
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  if (
    relativePath.startsWith("data/") ||
    relativePath === "server.js" ||
    relativePath === "package.json"
  ) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  const filePath = path.resolve(ROOT_DIR, relativePath);
  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not Found");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stats.size
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname.startsWith("/api/")) {
    try {
      await handleApi(req, res, pathname);
    } catch (err) {
      sendJson(res, 400, { error: err.message || "Bad Request" });
    }
    return;
  }

  serveStaticFile(req, res, pathname);
});

ensureDatabase();
server.listen(PORT, () => {
  console.log(`SK Rooms server running at http://localhost:${PORT}`);
});
