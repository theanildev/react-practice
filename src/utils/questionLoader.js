/**
 * Auto-discovers all practice questions using Vite's import.meta.glob.
 *
 * Every question lives in:
 *   src/<topicFolder>/<questionFolder>/Question.md
 *   src/<topicFolder>/<questionFolder>/Solution.jsx
 *   (plus any optional helper components in the same folder)
 *
 * Question.md files are loaded eagerly for instant search and difficulty badges,
 * while Solution.jsx components are lazy-loaded on demand so every example
 * stays isolated and fast.
 */

const solutionLoaders = import.meta.glob('../[0-9][0-9]_*/**/Solution.jsx');
const questionMdMap = import.meta.glob('../[0-9][0-9]_*/**/Question.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const sourceFileLoaders = import.meta.glob(
  ['../[0-9][0-9]_*/**/*.jsx', '../[0-9][0-9]_*/**/*.js'],
  {
    query: '?raw',
    import: 'default',
  }
);

function formatLabel(folderName) {
  return folderName
    .replace(/^\d+_/, '')
    .replace(/_/g, ' ')
    .replace(/\bRTK\b/g, 'RTK')
    .replace(/\bJSX\b/g, 'JSX')
    .replace(/\bAPI\b/g, 'API')
    .replace(/\bCRUD\b/g, 'CRUD')
    .replace(/\bDOM\b/g, 'DOM')
    .replace(/\bi18n\b/g, 'i18n');
}

export function extractDifficulty(markdown) {
  if (!markdown) return 'Beginner';
  const match = markdown.match(/\*\*Difficulty:\*\*\s*(Beginner|Intermediate|Advanced)/i);
  if (!match) return 'Beginner';
  const val = match[1].toLowerCase();
  return val.charAt(0).toUpperCase() + val.slice(1);
}

export function extractSummary(markdown) {
  if (!markdown) return '';
  const match = markdown.match(/##\s*Problem Statement\s*\n+([^\n]+)/i);
  return match ? match[1].trim() : '';
}

export function buildQuestionCatalog() {
  const byId = new Map();

  for (const path of Object.keys(solutionLoaders)) {
    const match = path.match(/^\.\.\/([^/]+)\/([^/]+)\/Solution\.jsx$/);
    if (!match) continue;

    const [, topicFolder, questionFolder] = match;
    const id = `${topicFolder}/${questionFolder}`;
    const mdPath = `../${topicFolder}/${questionFolder}/Question.md`;
    const markdown = questionMdMap[mdPath] || '';

    byId.set(id, {
      id,
      topicFolder,
      topicTitle: formatLabel(topicFolder),
      topicOrder: parseInt(topicFolder.slice(0, 2), 10) || 0,
      questionFolder,
      title: formatLabel(questionFolder),
      questionOrder: parseInt(questionFolder.slice(0, 2), 10) || 0,
      difficulty: extractDifficulty(markdown),
      summary: extractSummary(markdown),
      markdown,
      loadSolution: solutionLoaders[path],
      sourceFiles: [],
    });
  }

  for (const path of Object.keys(sourceFileLoaders)) {
    const match = path.match(/^\.\.\/([^/]+)\/([^/]+)\/(.+)$/);
    if (!match) continue;
    const [, topicFolder, questionFolder, fileName] = match;
    const entry = byId.get(`${topicFolder}/${questionFolder}`);
    if (entry) {
      entry.sourceFiles.push({
        fileName,
        loadSource: sourceFileLoaders[path],
      });
    }
  }

  const questions = Array.from(byId.values()).sort((a, b) => {
    if (a.topicOrder !== b.topicOrder) return a.topicOrder - b.topicOrder;
    return a.questionOrder - b.questionOrder;
  });

  for (const q of questions) {
    q.sourceFiles.sort((a, b) => {
      if (a.fileName === 'Solution.jsx') return -1;
      if (b.fileName === 'Solution.jsx') return 1;
      return a.fileName.localeCompare(b.fileName);
    });
  }

  const topicMap = new Map();
  for (const q of questions) {
    if (!topicMap.has(q.topicFolder)) {
      topicMap.set(q.topicFolder, {
        folder: q.topicFolder,
        title: q.topicTitle,
        order: q.topicOrder,
        questions: [],
      });
    }
    topicMap.get(q.topicFolder).questions.push(q);
  }

  return {
    questions,
    topics: Array.from(topicMap.values()).sort((a, b) => a.order - b.order),
  };
}
