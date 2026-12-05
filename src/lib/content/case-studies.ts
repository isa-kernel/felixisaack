export type CaseStudy = {
  slug: string;
  title: string;
  status: "demo" | "client";
  industry: string; // industry slug
  solution: string; // solution slug
  date: string;
  summary: string;
  answer: string; // 40-60 words
  challenge: string;
  approach: string[];
  delivered: string[]; // EDIT so it matches what you actually built
  stack: string[];
  demo: { url: string; image: string; alt: string };
  metrics: { label: string; value: string }[]; // only numbers you can verify
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "car-dealer-website-demo",
    title: "Car Dealer Website: Searchable Inventory with WhatsApp Enquiries",
    status: "demo",
    industry: "automotive-dealerships",
    solution: "car-dealer-website",
    date: "2026-12-03",
    summary: "A demo dealership site with filters, a page per vehicle and one-tap WhatsApp enquiries.",
    answer:
      "This demo shows how a car dealer website turns a social media stock list into searchable inventory. Each vehicle gets its own page with photos, specs and structured data, plus a pre-filled WhatsApp button, so buyers can filter, compare and enquire in seconds on a phone.",
    challenge:
      "Many independent dealers post cars on social media, where buyers cannot filter by price or year, posts disappear within days and search engines cannot index them. The goal was a fast website where every vehicle is findable and every enquiry is one tap away.",
    approach: [
      "Modelled each vehicle as structured data: make, model, year, mileage, fuel, price and photos.",
      "Built filterable inventory pages that stay fast on mobile connections.",
      "Generated a detail page per car with vehicle structured data and a pre-filled WhatsApp message.",
      "Added a simple admin to publish cars and mark them as sold.",
    ],
    delivered: [
      "Filter by make, model, year, price and fuel type",
      "Dedicated page and URL for every vehicle",
      "WhatsApp, call and test-drive buttons on every listing",
      "Admin to add cars and mark them sold",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloudinary"],
    demo: { url: "bettercallisa.isakernel.com/", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288215/felixisaack/rjupm8nesru7zrqpqtc1.jpg", alt: "Car dealer demo website showing filterable vehicle inventory" },
    metrics: [],
  },
  {
    slug: "restaurant-ordering-website-demo",
    title: "Restaurant Website: Menu, Reservations and Direct Ordering",
    status: "demo",
    industry: "restaurants-and-hospitality",
    solution: "restaurant-website",
    date: "2026-12-03",
    summary: "A demo restaurant site with a real-text menu, bookings and pickup ordering.",
    answer:
      "This demo shows how a restaurant can take bookings and pickup orders directly from its own website. The menu is real text instead of a PDF, hours and location use local business markup, and orders arrive in a live dashboard, so the restaurant avoids delivery-app commissions on repeat customers.",
    challenge:
      "Restaurants often rely on PDF menus and third-party delivery apps that charge commission and own the customer relationship. The goal was a fast, mobile-first site that makes ordering and booking easy and is readable by search and AI engines.",
    approach: [
      "Wrote the menu as real, structured text so search engines can read dishes and prices.",
      "Added reservation and pickup ordering flows designed for one-thumb use.",
      "Added restaurant and menu structured data for hours, location and cuisine.",
      "Built an order dashboard the kitchen can watch on a tablet.",
    ],
    delivered: [
      "Mobile menu with photos and categories",
      "Table reservations with confirmation",
      "Pickup ordering with a live order dashboard",
      "Local business and menu structured data",
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    demo: { url: "https://maisonoir.vercel.app/", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288731/felixisaack/v1xx3qugqz1umgaxmovu.png", alt: "Restaurant demo website showing a mobile menu and ordering buttons" },
    metrics: [],
  },
  {
    slug: "church-website-demo",
    title: "Church Website: Sermons, Events and Online Giving",
    status: "demo",
    industry: "churches-and-nonprofits",
    solution: "church-website",
    date: "2026-12-03",
    summary: "A demo church site with service times, a sermon library, events and giving.",
    answer:
      "This demo shows how a church website helps visitors and members connect. Service times and directions sit at the top of the home page, sermons are searchable by series, events take registrations, and a giving page supports one-time and recurring donations, all editable by non-technical volunteers.",
    challenge:
      "Church sites are often outdated, with buried service times and no easy way to give. The goal was a welcoming, fast site where a first-time visitor finds when and where to come within seconds, and volunteers can keep it current.",
    approach: [
      "Put service times, address and a map above the fold on mobile.",
      "Built a sermon library with series, speakers and audio or video.",
      "Added event registration and a private prayer request form.",
      "Added a simple admin so volunteers update content without code.",
    ],
    delivered: [
      "Service times and directions on the home page",
      "Searchable sermon library",
      "Event registration and prayer requests",
      "Online giving page",
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    demo: { url: "https://ackststephenkarunga.vercel.app/", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288765/felixisaack/d1sxaya4m0xyuojm4iob.png", alt: "Church demo website showing service times and a sermon library" },
    metrics: [],
  },
  {
    slug: "pos-and-inventory-system-demo",
    title: "Point of Sale and Inventory System: Offline-Ready Checkout",
    status: "demo",
    industry: "retail-and-ecommerce",
    solution: "point-of-sale-software",
    date: "2026-12-03",
    summary: "A demo POS linked to live inventory that keeps selling without internet.",
    answer:
      "This demo shows a point of sale linked to inventory. Cashiers keep selling when the internet drops, each sale reduces stock automatically, and owners see sales per cashier and outlet on their phone. It illustrates how POS and inventory modules share one database and can later join an ERP.",
    challenge:
      "Shops lose sales when internet drops and lose track of stock when sales and inventory live in separate tools. The goal was a checkout that works offline and keeps stock accurate automatically.",
    approach: [
      "Built the checkout as an installable app that queues sales while offline.",
      "Linked every sale to inventory so stock updates on sync.",
      "Added cash-up and cashier shift reports.",
      "Designed a live sales dashboard for owners on mobile.",
    ],
    delivered: [
      "Offline-first checkout that syncs automatically",
      "Stock updated by every sale",
      "Receipts and cashier shift reports",
      "Live sales dashboard",
    ],
    stack: ["Next.js", "PWA", "TypeScript", "PostgreSQL"],
    demo: { url: "isakernel.com", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288922/felixisaack/onzfic4giecslnbbksxy.jpg", alt: "POS demo showing a checkout screen and live stock levels" },
    metrics: [],
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);