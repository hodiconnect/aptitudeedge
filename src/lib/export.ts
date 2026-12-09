import "server-only";
import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import type { Report } from "./reports";

export async function toXlsx(r: Report, institution: string): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "AptitudeEdge";
  const ws = wb.addWorksheet(r.title.slice(0, 31));
  ws.addRow([r.title]).font = { bold: true, size: 14 };
  ws.addRow([`${institution} · ${r.subtitle}`]).font = { italic: true, color: { argb: "FF64748B" } };
  ws.addRow([]);
  const head = ws.addRow(r.columns);
  head.font = { bold: true, color: { argb: "FFFFFFFF" } };
  head.eachCell((c) => { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E3A8A" } }; });
  for (const row of r.rows) ws.addRow(row.map((v) => (v == null ? "" : v)));
  ws.columns.forEach((col, i) => {
    const len = Math.max(r.columns[i]?.length ?? 8, ...r.rows.slice(0, 500).map((x) => String(x[i] ?? "").length));
    col.width = Math.min(45, Math.max(8, len + 2));
  });
  ws.views = [{ state: "frozen", ySplit: 4 }];
  ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4, column: r.columns.length } };
  return Buffer.from(await wb.xlsx.writeBuffer());
}

/** Landscape A4 table. Helvetica has no ₹ glyph, so reports avoid currency symbols. */
export function toPdf(r: Report, institution: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", layout: "landscape", margin: 28 });
    const chunks: Buffer[] = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const W = doc.page.width - 56;
    const fontSize = r.columns.length > 14 ? 6.5 : r.columns.length > 9 ? 7.5 : 9;
    // Column widths proportional to content length, within limits.
    const lens = r.columns.map((c, i) => Math.min(30, Math.max(4, c.length * 0.8, ...r.rows.slice(0, 200).map((x) => String(x[i] ?? "").length))));
    const total = lens.reduce((a, b) => a + b, 0);
    const widths = lens.map((l) => (l / total) * W);

    const header = () => {
      doc.fillColor("#0b1b3f").font("Helvetica-Bold").fontSize(14).text(r.title, 28, 28);
      doc.fillColor("#64748b").font("Helvetica").fontSize(8).text(`${institution} · ${r.subtitle}`);
      doc.moveDown(0.6);
    };
    const row = (cells: (string | number | null)[], bold: boolean, fill?: string) => {
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").fontSize(fontSize);
      const texts = cells.map((c) => (c == null ? "" : String(c)));
      const h = Math.max(...texts.map((t, i) => doc.heightOfString(t, { width: widths[i] - 6 }))) + 6;
      if (doc.y + h > doc.page.height - 36) { doc.addPage(); header(); if (!bold) row(r.columns, true, "#1e3a8a"); }
      const y = doc.y;
      if (fill) doc.rect(28, y, W, h).fill(fill);
      let x = 28;
      texts.forEach((t, i) => {
        doc.fillColor(fill === "#1e3a8a" ? "#ffffff" : "#0f172a").text(t, x + 3, y + 3, { width: widths[i] - 6 });
        x += widths[i];
      });
      doc.moveTo(28, y + h).lineTo(28 + W, y + h).strokeColor("#e2e8f0").lineWidth(0.5).stroke();
      doc.y = y + h;
    };
    header();
    row(r.columns, true, "#1e3a8a");
    r.rows.forEach((x, i) => row(x, false, i % 2 ? "#f8fafc" : undefined));
    if (!r.rows.length) doc.font("Helvetica").fontSize(10).fillColor("#64748b").text("No data for these filters.", 28, doc.y + 10);
    doc.end();
  });
}
