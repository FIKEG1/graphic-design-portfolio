export const categories = [
  "Brand Identity & Logo Design",
  "Social Media Design",
  "YouTube Thumbnail Design",
  "Poster & Advertising Design",
  "Photo Manipulation",
  "Digital Marketing Graphics",
  "Editorial & Print Design",
  "UI/UX Design",
] as const

export type Category = (typeof categories)[number]

export type PaletteColor = {
  name: string
  hex: string
}

export type Project = {
  slug: string
  title: string
  category: Category
  placeholder: boolean
  client: string
  year: string
  summary: string
  description: string
  objective: string
  concept: string
  palette: PaletteColor[]
  typography: string[]
  tools: string[]
  image: string | null
  imageAlt: string
  gallery: { src: string; alt: string }[]
  frame: FrameKind
}

export type FrameKind =
  | "identity"
  | "social"
  | "thumbnail"
  | "poster"
  | "photo"
  | "marketing"
  | "editorial"
  | "interface"

export const projects: Project[] = [
  {
    slug: "brand-identity",
    title: "Form Studio Identity",
    category: "Brand Identity & Logo Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A geometric identity concept exploring structure, contrast, and a memorable letterform-led mark.",
    description: "A self-initiated identity study for a fictional creative studio. The system combines a compact geometric symbol, a direct wordmark, and a restrained editorial palette.",
    objective: "Build a flexible brand direction that feels modern, structured, and easy to recognize.",
    concept: "A cross-shaped negative-space mark expresses formation, balance, and the meeting of ideas.",
    palette: [
      { name: "Studio Ink", hex: "#101010" },
      { name: "Warm Paper", hex: "#F4F1EA" },
      { name: "Signal Yellow", hex: "#FFD166" },
    ],
    typography: ["Arial Bold", "Geometric sans serif"],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    image: "/projects/brand-identity.svg",
    imageAlt: "Form Studio geometric brand identity presentation",
    gallery: [],
    frame: "identity",
  },
  {
    slug: "social-media",
    title: "Make It Clear",
    category: "Social Media Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A bold three-part social campaign built around direct messages, strong shapes, and consistent pacing.",
    description: "A self-initiated social media campaign study using modular frames for short, clear visual statements.",
    objective: "Create a recognizable feed series that remains readable at small sizes.",
    concept: "Large type and simple geometric art keep each post independent while forming a coherent set.",
    palette: [
      { name: "Ink", hex: "#101010" },
      { name: "Paper", hex: "#FFFFFF" },
      { name: "Signal Yellow", hex: "#FFD166" },
      { name: "Studio Violet", hex: "#5A4FFF" },
    ],
    typography: ["Bold grotesk"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Express"],
    image: "/projects/social-media.svg",
    imageAlt: "Three-post Make It Clear social media campaign",
    gallery: [],
    frame: "social",
  },
  {
    slug: "youtube-thumbnail",
    title: "Design in 60 Seconds",
    category: "YouTube Thumbnail Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A high-contrast 16:9 thumbnail concept designed for rapid recognition and small-screen readability.",
    description: "A self-initiated YouTube thumbnail study using a strong focal form, short phrase, and limited color palette.",
    objective: "Communicate a fast design topic instantly without overcrowding the frame.",
    concept: "A large title pairs with a simple visual stopwatch language to imply speed and clarity.",
    palette: [
      { name: "Charcoal", hex: "#151515" },
      { name: "Coral", hex: "#FF5C35" },
      { name: "Signal Yellow", hex: "#FFD166" },
      { name: "White", hex: "#FFFFFF" },
    ],
    typography: ["Heavy grotesk"],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    image: "/projects/youtube-thumbnail.svg",
    imageAlt: "Design in 60 Seconds YouTube thumbnail concept",
    gallery: [],
    frame: "thumbnail",
  },
  {
    slug: "poster-advertising",
    title: "New Shape Now",
    category: "Poster & Advertising Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A typographic poster concept combining an urgent call to action with oversized editorial type.",
    description: "A self-initiated poster study exploring split composition, saturated color, and a bold public-message hierarchy.",
    objective: "Create a poster that can be understood from a distance while retaining visual detail.",
    concept: "One bright informational field is balanced against a darker graphic field, with the title acting as the main visual.",
    palette: [
      { name: "Lime", hex: "#C7FF47" },
      { name: "Ink", hex: "#101010" },
      { name: "Coral", hex: "#FF5C35" },
      { name: "Signal Yellow", hex: "#FFD166" },
    ],
    typography: ["Heavy grotesk", "Condensed display"],
    tools: ["Adobe Illustrator", "Adobe InDesign"],
    image: "/projects/poster-advertising.svg",
    imageAlt: "New Shape Now typographic poster concept",
    gallery: [],
    frame: "poster",
  },
  {
    slug: "photo-manipulation",
    title: "Synthetic Horizon",
    category: "Photo Manipulation",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A surreal composite study using a symbolic landscape, strong silhouette, and constrained color.",
    description: "A self-initiated photo-manipulation concept combining geometric forms with a composed human silhouette.",
    objective: "Explore atmosphere and visual metaphor through controlled compositing.",
    concept: "A rising sun is framed as both landscape and human shape to suggest transition and possibility.",
    palette: [
      { name: "Blue Horizon", hex: "#70A6FF" },
      { name: "Lavender", hex: "#D2C1FF" },
      { name: "Ink", hex: "#101010" },
      { name: "Sun Yellow", hex: "#FFD166" },
    ],
    typography: ["Geometric sans serif"],
    tools: ["Adobe Photoshop"],
    image: "/projects/photo-manipulation.svg",
    imageAlt: "Synthetic Horizon surreal photo composite",
    gallery: [],
    frame: "photo",
  },
  {
    slug: "marketing-graphics",
    title: "Attention to Action",
    category: "Digital Marketing Graphics",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A conversion-focused marketing graphic concept built around a simple message and immediate visual payoff.",
    description: "A self-initiated digital marketing layout study for a concise, high-impact campaign message.",
    objective: "Move attention from the headline through a visual equation into a single action.",
    concept: "The A plus B formula turns a complex growth idea into a memorable visual shorthand.",
    palette: [
      { name: "Ink", hex: "#101010" },
      { name: "Violet", hex: "#5A4FFF" },
      { name: "Coral", hex: "#FF5C35" },
      { name: "Yellow", hex: "#FFD166" },
    ],
    typography: ["Heavy grotesk"],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    image: "/projects/marketing-graphics.svg",
    imageAlt: "Attention to Action digital marketing graphic",
    gallery: [],
    frame: "marketing",
  },
  {
    slug: "editorial-print",
    title: "The Shape of Ideas",
    category: "Editorial & Print Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A double-page editorial concept combining expressive display type with disciplined journal structure.",
    description: "A self-initiated editorial and print layout study pairing an image-led left page with a structured reading page.",
    objective: "Balance visual impact with a calm, legible editorial rhythm.",
    concept: "A central vertical division separates image and text while a serif headline introduces warmth.",
    palette: [
      { name: "Warm Paper", hex: "#F7F5EE" },
      { name: "Stone", hex: "#C9C4B8" },
      { name: "Ink", hex: "#101010" },
      { name: "Signal Yellow", hex: "#FFD166" },
    ],
    typography: ["Georgia", "Clean grotesk"],
    tools: ["Adobe InDesign", "Adobe Illustrator"],
    image: "/projects/editorial-print.svg",
    imageAlt: "The Shape of Ideas editorial spread concept",
    gallery: [],
    frame: "editorial",
  },
  {
    slug: "interface-study",
    title: "Creative Workspace",
    category: "UI/UX Design",
    placeholder: false,
    client: "Self-initiated",
    year: "2026",
    summary: "A dashboard interface concept for organizing visual projects, status, and review-ready assets.",
    description: "A self-initiated interface study focused on hierarchy, asset visibility, and clear project states.",
    objective: "Make project status and the next action easy to understand at a glance.",
    concept: "A quiet workspace frame uses one strong accent color to separate primary actions and status.",
    palette: [
      { name: "Black", hex: "#0D0D0D" },
      { name: "Surface", hex: "#171717" },
      { name: "Paper", hex: "#F2EFE8" },
      { name: "Yellow", hex: "#FFD166" },
    ],
    typography: ["Clean grotesk"],
    tools: ["Figma", "Adobe Illustrator"],
    image: "/projects/interface-study.svg",
    imageAlt: "Creative workspace dashboard interface concept",
    gallery: [],
    frame: "interface",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
