import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

// Provide lightweight browser globals so components that read window/localStorage
// inside initial render can be smoke-tested cleanly in Node.
const memoryStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => (memoryStorage.has(k) ? memoryStorage.get(k) : null),
  setItem: (k, v) => memoryStorage.set(k, String(v)),
  removeItem: (k) => memoryStorage.delete(k),
  clear: () => memoryStorage.clear(),
};
if (!globalThis.window) {
  globalThis.window = {
    innerWidth: 1280,
    innerHeight: 720,
    location: { href: 'http://localhost:5173/', origin: 'http://localhost:5173' },
    localStorage: globalThis.localStorage,
    addEventListener: () => {},
    removeEventListener: () => {},
    matchMedia: (query) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
    }),
  };
}
if (!globalThis.document) {
  globalThis.document = {
    title: 'React Practice Lab',
    querySelector: () => null,
    createElement: () => ({ style: {}, setAttribute: () => {}, select: () => {} }),
    body: { appendChild: () => {}, removeChild: () => {} },
    execCommand: () => true,
  };
}

function collectSolutions(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && /^\d\d_/.test(entry.name)) {
      const topicDir = path.join(dir, entry.name);
      for (const q of fs.readdirSync(topicDir, { withFileTypes: true })) {
        if (q.isDirectory()) {
          const sol = path.join(topicDir, q.name, 'Solution.jsx');
          if (fs.existsSync(sol)) results.push(sol);
        }
      }
    }
  }
  return results.sort();
}

const server = await createServer({
  root: ROOT,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
});

const solutions = collectSolutions(SRC);
const failures = [];
let passed = 0;

try {
  for (const solPath of solutions) {
    const rel = path.relative(ROOT, solPath).replace(/\\/g, '/');
    try {
      const mod = await server.ssrLoadModule('/' + rel);
      const Component = mod.default;
      if (typeof Component !== 'function') {
        throw new Error('Default export is not a React component function');
      }
      const html = ReactDOMServer.renderToString(React.createElement(Component));
      if (!html || html.trim().length === 0) {
        throw new Error('Component rendered empty HTML');
      }
      passed += 1;
    } catch (err) {
      failures.push({ rel, message: err?.message || String(err) });
    }
  }
} finally {
  await server.close();
}

console.log(`\n=== SSR Render Smoke Test ===`);
console.log(`Passed: ${passed} / ${solutions.length}`);
if (failures.length > 0) {
  console.error(`Failed (${failures.length}):`);
  for (const f of failures) {
    console.error(`  [FAIL] ${f.rel}: ${f.message}`);
  }
  process.exit(1);
}
console.log('ALL SOLUTIONS RENDERED CLEANLY!');
