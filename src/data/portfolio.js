export const profile = {
  name: ["Oluwatobi", "Adeniji"],
  role: "Full-stack software engineer",
  pitch:
    "I build payment, point-of-sale and logistics products, from the interface your customers tap to the database underneath.",
  email: "jsoluwatobi2@gmail.com",
  phone: "+234 707 368 6955",
  linkedin: "https://www.linkedin.com/in/oluwatobi-adebayo-adeniji-2b5514397/",
  github: "https://github.com/tobiSticks",
  cv: "./assets/Oluwatobi_Adeniji_Resume.pdf",
};

export const featured = [
  {
    id: "tadexpress",
    title: "TadExpress and TadExpress Driver",
    kind: "Logistics apps",
    status: "Live on Google Play",
    image: "./assets/work/tadexpress.webp",
    alt: "TadExpress app screens for tracking a package and entering a pickup address",
    body: "Customers book a delivery, fund a wallet and track the package to the door. I build and maintain the customer app, the companion driver app for job assignment, and the REST services behind both.",
    tools: ["Flutter", "Dart", "Node.js", "REST APIs"],
    link: "https://play.google.com/store/apps/details?id=com.lifeofstephanie.Tadexpresssendermobile",
    linkLabel: "Customer app",
    secondLink: "https://play.google.com/store/apps/details?id=com.tadexpress.driver&gl=NG",
    secondLinkLabel: "Driver app",
  },
  {
    id: "tadexpress-pos",
    title: "TadExpress POS",
    kind: "Point of sale",
    status: "Live on Google Play",
    image: "./assets/work/tadexpress-pos.webp",
    alt: "TadExpress POS running on card terminals, showing the sales dashboard and a successful payment",
    body: "Checkout, payments, refunds, inventory and sales reports for shops and restaurants. I took the front end from Figma to production and designed the REST endpoints, with authentication and role-based access.",
    tools: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    link: "https://play.google.com/store/apps/details?id=com.robotobi.pos",
    linkLabel: "View on Google Play",
  },
  {
    id: "onepost",
    title: "onePost",
    kind: "AI product",
    status: "Live",
    image: "./assets/work/onepost.webp",
    alt: "onePost home page with the headline Turn 1 Blog Post Into 6 Platform-Ready Posts",
    body: "My own SaaS. Paste a blog post or YouTube link and it writes posts for six platforms in your tone. It includes transcript extraction, saved tone profiles and Paystack billing that enforces plans through webhooks.",
    tools: ["Next.js", "TypeScript", "Claude API", "Supabase", "Paystack", "Tailwind CSS"],
    link: "https://one-post-rho.vercel.app",
    linkLabel: "Open onePost",
  },
  {
    id: "busybrains",
    title: "BusyBrains Tech-Hub",
    kind: "Company platform",
    status: "Live",
    image: "./assets/work/busybrains.webp",
    alt: "BusyBrains Tech-Hub home page with the headline Ten disciplines. One case file.",
    body: "The whole platform, built alone: data model, interface, email and deployment. Every request gets a reference code, staff move it through a status pipeline, and customers can look up where it stands.",
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Resend", "Tailwind CSS"],
    link: "https://busybrainstech-hub.com.ng/",
    linkLabel: "Visit the site",
  },
  {
    id: "robolearn",
    title: "RoboLearn",
    kind: "Learning platform",
    status: "Live",
    image: "./assets/work/robolearn.webp",
    alt: "RoboLearn home page with the headline Learn robotics, from the ground up",
    body: "Robotics lessons across software, mechanical and electrical tracks. An AI tutor answers in the context of the lesson you have open, and generated quizzes track your progress.",
    tools: ["Next.js", "TypeScript", "Claude API", "Supabase", "MDX", "Tailwind CSS"],
    link: "https://robo-learn-six.vercel.app/",
    linkLabel: "Open RoboLearn",
  },
  {
    id: "captiongrab",
    title: "CaptionGrab",
    kind: "Free tool",
    status: "Live",
    image: "./assets/work/captiongrab.webp",
    alt: "CaptionGrab page with a field for pasting a YouTube link",
    body: "Paste a YouTube link and download the subtitles as SRT, VTT or TXT, ready for Premiere or DaVinci Resolve. No sign-up needed.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://caption-grab.vercel.app/",
    linkLabel: "Try CaptionGrab",
  },
];

