export const profile = {
  name: "Mayank Gupta",
  initials: "MG",
  headline: "Data & Business Analyst",
  tagline: "I turn operational noise into decisions leadership can act on.",
  subline:
    "Final-year Electrical Engineering undergrad building KPI systems, growth models, and dashboards for teams that can't afford to guess.",
  location: "New Delhi, India",
  email: "mayankgupta12404@gmail.com",
  phone: "+91-8920577580",
  linkedin: "https://www.linkedin.com/in/mayankgupta120404",
  github: "https://github.com/Mayankgupta120404",
  resumeNote: "B.Tech Electrical Engineering, NSUT Delhi — Class of 2027",
};

// KPI ticker — the signature "dashboard header bar" element
export const kpiTicker = [
  { value: "11", label: "transmission divisions tracked at POWERGRID" },
  { value: "20%", label: "projected lift in Zomato Gold renewals" },
  { value: "40%", label: "backend efficiency gain via API rework" },
  { value: "2,000+", label: "students served as Placement Coordinator" },
  { value: "17,000+", label: "teams outranked to reach MOVES 2026 semis" },
  { value: "100%", label: "manual reporting effort eliminated with DAX" },
];

export const about = {
  paragraphs: [
    "I'm a final-year Electrical Engineering student at NSUT Delhi who ended up living in spreadsheets, SQL consoles, and Qlik Sense dashboards more than in circuit diagrams — and I'm fine with that. My work sits at the point where messy operational data has to become a decision someone is willing to sign off on.",
    "Most recently that meant building KPI dashboards at POWERGRID covering 7+ metrics across 11 transmission divisions, so operations teams could catch performance drift before it became downtime. Before that, I was inside an edtech startup's backend, hunting API bottlenecks that were quietly costing 30% in latency.",
    "Outside internships, I run my own case studies end-to-end — pricing, retention, growth funnels — because the fastest way to learn how a business actually works is to model where it's leaking value.",
  ],
  strengths: [
    {
      label: "Dashboard & BI systems",
      detail: "Power BI, Qlik Sense, DAX — built for people who check them daily, not once.",
    },
    {
      label: "Growth & retention modeling",
      detail: "Funnel diagnostics, cohort thinking, reward-tier design grounded in unit economics.",
    },
    {
      label: "Data-to-decision translation",
      detail: "SQL and Python for the analysis; plain language for the recommendation.",
    },
    {
      label: "Operating under real stakeholders",
      detail: "Coordinated 2,000+ students and 10,000+ event attendees — analysis that has to survive contact with people.",
    },
  ],
};

export const experience = [
  {
    role: "Data Analyst Intern",
    org: "Power Grid Corporation of India Limited",
    location: "Gurugram, India",
    period: "May 2026 — Jul 2026",
    summary:
      "Built the KPI reporting layer for 11 transmission divisions, replacing manual spreadsheet consolidation with a live Qlik Sense system.",
    bullets: [
      "Designed and shipped Qlik Sense dashboards tracking 7+ grid performance metrics across 11 operational divisions, giving asset teams same-day visibility instead of a weekly manual pull.",
      "Cleaned and standardized inconsistent operational datasets feeding the dashboards, removing the reconciliation step that previously delayed every report cycle.",
      "Automated recurring reporting workflows, cutting manual reporting effort and enabling proactive — rather than reactive — asset monitoring.",
    ],
    tags: ["Qlik Sense", "SQL", "Data Cleaning", "KPI Design"],
  },
  {
    role: "Growth & Backend Engineering Intern",
    org: "Vayumandal Innovations",
    location: "Remote",
    period: "Jun 2025 — Oct 2025",
    summary:
      "Diagnosed and fixed the API and database bottlenecks slowing down an edtech startup's registration system, then rebuilt it as a self-serve portal.",
    bullets: [
      "Traced backend latency issues to specific API and MongoDB query patterns, then re-architected them for a 40% improvement in backend efficiency and 30% cut in response latency.",
      "Designed and deployed a centralized registration portal on Vercel, replacing a manual Google Forms workflow that couldn't scale with participant volume.",
      "Built backend record-handling workflows for registration and participant data, removing a full layer of manual data entry for the ops team.",
    ],
    tags: ["Node.js", "MongoDB", "API Optimization", "Vercel"],
  },
  {
    role: "McKinsey Forward Program Learner",
    org: "McKinsey & Company",
    location: "Delhi, India · Global Cohort",
    period: "Mar 2026 — May 2026",
    summary:
      "Selective global learning cohort applying structured problem-solving to real business case simulations.",
    bullets: [
      "Applied structured problem-solving and MECE-based frameworks to live business case simulations alongside a global learner cohort.",
      "Sharpened executive communication — the discipline of stating a recommendation before the analysis that supports it.",
    ],
    tags: ["Structured Problem Solving", "Case Method", "Communication"],
  },
];

