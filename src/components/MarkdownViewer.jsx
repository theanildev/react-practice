import React from 'react';

/**
 * Renders inline markdown (**bold**, `code`) safely as React elements
 * without using dangerouslySetInnerHTML.
 */
function renderInline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="rp-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

/**
 * Lightweight, safe Markdown viewer designed for Question.md files.
 */
export default function MarkdownViewer({ content }) {
  if (!content) {
    return <p className="rp-muted">No Question.md content available.</p>;
  }

  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push(
        <pre key={`code-${i}`} className="rp-code-block" data-lang={lang || 'text'}>
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i += 1;
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      blocks.push(<h3 key={`h3-${i}`}>{renderInline(line.slice(4))}</h3>);
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(<h2 key={`h2-${i}`}>{renderInline(line.slice(3))}</h2>);
      i += 1;
      continue;
    }
    if (line.startsWith('# ')) {
      blocks.push(<h1 key={`h1-${i}`}>{renderInline(line.slice(2))}</h1>);
      i += 1;
      continue;
    }

    // Unordered list items
    if (/^[-*]\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="rp-md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list items
    if (/^\d+\.\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="rp-md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Markdown table
    if (line.trim().startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim())) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2; // Skip header and separator lines
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div key={`tbl-${i}`} className="rp-table-wrap">
          <table className="rp-table">
            <thead>
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx}>{renderInline(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {r.map((cell, cIdx) => (
                    <td key={cIdx}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      blocks.push(
        <blockquote key={`bq-${i}`} className="rp-blockquote">
          {renderInline(line.trim().slice(2))}
        </blockquote>
      );
      i += 1;
      continue;
    }

    // Paragraph
    blocks.push(<p key={`p-${i}`}>{renderInline(line)}</p>);
    i += 1;
  }

  return <div className="rp-markdown">{blocks}</div>;
}
