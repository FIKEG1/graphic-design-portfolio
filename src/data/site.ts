export const site = {
  name: "Fikadu",
  wordmark: "FIKADU",
  role: "Graphic Designer & Creative Visual Designer",
  positioning:
    "A creative visual designer specializing in modern graphic design, brand identity, digital content creation, and visually engaging communication.",
  message:
    "I transform ideas into meaningful visual experiences through creativity, design, and attention to detail.",
  headline: ["Designing", "ideas into", "visual", "experiences."],
  intro:
    "I'm a Graphic Designer and Creative Visual Designer passionate about transforming ideas into meaningful, engaging, and visually compelling designs.",
  availability: "Open to freelance projects and professional collaborations.",
  /**
   * Public site URL after deploy, with no trailing slash.
   * Example: "https://fikadu.vercel.app"
   * Used for canonical and Open Graph links. Leave empty until the domain is live.
   */
  url: "",
  /**
   * Contact details. Leave a field empty until you have the real value.
   * Empty fields are not shown as working links.
   */
  email: "fikaduguye0545@gmail.com",
  /** International number, digits only. Example: "251911000000" */
  whatsapp: "251905455438",
  socials: {
    linkedin: "",
    behance: "",
    dribbble: "",
    instagram: "",
  },
  /** Path under public/, or null until a portrait is added. Example: "/images/portrait.webp" */
  portrait: "/images/portrait.png" as string | null,
} as const

export const navItems = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
] as const

export const focusAreas = [
  "Brand identity",
  "Social content",
  "Thumbnails",
  "Posters & print",
] as const

export type SocialKey = keyof typeof site.socials

export const socialLabels: Record<SocialKey, string> = {
  linkedin: "LinkedIn",
  behance: "Behance",
  dribbble: "Dribbble",
  instagram: "Instagram",
}
