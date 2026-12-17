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
  margins: { top: 52, bottom: 52, left: 56, right: 56 },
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

function ensureSpace(minHeight = 90) {
  if (doc.y + minHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
}

function drawSectionTitle(title) {
  ensureSpace(76);
  doc.moveDown(1.0);
  doc
    .font("Helvetica-Bold")
    .fontSize(11.5)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), doc.page.margins.left, doc.y, {
      characterSpacing: 0.7,
    });
  const y = doc.y + 3;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.75)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.y = y + 10;
}

function drawBullets(items) {
  const bulletIndent = 10;
  const textIndent = 24;
  for (const item of items) {
    ensureSpace(40);
    const startY = doc.y;
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.body)
      .text("•", doc.page.margins.left + bulletIndent, startY);
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.body)
      .text(item, doc.page.margins.left + textIndent, startY, {
        width: contentWidth - textIndent,
        lineGap: 4,
      });
    doc.moveDown(0.45);
  }
}

// HEADER
doc
  .font("Helvetica-Bold")
  .fontSize(21)
  .fillColor(COLORS.primary)
  .text(personal.name, { lineGap: 4 });

doc.moveDown(0.15);

doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .fillColor(COLORS.accent)
  .text(personal.title, { lineGap: 4 });

doc.moveDown(0.4);

// Contact line 1: Location | Phone | Email
doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.muted);
doc.text(`${personal.location}  |  ${personal.phoneDisplay}  |  `, {
  continued: true,
  lineGap: 4,
});
doc.fillColor(COLORS.primary).text(personal.email, {
  link: `mailto:${personal.email}`,
  underline: true,
  lineGap: 4,
});

doc.moveDown(0.2);

// Contact line 2: LinkedIn | Online Resume
doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.muted);
doc.text("LinkedIn: ", { continued: true, lineGap: 4 });
doc.fillColor(COLORS.primary).text(personal.linkedin, {
  link: personal.linkedin,
  underline: true,
  continued: true,
  lineGap: 4,
});
doc.fillColor(COLORS.muted).text("  |  Portfolio: ", {
  continued: true,
  lineGap: 4,
});
doc.fillColor(COLORS.primary).text("https://kienth.github.io/resume", {
  link: "https://kienth.github.io/resume",
  underline: true,
  lineGap: 4,
});

// Top accent rule
doc.moveDown(0.5);
const headerRuleY = doc.y;
doc
  .moveTo(doc.page.margins.left, headerRuleY)
  .lineTo(doc.page.width - doc.page.margins.right, headerRuleY)
  .lineWidth(1.5)
  .strokeColor(COLORS.accent)
  .stroke();
doc.y = headerRuleY + 6;

// PROFESSIONAL SUMMARY
drawSectionTitle("Professional Summary");
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.body)
  .text(personal.summary, { width: contentWidth, lineGap: 4.5 });

// CORE SKILLS
drawSectionTitle("Core Skills");
drawBullets(coreSkills.map((skill) => `${skill.title} (${skill.detail})`));

// WORK EXPERIENCE
drawSectionTitle("Work Experience");
for (const exp of experience) {
  ensureSpace(110);
  const roleLabel =
    exp.type === "Full-Time" ? exp.role : `${exp.role} (${exp.type})`;
  const rowY = doc.y;

  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor(COLORS.primary)
    .text(roleLabel, doc.page.margins.left, rowY, {
      width: contentWidth - 155,
      lineGap: 3,
    });

  const afterRoleY = doc.y;

  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor(COLORS.muted)
    .text(exp.period, doc.page.margins.left, rowY + 1, {
      width: contentWidth,
      align: "right",
    });

  doc.y = afterRoleY + 3;

  doc
    .font("Helvetica-Oblique")
    .fontSize(9.8)
    .fillColor(COLORS.muted)
    .text(`${exp.company} — ${exp.location}`, { lineGap: 3 });

  doc.moveDown(0.45);
  drawBullets(exp.highlights);
  doc.moveDown(0.65);
}

// TECHNICAL SKILLS
drawSectionTitle("Technical Skills");
for (const group of technicalSkills) {
  ensureSpace(42);
  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(COLORS.primary)
    .text(`${group.title}: `, { continued: true, lineGap: 4 });
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor(COLORS.body)
    .text(group.items.join(", "), { width: contentWidth, lineGap: 4 });
  doc.moveDown(0.55);
}

// EDUCATION
drawSectionTitle("Education");
ensureSpace(56);
const eduY = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(COLORS.primary)
  .text(education.degree, doc.page.margins.left, eduY, {
    width: contentWidth - 115,
    lineGap: 3,
  });
const afterEduY = doc.y;
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(COLORS.muted)
  .text(`Graduated ${education.graduated}`, doc.page.margins.left, eduY + 1, {
    width: contentWidth,
    align: "right",
  });
doc.y = afterEduY + 3;
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(COLORS.body)
  .text(education.institution, { lineGap: 4 });

// AWARDS & RECOGNITION
if (awards.length > 0) {
  drawSectionTitle("Awards & Recognition");
  for (const award of awards) {
    ensureSpace(80);
    const awardY = doc.y;
    doc
      .font("Helvetica-Bold")
      .fontSize(10.5)
      .fillColor(COLORS.primary)
      .text(award.title, doc.page.margins.left, awardY, {
        width: contentWidth - 115,
        lineGap: 3,
      });
    const afterAwardY = doc.y;
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.muted)
      .text(award.date, doc.page.margins.left, awardY + 1, {
        width: contentWidth,
        align: "right",
      });
    doc.y = afterAwardY + 3;
    doc
      .font("Helvetica-Oblique")
      .fontSize(9.5)
      .fillColor(COLORS.muted)
      .text(`${award.issuer} — ${award.event}`, { lineGap: 3.5 });
    doc.moveDown(0.25);
    doc
      .font("Helvetica")
      .fontSize(9.8)
      .fillColor(COLORS.body)
      .text(award.citation, { width: contentWidth, lineGap: 4 });
    doc.moveDown(0.7);
  }
}

// CERTIFICATIONS
if (certifications.length > 0) {
  drawSectionTitle("Certifications");
  for (const cert of certifications) {
    ensureSpace(62);
    const certY = doc.y;
    doc
      .font("Helvetica-Bold")
      .fontSize(10.5)
      .fillColor(COLORS.primary)
      .text(`${cert.title} (${cert.type})`, doc.page.margins.left, certY, {
        width: cert.date ? contentWidth - 105 : contentWidth,
        lineGap: 3,
      });
    const afterCertY = doc.y;
    if (cert.date) {
      doc
        .font("Helvetica")
        .fontSize(9.5)
        .fillColor(COLORS.muted)
        .text(cert.date, doc.page.margins.left, certY + 1, {
          width: contentWidth,
          align: "right",
        });
    }
    doc.y = afterCertY + 3;
    doc
      .font("Helvetica-Oblique")
      .fontSize(9.5)
      .fillColor(COLORS.muted)
      .text(`${cert.issuer} • ${cert.partners.join(", ")}`, { lineGap: 3.5 });
    doc.moveDown(0.65);
  }
}

doc.end();

stream.on("finish", () => {
  console.log(`Generated ATS-friendly resume PDF at ${outputPath}`);
});
