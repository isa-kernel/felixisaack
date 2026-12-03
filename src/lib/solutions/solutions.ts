import { softenPrices } from "@/lib/pricing";

export type Faq = { question: string; answer: string };
export type Feature = { title: string; description: string };
export type IconName = "crm" | "erp" | "hr" | "inventory" | "pos" | "cart" | "car" | "church" | "restaurant";

export type Demo = {
  url: string;   // live demo or portfolio link. Leave "" until you have one.
  image: string; // "/solutions/car-dealer.webp" (in /public) or a full https URL. Leave "" for the mock dashboard.
  alt: string;
};

export type Solution = {
  slug: string;
  name: string;
  group: "systems" | "websites";
  icon: IconName;
  accent: string;
  headline: string;
  summary: string;
  answer: string;
  bestFor: string;
  features: Feature[];
  stack: string[];
  timeline: string;
  startingPrice: number;
  demo?: Demo;
  combine?: { text: string; slugs: string[] };
  preview: { url: string; stats: { label: string; value: string }[]; rows: string[] };
  faqs: Faq[];
  related: string[];
  keywords: string[];
};

export const LAST_UPDATED = "2026-12-03";
export const PRICING_NOTE = "Fixed quote, paid in milestones, no hidden costs";

type Raw = Omit<Solution, "answer"> & { definition: string; delivers: string };

