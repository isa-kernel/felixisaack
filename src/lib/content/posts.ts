import { formatUSD, getSolution, type Faq } from "@/lib/solutions/solutions";
import { readingMinutes } from "./utils";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  quickAnswer: string; // 40-60 words, shown at the top
  category: string;
  solution: string; // related solution slug
  published: string;
  modified: string;
  blocks: Block[];
  faqs: Faq[];
};

const price = (slug: string) => formatUSD(getSolution(slug)?.startingPrice ?? 0);

export const POSTS: Post[] = [
  {
    slug: "custom-crm-vs-hubspot-salesforce",
    title: "Custom CRM vs HubSpot and Salesforce: Which Should You Choose?",
    description:
      "Compare a custom CRM with HubSpot or Salesforce on cost, flexibility and data ownership, and learn when each one makes sense.",
    quickAnswer:
      "Choose HubSpot or Salesforce if you have a small team, a standard sales process and need to start this week. Choose a custom CRM when your process is unusual, per-user fees are adding up, or you need to connect sales to inventory, POS or other internal systems.",
    category: "CRM",
    solution: "crm-software",
    published: "2026-12-03",
    modified: "2026-12-03",
    blocks: [
      { type: "h2", text: "What is the difference between a custom CRM and an off-the-shelf CRM?" },
      { type: "p", text: "An off-the-shelf CRM is rented software. You pay per user, usually monthly, and adapt your process to its features. A custom CRM is built around your process, you own the code and data, and the cost is mostly upfront." },
      { type: "h2", text: "When is an off-the-shelf CRM the better choice?" },
      {
        type: "ul", items: [
          "You have only a few users and a standard sales pipeline.",
          "You need to be running this week, not in two months.",
          "You do not need to connect the CRM to internal systems.",
          "You cannot invest upfront and prefer a small monthly fee.",
        ]
      },
      { type: "h2", text: "When does a custom CRM make sense?" },
      {
        type: "ul", items: [
          "Your sales stages or approvals do not fit standard templates.",
          "Your team is growing and per-user fees are becoming a large recurring cost.",
          "You need sales to connect with stock, billing, POS or an ERP.",
          "You want to own your customer data and hosting.",
        ]
      },
      { type: "h2", text: "How do the costs compare?" },
      {
        type: "table", head: ["", "HubSpot or Salesforce", "Custom CRM"], rows: [
          ["Upfront cost", "Low or free", `From ${price("crm-software")}`],
          ["Ongoing cost", "Per user, every month", "Hosting and optional support"],
          ["Fit to your process", "Configured within limits", "Built exactly for you"],
          ["Data ownership", "Vendor platform", "You own it"],
          ["Time to start", "Same day", "4 to 8 weeks"],
        ]
      },
      { type: "callout", text: "Rule of thumb: start with an off-the-shelf CRM if you are testing a sales process. Move to a custom CRM once the process is proven and subscriptions or workarounds start costing more than a build." },
    ],
    faqs: [
      { question: "How much does a custom CRM cost?", answer: `A focused custom CRM from Felix Isaack starts from ${price("crm-software")}, with a fixed quote after a discovery call.` },
      { question: "Can I move my data from HubSpot to a custom CRM?", answer: "Yes. Contacts, companies and deals can usually be exported as CSV and imported into a custom CRM during the build." },
    ],
  },
  {
    slug: "how-much-does-a-custom-pos-system-cost",
    title: "How Much Does a Custom POS System Cost?",
    description:
      "What drives the price of a custom point of sale system, how it compares with subscription POS software, and questions to ask before you hire.",
    quickAnswer: `A custom POS system from Felix Isaack starts from ${price("point-of-sale-software")} for a single outlet. The price rises with extra outlets, offline mode, payment integrations such as M-Pesa and cards, hardware like printers and scanners, and a link to inventory.`,
    category: "POS",
    solution: "point-of-sale-software",
    published: "2026-12-03",
    modified: "2026-12-03",
    blocks: [
      { type: "h2", text: "What affects the cost of a custom POS system?" },
      {
        type: "ul", items: [
          "Number of outlets and cashiers.",
          "Offline mode, so sales continue when internet drops.",
          "Payment methods: cash, cards and mobile money.",
          "Hardware: receipt printers, barcode scanners and cash drawers.",
          "A link to inventory so each sale updates stock.",
          "Reports: shifts, taxes and sales per cashier.",
        ]
      },
      { type: "h2", text: "Custom POS or subscription POS: which is cheaper?" },
      { type: "p", text: "Subscription POS software is cheaper to start but charges every month, often per device or outlet. A custom POS costs more upfront, has no per-device licence and can be shaped to your workflow. It usually wins for shops with unusual processes or several outlets." },
      { type: "h2", text: "What should you ask before hiring a POS developer?" },
      {
        type: "ol", items: [
          "Does it work offline, and how does it sync afterwards?",
          "How are mobile money and card payments reconciled?",
          "Who owns the code and the data?",
          "What support do I get after launch?",
        ]
      },
      { type: "callout", text: "Ask for a fixed quote in writing. A clear scope protects both you and the developer from surprise costs." },
    ],
    faqs: [
      { question: "Can a custom POS accept M-Pesa?", answer: "Yes. M-Pesa, cards and cash can be accepted in one checkout and reconciled automatically." },
      { question: "Can a POS be linked to inventory?", answer: "Yes. Every sale reduces stock, and low-stock alerts warn you before items run out." },
    ],
  },
  {
    slug: "what-should-a-church-website-include",
    title: "What Should a Church Website Include?",
    description:
      "The pages and features every church website needs: service times, sermons, events, online giving and an easy admin for volunteers.",
    quickAnswer:
      "A church website should show service times and the address on the home page, a welcome page for first-time visitors, a sermon library, an events calendar, an online giving page and a contact or prayer request form. It should load fast on phones and be easy for volunteers to update.",
    category: "Church websites",
    solution: "church-website",
    published: "2026-12-03",
    modified: "2026-12-03",
    blocks: [
      { type: "h2", text: "Which pages does a church website need?" },
      {
        type: "ul", items: [
          "Home: service times, address, map and one clear next step.",
          "I am new: what to expect, parking, children's ministry and dress.",
          "Sermons: audio, video and notes, grouped by series.",
          "Events: dates, registration and reminders.",
          "Give: one-time and recurring gifts with receipts.",
          "Contact and prayer requests.",
        ]
      },
      { type: "h2", text: "Why does speed matter for a church website?" },
      { type: "p", text: "Most visitors check service times on their phones, often on slow connections. A fast, simple site gets them through the door. Compress images, avoid heavy sliders and show the essentials first." },
      { type: "h2", text: "How can volunteers update the site without coding?" },
      { type: "p", text: "A simple admin lets volunteers add sermons, events and announcements in a form. This keeps information current without needing a developer for every change." },
      { type: "h2", text: "How much does a church website cost?" },
      { type: "p", text: `A church website from Felix Isaack starts from ${price("church-website")} and includes service times, sermons, events and a volunteer-friendly admin. Online giving and livestream pages are scoped in your fixed quote.` },
    ],
    faqs: [
      { question: "Can a church website take online giving?", answer: "Yes. Secure giving supports one-time and recurring gifts by card and mobile money." },
      { question: "Can we livestream services on the website?", answer: "Yes. YouTube or Facebook streams embed on a live page, and recordings go into the sermon library." },
    ],
  },
  {
    slug: "restaurant-website-vs-delivery-apps",
    title: "Restaurant Website vs Delivery Apps: Why Direct Ordering Pays Off",
    description:
      "Why restaurants add their own ordering website to delivery apps, and what a restaurant website needs to appear in Google and AI answers.",
    quickAnswer:
      "Delivery apps help customers discover you but usually charge commission on every order and keep the customer data. A restaurant website with direct ordering lets you keep more of each sale and build your own customer list. Use both: apps for discovery, your website for repeat orders.",
    category: "Restaurants",
    solution: "restaurant-website",
    published: "2026-12-03",
    modified: "2026-12-03",
    blocks: [
      { type: "h2", text: "Why do restaurants build their own ordering website?" },
      { type: "p", text: "Delivery app commissions commonly range from about 15% to 30% depending on the market and plan. On repeat customers, a direct website order keeps that margin and gives you the customer's contact details for offers." },
      { type: "h2", text: "What does a restaurant website need to appear in Google and AI answers?" },
      {
        type: "ul", items: [
          "The menu as real text, not only a PDF or image.",
          "Restaurant and menu structured data with hours, address and cuisine.",
          "A verified Google Business Profile with the same details.",
          "A fast mobile site, since most searches happen on phones.",
          "Clear answers to common questions, such as hours, parking and booking.",
        ]
      },
      { type: "h2", text: "How much does a restaurant website cost?" },
      { type: "p", text: `A restaurant website from Felix Isaack starts from ${price("restaurant-website")} for menu, hours and reservations. Online ordering and payments add to the scope and are included in your fixed quote.` },
      { type: "callout", text: "Start by moving your regulars to direct orders with a small discount on your own site. That is where the commission savings add up." },
    ],
    faqs: [
      { question: "Should I leave delivery apps?", answer: "Not necessarily. Apps bring new customers. Use your website to convert repeat customers to direct orders." },
      { question: "Can customers pay by M-Pesa on my website?", answer: "Yes. Mobile money and card payments can both be supported at checkout." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const postText = (p: Post) =>
  [p.quickAnswer, ...p.blocks.flatMap((b) =>
    b.type === "ul" || b.type === "ol" ? b.items : b.type === "table" ? b.rows.flat() : [b.text],
  )].join(" ");

export const postMinutes = (p: Post) => readingMinutes(postText(p));
export const postWords = (p: Post) => postText(p).trim().split(/\s+/).length;