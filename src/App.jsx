import React, { useState } from 'react';
import {
  Code,
  Layers,
  BarChart3,
  BookOpen,
  Mail,
  Linkedin,
  Github,
  Award,
  Calendar,
  Eye,
  School,
  Briefcase,
  Database,
  SquareCode,
  Menu,
  X,
  Terminal,
  Smartphone,
  ListTodo,
  TrendingUp,
  Sparkles,
  ExternalLink,
  Zap,
  Cpu,
  Youtube,
  Cast,
  Building2,
  ShoppingCart,
  Truck,
  GitMerge,
  FlaskConical,
  Phone,
  MapPin,
  ArrowUpRight,
  Star,
  Globe,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

const portfolioData = {
  name: "Oluwatobi Adeniji",
  title: "Full-Stack Software Engineer",
  subtitle: "TypeScript · Python · React / Next.js · Flutter",
  tagline: "Abuja, Nigeria (UTC+1) · Open to Remote",
  bio: "Full-stack software engineer with 4+ years delivering production software across web, backend, and mobile — React, Next.js, and TypeScript on the front end, Node.js, Python, and PostgreSQL on the back end, and Flutter on mobile with applications live on the Google Play Store. Work spans fintech payments, point-of-sale, logistics, and public-sector records systems, with merged open-source contributions and ongoing frontier-model evaluation work for AI labs. Comfortable owning a build end-to-end — data model through interface to deployment — and equally comfortable inside codebases I did not write.",

  stats: [
    { label: "Years Experience", value: "4+" },
    { label: "Production Apps", value: "10+" },
    { label: "Live on Play Store", value: "2" },
    { label: "Current Roles", value: "4" },
  ],

  contact: {
    email: "jsoluwatobi2@gmail.com",
    phone: "+234 707 368 6955",
    linkedin: "https://www.linkedin.com/in/oluwatobiadebayo-2b5514397",
    github: "https://github.com/tobiSticks",
    cvUrl: "./assets/Oluwatobi_Adeniji_Resume.pdf",
  },

  skills: {
    languages: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "Dart", "Java (fundamentals)", "HTML5", "CSS3"],
    frontend: ["React.js", "Next.js 15 (App Router)", "Tailwind CSS", "Framer Motion", "Vite", "MDX", "WCAG Accessibility", "Figma-to-Code"],
    backend: ["Node.js", "Python", "REST API Design", "JWT Authentication", "Role-Based Access Control", "WebSockets", "HMAC Verification", "asyncio / aiohttp"],
    databases: ["PostgreSQL", "Supabase (Auth, Storage)", "Row-Level Security", "Schema & Trigger Design", "Query Optimisation"],
    mobile: ["Flutter", "Android Development", "Google Play Store", "Mobile Performance"],
    ai: ["Anthropic Claude API", "Groq API (Llama 3.3)", "Streaming & Async LLM", "Prompt Engineering", "Automated Verifiers", "Model Evaluation"],
    payments: ["Paystack (Webhooks, HMAC)", "Stripe (Subscriptions, Webhooks)"],
    tools: ["Git / GitHub", "Vercel", "CI/CD Pipelines", "Figma", "Linux", "Agile / Scrum"],
  },

  projects: [
    {
      id: 10,
      title: "BusyBrains Tech-Hub — Corporate Platform",
      icon: Building2,
      description: "Designed and delivered the company's entire platform end-to-end — architecture, PostgreSQL data model, interface, transactional email and deployment. Built a ticket-style reference and status-pipeline system: schema design, reference-code generation, staff-side status management, and a customer-facing lookup interface.",
      technologies: ["Next.js 15", "TypeScript", "Supabase", "Resend", "Tailwind CSS"],
      link: "https://busybrainstech-hub.com.ng/",
      linkLabel: "Live Site",
      status: "Live · Production",
      featured: true,
    },
    {
      id: 12,
      title: "TadExpress & TadExpress Driver",
      icon: Truck,
      description: "Two-sided logistics product live on the Google Play Store — a customer ordering application and a companion driver application for job assignment and delivery workflow. I build and maintain both the mobile clients and the REST services that back them, owning the full stack from data model to deployment.",
      technologies: ["Flutter", "Dart", "REST APIs", "Node.js", "Google Play Store"],
      status: "Live · Google Play Store",
      featured: true,
    },
    {
      id: 0,
      title: "onePost — AI Content Repurposing SaaS",
      icon: Sparkles,
      description: "Full-stack SaaS enabling content creators to transform long-form content into platform-optimized posts for LinkedIn, Twitter/X, Instagram, TikTok, newsletters, and SEO — in under 10 seconds. Features a custom tone profile system, YouTube transcript extraction, blog scraping, and a complete Paystack billing stack with webhook-driven plan enforcement.",
      technologies: ["Next.js 15", "TypeScript", "Claude API", "Supabase", "Paystack", "Tailwind CSS"],
      link: "https://one-post-rho.vercel.app",
      linkLabel: "Live Demo",
      status: "Live · Production",
      featured: true,
    },
    {
      id: 13,
      title: "SwiftyEx — Trading Mini App",
      icon: TrendingUp,
      description: "Trading and market-tracking Mini App built inside a constrained mobile viewport: live charts and rates, portfolio dashboard, price alerts, a multi-step swap flow, and a Groq-powered AI assistant integrated against live third-party APIs with defensive fallbacks. Built from an empty repository and shipped to a hackathon deadline.",
      technologies: ["React", "TypeScript", "Vite", "Groq API", "Tailwind CSS"],
      status: "Shipped · Hackathon",
      featured: true,
    },
    {
      id: 14,
      title: "Voisera — AI Voice Bookkeeping",
      icon: Cpu,
      description: "AI voice bookkeeping MVP for Nigerian informal market traders, built through the ACE Startup Academy 2026 programme (SMEDAN/KOICA). Owns the Supabase data layer and Next.js dashboard — designed for low-literacy users on intermittent connectivity with voice-first interaction.",
      technologies: ["Next.js 15", "Supabase", "AI Voice", "TypeScript", "Tailwind CSS"],
      status: "In Development · ACE Startup Academy",
      featured: false,
    },
    {
      id: 11,
      title: "POS System — Techsolutions",
      icon: ShoppingCart,
      description: "Point-of-sale application built from Figma specifications through to production — covering checkout and payment flows, product catalogue, inventory management, and sales reporting. Also design REST endpoints consumed by both web and mobile clients with authentication, RBAC, and server-side validation.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Figma-to-Code"],
      link: "CLASSIFIED",
      status: "In Development",
      featured: false,
    },
    {
      id: 9,
      title: "oneSound — Phone-as-Speaker Streaming",
      icon: Cast,
      description: "Windows desktop app that captures live system audio and streams it to any phone's browser over WiFi — turning a phone into a wireless PC speaker with no app install, cloud, or cables. Features a custom AudioWorklet jitter buffer, runtime self-signed TLS, and mDNS + QR-code discovery for instant zero-config pairing. Packaged as a standalone Windows executable with PyInstaller.",
      technologies: ["Python", "asyncio", "aiohttp", "WebSockets", "WASAPI", "Web Audio API", "PyInstaller"],
      status: "Shipped · Windows Desktop",
      featured: false,
    },
    {
      id: 7,
      title: "RoboLearn — AI Robotics Learning Platform",
      icon: Cpu,
      description: "Full-stack robotics learning platform with structured tracks across Software (Python, ROS 2, simulation), Mechanical, and Electrical engineering. Features an AI tutor powered by Claude in the exact context of the active lesson, quiz generation with progress tracking, a community hub, and a leaderboard.",
      technologies: ["Next.js 15", "TypeScript", "Claude API", "Supabase", "MDX", "Tailwind CSS"],
      link: "https://robo-learn-six.vercel.app/",
      linkLabel: "Live Demo",
      status: "Live · Production",
      featured: false,
    },
    {
      id: 8,
      title: "CaptionGrab — YouTube Caption Extractor",
      icon: Youtube,
      description: "Free tool that extracts subtitles from any YouTube video and downloads them as .SRT, .VTT, or .TXT files — no sign-up required. Supports 23 languages, YouTube Shorts, and professional editing tools like Adobe Premiere and DaVinci Resolve.",
      technologies: ["Next.js 15", "TypeScript", "YouTube API", "Tailwind CSS"],
      link: "https://caption-grab.vercel.app/",
      linkLabel: "Live Demo",
      status: "Live · Free Tool",
      featured: false,
    },
    {
      id: 1,
      title: "ForexEdge Marketplace",
      icon: TrendingUp,
      description: "Full-stack FinTech marketplace enabling traders to list, sell, and track performance metrics for algorithmic and manual strategies. Features Paystack webhooks with HMAC verification, digital asset gating via Supabase Signed URLs, and real-time PnL / Win Rate dashboards.",
      technologies: ["Next.js 14", "Supabase", "PostgreSQL", "Paystack", "Tailwind CSS"],
      link: "CLASSIFIED",
      status: "Production Ready",
      featured: false,
    },
    {
      id: 3,
      title: "Fashion Designer E-Commerce",
      icon: Layers,
      description: "Fully responsive e-commerce web app for a local fashion designer — dynamic product listings, high-resolution image galleries, and a user-friendly contact form.",
      technologies: ["React.js", "Tailwind CSS", "JavaScript"],
      link: "https://nma-finese.vercel.app/",
      linkLabel: "Live Demo",
      status: "Deployed",
      featured: false,
    },
  ],

  experience: [
    {
      type: "Work",
      role: "Backend & Full-Stack Engineer",
      organization: "Techsolutions",
      date: "Jul 2026 – Present · Remote",
      description: "Build and maintain backend services for a production POS platform and a logistics product suite whose mobile clients are live on the Google Play Store. Built the POS application front end end-to-end from Figma specs — checkout, payment flows, inventory, and sales reporting. Design REST endpoints consumed by both web and mobile clients with authentication, RBAC, and server-side validation.",
      icon: Briefcase,
    },
    {
      type: "Work",
      role: "Frontend Engineer",
      organization: "Nexapay",
      date: "Nov 2025 – Present · Remote",
      description: "Build and maintain the customer-facing interface of a live payments product in React and TypeScript, shipping features used daily by active customers. Architected the reusable, accessible component library — cutting estimated build time for new screens by ~30%. Own frontend performance: browser profiling, page load and render optimisation, measurably improving load times across key journeys.",
      icon: Briefcase,
    },
    {
      type: "Work",
      role: "Full-Stack Engineer",
      organization: "BusyBrains Tech-Hub",
      date: "Jun 2026 – Present · Remote",
      description: "Designed and delivered the company's entire platform end-to-end — architecture, PostgreSQL data model, interface, transactional email, and deployment (Next.js 15, TypeScript, Tailwind CSS, Supabase, Resend). Built a ticket-style reference and status-pipeline system: schema design, reference-code generation, staff-side status management, and a customer-facing lookup interface.",
      icon: Briefcase,
    },
    {
      type: "Work",
      role: "Frontend Engineer (Internal Systems)",
      organization: "Nigerian Electricity Regulatory Commission",
      date: "2026 – Present · Abuja",
      description: "Building an internal procurement document archive replacing paper-based records with a searchable, permanently auditable digital system. Implemented role-based access (admin, archivist, viewer) enforced through database Row-Level Security policies. Designed record immutability and full mutation audit logging at the database trigger level, so the integrity guarantee holds regardless of how the data is reached.",
      icon: Briefcase,
    },
    {
      type: "AI & Research",
      role: "Full-Stack Engineer Expert",
      organization: "AfterQuery",
      date: "Aug 2026 – Present · Remote",
      description: "Build and harden software-engineering evaluation tasks used to train and assess frontier models — authoring base and reference repositories, automated verifier test suites, and specifications precise enough for a solution to be scored against. Accepted at the Mid-Level Full-Stack Engineer tier.",
      icon: FlaskConical,
    },
    {
      type: "AI & Research",
      role: "Model Evaluation Expert",
      organization: "Project Starling · Mercor Studio",
      date: "2026 – Present · Remote",
      description: "Run multi-turn model conversations and score outputs against detailed rubrics on Mercor's RL Studio platform, submitting structured assessments for review in frontier model side-by-side evaluation.",
      icon: FlaskConical,
    },
    {
      type: "Open Source",
      role: "Open Source Contributor",
      organization: "EngiPay · The-Engineer-Network",
      date: "2026",
      description: "Merged PR #446: added HTTP security response headers with a report-only Content-Security-Policy and a unit test suite covering the header logic, closing issues #440 and #441. Merged PR #447: investigated two open issues, identified blockers, and documented them as repository issue notes.",
      icon: GitMerge,
    },
    {
      type: "Work",
      role: "Full-Stack Engineer (Independent)",
      organization: "Independent Practice",
      date: "Jan 2022 – Present · Abuja, Nigeria",
      description: "Deliver production applications for clients end-to-end — scoping, data modelling, API design, interface, deployment, and post-launch support — frequently as the only engineer on the project. Build AI-driven products on the Anthropic Claude and Groq APIs. Use Claude Code daily as part of the build loop.",
      icon: Briefcase,
    },
    {
      type: "Education",
      role: "B.Sc. Computer Science · CGPA 3.98/5.00",
      organization: "Landmark University, Omu-Aran, Nigeria",
      date: "2021 – 2025",
      description: "Focused coursework in Data Structures, Database Management, Software Engineering, and Artificial Intelligence. Graduated with distinction-level performance.",
      icon: School,
    },
  ],
};

