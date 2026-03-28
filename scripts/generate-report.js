import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../Longevity_Futures_2056_Report.pdf');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Longevity Futures 2056</title>
<style>
  /* ── Reset & Base ── */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @page {
    size: A4;
    margin: 20mm 22mm 25mm 22mm;
    @bottom-center {
      content: "LONGEVITY FUTURES 2056  ·  Strategic Foresight Analysis  ·  March 2026";
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7pt;
      color: #9ca3af;
      letter-spacing: 0.04em;
    }
    @bottom-right {
      content: counter(page);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7pt;
      color: #9ca3af;
    }
  }

  @page :first {
    @bottom-center { content: none; }
    @bottom-right  { content: none; }
  }

  html, body {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 10pt;
    color: #1a1a2e;
    background: #ffffff;
    line-height: 1.65;
  }

  /* ── Typography ── */
  h1, h2, h3, h4, h5 {
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    color: #1a1a2e;
    line-height: 1.2;
  }

  p { margin-bottom: 0.75em; }
  p:last-child { margin-bottom: 0; }

  /* ── Page Breaks ── */
  .page-break { page-break-before: always; }

  /* ══════════════════════════════════════════
     COVER PAGE
  ══════════════════════════════════════════ */
  .cover {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 257mm;
    position: relative;
  }

  .cover-top {
    padding-top: 12mm;
  }

  .cover-eyebrow {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 6mm;
  }

  .cover-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 42pt;
    font-weight: 800;
    color: #1a1a2e;
    line-height: 1.0;
    letter-spacing: -0.02em;
    margin-bottom: 4mm;
  }

  .cover-title span {
    color: #ef4444;
  }

  .cover-subtitle {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 16pt;
    font-weight: 300;
    color: #374151;
    letter-spacing: 0.01em;
    margin-bottom: 8mm;
  }

  .cover-divider {
    width: 48px;
    height: 3px;
    background: #1a1a2e;
    margin-bottom: 8mm;
  }

  .cover-tagline {
    font-family: Georgia, serif;
    font-size: 12pt;
    color: #4b5563;
    font-style: italic;
    max-width: 380px;
    line-height: 1.5;
    margin-bottom: 10mm;
  }

  .cover-meta {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8.5pt;
    color: #6b7280;
    letter-spacing: 0.04em;
  }

  .cover-meta span {
    display: inline-block;
    margin-right: 16px;
  }

  .cover-accent-bar {
    display: flex;
    height: 10px;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 14mm;
  }

  .cover-accent-bar div {
    flex: 1;
  }

  .cover-scenarios {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 3mm;
    margin-bottom: 8mm;
  }

  .cover-scenario-pill {
    padding: 4mm 3mm;
    border-radius: 4px;
    text-align: center;
  }

  .cover-scenario-pill .letter {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 18pt;
    font-weight: 800;
    color: #fff;
    display: block;
    line-height: 1;
    margin-bottom: 2mm;
  }

  .cover-scenario-pill .name {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 600;
    color: rgba(255,255,255,0.9);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    display: block;
    line-height: 1.3;
  }

  .cover-bottom-bar {
    background: #1a1a2e;
    color: #9ca3af;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    padding: 5mm 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    letter-spacing: 0.04em;
    margin: 0 -22mm;
    padding-left: 22mm;
    padding-right: 22mm;
  }

  /* ══════════════════════════════════════════
     SECTION HEADERS
  ══════════════════════════════════════════ */
  .section-header {
    margin-bottom: 7mm;
    padding-bottom: 4mm;
    border-bottom: 2px solid #e5e7eb;
  }

  .section-number {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #9ca3af;
    display: block;
    margin-bottom: 2mm;
  }

  .section-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 20pt;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1.15;
  }

  /* ══════════════════════════════════════════
     EXECUTIVE SUMMARY
  ══════════════════════════════════════════ */
  .exec-lead {
    font-size: 11.5pt;
    font-style: italic;
    color: #374151;
    line-height: 1.7;
    margin-bottom: 6mm;
    padding: 5mm 6mm;
    border-left: 4px solid #1a1a2e;
    background: #f9fafb;
  }

  .exec-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4mm;
    margin-bottom: 6mm;
  }

  .exec-card {
    padding: 4mm 5mm;
    border-radius: 4px;
    border-left: 4px solid;
  }

  .exec-card .card-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 1.5mm;
    display: block;
  }

  .exec-card .card-scenario {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 9.5pt;
    font-weight: 700;
    margin-bottom: 1.5mm;
    display: block;
  }

  .exec-card .card-body {
    font-size: 8.5pt;
    line-height: 1.55;
  }

  .card-a { border-color: #ef4444; background: #fef2f2; }
  .card-a .card-label { color: #ef4444; }
  .card-a .card-scenario { color: #dc2626; }

  .card-b { border-color: #3b82f6; background: #eff6ff; }
  .card-b .card-label { color: #3b82f6; }
  .card-b .card-scenario { color: #2563eb; }

  .card-c { border-color: #22c55e; background: #f0fdf4; }
  .card-c .card-label { color: #22c55e; }
  .card-c .card-scenario { color: #16a34a; }

  .card-d { border-color: #f97316; background: #fff7ed; }
  .card-d .card-label { color: #f97316; }
  .card-d .card-scenario { color: #ea580c; }

  .alert-box {
    background: #1a1a2e;
    color: #f9fafb;
    padding: 5mm 6mm;
    border-radius: 4px;
    margin-top: 4mm;
  }

  .alert-box .alert-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: #9ca3af;
    display: block;
    margin-bottom: 2mm;
  }

  .alert-box .alert-body {
    font-size: 9pt;
    line-height: 1.55;
    color: #e5e7eb;
  }

  .alert-box .alert-body strong {
    color: #fbbf24;
  }

  /* ══════════════════════════════════════════
     METHODOLOGY
  ══════════════════════════════════════════ */
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 3mm;
    margin: 5mm 0;
  }

  .step-pill {
    background: #f3f4f6;
    border-radius: 4px;
    padding: 3mm;
    text-align: center;
  }

  .step-pill .step-n {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14pt;
    font-weight: 800;
    color: #1a1a2e;
    display: block;
    line-height: 1;
    margin-bottom: 1.5mm;
  }

  .step-pill .step-name {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #6b7280;
    line-height: 1.3;
  }

  .frameworks-list {
    display: flex;
    flex-wrap: wrap;
    gap: 2mm;
    margin-top: 4mm;
  }

  .fw-tag {
    background: #e0e7ff;
    color: #3730a3;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 600;
    padding: 1.5mm 3mm;
    border-radius: 20px;
    letter-spacing: 0.03em;
  }

  /* ══════════════════════════════════════════
     STEEP TABLE
  ══════════════════════════════════════════ */
  .steep-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.5pt;
    margin-top: 4mm;
  }

  .steep-table th {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 3mm 4mm;
    text-align: left;
  }

  .steep-table th:first-child {
    background: #1a1a2e;
    color: #f9fafb;
    width: 15%;
  }

  .steep-table th:nth-child(2) {
    background: #16a34a;
    color: #fff;
    width: 42.5%;
  }

  .steep-table th:nth-child(3) {
    background: #dc2626;
    color: #fff;
    width: 42.5%;
  }

  .steep-table td {
    padding: 3.5mm 4mm;
    vertical-align: top;
    border-bottom: 1px solid #e5e7eb;
    line-height: 1.5;
  }

  .steep-table td:first-child {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    background: #f9fafb;
    border-right: 2px solid #e5e7eb;
  }

  .steep-table tr:nth-child(even) td:not(:first-child) {
    background: #fafafa;
  }

  .steep-table ul {
    padding-left: 4mm;
    margin: 0;
  }

  .steep-table li {
    margin-bottom: 1.5mm;
  }

  .steep-table li:last-child { margin-bottom: 0; }

  /* ══════════════════════════════════════════
     CRITICAL UNCERTAINTIES
  ══════════════════════════════════════════ */
  .axes-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4mm;
    margin-bottom: 6mm;
  }

  .axis-card {
    padding: 4mm 5mm;
    border: 1.5px solid #e5e7eb;
    border-radius: 6px;
  }

  .axis-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: #6b7280;
    display: block;
    margin-bottom: 1.5mm;
  }

  .axis-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 10pt;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 2mm;
    display: block;
  }

  .axis-poles {
    display: flex;
    justify-content: space-between;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 600;
    margin-top: 2mm;
  }

  .pole-left { color: #22c55e; }
  .pole-right { color: #ef4444; }

  .uncertainty-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .uncertainty-item {
    padding: 4mm 5mm;
    border-left: 4px solid #e5e7eb;
    margin-bottom: 3mm;
    background: #f9fafb;
    border-radius: 0 4px 4px 0;
  }

  .uncertainty-item:last-child { margin-bottom: 0; }

  .unc-number {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #9ca3af;
    display: block;
    margin-bottom: 1mm;
  }

  .unc-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 9.5pt;
    font-weight: 700;
    color: #1a1a2e;
    display: block;
    margin-bottom: 1.5mm;
  }

  .unc-body {
    font-size: 8.5pt;
    line-height: 1.55;
    color: #374151;
  }

  /* ══════════════════════════════════════════
     SCENARIO CARDS
  ══════════════════════════════════════════ */
  .scenario-section { margin-bottom: 8mm; }

  .scenario-header {
    padding: 5mm 6mm;
    border-radius: 6px 6px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0;
  }

  .scenario-header-left .sc-letter {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 28pt;
    font-weight: 900;
    color: rgba(255,255,255,0.3);
    line-height: 1;
    display: block;
  }

  .scenario-header-left .sc-name {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14pt;
    font-weight: 800;
    color: #fff;
    display: block;
    line-height: 1.1;
    margin-top: -4pt;
  }

  .scenario-header-left .sc-archetype {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    color: rgba(255,255,255,0.75);
    display: block;
    margin-top: 2mm;
    font-style: italic;
  }

  .scenario-header-right {
    text-align: right;
  }

  .sc-prob-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(255,255,255,0.65);
    display: block;
    margin-bottom: 1mm;
  }

  .sc-stars {
    font-size: 11pt;
    color: rgba(255,255,255,0.9);
    letter-spacing: 1px;
  }

  .scenario-body {
    border: 1.5px solid #e5e7eb;
    border-top: none;
    border-radius: 0 0 6px 6px;
    padding: 5mm 6mm;
  }

  .scenario-narrative {
    font-size: 9pt;
    line-height: 1.65;
    color: #374151;
    margin-bottom: 4mm;
  }

  .sc-dynamics {
    margin-top: 3mm;
  }

  .sc-dynamics-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #6b7280;
    display: block;
    margin-bottom: 1.5mm;
  }

  .sc-dynamics p {
    font-size: 8.5pt;
    color: #4b5563;
    line-height: 1.5;
  }

  .headline-signal {
    margin-top: 4mm;
    padding: 3mm 4mm;
    background: #f3f4f6;
    border-radius: 4px;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
  }

  .hs-label {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #6b7280;
    font-size: 6.5pt;
    display: block;
    margin-bottom: 1.5mm;
  }

  .hs-text {
    font-style: italic;
    color: #374151;
    font-family: Georgia, serif;
  }

  /* ══════════════════════════════════════════
     WIND TUNNEL
  ══════════════════════════════════════════ */
  .wt-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8pt;
    margin-bottom: 5mm;
  }

  .wt-table th {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    font-weight: 700;
    padding: 3mm 3mm;
    text-align: center;
  }

  .wt-table th:first-child {
    text-align: left;
    background: #1a1a2e;
    color: #f9fafb;
    font-size: 7.5pt;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .wt-table th.sc-a { background: #ef4444; color: #fff; }
  .wt-table th.sc-b { background: #3b82f6; color: #fff; }
  .wt-table th.sc-c { background: #22c55e; color: #fff; }
  .wt-table th.sc-d { background: #f97316; color: #fff; }

  .wt-table td {
    padding: 2.5mm 3mm;
    border-bottom: 1px solid #e5e7eb;
    text-align: center;
    vertical-align: middle;
    font-size: 10pt;
  }

  .wt-table td:first-child {
    text-align: left;
    font-size: 8pt;
    font-family: system-ui, -apple-system, sans-serif;
  }

  .wt-table .strategy-group {
    background: #f3f4f6;
    font-weight: 700;
    font-size: 7pt;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #374151;
    font-family: system-ui, -apple-system, sans-serif;
  }

  .wt-table .strategy-group td {
    text-align: left;
    padding: 2mm 3mm;
    border-bottom: none;
  }

  .wt-table tr:nth-child(even):not(.strategy-group) td:not(:first-child):not(.sc-a):not(.sc-b) {
    background: #fafafa;
  }

  .no-regrets-box {
    background: #f0fdf4;
    border: 1.5px solid #86efac;
    border-radius: 6px;
    padding: 4mm 5mm;
    margin-top: 4mm;
  }

  .nr-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #16a34a;
    display: block;
    margin-bottom: 3mm;
  }

  .nr-items {
    display: flex;
    flex-wrap: wrap;
    gap: 2mm;
  }

  .nr-item {
    background: #22c55e;
    color: #fff;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 600;
    padding: 1.5mm 3.5mm;
    border-radius: 20px;
  }

  /* ══════════════════════════════════════════
     MONITORING TABLES
  ══════════════════════════════════════════ */
  .monitor-section {
    margin-bottom: 6mm;
  }

  .monitor-header {
    padding: 3mm 4mm;
    border-radius: 4px 4px 0 0;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8pt;
    font-weight: 700;
    color: #fff;
    letter-spacing: 0.06em;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .monitor-header .mh-sub {
    font-weight: 400;
    opacity: 0.8;
    font-size: 7.5pt;
  }

  .monitor-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.5pt;
    border: 1px solid #e5e7eb;
    border-top: none;
    border-radius: 0 0 4px 4px;
    overflow: hidden;
    margin-bottom: 0;
  }

  .monitor-table th {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 2.5mm 3mm;
    text-align: left;
    background: #f3f4f6;
    color: #374151;
    border-bottom: 1px solid #e5e7eb;
  }

  .monitor-table td {
    padding: 2.5mm 3mm;
    border-bottom: 1px solid #f3f4f6;
    vertical-align: top;
    line-height: 1.45;
  }

  .monitor-table tr:last-child td {
    border-bottom: none;
  }

  .monitor-table tr:nth-child(even) td {
    background: #fafafa;
  }

  .signal-type-leading {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 1mm 2mm;
    border-radius: 20px;
    background: #dbeafe;
    color: #1d4ed8;
    white-space: nowrap;
  }

  .signal-type-confirming {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 1mm 2mm;
    border-radius: 20px;
    background: #dcfce7;
    color: #15803d;
    white-space: nowrap;
  }

  .status-watching {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    color: #d97706;
    background: #fef3c7;
    padding: 1mm 2mm;
    border-radius: 3px;
  }

  .status-emerging {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    color: #dc2626;
    background: #fee2e2;
    padding: 1mm 2mm;
    border-radius: 3px;
  }

  .status-not-yet {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 6.5pt;
    font-weight: 600;
    color: #6b7280;
    background: #f3f4f6;
    padding: 1mm 2mm;
    border-radius: 3px;
  }

  /* ══════════════════════════════════════════
     STRATEGIC PORTFOLIO
  ══════════════════════════════════════════ */
  .portfolio-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.5pt;
    margin-bottom: 4mm;
  }

  .portfolio-table th {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 3mm 4mm;
    text-align: left;
    background: #1a1a2e;
    color: #f9fafb;
  }

  .portfolio-table th:first-child { width: 10%; }
  .portfolio-table th:nth-child(2) { width: 22%; }
  .portfolio-table th:last-child { width: 68%; }

  .portfolio-table td {
    padding: 3mm 4mm;
    border-bottom: 1px solid #e5e7eb;
    vertical-align: top;
    line-height: 1.5;
  }

  .portfolio-table .tier-row td {
    background: #f9fafb;
    padding: 2.5mm 4mm;
    border-bottom: none;
    border-top: 2px solid #e5e7eb;
  }

  .tier-badge {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 7pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    padding: 1.5mm 3mm;
    border-radius: 3px;
    display: inline-block;
  }

  .tier-robust   { background: #1a1a2e; color: #f9fafb; }
  .tier-hedging  { background: #3b82f6; color: #fff; }
  .tier-shaping  { background: #22c55e; color: #fff; }
  .tier-adaptive { background: #f97316; color: #fff; }

  .p-code {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 9pt;
    font-weight: 800;
    color: #6b7280;
  }

  .p-name {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 8.5pt;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 0.5mm;
    display: block;
  }

  /* ══════════════════════════════════════════
     FINAL SYNTHESIS
  ══════════════════════════════════════════ */
  .synthesis-lead {
    font-size: 13pt;
    font-style: italic;
    color: #1a1a2e;
    text-align: center;
    padding: 6mm 8mm;
    background: #f9fafb;
    border-top: 3px solid #1a1a2e;
    border-bottom: 3px solid #1a1a2e;
    margin-bottom: 7mm;
    line-height: 1.5;
  }

  .unconditional-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3mm;
    margin-bottom: 6mm;
  }

  .uc-item {
    display: flex;
    gap: 4mm;
    padding: 3.5mm 4mm;
    background: #f9fafb;
    border-radius: 4px;
    border-left: 4px solid #1a1a2e;
    align-items: flex-start;
  }

  .uc-num {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14pt;
    font-weight: 900;
    color: #1a1a2e;
    line-height: 1;
    min-width: 20px;
    padding-top: 1mm;
  }

  .uc-content .uc-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 9.5pt;
    font-weight: 700;
    color: #1a1a2e;
    display: block;
    margin-bottom: 1mm;
  }

  .uc-content .uc-body {
    font-size: 8.5pt;
    color: #4b5563;
    line-height: 1.5;
  }

  .window-box {
    background: #1a1a2e;
    color: #f9fafb;
    padding: 5mm 6mm;
    border-radius: 6px;
    margin-bottom: 4mm;
  }

  .window-box .wb-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 10pt;
    font-weight: 800;
    color: #fbbf24;
    display: block;
    margin-bottom: 2mm;
    letter-spacing: 0.04em;
  }

  .window-box .wb-body {
    font-size: 8.5pt;
    line-height: 1.6;
    color: #d1d5db;
  }

  .signal-alert-box {
    background: #fef2f2;
    border: 2px solid #ef4444;
    border-radius: 6px;
    padding: 5mm 6mm;
  }

  .signal-alert-box .sa-title {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 9pt;
    font-weight: 800;
    color: #dc2626;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    display: block;
    margin-bottom: 2mm;
  }

  .signal-alert-box .sa-body {
    font-size: 9pt;
    line-height: 1.6;
    color: #374151;
  }

  .signal-alert-box .sa-body strong {
    color: #dc2626;
  }
</style>
</head>
<body>

<!-- ══════════════════════════════════════════
     COVER PAGE
══════════════════════════════════════════ -->
<div class="cover">
  <div class="cover-top">
    <div class="cover-eyebrow">Strategic Foresight Analysis &nbsp;·&nbsp; 2026–2056</div>
    <div class="cover-title">Longevity<br><span>Futures</span><br>2056</div>
    <div class="cover-subtitle">A Strategic Foresight Analysis</div>
    <div class="cover-divider"></div>
    <div class="cover-tagline">"How will longevity evolve in the next 30 years?"</div>
    <div class="cover-meta">
      <span>Prepared: March 2026</span>
      <span>Horizon: 2026–2056</span>
      <span>Framework: 10-Step Strategic Foresight</span>
    </div>
  </div>

  <div>
    <div class="cover-accent-bar">
      <div style="background:#ef4444;"></div>
      <div style="background:#3b82f6;"></div>
      <div style="background:#22c55e;"></div>
      <div style="background:#f97316;"></div>
    </div>

    <div class="cover-scenarios">
      <div class="cover-scenario-pill" style="background:#ef4444;">
        <span class="letter">A</span>
        <span class="name">The Ageless Oligarchy</span>
      </div>
      <div class="cover-scenario-pill" style="background:#3b82f6;">
        <span class="letter">B</span>
        <span class="name">The Long Middle</span>
      </div>
      <div class="cover-scenario-pill" style="background:#22c55e;">
        <span class="letter">C</span>
        <span class="name">The Great Flowering</span>
      </div>
      <div class="cover-scenario-pill" style="background:#f97316;">
        <span class="letter">D</span>
        <span class="name">The Bitter Wait</span>
      </div>
    </div>

    <div class="cover-bottom-bar">
      <span>LONGEVITY FUTURES 2056</span>
      <span>CONFIDENTIAL — STRATEGIC USE ONLY</span>
      <span>© March 2026</span>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 1: EXECUTIVE SUMMARY
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 01</span>
    <h2 class="section-title">Executive Summary</h2>
  </div>

  <div class="exec-lead">
    The central question is not whether humans will live longer — they will — but whether the extension of human life will become the greatest equalizer in history or its most devastating divider.
  </div>

  <p>This analysis applies established futures studies frameworks across 10 steps to map the longevity landscape from 2026 to 2056.</p>

  <div class="exec-grid">
    <div class="exec-card card-b">
      <span class="card-label">Most Probable Trajectory</span>
      <span class="card-scenario">Scenario B — The Long Middle</span>
      <div class="card-body">Incremental universal healthspan gains reaching a global median of ~95 by 2056. The most likely outcome given current trends without deliberate intervention.</div>
    </div>
    <div class="exec-card card-a">
      <span class="card-label">Highest-Risk Failure Mode</span>
      <span class="card-scenario">Scenario A — The Ageless Oligarchy</span>
      <div class="card-body">Breakthrough science captured by elites, creating a biological aristocracy. The most dangerous attractor if the equity window closes in 2026–2035.</div>
    </div>
    <div class="exec-card card-c">
      <span class="card-label">Best Achievable Outcome</span>
      <span class="card-scenario">Scenario C — The Great Flowering</span>
      <div class="card-body">Democratized breakthroughs extending healthy life broadly. Requires deliberate policy action, open-science commitments, and regulatory reform.</div>
    </div>
    <div class="exec-card card-d">
      <span class="card-label">Pessimistic Failure Mode</span>
      <span class="card-scenario">Scenario D — The Bitter Wait</span>
      <div class="card-body">Incremental science fails to break through AND access remains stratified. Expensive placebos, black-market clinics, collapse of public trust.</div>
    </div>
  </div>

  <div class="alert-box">
    <span class="alert-label">The Pivotal Decade &amp; The Most Important Signal</span>
    <div class="alert-body">
      <strong>2026–2035 is the shaping window.</strong> After this decade, trajectories lock and the cost of change increases by an order of magnitude. The single most important signal to monitor: <strong>the licensing decision on the first validated epigenetic reprogramming therapy.</strong> Open-access = Scenario C/B. Exclusive = Scenario A/D.
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 2: METHODOLOGY
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 02</span>
    <h2 class="section-title">Methodology</h2>
  </div>

  <p>This analysis applies a 10-step strategic foresight process, integrating multiple established frameworks to develop a robust picture of longevity futures to 2056.</p>

  <div class="steps-grid">
    <div class="step-pill"><span class="step-n">01</span><span class="step-name">Context Setting</span></div>
    <div class="step-pill"><span class="step-n">02</span><span class="step-name">Drivers of Change (STEEP+)</span></div>
    <div class="step-pill"><span class="step-n">03</span><span class="step-name">Trend Analysis</span></div>
    <div class="step-pill"><span class="step-n">04</span><span class="step-name">Weak Signals &amp; Wildcards</span></div>
    <div class="step-pill"><span class="step-n">05</span><span class="step-name">Critical Uncertainties Mapping</span></div>
    <div class="step-pill"><span class="step-n">06</span><span class="step-name">Scenario Development (Shell)</span></div>
    <div class="step-pill"><span class="step-n">07</span><span class="step-name">Wind Tunnel Testing</span></div>
    <div class="step-pill"><span class="step-n">08</span><span class="step-name">Monitoring System Design</span></div>
    <div class="step-pill"><span class="step-n">09</span><span class="step-name">Strategic Options Portfolio</span></div>
    <div class="step-pill"><span class="step-n">10</span><span class="step-name">Synthesis &amp; Recommendations</span></div>
  </div>

  <p style="margin-top:4mm;">The four scenarios were developed using the <strong>Shell Method</strong> (Royal Dutch Shell, 1970s): identify the two most critical and most uncertain axes, then populate the four quadrants with internally consistent narratives. Each scenario was then wind-tunneled against a portfolio of strategic options to test robustness across futures.</p>

  <div class="frameworks-list">
    <span class="fw-tag">Three Horizons — Sharpe et al. (2016)</span>
    <span class="fw-tag">Scenario Planning — Schwartz (1991)</span>
    <span class="fw-tag">Shell Method (1970s)</span>
    <span class="fw-tag">STEEP+ Analysis</span>
    <span class="fw-tag">Wind Tunneling</span>
    <span class="fw-tag">Causal Layered Analysis — Inayatullah</span>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 3: DRIVERS OF CHANGE
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 03</span>
    <h2 class="section-title">Drivers of Change</h2>
  </div>

  <p>A STEEP+ scan of the longevity landscape, distinguishing forces we can treat as given from those that represent genuine forks in the path to 2056.</p>

  <table class="steep-table">
    <thead>
      <tr>
        <th>Domain</th>
        <th>✓ Predetermined &mdash; High Certainty</th>
        <th>? Critical Uncertainty &mdash; High Impact, Contested</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Tech&shy;nological</td>
        <td><ul>
          <li>AI-accelerated biology (AlphaFold-class tools)</li>
          <li>CRISPR maturation and standardization</li>
          <li>Wearables &amp; continuous biomonitoring</li>
        </ul></td>
        <td><ul>
          <li>Epigenetic reprogramming success in humans</li>
          <li>Senolytic efficacy at scale</li>
          <li>Nanomedicine translation</li>
        </ul></td>
      </tr>
      <tr>
        <td>Social</td>
        <td><ul>
          <li>Aging demographics (bulging older populations)</li>
          <li>Healthspan vs. lifespan cultural shift</li>
        </ul></td>
        <td><ul>
          <li>Meaning and purpose crisis at extended lifespans</li>
          <li>Multigenerational household dynamics</li>
          <li>Longevity culture adoption speed</li>
        </ul></td>
      </tr>
      <tr>
        <td>Economic</td>
        <td><ul>
          <li>Healthcare cost imperative (chronic disease burden)</li>
          <li>Longevity economy emergence ($50+ trillion)</li>
          <li>Insurance repricing of biological age</li>
        </ul></td>
        <td><ul>
          <li>Productivity paradox (longer careers vs. retirement burden)</li>
          <li>Longevity inequality as economic destabilizer</li>
        </ul></td>
      </tr>
      <tr>
        <td>Environ&shy;mental</td>
        <td><ul>
          <li>Microbiome science maturation</li>
          <li>Pollution as epigenetic aging accelerant</li>
        </ul></td>
        <td><ul>
          <li>Climate stress reversing healthspan gains</li>
          <li>Geographic divergence in longevity trajectories</li>
        </ul></td>
      </tr>
      <tr>
        <td>Political / Regulatory</td>
        <td><ul>
          <li>FDA/EMA "aging-as-disease" paradigm pressure</li>
          <li>Public longevity R&amp;D investment scaling</li>
        </ul></td>
        <td><ul>
          <li>Regulatory democratization</li>
          <li>Geopolitical longevity race</li>
        </ul></td>
      </tr>
      <tr>
        <td>Values</td>
        <td><ul>
          <li>Death anxiety as market force (timeless, universal)</li>
        </ul></td>
        <td><ul>
          <li>Religious/philosophical resistance</li>
          <li>Redefinition of "natural" lifespan</li>
        </ul></td>
      </tr>
    </tbody>
  </table>
</div>

<!-- ══════════════════════════════════════════
     SECTION 4: CRITICAL UNCERTAINTIES
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 04</span>
    <h2 class="section-title">Critical Uncertainties</h2>
  </div>

  <p>Two axes govern all possible futures. The intersection of these axes defines the four scenario quadrants.</p>

  <div class="axes-grid">
    <div class="axis-card">
      <span class="axis-label">Axis 1 — Scientific Progress</span>
      <span class="axis-title">Will aging become biologically reversible?</span>
      <p style="font-size:8.5pt;color:#4b5563;">Will epigenetic reprogramming and senolytic therapies deliver genuine breakthrough reversal of biological aging — or will gains remain incremental?</p>
      <div class="axis-poles">
        <span class="pole-left">↑ Breakthrough</span>
        <span class="pole-right">Incremental ↓</span>
      </div>
    </div>
    <div class="axis-card">
      <span class="axis-label">Axis 2 — Access Distribution</span>
      <span class="axis-title">Who gets access to longevity?</span>
      <p style="font-size:8.5pt;color:#4b5563;">Will longevity therapies be universally accessible — through open science, regulation, and equitable pricing — or captured by elites?</p>
      <div class="axis-poles">
        <span class="pole-left">↑ Universal Access</span>
        <span class="pole-right">Elite Capture ↓</span>
      </div>
    </div>
  </div>

  <ul class="uncertainty-list">
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 01 — Resolution window: 2028–2035</span>
      <span class="unc-title">Does Epigenetic Reprogramming Work in Humans?</span>
      <div class="unc-body">Animal models are proven. Human translation is the pivotal unknown. Success here opens Scenarios A and C; failure constrains the future to B and D. Every other uncertainty is downstream of this one.</div>
    </li>
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 02 — Entirely a policy choice, not technological inevitability</span>
      <span class="unc-title">Will Longevity Be Democratized or Stratified?</span>
      <div class="unc-body">HIV antiretroviral drugs took 15 years to democratize after approval. Longevity therapies could follow the same curve — or a faster one if policy is prepared in advance. This is the access axis.</div>
    </li>
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 03 — TAME trial as the pivotal regulatory event</span>
      <span class="unc-title">How Fast Does the Regulatory Paradigm Shift?</span>
      <div class="unc-body">The TAME trial was designed to force the FDA to create aging trial endpoints. If it succeeds, it opens the door for an entire class of longevity interventions. Regulatory lag is the single most tractable leverage point.</div>
    </li>
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 04 — China's 14th Five-Year Plan includes longevity science</span>
      <span class="unc-title">Does a Geopolitical Longevity Race Emerge?</span>
      <div class="unc-body">US ARPA-H was partly motivated by longevity goals. If longevity becomes a geopolitical race, investment accelerates dramatically — but access may narrow to national champions rather than global commons.</div>
    </li>
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 05 — Technology can extend life; it cannot provide a reason to live it</span>
      <span class="unc-title">How Does Society Reconstruct Meaning at Extended Lifespan?</span>
      <div class="unc-body">Every social institution — education, career, marriage, retirement, inheritance, religion — was built on 70–80 year lifespans. The social disruption of Scenario C may rival the biological transformation itself.</div>
    </li>
    <li class="uncertainty-item">
      <span class="unc-number">Uncertainty 06 — Climate and longevity futures are deeply entangled, rarely modeled together</span>
      <span class="unc-title">Does Climate Stress Reverse Healthspan Gains?</span>
      <div class="unc-body">Epigenetic aging is accelerated by heat stress, air pollution, and food insecurity. In the worst climate trajectories, healthspan gains in the Global South may be partially or entirely offset by environmental aging accelerants.</div>
    </li>
  </ul>
</div>

<!-- ══════════════════════════════════════════
     SECTION 5: FOUR SCENARIOS
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 05</span>
    <h2 class="section-title">Four Scenarios to 2056</h2>
  </div>

  <!-- SCENARIO A -->
  <div class="scenario-section">
    <div class="scenario-header" style="background:#ef4444;">
      <div class="scenario-header-left">
        <span class="sc-letter">A</span>
        <span class="sc-name">"The Ageless Oligarchy"</span>
        <span class="sc-archetype">Breakthrough + Elite Access</span>
      </div>
      <div class="scenario-header-right">
        <span class="sc-prob-label">Probability without intervention</span>
        <div class="sc-stars">★★☆☆☆</div>
      </div>
    </div>
    <div class="scenario-body">
      <div class="scenario-narrative">
        Science delivers: epigenetic reprogramming validated by 2034, senolytics standard by 2038. A full longevity protocol costs $2–4M per decade. Approximately 40 million people globally can afford it. A new biological aristocracy emerges. CEOs and executives who received early access remain biologically young indefinitely — no natural succession. The "Blocked Generation" (30–40 year olds unable to afford access) becomes the most politically volatile force of the mid-21st century. Within a single city, 50-year biological age gaps between neighborhoods.
        <br><br>
        This is the most likely failure mode if the equity window closes in 2026–2035.
      </div>
      <div class="sc-dynamics">
        <span class="sc-dynamics-label">Key Dynamics</span>
        <p>Longevity clinics as sovereign-adjacent entities. Insurance bifurcated by biological age. Inheritance meaningless for the wealthy as they never age out of power. Political contract collapse as biological inequality compounds economic inequality.</p>
      </div>
      <div class="headline-signal">
        <span class="hs-label">2056 Headline Signal</span>
        <span class="hs-text">"WHO reports 40-year biological age gap between income quartiles in OECD nations"</span>
      </div>
    </div>
  </div>

  <!-- SCENARIO B -->
  <div class="scenario-section">
    <div class="scenario-header" style="background:#3b82f6;">
      <div class="scenario-header-left">
        <span class="sc-letter">B</span>
        <span class="sc-name">"The Long Middle"</span>
        <span class="sc-archetype">Incremental + Universal Access</span>
      </div>
      <div class="scenario-header-right">
        <span class="sc-prob-label">Probability without intervention</span>
        <div class="sc-stars">★★★★☆</div>
      </div>
    </div>
    <div class="scenario-body">
      <div class="scenario-narrative">
        No silver bullet, but a compounding of interventions — GLP-1 successors, senolytics, AI diagnostics, microbiome medicine — lifts global healthspan. Average global healthy lifespan crosses 90–95 by 2056. Morbidity compressed: the last 2–3 years of decline instead of 7–10. People still die; they still age visibly. A 90-year-old looks like a 2026 70-year-old.
        <br><br>
        The most likely trajectory given current trends. Retirement reinvented by necessity. Four-generation workplaces normal. Healthcare systems transformed from reactive to preventive. Global South sees largest absolute gains from cheap GLP-1 successors and mobile AI diagnostics.
      </div>
      <div class="sc-dynamics">
        <span class="sc-dynamics-label">Key Dynamics</span>
        <p>AI diagnostics as universal public health infrastructure. Prevention is the industry. The access gap widens in relative terms even as absolute gains are universal — setting the conditions for political tension.</p>
      </div>
      <div class="headline-signal">
        <span class="hs-label">2056 Headline Signal</span>
        <span class="hs-text">"WHO reports global healthy life expectancy crosses 90 for first time — but access gap widens"</span>
      </div>
    </div>
  </div>
</div>

<div class="page-break">
  <!-- SCENARIO C -->
  <div class="scenario-section" style="margin-top:0;">
    <div class="scenario-header" style="background:#22c55e;">
      <div class="scenario-header-left">
        <span class="sc-letter">C</span>
        <span class="sc-name">"The Great Flowering"</span>
        <span class="sc-archetype">Breakthrough + Universal Access</span>
      </div>
      <div class="scenario-header-right">
        <span class="sc-prob-label">Probability without intervention</span>
        <div class="sc-stars">★☆☆☆☆</div>
      </div>
    </div>
    <div class="scenario-body">
      <div class="scenario-narrative">
        The scenario requiring the most things to go right simultaneously. Science breaks through AND open-source biology, generic manufacturing, and WHO treaty frameworks democratize access. Biological age decoupled from chronological age at population scale. A longevity protocol costs $50/year for 6 billion people by 2056.
        <br><br>
        The Great Disorientation follows: every institution built on the assumption of human mortality begins to strain. "Chapter living" emerges — deliberate 20–30 year life phases with distinct identities. A creativity explosion: scientists with 60 years of active research instead of 30. Death remains (accidents, violence, some disease) but is no longer the expected culmination.
      </div>
      <div class="sc-dynamics">
        <span class="sc-dynamics-label">Key Dynamics</span>
        <p>Population stabilizes and slowly declines. Generational identity dissolves. A philosophical gap opens — material longevity outpaces spiritual and institutional frameworks. The most expansive and the most disorienting of the four futures.</p>
      </div>
      <div class="headline-signal">
        <span class="hs-label">2056 Headline Signal</span>
        <span class="hs-text">"Biological age reversal available at $50/year in 140 nations as first longevity patent expires"</span>
      </div>
    </div>
  </div>

  <!-- SCENARIO D -->
  <div class="scenario-section">
    <div class="scenario-header" style="background:#f97316;">
      <div class="scenario-header-left">
        <span class="sc-letter">D</span>
        <span class="sc-name">"The Bitter Wait"</span>
        <span class="sc-archetype">Incremental + Elite Access</span>
      </div>
      <div class="scenario-header-right">
        <span class="sc-prob-label">Probability without intervention</span>
        <div class="sc-stars">★★☆☆☆</div>
      </div>
    </div>
    <div class="scenario-body">
      <div class="scenario-narrative">
        The worst of both worlds. Science underdelivers — reprogramming fails to generalize in humans; senolytics prove too narrow in effect — AND access is stratified. A $3 trillion industry sells expensive placebos to the wealthy. The majority watched the longevity revolution promised and partially delivered to others.
        <br><br>
        Black-market clinics proliferate in Tijuana, Bangkok, Eastern Europe. Scientific stagnation feedback loop: the best talent migrates to protocol optimization rather than fundamental research. A high-profile adverse event cluster (~2048) triggers regulatory crackdown and industry reputational collapse.
      </div>
      <div class="sc-dynamics">
        <span class="sc-dynamics-label">Key Dynamics</span>
        <p>Public trust in longevity science collapses. Longevity justice protests. Underground clinics fill the vacuum. The breakthrough that could have come in 2038 is now expected in 2065 — a generational delay from a decade of misdirected capital.</p>
      </div>
      <div class="headline-signal">
        <span class="hs-label">2056 Headline Signal</span>
        <span class="hs-text">"FDA bans 23 longevity clinic chains after cluster of reprogramming-related deaths"</span>
      </div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 6: WIND TUNNEL ANALYSIS
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 06</span>
    <h2 class="section-title">Wind Tunnel Analysis</h2>
  </div>

  <p style="margin-bottom:4mm;">Each strategy is tested against all four scenarios. A strategy that only works in one preferred future is fragile. A strategy that succeeds across all four is a no-regrets move.</p>

  <table class="wt-table">
    <thead>
      <tr>
        <th>Strategy</th>
        <th class="sc-a">A<br><span style="font-size:6.5pt;font-weight:400;opacity:0.85;">Oligarchy</span></th>
        <th class="sc-b">B<br><span style="font-size:6.5pt;font-weight:400;opacity:0.85;">Long Middle</span></th>
        <th class="sc-c">C<br><span style="font-size:6.5pt;font-weight:400;opacity:0.85;">Flowering</span></th>
        <th class="sc-d">D<br><span style="font-size:6.5pt;font-weight:400;opacity:0.85;">Bitter Wait</span></th>
      </tr>
    </thead>
    <tbody>
      <tr class="strategy-group"><td colspan="5">Government Strategies</td></tr>
      <tr>
        <td>Aging-as-disease regulatory reclassification</td>
        <td>⚠️</td><td>✅</td><td>✅</td><td>🔀</td>
      </tr>
      <tr>
        <td>Longevity equity mandate</td>
        <td>🔀</td><td>✅</td><td>✅</td><td>⚠️</td>
      </tr>
      <tr>
        <td>National longevity sovereign fund</td>
        <td>⚠️</td><td>✅</td><td>✅</td><td>✅</td>
      </tr>
      <tr class="strategy-group"><td colspan="5">Healthcare Strategies</td></tr>
      <tr>
        <td>Shift to preventive medicine</td>
        <td>⚠️</td><td>✅</td><td>✅</td><td>✅</td>
      </tr>
      <tr>
        <td>AI diagnostics as universal infrastructure</td>
        <td>⚠️</td><td>✅</td><td>✅</td><td>✅</td>
      </tr>
      <tr class="strategy-group"><td colspan="5">Industry Strategies</td></tr>
      <tr>
        <td>Open-source longevity biology investment</td>
        <td>🔀</td><td>✅</td><td>✅</td><td>✅</td>
      </tr>
      <tr>
        <td>Aggressive IP / patent maximization</td>
        <td>✅</td><td>⚠️</td><td>❌</td><td>❌</td>
      </tr>
      <tr class="strategy-group"><td colspan="5">Science Strategies</td></tr>
      <tr>
        <td>Root-cause aging research</td>
        <td>✅</td><td>⚠️</td><td>✅</td><td>🔀</td>
      </tr>
      <tr>
        <td>Open-access publishing</td>
        <td>🔀</td><td>✅</td><td>✅</td><td>🔀</td>
      </tr>
      <tr class="strategy-group"><td colspan="5">Individual Strategies</td></tr>
      <tr>
        <td>Behavioral optimization (sleep, metabolic, strength)</td>
        <td>✅</td><td>✅</td><td>✅</td><td>✅</td>
      </tr>
      <tr>
        <td>Experimental clinic protocols</td>
        <td>✅</td><td>⚠️</td><td>⚠️</td><td>❌</td>
      </tr>
    </tbody>
  </table>

  <p style="font-size:7.5pt;color:#6b7280;margin-bottom:4mm;">Key: ✅ Succeeds &nbsp;&nbsp; ⚠️ Survives &nbsp;&nbsp; ❌ Fails &nbsp;&nbsp; 🔀 Shapes (influences which future arrives)</p>

  <div class="no-regrets-box">
    <span class="nr-title">No-Regrets Moves — Succeed or Shape in All Four Futures</span>
    <div class="nr-items">
      <span class="nr-item">Aging-as-disease reclassification</span>
      <span class="nr-item">AI diagnostics universal deployment</span>
      <span class="nr-item">Shift to preventive medicine</span>
      <span class="nr-item">Open-source biology</span>
      <span class="nr-item">Root-cause research funding</span>
      <span class="nr-item">Open-access publishing</span>
      <span class="nr-item">Behavioral optimization</span>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 7: MONITORING SYSTEM
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 07</span>
    <h2 class="section-title">Monitoring System</h2>
  </div>

  <p style="margin-bottom:5mm;">Real-world signals are the compass. Leading signals give early warning of which scenario is emerging; confirming signals validate the trajectory. Monitoring should be quarterly — the 2026–2035 window moves fast.</p>

  <!-- Scenario A Signals -->
  <div class="monitor-section">
    <div class="monitor-header" style="background:#ef4444;">
      <span>Scenario A — The Ageless Oligarchy</span>
      <span class="mh-sub">Breakthrough + Elite Access</span>
    </div>
    <table class="monitor-table">
      <thead><tr><th>Type</th><th>Signal</th><th>Source to Watch</th><th>Current Status</th></tr></thead>
      <tbody>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Clinic pricing above $500K for longevity protocol</td><td>Bloomberg Health, STAT News</td><td><span class="status-emerging">Emerging</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Exclusive IP on reprogramming therapy filed</td><td>USPTO, Google Patents</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Billionaire biological reversal data publicly visible</td><td>Blueprint/Bryan Johnson data</td><td><span class="status-emerging">Emerging</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Patent filings on reprogramming accelerating</td><td>USPTO, EPO Espacenet</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Longevity tourism infrastructure investment surge</td><td>PitchBook, Bloomberg</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Biological age gap &gt;10 years by income quartile</td><td>WHO Global Health Observatory</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Head of state credits longevity therapy publicly</td><td>Major media</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Longevity visa programs launched</td><td>Government announcements</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Insurance bifurcation by biological age</td><td>Insurance industry reports</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Longevity justice parties win seats in parliament</td><td>Electoral results</td><td><span class="status-not-yet">Not Yet</span></td></tr>
      </tbody>
    </table>
  </div>

  <!-- Scenario B Signals -->
  <div class="monitor-section">
    <div class="monitor-header" style="background:#3b82f6;">
      <span>Scenario B — The Long Middle</span>
      <span class="mh-sub">Incremental + Universal Access</span>
    </div>
    <table class="monitor-table">
      <thead><tr><th>Type</th><th>Signal</th><th>Source to Watch</th><th>Current Status</th></tr></thead>
      <tbody>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>GLP-1 successor approved for aging indication</td><td>FDA press releases, ClinicalTrials.gov</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>AI diagnostics achieve WHO essential medicine status</td><td>WHO Essential Medicines List</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Morbidity compression trend in WHO global data</td><td>WHO Global Health Observatory</td><td><span class="status-emerging">Emerging</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Longevity interventions included in national insurance</td><td>OECD health policy reports</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Global median healthy lifespan crosses 85</td><td>WHO Global Health Observatory</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>OTC longevity products in 50+ nations</td><td>Market research reports</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Biological age testing in standard annual physicals</td><td>Healthcare provider announcements</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Retirement age reform in 5+ OECD nations citing biology</td><td>OECD policy tracker</td><td><span class="status-watching">Watching</span></td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="page-break">
  <!-- Scenario C Signals -->
  <div class="monitor-section" style="margin-top:0;">
    <div class="monitor-header" style="background:#22c55e;">
      <span>Scenario C — The Great Flowering</span>
      <span class="mh-sub">Breakthrough + Universal Access</span>
    </div>
    <table class="monitor-table">
      <thead><tr><th>Type</th><th>Signal</th><th>Source to Watch</th><th>Current Status</th></tr></thead>
      <tbody>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Open-source longevity biology platform launches</td><td>iGEM, bioRxiv, GitHub</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>WHO/G20 adopts longevity equity framework</td><td>WHO, G20 communiqués</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>India/Brazil generic manufacturers pre-position for longevity</td><td>Cipla, Sun Pharma filings</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Longevity breakthrough published open-access</td><td>Nature, Science, bioRxiv</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Reprogramming validated + compulsory licensing within 5 years</td><td>WHO, national health ministries</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Biological reversal &lt;$1,000/year in 10+ nations</td><td>WHO, market data</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Rich/poor biological age gap narrows to &lt;5 years</td><td>WHO Global Health Observatory</td><td><span class="status-not-yet">Not Yet</span></td></tr>
      </tbody>
    </table>
  </div>

  <!-- Scenario D Signals -->
  <div class="monitor-section">
    <div class="monitor-header" style="background:#f97316;">
      <span>Scenario D — The Bitter Wait</span>
      <span class="mh-sub">Incremental + Elite Access</span>
    </div>
    <table class="monitor-table">
      <thead><tr><th>Type</th><th>Signal</th><th>Source to Watch</th><th>Current Status</th></tr></thead>
      <tbody>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Multiple Phase 3 failures in longevity trials</td><td>ClinicalTrials.gov, STAT News</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>R&amp;D capital consolidating in protocol products, not research</td><td>PitchBook, biotech funding data</td><td><span class="status-emerging">Emerging</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Media tone shifts toward "more research needed"</td><td>MIT Technology Review, Nature</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Black market clinics reported in Mexico/Thailand</td><td>STAT News, investigative journalism</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-leading">Leading</span></td><td>Scientist brain drain from academia to protocol companies</td><td>Nature careers, academic hiring data</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Supplement industry under major regulatory investigation</td><td>FDA, FTC announcements</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Adverse events from experimental protocols in news</td><td>STAT News, major media</td><td><span class="status-watching">Watching</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Public trust in longevity science below 40% in polls</td><td>Pew Research Center, YouGov</td><td><span class="status-not-yet">Not Yet</span></td></tr>
        <tr><td><span class="signal-type-confirming">Confirming</span></td><td>Longevity IPO wave followed by market collapse</td><td>PitchBook, Bloomberg</td><td><span class="status-watching">Watching</span></td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ══════════════════════════════════════════
     SECTION 8: STRATEGIC PORTFOLIO
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 08</span>
    <h2 class="section-title">Strategic Portfolio</h2>
  </div>

  <p style="margin-bottom:5mm;">A four-tier portfolio structured by function: what to deploy now regardless of which future arrives, what to use as protection against downside scenarios, what can actively shape which future emerges, and what to prepare now but trigger only when conditions confirm.</p>

  <table class="portfolio-table">
    <thead>
      <tr>
        <th>Code</th>
        <th>Strategy Name</th>
        <th>Description &amp; Rationale</th>
      </tr>
    </thead>
    <tbody>
      <tr class="tier-row">
        <td colspan="3"><span class="tier-badge tier-robust">Robust — Deploy Now, All Scenarios</span></td>
      </tr>
      <tr>
        <td class="p-code">R1</td>
        <td><span class="p-name">Universal Behavioral Optimization</span></td>
        <td>Build infrastructure for sleep, metabolic, and strength optimization at population scale. Perfect robustness: succeeds in all four scenarios. Available now. Essentially free at the individual level.</td>
      </tr>
      <tr>
        <td class="p-code">R2</td>
        <td><span class="p-name">AI Diagnostics as Public Health Infrastructure</span></td>
        <td>Deploy AI diagnostic tools as universal public health infrastructure — not as a premium product. High ROI in every scenario. The difference between B and C may hinge on how broadly diagnostics are deployed.</td>
      </tr>
      <tr>
        <td class="p-code">R3</td>
        <td><span class="p-name">Aging-as-Disease Regulatory Reclassification</span></td>
        <td>Push FDA, EMA, and national regulators to formally recognize aging as a disease, enabling aging trial endpoints. Unlocks entire drug development pipeline. Enables progress in all scientific outcome scenarios.</td>
      </tr>
      <tr>
        <td class="p-code">R4</td>
        <td><span class="p-name">Public Funding for Fundamental Aging Research</span></td>
        <td>Protect root-cause aging research from market capture. NIH NIA budget, ARPA-H longevity programs. The floor without which nothing else works — basic science generates all downstream options.</td>
      </tr>
      <tr class="tier-row">
        <td colspan="3"><span class="tier-badge tier-hedging">Hedging — Protect Against Downside</span></td>
      </tr>
      <tr>
        <td class="p-code">H1</td>
        <td><span class="p-name">Longevity Equity Mandate</span></td>
        <td>Enact equity mandate before 2035 — the window is closing. Writing it after the first therapy is approved means writing against entrenched opposition. Blocks the A/D access failure modes.</td>
      </tr>
      <tr>
        <td class="p-code">H2</td>
        <td><span class="p-name">Open Clinical Trial Infrastructure</span></td>
        <td>Build shared clinical trial infrastructure that prevents consolidation of trial capacity in private hands. Ensures research pipeline remains accessible to public and academic institutions.</td>
      </tr>
      <tr>
        <td class="p-code">H3</td>
        <td><span class="p-name">Longevity Social Contract Redesign</span></td>
        <td>Pension reform, retirement redesign, multi-generational workplace policy. Necessary in Scenario B; critical in C; protective in A and D. Social institutions need a decade of lead time.</td>
      </tr>
      <tr>
        <td class="p-code">H4</td>
        <td><span class="p-name">Consumer Protection Framework for Longevity Claims</span></td>
        <td>Regulatory framework distinguishing validated interventions from expensive placebos. Critical in Scenario D prevention; provides baseline protection in all scenarios.</td>
      </tr>
      <tr class="tier-row">
        <td colspan="3"><span class="tier-badge tier-shaping">Shaping — Influence Which Future Arrives</span></td>
      </tr>
      <tr>
        <td class="p-code">S1</td>
        <td><span class="p-name">Open Science Commitment</span></td>
        <td>Every paper, every dataset, every protocol published open-access. The simplest available lever for shifting from A/D to B/C. Succeeds or shapes in all four futures.</td>
      </tr>
      <tr>
        <td class="p-code">S2</td>
        <td><span class="p-name">Longevity Equity as Political Platform</span></td>
        <td>Build longevity equity into electoral platforms before the first therapy approval. The "Blocked Generation" is a potential political constituency of hundreds of millions. Shape the political environment in advance.</td>
      </tr>
      <tr>
        <td class="p-code">S3</td>
        <td><span class="p-name">Demonstrate Universal Access Model</span></td>
        <td>One nation demonstrates that a longevity protocol can be delivered at universal scale. A proof-of-concept nation changes the political calculus globally. Shapes toward C from B.</td>
      </tr>
      <tr>
        <td class="p-code">S4</td>
        <td><span class="p-name">Redirect Capital to Fundamental Research</span></td>
        <td>Actively redirect capital from protocol optimization products toward root-cause research. Counter the Scenario D capital misallocation dynamic before it locks in.</td>
      </tr>
      <tr class="tier-row">
        <td colspan="3"><span class="tier-badge tier-adaptive">Adaptive — Prepare Now, Trigger Later</span></td>
      </tr>
      <tr>
        <td class="p-code">A1</td>
        <td><span class="p-name">Compulsory Licensing Campaign</span></td>
        <td>Prepare legal and political framework now; trigger if Scenario A confirms. The HIV precedent: compulsory licensing broke pharmaceutical monopolies on ARVs. The same mechanism applies to longevity.</td>
      </tr>
      <tr>
        <td class="p-code">A2</td>
        <td><span class="p-name">Meaning &amp; Purpose Infrastructure</span></td>
        <td>Prepare social infrastructure for extended life meaning — philosophical, spiritual, community-based — if Scenario C arrives. Technology will outpace institutional frameworks without deliberate preparation.</td>
      </tr>
      <tr>
        <td class="p-code">A3</td>
        <td><span class="p-name">Fundamental Research Emergency Program</span></td>
        <td>A pre-committed emergency research mobilization if Scenario D confirms. Reverse the capital misallocation with public funding surge. Requires political preparation now to be deployable quickly.</td>
      </tr>
      <tr>
        <td class="p-code">A4</td>
        <td><span class="p-name">Access Litigation</span></td>
        <td>If Scenario A entrenches, prepare human rights-based litigation frameworks for access to longevity therapies. Establish legal precedent before the first therapy approval creates path dependency.</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- ══════════════════════════════════════════
     SECTION 9: FINAL SYNTHESIS
══════════════════════════════════════════ -->
<div class="page-break">
  <div class="section-header">
    <span class="section-number">Section 09</span>
    <h2 class="section-title">Final Synthesis &amp; Recommendations</h2>
  </div>

  <div class="synthesis-lead">
    "The biology of longevity is a scientific question.<br>The future of longevity is a political and ethical choice."
  </div>

  <h3 style="font-family:system-ui,sans-serif;font-size:10.5pt;font-weight:700;margin-bottom:3mm;color:#1a1a2e;letter-spacing:0.02em;text-transform:uppercase;">5 Unconditional Actions — No Regrets Regardless of Scenario</h3>

  <div class="unconditional-grid">
    <div class="uc-item">
      <div class="uc-num">1</div>
      <div class="uc-content">
        <span class="uc-title">Push for aging-as-disease reclassification</span>
        <div class="uc-body">Enables progress in all science outcomes. The most tractable regulatory lever available. Every drug development pathway downstream of aging biology depends on this designation.</div>
      </div>
    </div>
    <div class="uc-item">
      <div class="uc-num">2</div>
      <div class="uc-content">
        <span class="uc-title">Fund open-source biology infrastructure</span>
        <div class="uc-body">Succeeds or shapes in all four futures. The structural difference between A and C is not science — it is whether science is owned or shared. Open-source biology is the lever.</div>
      </div>
    </div>
    <div class="uc-item">
      <div class="uc-num">3</div>
      <div class="uc-content">
        <span class="uc-title">Deploy AI diagnostics universally</span>
        <div class="uc-body">High return on investment in every scenario. Universally deployed AI diagnostics lift the baseline for billions — and narrow the access gap even if therapies remain stratified.</div>
      </div>
    </div>
    <div class="uc-item">
      <div class="uc-num">4</div>
      <div class="uc-content">
        <span class="uc-title">Protect fundamental aging research from market capture</span>
        <div class="uc-body">The floor without which nothing else works. Basic science — not protocol optimization — generates all downstream options. Without public protection, Scenario D becomes the attractor.</div>
      </div>
    </div>
    <div class="uc-item">
      <div class="uc-num">5</div>
      <div class="uc-content">
        <span class="uc-title">Optimize your biology with behavioral tools</span>
        <div class="uc-body">Perfect robustness: available now, free, succeeds in all four futures. Sleep, metabolic health, strength training, and stress management are the evidence base. Start now, regardless of which scenario arrives.</div>
      </div>
    </div>
  </div>

  <div class="window-box">
    <span class="wb-title">THE SHAPING WINDOW: 2026–2035</span>
    <div class="wb-body">The equity mandate must be written into law before the first therapy is approved. Writing it after is writing it against entrenched opposition — the same opposition that delayed HIV drug access for 15 years. The window is measured in years. After 2035, trajectories lock and the cost of changing direction increases by an order of magnitude. The decisions made in this decade will determine which of the four scenarios becomes the attractor state for the rest of the century.</div>
  </div>

  <div class="signal-alert-box">
    <span class="sa-title">The Most Important Signal — Set the Alert Now</span>
    <div class="sa-body">
      <strong>The licensing decision on the first validated epigenetic reprogramming therapy</strong> will do more to determine which scenario emerges than any other single event in the 2026–2056 period. <strong>Open-access licensing = Scenario C or B.</strong> <strong>Exclusive licensing = Scenario A or D.</strong> Monitor USPTO, EPO, WHO, and FDA simultaneously. When the first validated therapy moves toward approval, the licensing model will be decided in a compressed window. Be ready to act.
    </div>
  </div>
</div>

</body>
</html>`;

async function generateReport() {
  console.log('Launching Puppeteer...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();

    console.log('Setting HTML content...');
    await page.setContent(html, { waitUntil: 'networkidle0' });

    console.log(`Exporting PDF to: ${OUTPUT_PATH}`);
    await page.pdf({
      path: OUTPUT_PATH,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: false,
      preferCSSPageSize: true,
    });

    console.log('PDF generated successfully.');
    console.log(`Output: ${OUTPUT_PATH}`);
  } finally {
    await browser.close();
    console.log('Browser closed.');
  }
}

generateReport().catch((err) => {
  console.error('Error generating report:', err);
  process.exit(1);
});
