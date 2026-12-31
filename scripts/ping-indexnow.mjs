#!/usr/bin/env node
/**
 * IndexNow Instant Indexing Script for SKYNODES UAV
 * Pings api.indexnow.org with all canonical URLs from live sitemap.xml.
 */
const HOST = 'www.skynodesuav.in';
const KEY = 'e8a4c2f9b1d740a693e582c1f7b4a902';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function run() {
  console.log(`[IndexNow] Fetching ${SITEMAP_URL}...`);
  const smRes = await fetch(SITEMAP_URL);
  if (!smRes.ok) throw new Error(`Failed to fetch sitemap: ${smRes.status}`);
  const xml = await smRes.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].trim());
  console.log(`[IndexNow] Found ${urls.length} URLs in sitemap.xml`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`[IndexNow] Response HTTP ${res.status} ${res.statusText}`);
  const body = await res.text();
  if (body) console.log('[IndexNow] Body:', body);
}

run().catch(err => {
  console.error('[IndexNow] Error:', err);
  process.exit(1);
});