export const leadership = [
  {
    role: "Placement Coordinator",
    org: "Training & Placement Cell, NSUT",
    period: "Apr 2025 — Present",
    detail:
      "Selected from 2,000+ students through competitive selection. Manage recruiter engagement, placement operations, and candidate communication across drives.",
  },
  {
    role: "Head of Sponsorship",
    org: "IEEE NSUT / NSUT Incubation & Innovation Foundation",
    period: "May 2024 — Jun 2026",
    detail:
      "Led sponsorship outreach and industry partnerships behind TENSYMP 2025, Industrial Ideathon 2025, and Hack4Delhi.",
  },
  {
    role: "Tech Lead",
    org: "Moksha 2026, NSUT",
    period: "Jan 2026 — Apr 2026",
    detail:
      "Built and shipped the event's registration website and operational systems for a 10,000+ attendee campus fest with zero downtime.",
  },
];

// Top 2-3 projects surfaced prominently, plus supporting ones
export const projects = [
  {
    featured: true,
    title: "Zomato Gold Growth Engine",
    period: "Jun 2026",
    tagline: "Where Gold subscribers were dropping off, and what to do about it.",
    description:
      "A full retention-funnel teardown of Zomato Gold — from user research and competitive benchmarking to a shipped set of growth recommendations, not just a slide deck.",
    approach: [
      "Mapped the checkout and renewal funnel to isolate the exact steps causing drop-off",
      "Benchmarked competitor loyalty mechanics to identify structural gaps in Gold's offer",
      "Prototyped a behavioral loyalty framework designed around renewal-moment friction",
    ],
    impact: [
      { metric: "+15%", label: "projected checkout conversion" },
      { metric: "-10%", label: "cart abandonment" },
      { metric: "+20%", label: "Gold renewal rate" },
    ],
    tags: ["Data Analysis", "User Research", "Competitive Benchmarking", "Canva"],
    links: { github: "https://github.com/Mayankgupta120404" },
  },
  {
    featured: true,
    title: "Rooter Growth Strategy Model",
    period: "Jun 2026",
    tagline: "Finding the exact upsell threshold where a reward tier pays for itself.",
    description:
      "An Excel-based behavioral model analyzing purchase frequency and average order value to design a customer engagement framework grounded in unit economics, not intuition.",
    approach: [
      "Modeled purchase frequency and AOV across customer segments to surface growth levers",
      "Calculated the break-even conversion threshold required for upsell incentives to be profitable",
      "Designed a 5-tier reward framework mapped directly to that threshold",
    ],
    impact: [
      { metric: "5–6%", label: "upsell conversion break-even point" },
      { metric: "5 tiers", label: "in the resulting reward framework" },
    ],
    tags: ["Excel Modeling", "Growth Strategy", "Behavioral Analytics"],
    links: { github: "https://github.com/Mayankgupta120404" },
  },
  {
    featured: true,
    title: "Market Performance Analysis Dashboard",
    period: "2025",
    tagline: "One dashboard, zero manual reporting.",
    description:
      "An interactive Power BI system built with custom DAX measures that took operational KPI reporting from a manual weekly chore to a live, self-updating view.",
    approach: [
      "Cleaned and modeled operational datasets in Power Query for a stable reporting layer",
      "Built custom DAX measures for the KPIs stakeholders actually asked about",
      "Designed the dashboard around a single question: what changed since last week?",
    ],
    impact: [{ metric: "100%", label: "of manual reporting effort eliminated" }],
    tags: ["Power BI", "Power Query", "DAX", "Data Modeling"],
    links: { github: "https://github.com/Mayankgupta120404" },
  },
  {
    featured: false,
    title: "Smart Hydroponics Controller",
    period: "May 2025",
    tagline: "Arduino-based digital I/O control, validated end-to-end in simulation.",
    description:
      "Designed and simulated an Arduino Uno control system in Tinkercad, applying digital I/O interfacing to a real automation problem before any hardware was involved.",
    tags: ["Arduino IDE", "Tinkercad", "Digital I/O"],
    links: { github: "https://github.com/Mayankgupta120404/Tinkercad-BlinkLED" },
  },
  {
    featured: false,
    title: "Student Management System",
    period: "2024",
    tagline: "A GUI desktop app for student records — Python, Tkinter, and MySQL end to end.",
    description:
      "A GUI-based student management system built on Python and Tkinter with a MySQL backend, covering CRUD operations for student records without relying on any web framework.",
    tags: ["Python", "Tkinter", "MySQL"],
    links: { github: "https://github.com/Mayankgupta120404/student-management-system" },
  },
  {
    featured: false,
    title: "AI Car Marketplace",
    period: "2025",
    tagline: "A JavaScript marketplace concept for browsing and listing cars.",
    description:
      "A car marketplace web app exploring listing, search, and browsing flows for a consumer-facing marketplace product.",
    tags: ["JavaScript"],
    links: { github: "https://github.com/Mayankgupta120404/ai-car-marketplace" },
  },
  {
    featured: false,
    title: "CropTech — AI4Humanity",
    period: "2025",
    tagline: "Team contribution — AI-driven crop advisory, built for AI4 Humanity Summit 2025.",
    description:
      "Contributed to CropTech under Team VajrastaX, an AI-driven agriculture solution built and presented at NSUT's AI4 Humanity Summit 2025, where the team reached the finals.",
    tags: ["Python", "AI/ML", "Team Project"],
    links: { github: "https://github.com/Mayankgupta120404/CropTech" },
  },
];

