/* =========================================================
   SAFITIME CLEANING SERVICES - WEBSITE SCRIPT
   No build step needed. Edit this file, save, upload to GitHub.

   Sections:
   1. SETTINGS      - contact details and the quote-form switch
   2. CONTENT       - services, areas, blog topics
   3. SMALL HELPERS - icons and reusable pieces
   4. PAGES         - one function per page
   5. QUOTE FORM    - property -> services picker + sending
   6. ROUTER        - shows the right page for the web address
   ========================================================= */


/* =========================================================
   1. SETTINGS
   ========================================================= */

// To receive quote requests by email automatically:
//   1. Make a free form at https://formspree.io (takes 2 minutes)
//   2. Paste its address between the quotes below, e.g. "https://formspree.io/f/abcdwxyz"
// If you leave it empty, the form opens the visitor's email app with the
// request already written, addressed to the email below.
const FORM_ENDPOINT = "";

const PHONE_DISPLAY = "0745 491710";
const PHONE_LINK = "tel:+254745491710";
const EMAIL = "info@safitimecleaning.com";


/* =========================================================
   2. CONTENT
   ========================================================= */

const IMG = {
  hero: "https://safitimecleaning.com/wp-content/uploads/2023/09/safitime-house-cleaning.webp",
  office: "https://safitimecleaning.com/wp-content/uploads/2023/09/safitime-Office-clean.webp",
  home: "https://safitimecleaning.com/wp-content/uploads/2023/09/safitime-apartment-cleaing-services.webp",
  specialist: "https://safitimecleaning.com/wp-content/uploads/elementor/thumbs/safitime-Seats-Cleaning-qd0qrugm0aczfzzcto7vmcijzhdxp2a1ggu623fix4.webp",
  logo: "images/logo.png",
};

const services = [
  { slug: "house-cleaning", number: "01", name: "House Cleaning", short: "A considered reset for living rooms, bedrooms, kitchens, bathrooms, halls, and stairs.", image: IMG.home, icon: "⌂", includes: ["Dusting furniture and surfaces", "Vacuuming, sweeping, and mopping", "Kitchen surfaces, worktops, doors, handles, appliances, and floors", "Bathroom sinks, tiles, toilets, bathtubs, showers, floors, and mirrors", "Optional linen changes and selected additional requests, subject to confirmation"] },
  { slug: "office-cleaning", number: "02", name: "Office Cleaning", short: "Clear, welcoming workspaces from reception to restroom, with specialist requests discussed directly.", image: IMG.office, icon: "▦", includes: ["Workstations, desks, chairs, shelves, keyboards, and telephones", "Carpets and hard floors", "Conference rooms, common areas, kitchens, and break rooms", "Restrooms, reception areas, halls, and staircases", "Wastebasket emptying, glass cleaning, replenishment, and optional deep cleaning"] },
  { slug: "apartment-cleaning", number: "03", name: "Apartment Cleaning", short: "A practical, customised cleaning experience for apartment spaces.", image: IMG.home, icon: "◫", includes: ["Dusting", "Mopping", "Vacuuming", "Kitchen cleaning", "Bathroom cleaning"] },
  { slug: "sofa-set-cleaning", number: "04", name: "Sofa Set Cleaning", short: "Thorough vacuuming, stain removal, and fabric sanitisation for the pieces people use most.", image: IMG.specialist, icon: "◒", includes: ["Thorough vacuuming", "Stain removal", "Fabric sanitisation", "Cleaning for homes, offices, or vehicles where applicable"] },
  { slug: "carpet-cleaning", number: "05", name: "Carpet Cleaning", short: "Deep cleaning designed to restore freshness and support a longer-lasting carpet.", image: IMG.specialist, icon: "▧", includes: ["Deep cleaning", "Stain removal", "Deodorising", "Eco-friendly products", "Cleaning intended to restore freshness and extend carpet life"] },
  { slug: "post-construction-cleaning", number: "06", name: "Post-Construction Cleaning", short: "A careful final pass for construction debris, surfaces, fixtures, windows, and glass.", image: IMG.office, icon: "⌁", includes: ["Debris removal", "Deep cleaning of surfaces", "Window and glass cleaning", "Fixture dusting", "Preparing construction sites for use"] },
  { slug: "kitchen-cleaning", number: "07", name: "Kitchen Cleaning", short: "Focused cleaning for worktops, appliances, cabinets, grease, grime, and food particles.", image: IMG.home, icon: "◇", includes: ["Countertops and sinks", "Cookers and ovens", "Cabinets", "Grease, grime, and food-particle removal", "Sanitising and deodorising"] },
  { slug: "window-cleaning", number: "08", name: "Window Cleaning", short: "Interior and exterior window care using eco-friendly cleaning solutions.", image: IMG.office, icon: "▢", includes: ["Interior and exterior window cleaning", "Dirt, grime, and smudge removal", "Eco-friendly cleaning solutions", "Streak-free results as a service objective, not an unconditional guarantee"] },
  { slug: "mattress-cleaning", number: "09", name: "Mattress Cleaning", short: "Deep cleaning, stain removal, and sanitisation for a fresher sleeping environment.", image: IMG.specialist, icon: "—", includes: ["Deep cleaning", "Stain removal", "Sanitisation", "Non-toxic and eco-friendly products", "Dust-mite, allergen, and bacteria reduction only as stated on the source page; no medical guarantees"] },
];

