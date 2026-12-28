export type Platform = "Web" | "Mobile";

export type Project = {
  name: string;
  href: string;
  /** What kind of product it is, in plain words. */
  kind: string;
  summary: string;
  platforms: Platform[];
  image: string;
  alt: string;
  /** Phone view, shown when the gallery is filtered to mobile. */
  mobileImage?: string;
};

export const neatploy = {
  name: "Neatploy",
  href: "https://neatploy.com/",
  kind: "Cloud deployment platform",
  summary:
    "Deploy an app and its database without touching a server. Connect a GitHub repo or pick a template, and Neatploy builds it, links the databases, and puts it live on your own domain with HTTPS.",
  highlights: [
    "Every push to GitHub deploys again, with no Dockerfile needed",
    "Postgres, MySQL, Redis, or MongoDB ready in seconds",
    "15 open-source templates that launch in one click",
    "Health-checked releases, with one-click rollback",
  ],
};

export const projects: Project[] = [
  {
    name: neatploy.name,
    href: neatploy.href,
    kind: neatploy.kind,
    summary:
      "Builds your code, links your databases, and puts your app live on your own domain, all from one canvas.",
    platforms: ["Web"],
    image: "/work/neatploy.webp",
    alt: "Neatploy website on a laptop-sized window and a phone",
  },
  {
    name: "Lawraze",
    href: "https://www.lawraze.com/",
    kind: "Legal practice management",
    summary:
      "Helps law firms manage clients, cases, documents, and time tracking in one place, with AI taking on the repetitive tasks.",
    platforms: ["Web", "Mobile"],
    image: "/work/web/lawraze.webp",
    mobileImage: "/work/phone/lawraze.webp",
    alt: "Lawraze website on a desktop window and a phone",
  },
  {
    name: "Barq e Shop",
    href: "https://www.barqeshop.com/",
    kind: "Solar e-commerce",
    summary:
      "An online store for solar panels, inverters, batteries, and kits, designed around Pakistan’s energy needs.",
    platforms: ["Web", "Mobile"],
    image: "/work/web/barq-e-shop.webp",
    mobileImage: "/work/phone/barq-e-shop.webp",
    alt: "Barq e Shop website on a desktop window and a phone",
  },
  {
    name: "Super Aurora",
    href: "https://superaurorafestival.com/",
    kind: "Art and music festival",
    summary: "The website for an art and music festival in Rome, with the lineup, playlist, camping details, and tickets.",
    platforms: ["Web", "Mobile"],
    image: "/work/web/super-aurora.webp",
    mobileImage: "/work/phone/super-aurora.webp",
    alt: "Super Aurora festival website on a desktop window and a phone",
  },
  {
    name: "Solabran",
    href: "https://www.solabran.ca/",
    kind: "Solar equipment store",
    summary:
      "A solar store with a calculator that works out how many panels you need from your appliances and usage hours.",
    platforms: ["Web", "Mobile"],
    image: "/work/web/solabran.webp",
    mobileImage: "/work/phone/solabran.webp",
    alt: "Solabran website on a desktop window and a phone",
  },
  {
    name: "Quotelyn",
    href: "https://www.quotelyn.com/",
    kind: "CRM platform",
    summary: "A CRM for managing clients, following the sales pipeline, and closing deals from one dashboard.",
    platforms: ["Web", "Mobile"],
    image: "/work/web/quotelyn.webp",
    mobileImage: "/work/phone/quotelyn.webp",
    alt: "Quotelyn home page on a phone",
  },
];
