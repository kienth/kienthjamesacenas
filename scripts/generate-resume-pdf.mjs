import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outputPath = path.resolve(
  process.cwd(),
  "public",
  "Kienth_James_Acenas_Resume.pdf"
);

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: 54, bottom: 54, left: 60, right: 60 },
  info: {
    Title: "Kienth James B. Acenas - Resume",
    Author: "Kienth James B. Acenas",
    Subject: "Full-Stack Developer & Project Team Leader Resume",
  },
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const COLORS = {
  text: "#111827",
  muted: "#374151",
  accent: "#2563EB",
  bullet: "#111827",
};

const contentWidth =
  doc.page.width - doc.page.margins.left - doc.page.margins.right;

function ensureSpace(minHeight = 90) {
  if (doc.y + minHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
}

function drawSectionTitle(title) {
  ensureSpace(64);
  doc.moveDown(0.75);
  doc
    .font("Helvetica-Bold")
    .fontSize(13.5)
    .fillColor(COLORS.text)
    .text(title);
  doc.moveDown(0.35);
}

function drawBullets(items) {
  const bulletIndent = 16;
  const textIndent = 28;
  for (const item of items) {
    ensureSpace(34);
    const startY = doc.y;
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.bullet)
      .text("•", doc.page.margins.left + bulletIndent, startY, {
        continued: false,
      });
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.text)
      .text(item, doc.page.margins.left + textIndent, startY, {
        width: contentWidth - textIndent,
        lineGap: 2.2,
      });
    doc.moveDown(0.22);
  }
}

// Header
doc
  .font("Helvetica-Bold")
  .fontSize(20)
  .fillColor(COLORS.text)
  .text("Kienth James B. Acenas");

doc.moveDown(0.15);
const ruleY = doc.y;
doc
  .moveTo(doc.page.margins.left, ruleY)
  .lineTo(doc.page.width - doc.page.margins.right, ruleY)
  .lineWidth(1.4)
  .strokeColor(COLORS.accent)
  .stroke();

doc.moveDown(0.45);

// Contact block
doc.font("Helvetica").fontSize(10).fillColor(COLORS.text);
doc.text("Address: Cagayan de Oro City, Philippines", { lineGap: 2 });
doc.text("Phone: +639762983652", { lineGap: 2 });

doc.text("Email: ", { continued: true, lineGap: 2 });
doc
  .fillColor(COLORS.text)
  .text("kienthjamesacenas@gmail.com", {
    link: "mailto:kienthjamesacenas@gmail.com",
    underline: true,
    lineGap: 2,
  });

doc.text("LinkedIn: ", { continued: true, lineGap: 2 });
doc
  .fillColor(COLORS.text)
  .text("https://www.linkedin.com/in/kienth-james-acenas-176499159", {
    link: "https://www.linkedin.com/in/kienth-james-acenas-176499159",
    underline: true,
    lineGap: 2,
  });

// Professional Summary
drawSectionTitle("Professional Summary");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text(
    "Full-Stack Developer with over 6 years of experience building, deploying, and maintaining web and mobile applications. Experienced project team leader skilled at taking systems from initial design through launch and long-term support. Proven track record of delivering user-friendly platforms, integrating AI tools to streamline processes, and collaborating closely with teams to meet key business goals.",
    { width: contentWidth, lineGap: 2.5 }
  );

// Core Skills
drawSectionTitle("Core Skills");
drawBullets([
  "Full-Stack Web & Mobile Development (React, React Native, Next.js, Node.js, TypeScript)",
  "Project Leadership & End-to-End System Architecture",
  "AI Integration & Automation (GPT models, FastBots, Meta AI, Copilot)",
  "Database Design & API Management (RESTful APIs, PostgreSQL, MySQL, Supabase)",
  "Legacy System Modernization & Refactoring",
  "Cloud Deployment & Infrastructure (Nginx, Vercel, Hostinger, CI/CD, Docker)",
  "UI/UX Design & Responsive Web Development (Tailwind CSS, Material UI)",
  "Agile/Scrum Leadership & Cross-Functional Collaboration",
  "Client Relationship Management & Long-Term System Maintenance",
  "Continuous Integration, Testing & Performance Optimization",
]);

// Work Experience
drawSectionTitle("Work Experience");

