const fs = require("fs");
const D = require("docx");
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, HeadingLevel, ImageRun, TabStopType, PageBreak } = D;

const FONT = "Times New Roman";
const W = 8306; // A4 content width (1.5" left margin for soft binding, 1" others)
const SC = W / 9026; const sw = (a) => a.map((x) => Math.round(x * SC));
const R = JSON.parse(fs.readFileSync("results.json", "utf8"));
const Q = JSON.parse(fs.readFileSync("form/questionnaire.json", "utf8"));
const SIM = fs.readFileSync("data/DATA_STATUS.txt", "utf8").trim() === "SIMULATED";
const NAMES = { SQ: "Service Quality", AU: "App Usability", TS: "Trust & Security", PV: "Perceived Value", CS: "Satisfaction", SC: "Switching Cost", CI: "Churn Intention" };

const entries = { toc: [], tables: [], figures: [] }; // for lists
let pages = {};
try { pages = JSON.parse(fs.readFileSync("pages.json", "utf8")); } catch (e) {}
const pg = (k) => (pages[k] !== undefined ? String(pages[k]) : "0");

const fmtP = (p) => (p < 0.001 ? "p < .001" : "p = " + p.toFixed(3).replace(/^0/, ""));
const f2 = (x) => Number(x).toFixed(2);
const f3 = (x) => Number(x).toFixed(3).replace(/^(-?)0\./, "$1.");
const sig = (p) => p < 0.05;
const sup = (ok) => (ok ? "Supported" : "Not supported");

