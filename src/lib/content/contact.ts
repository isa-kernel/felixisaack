export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@felixisaack.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "", // digits only, e.g. 254712345678
  timezone: "East Africa Time (UTC+3)",
  replyTime: "within 24 hours",
};

export const whatsappLink = (text = "Hi Felix, I'd like to discuss a project.") =>
  CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}` : "";