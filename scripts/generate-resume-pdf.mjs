import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import { RESUME_DATA, RESUME_PDF_FILENAME } from "../src/data/resume.ts";

const outputPath = path.resolve(process.cwd(), "public", RESUME_PDF_FILENAME);

const {
  personal,
  coreSkills,
  experience,
  technicalSkills,
  education,
  awards,
  certifications,
} = RESUME_DATA;

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: 48, bottom: 48, left: 54, right: 54 },
  info: {
    Title: `${personal.name} - Resume`,
    Author: personal.name,
    Subject: personal.title,
  },
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const COLORS = {
  primary: "#0F172A",
  body: "#1F2937",
  muted: "#4B5563",
  accent: "#1D4ED8",
  rule: "#CBD5E1",
};

const contentWidth =
  doc.page.width - doc.page.margins.left - doc.page.margins.right;

function ensureSpace(minHeight = 80) {
  if (doc.y + minHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
}

function drawSectionTitle(title) {
  ensureSpace(64);
  doc.moveDown(0.7);
  doc
    .font("Helvetica-Bold")
    .fontSize(11.5)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), { characterSpacing: 0.6 });
  const y = doc.y + 2;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.75)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.y = y + 6;
}

function drawBullets(items) {
  const bulletIndent = 10;
  const textIndent = 22;
  for (const item of items) {
    ensureSpace(32);
    const startY = doc.y;
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.body)
      .text("•", doc.page.margins.left + bulletIndent, startY);
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.body)
      .text(item, doc.page.margins.left + textIndent, startY, {
        width: contentWidth - textIndent,
        lineGap: 2,
      });
    doc.moveDown(0.2);
  }
}

// HEADER
doc
  .font("Helvetica-Bold")
  .fontSize(20)
  .fillColor(COLORS.primary)
  .text(personal.name);

doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.accent)
  .text(personal.title);

doc.moveDown(0.25);

// Contact line 1: Location | Phone | Email
doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.muted);
doc.text(`${personal.location}  |  ${personal.phoneDisplay}  |  `, {
  continued: true,
});
doc.fillColor(COLORS.primary).text(personal.email, {
  link: `mailto:${personal.email}`,
  underline: true,
});

// Contact line 2: LinkedIn | Online Resume
doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.muted);
doc.text("LinkedIn: ", { continued: true });
doc.fillColor(COLORS.primary).text(personal.linkedin, {
  link: personal.linkedin,
  underline: true,
  continued: true,
});
doc.fillColor(COLORS.muted).text("  |  Portfolio: ", { continued: true });
doc.fillColor(COLORS.primary).text("https://kienth.github.io/resume", {
  link: "https://kienth.github.io/resume",
  underline: true,
});

// Top accent rule
doc.moveDown(0.35);
const headerRuleY = doc.y;
doc
  .moveTo(doc.page.margins.left, headerRuleY)
  .lineTo(doc.page.width - doc.page.margins.right, headerRuleY)
  .lineWidth(1.5)
  .strokeColor(COLORS.accent)
  .stroke();
doc.y = headerRuleY + 4;

// PROFESSIONAL SUMMARY
drawSectionTitle("Professional Summary");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.body)
  .text(personal.summary, { width: contentWidth, lineGap: 2.3 });

// CORE SKILLS
drawSectionTitle("Core Skills");
drawBullets(coreSkills.map((skill) => `${skill.title} (${skill.detail})`));

// WORK EXPERIENCE
drawSectionTitle("Work Experience");
for (const exp of experience) {
  ensureSpace(95);
  const roleLabel =
    exp.type === "Full-Time" ? exp.role : `${exp.role} (${exp.type})`;
  const rowY = doc.y;

  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(COLORS.primary)
    .text(roleLabel, doc.page.margins.left, rowY, {
      width: contentWidth - 150,
    });

  const afterRoleY = doc.y;

  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(COLORS.muted)
    .text(exp.period, doc.page.margins.left, rowY + 1, {
      width: contentWidth,
      align: "right",
    });

  doc.y = afterRoleY;

  doc
    .font("Helvetica-Oblique")
    .fontSize(9.5)
    .fillColor(COLORS.muted)
    .text(`${exp.company} — ${exp.location}`);

  doc.moveDown(0.25);
  drawBullets(exp.highlights);
  doc.moveDown(0.4);
}

// TECHNICAL SKILLS
drawSectionTitle("Technical Skills");
for (const group of technicalSkills) {
  ensureSpace(34);
  doc
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .fillColor(COLORS.primary)
    .text(`${group.title}: `, { continued: true });
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor(COLORS.body)
    .text(group.items.join(", "), { width: contentWidth, lineGap: 2 });
  doc.moveDown(0.3);
}

// EDUCATION
drawSectionTitle("Education");
ensureSpace(48);
const eduY = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(COLORS.primary)
  .text(education.degree, doc.page.margins.left, eduY, {
    width: contentWidth - 110,
  });
const afterEduY = doc.y;
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(COLORS.muted)
  .text(`Graduated ${education.graduated}`, doc.page.margins.left, eduY + 1, {
    width: contentWidth,
    align: "right",
  });
doc.y = afterEduY;
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.body)
  .text(education.institution);

// AWARDS & RECOGNITION
if (awards.length > 0) {
  drawSectionTitle("Awards & Recognition");
  for (const award of awards) {
    ensureSpace(65);
    const awardY = doc.y;
    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor(COLORS.primary)
      .text(award.title, doc.page.margins.left, awardY, {
        width: contentWidth - 110,
      });
    const afterAwardY = doc.y;
    doc
      .font("Helvetica")
      .fontSize(9)
      .fillColor(COLORS.muted)
      .text(award.date, doc.page.margins.left, awardY + 1, {
        width: contentWidth,
        align: "right",
      });
    doc.y = afterAwardY;
    doc
      .font("Helvetica-Oblique")
      .fontSize(9.2)
      .fillColor(COLORS.muted)
      .text(`${award.issuer} — ${award.event}`);
    doc.moveDown(0.12);
    doc
      .font("Helvetica")
      .fontSize(9.2)
      .fillColor(COLORS.body)
      .text(award.citation, { width: contentWidth, lineGap: 1.8 });
    doc.moveDown(0.4);
  }
}

// CERTIFICATIONS
if (certifications.length > 0) {
  drawSectionTitle("Certifications");
  for (const cert of certifications) {
    ensureSpace(50);
    const certY = doc.y;
    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor(COLORS.primary)
      .text(`${cert.title} (${cert.type})`, doc.page.margins.left, certY, {
        width: cert.date ? contentWidth - 100 : contentWidth,
      });
    const afterCertY = doc.y;
    if (cert.date) {
      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(COLORS.muted)
        .text(cert.date, doc.page.margins.left, certY + 1, {
          width: contentWidth,
          align: "right",
        });
    }
    doc.y = afterCertY;
    doc
      .font("Helvetica-Oblique")
      .fontSize(9.2)
      .fillColor(COLORS.muted)
      .text(`${cert.issuer} • ${cert.partners.join(", ")}`);
    doc.moveDown(0.35);
  }
}

doc.end();

stream.on("finish", () => {
  console.log(`Generated ATS-friendly resume PDF at ${outputPath}`);
});