const RAW: Raw[] = [
  {
    slug: "crm-software",
    name: "Custom CRM Software",
    group: "systems",
    icon: "crm",
    accent: "#4f46e5",
    headline: "Custom CRM software built around how your team sells",
    summary: "Track leads, deals and customers in one system shaped to your sales process.",
    definition:
      "Custom CRM software is a customer relationship management system built around your own sales process instead of a generic template.",
    delivers: "custom CRMs with pipelines, automated follow-ups, reporting and integrations",
    bestFor: "Sales teams, agencies and service businesses outgrowing spreadsheets or off-the-shelf CRMs",
    features: [
      { title: "Visual sales pipeline", description: "Drag-and-drop deal stages with values, owners and next actions." },
      { title: "Automated follow-ups", description: "Email and task reminders triggered by deal stage or inactivity." },
      { title: "Contact and company history", description: "Every call, email and note on one timeline per customer." },
      { title: "Reports and forecasting", description: "Live revenue, conversion and team performance dashboards." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    timeline: "4 to 8 weeks",
    startingPrice: 1200,
    combine: {
      text: "Use the CRM on its own, or add modules later. All modules share one login and one database, so you can grow into a full ERP without starting over.",
      slugs: ["inventory-management-software", "point-of-sale-software", "erp-software"],
    },
    preview: {
      url: "crm.yourcompany.com/pipeline",
      stats: [
        { label: "Open deals", value: "48" },
        { label: "Won this month", value: "$62k" },
        { label: "Conversion", value: "27%" },
      ],
      rows: ["Acme Ltd, proposal sent", "Northwind, negotiation", "Globex, discovery call", "Initech, follow-up due"],
    },
    faqs: [
      { question: "Why build a custom CRM instead of using HubSpot or Salesforce?", answer: "A custom CRM removes per-seat licence fees, fits your exact sales stages and avoids paying for features you never use. It makes sense once your process is unusual or your team is large enough that subscriptions become expensive." },
      { question: "How much does a custom CRM cost?", answer: "A focused custom CRM starts from {price} for contacts, pipeline and reporting. Cost grows with integrations, automation depth and user roles, and you receive a fixed quote after a discovery call." },
      { question: "Can it connect to email, WhatsApp or my website forms?", answer: "Yes. Common integrations include Gmail and Outlook, WhatsApp Business API, website lead forms, calendar booking and accounting tools." },
    ],
    related: ["erp-software", "ecommerce-website", "point-of-sale-software"],
    keywords: ["custom CRM software development", "build a CRM", "affordable CRM for small business"],
  },
  {
    slug: "erp-software",
    name: "Custom ERP Software",
    group: "systems",
    icon: "erp",
    accent: "#0f766e",
    headline: "Custom ERP software that connects finance, stock, sales and people",
    summary: "One system for operations instead of five disconnected tools.",
    definition:
      "Custom ERP software is a single business system that connects accounting, inventory, sales, purchasing and HR so every department works from the same data.",
    delivers: "modular ERPs you can launch one module at a time",
    bestFor: "Growing manufacturers, distributors and multi-branch businesses",
    features: [
      { title: "Modular rollout", description: "Launch finance first, then add stock, sales and HR as you are ready." },
      { title: "Role-based access", description: "Each person sees only what their job requires." },
      { title: "Accounting and invoicing", description: "Invoices, payments, taxes and statements tied to real orders." },
      { title: "Multi-branch and multi-currency", description: "Handle several locations and currencies in one place." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    timeline: "3 to 5 months",
    startingPrice: 3500,
    combine: {
      text: "An ERP is these modules combined into one system. Start with the one that hurts most, then add the rest without migrating data.",
      slugs: ["crm-software", "hr-management-software", "inventory-management-software", "point-of-sale-software"],
    },
    preview: {
      url: "erp.yourcompany.com/overview",
      stats: [
        { label: "Revenue", value: "$184k" },
        { label: "Open orders", value: "132" },
        { label: "Stock value", value: "$91k" },
      ],
      rows: ["Purchase order #1042", "Invoice #2210 paid", "Branch transfer pending", "Payroll run scheduled"],
    },
    faqs: [
      { question: "What is the difference between ERP and CRM software?", answer: "A CRM manages customer relationships and sales. An ERP manages the whole operation, including finance, inventory, purchasing and HR, and often includes a CRM module." },
      { question: "How long does a custom ERP take to build?", answer: "Most projects take 3 to 5 months. Building in modules lets you go live with the most urgent one in about 6 weeks." },
      { question: "Is custom ERP cheaper than SAP or Odoo?", answer: "Custom ERP starts from {price}, with no per-user licences and workflows built exactly for you. It tends to win for businesses with specialised processes." },
    ],
    related: ["inventory-management-software", "hr-management-software", "crm-software"],
    keywords: ["custom ERP development", "affordable ERP software", "build an ERP"],
  },
  {
    slug: "hr-management-software",
    name: "HR Management Software",
    group: "systems",
    icon: "hr",
    accent: "#be185d",
    headline: "HR management software for hiring, leave, payroll and records",
    summary: "Replace HR spreadsheets with a secure, searchable people system.",
    definition:
      "HR management software is a system that handles employee records, leave, attendance, payroll and recruitment in one place.",
    delivers: "custom HR platforms with approval workflows, payslips and local compliance rules",
    bestFor: "Companies with 20 to 500 staff managing HR in spreadsheets",
    features: [
      { title: "Employee records", description: "Contracts, documents and history stored securely per person." },
      { title: "Leave and attendance", description: "Requests, approvals and balances with manager notifications." },
      { title: "Payroll and payslips", description: "Statutory deductions and downloadable payslips." },
      { title: "Recruitment tracking", description: "Job posts, applicants and interview stages in one pipeline." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    timeline: "6 to 10 weeks",
    startingPrice: 1500,
    combine: {
      text: "Run HR on its own, or connect it to the ERP so payroll, leave and staff costs flow into your accounts automatically.",
      slugs: ["erp-software", "crm-software"],
    },
    preview: {
      url: "hr.yourcompany.com/dashboard",
      stats: [
        { label: "Employees", value: "86" },
        { label: "On leave", value: "7" },
        { label: "Open roles", value: "4" },
      ],
      rows: ["Leave request awaiting approval", "Payroll draft ready", "New hire onboarding", "Contract renewal due"],
    },
    faqs: [
      { question: "Can HR software handle local tax and statutory deductions?", answer: "Yes. Payroll rules such as PAYE, pension and health contributions are configured per country, so the system matches local regulation." },
      { question: "How much does custom HR software cost?", answer: "Custom HR software starts from {price} for records, leave and payslips. Payroll rules and recruitment add to the scope, and you get a fixed quote up front." },
      { question: "Can employees use it on their phones?", answer: "Yes. The employee portal is mobile-first so staff can request leave and download payslips from any phone." },
    ],
    related: ["erp-software", "crm-software", "church-website"],
    keywords: ["HR management system development", "affordable payroll software", "leave management system"],
  },
  {
    slug: "inventory-management-software",
    name: "Inventory Management Software",
    group: "systems",
    icon: "inventory",
    accent: "#b45309",
    headline: "Inventory management software with real-time stock across locations",
    summary: "Know what you have, where it is and when to reorder.",
    definition:
      "Inventory management software tracks stock levels, purchases, transfers and sales in real time across every shop or warehouse.",
    delivers: "inventory systems with barcode scanning, low-stock alerts and supplier management",
    bestFor: "Retailers, wholesalers and warehouses with multiple locations or fast-moving stock",
    features: [
      { title: "Real-time stock levels", description: "Every sale, return and transfer updates counts instantly." },
      { title: "Barcode and QR scanning", description: "Receive and count stock using a phone camera or scanner." },
      { title: "Low-stock alerts", description: "Automatic reorder warnings before you run out." },
      { title: "Supplier and purchase orders", description: "Create, send and receive purchase orders in one flow." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    timeline: "4 to 8 weeks",
    startingPrice: 1200,
    combine: {
      text: "Pair inventory with a POS so every sale updates stock instantly, or connect it to your online store so you never oversell.",
      slugs: ["point-of-sale-software", "ecommerce-website", "erp-software"],
    },
    preview: {
      url: "stock.yourcompany.com/items",
      stats: [
        { label: "SKUs", value: "1,284" },
        { label: "Low stock", value: "23" },
        { label: "Locations", value: "4" },
      ],
      rows: ["Rice 25kg, 12 left", "Cooking oil 5L, reorder", "Transfer to Branch B", "PO #331 received"],
    },
    faqs: [
      { question: "Can inventory software sync with my online store?", answer: "Yes. Stock can sync with Shopify, WooCommerce or a custom e-commerce site so you never oversell." },
      { question: "How much does inventory software cost?", answer: "Custom inventory software starts from {price}. Multiple locations, barcode scanning and integrations increase the scope, and you receive a fixed quote first." },
      { question: "Can it manage batches and expiry dates?", answer: "Yes. Batch numbers, expiry tracking and first-expiry-first-out picking are available for food, pharmacy and similar goods." },
    ],
    related: ["point-of-sale-software", "erp-software", "ecommerce-website"],
    keywords: ["inventory management system development", "stock control software", "warehouse software"],
  },
  {
    slug: "point-of-sale-software",
    name: "Point of Sale (POS) Software",
    group: "systems",
    icon: "pos",
    accent: "#1d4ed8",
    headline: "Point of sale software that works fast, even when the internet doesn't",
    summary: "Sell, print receipts and track cash on any tablet, phone or till.",
    definition:
      "Point of sale (POS) software is the system a shop, restaurant or pharmacy uses to take payments, print receipts and update stock at checkout.",
    delivers: "offline-ready POS systems that accept mobile money and cards and report sales live",
    bestFor: "Retail shops, pharmacies, supermarkets and multi-outlet businesses",
    features: [
      { title: "Offline-first selling", description: "Keep selling during outages and sync automatically after." },
      { title: "Mobile money and card payments", description: "M-Pesa, Stripe and other local and global payment methods." },
      { title: "Receipts and shifts", description: "Thermal receipts, cash-up and cashier shift reports." },
      { title: "Live sales dashboard", description: "See sales per outlet and cashier from your phone." },
    ],
    stack: ["Next.js", "PWA", "TypeScript", "PostgreSQL"],
    timeline: "4 to 8 weeks",
    startingPrice: 1500,
    combine: {
      text: "A POS is strongest when linked to inventory, so each sale reduces stock automatically. Both can later join the ERP.",
      slugs: ["inventory-management-software", "erp-software", "restaurant-website"],
    },
    preview: {
      url: "pos.yourcompany.com/sale",
      stats: [
        { label: "Today", value: "$1,940" },
        { label: "Receipts", value: "212" },
        { label: "Cashiers", value: "5" },
      ],
      rows: ["Bread x2", "Milk 1L x1", "Sugar 2kg x1", "Paid via M-Pesa"],
    },
    faqs: [
      { question: "Can a POS accept M-Pesa and cards?", answer: "Yes. M-Pesa STK push, cards and cash can all be accepted in one checkout, and each payment is reconciled automatically." },
      { question: "How much does a custom POS cost?", answer: "A custom POS starts from {price} for a single outlet. Multi-outlet reporting, printers and integrations add to the scope, and you get a fixed quote first." },
      { question: "Does it connect to receipt printers and barcode scanners?", answer: "Yes. Common thermal printers, USB scanners and cash drawers are supported." },
    ],
    related: ["inventory-management-software", "restaurant-website", "erp-software"],
    keywords: ["custom POS software", "point of sale system development", "offline POS"],
  },
  {
    slug: "ecommerce-website",
    name: "E-commerce Website Development",
    group: "websites",
    icon: "cart",
    accent: "#c2410c",
    headline: "E-commerce websites built to load fast and convert on mobile",
    summary: "A custom online store with secure checkout and global payments.",
    definition:
      "E-commerce website development is the design and build of an online store with product pages, a cart, secure checkout and order management.",
    delivers: "fast, mobile-first stores with Stripe, PayPal and M-Pesa payments and built-in SEO",
    bestFor: "Brands selling physical or digital products to local and international customers",
    features: [
      { title: "Mobile-first storefront", description: "Fast product pages and one-thumb checkout, since most shoppers use phones." },
      { title: "Global and local payments", description: "Stripe, PayPal, cards and M-Pesa with multi-currency pricing." },
      { title: "Product and order admin", description: "Manage catalogue, stock, discounts and fulfilment easily." },
      { title: "Built-in SEO and product schema", description: "Structured data so products appear with price and availability in search and AI answers." },
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    timeline: "3 to 6 weeks",
    startingPrice: 800,
    demo: { url: "", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288120/felixisaack/qauwaesymfhw9wvizwza.png", alt: "Screenshot of an e-commerce website built by Felix Isaack" },
    preview: {
      url: "balconliquor.isakernel.com",
      stats: [
        { label: "Orders today", value: "37" },
        { label: "Cart conversion", value: "3.4%" },
        { label: "Page speed", value: "98" },
      ],
      rows: ["Leather bag, $74", "Canvas sneakers, $58", "Cotton tee, $22", "Checkout in 3 taps"],
    },
    faqs: [
      { question: "Custom e-commerce site or Shopify: which is better?", answer: "Shopify is quicker for simple catalogues. A custom build is better when you need unique features, local payment methods, lower fees at scale or full control over speed and SEO." },
      { question: "How much does an e-commerce website cost?", answer: "A custom online store starts from {price} and scales with catalogue size, integrations and custom features." },
      { question: "Can I sell to customers in other countries?", answer: "Yes. Multi-currency pricing, international shipping rules and tax settings are supported." },
    ],
    related: ["inventory-management-software", "point-of-sale-software", "crm-software"],
    keywords: ["e-commerce website development", "affordable online store", "Next.js e-commerce"],
  },
  {
    slug: "car-dealer-website",
    name: "Car Dealer Website Development",
    group: "websites",
    icon: "car",
    accent: "#334155",
    headline: "Car dealer websites that turn browsers into test drives",
    summary: "Searchable inventory, financing tools and instant enquiries.",
    definition:
      "A car dealer website lists your vehicle inventory with search filters, photos, prices and enquiry forms so buyers can contact you directly.",
    delivers: "fast dealership sites with vehicle schema, WhatsApp enquiries and an easy inventory admin",
    bestFor: "Independent dealers, import businesses and multi-branch dealerships",
    features: [
      { title: "Searchable inventory", description: "Filter by make, model, year, price, mileage and fuel type." },
      { title: "Vehicle detail pages", description: "Photo galleries, specs and structured data for each car." },
      { title: "Instant enquiries", description: "WhatsApp, call and test-drive booking buttons on every listing." },
      { title: "Finance calculator", description: "Let buyers estimate monthly payments before they call." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloudinary"],
    timeline: "3 to 6 weeks",
    startingPrice: 900,
    demo: { url: "", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288215/felixisaack/rjupm8nesru7zrqpqtc1.jpg", alt: "Screenshot of a car dealer website built by Felix Isaack" },
    preview: {
      url: "bettercallisa.isakernel.com",
      stats: [
        { label: "Cars listed", value: "64" },
        { label: "Enquiries", value: "19" },
        { label: "Test drives", value: "6" },
      ],
      rows: ["Toyota Prado 2019", "Subaru Forester 2018", "Mazda CX-5 2020", "Nissan X-Trail 2017"],
    },
    faqs: [
      { question: "Can I add and remove cars myself?", answer: "Yes. A simple admin lets you add photos, specs and prices and mark vehicles as sold in under two minutes." },
      { question: "How much does a car dealer website cost?", answer: "A car dealer website starts from {price}, including inventory admin, search filters and WhatsApp enquiries." },
      { question: "Can listings show up in Google and AI answers?", answer: "Yes. Each vehicle page includes structured data and fast-loading images so search engines can read price, model and availability." },
    ],
    related: ["ecommerce-website", "crm-software", "inventory-management-software"],
    keywords: ["car dealer website development", "dealership website", "car sales website"],
  },
  {
    slug: "church-website",
    name: "Church Website Development",
    group: "websites",
    icon: "church",
    accent: "#7c3aed",
    headline: "Church websites that help your community connect and give",
    summary: "Sermons, events, giving and prayer requests in one welcoming site.",
    definition:
      "A church website shares service times, sermons, events and ways to give so members and visitors can connect with your congregation.",
    delivers: "welcoming, mobile-friendly church sites with online giving, sermon media and event registration",
    bestFor: "Churches, ministries and faith-based nonprofits",
    features: [
      { title: "Service times and directions", description: "Visitors find when and where to come in seconds." },
      { title: "Sermon library", description: "Audio, video and notes, searchable by series and speaker." },
      { title: "Online giving", description: "Tithes and offerings by card, M-Pesa and recurring gifts." },
      { title: "Events and prayer requests", description: "Registration, reminders and a private prayer request form." },
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    timeline: "2 to 4 weeks",
    startingPrice: 500,
    demo: { url: "", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288765/felixisaack/d1sxaya4m0xyuojm4iob.png", alt: "Screenshot of a church website built by Felix Isaack" },
    preview: {
      url: "https://ackststephenkarunga.vercel.app/",
      stats: [
        { label: "Sermons", value: "148" },
        { label: "Events", value: "6" },
        { label: "Giving this month", value: "$4.2k" },
      ],
      rows: ["Sunday Service, 9:00 AM", "Youth night, Friday", "Series: Faith in Action", "Prayer requests: 12 new"],
    },
    faqs: [
      { question: "Can our members give online?", answer: "Yes. Secure online giving supports one-time and recurring gifts by card and M-Pesa, with receipts sent automatically." },
      { question: "How much does a church website cost?", answer: "A church website starts from {price}, including service times, sermons, events and a simple admin your volunteers can use." },
      { question: "Can we livestream services on the site?", answer: "Yes. YouTube or Facebook streams embed on a dedicated live page, and recordings are added to the sermon library." },
    ],
    related: ["hr-management-software", "ecommerce-website", "restaurant-website"],
    keywords: ["church website development", "church website with online giving", "ministry website"],
  },
  {
    slug: "restaurant-website",
    name: "Restaurant Website Development",
    group: "websites",
    icon: "restaurant",
    accent: "#b91c1c",
    headline: "Restaurant websites that fill tables and take direct orders",
    summary: "Menu, reservations and online ordering without paying 30% to delivery apps.",
    definition:
      "A restaurant website shows your menu, opening hours and location and lets customers book tables or order food directly.",
    delivers: "fast restaurant sites with online ordering, reservations and local SEO",
    bestFor: "Restaurants, cafes, bakeries and cloud kitchens",
    features: [
      { title: "Mobile menu", description: "Photo-rich menu that loads instantly and is easy to update." },
      { title: "Table reservations", description: "Real-time booking with confirmation by email or SMS." },
      { title: "Direct online ordering", description: "Pickup and delivery orders without delivery-app commissions." },
      { title: "Local SEO and schema", description: "Hours, menu and location markup so you appear in map and AI answers." },
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    timeline: "2 to 4 weeks",
    startingPrice: 500,
    demo: { url: "", image: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796288731/felixisaack/v1xx3qugqz1umgaxmovu.png", alt: "Screenshot of a restaurant website built by Felix Isaack" },
    preview: {
      url: "https://maisonoir.vercel.app",
      stats: [
        { label: "Orders today", value: "58" },
        { label: "Bookings", value: "14" },
        { label: "Avg order", value: "$19" },
      ],
      rows: ["Grilled tilapia, $12", "Chicken biryani, $9", "Table for 4, 7:30 PM", "Pickup order in 15 min"],
    },
    faqs: [
      { question: "Can customers order directly from my website?", answer: "Yes. Pickup and delivery orders arrive in a live dashboard and can print to your kitchen printer." },
      { question: "How much does a restaurant website cost?", answer: "A restaurant website starts from {price} for menu, hours and reservations. Online ordering and payments add to the scope." },
      { question: "Will my restaurant show up on Google Maps and AI search?", answer: "Local business and menu schema, plus a verified profile setup, help your restaurant appear for queries like best restaurant near me." },
    ],
    related: ["point-of-sale-software", "ecommerce-website", "church-website"],
    keywords: ["restaurant website development", "online ordering website", "restaurant reservation website"],
  },
];

export const formatUSD = (n: number) => `$${n.toLocaleString("en-US")}`;

export const SOLUTIONS: Solution[] = RAW.map(({ definition, delivers, ...s }) => ({
  ...s,
  answer: `${definition} Felix Isaack builds ${delivers}, with an affordable fixed quote tailored to your budget.`,
  faqs: s.faqs.map((f) => ({ ...f, answer: softenPrices(f.answer) })),
}));

export const getSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);

export const getMany = (slugs: string[]) =>
  slugs.map((slug) => getSolution(slug)).filter((x): x is Solution => Boolean(x));

export const getRelated = (s: Solution) => getMany(s.related);