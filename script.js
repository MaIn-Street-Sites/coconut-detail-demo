/* =====================================================================
   BUSINESS CONFIG: COCONUT DETAIL (CONCEPT DEMO)
   ---------------------------------------------------------------------
   Every fact below comes from handoff/foreman/boise-detailing-leads.md
   (compiled 2026-12-30). Sources:
     - Services & prices, phone: https://coconutdetail.godaddysites.com/
     - Phone, address:           https://rinseradar.com/id/boise/coconut-detail-259d/
     - "10+ years experience":   https://www.autos1000.com/US/Boise/173865006784736/Coconut-Detail
   Hours are deliberately NOT shown: sources conflict.
   Anything marked [UNKNOWN - confirm with owner] was not found.
   Reviews are SAMPLES. This demo is NOT to be published or deployed
   without the owner's written consent.
   ===================================================================== */
const CONFIG = {
  // --- Demo disclaimer (shown at top of page and in footer) -------------
  demoBanner: "Concept demo - not affiliated with or endorsed by Coconut Detail",

  // --- Identity ---------------------------------------------------------
  businessName: "Coconut Detail",
  tagline: "A complete detail shop in Boise with over 10 years of experience.",
  heroEyebrow: "Detail shop in Boise, Idaho", // small line above the name
  seoDescription:
    "Concept demo - not affiliated with or endorsed by Coconut Detail.",

  // --- Contact ----------------------------------------------------------
  phoneDisplay: "(208) 615-1624", // how the number is shown
  phoneLink: "+12086151624", // digits only, with country code (used for tel: links)
  // Not in leads file. While this stays a placeholder (anything that is not a
  // real address), the footer email line is hidden. Put a real address here
  // and it shows up automatically, with a working mailto link.
  email: "[UNKNOWN - confirm with owner]",
  town: "Boise",
  address: "9688 W Fairview Ave, Boise, ID 83704",

  // Leave "" for the demo. Nothing is sent anywhere.
  formAction: "",

  // --- Brand colours ----------------------------------------------------
  // Teal for "coconut". #0f766e on white is about 5.5:1 (passes AA).
  brandColor: "#0f766e",
  brandDark: "#134e4a",
  accentColor: "#ffc21a",

  // --- Hero trust badges (keep to 3) ------------------------------------
  heroBadges: ["10+ years experience", "Prices published up front", "Shop on W Fairview Ave"],

  // --- Services & prices (as published on the shop's own site) ----------
  services: [
    {
      name: "Interior Detailing",
      price: "$160-$350",
      desc: "Interior detail. Price depends on vehicle size and condition. Call for details.",
    },
    {
      name: "Exterior Detail",
      price: "$160-$350",
      desc: "Hand wash, clay bar, light polish and a 3-6 month sealant.",
    },
    {
      name: "Complete Detail",
      price: "$250-$350",
      desc: "Interior and exterior detail together. Call for package details.",
    },
    {
      name: "Maintenance Cleaning",
      price: "$50-$100",
      desc: "For returning customers.",
    },
    {
      name: "Add-ons",
      price: "Priced per job",
      desc:
        "Ozone odor treatment $40-$75 · Dog hair $25-$50 · Stains $25-$50 · " +
        "Paint correction $100-$150 · Engine detail $40 · Headlight restoration $40 · " +
        "Hard water removal $25-$75 · Decal removal $25-$100 · Wheel well undercoat $25-$100",
    },
  ],

  // --- Why choose us (sourced facts only) -------------------------------
  trustPoints: [
    { title: "Over 10 years of experience", text: "A complete detail shop, not a pop-up." },
    { title: "Prices up front", text: "Every service has a published price range." },
    { title: "Easy to find", text: "9688 W Fairview Ave, inside the Meineke building." },
  ],

  // --- Reviews ----------------------------------------------------------
  // SAMPLES ONLY. Replace with real reviews (with permission) before any use.
  reviews: [
    {
      name: "Sample Customer A.",
      stars: 5,
      text: "Sample review. Dog hair everywhere and it came back spotless.",
      isSample: true,
    },
    {
      name: "Sample Customer B.",
      stars: 5,
      text: "Sample review. Headlights look new again and the price matched the menu.",
      isSample: true,
    },
    {
      name: "Sample Customer C.",
      stars: 5,
      text: "Sample review. Easy drop-off on Fairview and the paint has real gloss now.",
      isSample: true,
    },
  ],

  // --- Location & hours -------------------------------------------------
  serviceAreas: ["Boise, ID 83704"],
  serviceAreaNote:
    "Shop: 9688 W Fairview Ave, Boise, ID 83704 (inside the Meineke building).",
  // Mobile / off-site service. Hidden on the page while it is a placeholder;
  // replace with a real sentence (e.g. "Mobile service available in Boise.")
  // and it is appended to the note above automatically.
  mobileService: "[UNKNOWN - confirm with owner]",
  // Hours: most recently dated public listing (RinseRadar, last confirmed Aug 2025).
  // Another directory lists different hours, so these are marked unconfirmed.
  hours: [
    ["Mon-Fri", "9:30 AM - 6:00 PM"],
    ["Sat-Sun", "Closed"],
    ["Note", "Per public listing (Aug 2025). Call to confirm."],
  ],
};
/* ======================= END OF BUSINESS CONFIG ====================== */

