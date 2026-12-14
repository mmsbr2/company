#!/usr/bin/env node
// Screenshots a sample site for the home page cards (public/home/*-desktop.webp
// and *-phone.webp), cropped below the "sample" bar.
//
//   node scripts/sample-shot.mjs <url> <out.png> <desktop|phone|full>
//
// desktop: 1200x757 viewport at 1x, saved as 1200x717
// phone:   390x844 viewport at 4/3x, saved as 520x1072
// full:    whole page at 1200 wide, for review only
//
// Needs Chromium (CHROME=/path/to/chrome to override) and Node 22+ for the
// built-in WebSocket. Run against `npm run preview` or `npm run dev`, then
// convert with: magick out.png -quality 82 public/home/<name>-desktop.webp
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, mode = 'desktop'] = process.argv.slice(2);
if (!url || !out) {
  console.error('usage: sample-shot.mjs <url> <out.png> <desktop|phone|full>');
  process.exit(1);
}

const modes = {
  desktop: { width: 1200, height: 757, dpr: 1, mobile: false, shotHeight: 717 },
  phone: { width: 390, height: 844, dpr: 4 / 3, mobile: true, shotHeight: 804 },
  full: { width: 1200, height: 757, dpr: 1, mobile: false, shotHeight: null },
};
const m = modes[mode];
if (!m) throw new Error(`unknown mode ${mode}`);

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(
  process.env.CHROME ?? 'chromium',
  ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shot-'))}`, 'about:blank'],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    target = list.find((t) => t.type === 'page');
  } catch {}
}
if (!target) throw new Error('Chromium did not start');

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (msg) => (msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });

try {
  await send('Emulation.setDeviceMetricsOverride', {
    width: m.width,
    height: m.height,
    deviceScaleFactor: m.dpr,
    mobile: m.mobile,
  });
  // Screenshots show the settled page, not the first frame of an entrance animation.
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.enable');
  await send('Page.navigate', { url });
  await sleep(3000);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
  // Hide Astro's dev toolbar when shooting the dev server.
  await send('Runtime.evaluate', { expression: "document.querySelector('astro-dev-toolbar')?.remove()" });
  const measure = async (expression) => (await send('Runtime.evaluate', { expression })).result.value;
  // One extra pixel: at 4/3x the bar's bottom edge is anti-aliased into the next row.
  const bar = Math.ceil(await measure("document.querySelector('.sample-bar')?.getBoundingClientRect().bottom ?? 0")) + 1;
  const height = m.shotHeight ?? (await measure('document.documentElement.scrollHeight')) - bar;
  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: bar, width: m.width, height, scale: 1 },
  });
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(`${out}: ${Math.round(m.width * m.dpr)}x${Math.round(height * m.dpr)}`);
} finally {
  ws.close();
  chrome.kill();
}
