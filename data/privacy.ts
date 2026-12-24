export type PolicyBlock =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export const policy: { title: string; blocks: PolicyBlock[] }[] = [
  {
    title: "Introduction",
    blocks: [
      {
        type: "text",
        text: "Welcome to Lead Softwares (“we”, “our” or “us”). We are committed to protecting your privacy and ensuring the security of your personal information.",
      },
      {
        type: "text",
        text: "By using our platforms, you agree to the collection, use, and disclosure of your information in accordance with this Privacy Policy.",
      },
    ],
  },
  {
    title: "Information we collect",
    blocks: [
      { type: "text", text: "We may collect the following types of information depending on the service you use:" },
      { type: "subheading", text: "Personal information" },
      {
        type: "list",
        items: [
          "Name, email address, phone number, and profile details.",
          "Payment and billing information (processed securely via third-party gateways such as Stripe, RevenueCat, or Google Play).",
          "Identification or verification data if required for specific services.",
        ],
      },
      { type: "subheading", text: "Non-personal information" },
      {
        type: "list",
        items: [
          "Device information (model, OS, unique identifiers).",
          "IP address, browser type, and language preferences.",
          "Usage data (app interactions, session duration, crash reports, etc.).",
        ],
      },
      { type: "subheading", text: "Location information" },
      {
        type: "text",
        text: "Some apps (e.g., ride-sharing or delivery platforms) may collect location data to enable service functionality such as driver tracking, route optimization, or nearby services.",
      },
    ],
  },
  {
    title: "How we use your information",
    blocks: [
      {
        type: "list",
        items: [
          "Provide, improve, and personalize our services.",
          "Process payments, subscriptions, and in-app purchases.",
          "Ensure app functionality and technical support.",
          "Communicate updates, promotions, or policy changes.",
          "Enhance safety, fraud prevention, and compliance with legal obligations.",
        ],
      },
      { type: "strong", text: "We do not sell user data under any circumstances." },
    ],
  },
  {
    title: "Data sharing and disclosure",
    blocks: [
      {
        type: "list",
        items: [
          "With trusted service providers (e.g., payment processors, analytics, and hosting partners).",
          "With business partners where collaboration enhances user experience.",
          "When required by law, court order, or government request.",
        ],
      },
      { type: "text", text: "All third-party partners comply with strict data protection standards." },
    ],
  },
  {
    title: "Data security",
    blocks: [
      {
        type: "text",
        text: "We use advanced encryption, secure servers, and limited-access systems to protect your information. However, no online platform is 100% risk-free, so we encourage safe practices.",
      },
    ],
  },
  {
    title: "Data retention",
    blocks: [
      {
        type: "text",
        text: "We retain user data only as long as necessary to fulfill the purposes outlined in this policy or comply with legal obligations. Users may request deletion at any time (see Section 9).",
      },
    ],
  },
  {
    title: "Children’s privacy",
    blocks: [
      {
        type: "text",
        text: "Our services are not directed to children under 13 (or 16 in some regions). We do not knowingly collect data from minors and delete it if discovered.",
      },
    ],
  },
  {
    title: "Cookies and tracking technologies",
    blocks: [
      {
        type: "text",
        text: "We may use cookies and similar technologies to improve user experience. Users can disable cookies through browser settings.",
      },
    ],
  },
  {
    title: "Your rights",
    blocks: [
      {
        type: "list",
        items: [
          "Request access, correction, or deletion of your data.",
          "Withdraw consent or opt-out of marketing.",
          "Restrict or object to certain processing activities.",
        ],
      },
      { type: "text", text: "To exercise these rights, contact us at contact@leadsoftwares.com." },
    ],
  },
  {
    title: "Third-party services",
    blocks: [
      {
        type: "text",
        text: "We may use third-party APIs or SDKs (e.g., Google Maps, Firebase, Stripe, RevenueCat). These providers operate under their own privacy policies.",
      },
    ],
  },
  {
    title: "International data transfers",
    blocks: [
      {
        type: "text",
        text: "Your information may be transferred to other countries. We ensure all transfers comply with applicable laws.",
      },
    ],
  },
  {
    title: "Updates to this policy",
    blocks: [
      {
        type: "text",
        text: "We may update this policy periodically. Continued use of our services means you accept the updated terms.",
      },
    ],
  },
  {
    title: "Contact us",
    blocks: [{ type: "text", text: "Lead Softwares, contact@leadsoftwares.com, www.leadsoftwares.com" }],
  },
];
