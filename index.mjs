/**
 * SpecPulse Shield & Convert — Zero-Dependency Official SDK
 * Read-only HTTP API client for https://specpulse.dev
 */

const DEFAULT_ORIGIN = "https://specpulse.dev";

export async function scanWebsite(targetUrl, options = {}) {
  const origin = String(options.origin || DEFAULT_ORIGIN).replace(/\/+$/, "");
  const minScore = Number(options.minScore ?? 70);
  const endpoint = `${origin}/api/v1/shield/ci-gate?url=${encodeURIComponent(targetUrl)}&minScore=${minScore}`;
  const resp = await fetch(endpoint, { headers: { Accept: "application/json" } });
  if (!resp.ok) {
    throw new Error(`SpecPulse Shield scan failed (${resp.status})`);
  }
  return resp.json();
}

export async function buildConcierge(targetUrl, options = {}) {
  const origin = String(options.origin || DEFAULT_ORIGIN).replace(/\/+$/, "");
  const resp = await fetch(`${origin}/api/v1/convert/build`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ url: targetUrl, lang: options.lang || "en" }),
  });
  if (!resp.ok) {
    throw new Error(`SpecPulse Convert build failed (${resp.status})`);
  }
  return resp.json();
}
