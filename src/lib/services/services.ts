import { formatUSD, type Faq } from "@/lib/solutions/solutions";

export type ServiceIconName =
  | "web" | "mobile" | "desktop" | "mvp" | "consulting"
  | "price" | "quote" | "search" | "speed" | "support" | "code" | "users" | "check";

export type Service = {
  slug: string;
  name: string;
  icon: ServiceIconName;
  accent: string;
  headline: string;
  summary: string;
  answer: string;
  bestFor: string;
  deliverables: { title: string; description: string }[];
  whenToChoose: string[];
  stack: string[];
  timeline: string;
  startingPrice: number;
  priceNote: string;
  solutions: string[]; // solution slugs
  related: string[]; // service slugs
  faqs: Faq[];
  keywords: string[];
};

type Raw = Omit<Service, "answer"> & { definition: string; delivers: string };

export const PROCESS = [
  { title: "Discovery call", text: "We map your goals, users and must-have features, then I send a fixed quote and timeline." },
  { title: "Design and plan", text: "You approve wireframes and a clear scope before any code is written." },
  { title: "Build in weekly milestones", text: "You see working progress every week on a private preview link." },
  { title: "Launch and support", text: "I deploy, train your team and provide 30 days of free support." },
];

const RAW: Raw[] = [
  {
    slug: "web-application-development",
    name: "Web Application Development",
    icon: "web",
    accent: "#4f46e5",
    headline: "Web application development for dashboards, portals and SaaS products",
    summary: "Fast, secure apps that run in any browser, with accounts, payments and admin tools.",
    definition:
      "Web application development is the building of software that runs in a web browser, such as dashboards, customer portals, booking systems and SaaS products, so users install nothing.",
    delivers: "fast, secure web apps with user accounts, databases, payments and admin dashboards",
    bestFor: "Businesses and startups that need an internal tool, customer portal or online product",
    deliverables: [
      { title: "User accounts and roles", description: "Secure sign-in with permissions for admins, staff and customers." },
      { title: "Admin dashboard", description: "Manage data, users and content without touching code." },
      { title: "Payments and integrations", description: "Stripe, PayPal, M-Pesa, email, WhatsApp and third-party APIs." },
      { title: "Fast and search-ready", description: "Server-rendered pages, structured data and strong Core Web Vitals." },
    ],
    whenToChoose: [
      "Users should reach it from any phone or computer with nothing to install.",
      "You need to ship updates to everyone instantly.",
      "You are replacing spreadsheets or manual processes with a system.",
      "Search visibility matters, since web pages can be indexed by Google and AI engines.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    timeline: "4 to 10 weeks",
    startingPrice: 1500,
    priceNote: "Fixed quote after a discovery call",
    solutions: ["crm-software", "erp-software", "hr-management-software", "inventory-management-software"],
    related: ["mvp-development", "mobile-app-development", "custom-software-consulting"],
    faqs: [
      { question: "What is the difference between a website and a web application?", answer: "A website mainly shares information, such as a business site or blog. A web application lets users do things, such as sign in, manage data, book, pay or collaborate. Many projects combine both." },
      { question: "How much does web application development cost?", answer: "Custom web applications from Felix Isaack start from {price}. The final price depends on the number of features, user roles and integrations, and you receive a fixed quote in writing after a discovery call." },
      { question: "How long does it take to build a web app?", answer: "Most web applications take 4 to 10 weeks. A focused first version can launch sooner, and more modules can be added afterwards." },
      { question: "Will my web app work on phones?", answer: "Yes. Every app is built mobile-first and responsive, and it can also be installed on a phone's home screen as a progressive web app." },
    ],
    keywords: ["web application development", "custom web app developer", "affordable web app development", "Next.js developer for hire"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    icon: "mobile",
    accent: "#0f766e",
    headline: "Mobile app development for iPhone and Android",
    summary: "One app for both platforms, with push notifications, offline mode and payments.",
    definition:
      "Mobile app development is the building of apps for iPhone and Android phones that users install from the app stores.",
    delivers: "cross-platform iOS and Android apps with push notifications, offline mode and secure payments",
    bestFor: "Businesses and startups whose customers or staff work mainly from phones",
    deliverables: [
      { title: "iOS and Android from one codebase", description: "One build for both platforms keeps cost and maintenance lower." },
      { title: "Push notifications", description: "Reach users with order updates, reminders and offers." },
      { title: "Offline mode", description: "Work continues without internet and syncs when the connection returns." },
      { title: "Store publishing", description: "I prepare listings and submit to Google Play and the Apple App Store." },
    ],
    whenToChoose: [
      "Your users are on phones and expect a native-feeling app.",
      "You need push notifications, camera, location or offline use.",
      "You want an icon on the home screen and a store presence.",
      "A web app alone would not be enough for your use case.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "PostgreSQL"],
    timeline: "6 to 12 weeks",
    startingPrice: 2500,
    priceNote: "Store developer account fees are paid by you directly",
    solutions: ["point-of-sale-software", "inventory-management-software", "hr-management-software"],
    related: ["web-application-development", "mvp-development", "custom-software-consulting"],
    faqs: [
      { question: "Do you build for both iPhone and Android?", answer: "Yes. A cross-platform approach builds both from a single codebase, which keeps cost and maintenance lower than two separate native apps." },
      { question: "How much does a mobile app cost?", answer: "Mobile apps from Felix Isaack start from {price}. Features such as payments, maps, chat and offline sync increase the scope, and you get a fixed quote first. Apple and Google charge their own developer account fees, which you pay directly." },
      { question: "Should I build a mobile app or a web app?", answer: "Start with a web app if you want the fastest and cheapest way to reach users on any device. Choose a mobile app when you need push notifications, device features or a store presence." },
      { question: "Will you publish the app to the stores?", answer: "Yes. I prepare the store listings and submit the app, using developer accounts that you own." },
    ],
    keywords: ["mobile app development", "React Native developer", "affordable mobile app developer", "Android and iOS app development"],
  },
  {
    slug: "desktop-app-development",
    name: "Desktop Application Development",
    icon: "desktop",
    accent: "#334155",
    headline: "Desktop application development for Windows, macOS and Linux",
    summary: "Software that works offline and connects to printers, scanners and other hardware.",
    definition:
      "Desktop application development is the building of software installed on Windows, macOS or Linux computers, which suits tools that must work offline, use local hardware or handle large files.",
    delivers: "Windows, macOS and Linux apps with offline mode, printing and barcode scanner support",
    bestFor: "Shops, clinics, offices and workshops that need software working without constant internet",
    deliverables: [
      { title: "Offline-first operation", description: "The app keeps working when internet is slow or down." },
      { title: "Hardware integration", description: "Receipt printers, barcode scanners, cash drawers and scales." },
      { title: "Local data with backup", description: "Fast local storage with scheduled backups and optional cloud sync." },
      { title: "Automatic updates", description: "New versions install themselves so every computer stays current." },
    ],
    whenToChoose: [
      "The software must keep working when internet is unreliable.",
      "You need to connect printers, scanners or other devices.",
      "You work with large files or heavy processing.",
      "Staff use fixed computers at counters, desks or workshops.",
    ],
    stack: ["Electron", "React", "TypeScript", "SQLite", "Node.js"],
    timeline: "6 to 12 weeks",
    startingPrice: 2000,
    priceNote: "Fixed quote after a discovery call",
    solutions: ["point-of-sale-software", "inventory-management-software", "erp-software"],
    related: ["web-application-development", "mobile-app-development", "custom-software-consulting"],
    faqs: [
      { question: "When should I choose a desktop app over a web app?", answer: "Choose desktop when the software must work offline, control hardware such as printers and scanners, or process large files quickly. Otherwise a web app is usually cheaper and easier to update." },
      { question: "How much does desktop app development cost?", answer: "Desktop apps from Felix Isaack start from {price}. Hardware integrations, data sync and installers for several operating systems add to the scope, and you receive a fixed quote first." },
      { question: "Does it work on Windows, Mac and Linux?", answer: "Yes. One codebase can produce installers for all three systems." },
      { question: "Can desktop data sync to the cloud?", answer: "Yes. The app saves locally for speed and syncs to a secure online database whenever internet is available." },
    ],
    keywords: ["desktop application development", "Electron developer", "offline desktop software", "Windows app development"],
  },
  {
    slug: "mvp-development",
    name: "MVP Development",
    icon: "mvp",
    accent: "#c2410c",
    headline: "MVP development to test your idea fast on a small budget",
    summary: "A working first version of your product, live in weeks instead of months.",
    definition:
      "MVP development is the building of the smallest working version of a product that real users can try, so you can test demand before paying for every feature.",
    delivers: "launch-ready MVPs with core features, user accounts, payments and analytics",
    bestFor: "Founders and startups validating an idea on a small budget",
    deliverables: [
      { title: "Feature scoping", description: "We cut the idea down to the few features that prove demand." },
      { title: "A live, hosted product", description: "Real users can sign up and use it, not just a prototype." },
      { title: "Payments and analytics", description: "Take your first payment and see how people use the product." },
      { title: "Code you own", description: "You get the full source code and can grow it later." },
    ],
    whenToChoose: [
      "You have an idea and want to test it before big spending.",
      "Your budget is limited and time to market matters.",
      "You need something to show investors or first customers.",
      "You are unsure which features matter most.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    timeline: "4 to 8 weeks",
    startingPrice: 2000,
    priceNote: "Fixed quote after scoping",
    solutions: ["ecommerce-website", "crm-software", "point-of-sale-software"],
    related: ["web-application-development", "mobile-app-development", "custom-software-consulting"],
    faqs: [
      { question: "What is an MVP in software development?", answer: "An MVP, or minimum viable product, is the simplest version of a product that solves one core problem for real users. It lets you learn from actual usage before building everything." },
      { question: "How much does MVP development cost?", answer: "MVPs from Felix Isaack start from {price}. Keeping the first version small is the best way to control cost, and you receive a fixed quote after scoping." },
      { question: "How many features should an MVP have?", answer: "Usually three to five core features that prove the main idea. Everything else goes on a later roadmap." },
      { question: "Can I grow the MVP into a full product?", answer: "Yes. The MVP is built on a scalable foundation and you own the code, so new features can be added in stages." },
    ],
    keywords: ["MVP development", "startup MVP developer", "build an MVP", "affordable MVP development"],
  },
  {
    slug: "custom-software-consulting",
    name: "Custom Software Consulting",
    icon: "consulting",
    accent: "#7c3aed",
    headline: "Custom software consulting: know what to build before you spend",
    summary: "Clear advice, a written plan and honest build-versus-buy guidance.",
    definition:
      "Custom software consulting is expert advice on what to build, how to build it and which technology to use, given before or during development.",
    delivers: "technical reviews, architecture plans, build-versus-buy advice and project roadmaps",
    bestFor: "Owners and teams planning software, or stuck with a project that is late, costly or unclear",
    deliverables: [
      { title: "Requirements and scoping", description: "Turn a vague idea into a clear, prioritised feature list." },
      { title: "Architecture and technology choices", description: "The right stack for your budget, team and growth plans." },
      { title: "Build versus buy analysis", description: "Honest advice on when an existing tool is cheaper than building." },
      { title: "Roadmap and estimate", description: "A phased plan with costs and timelines you can take to any developer." },
    ],
    whenToChoose: [
      "You are unsure whether to build custom software or buy a tool.",
      "You have quotes from developers and want a second opinion.",
      "An existing project is slow, buggy or over budget.",
      "You want a clear plan before spending on development.",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Cloud hosting"],
    timeline: "1 to 2 weeks",
    startingPrice: 300,
    priceNote: "Fixed-fee technical review",
    solutions: ["erp-software", "crm-software"],
    related: ["mvp-development", "web-application-development", "mobile-app-development"],
    faqs: [
      { question: "What does a software consultant do?", answer: "A software consultant helps you decide what to build, how to build it and what it should cost, then documents the plan so you can build it with any team." },
      { question: "How much does software consulting cost?", answer: "Consulting from Felix Isaack starts from {price} for a fixed-fee technical review and roadmap. Larger audits are quoted after a short call." },
      { question: "What do I receive at the end?", answer: "A written report with recommendations, an architecture outline, a phased roadmap and cost and time estimates." },
      { question: "Can I take the plan to another developer?", answer: "Yes. The roadmap and specifications are yours to use with any developer or team." },
    ],
    keywords: ["software consulting", "software consultant for hire", "build vs buy software", "technical review"],
  },
];

export const SERVICES: Service[] = RAW.map(({ definition, delivers, ...s }) => {
  const price = formatUSD(s.startingPrice);
  return {
    ...s,
    answer: `${definition} Felix Isaack delivers ${delivers}, typically in ${s.timeline}, starting from ${price}.`,
    faqs: s.faqs.map((f) => ({ ...f, answer: f.answer.replace("{price}", price) })),
  };
});

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const getServices = (slugs: string[]) =>
  slugs.map((slug) => getService(slug)).filter((x): x is Service => Boolean(x));