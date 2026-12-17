export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Full-Time" | "Contractual" | "Project-Based" | "Freelance";
  category: "fulltime" | "freelance";
  isCurrent?: boolean;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface CoreSkill {
  title: string;
  detail: string;
  icon:
    | "code"
    | "layers"
    | "sparkles"
    | "database"
    | "refresh"
    | "cloud"
    | "palette"
    | "users"
    | "handshake"
    | "gauge";
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  issuer: string;
  date: string;
  location: string;
  citation: string;
  signatories: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  type: string;
  issuer: string;
  date?: string;
  partners: string[];
  description: string;
  signatory: string;
  signatoryTitle: string;
  pdfFilename?: string;
  pdfUrl?: string;
}

const BASE_PATH = process.env.NODE_ENV === "production" ? "/resume" : "";

export const RESUME_PDF_FILENAME = "Kienth_James_Acenas_Resume.pdf";
export const RESUME_PDF_URL = `${BASE_PATH}/${RESUME_PDF_FILENAME}`;

export const RESUME_DATA = {
  personal: {
    name: "Kienth James B. Acenas",
    initials: "KA",
    title: "Full-Stack Developer & Project Team Leader",
    tagline:
      "Architecting scalable web & mobile platforms, modernizing legacy systems, and integrating AI workflows.",
    location: "Cagayan de Oro City, Philippines",
    phone: "+639762983652",
    phoneDisplay: "+63 976 298 3652",
    email: "kienthjamesacenas@gmail.com",
    linkedin: "https://www.linkedin.com/in/kienth-james-acenas-176499159",
    summary:
      "Full-Stack Developer with over 6 years of experience building, deploying, and maintaining web and mobile applications. Experienced project team leader skilled at taking systems from initial design through launch and long-term support. Proven track record of delivering user-friendly platforms, integrating AI tools to streamline processes, and collaborating closely with teams to meet key business goals.",
  },
  metrics: [
    {
      value: "6+",
      label: "Years Experience",
      context: "Full-stack web, mobile & system leadership",
    },
    {
      value: "2,000+",
      label: "Concurrent Users",
      context: "Zero-downtime online board exam platform",
    },
    {
      value: "1,000+",
      label: "Active Employees",
      context: "Genesis integrated enterprise platform",
    },
    {
      value: "60%",
      label: "Faster Processing",
      context: "Paperless government document workflows",
    },
    {
      value: "50%",
      label: "Shorter HR Cycles",
      context: "Automated DTR & multi-level mobile approvals",
    },
  ] satisfies ImpactMetric[],
  coreSkills: [
    {
      title: "Full-Stack Web & Mobile Development",
      detail: "React, React Native, Next.js, Node.js, TypeScript",
      icon: "code",
    },
    {
      title: "Project Leadership & System Architecture",
      detail: "End-to-end planning, architecture & delivery",
      icon: "layers",
    },
    {
      title: "AI Integration & Automation",
      detail: "GPT models, FastBots, Meta AI, Copilot",
      icon: "sparkles",
    },
    {
      title: "Database Design & API Management",
      detail: "RESTful APIs, PostgreSQL, MySQL, Supabase",
      icon: "database",
    },
    {
      title: "Legacy System Modernization",
      detail: "Refactoring & migrating monolithic apps",
      icon: "refresh",
    },
    {
      title: "Cloud Deployment & Infrastructure",
      detail: "Nginx, Vercel, Hostinger, CI/CD, Docker",
      icon: "cloud",
    },
    {
      title: "UI/UX Design & Responsive Web",
      detail: "Tailwind CSS, Material UI, user-first design",
      icon: "palette",
    },
    {
      title: "Agile/Scrum Leadership",
      detail: "Cross-functional collaboration & mentoring",
      icon: "users",
    },
    {
      title: "Client Relationship Management",
      detail: "Long-term system maintenance & support",
      icon: "handshake",
    },
    {
      title: "CI, Testing & Performance",
      detail: "Continuous integration & optimization",
      icon: "gauge",
    },
  ] satisfies CoreSkill[],
  experience: [
    {
      id: "isuzu-nmadi",
      role: "Chatbot AI Developer",
      company: "ISUZU NMADI",
      location: "Cagayan de Oro City, Philippines",
      period: "January 2026 – April 2026",
      type: "Freelance",
      category: "freelance",
      highlights: [
        "Designed, trained, and deployed AI-powered chatbots across social media platforms, resulting in an increase in prospective buyer engagement.",
        "Configured Meta AI and FastBots integrations to automate responses to incoming customer inquiries instantly across digital channels.",
        "Develop and maintain API integrations between chatbot engines and social media channels, ensuring secure and reliable communication.",
        "Implemented rigorous response testing and tuning, improving AI query accuracy and significantly reducing escalations to human agents.",
        "Collaborate with stakeholders to tailor chatbot behavior, workflows, and content according to business needs.",
      ],
      tags: ["Meta AI", "FastBots", "REST APIs", "Chatbot Engineering", "AI Tuning"],
    },
    {
      id: "dswd-x",
      role: "Senior Software Developer",
      company: "Department of Social Welfare and Development Region X",
      location: "Cagayan de Oro City, Philippines",
      period: "September 2024 – December 2026",
      type: "Contractual",
      category: "fulltime",
      isCurrent: true,
      highlights: [
        "Served as team leader on a national project, guiding overall project execution, system planning, architecture design, cloud deployment, and ongoing system maintenance.",
        "Architected and developed the General Services Integrated System (Genesis) using React, Node.js, and MySQL for 1,000+ employees, reducing document processing time by 60% through paperless workflows.",
        "Built HRPEARS Mobile, an automated HR DTR and multi-level approval mobile application using React Native, cutting leave and attendance processing cycle times by 50%.",
        "Integrated Genesis to co-exist and interoperate with existing IT department systems, including shared login credentials and user data from legacy platforms.",
        "Deployed and maintained the system on the organization’s local on-premise Nginx servers, ensuring compliance with government IT standards, security policies, and complete technical documentation.",
      ],
      tags: ["React", "React Native", "Node.js", "MySQL", "Nginx", "Team Lead"],
    },
    {
      id: "ustp-exam",
      role: "Full-Stack Web Developer",
      company: "University of Science and Technology of the Philippines",
      location: "Misamis Oriental, Philippines",
      period: "July 2025 – January 2026",
      type: "Project-Based",
      category: "freelance",
      highlights: [
        "Engineered an online board exam review system supporting 2,000+ concurrent graduating students with zero downtime during peak exam periods.",
        "Engineered dynamic exam features including admin-configured question generation, randomized question banks, timed assessments, automated scoring, real-time leaderboards, student rankings, and status tracking.",
        "Built a scalable full-stack architecture with responsive front-end interfaces and secure back-end APIs for user management, exams, and results processing.",
        "Deployed and actively maintain the system on a live Nginx production server, providing ongoing enhancements, performance optimization, and technical support.",
      ],
      tags: ["Full-Stack", "Real-Time Leaderboards", "REST APIs", "Nginx", "High Concurrency"],
    },
    {
      id: "jeanica-freelance",
      role: "Software Developer",
      company: "Jeanica Hydraulic Trading",
      location: "Cagayan de Oro, Philippines",
      period: "February 2022 – Present",
      type: "Freelance",
      category: "freelance",
      isCurrent: true,
      highlights: [
        "Spearheaded full migration from legacy CodeIgniter v3/PHP 7 to Next.js, boosting page performance scores and enhancing system scalability.",
        "Served as the sole developer, overseeing system design, development, deployment, and documentation.",
        "Leveraged AI-assisted development tools (GitHub Copilot, ChatGPT, Gemini) to accelerate coding, reduce errors, and implement best practices.",
        "Deployed and maintained the system on Hostinger PHP servers, optimizing configurations and ensuring reliability.",
        "Enhanced reporting, usability, and user workflows to provide actionable business insights.",
        "Retained as a monthly-paid developer for ongoing maintenance, hosting, and incremental feature updates.",
      ],
      tags: ["Next.js", "CodeIgniter Migration", "Hostinger", "AI-Assisted Dev", "Sole Developer"],
    },
    {
      id: "supportzebra",
      role: "Software Developer",
      company: "SupportZebra",
      location: "Cagayan de Oro City, Philippines",
      period: "April 2021 – September 2024",
      type: "Full-Time",
      category: "fulltime",
      highlights: [
        "Participated in the full software development lifecycle, from requirements gathering and design to deployment and maintenance.",
        "Modernized legacy systems to microservices-based architecture, improving application load speeds and reducing operational maintenance overhead.",
        "Developed automated diagnostic scripts to streamline sensor data collection and analysis.",
        "Collaborated in Agile/Scrum teams, delivering high-quality, production-ready software solutions on schedule.",
        "Assisted in code reviews, knowledge sharing, and mentoring junior team members, supporting team growth and efficiency.",
      ],
      tags: ["Microservices", "Legacy Modernization", "Automation Scripts", "Agile/Scrum", "Mentoring"],
    },
    {
      id: "am-enterprises",
      role: "Software Developer",
      company: "AM Enterprises",
      location: "Bukidnon, Philippines",
      period: "September 2020 – November 2025",
      type: "Freelance",
      category: "freelance",
      highlights: [
        "Designed and developed the original system in CodeIgniter v3 / PHP 7, delivering a fully functional solution for business operations.",
        "Modernized core operations system to Next.js in 2025, decreasing server response latency and improving overall user experience.",
        "Leveraged AI-assisted development tools (GitHub Copilot, ChatGPT, Gemini) to accelerate the migration, improve code quality, and implement modern best practices.",
        "Managed full system deployment and hosting on Hostinger PHP servers, optimizing performance and reliability.",
        "Implemented advanced reporting features and usability enhancements to support business decision-making.",
        "Retained as a monthly-paid developer for ongoing system maintenance, updates, and feature improvements.",
      ],
      tags: ["Next.js", "PHP 7", "CodeIgniter", "Hostinger", "Reporting"],
    },
    {
      id: "jeanica-junior",
      role: "Junior Software Developer",
      company: "Jeanica Hydraulic Trading",
      location: "Cagayan de Oro, Philippines",
      period: "July 2020 – January 2021",
      type: "Full-Time",
      category: "fulltime",
      highlights: [
        "Designed and developed an Inventory and Sales Management System from scratch using CodeIgniter v3, PHP 7, and MySQL, deployed on the company’s local server.",
        "Provided end-user support, including training, troubleshooting, and system maintenance.",
        "Monitored system performance, resolved hardware and software issues, and ensured continuous operation of business-critical systems.",
        "Streamlined daily operations and reporting, improving efficiency and accuracy for inventory and sales tracking.",
      ],
      tags: ["CodeIgniter v3", "PHP 7", "MySQL", "Inventory & Sales", "On-Premise"],
    },
  ] satisfies ExperienceItem[],
  technicalSkills: [
    {
      id: "languages",
      title: "Languages & Frameworks",
      description: "Core front-end, back-end, and UI engineering stack.",
      items: [
        "JavaScript (ES6+)",
        "TypeScript",
        "PHP",
        "Python",
        "React",
        "React Native",
        "Next.js",
        "Node.js",
        "Express.js",
        "CodeIgniter",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Material UI",
        "Bootstrap",
        "Styled Components",
      ],
    },
    {
      id: "databases",
      title: "Databases & Backend Tools",
      description: "Data modeling, ORMs, real-time sockets, and API layers.",
      items: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Prisma ORM",
        "RESTful APIs",
        "Socket.io",
      ],
    },
    {
      id: "ai",
      title: "AI & Automation",
      description: "Conversational AI, LLM integrations, and developer tooling.",
      items: [
        "GPT Models",
        "Claude",
        "Meta AI",
        "FastBots",
        "GitHub Copilot",
        "Gemini",
        "AI-Driven Workflows & System Integration",
      ],
    },
    {
      id: "devops",
      title: "Cloud Infrastructure & DevOps",
      description: "Production hosting, containerization, and CI/CD pipelines.",
      items: [
        "Nginx",
        "Vercel",
        "Hostinger",
        "Docker",
        "CI/CD",
        "Git",
        "GitHub",
        "On-Premise Server Deployment",
      ],
    },
    {
      id: "architecture",
      title: "Architecture & Methodology",
      description: "System design, delivery practices, and team leadership.",
      items: [
        "Full-Stack System Architecture",
        "Legacy Modernization",
        "Agile/Scrum Leadership",
        "Responsive UI/UX Design",
        "Cross-Platform Integration",
      ],
    },
  ] satisfies SkillCategory[],
  education: {
    degree: "Bachelor of Science in Information Technology",
    institution: "University of Science and Technology of the Philippines – Cagayan de Oro",
    graduated: "2020",
  },
  awards: [
    {
      id: "dswd-digital-innovation-2026",
      title: "Digital Innovation and Process Improvement Excellence Award",
      event:
        "2026 Policy and Plans Division — Gawad sa Paglilingkod na may Puso at Dedikasyon (GAWAD PPD)",
      issuer: "Department of Social Welfare and Development (DSWD) Field Office X",
      date: "December 1, 2026",
      location: "Northern Mindanao, Philippines",
      citation:
        "Recognized for exceptional dedication, technical expertise, and initiative in developing digital solutions and automating office processes—simplifying complex workflows, reducing manual workloads, addressing operational challenges, and improving overall office efficiency.",
      signatories: [
        "Glofelia B. Uayan — Regional Director",
        "Lois Marie R. Murillo — PO IV / OIC-PPD Chief",
      ],
    },
    {
      id: "dswd-career-self-development-2026",
      title: "Career & Self-Development Award (Civil Service Professional Eligibility)",
      event:
        "2026 Policy and Plans Division — Gawad sa Paglilingkod na may Puso at Dedikasyon (GAWAD PPD)",
      issuer: "Department of Social Welfare and Development (DSWD) Field Office X",
      date: "December 1, 2026",
      location: "Northern Mindanao, Philippines",
      citation:
        "Awarded for successfully passing the August 2026 Civil Service Examination – Pen and Paper Test (CSE-PPT) Professional Level.",
      signatories: [
        "Glofelia J. Uayan — Regional Director",
        "Lois Marie R. Murillo — PO IV / OIC-PPD Chief",
      ],
    },
  ] satisfies AwardItem[],
  certifications: [
    {
      id: "ai-ready-asean-hour-of-code",
      title: "AI Ready ASEAN Hour of Code Training",
      type: "Certificate of Completion",
      issuer: "ASEAN Foundation",
      partners: ["AI Ready ASEAN", "Limitless Lab", "Google.org"],
      description:
        "Awarded for successfully completing one hour of learning in the AI Ready ASEAN Hour of Code Training.",
      signatory: "Dr. Piti Srisangnam",
      signatoryTitle: "Executive Director, ASEAN Foundation",
      pdfFilename: "Kienth_James_Acenas_AI_Ready_ASEAN_Certificate.pdf",
      pdfUrl: `${BASE_PATH}/Kienth_James_Acenas_AI_Ready_ASEAN_Certificate.pdf`,
    },
    {
      id: "dswd-infosec-cybersecurity-2025",
      title: "Orientation on Information Security and Cybersecurity Awareness 2025",
      type: "Certificate of Participation",
      issuer: "Department of Social Welfare and Development (DSWD) Field Office X",
      date: "April 4, 2025",
      partners: ["Information Security", "Cybersecurity Awareness", "DSWD Region X"],
      description:
        "Actively participated in the Orientation on Information Security and Cybersecurity Awareness held at DRMD – Regional Operations Center, Cagayan de Oro City.",
      signatory: "Ramel F. Jamen",
      signatoryTitle: "Regional Director, DSWD Field Office X",
    },
  ] satisfies CertificationItem[],
};