const tr = (t, o = {}) => new TextRun({ text: t, font: FONT, size: 24, ...o });
function para(text, o = {}) {
  const runs = Array.isArray(text) ? text : [tr(text, o.run || {})];
  return new Paragraph({ children: runs, alignment: o.align || AlignmentType.JUSTIFIED, spacing: { line: o.line || 360, after: o.after === undefined ? 120 : o.after, before: o.before || 0 }, indent: o.indent, keepNext: o.keepNext, pageBreakBefore: o.pbb });
}
const B = (t) => tr(t, { bold: true });
const I = (t) => tr(t, { italics: true });
function paras(arr) { return arr.map((t) => para(t)); }
function bullets(arr) {
  return arr.map((t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { line: 340, after: 60 }, children: Array.isArray(t) ? t : [tr(t)] }));
}
function chapter(label, title, key) {
  entries.toc.push({ key, text: `${label}: ${title}`, lvl: 1 });
  return new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 }, children: [new TextRun({ text: `${label.toUpperCase()}: ${title.toUpperCase()}`, font: FONT, size: 28, bold: true })] });
}
function h2(text) {
  entries.toc.push({ key: text, text, lvl: 2 });
  return new Paragraph({ heading: HeadingLevel.HEADING_2, keepNext: true, spacing: { before: 240, after: 100 }, children: [new TextRun({ text, font: FONT, size: 24, bold: true })] });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, keepNext: true, spacing: { before: 160, after: 80 }, children: [new TextRun({ text, font: FONT, size: 24, bold: true, italics: true })] });
}
function frontHead(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 }, children: [new TextRun({ text: text.toUpperCase(), font: FONT, size: 28, bold: true })] });
}
const bd = { style: BorderStyle.SINGLE, size: 4, color: "808080" };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
function cell(text, w, o = {}) {
  const runs = Array.isArray(text) ? text : [new TextRun({ text: String(text), font: FONT, size: o.size || 24, bold: !!o.bold, color: o.color })];
  return new TableCell({ width: { size: w, type: WidthType.DXA }, borders, columnSpan: o.span, margins: { top: 50, bottom: 50, left: 90, right: 90 }, verticalAlign: "center",
    shading: o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: "auto" } : undefined,
    children: [new Paragraph({ alignment: o.align || AlignmentType.LEFT, spacing: { line: 252 }, children: runs })] });
}
function caption(kind, num, title, above) {
  const text = `${kind} ${num}: ${title}`;
  entries[kind === "Table" ? "tables" : "figures"].push({ key: text, text });
  return new Paragraph({ keepNext: !!above, alignment: AlignmentType.CENTER, spacing: { before: above ? 160 : 60, after: above ? 80 : 180 }, children: [new TextRun({ text: `${kind} ${num}: `, font: FONT, size: 24, bold: true }), new TextRun({ text: title, font: FONT, size: 24, italics: true })] });
}
function table(num, title, head, rows, widths, o = {}) {
  widths = sw(widths); const tw = widths.reduce((a, b) => a + b, 0);
  const out = [caption("Table", num, title, true)];
  const hr = new TableRow({ tableHeader: true, cantSplit: true, children: head.map((h, i) => cell(h, widths[i], { bold: true, fill: "D9E2F3", align: i ? AlignmentType.CENTER : AlignmentType.LEFT })) });
  const body = rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], { align: ((o.left && !(r[i] === '☐')) || i === 0) ? AlignmentType.LEFT : AlignmentType.CENTER })) }));
  out.push(new Table({ width: { size: tw, type: WidthType.DXA }, columnWidths: widths, rows: [hr, ...body], alignment: AlignmentType.CENTER }));
  out.push(new Paragraph({ spacing: { after: o.note ? 40 : 160 }, children: [] }));
  if (o.note) out.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: o.note, font: FONT, size: 24, italics: true })] }));
  return out;
}
const RATIO = { framework: 4.0 / 5.7, age: 450 / 660, bank: 450 / 660, occ: 450 / 660, inc: 450 / 660, means: 450 / 660, churncat: 450 / 660, corr: 585 / 720, beta: 450 / 660, roc: 540 / 630, importance: 480 / 720 };
function img(name, w) {
  return new ImageRun({ type: "png", data: fs.readFileSync(`figures/${name}.png`), transformation: { width: w, height: Math.round(w * RATIO[name]) }, altText: { title: name, description: name, name } });
}
function fig(num, title, name, w = 400) {
  entries.figures.push({ key: `Figure ${num}: ${title}`, text: `Figure ${num}: ${title}` });
  return [new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 0 }, children: [img(name, w)] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40, after: 160 }, children: [new TextRun({ text: `Figure ${num}: `, font: FONT, size: 24, bold: true }), new TextRun({ text: title, font: FONT, size: 24, italics: true })] })];
}
function figRow(items) { // [[num,title,name]...] two per row
  const nb = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const nbs = { top: nb, bottom: nb, left: nb, right: nb };
  const cw = W / items.length;
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: items.map(() => cw), alignment: AlignmentType.CENTER, rows: [new TableRow({ cantSplit: true, children: items.map(([num, title, name]) => {
    entries.figures.push({ key: `Figure ${num}: ${title}`, text: `Figure ${num}: ${title}` });
    return new TableCell({ width: { size: cw, type: WidthType.DXA }, borders: nbs, children: [
      new Paragraph({ alignment: AlignmentType.CENTER, children: [img(name, 262)] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: `Figure ${num}: `, font: FONT, size: 24, bold: true }), new TextRun({ text: title, font: FONT, size: 24, italics: true })] })] });
  }) })] });
}
function tocLine(text, key, lvl) {
  return new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: W, leader: "dot" }], indent: { left: lvl === 2 ? 440 : 0 }, spacing: { after: lvl === 1 ? 20 : 0, before: lvl === 1 ? 50 : 0, line: 240 },
    children: [new TextRun({ text, font: FONT, size: 24, bold: lvl === 1 }), new TextRun({ text: "\t" + pg(key), font: FONT, size: 24 })] });
}
function listLine(text, key) {
  return new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: W, leader: "dot" }], spacing: { after: 60, line: 276 }, children: [new TextRun({ text, font: FONT, size: 24 }), new TextRun({ text: "\t" + pg(key), font: FONT, size: 24 })] });
}
module.exports = { sw, D, fs, FONT, W, R, Q, SIM, NAMES, entries, pg, fmtP, f2, f3, sig, sup, tr, para, B, I, paras, bullets, chapter, h2, h3, frontHead, cell, caption, table, fig, figRow, tocLine, listLine, borders };