const experiences = [
  {
    role: "Chatbot AI Developer (Freelance)",
    company: "ISUZU NMADI – Cagayan de Oro City, Philippines",
    period: "January 2026 – April 2026",
    bullets: [
      "Designed, trained, and deployed AI-powered chatbots across social media platforms, resulting in an increase in prospective buyer engagement.",
      "Configured Meta AI and FastBots integrations to automate responses to incoming customer inquiries instantly across digital channels.",
      "Develop and maintain API integrations between chatbot engines and social media channels, ensuring secure and reliable communication.",
      "Implemented rigorous response testing and tuning, improving AI query accuracy and significantly reducing escalations to human agents.",
      "Collaborate with stakeholders to tailor chatbot behavior, workflows, and content according to business needs.",
    ],
  },
  {
    role: "Senior Software Developer (Contractual of Service)",
    company:
      "Department of Social Welfare and Development Region X – Cagayan de Oro City, Philippines",
    period: "September 2024 – December 2026",
    bullets: [
      "Served as team leader on a national project, guiding overall project execution, system planning, architecture design, cloud deployment, and ongoing system maintenance.",
      "Architected and developed the General Services Integrated System (Genesis) using React, Node.js, and MySQL for 1,000+ employees, reducing document processing time by 60% through paperless workflows.",
      "Built HRPEARS Mobile, an automated HR DTR and multi-level approval mobile application using React Native, cutting leave and attendance processing cycle times by 50%.",
      "Integrated Genesis to co-exist and interoperate with existing IT department systems, including shared login credentials and user data from legacy platforms.",
      "Deployed and maintained the system on the organization’s local on-premise Nginx servers, ensuring compliance with government IT standards, security policies, and complete technical documentation.",
    ],
  },
  {
    role: "Full-Stack Web Developer (Project-Based)",
    company:
      "University of Science and Technology of the Philippines – Misamis Oriental, Philippines",
    period: "July 2025 – January 2026",
    bullets: [
      "Engineered an online board exam review system supporting 2,000+ concurrent graduating students with zero downtime during peak exam periods.",
      "Engineered dynamic exam features including admin-configured question generation, randomized question banks, timed assessments, automated scoring, real-time leaderboards, student rankings, and status tracking.",
      "Built a scalable full-stack architecture with responsive front-end interfaces and secure back-end APIs for user management, exams, and results processing.",
      "Deployed and actively maintain the system on a live Nginx production server, providing ongoing enhancements, performance optimization, and technical support.",
    ],
  },
  {
    role: "Software Developer",
    company: "SupportZebra – Cagayan de Oro City, Philippines",
    period: "April 2021 – September 2024",
    bullets: [
      "Participated in the full software development lifecycle, from requirements gathering and design to deployment and maintenance.",
      "Modernized legacy systems to microservices-based architecture, improving application load speeds and reducing operational maintenance overhead.",
      "Developed automated diagnostic scripts to streamline sensor data collection and analysis.",
      "Collaborated in Agile/Scrum teams, delivering high-quality, production-ready software solutions on schedule.",
      "Assisted in code reviews, knowledge sharing, and mentoring junior team members, supporting team growth and efficiency.",
    ],
  },
  {
    role: "Software Developer (Freelance)",
    company: "Jeanica Hydraulic Trading – Cagayan de Oro, Philippines",
    period: "February 2022 – Present",
    bullets: [
      "Spearheaded full migration from legacy CodeIgniter v3/PHP 7 to Next.js, boosting page performance scores and enhancing system scalability.",
      "Served as the sole developer, overseeing system design, development, deployment, and documentation.",
      "Leveraged AI-assisted development tools (GitHub Copilot, ChatGPT, Gemini) to accelerate coding, reduce errors, and implement best practices.",
      "Deployed and maintained the system on Hostinger PHP servers, optimizing configurations and ensuring reliability.",
      "Enhanced reporting, usability, and user workflows to provide actionable business insights.",
      "Retained as a monthly-paid developer for ongoing maintenance, hosting, and incremental feature updates.",
    ],
  },
  {
    role: "Software Developer (Freelance)",
    company: "AM Enterprises – Bukidnon, Philippines",
    period: "September 2020 – November 2025",
    bullets: [
      "Designed and developed the original system in CodeIgniter v3 / PHP 7, delivering a fully functional solution for business operations.",
      "Modernized core operations system to Next.js in 2025, decreasing server response latency and improving overall user experience.",
      "Leveraged AI-assisted development tools (GitHub Copilot, ChatGPT, Gemini) to accelerate the migration, improve code quality, and implement modern best practices.",
      "Managed full system deployment and hosting on Hostinger PHP servers, optimizing performance and reliability.",
      "Implemented advanced reporting features and usability enhancements to support business decision-making.",
      "Retained as a monthly-paid developer for ongoing system maintenance, updates, and feature improvements.",
    ],
  },
  {
    role: "Junior Software Developer",
    company: "Jeanica Hydraulic Trading – Cagayan de Oro, Philippines",
    period: "July 2020 – January 2021",
    bullets: [
      "Designed and developed an Inventory and Sales Management System from scratch using CodeIgniter v3, PHP 7, and MySQL, deployed on the company’s local server.",
      "Provided end-user support, including training, troubleshooting, and system maintenance.",
      "Monitored system performance, resolved hardware and software issues, and ensured continuous operation of business-critical systems.",
      "Streamlined daily operations and reporting, improving efficiency and accuracy for inventory and sales tracking.",
    ],
  },
];

