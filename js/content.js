/*
  ============================================================
  EDIT ME — this is the only file you need to change.
  ============================================================
  Everything shown on the site is pulled from this object.
  Update the text/values below and save — the page rebuilds
  itself automatically when you reload it in the browser.

  Notes:
  - "level" fields for skills go from 0-100 (fills the bar).
  - Leave a link as "" (empty string) to hide that button.
  - Add/remove items from the arrays (projects, skills,
    timeline, links) freely — the layout adapts automatically.
  ============================================================
*/

const siteContent = {

  meta: {
    pageTitle: "Rashmi Sahu — Portfolio",
    // Short text shown in the browser tab
  },

  hero: {
    eyebrow: "A Chronicle Begins",
    name: "Rashmi Sahu",
    role: "Backend Software Development Engineer",
    tagline: "3 years forging scalable microservices in the fintech guild halls — payments, ledgers, and the pipes that carry them.",
    ctaLabel: "Enter the Realm",
  },

  about: {
    portraitInitial: "R",         // shown inside the portrait medallion
    levelLabel: "Level 3 Backend Engineer",
    className: "Class: Backend Developer",
    bio: `Welcome, traveler. I'm a backend engineer with 3 years of experience
    building scalable microservices for fintech applications — payment flows,
    wallets, transaction ledgers, and the automated pipelines that keep them
    honest. B.Tech in Computer Science from IIT Jodhpur. My true craft is the
    backend forge: Python, Go, Django REST, event queues, and databases. This
    particular scroll's frontend was assembled with AI assistance (Claude),
    since visual design isn't where I spend my days — the logic underneath is.`,
    stats: [
      { label: "Years Adventuring", value: "3+" },
      { label: "Guilds Joined", value: "3" },
      { label: "Alma Mater", value: "IIT Jodhpur" },
    ],
  },

  skills: [
    {
      category: "Backend Sorcery",
      items: [
        { name: "Python", level: 90 },
        { name: "Golang", level: 70 },
        { name: "Java / C++", level: 60 },
      ],
    },
    {
      category: "Frameworks & Messaging",
      items: [
        { name: "Django / DRF", level: 85 },
        { name: "Falcon", level: 70 },
        { name: "RabbitMQ", level: 75 },
      ],
    },
    {
      category: "Data & Infra",
      items: [
        { name: "PostgreSQL / MySQL", level: 80 },
        { name: "Redis / MongoDB", level: 75 },
        { name: "AWS / Docker", level: 70 },
      ],
    },
  ],

  // "Quests" = your projects
  projects: [
    {
      title: "Fintech Microservices Backend",
      difficulty: "Hard",
      tags: ["Django REST", "Falcon", "asyncio", "SQLAlchemy", "RabbitMQ"],
      description:
        "Built and maintained the scalable microservices backend for FirstPay's fintech app, including peer-to-peer money transfers and prescheduled payment subscriptions for user wallets. Optimized database performance with Redis caching, rate limiting, and indexing — cutting API response time by 50%.",
      demoLink: "",
      codeLink: "",
    },
    {
      title: "Multi-Channel Notification Microservice",
      difficulty: "Hard",
      tags: ["Golang", "Bun", "Viper"],
      description:
        "Designed, built, and deployed a standalone notification service for sending SMS, email, WhatsApp, and push notifications to users at scale.",
      demoLink: "",
      codeLink: "",
    },
    {
      title: "Multi-Currency Transaction Ledger",
      difficulty: "Hard",
      tags: ["Microservices", "Async", "Wallets"],
      description:
        "End-to-end development and deployment of an asynchronous microservice for maintaining a transaction ledger of users across multiple currencies.",
      demoLink: "",
      codeLink: "",
    },
    {
      title: "Temporal Workflow Orchestration for Microservices",
      difficulty: "Medium",
      tags: ["Flask", "Temporal", "Falcon"],
      description:
        "Built an API server using Flask to initiate workflow executions that call out to separate payment and wallet-credit microservices built with Falcon.",
      demoLink: "",
      codeLink: "",
    },
    {
      title: "New Relic Log Automation",
      difficulty: "Medium",
      tags: ["Python", "GraphQL", "Airflow", "Amazon SES"],
      description:
        "Queried New Relic's NerdGraph API to pull real-time errors across microservices, ranked them by severity, and automated a daily digest emailed via Amazon SES using Airflow DAGs.",
      demoLink: "",
      codeLink: "",
    },
    {
      title: "Fashion Recommendation Engine",
      difficulty: "Medium",
      tags: ["Django", "Deep Learning", "K-Means"],
      description:
        "Built a Django application using an Algorithmia deep-learning model to detect clothing in images, then color-balancing and K-means clustering to extract dominant dress colors for a shopping recommendation experience.",
      demoLink: "",
      codeLink: "",
    },
  ],

  // "Chronicle" = experience / education timeline
  timeline: [
    {
      year: "Aug 2022 – Present",
      title: "Software Development Engineer — FirstPay Technologies (Junio)",
      description:
        "Building fintech microservices: payments, wallets, notifications, transaction ledgers, and automated deployment pipelines on AWS.",
    },
    {
      year: "2019 – 2020",
      title: "Software Engineer I — MAQ Software",
      description:
        "Trained on Microsoft's stack (Power BI, Power Apps, Azure); built a Power Apps portal with authentication so non-Microsoft users could access it.",
    },
    {
      year: "2019",
      title: "B.Tech, Computer Science & Engineering — IIT Jodhpur",
      description: "Graduated with a foundation in data structures, algorithms, OS, DBMS, and software engineering.",
    },
    {
      year: "2018",
      title: "Internship — Voylla Fashions Pvt Ltd",
      description:
        "Built a fashion recommendation system using deep learning and K-means clustering to enhance the shopping experience.",
    },
  ],

  // "Send a Raven" = contact section
  contact: {
    heading: "Send a Raven",
    subtext: "Have a quest in mind, or just want to say hello? Send word.",
    email: "srashmi032@gmail.com",
    links: [
      { label: "GitHub", url: "" },
      { label: "LinkedIn", url: "" },
    ],
  },

  footer: {
    text: "Backend-built, AI-assisted frontend — this chronicle is ever-updating.",
  },
};
