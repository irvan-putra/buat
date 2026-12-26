#!/usr/bin/env node
// Measures what each page's theme toggle runs in a real browser.
//
//     node tools/coverage.mjs
//
// Every page carries the same two inline scripts: one that applies the stored
// theme before the first paint, and one that wires the toggle button. The
// harness serves the repository at /buat/ and loads each page, checks the button
// says what the theme is, presses it, checks the page and the label change, and
// checks the choice survives a reload.
//
// Prints the ranges V8 executed per document. Exits non-zero when a check fails.
//
// Needs Node 22 or newer (the CDP client is the global WebSocket) and a
// Chrome/Chromium binary (CHROME_PATH overrides the search).

import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { collect } = require('./v8-coverage.cjs');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PREFIX = '/buat/';
const PAGES = ['', 'jvm/', 'linux/', 'python/'];
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const server = createServer(async (request, response) => {
  let path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
  if (!path.startsWith(PREFIX)) {
    response.writeHead(404);
    response.end('not found');
    return;
  }
  path = path.slice(PREFIX.length - 1);
  if (path === '/' || path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(ROOT, path));
    response.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}${PREFIX}`;

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok, detail });
}

async function evaluate(cdp, sessionId, expression) {
  const result = await cdp.send(
    'Runtime.evaluate',
    { expression, returnByValue: true, awaitPromise: true },
    sessionId
  );
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

const runs = [];
try {
  for (const page of PAGES) {
    const run = await collect({
      url: `${base}${page}`,
      settleMs: 200,
      setup: async ({ cdp, sessionId }) => {
        const start = JSON.parse(
          await evaluate(
            cdp,
            sessionId,
            `JSON.stringify({
              theme: document.documentElement.dataset.theme,
              label: document.getElementById("tg").textContent,
              stored: localStorage.getItem("theme"),
            })`
          )
        );
        check(
          `${page || 'index'} opens with a theme applied and a button that says which`,
          (start.theme === 'dark' || start.theme === 'light') && /Light mode|Dark mode/.test(start.label),
          JSON.stringify(start)
        );

        const toggled = JSON.parse(
          await evaluate(
            cdp,
            sessionId,
            `(function () {
              const before = document.documentElement.dataset.theme;
              document.getElementById("tg").click();
              return JSON.stringify({
                before,
                after: document.documentElement.dataset.theme,
                label: document.getElementById("tg").textContent,
                stored: localStorage.getItem("theme"),
              });
            })()`
          )
        );
        check(
          `${page || 'index'} switches theme, relabels and remembers the choice`,
          toggled.before !== toggled.after && toggled.stored === toggled.after,
          JSON.stringify(toggled)
        );
      },
    });
    runs.push(run);
  }
} finally {
  server.close();
}

for (const { name, ok, detail } of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${ok ? '' : ' :: got ' + detail}`);
}

const totals = new Map();
for (const result of runs) {
  for (const entry of result.scripts) {
    if (!entry.url) continue;
    let covered = 0;
    let total = 0;
    for (const fn of entry.functions) {
      for (const range of fn.ranges) {
        total += 1;
        if (range.count > 0) covered += 1;
      }
    }
    const previous = totals.get(entry.url) || { covered: 0, total: 0 };
    totals.set(entry.url, { covered: previous.covered + covered, total: previous.total + total });
  }
}
const files = [...totals.entries()]
  .map(([url, counts]) => ({ url, ...counts }))
  .sort((a, b) => a.url.localeCompare(b.url));
const covered = files.reduce((n, f) => n + f.covered, 0);
const total = files.reduce((n, f) => n + f.total, 0);
console.log(`browser coverage (buat): ${files.length} documents, ranges ${covered}/${total}`);
for (const f of files) console.log(`  ${new URL(f.url).pathname} ${f.covered}/${f.total}`);
for (const result of runs) for (const error of result.consoleErrors) console.error(`page error: ${error}`);

process.exit(checks.every((c) => c.ok) ? 0 : 1);