// Which services are offered for each property type in the quote form
const propertyServiceMap = {
  House: ["house-cleaning", "kitchen-cleaning", "sofa-set-cleaning", "carpet-cleaning", "window-cleaning", "mattress-cleaning"],
  Apartment: ["apartment-cleaning", "kitchen-cleaning", "sofa-set-cleaning", "carpet-cleaning", "window-cleaning", "mattress-cleaning"],
  Office: ["office-cleaning", "carpet-cleaning", "window-cleaning", "kitchen-cleaning"],
  "Post-construction": ["post-construction-cleaning", "window-cleaning", "kitchen-cleaning", "carpet-cleaning"],
  Other: services.map((s) => s.slug),
};

const propertyServiceCopy = {
  House: "Routine home cleaning plus the rooms and furnishings most often requested.",
  Apartment: "Apartment care with focused options for kitchens, soft furnishings, windows, and bedrooms.",
  Office: "Workspace cleaning with practical options for floors, windows, kitchens, and shared areas.",
  "Post-construction": "A handover-ready clean for dust, debris, windows, kitchens, and finished surfaces.",
  Other: "Choose any service that matches your space, then explain the details below.",
};

const areas = ["Brookside", "Muthithi Road", "Raphta Road", "Lavington", "Hurlingham", "Embakasi", "Donholm", "Zimmerman", "TRM", "Mirema", "South B and South C", "Nairobi West", "Syokimau", "Imara Daima", "Karen", "Ngong", "Lenana", "Upperhill", "Ruiru", "Kasarani", "Pangani", "Thome", "Ngara", "Juja", "Jacaranda", "Nairobi County", "Maziwa", "Muthangari", "Gigiri", "Ruaka", "Loresho", "Spring Valley", "Muthiga", "Kahawa", "Riverside", "Kitisuru", "Roysambu", "Parklands", "Muthaiga", "Runda"];

const blogTopics = ["Benefits of Professional Carpet Cleaning Services", "Benefits of Professional Office Cleaning Services", "The Benefits of Deep Cleaning Services", "Deep Cleaning vs Regular Cleaning Services in Nairobi", "Cost of Office Deep Cleaning Services", "Complete Guide to Deep House Cleaning Service", "Complete Guide to Car Interior Cleaning Services", "Choosing a Cleaning Company in Kenya"];

// Past-work filter tabs -> which services each tab shows
const workCategories = {
  "All work": null,
  Residential: ["house-cleaning", "apartment-cleaning", "kitchen-cleaning", "mattress-cleaning"],
  Workplace: ["office-cleaning", "post-construction-cleaning", "window-cleaning"],
  "Specialist care": ["sofa-set-cleaning", "carpet-cleaning"],
};


/* =========================================================
   3. SMALL HELPERS
   ========================================================= */

// Icons (from the free Lucide icon set)
const ICONS = {
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
};

const icon = (name, size = 24) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const $ = (selector) => document.querySelector(selector);
const arrow = (size = 17) => icon("arrow-up-right", size);

// Small reusable building blocks
const eyebrow = (text) => `<p class="eyebrow"><span class="leaf-dot">${icon("leaf", 12)}</span>${text}</p>`;
const button = (href, text, secondary = false) =>
  `<a href="#${href}" class="button ${secondary ? "button-outline" : "button-leaf"}">${text}${arrow()}</a>`;