const SectionTitle = ({ children, icon: Icon }) => (
  <h2 className="text-3xl font-bold mb-10 text-slate-800 flex items-center gap-3 border-b-2 border-indigo-100 pb-4">
    <span className="p-2 bg-indigo-50 rounded-lg">
      <Icon className="w-6 h-6 text-indigo-600" />
    </span>
    {children}
  </h2>
);

const Pill = ({ children, color = "indigo" }) => (
  <span className={`inline-block bg-${color}-50 text-${color}-700 text-xs font-semibold px-3 py-1 rounded-full mr-2 mb-2 border border-${color}-100 hover:bg-${color}-100 transition`}>
    {children}
  </span>
);

const StatusBadge = ({ status }) => {
  const isLive = status.toLowerCase().includes('live') || status === 'Deployed' || status === 'In Production' || status.includes('Play Store');
  const isShipped = status.toLowerCase().includes('shipped') || status.includes('Hackathon');
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
      isLive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
      isShipped ? 'bg-blue-50 text-blue-700 border border-blue-200' :
      'bg-amber-50 text-amber-700 border border-amber-200'
    }`}>
      {isLive || isShipped ? '● ' : '○ '}{status}
    </span>
  );
};

const ProjectCard = ({ project }) => {
  const Icon = project.icon;
  const isLive = project.link && project.link !== "CLASSIFIED";

  return (
    <div className={`relative bg-white p-6 rounded-2xl flex flex-col transition duration-300 hover:-translate-y-1 ${
      project.featured
        ? 'shadow-lg border-2 border-indigo-200 hover:shadow-xl hover:border-indigo-400'
        : 'shadow-sm border border-gray-100 hover:shadow-md'
    }`}>
      {project.featured && (
        <div className="absolute -top-3 left-5">
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow tracking-wide uppercase flex items-center gap-1">
            <Star className="w-3 h-3" /> Featured
          </span>
        </div>
      )}

      <div className="flex items-start justify-between mb-3 mt-1">
        <div className={`p-2.5 rounded-xl shrink-0 mr-3 ${project.featured ? 'bg-indigo-100' : 'bg-gray-50'}`}>
          <Icon className={`w-5 h-5 ${project.featured ? 'text-indigo-600' : 'text-gray-500'}`} />
        </div>
        <StatusBadge status={project.status} />
      </div>

      <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">{project.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>

      <div className="mt-auto">
        <div className="flex flex-wrap mb-4">
          {project.technologies.map(tech => <Pill key={tech}>{tech}</Pill>)}
        </div>

        {isLive && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition group"
          >
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            {project.linkLabel || "View Project"}
          </a>
        )}
      </div>
    </div>
  );
};

const ExperienceItem = ({ item, isLast }) => {
  const Icon = item.icon;
  const typeColors = {
    Work: "bg-indigo-500",
    "AI & Research": "bg-purple-500",
    "Open Source": "bg-emerald-500",
    Internship: "bg-blue-500",
    Education: "bg-amber-500",
  };
  const color = typeColors[item.type] || "bg-indigo-500";

  return (
    <div className={`flex relative ${!isLast ? 'pb-10' : 'pb-2'}`}>
      <div className="h-full w-10 absolute inset-0 flex items-center justify-center">
        {!isLast && <div className="h-full w-0.5 bg-gradient-to-b from-indigo-100 to-transparent pointer-events-none" />}
      </div>
      <div className={`shrink-0 w-10 h-10 rounded-full inline-flex items-center justify-center ${color} text-white relative z-10 shadow-md`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-grow pl-6">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <span className="font-bold text-gray-900 text-base">{item.role}</span>
          {item.type !== 'Work' && item.type !== 'Education' && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              item.type === 'AI & Research' ? 'bg-purple-50 text-purple-700' : 'bg-emerald-50 text-emerald-700'
            }`}>
              {item.type}
            </span>
          )}
        </div>
        <div className="text-sm text-indigo-600 font-semibold mt-0.5">{item.organization}</div>
        <div className="text-xs text-gray-400 font-medium mt-1 mb-3 flex items-center gap-1">
          <Calendar className="w-3 h-3" />{item.date}
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
};

