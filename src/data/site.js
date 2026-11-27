export const site = {
  name: "Masood Akhtar Vaheed",
  shortName: "Vaheed Shaik",
  initials: "mav",
  role: "Full-Stack Engineer",
  tagline:
    "Full-stack engineer with 4+ years shipping production platforms — new product features, fast APIs and AI-powered analytics — built, deployed and released end to end.",
  pillStatus: "Full-stack engineer · Open for freelance",
  location: "Hyderabad, India",
  email: "vaheedsk36@gmail.com",
  resume: "/files/vaheed_cv.pdf",
  url: "https://vaheedshaik.tech",
  replyWithin: "Replies within a day.",
  avatar: "/images/profile-dark.png",
  portrait: "/images/profile-dark.png",
  randomstack: "https://apps.randomstack.online/",
};

// Three hero info items (replaces the old `currently` block in the hero).
export const heroInfo = [
  { label: "Available for", value: "Freelance & product builds" },
  { label: "Also building", value: "Randomstack", href: "#randomstack", suffix: "↓" },
  { label: "Based in", value: "Hyderabad · works remote" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/vaheedsk36", handle: "@vaheedsk36" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sk36/", handle: "@sk36" },
  { label: "Medium", href: "https://medium.com/@vaheedsk36", handle: "@vaheedsk36" },
  { label: "X", href: "https://twitter.com/codersk36", handle: "@codersk36" },
  { label: "Randomstack", href: "https://apps.randomstack.online/", handle: "apps.randomstack.online" },
];

export const about = [
  "Most of my days go into building new product features end to end — from API design to the interface — and getting them safely to production through CI/CD, deployments and releases. Lately, that means AI-powered analytics and AI tooling for my team.",
  "I mentor junior engineers, write occasionally on Medium, and stay close to where AI tooling is heading — currently deep in MCP and agentic patterns.",
];

export const experience = [
  {
    company: "1Digitalstack.ai",
    location: "Remote",
    period: "Mar 2022 — Now · 4+ yrs",
    roles: [
      {
        title: "Software Engineer 3",
        period: "Apr 2025 — Now",
        current: true,
        summary:
          "Leading a config-driven analytics dashboard with AI insights. Built the frontend and middleware of a LangChain chatbot. Owning deployments and production releases. Mentoring junior engineers.",
      },
      {
        title: "Software Engineer 2",
        period: "Apr 2024 — May 2025",
        summary:
          "Self-serve newsletter platform with a custom drag-and-drop editor. Scheduled dashboard updates and automated performance reports.",
      },
      {
        title: "Software Engineer 1",
        period: "Mar 2022 — Mar 2024",
        summary:
          "Reviniti migration, REST APIs with Sphinx search, and an Apache Superset BI layer for enterprise clients.",
      },
    ],
  },
  {
    company: "Fact.MR",
    location: "Pune",
    period: "Dec 2020 — Jul 2021",
    roles: [
      {
        title: "Associate Consultant",
        period: "Dec 2020 — Jul 2021",
        summary: "Python data collectors for market analysis and Power BI dashboards for clients.",
      },
    ],
  },
];

