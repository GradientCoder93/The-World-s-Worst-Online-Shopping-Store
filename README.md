# KamzorMart — The World's Worst Online Shopping Store (v4)

Built for **Beauty & The Bug (Ragebait UI Track)** — a fictional Indian campus merch store designed to break everyday shopping habits with intentional Hinglish college humour while keeping **real, working e-commerce logic** underneath.

- **Zero dependencies & offline-ready:** Pure HTML5, CSS3, Vanilla JavaScript, inline SVG product art, Web Audio API synthesizer, built-in browser `SpeechSynthesis`, and HTML5 Canvas (**Lucky Chakkar Roulette**, **Silver Foil Scratch-Card**, **Confetti Burst**, and **Thermal Printer PNG Receipt**).
- **100% On-Screen Controls:** Every single feature, wheel spin, blackout trigger, voice toggle, stealth mode, receipt preview, finale jump, and reset is directly clickable on the screen.
- **No dead errors & no wiped data:** Every Ragebait trap resists 1–2 times for comedy (or 4 dodges on checkout), then accepts the user's real action and persists all orders in `localStorage`.

## v4 Showcase Upgrades
- **⚡ "Hostel Loadshedding" Power-Cut Flashlight Mode:** Click **`⚡ Power Cut`** in the navbar (or hit `85%+` rage for a one-time surprise blackout). A radial flashlight beam tracks your cursor/finger through the darkness to find and flip the blinking green **`🔌 Turn On Hostel Inverter`** breaker switch (auto-restores after 10 seconds, or press `Esc`, so nobody gets stuck).
- **🎡 "Desi Lucky Chakkar" Price-Roulette Wheel:** Real HTML5 Canvas spinning wheel (`420×420`) with peg-clacking Web Audio ticks and ease-out physics, accessible from the Bhaav-Taal bar, Checkout Step 2, and footer. Spin 1 narrowly misses `WHEEL25` by 2 pixels with a comedic groan; Spin 2 hits **`WHEEL25` (`25% off sample items`)** dead-center, launches confetti, and auto-applies live to checkout math (no cart prices are doubled).
- **🎙️ Live Talking "Support Bhaiya" Voice (`SpeechSynthesis`):** Opt-in **`🔇 Voice: OFF`** toggle in the navbar powered by the browser's built-in offline speech engine (prefers `en-IN` when installed). Talks smack in Hinglish during traps, Papa Mode (`Librarian Uncle`), Power Cut, Wheel Spins, Scratch Card, Runaway Button, Double-Cross Finale, and Support Bot replies.
- **🎊 Canvas Confetti Burst + Thermal Printer Receipt:** Full-viewport particle confetti fires on **`WHEEL25`**, **`SCRATCH20`**, and the **`CONFIRMED ✓`** finale flip. Opening **`🧾 Receipt`** feeds the `920×680` PNG receipt out of a dark printer slot with a rapid Web Audio ratchet sound (plus a **`🖨️ Reprint`** button).

## Core Working Features
- **8-Item Campus Merch Catalog:** Custom inline SVG cards with size selectors and instant **`👀 Papa` (`VidyaStationery`)** swapping.
- **Live Search, Category Filter & Sorting:** Real filtering/sorting with **Undo Censor** toggle when auto-censor replaces words like `cheap`, `free`, `discount`, `fast`, or `refund`.
- **Working Shopping Bag & Add-ons:** Persistent `localStorage` cart, synced add-ons, quantity sliders, `-`/`+` buttons, and **Type Manually** unlock.
- **3-Step Checkout Chain:** Validation, gaslighting hostel dropdown, 10-digit phone slider with manual unlock, auto-censoring delivery note, **Silver Foil Scratch-Card (`SCRATCH20`)**, **Lucky Chakkar (`WHEEL25`)**, working promo codes (`CAMPUS10`, `FREEBIE`, `BACKLOG`, `SCRATCH20`, `WHEEL25`), tip picker, runaway submit button (gives up after 4 dodges), and **`⚡ Skip Dodge & Finish Order`**.
- **Order History / Dashboard (CRUD):** Saved `localStorage` records (`KM-2026-XXXX`), live search, status filter, **Edit** modal (recalculates ₹ totals including `SCRATCH20` & `WHEEL25`), **Cancel / Restore**, 2-click **Delete**, and **6 dynamic KPI summary stats**.
- **Downloadable PNG Receipt & Certificate:** Dual-theme Canvas receipt (KamzorMart Survivor Certificate vs. Papa Mode Academic Invoice). Empty-bag preview creates a read-only `KM-PREVIEW` copy without modifying the cart.

## Tech Used
- HTML5 (`Canvas 2D` for wheel, scratch erasing, confetti & PNG receipt, inline SVG)
- CSS3 (Grid, Flexbox, radial spotlight gradient, thermal feed animation, Papa Mode theme, responsive for `1366×768` laptop & `390×844` mobile)
- Vanilla JavaScript (ES6+, `localStorage`, Pointer Events, `requestAnimationFrame`, Web Audio API, `SpeechSynthesis`)
