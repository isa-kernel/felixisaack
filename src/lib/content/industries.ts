import { formatUSD, getSolution, type Faq, type IconName } from "@/lib/solutions/solutions";

export type Industry = {
  slug: string;
  name: string;
  icon: IconName;
  accent: string;
  headline: string;
  summary: string;
  answer: string;
  bestFor: string;
  painPoints: { title: string; text: string }[];
  solutions: { slug: string; why: string }[];
  faqs: Faq[];
  keywords: string[];
};

type Raw = Omit<Industry, "answer"> & { lead: string; delivers: string };

const RAW: Raw[] = [
  {
    slug: "retail-and-ecommerce",
    name: "Retail and E-commerce",
    icon: "cart",
    accent: "#c2410c",
    headline: "Software and websites for retail shops and online stores",
    summary: "Sell online and in store from one stock count.",
    lead: "Retail software connects your shop, your online store and your stock so every sale updates one source of truth.",
    delivers: "online stores, point of sale and inventory systems",
    bestFor: "Shops, boutiques, supermarkets and online brands",
    painPoints: [
      { title: "Overselling and stock mismatches", text: "Online and in-store sales are tracked separately, so items sell twice or run out unnoticed." },
      { title: "Slow mobile checkout", text: "Most shoppers browse on phones, and slow pages lose sales." },
      { title: "No customer history", text: "Repeat buyers are not recognised, rewarded or followed up." },
    ],
    solutions: [
      { slug: "ecommerce-website", why: "A fast, mobile-first store with global and local payments." },
      { slug: "inventory-management-software", why: "One live stock count across shop and website." },
      { slug: "point-of-sale-software", why: "Fast in-store checkout that works offline." },
      { slug: "crm-software", why: "Track repeat buyers and send targeted follow-ups." },
    ],
    faqs: [
      { question: "What software does a retail shop need?", answer: "Most shops need a point of sale for checkout, inventory software for stock and, if selling online, an e-commerce website. Connecting them avoids double entry and overselling." },
      { question: "Can my shop and online store share the same stock?", answer: "Yes. A custom inventory system can feed both the point of sale and the website, so each sale updates one stock count." },
    ],
    keywords: ["retail software development", "e-commerce for shops", "POS and inventory for retail"],
  },
  {
    slug: "restaurants-and-hospitality",
    name: "Restaurants and Hospitality",
    icon: "restaurant",
    accent: "#b91c1c",
    headline: "Software and websites for restaurants, cafes and hospitality",
    summary: "Take bookings and orders directly, without delivery-app commissions.",
    lead: "Restaurant software helps you take orders and bookings directly, run the till and track ingredients.",
    delivers: "restaurant websites, ordering and point of sale systems",
    bestFor: "Restaurants, cafes, bakeries, hotels and cloud kitchens",
    painPoints: [
      { title: "Delivery-app commissions", text: "Third-party apps can take a large share of every order and keep the customer relationship." },
      { title: "Outdated online menus", text: "PDF menus and old prices frustrate customers on phones." },
      { title: "Lost bookings", text: "Phone-only reservations are missed during busy service." },
    ],
    solutions: [
      { slug: "restaurant-website", why: "A fast menu, bookings and direct ordering site." },
      { slug: "point-of-sale-software", why: "Quick table and counter billing with receipts." },
      { slug: "inventory-management-software", why: "Track ingredients and cut waste." },
      { slug: "crm-software", why: "Remember regulars and run loyalty offers." },
    ],
    faqs: [
      { question: "Is a restaurant website worth it if I am on delivery apps?", answer: "Yes. A direct ordering website lets you keep more of each order and own your customer list, while delivery apps remain a discovery channel." },
      { question: "What should a restaurant website include?", answer: "A mobile menu in real text, opening hours, location with map, reservations or ordering, and local business schema so search and AI engines can read the details." },
    ],
    keywords: ["restaurant software development", "restaurant online ordering", "hospitality software"],
  },
  {
    slug: "automotive-dealerships",
    name: "Automotive and Car Dealerships",
    icon: "car",
    accent: "#334155",
    headline: "Websites and software for car dealers and auto businesses",
    summary: "Show your stock online and turn enquiries into test drives.",
    lead: "Automotive software puts your vehicle stock online with searchable listings and tracks every buyer enquiry until the sale.",
    delivers: "dealership websites, vehicle inventory and CRM systems",
    bestFor: "Independent dealers, car importers and multi-branch dealerships",
    painPoints: [
      { title: "Cars only on social media", text: "Posts disappear, buyers cannot filter by price or year, and Google cannot index them." },
      { title: "Lost enquiries", text: "Leads arrive by call, WhatsApp and DMs, and nobody tracks follow-up." },
      { title: "Stock out of sync", text: "Sold cars stay listed and waste buyers' time." },
    ],
    solutions: [
      { slug: "car-dealer-website", why: "Searchable inventory with a page per vehicle." },
      { slug: "crm-software", why: "Track every enquiry from first message to sale." },
      { slug: "inventory-management-software", why: "Keep vehicle stock and branches accurate." },
    ],
    faqs: [
      { question: "What should a car dealer website have?", answer: "Searchable inventory, a detail page per vehicle with photos and specs, WhatsApp and call buttons, and structured data so search engines can read price and availability." },
      { question: "How do I stop losing car enquiries?", answer: "Route every enquiry from the website, WhatsApp and calls into a CRM with follow-up reminders, so each lead has an owner and a next step." },
    ],
    keywords: ["car dealer software", "dealership website", "automotive CRM"],
  },
  {
    slug: "churches-and-nonprofits",
    name: "Churches and Nonprofits",
    icon: "church",
    accent: "#7c3aed",
    headline: "Websites and software for churches and nonprofits",
    summary: "Connect with members, take donations and manage volunteers.",
    lead: "Church and nonprofit software helps you welcome visitors, receive gifts online and keep members and volunteers connected.",
    delivers: "church websites, member and donor CRMs and staff management tools",
    bestFor: "Churches, ministries, charities and community organisations",
    painPoints: [
      { title: "Visitors cannot find basics", text: "Service times and directions are buried or outdated." },
      { title: "Giving is manual", text: "Cash and bank transfers are hard to track and receipt." },
      { title: "Members tracked in notebooks", text: "Contact details and follow-up depend on one person's memory." },
    ],
    solutions: [
      { slug: "church-website", why: "Service times, sermons, events and online giving." },
      { slug: "crm-software", why: "Member, visitor and donor follow-up in one place." },
      { slug: "hr-management-software", why: "Staff and volunteer records and leave." },
    ],
    faqs: [
      { question: "Can a church website take online donations?", answer: "Yes. It can support one-time and recurring gifts by card and mobile money, with automatic receipts." },
      { question: "Can volunteers update the site without coding?", answer: "Yes. A simple admin lets non-technical volunteers update events, sermons and announcements." },
    ],
    keywords: ["church software", "nonprofit website development", "church member management"],
  },
  {
    slug: "wholesale-and-distribution",
    name: "Wholesale and Distribution",
    icon: "inventory",
    accent: "#b45309",
    headline: "Software for wholesalers, distributors and warehouses",
    summary: "Control stock, orders and suppliers across locations.",
    lead: "Wholesale software tracks stock, purchase orders, customers and invoices across warehouses so you always know what you have and what is owed.",
    delivers: "inventory, ERP and point of sale systems for multi-location stock",
    bestFor: "Wholesalers, distributors and multi-branch trading businesses",
    painPoints: [
      { title: "Stock in spreadsheets", text: "Counts drift out of date and errors multiply across locations." },
      { title: "Late reordering", text: "Without alerts, popular items run out before the next order." },
      { title: "Disconnected finance", text: "Sales, purchases and accounts live in separate files." },
    ],
    solutions: [
      { slug: "inventory-management-software", why: "Live stock, transfers and reorder alerts." },
      { slug: "erp-software", why: "Finance, stock, sales and purchasing in one system." },
      { slug: "point-of-sale-software", why: "Counter sales that update stock instantly." },
      { slug: "crm-software", why: "Customer accounts and repeat orders." },
    ],
    faqs: [
      { question: "When should a distributor move to ERP software?", answer: "When stock, sales and accounting sit in separate tools and reconciling them takes hours each week. A modular ERP lets you start with inventory and add modules later." },
      { question: "Can it handle multiple warehouses?", answer: "Yes. Stock is tracked per location with transfers between them." },
    ],
    keywords: ["wholesale software", "distribution ERP", "warehouse inventory software"],
  },
  {
    slug: "schools-and-education",
    name: "Schools and Education",
    icon: "hr",
    accent: "#0f766e",
    headline: "Software and websites for schools, colleges and training centres",
    summary: "Manage staff, records and enquiries in one system.",
    lead: "School software organises staff records, admissions enquiries and administration so teachers spend more time teaching.",
    delivers: "staff management systems, enquiry CRMs and custom school management tools",
    bestFor: "Private schools, colleges and training centres",
    painPoints: [
      { title: "Paper records", text: "Staff files, leave and contracts are slow to find and easy to lose." },
      { title: "Admissions follow-up", text: "Parent enquiries are tracked in chats and forgotten." },
      { title: "Disconnected administration", text: "Fees, staff and operations use separate tools." },
    ],
    solutions: [
      { slug: "hr-management-software", why: "Staff records, leave and payroll." },
      { slug: "crm-software", why: "Track admissions enquiries from first contact to enrolment." },
      { slug: "erp-software", why: "Join finance, staff and operations as you grow." },
    ],
    faqs: [
      { question: "Can you build a custom school management system?", answer: "Yes. Start with staff and admissions modules, then add features such as fees and records through custom software consulting." },
      { question: "Can parents use it on their phones?", answer: "Yes. Every portal is built mobile-first." },
    ],
    keywords: ["school software development", "education CRM", "school staff management system"],
  },
];

export const INDUSTRIES: Industry[] = RAW.map(({ lead, delivers, ...i }) => {
  const min = Math.min(...i.solutions.map((s) => getSolution(s.slug)?.startingPrice ?? Infinity));
  return {
    ...i,
    answer: `${lead} Felix Isaack builds ${delivers} for ${i.name.toLowerCase()} businesses worldwide, starting from ${formatUSD(min)}.`,
  };
});

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);