for (const exp of experiences) {
  ensureSpace(105);
  doc
    .font("Helvetica")
    .fontSize(12)
    .fillColor(COLORS.text)
    .text(exp.role);
  doc.moveDown(0.15);
  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(COLORS.text)
    .text(exp.company);
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor(COLORS.muted)
    .text(exp.period);
  doc.moveDown(0.35);
  drawBullets(exp.bullets);
  doc.moveDown(0.55);
}

// Technical Skills
drawSectionTitle("Technical Skills");

const techGroups = [
  {
    title: "Languages & Frameworks:",
    items:
      "JavaScript (ES6+), TypeScript, PHP, Python, React, React Native, Next.js, Node.js, Express.js, CodeIgniter, HTML5, CSS3, Tailwind CSS, Material UI, Bootstrap, Styled Components",
  },
  {
    title: "Databases & Backend Tools:",
    items:
      "MySQL, PostgreSQL, MongoDB, Supabase, Prisma ORM, RESTful APIs, Socket.io",
  },
  {
    title: "AI & Automation:",
    items:
      "GPT Models, Claude, Meta AI, FastBots, GitHub Copilot, Gemini, AI-Driven Workflows & System Integration",
  },
  {
    title: "Cloud Infrastructure & DevOps:",
    items:
      "Nginx, Vercel, Hostinger, Docker, CI/CD, Git, GitHub, On-Premise Server Deployment",
  },
  {
    title: "Architecture & Methodology:",
    items:
      "Full-Stack System Architecture, Legacy Modernization, Agile/Scrum Leadership, Responsive UI/UX Design, Cross-Platform Integration",
  },
];

for (const group of techGroups) {
  ensureSpace(45);
  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor(COLORS.text)
    .text(group.title);
  doc.moveDown(0.15);
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor(COLORS.text)
    .text(group.items, { width: contentWidth, lineGap: 2.2 });
  doc.moveDown(0.5);
}

// Education
drawSectionTitle("Education");
ensureSpace(55);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.text)
  .text("Bachelor of Science in Information Technology");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text("University of Science and Technology of the Philippines – Cagayan de Oro");
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text("Graduated 2020");

// Awards & Recognition
drawSectionTitle("Awards & Recognition");
ensureSpace(85);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.text)
  .text("Digital Innovation and Process Improvement Excellence Award");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text(
    "Department of Social Welfare and Development (DSWD) Field Office X — 2026 GAWAD PPD • December 1, 2026"
  );
doc.moveDown(0.2);
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.muted)
  .text(
    "Recognized for exceptional dedication, technical expertise, and initiative in developing digital solutions and automating office processes—simplifying complex workflows, reducing manual workloads, and improving office efficiency.",
    { width: contentWidth, lineGap: 2 }
  );

doc.moveDown(0.5);
ensureSpace(65);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.text)
  .text("Career & Self-Development Award — Civil Service Professional Eligibility (CSE-PPT)");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text(
    "Department of Social Welfare and Development (DSWD) Field Office X — 2026 GAWAD PPD • December 1, 2026"
  );
doc.moveDown(0.15);
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.muted)
  .text(
    "Awarded for successfully passing the August 2026 Civil Service Examination – Pen and Paper Test (CSE-PPT) Professional Level.",
    { width: contentWidth, lineGap: 2 }
  );

// Certifications
drawSectionTitle("Certifications");
ensureSpace(60);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.text)
  .text("AI Ready ASEAN Hour of Code Training (Certificate of Completion)");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text("ASEAN Foundation • Supported by Limitless Lab & Google.org");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.muted)
  .text("Signed by Dr. Piti Srisangnam, Executive Director, ASEAN Foundation");

doc.moveDown(0.45);
ensureSpace(55);
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.text)
  .text("Orientation on Information Security and Cybersecurity Awareness 2025");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.text)
  .text("Department of Social Welfare and Development (DSWD) Field Office X • April 4, 2025");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.muted)
  .text("Certificate of Participation — DRMD Regional Operations Center, Cagayan de Oro City");

doc.end();

stream.on("finish", () => {
  console.log(`Generated ${outputPath}`);
});