const SkillGroup = ({ title, icon: Icon, skills }) => (
  <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
    <h3 className="text-xs font-bold text-gray-500 mb-3 flex items-center gap-2 uppercase tracking-widest">
      <Icon className="w-4 h-4 text-indigo-500" /> {title}
    </h3>
    <div className="flex flex-wrap">
      {skills.map(s => <Pill key={s}>{s}</Pill>)}
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  const handleLinkClick = () => setIsMenuOpen(false);

  const featuredProjects = portfolioData.projects.filter(p => p.featured);
  const otherProjects = portfolioData.projects.filter(p => !p.featured);
  const displayedProjects = showAllProjects
    ? portfolioData.projects
    : featuredProjects;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-lg font-extrabold text-indigo-600 tracking-tight">
            Oluwatobi<span className="text-gray-900">.</span>
          </div>

          <div className="hidden sm:flex space-x-7 text-gray-500 font-medium items-center text-sm">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="hover:text-indigo-600 transition duration-150">
                {link.label}
              </a>
            ))}
            <a
              href={portfolioData.contact.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-sm ml-2"
            >
              View CV <Eye className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden p-2 text-indigo-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="sm:hidden bg-white border-t border-gray-100 pb-4">
            <div className="px-4 pt-2 space-y-1">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={portfolioData.contact.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 mt-3 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition"
              >
                View CV <Eye className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Hero */}
        <section id="about" className="pt-6 pb-20 mb-16">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600" />
            <div className="p-8 sm:p-12">
              <div className="md:flex md:items-start md:gap-12">

                <div className="flex-shrink-0 mb-8 md:mb-0 flex flex-col items-center md:items-start gap-4">
                  <div className="w-36 h-36 rounded-2xl overflow-hidden border-4 border-indigo-100 shadow-lg">
                    <img
                      src="./assets/TOBI.jpg"
                      alt="Oluwatobi Adeniji"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available · Open to Remote
                  </span>
                </div>

                <div className="flex-grow">
                  <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-1 tracking-tight">
                    {portfolioData.name}
                  </h1>
                  <p className="text-lg text-indigo-600 font-bold mb-1">
                    {portfolioData.title}
                  </p>
                  <p className="text-sm text-gray-500 font-medium mb-2">{portfolioData.subtitle}</p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
                    <MapPin className="w-3.5 h-3.5" /> {portfolioData.tagline}
                  </div>

                  <p className="text-gray-500 leading-relaxed max-w-3xl mb-8 text-sm sm:text-base">
                    {portfolioData.bio}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {portfolioData.stats.map(stat => (
                      <div key={stat.label} className="bg-indigo-50 rounded-xl p-3 text-center border border-indigo-100">
                        <div className="text-2xl font-extrabold text-indigo-700">{stat.value}</div>
                        <div className="text-xs text-gray-500 font-medium mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={`mailto:${portfolioData.contact.email}`}
                      className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 transition"
                    >
                      <Mail className="w-4 h-4" /> {portfolioData.contact.email}
                    </a>
                    <a
                      href={portfolioData.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 transition"
                    >
                      <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                    <a
                      href={portfolioData.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 transition"
                    >
                      <Github className="w-4 h-4" /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-12">
          <SectionTitle icon={Code}>Technical Skills</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <SkillGroup title="Languages" icon={SquareCode} skills={portfolioData.skills.languages} />
            <SkillGroup title="Frontend" icon={Layers} skills={portfolioData.skills.frontend} />
            <SkillGroup title="Backend & APIs" icon={Zap} skills={portfolioData.skills.backend} />
            <SkillGroup title="Databases" icon={Database} skills={portfolioData.skills.databases} />
            <SkillGroup title="Mobile" icon={Smartphone} skills={portfolioData.skills.mobile} />
            <SkillGroup title="AI Engineering" icon={Sparkles} skills={portfolioData.skills.ai} />
            <SkillGroup title="Payments & Security" icon={Award} skills={portfolioData.skills.payments} />
            <SkillGroup title="Tools & Delivery" icon={BookOpen} skills={portfolioData.skills.tools} />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-12">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle icon={Layers}>Projects</SectionTitle>
          </div>

          {!showAllProjects && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-8">
                {featuredProjects.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              <div className="text-center">
                <button
                  onClick={() => setShowAllProjects(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-indigo-600 border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 transition"
                >
                  Show all {portfolioData.projects.length} projects
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {showAllProjects && (
            <>
              <div className="mb-8">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-5 flex items-center gap-2">
                  <Star className="w-3.5 h-3.5" /> Featured
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  {featuredProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">More Projects</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <button
                  onClick={() => setShowAllProjects(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-gray-500 border-2 border-gray-200 hover:bg-gray-50 transition"
                >
                  Show less
                </button>
              </div>
            </>
          )}
        </section>

        {/* Experience */}
        <section id="experience" className="py-12">
          <SectionTitle icon={Award}>Experience & Education</SectionTitle>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            {portfolioData.experience.map((item, index) => (
              <ExperienceItem
                key={index}
                item={item}
                isLast={index === portfolioData.experience.length - 1}
              />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-12">
          <SectionTitle icon={Mail}>Get In Touch</SectionTitle>
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">Let's work together</h3>
              <p className="text-indigo-100 leading-relaxed mb-8 text-sm sm:text-base">
                Open to full-time remote roles, freelance contracts, and interesting projects. I reply fast.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="flex items-center gap-2 px-5 py-3 bg-white text-indigo-700 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition shadow-sm"
                >
                  <Mail className="w-4 h-4" /> {portfolioData.contact.email}
                </a>
                <a
                  href={`tel:${portfolioData.contact.phone}`}
                  className="flex items-center gap-2 px-5 py-3 bg-white/10 text-white border border-white/20 rounded-xl font-semibold text-sm hover:bg-white/20 transition"
                >
                  <Phone className="w-4 h-4" /> {portfolioData.contact.phone}
                </a>
              </div>
              <div className="flex gap-4">
                <a
                  href={portfolioData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-indigo-200 hover:text-white transition text-sm font-medium"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={portfolioData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-indigo-200 hover:text-white transition text-sm font-medium"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={portfolioData.contact.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-indigo-200 hover:text-white transition text-sm font-medium"
                >
                  <Eye className="w-4 h-4" /> Download CV
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-gray-900 text-gray-400 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold text-white">Oluwatobi Adeniji</p>
            <p className="text-xs mt-0.5">Full-Stack Software Engineer · TypeScript · Python · React / Next.js</p>
          </div>
          <p className="text-gray-600 text-xs">&copy; {new Date().getFullYear()} · Built with React & Tailwind CSS</p>
        </div>
      </footer>

      <Analytics />
    </div>
  );
}