// Newest first. The section numbers (01, 02…) are assigned after sorting.
export const selectedWork = [
  {
    slug: "ai-code-reviewer",
    start: 2026,
    end: 2026,
    year: "2026",
    title: "AI code reviewer & QA platform",
    blurb:
      "An in-house AI reviewer for GitLab merge requests that replaced a third-party tool — inline comments with severity and one-click fixes, plus a merge verdict.",
    points: [
      "Checks each change against its Linear ticket's acceptance criteria",
      "Learns from 👎 feedback, per repo — and runs on any model",
      "Post-deploy AI QA in a headless browser, reported to Slack",
    ],
    stack: ["Node.js", "GitLab CI", "Claude Agent SDK", "Playwright"],
    highlight: true,
    confidential: true,
  },
  {
    slug: "market-intel-chatbot",
    start: 2025,
    end: 2025,
    year: "2025",
    title: "Market-intelligence chatbot",
    blurb:
      "Frontend and middleware for a LangChain-powered chatbot, built with the data and platform teams.",
    stack: ["React", "Node.js", "LangChain"],
    highlight: true,
    confidential: true,
  },
  {
    slug: "ai-analytics-dashboard",
    start: 2025,
    end: 2025,
    year: "2025",
    title: "Config-driven analytics, with AI insights",
    blurb:
      "An analytics surface for enterprise decision-making, assembled from config and narrated by AI.",
    stack: ["React", "TypeScript", "LangChain"],
    highlight: false,
    confidential: true,
  },
  {
    slug: "newsletter-platform",
    start: 2024,
    end: 2024,
    year: "2024",
    title: "Self-serve newsletter platform",
    blurb:
      "A drag-and-drop email editor and scheduler for e-commerce sellers, with analytics on every send.",
    stack: ["React", "Node.js", "MJML"],
    highlight: false,
    confidential: true,
  },
  {
    slug: "reviniti-migration",
    start: 2022,
    end: 2024,
    year: "2022 — 2024",
    title: "Reviniti: PugJS → React/TS, solo",
    blurb:
      "Migrated an e-commerce analytics codebase end to end — state management, auth and a reusable component layer, rebuilt by one engineer.",
    stack: ["React", "TypeScript", "Webpack", "Node.js"],
    highlight: false,
    confidential: true,
  },
  {
    slug: "sphinx-search-apis",
    start: 2023,
    end: 2023,
    year: "2023",
    title: "REST APIs + Sphinx search over 1M+ records",
    blurb: "Scalable APIs with caching and a Sphinx-backed search layer.",
    stack: ["Node.js", "Sphinx", "Redis"],
    highlight: false,
    confidential: true,
  },
];

// Curated, tech-only Medium posts (newest first). The live feed supplies the
// real date / read-time / brief for each; finance posts in the feed are skipped.
export const writingPosts = [
  "linux-kernel-bug-lets-attackers-take-over-mptcp-servers-remotely-aa595ca073d1",
  "silent-train-how-volt-typhoon-quietly-hijacked-hundreds-of-everyday-devices-3c9794e7183a",
  "why-ai-makes-us-busier-than-ever-lessons-from-a-full-stack-engineer-a035d35cd51f",
  "is-vibe-coding-dead-the-uncomfortable-truth-about-ai-agents-and-developer-productivity-3210a877631e",
  "optimizing-react-applications-top-4-commonly-used-react-optimization-techniques-ebd9576ff705",
  "is-node-js-dying-trend-analysis-of-node-js-in-2023-8383f0892a4c",
];