export const more = [
  {
    id: "swiftyex",
    title: "SwiftyEx Mini App",
    status: "Shipped for a hackathon",
    body: "A trading app inside Telegram: live charts and rates, a portfolio dashboard, price alerts, a multi-step swap flow and a Groq-powered assistant, with fallbacks for when third-party APIs fail.",
    tools: ["React", "TypeScript", "Groq API", "Tailwind CSS"],
  },
  {
    id: "onesound",
    title: "oneSound",
    status: "Shipped for Windows",
    body: "Turns any phone into a wireless PC speaker through its browser, over WiFi, with nothing to install on the phone. It has a custom AudioWorklet jitter buffer, runtime TLS certificates and QR-code pairing.",
    tools: ["Python", "WebSockets", "Web Audio API"],
  },
  {
    id: "voisera",
    title: "Voisera",
    status: "In development",
    body: "Voice bookkeeping for Nigerian market traders, built through ACE Startup Academy 2026. It is designed for low-literacy users on patchy connections.",
    tools: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    id: "forexedge",
    title: "ForexEdge",
    status: "Built, not yet public",
    body: "A marketplace where traders list and sell strategies. Paystack webhooks are HMAC-verified, downloads are gated with signed URLs, and dashboards show profit and win rate.",
    tools: ["Next.js", "Supabase", "PostgreSQL", "Paystack", "Tailwind CSS"],
  },
];

export const roles = [
  {
    id: "techsolutions",
    role: "Backend and full-stack engineer",
    org: "Techsolutions",
    date: "Jul 2026 to now",
    points: [
      "Build and maintain the backend for a point-of-sale platform and a logistics suite, both live on Google Play.",
      "Built the POS front end from Figma: checkout, payment flows, inventory and sales reporting.",
      "Design REST endpoints shared by web and mobile, with authentication, role-based access and server-side validation.",
    ],
    tools: ["React", "TypeScript", "Flutter", "Node.js", "REST APIs"],
  },
  {
    id: "nexapay",
    role: "Frontend engineer",
    org: "NexaPay",
    date: "Nov 2025 to now",
    points: [
      "Build and maintain the customer-facing interface of a live payments product.",
      "Architected the reusable, accessible component library, cutting estimated build time for new screens by about 30%.",
      "Own frontend performance: profiling, page load and render optimisation.",
    ],
    tools: ["React", "TypeScript", "REST APIs"],
  },
  {
    id: "busybrains-role",
    role: "Full-stack engineer",
    org: "BusyBrains Tech-Hub",
    date: "Jun 2026 to now",
    points: [
      "Designed and delivered the company platform end to end, from data model to deployment.",
      "Built the reference-code system, staff dashboard and customer lookup.",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Resend"],
  },
  {
    id: "nerc",
    role: "Software engineer, NYSC placement",
    org: "Nigerian Electricity Regulatory Commission",
    date: "2026 to now",
    points: [
      "Building a searchable procurement archive to replace paper records.",
      "Enforced admin, archivist and viewer access with database row-level security.",
      "Put immutability and audit logging in database triggers, so records hold up however the data is reached.",
    ],
    tools: ["PostgreSQL"],
  },
  {
    id: "afterquery",
    role: "Full-stack engineer expert",
    org: "AfterQuery",
    date: "Aug 2026 to now",
    points: [
      "Build software-engineering tasks used to train and assess frontier AI models, including reference repositories and automated verifier tests.",
    ],
    tools: [],
  },
  {
    id: "independent",
    role: "Full-stack engineer",
    org: "Independent practice",
    date: "Jan 2022 to now",
    points: [
      "Deliver client applications from scoping to post-launch support, often as the only engineer.",
      "Build AI products on the Claude and Groq APIs, and payment integrations with Paystack and Stripe.",
    ],
    tools: ["Next.js", "TypeScript", "Python", "Supabase", "Claude API", "Groq API", "Paystack", "Stripe"],
  },
];

export const credentials = [
  {
    title: "Published research",
    body: "Co-author of “Development of a Multimodal Predictive System for Skin Cancer”, a systematic review of deep learning and data fusion techniques. NIPES Journal of Science and Technology Research, 2025.",
    link: "https://journals.nipes.org/index.php/jstrissue/article/view/2413",
    linkLabel: "Read the paper",
  },
  {
    title: "Open source",
    body: "Two merged pull requests in EngiPay. One added HTTP security headers and a report-only Content Security Policy with unit tests, closing two issues.",
    link: "https://github.com/tobiSticks",
    linkLabel: "See my GitHub",
  },
  {
    title: "B.Sc. Computer Science",
    body: "Landmark University, Omu-Aran, 2021 to 2025. CGPA 3.98 out of 5.00.",
  },
];

/** Tools in display order. Where each was used is worked out from the entries above. */
export const toolGroups = [
  { name: "Interface", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MDX", "Web Audio API"] },
  { name: "Backend and data", tools: ["Node.js", "Python", "REST APIs", "WebSockets", "PostgreSQL", "Supabase", "Resend"] },
  { name: "Mobile", tools: ["Flutter", "Dart"] },
  { name: "Payments", tools: ["Paystack", "Stripe"] },
  { name: "AI", tools: ["Claude API", "Groq API"] },
];

export function usesOf(tool) {
  return [
    ...[...featured, ...more]
      .filter((p) => p.tools.includes(tool))
      .map((p) => ({ id: p.id, title: p.title, note: p.status, href: p.link })),
    ...roles
      .filter((r) => r.tools.includes(tool))
      .map((r) => ({ id: r.id, title: r.org, note: r.role })),
  ];
}
