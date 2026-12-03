// EDIT this file with your real details. Only fill what is true.
export const ABOUT = {
  role: "Full-Stack Software Engineer",
  location: "Kenya",
  experience: "3 years", // e.g. "5 years". Leave "" to hide the row.
  photo: { src: "https://res.cloudinary.com/dqipsfxkh/image/upload/f_auto,q_auto,c_limit,w_1600/v1796290327/felixisaack/anhpnyh80qblupd0n60m.jpg", alt: "Portrait of Felix Isaack, full-stack software engineer" }, // e.g. "/felix.webp" (in /public)
  story: [
    "I build custom software and websites for businesses that want a reliable, affordable developer they can speak to directly.",
    "Every project is planned, built and supported by me, so there are no hand-offs, no account managers and no surprises. You get a fixed quote, weekly progress and plain-English updates.",
    "I work from Kenya and serve clients worldwide. Lower local costs are why I can price fairly without cutting quality.",
  ],
  skills: [
    { group: "Front end", items: ["Next.js", "React", "TypeScript", "Responsive, accessible CSS"] },
    { group: "Back end", items: ["Node.js", "PostgreSQL", "Prisma", "REST APIs", "Authentication", "Payments"] },
    { group: "Delivery", items: ["Git and GitHub", "Vercel deployments", "Performance tuning", "Technical SEO", "Structured data"] },
  ],
  principles: [
    { icon: "quote", title: "Fixed quotes", text: "You know the price and scope in writing before work starts." },
    { icon: "support", title: "Plain-English communication", text: "Weekly updates without jargon, and a reply within 24 hours." },
    { icon: "speed", title: "Fast and mobile-first", text: "Built for phones and slow connections first, then scaled up." },
    { icon: "code", title: "Code you own", text: "You receive the full source code and your data stays yours." },
    { icon: "search", title: "Built to be found", text: "Clean structure and structured data help Google and AI assistants understand your business." },
  ],
} as const;