const sectionIntro = (kicker, title, text) =>
  `<div class="section-intro">${eyebrow(kicker)}<h2>${title}</h2><p>${text}</p></div>`;
const pageHero = (label, title, text, image) =>
  `<section class="page-hero"><div class="container page-hero-grid"><div>${eyebrow(label)}<h1>${title}</h1><p>${text}</p></div>${image ? `<div class="page-hero-image"><img src="${image}" alt="" /></div>` : ""}</div></section>`;

function header(path) {
  const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Past work", "/past-work"], ["Service areas", "/service-areas"], ["Blog", "/blog"], ["Contact", "/contact"]];
  return `
    <header class="site-header">
      <div class="utility"><span>Nairobi · Residential &amp; commercial cleaning</span><a href="${PHONE_LINK}">${icon("phone", 14)} ${PHONE_DISPLAY}</a></div>
      <div class="nav-wrap">
        <a href="#/" class="brand brand-logo"><img src="${IMG.logo}" alt="Safitime Cleaning Services" /></a>
        <nav class="main-nav" id="main-nav">
          ${links.map(([label, href]) => `<a href="#${href}" class="${path === href ? "active" : ""}">${label}</a>`).join("")}
          <a href="#/quote" class="nav-quote">Get a free quote ${arrow(16)}</a>
        </nav>
        <button class="menu-button" aria-label="Open menu">${icon("menu")}</button>
      </div>
    </header>
    <div class="mobile-rail"><a href="${PHONE_LINK}">${icon("phone", 16)} Call Safitime</a><a href="#/quote">Request a quote ${arrow(16)}</a></div>`;
}

function footer() {
  const social = (url, label, name) => `<a href="${url}" target="_blank" rel="noreferrer" aria-label="Safitime on ${label}">${icon(name, 19)}</a>`;
  return `
    <footer>
      <div class="footer-grid">
        <div class="footer-about">
          <a href="#/" class="brand brand-logo footer-brand"><img src="${IMG.logo}" alt="Safitime Sparkling Clean" /></a>
          <h3>About Us</h3>
          <p>Safitime Cleaning Services is a professional cleaning company committed to clean environments in residential and commercial spaces across Nairobi.</p>
          <div class="social-links" aria-label="Safitime social media">
            ${social("https://www.facebook.com/safitimekenya", "Facebook", "facebook")}
            ${social("https://www.instagram.com/safitimecleaning/", "Instagram", "instagram")}
            ${social("https://twitter.com/SafitimeN", "Twitter", "twitter")}
            ${social("https://www.youtube.com/channel/UChiIoHQ5YgYrF2InQv1f_0w", "YouTube", "youtube")}
          </div>
        </div>
        <div class="footer-contact">
          <p class="footer-label">Contact</p>
          <strong>Phone</strong><a href="${PHONE_LINK}">0745491710</a>
          <strong>Email Address</strong><a href="mailto:${EMAIL}">${EMAIL}</a>
          <strong>Location</strong><span>Muthangari Gardens,<br />Lavington, Nairobi, Kenya</span>
        </div>
        <div class="footer-links">
          <p class="footer-label">Quick Links</p>
          <a href="#/">Home</a><a href="#/about">About</a><a href="#/services">Services</a><a href="#/past-work">Past Work</a><a href="#/service-areas">Service Areas</a><a href="#/contact">Contact Us</a>
        </div>
        <div class="footer-cta">
          <span class="eyebrow">Need a cleaner space?</span>
          <h3>Let’s make the next step simple.</h3>
          <a href="#/quote" class="button button-leaf">Get a free quote ${arrow()}</a>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2023–2025 Safitime Cleaning Services</span><span>Information based on the company website. Availability should be confirmed when requesting a quote.</span></div>
    </footer>`;
}

// Wraps every page with the header and footer
const page = (path, content) => `<div class="app">${header(path)}${content}${footer()}</div>`;

const serviceCard = (s) => `
  <a href="#/${s.slug}" class="service-card">
    <div class="card-image"><img src="${s.image}" alt="${s.name} service" /><span>${s.icon}</span></div>
    <div class="card-body">
      <div class="card-top"><span>${s.number}</span>${arrow()}</div>
      <h3>${s.name}</h3><p>${s.short}</p><span class="card-link">View service</span>
    </div>
  </a>`;

