(function () {
  "use strict";

  const STORAGE_KEYS = {
    cart: "kamzormart_v1_cart",
    orders: "kamzormart_v1_orders",
    prefs: "kamzormart_v1_prefs",
    stats: "kamzormart_v1_stats",
  };

  const ALL_MODALS = [
    "cartModal",
    "checkoutModal",
    "finaleModal",
    "promoModal",
    "receiptModal",
    "editOrderModal",
    "wheelModal",
  ];

  const ADDONS = [
    { id: "bubble", label: "₹49 Bubble Wrap Anxiety Protection", price: 49 },
    { id: "bag", label: "₹29 Paper Bag With Attitude Quote", price: 29 },
    { id: "chai", label: "₹39 Hostel Watchman Chai Fund", price: 39 },
  ];

  const PROMO_CODES = {
    CAMPUS10: { type: "percent", value: 10, desc: "10% off sample items" },
    FREEBIE: { type: "percent", value: 15, desc: "15% off sample items" },
    BACKLOG: { type: "flat", value: 50, minItemsSubtotal: 200, desc: "₹50 flat off (min ₹200)" },
    SCRATCH20: { type: "percent", value: 20, desc: "20% off (Scratch Card Winner!)" },
    WHEEL25: { type: "percent", value: 25, desc: "25% off (Lucky Chakkar Jackpot!)" },
  };

  const WHEEL_SLICES = [
    { label: "WHEEL25", sub: "25% OFF!", bg: "#16a34a", fg: "#fef08a", win: true },
    { label: "PAY 2X!", sub: "Double?", bg: "#dc2626", fg: "#ffffff", win: false },
    { label: "+₹99", sub: "Exam Stress", bg: "#ea580c", fg: "#ffffff", win: false },
    { label: "CHAI TAX", sub: "+₹20 Tip", bg: "#334155", fg: "#f8fafc", win: false },
    { label: "BACKLOG", sub: "Next Sem", bg: "#7c3aed", fg: "#f3e8ff", win: false },
    { label: "74.9%", sub: "Attendance", bg: "#0284c7", fg: "#e0f2fe", win: false },
    { label: "FREE AIR", sub: "0% Off", bg: "#0d9488", fg: "#ccfbf1", win: false },
    { label: "WIFI 1%", sub: "Reconnecting", bg: "#be123c", fg: "#ffe4e6", win: false },
  ];

  const PAPA_PRODUCTS = {
    "hoodie-01": { name: "Thermal Exam Study Jacket", catLabel: "Lab Winter Wear", desc: "Recommended for 7 AM physics labs and quiet library revision.", displayPrice: 49, rating: "4.9 (HOD Recommended)" },
    "mug-02": { name: "Late-Night Revision Flask", catLabel: "Library Hydration", desc: "Keeps warm herbal tea ready during semester exam preparation.", displayPrice: 29, rating: "4.8 (Topper Pick)" },
    "notebook-03": { name: "Engineering Drawing Register", catLabel: "Core Academics", desc: "Ruled A4 pages designed for neat lecture notes and formulas.", displayPrice: 19, rating: "5.0 (Lab Approved)" },
    "tote-04": { name: "Lab File & Textbook Carry Bag", catLabel: "Core Academics", desc: "Sturdy canvas bag built for heavy lab journals and reference books.", displayPrice: 39, rating: "4.9 (Durable)" },
    "bottle-05": { name: "Library Silent Hydration Bottle", catLabel: "Library Hydration", desc: "Rubber-base bottle approved for quiet reading halls and exam rooms.", displayPrice: 49, rating: "4.9 (Silent Base)" },
    "cap-06": { name: "Morning PT & NCC Sun Cap", catLabel: "Lab Winter Wear", desc: "UV protection cap for morning campus sports and parade drills.", displayPrice: 29, rating: "4.8 (Campus Standard)" },
    "stickers-07": { name: "Formula Revision Label Pack", catLabel: "Core Academics", desc: "Colour-coded study index tabs for fast exam formula lookup.", displayPrice: 15, rating: "5.0 (Neat Notes)" },
    "lanyard-08": { name: "Official Lab Safety ID Strap", catLabel: "Core Academics", desc: "High-visibility strap complying with campus security guidelines.", displayPrice: 10, rating: "5.0 (Watchman Approved)" },
  };

  function getDisplayProduct(p) {
    if (state.prefs.papaMode && PAPA_PRODUCTS[p.id]) {
      return Object.assign({}, p, PAPA_PRODUCTS[p.id]);
    }
    return p;
  }

  function getDisplayItemName(productId, fallbackName) {
    if (state.prefs.papaMode && productId && PAPA_PRODUCTS[productId]) {
      return PAPA_PRODUCTS[productId].name;
    }
    return fallbackName;
  }

  const CENSOR_MAP = [
    { word: "cheap", replace: "budget-challenged" },
    { word: "free", replace: "emotionally expensive" },
    { word: "discount", replace: "illusory savings" },
    { word: "sale", replace: "MRP in red font" },
    { word: "fast", replace: "eventually" },
    { word: "urgent", replace: "bhai thoda relax" },
    { word: "refund", replace: "nice joke" },
    { word: "please", replace: "pretty-please-maybe" },
    { word: "hoodie", replace: "roommate's future hoodie" },
    { word: "mug", replace: "cutting-chai bucket" },
    { word: "notebook", replace: "doodle pad (100% blank)" },
    { word: "tote", replace: "mess-food carrier" },
    { word: "bottle", replace: "exam-hall DJ clang" },
    { word: "cap", replace: "bad-hair-day helmet" },
    { word: "stickers", replace: "CGPA cover-up stickers" },
    { word: "lanyard", replace: "75%-attendance trap" },
  ];

  const SVG_ART = {
    hoodie: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M36 28 Q60 12 84 28 L106 44 L94 64 L82 56 L84 102 L36 102 L38 56 L26 64 L14 44 Z" fill="#0f294a" stroke="#0b1d36" stroke-width="3" stroke-linejoin="round"/><path d="M44 26 Q60 40 76 26" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/><line x1="53" y1="36" x2="53" y2="56" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><line x1="67" y1="36" x2="67" y2="54" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><rect x="44" y="68" width="32" height="22" rx="6" fill="#1e3a5f" stroke="#f97316" stroke-width="1.8"/><text x="60" y="61" text-anchor="middle" fill="#fdba74" font-size="9" font-weight="900">HOSTEL</text></svg>',
    mug: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M44 24 Q48 14 44 8" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><path d="M58 24 Q62 12 58 6" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><path d="M72 24 Q76 14 72 8" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><path d="M84 44 H96 Q106 44 106 60 Q106 76 96 76 H84" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/><rect x="28" y="34" width="58" height="60" rx="8" fill="#ffffff" stroke="#0f294a" stroke-width="3.5"/><rect x="28" y="34" width="58" height="12" rx="4" fill="#0f294a"/><text x="57" y="68" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="900">8:55 AM</text><text x="57" y="81" text-anchor="middle" fill="#475569" font-size="7.5" font-weight="700">LATE AGAIN</text></svg>',
    notebook: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="18" width="66" height="84" rx="7" fill="#f97316" stroke="#0f294a" stroke-width="3"/><rect x="37" y="25" width="52" height="70" rx="3" fill="#fff7ed"/><line x1="25" y1="30" x2="36" y2="30" stroke="#0f294a" stroke-width="4" stroke-linecap="round"/><line x1="25" y1="45" x2="36" y2="45" stroke="#0f294a" stroke-width="4" stroke-linecap="round"/><line x1="25" y1="60" x2="36" y2="60" stroke="#0f294a" stroke-width="4" stroke-linecap="round"/><line x1="25" y1="75" x2="36" y2="75" stroke="#0f294a" stroke-width="4" stroke-linecap="round"/><line x1="25" y1="90" x2="36" y2="90" stroke="#0f294a" stroke-width="4" stroke-linecap="round"/><line x1="45" y1="50" x2="81" y2="50" stroke="#cbd5e1" stroke-width="2"/><line x1="45" y1="62" x2="81" y2="62" stroke="#cbd5e1" stroke-width="2"/><line x1="45" y1="74" x2="73" y2="74" stroke="#cbd5e1" stroke-width="2"/><text x="63" y="42" text-anchor="middle" fill="#0f294a" font-size="8.5" font-weight="900">NOTES?</text><text x="63" y="88" text-anchor="middle" fill="#ea580c" font-size="7.5" font-weight="800">LAST BENCH</text></svg>',
    tote: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M44 46 V28 Q60 12 76 28 V46" fill="none" stroke="#0f294a" stroke-width="5" stroke-linecap="round"/><path d="M26 44 H94 L88 102 H32 Z" fill="#fef3c7" stroke="#0f294a" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="70" r="16" fill="#0f294a"/><text x="60" y="68" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="900">MESS</text><text x="60" y="79" text-anchor="middle" fill="#fb923c" font-size="6.8" font-weight="800">SURVIVOR</text></svg>',
    bottle: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="49" y="12" width="22" height="12" rx="4" fill="#0f294a"/><path d="M51 24 H69 L75 38 V98 Q75 104 68 104 H52 Q45 104 45 98 V38 Z" fill="#2563eb" stroke="#0f294a" stroke-width="3"/><rect x="46" y="54" width="28" height="22" fill="#f8fafc"/><text x="60" y="64" text-anchor="middle" fill="#0f294a" font-size="8" font-weight="900">1 LITRE</text><text x="60" y="73" text-anchor="middle" fill="#ea580c" font-size="6.5" font-weight="800">HYDRATE!</text></svg>',
    cap: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M22 68 Q24 28 62 28 Q98 28 100 68 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3"/><path d="M18 68 H104 Q112 72 98 79 H60 Q48 75 18 74 Z" fill="#ea580c" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/><circle cx="61" cy="27" r="4" fill="#ea580c"/><text x="61" y="56" text-anchor="middle" fill="#f8fafc" font-size="8.5" font-weight="900">EXAM WK</text></svg>',
    stickers: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="24" width="44" height="32" rx="8" transform="rotate(-10 42 40)" fill="#facc15" stroke="#0f294a" stroke-width="2.5"/><text x="42" y="43" text-anchor="middle" transform="rotate(-10 42 40)" fill="#0f294a" font-size="8" font-weight="900">CGPA?</text><rect x="54" y="34" width="48" height="30" rx="8" transform="rotate(8 78 49)" fill="#22c55e" stroke="#0f294a" stroke-width="2.5"/><text x="78" y="52" text-anchor="middle" transform="rotate(8 78 49)" fill="#052e16" font-size="7.5" font-weight="900">CTRL+Z</text><rect x="30" y="64" width="58" height="32" rx="10" transform="rotate(-4 59 80)" fill="#f97316" stroke="#0f294a" stroke-width="2.5"/><text x="59" y="83" text-anchor="middle" transform="rotate(-4 59 80)" fill="#ffffff" font-size="8.5" font-weight="900">NO BACKLOG</text></svg>',
    lanyard: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M40 12 L58 58 L62 58 L80 12" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/><rect x="54" y="54" width="12" height="10" rx="2" fill="#475569"/><rect x="36" y="64" width="48" height="40" rx="6" fill="#ffffff" stroke="#0f294a" stroke-width="3"/><circle cx="51" cy="81" r="7" fill="#cbd5e1"/><rect x="62" y="75" width="16" height="4" rx="2" fill="#0f294a"/><rect x="62" y="83" width="14" height="3" rx="1.5" fill="#94a3b8"/><text x="60" y="97" text-anchor="middle" fill="#dc2626" font-size="6.5" font-weight="900">75% ALERT</text></svg>',
  };

  const PRODUCTS = [
    { id: "hoodie-01", name: "Oversized Hostel Hoodie", category: "winter", catLabel: "Winter Drip", price: 1299, mrp: 4999, badge: "74% OFF*", flipBadge: false, hiddenLabel: "Ask Auntyji", regretScore: 95, rating: "4.1 (Mostly Roommates)", desc: "Cozy enough to survive 8 AM lectures. Warning: friends will permanently borrow it.", sizes: ["S", "M", "L", "XL", "Papa Size"], art: "hoodie" },
    { id: "mug-02", name: "8:55 AM Lecture Coffee Mug", category: "canteen", catLabel: "Canteen Survival", price: 299, mrp: 1199, badge: "HOTTEST?", flipBadge: true, hiddenLabel: "₹???,???", regretScore: 72, rating: "4.6 (Caffeine Cult)", desc: "Holds black coffee, hostel cutting chai, or your tears before submission deadlines.", sizes: ["300ml", "500ml", "Bucket"], art: "mug" },
    { id: "notebook-03", name: "Last-Bench Spiral Notebook", category: "academic", catLabel: "Academic Coping", price: 189, mrp: 699, badge: "100% BLANK", flipBadge: false, hiddenLabel: "See in 2027", regretScore: 88, rating: "3.9 (Pure Hope)", desc: "Starts neat on page 1. Becomes tic-tac-toe and rocket doodles by lecture 3.", sizes: ["A4", "A5", "Tiny"], art: "notebook" },
    { id: "tote-04", name: "Mess-Food Survivor Tote", category: "canteen", catLabel: "Canteen Survival", price: 349, mrp: 1499, badge: "OIL-PROOF", flipBadge: true, hiddenLabel: "1 Kidney?", regretScore: 68, rating: "4.4 (Heavy Duty)", desc: "Carries laptops, lab files, and emergency biscuits safely past stray dogs.", sizes: ["Standard", "Jumbo"], art: "tote" },
    { id: "bottle-05", name: "Bunker Steel Bottle (1L)", category: "canteen", catLabel: "Canteen Survival", price: 549, mrp: 2299, badge: "LEAKS 2%", flipBadge: false, hiddenLabel: "Slide Up!", regretScore: 61, rating: "4.3 (Clangs Loudly)", desc: "Drops with the volume of a DJ speaker during pin-drop exam silence.", sizes: ["750ml", "1L", "Tank"], art: "bottle" },
    { id: "cap-06", name: "Exam-Week Dad Cap", category: "winter", catLabel: "Winter Drip", price: 399, mrp: 1599, badge: "HIDES HAIR", flipBadge: true, hiddenLabel: "MRP Secret", regretScore: 79, rating: "4.5 (No Comb)", desc: "Essential engineering headwear for days when waking up already counts as cardio.", sizes: ["Free", "Big Brain"], art: "cap" },
    { id: "stickers-07", name: "Backlogs Sticker Pack (12x)", category: "academic", catLabel: "Academic Coping", price: 129, mrp: 599, badge: "NO REFUNDS", flipBadge: false, hiddenLabel: "Chai Money", regretScore: 84, rating: "4.8 (Laptop Flex)", desc: "Matte vinyl stickers that instantly add +10 HP to your laptop lid in computer labs.", sizes: ["Pack 12", "Pack 24"], art: "stickers" },
    { id: "lanyard-08", name: "Proxy Attendance Lanyard", category: "academic", catLabel: "Academic Coping", price: 149, mrp: 499, badge: "RISKY", flipBadge: true, hiddenLabel: "Top Secret", regretScore: 91, rating: "3.7 (Watchman Approved)", desc: "Bright orange strap so security spots your ID from 40 metres away.", sizes: ["Regular"], art: "lanyard" },
  ];

  const state = {
    cart: [],
    orders: [],
    stats: { clicksWasted: 0, frustration: 0 },
    prefs: { cookieChoice: null, pricesUnlocked: false, cardsCalm: false, papaMode: false, scratch20Unlocked: false, wheel25Unlocked: false },
    revealedIds: new Set(),
    traps: {
      bargainRefused: false,
      categoryGaslit: false,
      hostelGaslit: false,
      qtyMinusRefused: false,
      qtySliderRefused: {},
      manualQtyUnlocked: {},
      phoneUnlockWarned: false,
      phoneManualMode: false,
      tipZeroWarned: false,
      cookieRejectDodges: 0,
      promoPopupShown: false,
      promoXAttempts: 0,
      checkoutDodges: 0,
      searchCensorEnabled: true,
      noteCensorEnabled: true,
    },
    selectedAddons: new Set(["bubble", "bag", "chai"]),
    appliedPromo: null,
    tipPercent: 5,
    currentStep: 1,
    lastSearchRaw: "",
    lastNoteRaw: "",
    soundMode: 0,
    orderFilterQuery: "",
    orderStatusFilter: "all",
    confirmDeleteId: null,
    resetArmed: false,
    resetTimer: null,
    editingOrderId: null,
    activeReceiptOrder: null,
    finaleTimer: null,
    finaleLocked: false,
    promoTimer: null,
    audioCtx: null,
    scratch: {
      round: 1,
      drawing: false,
      revealed: false,
      pct: 0,
      lastX: null,
      lastY: null,
      lastTickAt: 0,
      moves: 0,
    },
    voiceEnabled: false,
    powerCut: {
      active: false,
      autoDone: false,
      secondsLeft: 10,
      timer: null,
      btnX: 0,
      btnY: 0,
    },
    wheel: {
      round: 1,
      spinning: false,
      rotation: 0.3,
      lastSlice: -1,
      rafId: null,
    },
    confetti: {
      particles: [],
      rafId: null,
    },
    printTimer: null,
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function safeReadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore private mode / quota errors */
    }
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function loadState() {
    state.cart = safeReadJSON(STORAGE_KEYS.cart, []);
    state.orders = safeReadJSON(STORAGE_KEYS.orders, []);
    const savedStats = safeReadJSON(STORAGE_KEYS.stats, null);
    if (savedStats) {
      state.stats.clicksWasted = Number(savedStats.clicksWasted) || 0;
      state.stats.frustration = clamp(Number(savedStats.frustration) || 0, 0, 100);
    }
    const savedPrefs = safeReadJSON(STORAGE_KEYS.prefs, null);
    if (savedPrefs) {
      state.prefs.cookieChoice = savedPrefs.cookieChoice || null;
      state.prefs.pricesUnlocked = Boolean(savedPrefs.pricesUnlocked);
      state.prefs.cardsCalm = Boolean(savedPrefs.cardsCalm);
      state.prefs.papaMode = Boolean(savedPrefs.papaMode);
      state.prefs.scratch20Unlocked = Boolean(savedPrefs.scratch20Unlocked);
      state.prefs.wheel25Unlocked = Boolean(savedPrefs.wheel25Unlocked);
    }
  }

  function saveCart() { safeWriteJSON(STORAGE_KEYS.cart, state.cart); }
  function saveOrders() { safeWriteJSON(STORAGE_KEYS.orders, state.orders); }
  function saveStats() { safeWriteJSON(STORAGE_KEYS.stats, state.stats); }
  function savePrefs() { safeWriteJSON(STORAGE_KEYS.prefs, state.prefs); }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(num) {
    return "₹" + Math.round(Number(num) || 0).toLocaleString("en-IN");
  }

  function formatPhone(digits) {
    const clean = String(digits || "").replace(/\D/g, "").slice(0, 10).padStart(10, "0");
    return "+91 " + clean.slice(0, 5) + " " + clean.slice(5);
  }

  function showToast(message, type) {
    const container = byId("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "info");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(function () { el.remove(); }, 260);
    }, 2600);
  }

  function getRankTitle(rage) {
    if (rage >= 80) return "Dean of Absolute Patience";
    if (rage >= 60) return "Certified Back-Bencher Legend";
    if (rage >= 35) return "Hostel Wi-Fi Survivor";
    return "Calm First-Year Optimist";
  }

  function generateOrderId() {
    return "KM-2026-" + Math.floor(1000 + Math.random() * 9000);
  }

  function getCartItemCount() {
    return state.cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function calculateTotals() {
    const itemsSubtotal = state.cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    let addonsTotal = 0;
    const addonLabels = [];
    ADDONS.forEach(function (a) {
      if (state.selectedAddons.has(a.id) && state.cart.length > 0) {
        addonsTotal += a.price;
        addonLabels.push(a.label);
      }
    });
    let discount = 0;
    let promoLabel = "";
    if (state.appliedPromo && PROMO_CODES[state.appliedPromo] && itemsSubtotal > 0) {
      const promo = PROMO_CODES[state.appliedPromo];
      if (promo.type === "percent") {
        discount = Math.round((itemsSubtotal * promo.value) / 100);
        promoLabel = state.appliedPromo + " (-" + promo.value + "%)";
      } else if (promo.type === "flat" && itemsSubtotal >= (promo.minItemsSubtotal || 0)) {
        discount = promo.value;
        promoLabel = state.appliedPromo + " (-₹" + promo.value + ")";
      }
    }
    const tipAmount = itemsSubtotal > 0 ? Math.round((itemsSubtotal * state.tipPercent) / 100) : 0;
    const grandTotal = Math.max(0, itemsSubtotal + addonsTotal - discount + tipAmount);
    return { itemsSubtotal, addonsTotal, addonLabels, discount, promoLabel, tipAmount, grandTotal };
  }

  function ensureAudioCtx() {
    if (state.soundMode === 3) return null;
    try {
      if (!state.audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume().catch(function () {});
      }
      return state.audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, duration, type, gainVal) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const mult = state.soundMode === 2 ? 1.8 : state.soundMode === 1 ? 1.35 : 1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(Math.min(0.28, (gainVal || 0.12) * mult), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (duration || 0.12));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (duration || 0.12));
    } catch (e) {
      /* ignore audio block */
    }
  }

  function playSfx(kind) {
    if (state.soundMode === 3) return;
    if (kind === "click") {
      playTone(540, 0.08, "sine", 0.11);
    } else if (kind === "boing") {
      playTone(280, 0.11, "sawtooth", 0.12);
      setTimeout(function () { playTone(640, 0.14, "triangle", 0.14); }, 65);
    } else if (kind === "error") {
      playTone(170, 0.2, "sawtooth", 0.16);
      setTimeout(function () { playTone(120, 0.26, "square", 0.14); }, 110);
    } else if (kind === "stamp") {
      playTone(100, 0.3, "sawtooth", 0.2);
      setTimeout(function () { playTone(72, 0.24, "square", 0.16); }, 75);
    } else if (kind === "papa") {
      playTone(660, 0.07, "sine", 0.08);
      setTimeout(function () { playTone(880, 0.11, "sine", 0.09); }, 65);
    } else if (kind === "scratch") {
      playTone(1350 + Math.random() * 550, 0.028, "triangle", 0.045);
    } else if (kind === "tick") {
      playTone(920 + Math.random() * 140, 0.028, "square", 0.065);
    } else if (kind === "groan") {
      playTone(230, 0.16, "sawtooth", 0.14);
      setTimeout(function () { playTone(165, 0.22, "sawtooth", 0.14); }, 130);
      setTimeout(function () { playTone(118, 0.34, "sawtooth", 0.12); }, 280);
    } else if (kind === "powerdown") {
      playTone(440, 0.12, "sawtooth", 0.13);
      setTimeout(function () { playTone(260, 0.16, "sawtooth", 0.13); }, 95);
      setTimeout(function () { playTone(110, 0.28, "triangle", 0.15); }, 200);
    } else if (kind === "powerup") {
      playTone(180, 0.09, "square", 0.11);
      setTimeout(function () { playTone(380, 0.11, "triangle", 0.12); }, 85);
      setTimeout(function () { playTone(620, 0.18, "sine", 0.13); }, 165);
    } else if (kind === "printer") {
      for (let t = 0; t < 11; t += 1) {
        (function (step) {
          setTimeout(function () {
            playTone(1250 + (step % 2) * 320, 0.028, "square", 0.045);
          }, step * 78);
        })(t);
      }
    } else if (kind === "success") {
      playTone(523.25, 0.12, "triangle", 0.13);
      setTimeout(function () { playTone(659.25, 0.12, "triangle", 0.13); }, 90);
      setTimeout(function () { playTone(783.99, 0.14, "triangle", 0.14); }, 180);
      setTimeout(function () { playTone(1046.5, 0.28, "triangle", 0.16); }, 270);
    }
  }

  function bumpRage(rageDelta, clickDelta) {
    state.stats.clicksWasted += clickDelta || 0;
    state.stats.frustration = clamp(state.stats.frustration + (rageDelta || 0), 0, 100);
    saveStats();
    applyRageVisuals();
    renderOrderStats();
    if (state.stats.frustration >= 85 && !state.powerCut.autoDone && !state.powerCut.active && !state.prefs.papaMode) {
      state.powerCut.autoDone = true;
      setTimeout(function () {
        if (!state.prefs.papaMode && !state.powerCut.active) triggerPowerCut(true);
      }, 350);
    }
  }

  function applyRageVisuals() {
    const r = Math.round(state.stats.frustration);
    const papa = Boolean(state.prefs.papaMode);
    byId("clicksCount").textContent = state.stats.clicksWasted;
    byId("ragePercent").textContent = r + "%";

    const body = document.body;
    body.classList.toggle("papa-mode", papa);
    body.classList.toggle("rage-mild", !papa && r >= 30 && r < 70);
    body.classList.toggle("show-hair", !papa && r >= 50);
    body.classList.toggle("show-fly", !papa && r >= 65);
    body.classList.toggle("rage-meltdown", !papa && r >= 70);
    body.classList.toggle("cards-calm", papa || state.prefs.cardsCalm);

    byId("papaBanner").classList.toggle("hidden", !papa);
    byId("meltdownBanner").classList.toggle("hidden", papa || r < 70);

    const papaBtn = byId("papaModeBtn");
    papaBtn.classList.toggle("active", papa);
    papaBtn.textContent = papa ? "😇 Papa: ON" : "👀 Papa: OFF";

    byId("brandName").textContent = papa ? "VidyaStationery" : "KamzorMart";
    byId("brandSub").textContent = papa ? "Govt. Subsidised Campus Books & Labs" : "Campus Merch • Delivered Eventually";
    byId("heroBadge").textContent = papa
      ? "Warden-Approved Academic Portal • 100% Study Focus"
      : "Free Campus Sample Store • ₹0 Actual Money Charged";

    const heroTitle = byId("heroTitle");
    const heroSub = byId("heroSubtitle");
    if (papa) {
      heroTitle.textContent = "Official Semester Stationery & Uniform Portal";
      heroSub.textContent = "Essential jackets, registers, lab straps & hydration gear approved for exam week. (Relax—your real cart math stays intact underneath.)";
      byId("botTitle").textContent = "Librarian Uncle";
      byId("botSub").textContent = "Whisper mode • Silence please";
    } else {
      if (r >= 70) heroTitle.textContent = "AREY BHAI BAS KAR — World's Worst Store!";
      else if (r >= 30) heroTitle.textContent = "The World's Worst Store (Comic Sans Activated)";
      else heroTitle.textContent = "The World's Worst Online Shopping Store";
      heroSub.textContent = "Hoodies, mugs, notebooks, and mild emotional damage. Prices are shy, filters are sarcastic, and checkout builds character—yet every single order genuinely saves.";
      byId("botTitle").textContent = "Support Bhaiya";
      byId("botSub").textContent = "Online • Typing since last semester";
    }

    byId("calmCardsBtn").textContent = state.prefs.cardsCalm
      ? "Restore Card Chaos"
      : "Straighten Cards";
  }

  function togglePapaMode() {
    state.prefs.papaMode = !state.prefs.papaMode;
    savePrefs();
    applyRageVisuals();
    renderCatalog();
    if (!byId("cartModal").classList.contains("hidden")) renderCartModal();
    if (state.currentStep === 3 && !byId("checkoutModal").classList.contains("hidden")) renderReviewSummary();
    renderOrdersDashboard();
    if (!byId("receiptModal").classList.contains("hidden") && state.activeReceiptOrder) {
      drawReceiptCanvas(state.activeReceiptOrder);
    }
    if (state.prefs.papaMode) {
      if (state.powerCut.active) restorePower(true);
      playSfx("papa");
      showToast("Papa Mode ON! Quick, act like you're buying lab manuals.", "success");
      speakLine("Shhh! Papa dekh rahe hain. Chup chap padhai kar.");
    } else {
      playSfx("boing");
      showToast("Papa left the room! Back to full KamzorMart chaos.", "info");
      speakLine("Papa gaye! Back to full KamzorMart chaos.");
    }
  }

  function applyAutoCensor(text) {
    let out = text;
    const changed = [];
    CENSOR_MAP.forEach(function (entry) {
      const regex = new RegExp("\\b" + entry.word + "\\b", "gi");
      if (regex.test(out)) {
        out = out.replace(regex, entry.replace);
        changed.push('"' + entry.word + '" → "' + entry.replace + '"');
      }
    });
    return { text: out, changed: changed };
  }

  function getFilteredProducts() {
    const rawQuery = byId("searchInput").value.trim().toLowerCase();
    const effectiveQuery = state.traps.searchCensorEnabled && state.lastSearchRaw
      ? state.lastSearchRaw.trim().toLowerCase()
      : rawQuery;
    const category = byId("categorySelect").value;
    const sortMode = byId("sortSelect").value;

    const list = PRODUCTS.filter(function (p) {
      const matchCat = category === "all" || p.category === category;
      const dp = getDisplayProduct(p);
      const matchSearch = !effectiveQuery ||
        p.name.toLowerCase().includes(effectiveQuery) ||
        p.desc.toLowerCase().includes(effectiveQuery) ||
        p.catLabel.toLowerCase().includes(effectiveQuery) ||
        dp.name.toLowerCase().includes(effectiveQuery) ||
        dp.desc.toLowerCase().includes(effectiveQuery) ||
        dp.catLabel.toLowerCase().includes(effectiveQuery);
      return matchCat && matchSearch;
    });

    if (sortMode === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    else if (sortMode === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (sortMode === "regret-desc") list.sort(function (a, b) { return b.regretScore - a.regretScore; });
    else if (sortMode === "alpha") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function renderCatalog() {
    const grid = byId("productGrid");
    const empty = byId("emptyCatalog");
    const items = getFilteredProducts();
    byId("catalogCountText").textContent = "Showing " + items.length + " of " + PRODUCTS.length + " sample campus items";

    if (items.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = items.map(function (p, idx) {
      const dp = getDisplayProduct(p);
      const isPapa = Boolean(state.prefs.papaMode);
      const isPriceVisible = isPapa || state.prefs.pricesUnlocked || state.revealedIds.has(p.id);
      const sizeOptions = p.sizes.map(function (s) {
        return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + "</option>";
      }).join("");
      const priceHtml = isPapa
        ? '<div><span class="price-real">' + formatINR(dp.displayPrice) + '</span><span class="subsidy-note">Subsidised* (real: ' + formatINR(p.price) + ')</span></div><span class="undo-pill">Study Aid</span>'
        : isPriceVisible
          ? '<div><span class="price-real">' + formatINR(p.price) + '</span><span class="price-mrp">' + formatINR(p.mrp) + '</span></div><span class="undo-pill">Unlocked</span>'
          : '<span class="price-hidden-text">' + escapeHtml(p.hiddenLabel) + '</span><button type="button" class="reveal-btn" data-reveal="' + p.id + '">Reveal ₹</button>';

      return '<article class="product-card chaos-' + (idx % 4) + '" data-product-id="' + p.id + '">' +
        '<span class="chaos-ribbon ' + (p.flipBadge ? "left-flip" : "") + '">' + escapeHtml(p.badge) + "</span>" +
        '<div class="product-art">' + SVG_ART[p.art] + "</div>" +
        '<span class="product-cat">' + escapeHtml(dp.catLabel) + "</span>" +
        '<h3 class="product-title">' + escapeHtml(dp.name) + "</h3>" +
        '<p class="product-desc">' + escapeHtml(dp.desc) + "</p>" +
        '<div class="rating-row"><span>★ ' + escapeHtml(dp.rating) + "</span><span>" + (isPapa ? "Attendance: 100%" : "Regret: " + p.regretScore + "%") + "</span></div>" +
        '<div class="price-box">' + priceHtml + "</div>" +
        '<div class="card-controls">' +
          '<select class="size-select" id="size-' + p.id + '" aria-label="Select size for ' + escapeHtml(dp.name) + '">' + sizeOptions + "</select>" +
          '<button type="button" class="btn-primary add-btn" data-add="' + p.id + '">' + (isPapa ? "+ Request Issue" : "+ Add to Bag") + "</button>" +
        "</div></article>";
    }).join("");
  }

  function addToCart(productId) {
    const product = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product) return;
    const sizeEl = byId("size-" + productId);
    const size = sizeEl ? sizeEl.value : product.sizes[0];
    const key = productId + "__" + size;
    const existing = state.cart.find(function (item) { return item.key === key; });
    if (existing) existing.qty = Math.min(20, existing.qty + 1);
    else state.cart.push({ key: key, productId: product.id, name: product.name, price: product.price, size: size, qty: 1 });

    saveCart();
    updateNavbarBadges();
    playSfx("boing");
    bumpRage(4, 1);
    showToast("Added " + product.name + " (" + size + ") to bag!", "success");
    speakLine(state.prefs.papaMode ? "Academic item reserved safely." : "Item bag mein gaya. Wallet bol raha hai bhai ruk ja!");

    if (!state.traps.promoPopupShown) {
      state.traps.promoPopupShown = true;
      clearTimeout(state.promoTimer);
      state.promoTimer = setTimeout(openPromoModal, 750);
    }
  }

  function updateNavbarBadges() {
    byId("cartBadge").textContent = getCartItemCount();
    byId("navOrderCount").textContent = state.orders.length;
  }

  function renderAddonsCheckboxes(containerId) {
    const container = byId(containerId);
    if (!container) return;
    container.innerHTML = ADDONS.map(function (a) {
      return '<label class="addon-label"><input type="checkbox" data-addon-id="' + a.id + '" ' +
        (state.selectedAddons.has(a.id) ? "checked" : "") + " /><span>" + escapeHtml(a.label) + "</span></label>";
    }).join("");
  }

  function renderCartModal() {
    const listEl = byId("cartItemsContainer");
    const emptyEl = byId("emptyCartBox");
    const addonsBox = byId("cartAddonsBox");
    const summaryBox = byId("cartSummaryBox");

    if (state.cart.length === 0) {
      listEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      addonsBox.classList.add("hidden");
      summaryBox.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    addonsBox.classList.remove("hidden");
    summaryBox.classList.remove("hidden");

    listEl.innerHTML = state.cart.map(function (item) {
      const isManual = Boolean(state.traps.manualQtyUnlocked[item.key]);
      const ek = escapeHtml(item.key);
      const qtyControl = isManual
        ? '<input type="number" class="manual-qty-input" min="1" max="20" value="' + item.qty + '" data-qty-manual="' + ek + '" />'
        : '<input type="range" class="cursed-range" min="1" max="10" value="' + clamp(item.qty, 1, 10) + '" data-qty-slider="' + ek + '" /><span class="value-pill">Qty: ' + item.qty + "</span>";
      return '<div class="cart-item" data-cart-key="' + ek + '">' +
        '<div class="cart-item-top">' +
          '<div><div class="cart-item-title">' + escapeHtml(getDisplayItemName(item.productId, item.name)) + '</div><div class="cart-item-sub">Size: ' + escapeHtml(item.size) + " • Unit: " + formatINR(item.price) + "</div></div>" +
          '<div style="text-align:right"><strong>' + formatINR(item.price * item.qty) + '</strong><br/><button type="button" class="action-btn danger" data-remove="' + ek + '">Remove</button></div>' +
        "</div>" +
        '<div class="cart-qty-row">' +
          '<button type="button" class="mini-step-btn" data-qty-minus="' + ek + '">-</button>' +
          qtyControl +
          '<button type="button" class="mini-step-btn" data-qty-plus="' + ek + '">+</button>' +
          '<button type="button" class="undo-pill" data-unlock-qty="' + ek + '">' + (isManual ? "Back to Slider" : "Type Manually") + "</button>" +
        "</div></div>";
    }).join("");

    renderAddonsCheckboxes("cartAddonsList");
    const totals = calculateTotals();
    byId("bagSubtotal").textContent = formatINR(totals.itemsSubtotal);
    byId("bagAddons").textContent = formatINR(totals.addonsTotal);
    byId("bagTotal").textContent = formatINR(totals.itemsSubtotal + totals.addonsTotal);
  }

  function openCheckout() {
    if (state.cart.length === 0) {
      showToast("Bag is empty! Add an item first.", "error");
      playSfx("error");
      return;
    }
    closeModal("cartModal");
    state.traps.checkoutDodges = 0;
    resetRunawayButton();
    setCheckoutStep(1);
    openModal("checkoutModal");
  }

  function setCheckoutStep(stepNum) {
    state.currentStep = stepNum;
    const titles = {
      1: "Step 1 of 3 — Delivery & Hostel Details",
      2: "Step 2 of 3 — Add-ons, Promo & Tip",
      3: "Step 3 of 3 — Panic Review & Submit",
    };
    byId("checkoutTitle").textContent = titles[stepNum];
    [1, 2, 3].forEach(function (n) {
      byId("checkoutStep" + n).classList.toggle("hidden", n !== stepNum);
      const dot = byId("stepDot" + n);
      dot.classList.toggle("active", n === stepNum);
      dot.classList.toggle("done", n < stepNum);
    });
    if (stepNum === 2) {
      renderAddonsCheckboxes("step2AddonsList");
      syncScratchCardUI();
      updateStep2Totals();
    } else if (stepNum === 3) {
      renderReviewSummary();
      byId("paymentProgressWrap").classList.add("hidden");
    }
  }

  function getCurrentPhoneDigits() {
    return state.traps.phoneManualMode
      ? byId("phoneManualInput").value.replace(/\D/g, "")
      : String(byId("phoneSlider").value);
  }

  function validateStep1() {
    let ok = true;
    const name = byId("custName").value.trim();
    const room = byId("custRoom").value.trim();
    const phone = getCurrentPhoneDigits();

    const errName = byId("errCustName");
    const errRoom = byId("errCustRoom");
    const errPhone = byId("errPhone");

    if (name.length < 2) {
      errName.textContent = "Please enter your name (even topper alias works).";
      errName.classList.remove("hidden");
      ok = false;
    } else errName.classList.add("hidden");

    if (room.length < 2) {
      errRoom.textContent = "Enter your hostel room, bench, or canteen spot.";
      errRoom.classList.remove("hidden");
      ok = false;
    } else errRoom.classList.add("hidden");

    if (phone.length !== 10) {
      errPhone.textContent = "Phone number must be exactly 10 digits.";
      errPhone.classList.remove("hidden");
      ok = false;
    } else errPhone.classList.add("hidden");

    if (!ok) {
      playSfx("error");
      bumpRage(3, 1);
    }
    return ok;
  }

  function updateStep2Totals() {
    const totals = calculateTotals();
    byId("step2Total").textContent = formatINR(totals.grandTotal);
    document.querySelectorAll(".tip-btn").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.dataset.tip) === state.tipPercent);
    });
  }

  function renderReviewSummary() {
    const totals = calculateTotals();
    const name = byId("custName").value.trim() || "Campus Shopper";
    const hostel = byId("custHostel").value;
    const room = byId("custRoom").value.trim() || "Room 101";
    const phone = formatPhone(getCurrentPhoneDigits());
    const note = byId("custNote").value.trim() || "Drop near reception";
    const itemsText = state.cart.map(function (i) {
      return escapeHtml(getDisplayItemName(i.productId, i.name)) + " (" + escapeHtml(i.size) + ") × " + i.qty + " = " + formatINR(i.price * i.qty);
    }).join("<br/>");

    byId("reviewSummaryCard").innerHTML =
      "<div><strong>Customer:</strong> " + escapeHtml(name) + " • " + escapeHtml(phone) + "</div>" +
      "<div><strong>Drop Point:</strong> " + escapeHtml(hostel) + " (" + escapeHtml(room) + ")</div>" +
      "<div><strong>Note:</strong> " + escapeHtml(note) + "</div>" +
      '<hr style="border:none;border-top:1px dashed #cbd5e1;margin:4px 0"/>' +
      "<div><strong>Items:</strong><br/>" + itemsText + "</div>" +
      '<div style="margin-top:4px">Add-ons: ' + formatINR(totals.addonsTotal) +
      (totals.discount ? " • Promo: -" + formatINR(totals.discount) : "") +
      " • Tip (" + state.tipPercent + "%): " + formatINR(totals.tipAmount) + "</div>" +
      '<div style="font-size:16px;font-weight:900;color:#0f294a;margin-top:4px">Grand Total (Fake Simulation): ' + formatINR(totals.grandTotal) + "</div>";
  }

  function resetRunawayButton() {
    const btn = byId("placeOrderBtn");
    btn.style.left = "18px";
    btn.style.top = "34px";
    btn.classList.remove("surrendered");
    btn.disabled = false;
    btn.textContent = "Place Fake Order (₹0 Real)";
    byId("dodgeCaption").textContent = "Click carefully—this button has commitment issues (gives up after 4 dodges).";
  }

  function dodgePlaceOrderButton() {
    const MAX_DODGES = 4;
    if (state.traps.checkoutDodges >= MAX_DODGES) return false;
    const zone = byId("runawayZone");
    const btn = byId("placeOrderBtn");
    const taunts = [
      "Arrey pakad ke dikha! (Dodge 1/4)",
      "Server tapri pe chai pine gaya! (Dodge 2/4)",
      "75% attendance jitna mushkil! (Dodge 3/4)",
      "Okay okay last dodge! Ab click ho jayega (4/4)",
    ];
    const maxX = Math.max(8, zone.clientWidth - btn.offsetWidth - 8);
    const maxY = Math.max(8, zone.clientHeight - btn.offsetHeight - 8);
    btn.style.left = Math.floor(8 + Math.random() * Math.max(1, maxX - 8)) + "px";
    btn.style.top = Math.floor(8 + Math.random() * Math.max(1, maxY - 8)) + "px";
    const spokenTaunts = [
      "Arey pakad ke dikha!",
      "Server tapri pe chai peene gaya!",
      "Seventy five percent attendance jitna mushkil!",
      "Okay okay last dodge, ab click ho jayega.",
    ];
    byId("dodgeCaption").textContent = taunts[state.traps.checkoutDodges];
    speakLine(spokenTaunts[state.traps.checkoutDodges]);
    state.traps.checkoutDodges += 1;
    playSfx("boing");
    bumpRage(4, 1);

    if (state.traps.checkoutDodges >= MAX_DODGES) {
      setTimeout(function () {
        btn.classList.add("surrendered");
        btn.textContent = "Fine! Take My Order ✓";
        byId("dodgeCaption").textContent = "Button surrendered! Now click it to finish your sample order.";
      }, 180);
    }
    return true;
  }

  function startFakePaymentAndFinale() {
    const btn = byId("placeOrderBtn");
    const wrap = byId("paymentProgressWrap");
    const fill = byId("paymentProgressFill");
    const label = byId("paymentProgressText");
    btn.disabled = true;
    wrap.classList.remove("hidden");

    let pct = 0;
    const interval = setInterval(function () {
      pct = pct < 90 ? pct + 18 : pct + 3;
      if (pct >= 100) {
        clearInterval(interval);
        fill.style.width = "100%";
        label.textContent = "UPI Gateway Responded! 100%";
        setTimeout(finalizeOrderWithDoubleCross, 180);
        return;
      }
      fill.style.width = pct + "%";
      label.textContent = pct >= 90
        ? "Hanging at " + pct + "% just for nostalgia..."
        : "Contacting Hostel UPI Gateway... " + pct + "%";
    }, 85);
  }

  function buildOrderFromCurrentState(isPreviewOnly) {
    const sourceItems = state.cart.length > 0
      ? state.cart.map(function (i) { return Object.assign({}, i); })
      : [{
          key: PRODUCTS[0].id + "__L",
          productId: PRODUCTS[0].id,
          name: PRODUCTS[0].name,
          price: PRODUCTS[0].price,
          size: "L",
          qty: 1,
        }];
    const itemsSubtotal = sourceItems.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    let addonsTotal = 0;
    const addonLabels = [];
    ADDONS.forEach(function (a) {
      if (state.selectedAddons.has(a.id)) {
        addonsTotal += a.price;
        addonLabels.push(a.label);
      }
    });
    let discount = 0;
    let promoLabel = "";
    if (state.appliedPromo && PROMO_CODES[state.appliedPromo] && itemsSubtotal > 0) {
      const promo = PROMO_CODES[state.appliedPromo];
      if (promo.type === "percent") {
        discount = Math.round((itemsSubtotal * promo.value) / 100);
        promoLabel = state.appliedPromo + " (-" + promo.value + "%)";
      } else if (promo.type === "flat" && itemsSubtotal >= (promo.minItemsSubtotal || 0)) {
        discount = promo.value;
        promoLabel = state.appliedPromo + " (-₹" + promo.value + ")";
      }
    }
    const tipAmount = itemsSubtotal > 0 ? Math.round((itemsSubtotal * state.tipPercent) / 100) : 0;
    const grandTotal = Math.max(0, itemsSubtotal + addonsTotal - discount + tipAmount);
    const rawPhone = getCurrentPhoneDigits();
    return {
      id: isPreviewOnly ? "KM-PREVIEW" : generateOrderId(),
      createdAt: new Date().toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
      }),
      customerName: byId("custName").value.trim() || "Demo Campus Judge",
      hostel: byId("custHostel").value || "Hostel A (Boys Wing)",
      room: byId("custRoom").value.trim() || "Lab E-326",
      phone: formatPhone(rawPhone.length === 10 ? rawPhone : "9876543210"),
      note: byId("custNote").value.trim() || (isPreviewOnly ? "Sample receipt preview (no order placed yet)." : "Delivered cleanly despite chaos."),
      items: sourceItems,
      itemsSubtotal: itemsSubtotal,
      addonsTotal: addonsTotal,
      addonLabels: addonLabels,
      discount: discount,
      promoLabel: promoLabel,
      tipPercent: state.tipPercent,
      tipAmount: tipAmount,
      total: grandTotal,
      status: isPreviewOnly ? "Preview" : "Confirmed",
      rageAtOrder: Math.round(state.stats.frustration),
      clicksAtOrder: state.stats.clicksWasted,
    };
  }

  function finalizeOrderWithDoubleCross() {
    closeModal("checkoutModal");
    const newOrder = buildOrderFromCurrentState();
    state.orders.unshift(newOrder);
    saveOrders();
    state.activeReceiptOrder = newOrder;

    state.cart = [];
    state.appliedPromo = null;
    byId("promoInput").value = "";
    byId("promoFeedback").textContent = "";
    saveCart();
    updateNavbarBadges();
    renderOrdersDashboard();

    const box = byId("finaleBox");
    const stamp = byId("finaleStamp");
    const icon = byId("finaleIcon");
    const title = byId("finaleTitle");
    const text = byId("finaleText");
    const details = byId("finaleDetails");
    const actions = byId("finaleActions");

    box.classList.remove("confirmed-mode", "shake");
    box.classList.add("rejected-mode");
    void box.offsetWidth;
    box.classList.add("shake");
    stamp.className = "finale-stamp stamped";
    stamp.textContent = "ORDER REJECTED";
    icon.textContent = "✕";
    title.textContent = "PAYMENT FAILED!";
    text.textContent = "Bank server went for cutting chai break. Please panic briefly...";
    details.classList.add("hidden");
    actions.classList.add("hidden");

    state.finaleLocked = true;
    openModal("finaleModal");
    playSfx("stamp");
    speakLine("Payment failed! Bank server cutting chai peene gaya.");
    bumpRage(2, 0);

    clearTimeout(state.finaleTimer);
    state.finaleTimer = setTimeout(function () {
      state.finaleLocked = false;
      box.classList.remove("rejected-mode", "shake");
      box.classList.add("confirmed-mode");
      stamp.className = "finale-stamp green-stamp stamped";
      stamp.textContent = "CONFIRMED ✓";
      icon.textContent = "✓";
      title.textContent = "GOTCHA! Order Actually Confirmed!";
      text.textContent = "Relax bhai, your fake order is safely saved in localStorage!";
      details.innerHTML =
        "<strong>Order ID:</strong> " + escapeHtml(newOrder.id) + "<br/>" +
        "<strong>Customer:</strong> " + escapeHtml(newOrder.customerName) + " (" + escapeHtml(newOrder.hostel) + ")<br/>" +
        "<strong>Sample Total:</strong> " + formatINR(newOrder.total) + " (₹0 real money charged)<br/>" +
        "<strong>Survival Rank:</strong> " + escapeHtml(getRankTitle(newOrder.rageAtOrder));
      details.classList.remove("hidden");
      actions.classList.remove("hidden");
      playSfx("success");
      launchConfetti(140);
      speakLine("Gotcha! Order actually confirmed and saved in local storage.");
      showToast("Order " + newOrder.id + " saved!", "success");
    }, 1500);
  }

  function renderOrderStats() {
    const activeOrders = state.orders.filter(function (o) { return o.status === "Confirmed"; });
    const itemsBought = activeOrders.reduce(function (sum, o) {
      return sum + o.items.reduce(function (s, i) { return s + i.qty; }, 0);
    }, 0);
    const totalSpent = activeOrders.reduce(function (sum, o) { return sum + o.total; }, 0);
    const avgRage = state.orders.length > 0
      ? Math.round(state.orders.reduce(function (s, o) { return s + (o.rageAtOrder || 0); }, 0) / state.orders.length)
      : Math.round(state.stats.frustration);

    byId("statTotalOrders").textContent = state.orders.length;
    byId("statActiveOrders").textContent = activeOrders.length;
    byId("statItemsBought").textContent = itemsBought;
    byId("statTotalSpent").textContent = formatINR(totalSpent);
    byId("statAvgRage").textContent = avgRage + "%";
    byId("statClicksWasted").textContent = state.stats.clicksWasted;
  }

  function renderOrdersDashboard() {
    renderOrderStats();
    updateNavbarBadges();
    const listEl = byId("ordersList");
    const emptyEl = byId("emptyOrders");
    const q = state.orderFilterQuery.trim().toLowerCase();

    const filtered = state.orders.filter(function (o) {
      const matchStatus = state.orderStatusFilter === "all" || o.status === state.orderStatusFilter;
      const itemsBlob = o.items.map(function (i) { return i.name; }).join(" ").toLowerCase();
      const matchQuery = !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.hostel.toLowerCase().includes(q) ||
        itemsBlob.includes(q);
      return matchStatus && matchQuery;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    listEl.innerHTML = filtered.map(function (o) {
      const itemsHtml = o.items.map(function (i) {
        return escapeHtml(getDisplayItemName(i.productId, i.name)) + " (" + escapeHtml(i.size) + ") × " + i.qty;
      }).join(" • ");
      const isConfirming = state.confirmDeleteId === o.id;
      const oid = escapeHtml(o.id);
      return '<article class="order-card ' + (o.status === "Cancelled" ? "cancelled" : "") + '">' +
        '<div class="order-top"><span class="order-id">' + oid + '</span><span class="status-badge ' + o.status + '">' + escapeHtml(o.status) + "</span></div>" +
        '<div class="order-meta"><span>👤 ' + escapeHtml(o.customerName) + "</span><span>📍 " + escapeHtml(o.hostel) + " — " + escapeHtml(o.room) + "</span><span>🕒 " + escapeHtml(o.createdAt) + "</span><span>😡 Rage: " + o.rageAtOrder + "%</span></div>" +
        '<div class="order-items-line">' + itemsHtml + "</div>" +
        '<div class="order-bottom"><span class="order-total-tag">' + formatINR(o.total) + '</span>' +
          '<div class="order-actions">' +
            '<button type="button" class="action-btn" data-order-receipt="' + oid + '">Receipt PNG</button>' +
            '<button type="button" class="action-btn" data-order-edit="' + oid + '">Edit</button>' +
            '<button type="button" class="action-btn" data-order-toggle="' + oid + '">' + (o.status === "Confirmed" ? "Cancel" : "Restore") + "</button>" +
            '<button type="button" class="action-btn danger ' + (isConfirming ? "confirming" : "") + '" data-order-delete="' + oid + '">' + (isConfirming ? "Confirm?" : "Delete") + "</button>" +
          "</div></div></article>";
    }).join("");
  }

  function loadDemoOrder() {
    const sampleOrder = {
      id: generateOrderId(),
      createdAt: new Date().toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
      }),
      customerName: "Aarav Deshmukh",
      hostel: "Hostel A (Boys Wing)",
      room: "Room 214",
      phone: "+91 98765 12340",
      note: "Call before reaching hostel gate.",
      items: [
        { key: "hoodie-01__L", productId: "hoodie-01", name: "Oversized Hostel Hoodie", price: 1299, size: "L", qty: 1 },
        { key: "mug-02__300ml", productId: "mug-02", name: "8:55 AM Lecture Coffee Mug", price: 299, size: "300ml", qty: 2 },
      ],
      itemsSubtotal: 1897,
      addonsTotal: 78,
      addonLabels: ["₹49 Bubble Wrap Anxiety Protection", "₹29 Paper Bag With Attitude Quote"],
      discount: 190,
      promoLabel: "CAMPUS10 (-10%)",
      tipPercent: 5,
      tipAmount: 95,
      total: 1880,
      status: "Confirmed",
      rageAtOrder: Math.max(42, Math.round(state.stats.frustration)),
      clicksAtOrder: state.stats.clicksWasted,
    };
    state.orders.unshift(sampleOrder);
    saveOrders();
    state.activeReceiptOrder = sampleOrder;
    renderOrdersDashboard();
    playSfx("success");
    showToast("Loaded demo order " + sampleOrder.id + "!", "success");
  }

  function openEditOrderModal(orderId) {
    const order = state.orders.find(function (o) { return o.id === orderId; });
    if (!order) return;
    state.editingOrderId = orderId;
    byId("editOrderIdLabel").textContent = order.id;
    byId("editCustName").value = order.customerName;
    byId("editCustHostel").value = order.hostel;
    byId("editCustRoom").value = order.room;
    byId("editFirstItemQty").value = order.items[0] ? order.items[0].qty : 1;
    byId("editCustNote").value = order.note || "";
    openModal("editOrderModal");
  }

  function saveEditedOrder() {
    const order = state.orders.find(function (o) { return o.id === state.editingOrderId; });
    if (!order) return;
    order.customerName = byId("editCustName").value.trim() || order.customerName;
    order.hostel = byId("editCustHostel").value;
    order.room = byId("editCustRoom").value.trim() || order.room;
    order.note = byId("editCustNote").value.trim();

    const newQty = clamp(parseInt(byId("editFirstItemQty").value, 10) || 1, 1, 20);
    if (order.items[0]) order.items[0].qty = newQty;
    order.itemsSubtotal = order.items.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
    order.tipAmount = Math.round((order.itemsSubtotal * (order.tipPercent || 0)) / 100);
    if (order.promoLabel && order.promoLabel.indexOf("CAMPUS10") === 0) order.discount = Math.round(order.itemsSubtotal * 0.1);
    else if (order.promoLabel && order.promoLabel.indexOf("FREEBIE") === 0) order.discount = Math.round(order.itemsSubtotal * 0.15);
    else if (order.promoLabel && order.promoLabel.indexOf("SCRATCH20") === 0) order.discount = Math.round(order.itemsSubtotal * 0.2);
    else if (order.promoLabel && order.promoLabel.indexOf("WHEEL25") === 0) order.discount = Math.round(order.itemsSubtotal * 0.25);
    order.total = Math.max(0, order.itemsSubtotal + (order.addonsTotal || 0) - (order.discount || 0) + order.tipAmount);

    saveOrders();
    closeModal("editOrderModal");
    renderOrdersDashboard();
    playSfx("success");
    showToast("Order " + order.id + " updated!", "success");
  }

  function getReceiptOrderFallback() {
    if (state.activeReceiptOrder) return state.activeReceiptOrder;
    if (state.orders.length > 0) return state.orders[0];
    return buildOrderFromCurrentState(true);
  }

  function drawReceiptCanvas(order) {
    const canvas = byId("receiptCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(28, 24, W - 56, H - 48);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 24, W - 56, H - 48);

    const isPapa = Boolean(state.prefs.papaMode);
    ctx.fillStyle = isPapa ? "#14532d" : "#0f294a";
    ctx.fillRect(28, 24, W - 56, 118);
    ctx.fillStyle = isPapa ? "#22c55e" : "#f97316";
    ctx.fillRect(28, 142, W - 56, 8);

    ctx.fillStyle = isPapa ? "#bbf7d0" : "#fdba74";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.fillText(isPapa ? "ACADEMIC STATIONERY INVOICE (WARDEN APPROVED)" : "OFFICIAL SAMPLE RECEIPT & SURVIVOR CERTIFICATE", 60, 62);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 34px Arial, sans-serif";
    ctx.fillText(isPapa ? "VidyaStationery" : "KamzorMart", 60, 102);
    ctx.fillStyle = isPapa ? "#dcfce7" : "#bfdbfe";
    ctx.font = "15px Arial, sans-serif";
    ctx.fillText(isPapa ? "Verified Study Essentials • Parent-Safe Display Copy" : "Campus Merch • Delivered Eventually (Rs. 0 Real Charge)", 60, 126);

    ctx.fillStyle = order.status === "Cancelled" ? "#dc2626" : "#16a34a";
    ctx.fillRect(W - 220, 52, 160, 38);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(order.status.toUpperCase(), W - 140, 77);
    ctx.textAlign = "left";

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 14px monospace";
    ctx.fillText(order.id, W - 216, 118);

    let y = 186;
    ctx.fillStyle = "#0f294a";
    ctx.font = "bold 16px Arial, sans-serif";
    ctx.fillText("Customer: " + order.customerName, 60, y);
    ctx.fillText("Date: " + order.createdAt, 530, y);
    y += 26;
    ctx.fillStyle = "#334155";
    ctx.font = "14px Arial, sans-serif";
    ctx.fillText("Drop Point: " + order.hostel + " — " + order.room, 60, y);
    ctx.fillText("Phone: " + order.phone, 530, y);
    y += 24;
    ctx.fillText("Note: " + String(order.note || "None").slice(0, 75), 60, y);

    y += 22;
    ctx.strokeStyle = "#cbd5e1";
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke();
    ctx.setLineDash([]);

    y += 28;
    ctx.fillStyle = "#0f294a";
    ctx.font = "bold 15px Arial, sans-serif";
    ctx.fillText("ITEM", 60, y);
    ctx.fillText("SIZE", 480, y);
    ctx.fillText("QTY", 620, y);
    ctx.textAlign = "right";
    ctx.fillText("AMOUNT", W - 60, y);
    ctx.textAlign = "left";

    y += 14;
    order.items.slice(0, 5).forEach(function (item) {
      y += 26;
      ctx.fillStyle = "#1e293b";
      ctx.font = "14px Arial, sans-serif";
      ctx.fillText(getDisplayItemName(item.productId, item.name).slice(0, 38), 60, y);
      ctx.fillText(item.size, 480, y);
      ctx.fillText(String(item.qty), 626, y);
      ctx.textAlign = "right";
      ctx.fillText("Rs. " + (item.price * item.qty), W - 60, y);
      ctx.textAlign = "left";
    });
    if (order.items.length > 5) {
      y += 22;
      ctx.fillStyle = "#64748b";
      ctx.font = "italic 13px Arial, sans-serif";
      ctx.fillText("+ " + (order.items.length - 5) + " more item(s) saved in localStorage", 60, y);
    }

    y = Math.max(y + 34, 412);
    ctx.strokeStyle = "#cbd5e1";
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(W - 60, y); ctx.stroke();
    ctx.setLineDash([]);

    y += 28;
    function drawRow(lbl, val, bold, color) {
      ctx.font = bold ? "bold 20px Arial, sans-serif" : "14px Arial, sans-serif";
      ctx.fillStyle = color || "#334155";
      ctx.fillText(lbl, 520, y);
      ctx.textAlign = "right";
      ctx.fillText(val, W - 60, y);
      ctx.textAlign = "left";
      y += bold ? 32 : 23;
    }
    drawRow("Items Subtotal:", "Rs. " + order.itemsSubtotal);
    drawRow("Optional Add-ons:", "Rs. " + (order.addonsTotal || 0));
    if (order.discount) drawRow("Promo (" + (order.promoLabel || "Applied") + "):", "-Rs. " + order.discount, false, "#15803d");
    drawRow("Bhaiya Tip (" + (order.tipPercent || 0) + "%):", "Rs. " + (order.tipAmount || 0));
    y += 4;
    drawRow("GRAND TOTAL:", "Rs. " + order.total, true, "#0f294a");

    const boxY = 540;
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(60, boxY, W - 120, 82);
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 2;
    ctx.strokeRect(60, boxY, W - 120, 82);
    ctx.fillStyle = "#9a3412";
    ctx.font = "bold 12px Arial, sans-serif";
    ctx.fillText(isPapa ? "VERIFICATION NOTE" : "SURVIVAL RANK AWARDED", 82, boxY + 26);
    ctx.fillStyle = isPapa ? "#14532d" : "#0f294a";
    ctx.font = "900 21px Arial, sans-serif";
    ctx.fillText(isPapa ? "Approved Academic Purchase" : getRankTitle(order.rageAtOrder || 0), 82, boxY + 56);
    ctx.textAlign = "right";
    ctx.fillStyle = "#334155";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.fillText("Frustration: " + (order.rageAtOrder || 0) + "%  |  Clicks Wasted: " + (order.clicksAtOrder || 0), W - 82, boxY + 46);
    ctx.textAlign = "left";

    ctx.fillStyle = "#64748b";
    ctx.font = "12px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Beauty & The Bug (Ragebait UI Track) • KamzorMart Simulation — No real payment processed", W / 2, H - 36);
    ctx.textAlign = "left";
  }

  function runThermalPrintAnimation() {
    const paper = byId("receiptPaper");
    const status = byId("receiptPrintStatus");
    if (!paper || !status) return;
    clearTimeout(state.printTimer);
    paper.classList.remove("feed-anim");
    void paper.offsetWidth;
    paper.classList.add("feed-anim");
    status.textContent = "🖨️ Printing Thermal Receipt...";
    status.classList.add("printing");
    playSfx("printer");
    state.printTimer = setTimeout(function () {
      status.textContent = "✓ Printed Cleanly";
      status.classList.remove("printing");
    }, 1060);
  }

  function openReceiptModal(order) {
    const target = order || getReceiptOrderFallback();
    state.activeReceiptOrder = target;
    drawReceiptCanvas(target);
    openModal("receiptModal");
    runThermalPrintAnimation();
    speakLine(state.prefs.papaMode ? "Academic invoice printing." : "Thermal bill printing!");
  }

  function downloadReceiptPng() {
    const canvas = byId("receiptCanvas");
    const orderId = state.activeReceiptOrder && state.activeReceiptOrder.id
      ? state.activeReceiptOrder.id
      : "kamzormart-receipt";
    const filename = orderId.toLowerCase() + ".png";
    function triggerLink(href, revoke) {
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(function () { URL.revokeObjectURL(href); }, 1500);
    }
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (blob) triggerLink(URL.createObjectURL(blob), true);
        else triggerLink(canvas.toDataURL("image/png"), false);
        showToast("Downloaded " + filename + "!", "success");
      }, "image/png");
    } else {
      triggerLink(canvas.toDataURL("image/png"), false);
      showToast("Downloaded " + filename + "!", "success");
    }
    playSfx("success");
  }

  function openModal(id) {
    const el = byId(id);
    if (el) el.classList.remove("hidden");
  }

  function closeModal(id) {
    const el = byId(id);
    if (el) el.classList.add("hidden");
  }

  function openPromoModal() {
    state.traps.promoXAttempts = 0;
    byId("promoHint").textContent = "";
    byId("fakePromoX").style.transform = "translate(0, 0)";
    openModal("promoModal");
    playSfx("boing");
  }

  function syncCookieBanner() {
    const dismissed = Boolean(state.prefs.cookieChoice);
    byId("cookieBanner").classList.toggle("hidden", dismissed);
    document.body.classList.toggle("cookie-dismissed", dismissed);
    byId("botWidget").classList.toggle("cookie-offset", !dismissed);
  }

  function appendBotMsg(text, who) {
    const box = byId("botMessages");
    const div = document.createElement("div");
    div.className = who === "user" ? "user-msg" : "bot-msg";
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    const bagQty = getCartItemCount();
    const bagVal = state.cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    const activeOrders = state.orders.filter(function (o) { return o.status === "Confirmed"; });
    const totalSpent = activeOrders.reduce(function (s, o) { return s + o.total; }, 0);

    if (q.indexOf("cart") !== -1 || q.indexOf("bag") !== -1) {
      return bagQty === 0
        ? "Tera bag abhi bilkul khaali hai (0 items, ₹0). Add karle kuch hoodie-mug yaar!"
        : "Real stats: Bag mein " + bagQty + " item(s) hain, subtotal " + formatINR(bagVal) + ". Checkout karne ki himmat hai?";
    }
    if (q.indexOf("order") !== -1 || q.indexOf("history") !== -1 || q.indexOf("saved") !== -1) {
      return "Abhi localStorage mein " + state.orders.length + " total order(s) saved hain (" + activeOrders.length + " active, total fake spend " + formatINR(totalSpent) + ").";
    }
    if (state.prefs.papaMode) {
      if (q.indexOf("cart") !== -1 || q.indexOf("bag") !== -1) {
        return "Beta, currently " + bagQty + " academic item(s) worth " + formatINR(bagVal) + " are reserved in your stationery bag.";
      }
      if (q.indexOf("order") !== -1 || q.indexOf("history") !== -1 || q.indexOf("saved") !== -1) {
        return "Library ledger shows " + state.orders.length + " saved invoice(s) (" + activeOrders.length + " approved, total " + formatINR(totalSpent) + ").";
      }
      if (q.indexOf("coupon") !== -1 || q.indexOf("promo") !== -1 || q.indexOf("code") !== -1 || q.indexOf("discount") !== -1) {
        return "Scholarship tip: Try scratching the silver foil card in Step 2 (or use CAMPUS10 for 10% off study gear).";
      }
      return "Shhh, library quiet zone! " + state.orders.length + " saved order(s), " + bagQty + " item(s) in bag. Click the Papa Mode button at the top anytime to switch back.";
    }
    if (q.indexOf("coupon") !== -1 || q.indexOf("promo") !== -1 || q.indexOf("code") !== -1 || q.indexOf("discount") !== -1) {
      return 'Secret leak: Lucky Chakkar ghumao (WHEEL25 = 25% off!), scratch card (SCRATCH20), ya try "CAMPUS10", "FREEBIE", "BACKLOG"!';
    }
    if (q.indexOf("refund") !== -1 || q.indexOf("return") !== -1 || q.indexOf("cancel") !== -1) {
      return "Refund? Haha good joke! Par honestly, Order History mein tu kisi bhi order ko Cancel, Edit, ya Delete kar sakta hai.";
    }
    if (q.indexOf("price") !== -1 || q.indexOf("mrp") !== -1) {
      return state.prefs.pricesUnlocked
        ? "Sab prices already unlocked hain! Frustration level abhi " + Math.round(state.stats.frustration) + "% hai."
        : 'Prices shy hain! Upar Bhaav-Taal slider drag kar ya "Reveal Real Prices" button daba de.';
    }
    return "Sun bhai — " + state.orders.length + " saved order(s), " + bagQty + " bag item(s), " + Math.round(state.stats.frustration) + "% frustration, aur " + state.stats.clicksWasted + ' clicks wasted. Pooch "cart", "orders", ya "coupon"!';
  }

  /* ==========================================================================
     Interactive Silver Foil Scratch-Card Coupon (HTML5 Canvas destination-out)
     Round 1: "Better Luck Next Semester" -> unlocks Backup Card
     Round 2: "SCRATCH20" (20% off, auto-applies live to Checkout Step 2)
     ========================================================================== */
  function paintScratchFoil() {
    const canvas = byId("scratchCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#94a3b8");
    grad.addColorStop(0.28, "#e2e8f0");
    grad.addColorStop(0.55, "#cbd5e1");
    grad.addColorStop(0.78, "#f1f5f9");
    grad.addColorStop(1, "#94a3b8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 2;
    for (let x = -H; x < W + H; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + H, H);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(71, 85, 105, 0.25)";
    for (let i = 0; i < 65; i++) {
      ctx.fillRect((i * 73) % W, (i * 29) % H, 2, 2);
    }

    ctx.fillStyle = "#1e293b";
    ctx.font = "900 18px Arial, sans-serif";
    ctx.textAlign = "center";
    const label = state.scratch.round === 1
      ? "SCRATCH HERE • CAMPUS COUPON"
      : "BACKUP CARD • SCRATCH TO WIN 20%!";
    ctx.fillText(label, W / 2, H / 2 - 2);
    ctx.fillStyle = "#475569";
    ctx.font = "bold 12px Arial, sans-serif";
    ctx.fillText("Drag mouse / trackpad / finger across silver foil", W / 2, H / 2 + 19);
    ctx.textAlign = "left";
    canvas.classList.remove("revealed");
  }

  function applyScratch20Promo() {
    state.prefs.scratch20Unlocked = true;
    savePrefs();
    state.appliedPromo = "SCRATCH20";
    byId("promoInput").value = "SCRATCH20";
    const fb = byId("promoFeedback");
    fb.textContent = "Applied SCRATCH20: 20% off (Scratch Card Winner!)";
    fb.style.color = "#15803d";
    updateStep2Totals();
  }

  function syncScratchCardUI() {
    const prize = byId("scratchPrize");
    const heading = byId("scratchPrizeHeading");
    const sub = byId("scratchPrizeSub");
    const title = byId("scratchTitle");
    const status = byId("scratchStatus");
    const pill = byId("scratchProgressPill");
    const skipBtn = byId("scratchSkipBtn");
    const backupBtn = byId("scratchBackupBtn");
    const applyBtn = byId("scratchApplyBtn");
    const canvas = byId("scratchCanvas");

    if (state.prefs.scratch20Unlocked) {
      state.scratch.round = 2;
      state.scratch.revealed = true;
      state.scratch.pct = 100;
      prize.classList.add("winner");
      heading.textContent = "🎉 JACKPOT! SCRATCH20 — 20% OFF";
      sub.textContent = "Coupon unlocked & ready for your live campus order!";
      title.textContent = "Jackpot Unlocked: SCRATCH20";
      status.textContent = "20% off scratch reward is unlocked for this session.";
      pill.textContent = "Winner!";
      canvas.classList.add("revealed");
      skipBtn.classList.add("hidden");
      backupBtn.classList.add("hidden");
      applyBtn.classList.toggle("hidden", state.appliedPromo === "SCRATCH20");
      return;
    }

    if (state.scratch.round === 1) {
      prize.classList.remove("winner");
      heading.textContent = "Better Luck Next Semester 😅";
      sub.textContent = "Or score > 9.0 CGPA to unlock discounts!";
      title.textContent = "Scratch for a Surprise Campus Coupon";
      if (!state.scratch.revealed) {
        pill.textContent = state.scratch.pct + "% Scratched";
        status.textContent = "Scrub with mouse, trackpad, or finger to erase the silver foil.";
        skipBtn.classList.remove("hidden");
        backupBtn.classList.add("hidden");
        applyBtn.classList.add("hidden");
        if (state.scratch.pct === 0) paintScratchFoil();
      } else {
        pill.textContent = "Revealed!";
        status.textContent = "Haha! Tough luck—claim 1 free backup scratch card right here.";
        skipBtn.classList.add("hidden");
        backupBtn.classList.remove("hidden");
        applyBtn.classList.add("hidden");
      }
    } else {
      prize.classList.add("winner");
      heading.textContent = "🎉 JACKPOT! SCRATCH20 — 20% OFF";
      sub.textContent = "Auto-applies straight to your live Checkout Step 2 total!";
      title.textContent = "Backup Scratch Card (Guaranteed Win!)";
      pill.textContent = state.scratch.pct + "% Scratched";
      status.textContent = "Keep scratching to reveal your working 20% off coupon!";
      skipBtn.classList.remove("hidden");
      backupBtn.classList.add("hidden");
      applyBtn.classList.add("hidden");
      if (state.scratch.pct === 0) paintScratchFoil();
    }
  }

  function revealScratchCardPrize() {
    if (state.scratch.revealed) return;
    state.scratch.revealed = true;
    state.scratch.pct = 100;
    byId("scratchCanvas").classList.add("revealed");
    byId("scratchProgressPill").textContent = "Revealed!";
    byId("scratchSkipBtn").classList.add("hidden");

    if (state.scratch.round === 1) {
      byId("scratchStatus").textContent = "Haha! Tough luck—click 'Scratch Backup Card' to win a real 20% coupon.";
      byId("scratchBackupBtn").classList.remove("hidden");
      playSfx("error");
      bumpRage(4, 0);
      speakLine("Better luck next semester! Try the backup card.");
      showToast("Better luck next semester! Try the backup scratch card.", "error");
    } else {
      applyScratch20Promo();
      byId("scratchStatus").textContent = "Auto-applied SCRATCH20 (20% off)! Check your updated total below.";
      byId("scratchProgressPill").textContent = "Winner!";
      playSfx("success");
      launchConfetti(100);
      speakLine("Jackpot! Scratch twenty applied, twenty percent off.");
      showToast("JACKPOT! SCRATCH20 auto-applied (20% off)!", "success");
    }
  }

  function calcScratchPercentage() {
    const canvas = byId("scratchCanvas");
    if (!canvas) return 0;
    try {
      const ctx = canvas.getContext("2d");
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 32) {
        total += 1;
        if (data[i] < 120) transparent += 1;
      }
      return total ? Math.round((transparent / total) * 100) : 0;
    } catch (e) {
      return state.scratch.pct;
    }
  }

  function scratchAtEvent(e) {
    if (state.scratch.revealed) return;
    const canvas = byId("scratchCanvas");
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    const ctx = canvas.getContext("2d");

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    if (state.scratch.lastX !== null && state.scratch.lastY !== null) {
      ctx.lineWidth = 42;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(state.scratch.lastX, state.scratch.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    state.scratch.lastX = x;
    state.scratch.lastY = y;

    const now = Date.now();
    if (now - state.scratch.lastTickAt > 95) {
      state.scratch.lastTickAt = now;
      playSfx("scratch");
    }

    state.scratch.moves += 1;
    if (state.scratch.moves % 5 === 0) {
      const pct = calcScratchPercentage();
      state.scratch.pct = pct;
      byId("scratchProgressPill").textContent = pct + "% Scratched";
      if (pct >= 42) {
        revealScratchCardPrize();
      }
    }
  }

  function startBackupScratchRound() {
    state.scratch.round = 2;
    state.scratch.revealed = false;
    state.scratch.pct = 0;
    state.scratch.moves = 0;
    state.scratch.lastX = null;
    state.scratch.lastY = null;
    paintScratchFoil();
    syncScratchCardUI();
    playSfx("boing");
    showToast("Fresh silver foil ready—scratch again!", "info");
  }

  /* ==========================================================================
     V4 Engine 1: Opt-In Talking "Support Bhaiya" Voice (SpeechSynthesis)
     ========================================================================== */
  function pickBestVoice() {
    if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    return voices.find(function (v) { return /^en-IN/i.test(v.lang); }) ||
      voices.find(function (v) { return /^hi-IN/i.test(v.lang); }) ||
      voices.find(function (v) { return /^en-GB/i.test(v.lang); }) ||
      voices.find(function (v) { return /^en/i.test(v.lang); }) ||
      voices[0];
  }

  function cleanTextForSpeech(text) {
    return String(text || "")
      .replace(/₹/g, " rupees ")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180);
  }

  function speakLine(text) {
    if (!state.voiceEnabled) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      const cleaned = cleanTextForSpeech(text);
      if (!cleaned) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleaned);
      const voice = pickBestVoice();
      if (voice) utter.voice = voice;
      utter.rate = state.prefs.papaMode ? 0.92 : 1.06;
      utter.pitch = state.prefs.papaMode ? 0.84 : 0.98;
      utter.volume = 0.95;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      /* gracefully ignore speech blocking */
    }
  }

  function toggleVoiceMode() {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      showToast("Voice speech is not supported in this browser.", "error");
      return;
    }
    state.voiceEnabled = !state.voiceEnabled;
    const btn = byId("voiceBtn");
    btn.classList.toggle("active", state.voiceEnabled);
    btn.textContent = state.voiceEnabled ? "🎙️ Voice: ON" : "🔇 Voice: OFF";
    if (state.voiceEnabled) {
      playSfx("click");
      speakLine(state.prefs.papaMode ? "Librarian Uncle mic on." : "Namaste! Support Bhaiya mic on. Ab dekho tamasha!");
      showToast("Talking Support Bhaiya voice ON!", "success");
    } else {
      try { window.speechSynthesis.cancel(); } catch (e) {}
      playSfx("click");
      showToast("Voice turned OFF.", "info");
    }
  }

  /* ==========================================================================
     V4 Engine 2: Full-Viewport HTML5 Canvas Confetti Burst
     ========================================================================== */
  function resizeConfettiCanvas() {
    const canvas = byId("confettiCanvas");
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchConfetti(count) {
    const canvas = byId("confettiCanvas");
    if (!canvas) return;
    resizeConfettiCanvas();
    const colors = ["#f97316", "#22c55e", "#eab308", "#3b82f6", "#ec4899", "#ef4444", "#ffffff"];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const n = count || 110;
    for (let i = 0; i < n; i += 1) {
      const fromLeft = i % 2 === 0;
      state.confetti.particles.push({
        x: fromLeft ? w * (0.18 + Math.random() * 0.22) : w * (0.6 + Math.random() * 0.22),
        y: h * (0.18 + Math.random() * 0.18),
        vx: (Math.random() - 0.5) * 11 + (fromLeft ? 2.5 : -2.5),
        vy: -5.5 - Math.random() * 7.5,
        sizeW: 6 + Math.random() * 7,
        sizeH: 4 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.3,
        gravity: 0.24 + Math.random() * 0.08,
        life: 0,
        maxLife: 110 + Math.floor(Math.random() * 70),
      });
    }
    if (!state.confetti.rafId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    const canvas = byId("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    const alive = [];
    for (let i = 0; i < state.confetti.particles.length; i += 1) {
      const p = state.confetti.particles[i];
      p.life += 1;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      const alpha = p.life > p.maxLife * 0.72
        ? Math.max(0, 1 - (p.life - p.maxLife * 0.72) / (p.maxLife * 0.28))
        : 1;
      if (p.life < p.maxLife && p.y < h + 40) {
        alive.push(p);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.sizeW / 2, -p.sizeH / 2, p.sizeW, p.sizeH);
        ctx.restore();
      }
    }
    state.confetti.particles = alive;
    if (alive.length > 0) {
      state.confetti.rafId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, w, h);
      state.confetti.rafId = null;
    }
  }

  /* ==========================================================================
     V4 Engine 3: "Hostel Loadshedding" Power-Cut Flashlight Mode
     ========================================================================== */
  function updateFlashlightPosition(clientX, clientY) {
    const overlay = byId("powerCutOverlay");
    const btn = byId("inverterBtn");
    if (!overlay) return;
    overlay.style.setProperty("--fx", clientX + "px");
    overlay.style.setProperty("--fy", clientY + "px");
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const bx = rect.left + rect.width / 2;
      const by = rect.top + rect.height / 2;
      const dist = Math.hypot(clientX - bx, clientY - by);
      const glow = clamp(1 - (dist - 80) / 160, 0.2, 1);
      btn.style.opacity = glow.toFixed(2);
    }
  }

  function triggerPowerCut(isSurprise) {
    if (state.powerCut.active) return;
    if (state.prefs.papaMode) {
      showToast("Turn off Papa Mode first to trigger Hostel Loadshedding!", "info");
      return;
    }
    state.powerCut.active = true;
    state.powerCut.secondsLeft = 10;
    const btn = byId("inverterBtn");
    const vw = Math.max(320, window.innerWidth);
    const vh = Math.max(480, window.innerHeight);
    const randX = Math.floor(Math.min(vw - 260, Math.max(24, vw * (0.14 + Math.random() * 0.62))));
    const randY = Math.floor(Math.min(vh - 110, Math.max(150, vh * (0.3 + Math.random() * 0.5))));
    btn.style.left = randX + "px";
    btn.style.top = randY + "px";
    btn.style.opacity = "0.22";

    const overlay = byId("powerCutOverlay");
    overlay.classList.remove("hidden");
    document.body.classList.add("power-cut-active");
    byId("powerCutCountdown").textContent = "10";
    updateFlashlightPosition(randX > vw / 2 ? vw * 0.22 : vw * 0.78, vh * 0.28);

    playSfx("powerdown");
    speakLine(isSurprise ? "Arey! Light gayi bhai! Inverter switch dhoondo!" : "Hostel power cut! Flashlight se inverter switch dhoondo!");
    showToast("⚡ Loadshedding! Find the blinking green inverter switch (auto-restores in 10s).", "error");

    clearInterval(state.powerCut.timer);
    state.powerCut.timer = setInterval(function () {
      state.powerCut.secondsLeft -= 1;
      byId("powerCutCountdown").textContent = String(Math.max(0, state.powerCut.secondsLeft));
      if (state.powerCut.secondsLeft <= 0) {
        restorePower(false);
      }
    }, 1000);
  }

  function restorePower(quiet) {
    if (!state.powerCut.active) return;
    clearInterval(state.powerCut.timer);
    state.powerCut.active = false;
    byId("powerCutOverlay").classList.add("hidden");
    document.body.classList.remove("power-cut-active");
    if (!quiet) {
      playSfx("powerup");
      speakLine("Aa gayi light! Bach gaya laptop.");
      showToast("🔌 Hostel Inverter ON! Power restored.", "success");
    }
  }

  /* ==========================================================================
     V4 Engine 4: "Desi Lucky Chakkar" Canvas Price-Roulette Wheel
     Spin 1: Lands barely past WHEEL25 (PAY 2X!) -> "Spin Again (Guaranteed Karma!)"
     Spin 2: Lands dead-center on WHEEL25 (25% OFF!) -> confetti + auto-applies
     ========================================================================== */
  function drawLuckyWheel() {
    const canvas = byId("wheelCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const outerR = size / 2 - 12;
    const sliceAngle = (Math.PI * 2) / WHEEL_SLICES.length;

    ctx.clearRect(0, 0, size, size);

    ctx.beginPath();
    ctx.arc(cx, cy, outerR + 10, 0, Math.PI * 2);
    ctx.fillStyle = "#0f294a";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#f59e0b";
    ctx.stroke();

    for (let i = 0; i < WHEEL_SLICES.length; i += 1) {
      const s = WHEEL_SLICES[i];
      const startA = state.wheel.rotation + i * sliceAngle;
      const endA = startA + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerR - 4, startA, endA);
      ctx.closePath();
      ctx.fillStyle = s.bg;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startA + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = s.fg;
      ctx.font = "900 18px Arial, sans-serif";
      ctx.fillText(s.label, outerR - 26, -2);
      ctx.font = "bold 11.5px Arial, sans-serif";
      ctx.fillText(s.sub, outerR - 26, 15);
      ctx.restore();
    }

    for (let i = 0; i < WHEEL_SLICES.length; i += 1) {
      const pegAngle = state.wheel.rotation + i * sliceAngle;
      const px = cx + Math.cos(pegAngle) * (outerR + 3);
      const py = cy + Math.sin(pegAngle) * (outerR + 3);
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? "#fef08a" : "#ffffff";
      ctx.fill();
    }
  }

  function getSliceAtTopPointer(rot) {
    const sliceAngle = (Math.PI * 2) / WHEEL_SLICES.length;
    const rel = ((-Math.PI / 2 - rot) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    return Math.floor(rel / sliceAngle) % WHEEL_SLICES.length;
  }

  function applyWheel25Promo() {
    state.prefs.wheel25Unlocked = true;
    savePrefs();
    state.appliedPromo = "WHEEL25";
    byId("promoInput").value = "WHEEL25";
    const fb = byId("promoFeedback");
    fb.textContent = "Applied WHEEL25: 25% off (Lucky Chakkar Jackpot!)";
    fb.style.color = "#15803d";
    if (state.currentStep === 2) updateStep2Totals();
  }

  function syncWheelUI() {
    const resBox = byId("wheelResultBox");
    const spinBtn = byId("wheelSpinBtn");
    const centerBtn = byId("wheelCenterSpinBtn");
    const applyBtn = byId("wheelApplyBtn");

    drawLuckyWheel();
    if (state.prefs.wheel25Unlocked) {
      resBox.className = "wheel-result win";
      resBox.textContent = "🎉 WHEEL25 unlocked (25% off)! Spin again to test every slice.";
      spinBtn.textContent = "🎡 Spin Lucky Chakkar Again";
      spinBtn.disabled = false;
      centerBtn.disabled = false;
      applyBtn.classList.toggle("hidden", state.appliedPromo === "WHEEL25");
    } else if (state.wheel.round >= 2) {
      resBox.className = "wheel-result miss";
      resBox.textContent = "Spin again to land on any of the 8 slices — including WHEEL25 (25% off)!";
      spinBtn.textContent = "🎡 Spin Lucky Chakkar Again";
      applyBtn.classList.add("hidden");
    } else {
      resBox.className = "wheel-result";
      resBox.textContent = "Ready! Spin the chakkar once and test your hostel luck.";
      spinBtn.textContent = "🎡 Spin Lucky Chakkar";
      applyBtn.classList.add("hidden");
    }
  }

  function openWheelModal() {
    syncWheelUI();
    openModal("wheelModal");
    playSfx("click");
  }

  function spinLuckyWheel() {
    if (state.wheel.spinning) return;
    state.wheel.spinning = true;
    const spinBtn = byId("wheelSpinBtn");
    const centerBtn = byId("wheelCenterSpinBtn");
    const pointer = byId("wheelPointer");
    const resBox = byId("wheelResultBox");
    spinBtn.disabled = true;
    centerBtn.disabled = true;
    resBox.className = "wheel-result";
    resBox.textContent = "Spinning chakkar... pray to attendance gods!";

    const sliceAngle = (Math.PI * 2) / WHEEL_SLICES.length;
    let targetSlice = Math.floor(Math.random() * WHEEL_SLICES.length);
    if (targetSlice === state.wheel.lastSlice) {
      targetSlice = (targetSlice + 1 + Math.floor(Math.random() * (WHEEL_SLICES.length - 1))) % WHEEL_SLICES.length;
    }
    const targetFrac = 0.2 + Math.random() * 0.6;
    const twoPi = Math.PI * 2;
    const targetMod = ((-Math.PI / 2 - (targetSlice + targetFrac) * sliceAngle) % twoPi + twoPi) % twoPi;
    const currentMod = (state.wheel.rotation % twoPi + twoPi) % twoPi;
    const delta = ((targetMod - currentMod) + twoPi) % twoPi;
    const startRot = state.wheel.rotation;
    const totalTravel = 6 * twoPi + delta;
    const duration = 3400;
    const startTime = performance.now();
    state.wheel.lastSlice = getSliceAtTopPointer(startRot);

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      state.wheel.rotation = startRot + totalTravel * eased;
      drawLuckyWheel();

      const curSlice = getSliceAtTopPointer(state.wheel.rotation);
      if (curSlice !== state.wheel.lastSlice) {
        state.wheel.lastSlice = curSlice;
        playSfx("tick");
        pointer.classList.add("kick");
        setTimeout(function () { pointer.classList.remove("kick"); }, 55);
      }

      if (t < 1) {
        state.wheel.rafId = requestAnimationFrame(frame);
        return;
      }

      state.wheel.spinning = false;
      state.wheel.rafId = null;
      spinBtn.disabled = false;
      centerBtn.disabled = false;

      const landedIdx = getSliceAtTopPointer(state.wheel.rotation);
      const landed = WHEEL_SLICES[landedIdx];
      state.wheel.round += 1;

      const outcomes = {
        0: {
          cls: "win",
          text: "🎉 BOOM! Landed on WHEEL25 — 25% OFF auto-applied to your checkout total!",
          sfx: "success",
          voice: "Boom jackpot! Wheel twenty five unlocked, twenty five percent off applied!",
          toast: "JACKPOT! WHEEL25 auto-applied (25% off)!",
          toastType: "success",
        },
        1: {
          cls: "miss",
          text: "💀 PAY 2X! Heart attack edition — relax, no real price doubled. Spin again!",
          sfx: "groan",
          voice: "Oh no! Pay double! Relax bhai, real price double nahi hua.",
          toast: "PAY 2X! Just a heart attack, real price safe.",
          toastType: "error",
        },
        2: {
          cls: "miss",
          text: "📚 +₹99 Exam Stress Fee! Good news: stress is free in engineering. Spin again!",
          sfx: "groan",
          voice: "Plus ninety nine exam stress fee! Spin again!",
          toast: "+₹99 Exam Stress — totally fake, spin again!",
          toastType: "error",
        },
        3: {
          cls: "miss",
          text: "☕ CHAI TAX (+₹20 Tip)! Bhaiya smiled from 4 floors away. Real cart safe!",
          sfx: "boing",
          voice: "Chai tax lag gaya! Bhaiya khush ho gaye.",
          toast: "CHAI TAX landed! Spin again for WHEEL25.",
          toastType: "info",
        },
        4: {
          cls: "miss",
          text: "📝 BACKLOG (Next Sem)! Try code BACKLOG at checkout for ₹50 flat off instead!",
          sfx: "error",
          voice: "Backlog! Agle semester milenge. Try code backlog for fifty rupees off.",
          toast: "BACKLOG landed! Tip: code BACKLOG gives ₹50 off.",
          toastType: "error",
        },
        5: {
          cls: "miss",
          text: "📉 74.9% Attendance! HOD called your parents. Spin again to redeem yourself!",
          sfx: "groan",
          voice: "Seventy four point nine percent attendance! So close, spin again!",
          toast: "74.9% Attendance! Spin again.",
          toastType: "error",
        },
        6: {
          cls: "miss",
          text: "💨 FREE AIR (0% Off)! Pure fresh Sahyadri breeze, zero discount. Spin again!",
          sfx: "boing",
          voice: "Free air! Zero percent off. Dobara ghumao.",
          toast: "FREE AIR — 0% off! Spin again.",
          toastType: "info",
        },
        7: {
          cls: "miss",
          text: "📶 WIFI 1% (Reconnecting...)! Same speed as hostel router. Spin again!",
          sfx: "error",
          voice: "Hostel wifi one percent, reconnecting!",
          toast: "WIFI 1% Reconnecting... Spin again!",
          toastType: "error",
        },
      };

      const o = outcomes[landedIdx] || outcomes[6];
      resBox.className = "wheel-result " + o.cls;
      resBox.textContent = o.text;
      spinBtn.textContent = "🎡 Spin Lucky Chakkar Again";

      if (landed.win) {
        applyWheel25Promo();
        byId("wheelApplyBtn").classList.add("hidden");
        launchConfetti(120);
      } else {
        bumpRage(3, 1);
      }
      playSfx(o.sfx);
      speakLine(o.voice);
      showToast(o.toast, o.toastType);
    }
    state.wheel.rafId = requestAnimationFrame(frame);
  }

  function clearResetConfirmUI() {
    clearTimeout(state.resetTimer);
    state.resetArmed = false;
    const navBtn = byId("navResetBtn");
    const footBtn = byId("footerResetBtn");
    if (navBtn) {
      navBtn.textContent = "↻ Reset";
      navBtn.classList.remove("confirming");
    }
    if (footBtn) {
      footBtn.textContent = "Reset Store";
      footBtn.classList.remove("confirming");
    }
  }

  function handleResetButtonClick() {
    if (!state.resetArmed) {
      state.resetArmed = true;
      const navBtn = byId("navResetBtn");
      const footBtn = byId("footerResetBtn");
      if (navBtn) {
        navBtn.textContent = "Confirm?";
        navBtn.classList.add("confirming");
      }
      if (footBtn) {
        footBtn.textContent = "Confirm Reset?";
        footBtn.classList.add("confirming");
      }
      playSfx("boing");
      showToast("Click Reset once more to clear cart, rage & saved orders.", "info");
      clearTimeout(state.resetTimer);
      state.resetTimer = setTimeout(clearResetConfirmUI, 3500);
      return;
    }
    performFullReset();
  }

  function performFullReset() {
    clearResetConfirmUI();
    clearTimeout(state.finaleTimer);
    clearTimeout(state.promoTimer);
    clearTimeout(state.printTimer);
    if (state.wheel.rafId) cancelAnimationFrame(state.wheel.rafId);
    state.wheel.rafId = null;
    state.wheel.spinning = false;
    state.wheel.round = 1;
    state.wheel.rotation = 0.3;
    restorePower(true);
    state.powerCut.autoDone = false;
    state.finaleLocked = false;
    Object.keys(STORAGE_KEYS).forEach(function (k) {
      try { localStorage.removeItem(STORAGE_KEYS[k]); } catch (e) {}
    });

    state.cart = [];
    state.orders = [];
    state.stats = { clicksWasted: 0, frustration: 0 };
    state.prefs = { cookieChoice: null, pricesUnlocked: false, cardsCalm: false, papaMode: false, scratch20Unlocked: false, wheel25Unlocked: false };
    state.scratch = { round: 1, drawing: false, revealed: false, pct: 0, lastX: null, lastY: null, lastTickAt: 0, moves: 0 };
    state.revealedIds = new Set();
    state.selectedAddons = new Set(["bubble", "bag", "chai"]);
    state.appliedPromo = null;
    state.tipPercent = 5;
    state.soundMode = 0;
    state.lastSearchRaw = "";
    state.lastNoteRaw = "";
    state.orderFilterQuery = "";
    state.orderStatusFilter = "all";
    state.confirmDeleteId = null;
    state.activeReceiptOrder = null;
    state.traps = {
      bargainRefused: false, categoryGaslit: false, hostelGaslit: false,
      qtyMinusRefused: false, qtySliderRefused: {}, manualQtyUnlocked: {},
      phoneUnlockWarned: false, phoneManualMode: false, tipZeroWarned: false,
      cookieRejectDodges: 0, promoPopupShown: false, promoXAttempts: 0,
      checkoutDodges: 0, searchCensorEnabled: true, noteCensorEnabled: true,
    };

    ALL_MODALS.forEach(closeModal);
    const soundBtn = byId("soundBtn");
    soundBtn.textContent = "🔊 Sound: ON";
    soundBtn.className = "sound-btn";
    byId("searchInput").value = "";
    byId("clearSearchBtn").classList.add("hidden");
    byId("searchCensorRow").classList.add("hidden");
    byId("undoSearchCensorBtn").textContent = "Undo Censor";
    byId("categorySelect").value = "all";
    byId("categoryGaslightNote").classList.add("hidden");
    byId("sortSelect").value = "chaos";
    byId("bargainSlider").value = 10;
    byId("bargainValuePill").textContent = "10% Off Ask";
    byId("bargainMessage").textContent = 'Auntyji ne prices chhupa diye hain. Slide karke bhaav-taal karo (ya "Reveal Real Prices" dabao)!';
    byId("custName").value = "";
    byId("custRoom").value = "";
    byId("custNote").value = "";
    byId("promoInput").value = "";
    byId("promoFeedback").textContent = "";
    byId("errCustName").classList.add("hidden");
    byId("errCustRoom").classList.add("hidden");
    byId("errPhone").classList.add("hidden");
    byId("hostelGaslightNote").classList.add("hidden");
    byId("noteCensorRow").classList.add("hidden");
    byId("undoNoteCensorBtn").textContent = "Undo Censor";
    byId("tipFeedback").classList.add("hidden");
    byId("phoneSlider").value = 9876543210;
    byId("phoneManualInput").value = "";
    byId("phoneSliderWrap").classList.remove("hidden");
    byId("phoneManualWrap").classList.add("hidden");
    byId("unlockPhoneBtn").textContent = "Type Manually Instead";
    byId("phoneDisplay").textContent = formatPhone(9876543210);
    byId("orderSearchInput").value = "";
    byId("orderStatusFilter").value = "all";
    byId("cookieRejectBtn").textContent = "Reject";
    byId("cookieRejectBtn").style.transform = "translate(0, 0)";
    byId("cookieSubtitle").textContent = "We store your cart, orders, and emotional damage strictly in localStorage. Nothing leaves your browser.";

    syncScratchCardUI();
    syncWheelUI();
    syncCookieBanner();
    applyRageVisuals();
    renderCatalog();
    renderOrdersDashboard();
    playSfx("click");
    showToast("Full store reset complete!", "info");
  }

  function bindEvents() {
    ALL_MODALS.forEach(function (id) {
      byId(id).addEventListener("click", function (e) {
        if (e.target.id === id && !(id === "finaleModal" && state.finaleLocked)) {
          closeModal(id);
        }
      });
    });

    byId("papaModeBtn").addEventListener("click", togglePapaMode);
    byId("voiceBtn").addEventListener("click", toggleVoiceMode);
    byId("powerCutBtn").addEventListener("click", function () { triggerPowerCut(false); });
    byId("inverterBtn").addEventListener("click", function () { restorePower(false); });
    byId("openWheelBtn").addEventListener("click", openWheelModal);
    byId("step2WheelBtn").addEventListener("click", openWheelModal);
    byId("footerWheelBtn").addEventListener("click", openWheelModal);
    byId("closeWheelBtn").addEventListener("click", function () { closeModal("wheelModal"); });
    byId("wheelCloseActionBtn").addEventListener("click", function () { closeModal("wheelModal"); });
    byId("wheelSpinBtn").addEventListener("click", spinLuckyWheel);
    byId("wheelCenterSpinBtn").addEventListener("click", spinLuckyWheel);
    byId("wheelApplyBtn").addEventListener("click", function () {
      applyWheel25Promo();
      byId("wheelApplyBtn").classList.add("hidden");
      playSfx("success");
      showToast("WHEEL25 applied (25% off)!", "success");
    });
    byId("reprintReceiptBtn").addEventListener("click", function () {
      runThermalPrintAnimation();
      speakLine("Reprinting thermal receipt!");
    });

    const pcOverlay = byId("powerCutOverlay");
    pcOverlay.addEventListener("pointermove", function (e) {
      if (!state.powerCut.active) return;
      updateFlashlightPosition(e.clientX, e.clientY);
    });
    pcOverlay.addEventListener("pointerdown", function (e) {
      if (!state.powerCut.active) return;
      updateFlashlightPosition(e.clientX, e.clientY);
    });
    window.addEventListener("resize", function () {
      if (state.confetti.rafId) resizeConfettiCanvas();
    });
    byId("navReceiptBtn").addEventListener("click", function () { openReceiptModal(); });
    byId("navResetBtn").addEventListener("click", handleResetButtonClick);
    byId("meltdownResetBtn").addEventListener("click", performFullReset);
    byId("skipToFinaleBtn").addEventListener("click", finalizeOrderWithDoubleCross);
    byId("ordersFinaleBtn").addEventListener("click", finalizeOrderWithDoubleCross);
    byId("ordersReceiptBtn").addEventListener("click", function () { openReceiptModal(); });
    byId("footerFinaleBtn").addEventListener("click", finalizeOrderWithDoubleCross);
    byId("footerResetBtn").addEventListener("click", handleResetButtonClick);

    // Scratch Card Foil Pointer Events (mouse + trackpad + touch)
    const scratchCanvas = byId("scratchCanvas");
    scratchCanvas.addEventListener("pointerdown", function (e) {
      if (state.scratch.revealed) return;
      state.scratch.drawing = true;
      state.scratch.lastX = null;
      state.scratch.lastY = null;
      try { scratchCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      scratchAtEvent(e);
    });
    scratchCanvas.addEventListener("pointermove", function (e) {
      if (!state.scratch.drawing) return;
      scratchAtEvent(e);
    });
    function endScratchStroke() {
      if (!state.scratch.drawing) return;
      state.scratch.drawing = false;
      state.scratch.lastX = null;
      state.scratch.lastY = null;
      const pct = calcScratchPercentage();
      state.scratch.pct = pct;
      if (!state.scratch.revealed) byId("scratchProgressPill").textContent = pct + "% Scratched";
      if (pct >= 42) revealScratchCardPrize();
    }
    scratchCanvas.addEventListener("pointerup", endScratchStroke);
    scratchCanvas.addEventListener("pointercancel", endScratchStroke);

    byId("scratchSkipBtn").addEventListener("click", revealScratchCardPrize);
    byId("scratchBackupBtn").addEventListener("click", startBackupScratchRound);
    byId("scratchApplyBtn").addEventListener("click", function () {
      applyScratch20Promo();
      byId("scratchApplyBtn").classList.add("hidden");
      playSfx("success");
      showToast("SCRATCH20 applied (20% off)!", "success");
    });

    const soundBtn = byId("soundBtn");
    soundBtn.addEventListener("click", function () {
      state.soundMode = (state.soundMode + 1) % 4;
      if (state.soundMode === 0) {
        soundBtn.textContent = "🔊 Sound: ON";
        soundBtn.className = "sound-btn";
        playSfx("click");
      } else if (state.soundMode === 1) {
        soundBtn.textContent = "🔊 Sound: LOUDER!";
        soundBtn.className = "sound-btn loud";
        playSfx("boing");
        bumpRage(4, 1);
        showToast("Oops, mute button increased volume!", "error");
      } else if (state.soundMode === 2) {
        soundBtn.textContent = "🚨 Sound: MAX CHAOS";
        soundBtn.className = "sound-btn chaos";
        playSfx("stamp");
        bumpRage(4, 1);
        showToast("One more click actually mutes it, pakka!", "error");
      } else {
        soundBtn.textContent = "🔇 Sound: OFF";
        soundBtn.className = "sound-btn muted";
        showToast("Sound muted cleanly!", "success");
      }
    });

    const bargainSlider = byId("bargainSlider");
    bargainSlider.addEventListener("input", function () {
      byId("bargainValuePill").textContent = bargainSlider.value + "% Off Ask";
    });
    bargainSlider.addEventListener("change", function () {
      if (!state.traps.bargainRefused && Number(bargainSlider.value) >= 35) {
        state.traps.bargainRefused = true;
        bargainSlider.value = 15;
        byId("bargainValuePill").textContent = "15% Off Ask";
        byId("bargainMessage").textContent = "Auntyji said: 'Itne mein toh kapda bhi nahi aata!' Drag once more to unlock real prices.";
        playSfx("error");
        speakLine("Itne mein toh kapda bhi nahi aata!");
        bumpRage(5, 1);
        return;
      }
      state.prefs.pricesUnlocked = true;
      savePrefs();
      byId("bargainMessage").textContent = "Bhaav-taal complete! ALL real campus sample prices unlocked permanently.";
      playSfx("success");
      renderCatalog();
      showToast("All real MRPs unlocked!", "success");
    });

    byId("revealAllPricesBtn").addEventListener("click", function () {
      state.prefs.pricesUnlocked = true;
      savePrefs();
      byId("bargainMessage").textContent = "Real prices unlocked (no bargaining required).";
      playSfx("success");
      renderCatalog();
    });

    byId("calmCardsBtn").addEventListener("click", function () {
      state.prefs.cardsCalm = !state.prefs.cardsCalm;
      savePrefs();
      applyRageVisuals();
      playSfx("click");
    });

    const searchInput = byId("searchInput");
    const clearSearchBtn = byId("clearSearchBtn");
    searchInput.addEventListener("input", function () {
      const raw = searchInput.value;
      state.lastSearchRaw = raw;
      clearSearchBtn.classList.toggle("hidden", !raw);
      if (!raw.trim()) {
        byId("searchCensorRow").classList.add("hidden");
      } else if (state.traps.searchCensorEnabled && raw.length > 0) {
        const res = applyAutoCensor(raw);
        if (res.changed.length > 0) {
          searchInput.value = res.text;
          byId("searchCensorNote").textContent = "Auto-censored: " + res.changed[0];
          byId("searchCensorRow").classList.remove("hidden");
          bumpRage(3, 0);
          playSfx("boing");
        }
      }
      renderCatalog();
    });

    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      state.lastSearchRaw = "";
      clearSearchBtn.classList.add("hidden");
      byId("searchCensorRow").classList.add("hidden");
      renderCatalog();
    });

    byId("undoSearchCensorBtn").addEventListener("click", function () {
      state.traps.searchCensorEnabled = !state.traps.searchCensorEnabled;
      const btn = byId("undoSearchCensorBtn");
      if (!state.traps.searchCensorEnabled) {
        searchInput.value = state.lastSearchRaw;
        btn.textContent = "Re-enable Censor";
        byId("searchCensorNote").textContent = "Auto-censor paused — real text restored.";
      } else {
        btn.textContent = "Undo Censor";
        byId("searchCensorNote").textContent = "Auto-censor re-enabled!";
      }
      renderCatalog();
    });

    const catSelect = byId("categorySelect");
    catSelect.addEventListener("change", function () {
      const note = byId("categoryGaslightNote");
      if (!state.traps.categoryGaslit && catSelect.value !== "all") {
        state.traps.categoryGaslit = true;
        catSelect.value = "all";
        note.textContent = "Arrey! Selected section went for lunch. Pick once more—pakka open hoga!";
        note.classList.remove("hidden");
        playSfx("boing");
        bumpRage(4, 1);
        renderCatalog();
        return;
      }
      note.classList.add("hidden");
      playSfx("click");
      renderCatalog();
    });

    byId("sortSelect").addEventListener("change", function () {
      playSfx("click");
      renderCatalog();
    });

    byId("resetFiltersBtn").addEventListener("click", function () {
      searchInput.value = "";
      state.lastSearchRaw = "";
      catSelect.value = "all";
      byId("sortSelect").value = "chaos";
      byId("searchCensorRow").classList.add("hidden");
      clearSearchBtn.classList.add("hidden");
      renderCatalog();
    });

    byId("productGrid").addEventListener("click", function (e) {
      const rev = e.target.closest("[data-reveal]");
      if (rev) {
        state.revealedIds.add(rev.dataset.reveal);
        playSfx("click");
        bumpRage(3, 1);
        showToast("Price unlocked! (Still expensive)", "info");
        renderCatalog();
        return;
      }
      const add = e.target.closest("[data-add]");
      if (add) addToCart(add.dataset.add);
    });

    byId("openCartBtn").addEventListener("click", function () {
      renderCartModal();
      openModal("cartModal");
      playSfx("click");
    });
    byId("closeCartBtn").addEventListener("click", function () { closeModal("cartModal"); });
    byId("clearCartBtn").addEventListener("click", function () {
      state.cart = [];
      saveCart();
      updateNavbarBadges();
      renderCartModal();
      showToast("Shopping bag emptied.", "info");
    });
    byId("proceedCheckoutBtn").addEventListener("click", openCheckout);

    byId("cartItemsContainer").addEventListener("click", function (e) {
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        state.cart = state.cart.filter(function (i) { return i.key !== rm.dataset.remove; });
        saveCart();
        updateNavbarBadges();
        renderCartModal();
        showToast("Item removed from bag.", "info");
        return;
      }
      const unlock = e.target.closest("[data-unlock-qty]");
      if (unlock) {
        const k = unlock.dataset.unlockQty;
        state.traps.manualQtyUnlocked[k] = !state.traps.manualQtyUnlocked[k];
        renderCartModal();
        return;
      }
      const plus = e.target.closest("[data-qty-plus]");
      if (plus) {
        const item = state.cart.find(function (i) { return i.key === plus.dataset.qtyPlus; });
        if (item) {
          item.qty = Math.min(20, item.qty + 1);
          saveCart();
          updateNavbarBadges();
          renderCartModal();
          playSfx("click");
        }
        return;
      }
      const minus = e.target.closest("[data-qty-minus]");
      if (minus) {
        const key = minus.dataset.qtyMinus;
        if (!state.traps.qtyMinusRefused) {
          state.traps.qtyMinusRefused = true;
          playSfx("boing");
          bumpRage(3, 1);
          showToast("Wait—don't drop campus drip! Click minus again if sure.", "error");
          return;
        }
        const item = state.cart.find(function (i) { return i.key === key; });
        if (item) {
          if (item.qty <= 1) state.cart = state.cart.filter(function (i) { return i.key !== key; });
          else item.qty -= 1;
          saveCart();
          updateNavbarBadges();
          renderCartModal();
        }
      }
    });

    byId("cartItemsContainer").addEventListener("change", function (e) {
      const slider = e.target.closest("[data-qty-slider]");
      if (slider) {
        const k = slider.dataset.qtySlider;
        const val = clamp(Number(slider.value) || 1, 1, 10);
        if (!state.traps.qtySliderRefused[k] && val > 2) {
          state.traps.qtySliderRefused[k] = true;
          slider.value = 1;
          playSfx("boing");
          bumpRage(3, 1);
          showToast("Pakka itna chahiye? Hostel cupboard chhota hai! Drag once more.", "error");
          return;
        }
        const item = state.cart.find(function (i) { return i.key === k; });
        if (item) {
          item.qty = val;
          saveCart();
          updateNavbarBadges();
          renderCartModal();
        }
        return;
      }
      const manual = e.target.closest("[data-qty-manual]");
      if (manual) {
        const item = state.cart.find(function (i) { return i.key === manual.dataset.qtyManual; });
        if (item) {
          item.qty = clamp(parseInt(manual.value, 10) || 1, 1, 20);
          saveCart();
          updateNavbarBadges();
          renderCartModal();
        }
      }
    });

    function handleAddonToggle(e) {
      const chk = e.target.closest("[data-addon-id]");
      if (!chk) return;
      if (chk.checked) state.selectedAddons.add(chk.dataset.addonId);
      else state.selectedAddons.delete(chk.dataset.addonId);
      if (!byId("cartModal").classList.contains("hidden")) renderCartModal();
      if (state.currentStep === 2) updateStep2Totals();
      playSfx("click");
    }
    byId("cartAddonsList").addEventListener("change", handleAddonToggle);
    byId("step2AddonsList").addEventListener("change", handleAddonToggle);

    byId("closeCheckoutBtn").addEventListener("click", function () { closeModal("checkoutModal"); });
    byId("backToBagBtn").addEventListener("click", function () {
      closeModal("checkoutModal");
      renderCartModal();
      openModal("cartModal");
    });

    const hostelSel = byId("custHostel");
    hostelSel.addEventListener("change", function () {
      const note = byId("hostelGaslightNote");
      if (!state.traps.hostelGaslit) {
        state.traps.hostelGaslit = true;
        note.textContent = 'System asked: "Are you sure not Water Tank Roof?" Keeping ' + hostelSel.value + "!";
        note.classList.remove("hidden");
        bumpRage(3, 0);
        playSfx("boing");
      } else note.classList.add("hidden");
    });

    const phoneSlider = byId("phoneSlider");
    function syncPhoneLabel() {
      byId("phoneDisplay").textContent = formatPhone(getCurrentPhoneDigits());
    }
    phoneSlider.addEventListener("input", syncPhoneLabel);
    byId("phoneMinusBtn").addEventListener("click", function () {
      phoneSlider.value = clamp(Number(phoneSlider.value) - 1, 6000000000, 9999999999);
      syncPhoneLabel();
    });
    byId("phonePlusBtn").addEventListener("click", function () {
      phoneSlider.value = clamp(Number(phoneSlider.value) + 1, 6000000000, 9999999999);
      syncPhoneLabel();
    });
    byId("phoneManualInput").addEventListener("input", syncPhoneLabel);

    byId("unlockPhoneBtn").addEventListener("click", function () {
      const btn = byId("unlockPhoneBtn");
      if (!state.traps.phoneManualMode && !state.traps.phoneUnlockWarned) {
        state.traps.phoneUnlockWarned = true;
        bumpRage(3, 1);
        playSfx("boing");
        byId("phoneHelper").textContent = "Sliders build thumb strength! Click again to unlock normal typing.";
        return;
      }
      state.traps.phoneManualMode = !state.traps.phoneManualMode;
      byId("phoneSliderWrap").classList.toggle("hidden", state.traps.phoneManualMode);
      byId("phoneManualWrap").classList.toggle("hidden", !state.traps.phoneManualMode);
      if (state.traps.phoneManualMode) {
        byId("phoneManualInput").value = String(phoneSlider.value);
        btn.textContent = "Back to Cursed Slider";
        byId("phoneHelper").textContent = "Normal typing unlocked!";
      } else {
        btn.textContent = "Type Manually Instead";
        byId("phoneHelper").textContent = "Back on the 10-digit slider!";
      }
      syncPhoneLabel();
    });

    const custNote = byId("custNote");
    custNote.addEventListener("input", function () {
      state.lastNoteRaw = custNote.value;
      if (state.traps.noteCensorEnabled && custNote.value.length > 0) {
        const res = applyAutoCensor(custNote.value);
        if (res.changed.length > 0) {
          custNote.value = res.text;
          byId("noteCensorNote").textContent = "Censored: " + res.changed[0];
          byId("noteCensorRow").classList.remove("hidden");
          bumpRage(2, 0);
        }
      }
    });
    byId("undoNoteCensorBtn").addEventListener("click", function () {
      state.traps.noteCensorEnabled = !state.traps.noteCensorEnabled;
      if (!state.traps.noteCensorEnabled) {
        custNote.value = state.lastNoteRaw;
        byId("undoNoteCensorBtn").textContent = "Re-enable Censor";
      } else {
        byId("undoNoteCensorBtn").textContent = "Undo Censor";
      }
    });

    byId("toStep2Btn").addEventListener("click", function () {
      if (validateStep1()) setCheckoutStep(2);
    });
    byId("backToStep1Btn").addEventListener("click", function () { setCheckoutStep(1); });
    byId("toStep3Btn").addEventListener("click", function () { setCheckoutStep(3); });
    byId("backToStep2Btn").addEventListener("click", function () { setCheckoutStep(2); });

    byId("applyPromoBtn").addEventListener("click", function () {
      const raw = byId("promoInput").value.trim().toUpperCase();
      const feedback = byId("promoFeedback");
      feedback.textContent = "Checking principal's spreadsheet...";
      setTimeout(function () {
        if (!raw || !PROMO_CODES[raw]) {
          state.appliedPromo = null;
          feedback.textContent = "Invalid code! Try CAMPUS10, FREEBIE, or BACKLOG.";
          feedback.style.color = "#dc2626";
          playSfx("error");
          bumpRage(3, 1);
        } else {
          const promo = PROMO_CODES[raw];
          const sub = state.cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
          if (promo.minItemsSubtotal && sub < promo.minItemsSubtotal) {
            feedback.textContent = "Add at least ₹" + promo.minItemsSubtotal + " of merch for " + raw + ".";
            feedback.style.color = "#b45309";
            playSfx("error");
          } else {
            state.appliedPromo = raw;
            feedback.textContent = "Applied " + raw + ": " + promo.desc + "!";
            feedback.style.color = "#15803d";
            playSfx("success");
          }
        }
        updateStep2Totals();
      }, 280);
    });

    byId("tipPicker").addEventListener("click", function (e) {
      const btn = e.target.closest(".tip-btn");
      if (!btn) return;
      const val = Number(btn.dataset.tip);
      const feedback = byId("tipFeedback");
      if (val === 0 && !state.traps.tipZeroWarned) {
        state.traps.tipZeroWarned = true;
        feedback.textContent = "Bhaiya ki Maggi ka kya? Click 0% again if you really mean it.";
        feedback.classList.remove("hidden");
        btn.classList.add("shake");
        setTimeout(function () { btn.classList.remove("shake"); }, 380);
        playSfx("boing");
        bumpRage(3, 1);
        return;
      }
      feedback.classList.add("hidden");
      state.tipPercent = val;
      updateStep2Totals();
      playSfx("click");
    });

    const placeBtn = byId("placeOrderBtn");
    placeBtn.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") dodgePlaceOrderButton();
    });
    placeBtn.addEventListener("click", function () {
      if (!dodgePlaceOrderButton()) startFakePaymentAndFinale();
    });

    byId("finaleReceiptBtn").addEventListener("click", function () {
      closeModal("finaleModal");
      openReceiptModal(state.activeReceiptOrder);
    });
    byId("finaleHistoryBtn").addEventListener("click", function () {
      closeModal("finaleModal");
      byId("ordersSection").scrollIntoView({ behavior: "smooth" });
    });
    byId("finaleCloseBtn").addEventListener("click", function () { closeModal("finaleModal"); });

    byId("fakePromoX").addEventListener("click", function () {
      state.traps.promoXAttempts += 1;
      if (state.traps.promoXAttempts === 1) {
        byId("fakePromoX").style.transform = "translate(-18px, 10px)";
        byId("promoHint").textContent = "Nice try, topper! Click × one more time if you refuse Prime.";
        playSfx("boing");
        speakLine("Nice try topper!");
        bumpRage(4, 1);
      } else {
        closeModal("promoModal");
        showToast("Promo closed cleanly!", "info");
      }
    });
    byId("promoHumiliatingClose").addEventListener("click", function () {
      closeModal("promoModal");
      playSfx("click");
    });
    byId("promoBuyBtn").addEventListener("click", function () {
      closeModal("promoModal");
      state.appliedPromo = "CAMPUS10";
      byId("promoInput").value = "CAMPUS10";
      byId("promoFeedback").textContent = "Applied CAMPUS10: 10% off sample items!";
      byId("promoFeedback").style.color = "#15803d";
      showToast("JK! No ₹999 charged—gifted you coupon CAMPUS10 instead!", "success");
      playSfx("success");
    });

    byId("closeReceiptBtn").addEventListener("click", function () { closeModal("receiptModal"); });
    byId("doneReceiptBtn").addEventListener("click", function () { closeModal("receiptModal"); });
    byId("downloadReceiptBtn").addEventListener("click", downloadReceiptPng);
    byId("footerReceiptBtn").addEventListener("click", function () { openReceiptModal(); });

    byId("quickSampleOrderBtn").addEventListener("click", loadDemoOrder);
    byId("orderSearchInput").addEventListener("input", function (e) {
      state.orderFilterQuery = e.target.value;
      renderOrdersDashboard();
    });
    byId("orderStatusFilter").addEventListener("change", function (e) {
      state.orderStatusFilter = e.target.value;
      renderOrdersDashboard();
    });

    byId("ordersList").addEventListener("click", function (e) {
      const recBtn = e.target.closest("[data-order-receipt]");
      if (recBtn) {
        const order = state.orders.find(function (o) { return o.id === recBtn.dataset.orderReceipt; });
        if (order) openReceiptModal(order);
        return;
      }
      const editBtn = e.target.closest("[data-order-edit]");
      if (editBtn) {
        openEditOrderModal(editBtn.dataset.orderEdit);
        return;
      }
      const toggleBtn = e.target.closest("[data-order-toggle]");
      if (toggleBtn) {
        const order = state.orders.find(function (o) { return o.id === toggleBtn.dataset.orderToggle; });
        if (order) {
          order.status = order.status === "Confirmed" ? "Cancelled" : "Confirmed";
          saveOrders();
          renderOrdersDashboard();
          playSfx("click");
          showToast("Order " + order.id + " marked " + order.status + ".", "info");
        }
        return;
      }
      const delBtn = e.target.closest("[data-order-delete]");
      if (delBtn) {
        const id = delBtn.dataset.orderDelete;
        if (state.confirmDeleteId !== id) {
          state.confirmDeleteId = id;
          renderOrdersDashboard();
          setTimeout(function () {
            if (state.confirmDeleteId === id) {
              state.confirmDeleteId = null;
              renderOrdersDashboard();
            }
          }, 3000);
        } else {
          state.orders = state.orders.filter(function (o) { return o.id !== id; });
          state.confirmDeleteId = null;
          saveOrders();
          renderOrdersDashboard();
          playSfx("click");
          showToast("Order " + id + " deleted.", "info");
        }
      }
    });

    byId("closeEditOrderBtn").addEventListener("click", function () { closeModal("editOrderModal"); });
    byId("cancelEditOrderBtn").addEventListener("click", function () { closeModal("editOrderModal"); });
    byId("saveEditOrderBtn").addEventListener("click", saveEditedOrder);

    byId("cookieAcceptBtn").addEventListener("click", function () {
      state.prefs.cookieChoice = "accepted";
      savePrefs();
      syncCookieBanner();
      playSfx("success");
      showToast("Cookie preference saved (accepted).", "success");
    });
    byId("cookieRejectBtn").addEventListener("click", function () {
      const btn = byId("cookieRejectBtn");
      state.traps.cookieRejectDodges += 1;
      if (state.traps.cookieRejectDodges === 1) {
        btn.style.transform = "translate(-14px, -6px)";
        btn.textContent = "Really Reject?";
        byId("cookieSubtitle").textContent = "Ek baar aur soch le! (Click again to genuinely save Rejected.)";
        playSfx("boing");
        speakLine("Ek baar aur soch le!");
        bumpRage(4, 1);
        return;
      }
      state.prefs.cookieChoice = "rejected";
      savePrefs();
      syncCookieBanner();
      playSfx("click");
      showToast("Cookie preference saved (rejected).", "info");
    });
    byId("footerCookieBtn").addEventListener("click", function () {
      state.prefs.cookieChoice = null;
      state.traps.cookieRejectDodges = 0;
      byId("cookieRejectBtn").textContent = "Reject";
      byId("cookieRejectBtn").style.transform = "translate(0, 0)";
      savePrefs();
      syncCookieBanner();
    });

    const botPanel = byId("botPanel");
    byId("botToggleBtn").addEventListener("click", function () {
      const wasHidden = botPanel.classList.contains("hidden");
      botPanel.classList.toggle("hidden");
      if (wasHidden) {
        byId("botBadge").textContent = "1";
        const msgs = byId("botMessages");
        if (msgs.children.length === 0) {
          appendBotMsg("Namaste! Main Support Bhaiya hoon. Pooch apne cart, saved orders, ya coupon ke baare mein!", "bot");
        }
      }
      playSfx("click");
    });
    byId("botCloseBtn").addEventListener("click", function () { botPanel.classList.add("hidden"); });
    document.querySelectorAll(".bot-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const q = chip.dataset.ask;
        appendBotMsg(chip.textContent, "user");
        setTimeout(function () {
          const reply = getBotReply(q);
          appendBotMsg(reply, "bot");
          speakLine(reply);
        }, 180);
      });
    });
    byId("botForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const input = byId("botInput");
      const q = input.value.trim();
      if (!q) return;
      appendBotMsg(q, "user");
      input.value = "";
      setTimeout(function () {
        const reply = getBotReply(q);
        appendBotMsg(reply, "bot");
        speakLine(reply);
      }, 200);
      playSfx("click");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.powerCut.active) { restorePower(false); return; }
        ALL_MODALS.forEach(function (id) {
          if (!(id === "finaleModal" && state.finaleLocked)) closeModal(id);
        });
        return;
      }
      const active = document.activeElement;
      const tag = active && active.tagName ? active.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (active && active.isContentEditable)) return;
      if (!e.shiftKey) return;
      const key = e.key.toUpperCase();
      if (key === "R") { e.preventDefault(); performFullReset(); }
      else if (key === "E") { e.preventDefault(); finalizeOrderWithDoubleCross(); }
      else if (key === "C") { e.preventDefault(); openReceiptModal(); }
      else if (key === "P") { e.preventDefault(); togglePapaMode(); }
    });
  }

  function init() {
    ALL_MODALS.forEach(closeModal);
    loadState();
    bindEvents();
    syncCookieBanner();
    applyRageVisuals();
    renderCatalog();
    renderOrdersDashboard();
    drawLuckyWheel();
    byId("phoneDisplay").textContent = formatPhone(getCurrentPhoneDigits());
  }

  if ("speechSynthesis" in window && typeof window.speechSynthesis.getVoices === "function") {
    try { window.speechSynthesis.getVoices(); } catch (e) {}
  }

  window.addEventListener("error", function (err) {
    showToast("JS error: " + (err && err.message ? err.message : "unknown"), "error");
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