/* ---------------------------------------------------------------------
   Below this line: the code that puts CONFIG onto the page.
   --------------------------------------------------------------------- */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const HAS_EMAIL = /^[^\s@\[\]]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email);

  // A config value is "known" when it is non-empty and not a placeholder.
  const isKnown = (v) => typeof v === "string" && v.trim() !== "" && !/\[UNKNOWN/i.test(v);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const CHECK_SVG =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
    '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function applyBrand() {
    const root = document.documentElement.style;
    root.setProperty("--brand", CONFIG.brandColor);
    root.setProperty("--brand-dark", CONFIG.brandDark);
    root.setProperty("--accent", CONFIG.accentColor);
  }

  function applyMeta() {
    document.title = CONFIG.businessName + " | Car Detailing in " + CONFIG.town + " (concept demo)";
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", CONFIG.seoDescription);
  }

  function applySimpleText() {
    // Any element with data-text="key" gets CONFIG[key] as its text.
    $$("[data-text]").forEach((node) => {
      const value = CONFIG[node.dataset.text];
      if (typeof value === "string") node.textContent = value;
    });
    $$("[data-tel]").forEach((a) => a.setAttribute("href", "tel:" + CONFIG.phoneLink));
    // Only build mailto links from a real address; a placeholder stays plain text.
    $$("[data-mailto]").forEach((a) => {
      if (HAS_EMAIL) a.setAttribute("href", "mailto:" + CONFIG.email);
      else a.removeAttribute("href");
    });
    // The footer email line only appears once a real address is configured.
    $$("[data-email-item]").forEach((item) => (item.hidden = !HAS_EMAIL));
    $$("[data-year]").forEach((n) => (n.textContent = String(new Date().getFullYear())));
  }

  function renderBadges() {
    const list = $("#hero-badges");
    if (!list) return;
    list.replaceChildren();
    CONFIG.heroBadges.forEach((text) => {
      const li = el("li");
      li.innerHTML = CHECK_SVG;
      li.append(el("span", "", text));
      list.append(li);
    });
  }

  function renderServices() {
    const grid = $("#services-grid");
    if (!grid) return;
    grid.replaceChildren();
    CONFIG.services.forEach((s) => {
      const card = el("article", "card service-card");
      card.append(el("h3", "", s.name));
      const price = el("p", "price");
      // "From $X" only for a single starting price; ranges show as-is.
      const isSingle = /\d/.test(s.price) && !/-/.test(s.price);
      if (isSingle) price.append(el("span", "from", "From "));
      price.append(document.createTextNode(s.price));
      card.append(price);
      card.append(el("p", "service-desc", s.desc));
      const link = el("a", "text-link", "Get a quote");
      link.href = "#quote";
      link.dataset.service = s.name;
      link.setAttribute("aria-label", "Get a quote for " + s.name);
      card.append(link);
      grid.append(card);
    });

    const select = $("#q-service");
    if (select) {
      select.replaceChildren(el("option", "", "Not sure yet"));
      select.firstChild.value = "";
      CONFIG.services.forEach((s) => {
        const opt = el("option", "", s.name);
        opt.value = s.name;
        select.append(opt);
      });
    }

    // "Get a quote" on a card pre-selects that service in the form.
    grid.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-service]");
      if (link && select) select.value = link.dataset.service;
    });
  }

  function renderTrust() {
    const list = $("#trust-list");
    if (!list) return;
    list.replaceChildren();
    CONFIG.trustPoints.forEach((t) => {
      const li = el("li", "trust-item");
      const icon = el("span", "trust-icon");
      icon.innerHTML = CHECK_SVG;
      const body = el("div");
      body.append(el("h3", "", t.title), el("p", "", t.text));
      li.append(icon, body);
      list.append(li);
    });
  }

  function renderReviews() {
    const grid = $("#reviews-grid");
    if (!grid) return;
    grid.replaceChildren();
    let anySample = false;
    CONFIG.reviews.forEach((r) => {
      const fig = el("figure", "card review-card");
      if (r.isSample) {
        anySample = true;
        fig.append(el("span", "sample-badge", "Sample review"));
      }
      const stars = el("p", "stars", "★".repeat(r.stars) + "☆".repeat(Math.max(0, 5 - r.stars)));
      stars.setAttribute("role", "img");
      stars.setAttribute("aria-label", r.stars + " out of 5 stars");
      const quote = el("blockquote");
      quote.append(el("p", "", "\u201C" + r.text + "\u201D"));
      fig.append(stars, quote, el("figcaption", "", r.name));
      grid.append(fig);
    });
    const notice = $("#sample-notice");
    if (notice) notice.hidden = !anySample;
  }

  function renderAreaAndHours() {
    const areas = $("#area-list");
    if (areas) {
      areas.replaceChildren();
      CONFIG.serviceAreas.forEach((a) => areas.append(el("li", "", a)));
    }
    const note = $('[data-text="serviceAreaNote"]');
    if (note) {
      const parts = [CONFIG.serviceAreaNote, CONFIG.mobileService].filter(isKnown);
      note.textContent = parts.join(" ");
      note.hidden = parts.length === 0;
    }
    const tbody = $("#hours-body");
    if (tbody) {
      tbody.replaceChildren();
      CONFIG.hours.forEach(([day, time]) => {
        const tr = el("tr");
        const th = el("th", "", day);
        th.scope = "row";
        tr.append(th, el("td", "", time));
        tbody.append(tr);
      });
    }
  }

  function wireForm() {
    const form = $("#quote-form");
    const status = $("#form-status");
    if (!form) return;

    if (CONFIG.formAction) {
      form.action = CONFIG.formAction;
      form.method = "POST";
      return;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      if (!HAS_EMAIL) {
        // Preview: no destination configured, so nothing is sent.
        // Reuses the amber .sample-notice callout so it stands out under the button.
        if (status) {
          status.classList.add("sample-notice");
          status.textContent =
            "Preview only. This form goes live when your site launches. To book now, call " +
            CONFIG.phoneDisplay + ".";
        }
        return;
      }

      const data = new FormData(form);
      const lines = [
        "Name: " + data.get("name"),
        "Phone: " + data.get("phone"),
        "Email: " + (data.get("email") || "-"),
        "Vehicle: " + (data.get("vehicle") || "-"),
        "Service: " + (data.get("service") || "Not sure yet"),
        "Preferred date: " + (data.get("date") || "-"),
        "",
        String(data.get("message") || ""),
      ];
      const subject = "Quote request from " + data.get("name");
      window.location.href =
        "mailto:" + CONFIG.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      if (status) {
        status.classList.remove("sample-notice");
        status.textContent =
          "Your email app should open with your request filled in. If it doesn't, call us on " +
          CONFIG.phoneDisplay + ".";
      }
    });
  }

  applyBrand();
  applyMeta();
  applySimpleText();
  renderBadges();
  renderServices();
  renderTrust();
  renderReviews();
  renderAreaAndHours();
  wireForm();
})();
