export const services = [
  {
    id: "custom-software",
    title: "Custom software and app development",
    text: "From mobile apps to web platforms, we build scalable, high-performance solutions tailored to your market.",
  },
  {
    id: "ux-design",
    title: "Prototyping and UX design",
    text: "Bring your ideas to life with interactive prototypes and modern UI/UX design that validate concepts, elevate usability, and create seamless digital experiences users love.",
  },
  {
    id: "e-commerce",
    title: "E-commerce solutions",
    text: "Together we transform your business, from the people to the processes.",
  },
  {
    id: "ai-automation",
    title: "AI integration and automation",
    text: "Enhance your product with AI features, from predictive analytics to smart chatbots, to improve efficiency.",
  },
  {
    id: "cloud-devops",
    title: "Cloud architecture and DevOps",
    text: "Deploy with confidence. We design secure, scalable, and cost-efficient cloud infrastructure, with automated testing.",
  },
  {
    id: "startup-growth",
    title: "Startup growth consulting",
    text: "We are more than a dev shop. We help you refine your business model, optimize workflows, and prepare for funding rounds.",
  },
];

export const technologyGroups = [
  {
    title: "Frontend & UI",
    description: "Fast, accessible interfaces built for modern web browsers.",
    items: [
      { name: "React", role: "UI library", src: "/tech/react.png" },
      { name: "Next.js", role: "Full-stack React", src: "/tech/nextjs.png" },
      { name: "TypeScript", role: "Typed JavaScript", src: "/tech/typescript.png" },
      { name: "JavaScript", role: "Web language", src: "/tech/javascript.png" },
      { name: "Tailwind CSS", role: "Design systems", src: "/tech/tailwind.png" },
      { name: "HTML5", role: "Semantic markup", src: "/tech/html.png" },
    ],
  },
  {
    title: "Backend & Databases",
    description: "Reliable APIs, services, and data storage built to scale.",
    items: [
      { name: "Node.js", role: "Server runtime", src: "/tech/nodejs.png" },
      { name: "NestJS", role: "Structured APIs", src: "/tech/nestjs.png" },
      { name: "Express", role: "Web framework", src: "/tech/express.png" },
      { name: "PostgreSQL", role: "Relational database", src: "/tech/postgresql.svg" },
      { name: "MongoDB", role: "Document database", src: "/tech/mongodb.png" },
    ],
  },
  {
    title: "Mobile & Systems",
    description: "Cross-platform mobile apps and high-performance software.",
    items: [
      { name: "Flutter", role: "Cross-platform mobile", src: "/tech/flutter.png" },
      { name: ".NET", role: "Enterprise backend", src: "/tech/dotnet.png" },
      { name: "C++", role: "Systems & speed", src: "/tech/cpp.png" },
    ],
  },
];

export const technologies = technologyGroups.flatMap((group) => group.items);

export const benefits = [
  "Customized solution",
  "Advanced technology",
  "Virtual technology",
  "Scalable and cost-effective",
];
