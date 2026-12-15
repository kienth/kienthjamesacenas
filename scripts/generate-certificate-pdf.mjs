import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outputPath = path.resolve(
  process.cwd(),
  "public",
  "Kienth_James_Acenas_AI_Ready_ASEAN_Certificate.pdf"
);

const doc = new PDFDocument({
  size: "A4",
  layout: "landscape",
  margins: { top: 0, bottom: 0, left: 0, right: 0 },
  info: {
    Title: "AI Ready ASEAN Hour of Code Training - Certificate of Completion",
    Author: "ASEAN Foundation",
    Subject: "Certificate of Completion awarded to Kienth James Acenas",
  },
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const W = doc.page.width; // ~841.89
const H = doc.page.height; // ~595.28

// Clean white background
doc.rect(0, 0, W, H).fill("#FFFFFF");

// Subtle decorative 4-point star helper
function drawSparkle(cx, cy, r, color) {
  doc.save();
  doc.fillColor(color);
  doc
    .moveTo(cx, cy - r)
    .quadraticCurveTo(cx, cy, cx + r, cy)
    .quadraticCurveTo(cx, cy, cx, cy + r)
    .quadraticCurveTo(cx, cy, cx - r, cy)
    .quadraticCurveTo(cx, cy, cx, cy - r)
    .fill();
  doc.restore();
}

// Sparkles matching certificate layout
drawSparkle(98, 185, 24, "#34A853"); // green left
drawSparkle(60, 440, 14, "#FBBC05"); // yellow lower-left
drawSparkle(708, 405, 16, "#EA4335"); // red right

// Top-left: AI Ready ASEAN badge
doc.save();
doc.roundedRect(70, 38, 34, 34, 8).fill("#FACC15");
doc.circle(87, 55, 10).fill("#1E40AF");
doc.restore();
doc
  .font("Helvetica-Bold")
  .fontSize(13)
  .fillColor("#1E3A8A")
  .text("AI Ready", 112, 41, { lineBreak: false });
doc
  .font("Helvetica-Bold")
  .fontSize(13)
  .fillColor("#EA4335")
  .text("ASEAN", 112, 56, { lineBreak: false });

// Top-right: ASEAN FOUNDATION
doc.save();
doc.circle(668, 55, 14).lineWidth(3).strokeColor("#1D4ED8").stroke();
doc.circle(668, 55, 5).fill("#1D4ED8");
doc.restore();
doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .fillColor("#1F2937")
  .text("ASEAN FOUNDATION", 690, 50, { lineBreak: false });

// Main Title: Certificate of Completion
doc
  .font("Helvetica-Bold")
  .fontSize(40)
  .fillColor("#E53935")
  .text("Certificate of Completion", 0, 118, {
    width: W,
    align: "center",
  });

// Subtitle
doc
  .font("Helvetica")
  .fontSize(14)
  .fillColor("#374151")
  .text("This certificate is awarded to", 0, 178, {
    width: W,
    align: "center",
  });

// Recipient Name
doc
  .font("Helvetica-Bold")
  .fontSize(38)
  .fillColor("#0F172A")
  .text("Kienth James Acenas", 0, 212, {
    width: W,
    align: "center",
  });

// Blue horizontal divider line
const lineWidth = 450;
const lineX = (W - lineWidth) / 2;
doc
  .moveTo(lineX, 272)
  .lineTo(lineX + lineWidth, 272)
  .lineWidth(1.5)
  .strokeColor("#4285F4")
  .stroke();

// Completion text
doc
  .font("Helvetica")
  .fontSize(14.5)
  .fillColor("#1F2937")
  .text("for successfully completing one hour of learning in the", 0, 298, {
    width: W,
    align: "center",
  });

// Centered mixed-color second line: "AI Ready ASEAN Hour of Code Training."
const part1 = "AI Ready ASEAN ";
const part2 = "Hour of Code";
const part3 = " Training.";
doc.font("Helvetica").fontSize(14.5);
const w1 = doc.widthOfString(part1);
doc.font("Helvetica-Bold").fontSize(14.5);
const w2 = doc.widthOfString(part2);
doc.font("Helvetica").fontSize(14.5);
const w3 = doc.widthOfString(part3);
const totalW = w1 + w2 + w3;
const startX = (W - totalW) / 2;
const line2Y = 320;

doc.font("Helvetica").fillColor("#1F2937").text(part1, startX, line2Y, {
  lineBreak: false,
});
doc.font("Helvetica-Bold").fillColor("#34A853").text(part2, startX + w1, line2Y, {
  lineBreak: false,
});
doc.font("Helvetica").fillColor("#1F2937").text(part3, startX + w1 + w2, line2Y, {
  lineBreak: false,
});

// Stylized signature stroke
doc.save();
doc
  .moveTo(W / 2 - 86, 422)
  .bezierCurveTo(W / 2 - 64, 372, W / 2 - 42, 396, W / 2 - 26, 386)
  .bezierCurveTo(W / 2 - 12, 376, W / 2 + 8, 404, W / 2 + 28, 392)
  .bezierCurveTo(W / 2 + 46, 382, W / 2 + 64, 390, W / 2 + 84, 382)
  .lineWidth(2.2)
  .strokeColor("#1E3A8A")
  .stroke();
doc.restore();

// Green signature line
const sigWidth = 230;
const sigX = (W - sigWidth) / 2;
doc
  .moveTo(sigX, 434)
  .lineTo(sigX + sigWidth, 434)
  .lineWidth(1.8)
  .strokeColor("#34A853")
  .stroke();

// Signatory name & title
doc
  .font("Helvetica-Bold")
  .fontSize(13)
  .fillColor("#DC2626")
  .text("Dr. Piti Srisangnam", 0, 444, {
    width: W,
    align: "center",
  });
doc
  .font("Helvetica")
  .fontSize(12)
  .fillColor("#DC2626")
  .text("Executive Director, ASEAN Foundation", 0, 463, {
    width: W,
    align: "center",
  });

// Bottom-left: limitless lab
doc.save();
doc.circle(86, 534, 6).fill("#F59E0B");
doc.circle(96, 526, 6).fill("#EC4899");
doc.circle(96, 542, 6).fill("#3B82F6");
doc.restore();
doc
  .font("Helvetica-Bold")
  .fontSize(18)
  .fillColor("#111827")
  .text("limitless lab", 110, 524, { lineBreak: false });

// Bottom-right: With support from Google.org
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor("#4B5563")
  .text("With support from", 682, 514, { width: 112, align: "center" });

const googleLetters = [
  { ch: "G", color: "#4285F4" },
  { ch: "o", color: "#EA4335" },
  { ch: "o", color: "#FBBC05" },
  { ch: "g", color: "#4285F4" },
  { ch: "l", color: "#34A853" },
  { ch: "e", color: "#EA4335" },
  { ch: ".org", color: "#5F6368" },
];
let gx = 682;
doc.font("Helvetica-Bold").fontSize(19);
for (const item of googleLetters) {
  doc.fillColor(item.color).text(item.ch, gx, 528, { lineBreak: false });
  gx += doc.widthOfString(item.ch);
}

// Bottom 4-color bar (Blue, Red, Yellow, Green)
const barH = 12;
const segW = W / 4;
doc.rect(0, H - barH, segW, barH).fill("#4285F4");
doc.rect(segW, H - barH, segW, barH).fill("#EA4335");
doc.rect(segW * 2, H - barH, segW, barH).fill("#FBBC05");
doc.rect(segW * 3, H - barH, segW, barH).fill("#34A853");

doc.end();

stream.on("finish", () => {
  console.log(`Generated ${outputPath}`);
});
