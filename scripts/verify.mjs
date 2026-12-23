import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

const EXPECTED_TOPICS = [
  '01_JSX',
  '02_Props',
  '03_UseState',
  '04_UseEffect',
  '05_Event_Handling',
  '06_Conditional_Rendering',
  '07_List_Rendering',
  '08_Forms_Validation',
  '09_API_Fetching',
  '10_React_Router',
  '11_Context_API',
  '12_Redux_Toolkit',
  '13_Custom_Hooks',
  '14_JavaScript',
  '15_Important_Projects',
];

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const allowedPackages = new Set([
  ...Object.keys(pkg.dependencies || {}),
  ...Object.keys(pkg.devDependencies || {}),
]);

const errors = [];
const warnings = [];
let totalQuestions = 0;
let totalFilesChecked = 0;
const difficultyCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
const topicCounts = {};

function resolveRelativeImport(fromFile, spec) {
  const base = path.resolve(path.dirname(fromFile), spec);
  const candidates = [
    base,
    `${base}.js`,
    `${base}.jsx`,
    `${base}.json`,
    `${base}.css`,
    path.join(base, 'index.js'),
    path.join(base, 'index.jsx'),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

function scanCodeFile(filePath) {
  totalFilesChecked += 1;
  const code = fs.readFileSync(filePath, 'utf8');
  const rel = path.relative(ROOT, filePath);

  // Check static imports
  const importRegex = /(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g;
  let match;
  while ((match = importRegex.exec(code)) !== null) {
    const spec = match[1];
    if (spec.startsWith('.')) {
      if (!resolveRelativeImport(filePath, spec)) {
        errors.push(`Broken relative import in ${rel}: "${spec}"`);
      }
    } else if (!spec.startsWith('node:')) {
      // Extract package name (handle scoped packages like @reduxjs/toolkit)
      const pkgName = spec.startsWith('@')
        ? spec.split('/').slice(0, 2).join('/')
        : spec.split('/')[0];
      if (!allowedPackages.has(pkgName)) {
        errors.push(`Unlisted dependency imported in ${rel}: "${pkgName}" (from "${spec}")`);
      }
    }
  }

  // Isolation & safety checks inside topic question folders
  const isInsideTopic = /^\d\d_/.test(path.relative(SRC, filePath));
  if (isInsideTopic) {
    if (/\b(BrowserRouter|HashRouter)\b/.test(code)) {
      errors.push(`Isolation violation in ${rel}: use MemoryRouter instead of BrowserRouter/HashRouter`);
    }
    if (/dangerouslySetInnerHTML\s*=/.test(code)) {
      errors.push(`Security check failed in ${rel}: dangerouslySetInnerHTML prop is not allowed`);
    }
  }

  // Basic accidental secret pattern check
  if (/(sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}|AIza[0-9A-Za-z_-]{30,})/.test(code)) {
    errors.push(`Possible secret/token pattern detected in ${rel}`);
  }
}

for (const topic of EXPECTED_TOPICS) {
  const topicDir = path.join(SRC, topic);
  if (!fs.existsSync(topicDir)) {
    errors.push(`Missing required topic folder: src/${topic}`);
    continue;
  }

  const subfolders = fs
    .readdirSync(topicDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  topicCounts[topic] = subfolders.length;

  for (const folder of subfolders) {
    totalQuestions += 1;
    const qDir = path.join(topicDir, folder);
    const mdPath = path.join(qDir, 'Question.md');
    const solPath = path.join(qDir, 'Solution.jsx');

    if (!fs.existsSync(mdPath)) {
      errors.push(`Missing Question.md in src/${topic}/${folder}`);
    } else {
      const md = fs.readFileSync(mdPath, 'utf8');
      const diffMatch = md.match(/\*\*Difficulty:\*\*\s*(Beginner|Intermediate|Advanced)/i);
      if (!diffMatch) {
        warnings.push(`Missing Difficulty metadata in src/${topic}/${folder}/Question.md`);
      } else {
        const key =
          diffMatch[1].charAt(0).toUpperCase() + diffMatch[1].slice(1).toLowerCase();
        difficultyCounts[key] += 1;
      }
      if (!/##\s*Problem Statement/i.test(md)) {
        warnings.push(`Missing "## Problem Statement" in src/${topic}/${folder}/Question.md`);
      }
    }

    if (!fs.existsSync(solPath)) {
      errors.push(`Missing Solution.jsx in src/${topic}/${folder}`);
    } else {
      const sol = fs.readFileSync(solPath, 'utf8');
      if (!/export\s+default\b/.test(sol)) {
        errors.push(`Missing default export in src/${topic}/${folder}/Solution.jsx`);
      }
    }

    const entries = fs.readdirSync(qDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && /\.(jsx?|mjs)$/.test(entry.name)) {
        scanCodeFile(path.join(qDir, entry.name));
      }
    }
  }
}

// Scan dashboard core files too
for (const coreFile of [
  'src/main.jsx',
  'src/App.jsx',
  'src/components/ErrorBoundary.jsx',
  'src/components/MarkdownViewer.jsx',
  'src/utils/questionLoader.js',
]) {
  const full = path.join(ROOT, coreFile);
  if (fs.existsSync(full)) scanCodeFile(full);
}

if (totalQuestions < 100) {
  errors.push(`Expected at least 100 questions, found ${totalQuestions}`);
}

console.log('\n=== React Practice Repository Verification ===');
console.log(`Topics found: ${Object.keys(topicCounts).length} / ${EXPECTED_TOPICS.length}`);
console.log(`Total questions: ${totalQuestions}`);
console.log(`Difficulty breakdown:`, difficultyCounts);
console.log(`JS/JSX files checked: ${totalFilesChecked}`);
console.log('\nQuestions per topic:');
for (const [topic, count] of Object.entries(topicCounts)) {
  console.log(`  - ${topic}: ${count}`);
}

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  [WARN] ${w}`);
}

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  [ERROR] ${e}`);
  process.exit(1);
}

console.log('\nALL STATIC CHECKS PASSED!');