const quoteCta = () => `
  <section class="quote-cta"><div class="container quote-cta-inner">
    <div>${eyebrow("Let’s talk about your space")}<h2>Get a free cleaning quotation.</h2><p>Tell us what you need. The Safitime team can discuss the appropriate service and provide further information.</p></div>
    ${button("/quote", "Request my free quote")}
  </div></section>`;


/* =========================================================
   4. PAGES
   ========================================================= */

function homePage() {
  const steps = [["01", "Tell us what you need", "Submit the quotation form or contact the team."], ["02", "Discuss your space", "Safitime evaluates the cleaning requirements."], ["03", "Receive a plan and quote", "Discuss the strategy, duration, materials, and cost."], ["04", "Schedule the service", "Confirm the date and cleaning arrangements directly."]];
  return `<main>
    <section class="hero">
      <div class="hero-copy">
        ${eyebrow("Nairobi-based cleaning partner")}
        <h1>Clean spaces,<br /><em>clearly handled.</em></h1>
        <p>Safitime Cleaning Services helps keep homes, apartments, offices, and post-construction spaces clean, hygienic, and welcoming.</p>
        <div class="hero-actions">${button("/quote", "Get a free cleaning quotation")}<a href="${PHONE_LINK}" class="text-link">${icon("phone", 17)} Call ${PHONE_DISPLAY}</a></div>
        <div class="hero-note"><span>01</span><span>Residential + commercial cleaning<br />across Nairobi</span></div>
      </div>
      <div class="hero-image"><img src="${IMG.hero}" alt="Professional cleaner working in a bright Nairobi apartment" /><div class="hero-stamp">Thoughtful<br /><strong>cleaning</strong><br />for real spaces</div></div>
    </section>

    <section class="intro-band"><div class="container intro-grid">
      <div class="big-index">01</div>
      <div>${eyebrow("Why Safitime")}<h2>Professional care for the spaces that matter.</h2></div>
      <div><p>From a home refresh to a workplace clean, the published Safitime approach is straightforward: trained cleaning professionals, eco-friendly products, advanced cleaning techniques, and a plan shaped around your space.</p>${button("/about", "Meet Safitime", true)}</div>
    </div></section>

    <section class="section services-section"><div class="container">
      ${sectionIntro("The service menu", "Choose the clean your space is asking for.", "Explore the published services, then tell us what you need. Each page keeps the scope clear so your quote conversation starts in the right place.")}
      <div class="service-grid">${services.map(serviceCard).join("")}</div>
      <div class="center-link"><a href="#/services" class="text-link">View all services ${arrow()}</a></div>
    </div></section>

    <section class="split-feature">
      <div class="feature-image"><img src="${IMG.home}" alt="Freshly cleaned apartment kitchen and living area" /></div>
      <div class="feature-copy">
        ${eyebrow("Residential cleaning")}<h2>A healthier, more comfortable home.</h2>
        <p>Domestic cleaning covers living rooms and bedrooms, dusting furniture and surfaces, mirror cleaning, vacuuming, sweeping, and mopping. Kitchens, bathrooms, hallways, and stairs can be included, with optional requests discussed and confirmed directly.</p>
        ${button("/house-cleaning", "Explore house cleaning")}
      </div>
    </section>

    <section class="process-section"><div class="container">
      ${sectionIntro("How it works", "A clear path from need to clean.", "No complicated booking maze. Tell the team about your space, discuss what is needed, and confirm the arrangements directly with Safitime.")}
      <div class="process-grid">${steps.map(([num, title, text]) => `<div class="process-item"><span>${num}</span><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>
    </div></section>

    <section class="work-teaser"><div class="container work-grid">
      <div>${eyebrow("Past work, by category")}<h2>See the spaces we help bring back into rhythm.</h2><p>Browse a simple visual index by service category. This gallery is designed to help you identify the right conversation for your own space.</p>${button("/past-work", "Browse past work")}</div>
      <div class="work-collage"><img src="${IMG.office}" alt="Clean office workstation" /><img src="${IMG.specialist}" alt="Sofa and carpet cleaning detail" /><div class="collage-label">Work index<br /><strong>01—09</strong></div></div>
    </div></section>

    ${quoteCta()}
  </main>`;
}

function aboutPage() {
  const principles = ["A plan shaped around your space.", "Eco-friendly products and techniques.", "A simple route to a quotation enquiry."];
  return `<main>
    ${pageHero("About Safitime", "Cleaning that feels <em>considered.</em>", "Safitime Cleaning Services is a professional cleaning company committed to providing clean environments in residential and commercial areas.", IMG.hero)}
    <section class="section story-section"><div class="container story-grid">
      <div class="big-index">02</div>
      <div>
        ${eyebrow("The Safitime approach")}<h2>Reliable, hygienic, and straightforward.</h2>
        <p>Safitime is Nairobi-based, with a focus on residential and commercial cleaning. The published service offer includes trained cleaning professionals, eco-friendly products and cleaning techniques, advanced cleaning techniques, and cleaning plans tailored to the customer’s space.</p>
        <p>Because every space has its own requirements, the most useful next step is a direct conversation about what needs to be cleaned, where it is, and when you would like the service.</p>
        ${button("/quote", "Talk about your space")}
      </div>
      <div class="about-aside">
        <div><strong>Based in</strong><span>Muthangari Gardens,<br />Lavington, Nairobi</span></div>
        <div><strong>For</strong><span>Residential and<br />commercial spaces</span></div>
        <div><strong>Ask for</strong><span>A free quotation<br />enquiry</span></div>
      </div>
    </div></section>
    <section class="dark-panel"><div class="container dark-panel-grid">
      <div>${eyebrow("What matters")}<h2>Clarity is part of the clean.</h2></div>
      <div class="principles">${principles.map((item, i) => `<div><span>0${i + 1}</span><p>${item}</p></div>`).join("")}</div>
    </div></section>
    ${quoteCta()}
  </main>`;
}

function servicesPage() {
  const row = (s) => `<a href="#/${s.slug}" class="service-row"><span class="row-number">${s.number}</span><img src="${s.image}" alt="" /><div><h2>${s.name}</h2><p>${s.short}</p></div>${arrow(22)}</a>`;
  return `<main>
    ${pageHero("The service menu", "A clearer way to choose <em>your clean.</em>", "Explore the published Safitime services. Each one has its own page so you can understand the scope before requesting a free quotation.")}
    <section class="section"><div class="container"><div class="service-list">${services.map(row).join("")}</div></div></section>
    ${quoteCta()}
  </main>`;
}

function servicePage(s) {
  return `<main>
    ${pageHero(`Services / ${s.number}`, `${s.name}<br /><em>made simple.</em>`, s.short, s.image)}
    <section class="section service-detail"><div class="container detail-grid">
      <div>
        ${eyebrow("Published scope")}<h2>What this service can include.</h2>
        <p>Use this as a starting point for your conversation with Safitime. The exact requirements, materials, timing, and cost should be confirmed when requesting a quote.</p>
        <ul class="check-list">${s.includes.map((item) => `<li><span>${icon("check", 15)}</span>${item}</li>`).join("")}</ul>
        ${button(`/quote?service=${encodeURIComponent(s.slug)}`, `Request a quote for ${s.name.toLowerCase()}`)}
      </div>
      <div class="scope-card">
        <span class="scope-number">${s.number}</span><h3>Who it is for</h3>
        <p>${s.name} can be discussed for homes, apartments, offices, or other spaces where applicable. Tell the team about your space so the cleaning approach can be shaped around it.</p>
        <a href="#/contact" class="text-link">Contact Safitime ${arrow()}</a>
      </div>
    </div></section>
    <section class="related-section"><div class="container">
      ${sectionIntro("Keep exploring", "Related services", "If the scope is bigger than one room, combine the conversation across the services that fit your space.")}
      <div class="related-grid">${services.filter((x) => x.slug !== s.slug).slice(0, 3).map(serviceCard).join("")}</div>
    </div></section>
  </main>`;
}

/* ---- Past work (with filter tabs) ---- */
let activeCategory = "All work";

const workTabs = () => Object.keys(workCategories).map((c) => `<button class="${c === activeCategory ? "active" : ""}" data-category="${c}">${c}</button>`).join("");
const workGallery = () => {
  const allowed = workCategories[activeCategory];
  const list = allowed ? services.filter((s) => allowed.includes(s.slug)) : services;
  return list.map((s, i) => `<a href="#/${s.slug}" class="gallery-card gallery-${i % 3}"><img src="${s.image}" alt="${s.name} past work category" /><div class="gallery-overlay"><span>${s.number}</span><h3>${s.name}</h3>${arrow(18)}</div></a>`).join("");
};

function pastWorkPage() {
  activeCategory = "All work";
  return `<main>
    ${pageHero("Past work / category index", "See the work <em>by category.</em>", "A simple visual guide to the kinds of spaces Safitime helps keep clean. Select a category to narrow the view, then open a service page for its published scope.")}
    <section class="section gallery-section"><div class="container">
      <div class="filter-tabs" id="work-tabs">${workTabs()}</div>
      <div class="gallery-grid" id="work-gallery">${workGallery()}</div>
      <p class="gallery-note">Images shown here are drawn from the service imagery published on the Safitime website. Ask Safitime about availability and the specific work needed for your space.</p>
    </div></section>
    ${quoteCta()}
  </main>`;
}

/* ---- Service areas (with search box) ---- */
function areaList(query = "") {
  const visible = areas.filter((a) => a.toLowerCase().includes(query.toLowerCase()));
  const items = visible.map((a, i) => `<span><b>${String(i + 1).padStart(2, "0")}</b>${a}</span>`).join("");
  return items + (visible.length === 0 ? "<p>No listed area matches that search. Please contact Safitime for details.</p>" : "");
}

function serviceAreasPage() {
  return `<main>
    ${pageHero("Service areas", "Cleaning services <em>across Nairobi.</em>", "The following areas are listed on the company website. Availability should be confirmed when requesting a quote.")}
    <section class="section areas-section"><div class="container areas-grid">
      <div>
        ${eyebrow("Check your area")}<h2>Find your neighbourhood.</h2>
        <p>Search the published list below. Safitime can confirm whether the service you need is available for your exact location.</p>
        <label class="search-label" for="area-search">Search service areas</label>
        <input id="area-search" placeholder="Type a neighbourhood" autocomplete="off" />
      </div>
      <div class="area-list" id="area-list">${areaList()}</div>
    </div></section>
    ${quoteCta()}
  </main>`;
}

function blogPage() {
  return `<main>
    ${pageHero("Blog topics", "Useful ideas for a <em>cleaner routine.</em>", "Explore the topics already published on the Safitime website. Article details such as dates and authors are not added here unless verified.")}
    <section class="section blog-section"><div class="container blog-grid">
      ${blogTopics.map((topic, i) => `<article class="blog-card"><span>${String(i + 1).padStart(2, "0")}</span><h2>${topic}</h2><p>Published topic from the Safitime website.</p><a href="https://safitimecleaning.com/" target="_blank" rel="noreferrer" class="text-link">Read on safitimecleaning.com ${arrow(16)}</a></article>`).join("")}
    </div></section>
    ${quoteCta()}
  </main>`;
}

function contactPage() {
  return `<main>
    ${pageHero("Contact Safitime", "Let’s talk about <em>your space.</em>", "Tell us what needs cleaning and the Safitime team can discuss the appropriate service and provide further information.")}
    <section class="section contact-section"><div class="container contact-grid">
      <div class="contact-details">
        ${eyebrow("Direct contact")}<h2>Choose the route that works for you.</h2>
        <a class="contact-line" href="${PHONE_LINK}"><span>${icon("phone", 20)}</span><div><small>Phone</small><strong>${PHONE_DISPLAY}</strong></div></a>
        <a class="contact-line" href="mailto:${EMAIL}"><span>@</span><div><small>Email address</small><strong>${EMAIL}</strong></div></a>
        <div class="contact-line"><span>⌖</span><div><small>Location</small><strong>Muthangari Gardens, Lavington,<br />Nairobi, Kenya</strong></div></div>
        <p class="contact-note">Please confirm service availability for your area when requesting a quote.</p>
      </div>
      ${quoteFormHtml()}
    </div></section>
  </main>`;
}

function confirmationPage() {
  return `<main><section class="confirmation"><div class="confirmation-inner">
    <span class="success-icon">${icon("check")}</span>${eyebrow("Thank you")}
    <h1>Your quotation request is <em>on its way.</em></h1>
    <p>Safitime will review the request and respond through the contact details you provided. If you would rather speak directly, call or email the team.</p>
    <div class="confirmation-actions"><a href="${PHONE_LINK}" class="button button-leaf">${icon("phone", 17)} ${PHONE_DISPLAY}</a><a href="mailto:${EMAIL}" class="button button-outline">Email Safitime ${arrow()}</a></div>
    <a href="#/" class="text-link">Return to the home page ${icon("chevron-right", 17)}</a>
  </div></section></main>`;
}

function notFoundPage() {
  return `<main><section class="confirmation"><div class="confirmation-inner">
    ${eyebrow("404")}<h1>This page took a wrong turn.</h1><p>Try the service menu or return home.</p>${button("/", "Back to home")}
  </div></section></main>`;
}


/* =========================================================
   5. QUOTE FORM
   ========================================================= */

const quote = { property: "", services: [], sending: false };

function pickerHtml() {
  const available = quote.property ? services.filter((s) => propertyServiceMap[quote.property].includes(s.slug)) : [];
  const choices = available.map((s) => `
    <label class="service-choice${quote.services.includes(s.slug) ? " selected" : ""}">
      <input type="checkbox" name="services" value="${s.slug}"${quote.services.includes(s.slug) ? " checked" : ""} />
      <span><strong>${s.name}</strong><small>${s.short}</small></span>
    </label>`).join("");
  const showNote = quote.property && quote.services.length === 0;
  return `<fieldset class="full service-picker" id="service-picker"${quote.property ? "" : " disabled"}>
    <legend>Services required <span>${quote.property ? propertyServiceCopy[quote.property] : "Choose a property type first"}</span></legend>
    <div class="service-choice-grid">${choices}</div>
    <p class="service-picker-note" id="service-note"${showNote ? "" : " hidden"}>Select one or more services to continue.</p>
  </fieldset>`;
}

function quoteFormHtml() {
  return `<form class="form-card" id="quote-form">
    <div class="form-head">${eyebrow("Free quotation")}<h2>Tell us what you need.</h2><p>Choose your property type first, then select every service you would like included in one quotation request.</p></div>
    <div class="form-grid">
      <label>Name<input required name="name" placeholder="Your name" /></label>
      <label>Phone number<input required name="phone" placeholder="${PHONE_DISPLAY}" /></label>
      <label>Email<input required type="email" name="email" placeholder="you@example.com" /></label>
      <label>Property type<select required name="property"><option value="">Choose one</option>${Object.keys(propertyServiceMap).map((p) => `<option>${p}</option>`).join("")}</select></label>
      ${pickerHtml()}
      <label>Nairobi area<input required name="area" placeholder="e.g. Lavington" /></label>
      <label>Preferred date<input type="date" name="date" /></label>
      <label>Cleaning frequency<select name="frequency"><option>Not sure</option><option>One-time</option><option>Weekly</option><option>Fortnightly</option><option>Monthly</option></select></label>
      <label class="full">Approximate property size<input name="size" placeholder="e.g. 2-bedroom apartment" /></label>
      <label class="full">Additional details<textarea name="details" rows="4" placeholder="Tell us anything useful about the space or cleaning request."></textarea></label>
    </div>
    <label class="consent"><input type="checkbox" required /> I consent to Safitime contacting me about this quotation enquiry.</label>
    <p class="service-picker-note" id="form-error" hidden>We could not send your request. Please try again or call Safitime directly.</p>
    <button class="button button-leaf" type="submit" id="submit-btn" disabled>Request my free quote ${arrow()}</button>
  </form>`;
}

// Keeps the "Request my free quote" button in the right state
function updateSubmitButton() {
  const btn = $("#submit-btn");
  if (!btn) return;
  btn.disabled = !quote.property || quote.services.length === 0 || quote.sending;
  btn.innerHTML = `${quote.sending ? "Sending your request…" : "Request my free quote"} ${arrow()}`;
}

async function sendQuote(form) {
  const f = new FormData(form);
  const names = quote.services.map((slug) => services.find((s) => s.slug === slug).name);
  const data = {
    name: f.get("name"),
    phone: f.get("phone"),
    email: f.get("email"),
    propertyType: quote.property,
    services: names.join(", "),
    area: f.get("area"),
    preferredDate: f.get("date") || "-",
    frequency: f.get("frequency") || "-",
    propertySize: f.get("size") || "-",
    details: f.get("details") || "-",
  };

  // Option A: send automatically through Formspree
  if (FORM_ENDPOINT) {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: `New quotation request from ${data.name}`, ...data }),
    });
    if (!response.ok) throw new Error("Form service refused the request");
    return;
  }

  // Option B (no setup): open the visitor's email app with the request pre-written
  const body = [
    `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`,
    `Property type: ${data.propertyType}`, `Services: ${data.services}`, `Area: ${data.area}`,
    `Preferred date: ${data.preferredDate}`, `Frequency: ${data.frequency}`,
    `Property size: ${data.propertySize}`, ``, `Details:`, data.details,
  ].join("\n");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Quotation request - " + data.name)}&body=${encodeURIComponent(body)}`;
}


