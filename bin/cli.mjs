#!/usr/bin/env node
/**
 * SpecPulse Official Zero-Dependency CLI (v11.5.1)
 * Commands:
 *   specpulse-shield scan <url> [--min-score=70] [--json]
 *   specpulse-shield convert <url> [--json]
 */

import { scanWebsite, buildConcierge } from "../index.mjs";

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log(`SpecPulse Official CLI v11.5.1
Usage:
  specpulse-shield scan <https://yourdomain.com> [--min-score=70] [--json]
  specpulse-shield convert <https://yourdomain.com> [--json]

Verify security & source transparency: https://specpulse.dev/security`);
  process.exit(0);
}

const cmd = args[0] === "convert" ? "convert" : "scan";
const rawTarget = args.find((a) => !a.startsWith("--") && a !== "scan" && a !== "convert");
const asJson = args.includes("--json");
const minArg = args.find((a) => a.startsWith("--min-score="));
const minScore = minArg ? Number(minArg.split("=")[1]) : 70;

if (!rawTarget) {
  console.error("Error: Please specify a website URL (e.g. specpulse-shield scan https://example.com)");
  process.exit(1);
}

if (cmd === "convert") {
  const out = await buildConcierge(rawTarget);
  if (asJson) {
    console.log(JSON.stringify(out, null, 2));
  } else {
    console.log(`Concierge Ready: ${out.siteName} (${out.pagesIndexedCount} pages indexed)`);
    console.log(`Live Preview: https://specpulse.dev/convert/${out.slug}`);
  }
  process.exit(0);
}

const res = await scanWebsite(rawTarget, { minScore });
if (asJson) {
  console.log(JSON.stringify(res, null, 2));
} else {
  console.log(`Score: ${res.score}/100 (${res.grade}) · Pages Checked: ${res.pagesScannedCount}`);
  console.log(`Portal: ${res.trustPortalUrl}`);
}
if (!res.passed) {
  console.error(`Gate failed: score ${res.score} < minScore ${minScore}`);
  process.exit(1);
}
