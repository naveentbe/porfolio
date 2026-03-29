export const profile = {
  basics: {
    name: "Naveenkumar T",
    title: "Senior Frontend Engineer",
    location: "Chennai, India",
    email: "naveent.be@email.com",
    phone: "+91-9842484053",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/naveentbe",
        variant: "ghost",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/naveenkumar-t-949829104/",
        variant: "ghost",
      },
      {
        label: "Download CV",
        url: "/Naveenkumar-CV.pdf",
        variant: "primary",
        download: "Naveenkumar-CV.pdf",
      },
    ],
  },

  summary: [
    "Senior Frontend Engineer with 7+ years of experience building scalable, data-intensive web applications and enterprise analytics platforms.",
    "Specialized in React architecture, high-performance dashboards, real-time systems, and advanced data visualization (D3.js, Canvas, SVG). Experienced in implementing secure authentication using Keycloak, OAuth2, and OpenID Connect, along with role-based access control (RBAC).",
    "Proven ability to build complex UI systems, optimize performance for large datasets, and deliver production-grade applications. Passionate about scalable design systems, real-time user experiences, and solving complex frontend challenges.",
  ],

  skillGroups: [
    {
      title: "Frontend Development",
      items: [
        "HTML5, CSS3, JavaScript (ES6+)",
        "React.js, Redux Toolkit, Context API, Hooks",
        "Responsive Web Design, Bootstrap",
      ],
    },
    {
      title: "Data Visualization",
      items: [
        "D3.js, Canvas API, SVG Manipulation",
        "Zoho Charts",
      ],
    },
    {
      title: "Real-time Communication",
      items: [
        "WebSockets",
        "Microsoft SignalR",
        "Event-driven architecture",
      ],
    },
    {
      title: "Authentication & Security",
      items: [
        "Keycloak",
        "OAuth2, OpenID Connect (OIDC)",
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
      ],
    },
    {
      title: "Architecture & Tools",
      items: [
        "Git, Vite, VS Code, Cursor AI",
        "CI/CD Pipelines",
        "Performance Optimization",
      ],
    },
    {
      title: "API & Integrations",
      items: [
        "REST APIs",
        "Salesforce, Zendesk, SurveyMonkey, Zoho CRM, QuickBooks",
      ],
    },
    {
      title: "Backend Exposure",
      items: [
        "Java (Basic), Nginx",
        "Multithreading",
        "Logging, Retry Mechanisms",
      ],
    },
  ],

  additionalSkills: [
    "UI Performance Optimization",
    "Design Systems",
    "Modern Developer Tools (Cursor AI, GitHub Copilot)",
    "REST API Integration",
  ],

  experience: [
    {
      company: "Zoho Corporation",
      role: "Senior Frontend Engineer",
      location: "Chennai, India",
      period: "Aug 2018 – Present",
      intro:
        "Worked on Cirrus Analytics, an enterprise-grade analytics platform for building datasets, dashboards, and analytical applications.",
      blocks: [
        {
          title: "Analytics Platform Development",
          items: [
            "Developed core modules including Datasets, Dashboard, Droplet, App, and Object Source",
            "Built drag-and-drop ETL workflow builder using JSPlumb",
            "Designed dashboards supporting multi-table analysis with dynamic filters",
          ],
        },
        {
          title: "Data Visualization & Performance",
          items: [
            "Built interactive charting systems using D3.js, Canvas API, and SVG",
            "Optimized rendering for large datasets, improving UI responsiveness",
            "Reduced UI lag in data-heavy dashboards through efficient rendering strategies",
          ],
        },
        {
          title: "Real-time Communication & Notifications",
          items: [
            "Implemented real-time notification system using WebSockets",
            "Built chat system using Microsoft SignalR for bidirectional communication",
            "Designed event-driven architecture for live updates (notifications, alerts, messaging)",
            "Managed connection lifecycle including reconnection and error handling",
            "Ensured low-latency updates for interactive user experiences",
          ],
        },
        {
          title: "Authentication & Security",
          items: [
            "Integrated Keycloak for centralized authentication and authorization",
            "Implemented secure authentication flows using OAuth2 and OpenID Connect (OIDC)",
            "Developed login, email verification, password reset, and session workflows",
            "Implemented JWT-based authentication and protected routes",
            "Designed RBAC (Role-Based Access Control) for feature-level permissions",
            "Customized Keycloak themes and email templates",
            "Resolved issues related to token expiry, redirect URI mismatches, and email verification failures due to URL encoding",
          ],
        },
        {
          title: "Data Integration",
          items: [
            "Integrated third-party platforms: Salesforce, Zendesk, SurveyMonkey, Zoho CRM, QuickBooks",
            "Implemented secure OAuth-based data import pipelines",
          ],
        },
        {
          title: "State Management at Scale",
          items: [
            "Designed scalable architecture using Redux Toolkit",
            "Efficiently handled large datasets with minimal re-rendering",
          ],
        },
        {
          title: "API Ecosystem Integration",
          items: [
            "Integrated APIs with focus on rate limiting, data normalization, and webhook handling",
          ],
        },
        {
          title: "DevOps & Deployment",
          items: [
            "Worked with CI/CD pipelines and automated deployments",
            "Deployed applications on Azure and Vercel",
          ],
        },
        {
          title: "Design Systems & Collaboration",
          items: [
            "Built reusable UI components and scalable design systems",
            "Collaborated closely with design teams for consistency",
          ],
        },
        {
          title: "Team Leadership",
          items: [
            "Conducted code reviews and maintained coding standards",
            "Mentored developers and provided cross-team support",
          ],
        },
      ],
      backendContribution: {
        title: "Backend Engineering Contribution",
        items: [
          "Developed log-processing system using Java and Nginx",
          "Built ingestion pipeline processing logs every 5 minutes",
          "Implemented multi-threaded architecture (10+ threads)",
          "Designed retry mechanisms, failure handling, and recovery systems",
          "Implemented rate-limit alerting via email",
          "Maintained structured logging for monitoring and debugging",
        ],
      },
    },
  ],

  internships: [
    {
      company: "Zoho Corporation",
      role: "Software Intern",
      location: "Chennai, India",
      period: "May 2018 – Jul 2018",
      blocks: [],
    },
    {
      company: "Walinns Innovation",
      role: "Software Intern",
      period: "Jan 2018 – Mar 2018",
      blocks: [],
    },
    {
      company: "Kaashiv Infotech",
      role: "Software Intern",
      period: "May 2016",
      blocks: [],
    },
  ],

  projects: [
    {
      title: "Cirrus Analytics Platform",
      subtitle: "Enterprise analytics system for datasets, dashboards, and applications",
      bullets: [
        "Built ETL workflows (Transform, Join, Union, SQL datasets)",
        "Developed dynamic dashboards with multi-table analysis",
        "Implemented OAuth-based data ingestion",
      ],
    },
    {
      title: "Customer Data Platform (CDP)",
      subtitle: "Journey orchestration and customer engagement",
      bullets: [
        "Built Customer Journey Builder UI",
        "Implemented event-driven workflows and journey orchestration",
        "Developed scheduled execution nodes and notification flows",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering (Computer Science)",
      school: "Sri Krishna College of Technology",
      period: "2014 – 2018",
    },
  ],

  achievements: [
    "INSPIRE Award – Govt. of India (Science Innovation)",
    "Zonal Chess Champion (2nd Place)",
    "Tamil Nadu Science & Technology Recognition",
    "Hackathon Participant – Hexploiter 2016",
    "Ethical Hacking Workshop – Microsoft Research",
    "Android Development Workshop – Yugam",
  ],

  nav: [
    { id: "summary", label: "Summary" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ],
}