/* =========================================================
   6. ROUTER  (the part of the address after the # decides the page)
   e.g.  index.html#/about   or   index.html#/carpet-cleaning
   ========================================================= */

function currentRoute() {
  const raw = window.location.hash.slice(1) || "/";
  const [path, query = ""] = raw.split("?");
  return { path, params: new URLSearchParams(query) };
}

function render() {
  const { path, params } = currentRoute();
  const service = services.find((s) => path === `/${s.slug}`);
  let content;

  if (path === "/") content = homePage();
  else if (path === "/about") content = aboutPage();
  else if (path === "/services") content = servicesPage();
  else if (path === "/past-work") content = pastWorkPage();
  else if (path === "/service-areas") content = serviceAreasPage();
  else if (path === "/blog") content = blogPage();
  else if (path === "/contact" || path === "/quote") {
    const wanted = params.get("service");
    quote.property = "";
    quote.sending = false;
    quote.services = services.some((s) => s.slug === wanted) ? [wanted] : [];
    content = contactPage();
  }
  else if (path === "/quote-confirmation") content = confirmationPage();
  else if (service) content = servicePage(service);
  else content = notFoundPage();

  $("#root").innerHTML = page(path, content);
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

window.addEventListener("hashchange", render);
render();


/* =========================================================
   EVENTS  (clicks, typing, form changes)
   ========================================================= */

document.addEventListener("click", (e) => {
  // Mobile menu open / close
  const menuButton = e.target.closest(".menu-button");
  if (menuButton) {
    const open = $("#main-nav").classList.toggle("open");
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.innerHTML = icon(open ? "x" : "menu");
    return;
  }
  // Close the menu after tapping a link inside it
  if (e.target.closest(".main-nav a, .brand")) {
    const nav = $("#main-nav");
    const btn = $(".menu-button");
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      btn.setAttribute("aria-label", "Open menu");
      btn.innerHTML = icon("menu");
    }
  }
  // Past-work filter tabs
  const tab = e.target.closest("#work-tabs button");
  if (tab) {
    activeCategory = tab.dataset.category;
    $("#work-tabs").innerHTML = workTabs();
    $("#work-gallery").innerHTML = workGallery();
  }
});