export const skills = {
  Analytics: ["SQL", "Python", "Statistics", "KPI Analysis", "Data Analysis", "ML Fundamentals"],
  "BI & Visualization": ["Power BI", "Qlik Sense", "DAX", "Power Query", "Excel Modeling"],
  Strategy: ["Business Analysis", "Product Strategy", "Competitive Analysis", "Root Cause Analysis", "MECE Framework", "Guesstimation"],
  Tools: ["GitHub", "Jupyter Notebook", "Figma", "Canva", "MATLAB"],
};

export const achievements = [
  {
    title: "Semifinalist, MOVES 2026 (Axis Bank)",
    detail: "Selected from 17,000+ participating teams in the Data & AI Ecosystems track.",
  },
  {
    title: "Finalist, AI4 Humanity Summit 2025",
    detail: "NSUT — recognized among finalist teams for applied AI impact.",
  },
  {
    title: "McKinsey Forward Program",
    detail: "Selected for the selective global learning cohort.",
  },
  {
    title: "Delhi Higher & Technical Education Scholarship",
    detail: "Awarded for academic performance.",
  },
  {
    title: "Campus Ambassador, Shaurya 2024–25",
    detail: "Certificate of Appreciation, IIT Kharagpur.",
  },
  {
    title: "Organizer, IEEE TENSYMP 2024",
    detail: "Certificate of Appreciation for an Asia-level IEEE conference.",
  },
];

export const education = {
  degree: "B.Tech, Electrical Engineering",
  institute: "Netaji Subhas University of Technology (NSUT), Delhi",
  period: "Aug 2023 — Aug 2027",
  cgpa: "6.5 CGPA",
};
