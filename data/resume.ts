export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  technicalSkills: {
    coreLanguages: string[];
    backendArchitecture: string[];
    databasesCaching: string[];
    devopsCloud: string[];
    developmentPractices: string[];
  };
  experience: {
    company: string;
    position: string;
    period: string;
    projects: {
      name: string;
      description: string[];
    }[];
    achievements?: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  };
  certifications: string[];
  projectHighlights: string[];
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "Oladapo Apara",
    title: "Senior GoLang Developer",
    location: "[City, Province, United States]",
    phone: "[Phone]",
    email: "[Email]",
    linkedin: "[LinkedIn]",
    github: "[GitHub]",
  },
  summary:
    "Senior Software Engineer specializing in Go (Golang) with proven experience building scalable, high-performance backend systems for enterprise and fast-growing organizations. Strong expertise in microservices architecture, distributed systems, REST/gRPC APIs, concurrency, cloud deployment, and database optimization. Experience working with cross-functional teams to deliver production-grade software for global users.",
  technicalSkills: {
    coreLanguages: ["Go (Golang)", "Python", "JavaScript", "SQL"],
    backendArchitecture: [
      "Microservices",
      "Monolith-to-Microservice Migration",
      "REST APIs",
      "gRPC",
      "WebSockets",
      "Distributed Systems",
      "Event-driven Architecture",
      "Concurrency (Goroutines, Channels, Mutex, Worker Pools)",
    ],
    databasesCaching: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis (caching & session storage)",
    ],
    devopsCloud: [
      "Docker",
      "Kubernetes",
      "CI/CD: GitHub Actions / Jenkins / Azure DevOps",
      "Cloud: Microsoft Azure, AWS",
      "Monitoring: Prometheus, Grafana, ELK Stack",
    ],
    developmentPractices: [
      "Unit & Integration Testing",
      "Clean Architecture & SOLID principles",
      "Agile/Scrum",
      "Code Reviews & Technical Mentorship",
    ],
  },
  experience: [
    {
      company: "IntelliSystems",
      position: "Senior GoLang Developer",
      period: "2023, Apr - 2025, Oct",
      projects: [
        {
          name: "Distributed Payment Processing System",
          description: [
            "Built high-throughput Go microservices handling secure payment transactions for thousands of users daily.",
            "Designed REST and gRPC APIs for payment authorization, reconciliation, and reporting",
            "Implemented concurrency patterns using goroutines and worker pools to process large volumes of transactions in parallel",
            "Integrated PostgreSQL for transaction storage and Redis for caching frequently accessed payment data",
            "Reduced processing latency by 40% through query optimization and better concurrency management",
          ],
        },
        {
          name: "Internal Analytics & Reporting Platform",
          description: [
            "Developed a real-time analytics service that aggregated data from multiple sources (APIs, databases, event streams)",
            "Implemented streaming data processing pipelines and background jobs in Go",
            "Created APIs consumed by an internal dashboard used by finance and operations teams",
            "Containerized services using Docker and deployed via Kubernetes",
          ],
        },
      ],
      achievements: [
        "Improved system reliability to 99.9% uptime",
        "Introduced service monitoring with Prometheus & Grafana",
        "Mentored 3 junior developers and established internal Go best practices",
      ],
    },
    {
      company: "Microsoft",
      position: "Backend Engineer",
      period: "2020 Aug - 2023, Mar",
      projects: [
        {
          name: "Enterprise Identity & Access Management Service",
          description: [
            "Developed high-scale authentication and authorization microservices in Go",
            "Implemented SSO-compatible API endpoints used by thousands of internal applications",
            "Enhanced security by implementing token validation, role-based access control (RBAC), and encrypted communications",
            "Improved service performance under high load by optimizing memory usage and reducing blocking calls",
          ],
        },
        {
          name: "Internal Cloud Automation Platform",
          description: [
            "Built backend services to automate cloud resource provisioning (VMs, containers, databases)",
            "Created APIs for developers to self-service custom environments",
            "Reduced manual DevOps workload by 50% through automation",
          ],
        },
      ],
      achievements: [
        "Contributed to systems serving millions of internal requests per day",
        "Increased request handling capacity by 60% after refactoring legacy modules",
        "Collaborated with teams in multiple regions in a large-scale enterprise environment",
      ],
    },
    {
      company: "Computer Superheroes, Inc.",
      position: "Senior GoLang Developer / Software Engineer",
      period: "[Dates]",
      projects: [
        {
          name: "SaaS Platform Backend",
          description: [
            "Designed and developed the backend architecture for a subscription-based SaaS platform",
            "Built REST APIs for account management, billing, and service usage tracking",
            "Designed PostgreSQL data models and optimized queries for high-volume usage reporting",
            "Integrated Stripe/PayPal-style payment system APIs",
          ],
        },
        {
          name: "Third-Party Integration Engine",
          description: [
            "Developed a Go-based integration layer connecting multiple external CRMs and data sources",
            "Built background processing services to synchronize data in real time",
            "Implemented retry mechanisms and error handling for fault tolerance",
          ],
        },
      ],
      achievements: [
        "Improved application response time by 45%",
        "Reduced production bugs by 30% through improved testing and code reviews",
        "Supported a user base of over 50,000 users",
      ],
    },
    {
      company: "Information Technology Intern.",
      position: "Software Engineering Intern (Full-Stack: Frontend + Backend)",
      period: "[Dates]",
      projects: [
        {
          name: "Internal Web Applications & Automation Tools",
          description: [
            "Built responsive web interfaces using React.js, Vue.js, and Svelte.js for internal dashboards and administrative tools",
            "Implemented reusable UI components, state management, and API integration for real-time data display",
            "Developed backend APIs using Node.js (Express) for authentication, data processing, and frontend communication",
            "Created automation scripts and internal data-processing tools using Python (ETL jobs, data cleanup, report generation)",
            "Integrated frontend applications with RESTful APIs and optimized API calls for performance",
            "Assisted with database design using PostgreSQL / MongoDB for storing and retrieving application data",
            "Participated in debugging, feature development, and performance optimization across both frontend and backend",
          ],
        },
      ],
      achievements: [
        "Improved internal dashboard usability and reduced manual reporting work by 30%",
        "Built full CRUD interfaces connected to Node/Express APIs",
        "Helped migrate a legacy UI to React, improving load time and maintainability",
        "Delivered features in an Agile environment through sprint planning and code reviews",
      ],
    },
  ],
  education: {
    degree: "B.Sc. in Computer Science",
    institution: "[University Name]",
    year: "[Year]",
  },
  certifications: [
    "AWS Certified Solutions Architect (if applicable)",
    "Certified Kubernetes Application Developer (CKAD) (if applicable)",
  ],
  projectHighlights: [
    "Designed and deployed microservices architectures across multiple companies",
    "Built systems capable of handling high concurrency & millions of requests/day",
    "Reduced latency and optimized performance using Go concurrency patterns",
    "Migrated legacy monolithic systems to microservice-based solutions",
    "Led and mentored development teams to improve code quality and system reliability",
  ],
};

