/**
 * Portfolio content — edit this file to update site copy.
 * All sections pull from this single source of truth.
 */
const PORTFOLIO = {
  site: {
    title: "Srishti Chatterjee",
    domain: "srishti.chatterjee.com",
    email: "Srishtichatt@gmail.com",
    linkedin: "https://www.linkedin.com/in/srishti-chatterjee1708/",
    location: "Stony Brook, New York",
  },

  hero: {
    name: "Srishti Chatterjee",
    title: "Analytics Engineer | Data Storyteller",
    stats: [
      { value: 2, suffix: "+", label: "yr experience" },
      { value: 500, suffix: "k+", label: "data points" },
      { value: 4, suffix: "", label: "projects" },
    ],
    chefNotes:
      "Recent graduate seeking full-time roles in analytics, data engineering, and financial systems. I blend applied math, information systems, and hands-on internship experience to turn messy data into clear decisions.",
  },

  about: {
    whoIAm:
      "I'm a Stony Brook University student double-majoring in Information Systems Technology (Financial Systems) and Applied Mathematics & Statistics. I enjoy building data pipelines, analyzing risk, and telling stories with numbers.",
    values:
      "Curiosity, clarity, and collaboration. I believe good analysis should be reproducible, actionable, and accessible to the people who need it most.",
    interests:
      "Financial analytics, blockchain research, process optimization, and mentoring peers. Outside of work — campus leadership, orientation events, and exploring new datasets.",
  },

  metrics: [
    { icon: "📊", value: 85, suffix: "%", label: "Model accuracy" },
    { icon: "⚡", value: 6, suffix: "x", label: "Pipeline speedup" },
    { icon: "📈", value: 7, suffix: "%", label: "Conversion lift" },
    { icon: "🎯", value: 20, suffix: "%", label: "Manual review cut" },
    { icon: "👥", value: 900, suffix: "+", label: "Students onboarded" },
    { icon: "🏆", value: 1, suffix: "", label: "Dean's List" },
  ],

  gallery: [
    {
      title: "Credit Fraud & Risk Strategy",
      org: "American Express",
      period: "Jun 2025 – Aug 2025",
      tags: ["Analytics", "Process Design", "Dashboards"],
      description:
        "Mapped onboarding flows, identified friction points, and proposed changes adopted by product managers — driving a 7% lift in account submission rates.",
      highlights: [
        "5–10% conversion lift via improved customer data workflows",
        "20% reduction in manual review cases",
        "15% faster approval times with a metrics dashboard",
      ],
    },
    {
      title: "NFT Price Trend Modeling",
      org: "Blockchain Business Labs",
      period: "May 2024 – May 2025",
      tags: ["Python", "pandas", "Dune", "Research"],
      description:
        "Built and maintained a 50k-row NFT dataset from 800+ contracts, enabling predictive modeling with 85% accuracy.",
      highlights: [
        "Cut data refresh time from 120 min to under 20 min",
        "Led a 3-member research team",
        "Reproducible pipeline for ongoing analysis",
      ],
    },
    {
      title: "Credit Risk & Loan Portfolio Analysis",
      org: "Academic Project",
      period: "May 2024 – Jun 2024",
      tags: ["Excel", "SQL", "Regression"],
      description:
        "Financial analysis of loan and credit portfolios to evaluate asset performance, default risk, and portfolio health.",
      highlights: [
        "Regression analysis on market and economic factors",
        "Client financial statement analysis",
        "Data-driven risk assessment workflows",
      ],
    },
    {
      title: "Orientation & Campus Leadership",
      org: "Stony Brook University",
      period: "Dec 2023 – Jan 2024",
      tags: ["Leadership", "Events", "Communication"],
      description:
        "Facilitated 900+ student onboarding sessions and coordinated logistics for 8 orientation events.",
      highlights: [
        "15% higher participation in campus events",
        "Cross-functional event coordination",
        "Peer mentoring and student support",
      ],
    },
  ],

  timeline: [
    {
      date: "Dec 2025",
      title: "B.S. Information Systems Technology",
      org: "Stony Brook University",
      detail:
        "Specialization in Financial Systems. Double major in Applied Mathematics & Statistics. GPA 3.29. Dean's List.",
    },
    {
      date: "Jun – Aug 2025",
      title: "Strategy Intern — Credit Fraud & Risk",
      org: "American Express · New York, NY",
      detail:
        "Analyzed onboarding flows, optimized data workflows, and built dashboards to monitor speed and accuracy.",
    },
    {
      date: "May 2024 – May 2025",
      title: "Research Assistant",
      org: "Blockchain Business Labs · Stony Brook, NY",
      detail:
        "NFT dataset engineering, predictive modeling, and team leadership on a reproducible research pipeline.",
    },
    {
      date: "Dec 2023 – Jan 2024",
      title: "Orientation Leader",
      org: "Student Affairs · Stony Brook University",
      detail:
        "Onboarded 900+ students and organized 8 campus orientation events.",
    },
  ],

  skills: {
    technical: [
      "Python",
      "Java",
      "SQL",
      "R",
      "Tableau",
      "Excel",
      "Bloomberg",
    ],
    certifications: [
      "Google Analytics (Coursera)",
      "JPMorgan Corporate Analyst Development Program",
      "Goldman Sachs Excel for Business (Forage)",
    ],
  },
};