// Service-area search box
document.addEventListener("input", (e) => {
  if (e.target.id === "area-search") $("#area-list").innerHTML = areaList(e.target.value);
});

// Quote form: choosing a property type or ticking services
document.addEventListener("change", (e) => {
  if (e.target.name === "property") {
    quote.property = e.target.value;
    // Drop any services that don't apply to the newly chosen property type
    quote.services = quote.services.filter((slug) => quote.property && propertyServiceMap[quote.property].includes(slug));
    $("#service-picker").outerHTML = pickerHtml();
    updateSubmitButton();
  }
  if (e.target.name === "services") {
    const slug = e.target.value;
    quote.services = e.target.checked ? [...quote.services, slug] : quote.services.filter((s) => s !== slug);
    e.target.closest(".service-choice").classList.toggle("selected", e.target.checked);
    $("#service-note").hidden = quote.services.length > 0;
    updateSubmitButton();
  }
});

// Quote form: sending
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "quote-form") return;
  e.preventDefault();
  $("#form-error").hidden = true;
  quote.sending = true;
  updateSubmitButton();
  try {
    await sendQuote(e.target);
    window.location.hash = "#/quote-confirmation";
  } catch (error) {
    console.error(error);
    quote.sending = false;
    updateSubmitButton();
    $("#form-error").hidden = false;
  }
});