export const archive = [
  { year: "2026", title: "AI code reviewer & QA platform", made: "1Digitalstack.ai", stack: ["Node.js", "GitLab CI", "Claude Agent SDK", "Playwright"], href: null },
  { year: "2025", title: "Config-driven analytics dashboard (AI insights)", made: "1Digitalstack.ai", stack: ["React", "TypeScript", "LangChain"], href: null },
  { year: "2025", title: "Market-intelligence chatbot — FE & middleware", made: "1Digitalstack.ai", stack: ["React", "TypeScript", "LangChain"], href: null },
  { year: "2024", title: "Self-serve newsletter platform", made: "1Digitalstack.ai", stack: ["React", "TypeScript", "Node.js", "MJML"], href: null },
  { year: "2023", title: "Apache Superset BI platform", made: "1Digitalstack.ai", stack: ["React", "Apache Superset", "PostgreSQL"], href: null },
  { year: "2023", title: "REST APIs + Sphinx search (1M+ records)", made: "1Digitalstack.ai", stack: ["Node.js", "Sphinx", "Redis"], href: null },
  { year: "2022 — 2024", title: "Reviniti — PugJS → React/TS migration", made: "1Digitalstack.ai", stack: ["React", "TypeScript", "Webpack"], href: null },
  { year: "2024", title: "Movie Magnet", made: "Side", stack: ["React", "Vite"], href: "https://movie-magnet-smoky.vercel.app/", repo: "https://github.com/vaheedsk36/movie-magnet" },
  { year: "2023", title: "Portfolio website (v1)", made: "Side", stack: ["Next.js", "Chakra UI"], repo: "https://github.com/vaheedsk36/portfolio-website-nextjs" },
  { year: "2022", title: "Notes App", made: "Side", stack: ["React"], href: "https://vaheedsk36.github.io/react-notes-app/", repo: "https://github.com/vaheedsk36/react-notes-app" },
  { year: "2022", title: "Weather App", made: "Side", stack: ["JavaScript", "OpenWeather API"], href: "https://vaheedsk36.github.io/weather-app/", repo: "https://github.com/vaheedsk36/weather-app" },
  { year: "2021", title: "Text Utility App", made: "Side", stack: ["React"], href: "https://vaheedsk36.github.io/text-utility-app/", repo: "https://github.com/vaheedsk36/text-utility-app" },
  { year: "2021", title: "Delta — desktop voice assistant", made: "Side", stack: ["Python"], repo: "https://github.com/vaheedsk36/Delta-Desktop-Virtual-Assistant" },
  { year: "2021", title: "Landing page", made: "Side", stack: ["HTML", "CSS", "Bootstrap"], href: "https://vaheedsk36.github.io/demo-frontend-bootcamp", repo: "https://github.com/vaheedsk36/demo-frontend-bootcamp" },
  { year: "2020 — 2021", title: "Power BI dashboards + Python collectors", made: "Fact.MR", stack: ["Python", "Power BI", "SQL"], href: null },
  { year: "2020", title: "Dice Multiplayer", made: "Side", stack: ["JavaScript"], href: "https://vaheedsk36.github.io/dice-multiplayer", repo: "https://github.com/vaheedsk36/dice-multiplayer" },
  { year: "2020", title: "Guess my Number", made: "Side", stack: ["JavaScript"], href: "https://vaheedsk36.github.io/guess-my-number", repo: "https://github.com/vaheedsk36/guess-my-number" },
  { year: "2020", title: "Snake Game", made: "Side", stack: ["JavaScript"], href: "https://vaheedsk36.github.io/Snake-game" },
];

// The 15 chips shown in About, in order.
export const stack = {
  reachFor: [
    "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Docker",
    "GitLab CI/CD", "GitHub Actions", "Nginx", "Linux", "AWS", "GCP", "LangChain", "Python",
  ],
};

// The scrolling tool strip (lime ribbon).
export const toolStrip = [
  "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Redis",
  "Docker", "CI/CD", "AWS", "GCP", "Python", "LangChain",
];

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Randomstack", href: "/#randomstack" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" },
  { label: "Archive", href: "/archive" },
  { label: "Uses", href: "/uses" },
];

export const uses = {
  hardware: [
    { label: "Laptop", value: "MacBook Pro" },
    { label: "Keyboard", value: "Logitech MX Mechanical Mini" },
    { label: "Mouse", value: "Logitech MX Master" },
    { label: "Audio", value: "Sony WH-1000XM4" },
  ],
  editor: [
    { label: "Editor", value: "VS Code" },
    { label: "AI pairing", value: "Claude Code" },
    { label: "Terminal", value: "Warp / iTerm2 with Zsh" },
    { label: "Font", value: "JetBrains Mono" },
  ],
  daily: [
    { label: "Notes", value: "Obsidian, plain Markdown" },
    { label: "Tasks", value: "Linear at work, paper at home" },
    { label: "Browser", value: "Arc, Chrome for DevTools" },
    { label: "Music", value: "Spotify on loop while shipping" },
  ],
};
