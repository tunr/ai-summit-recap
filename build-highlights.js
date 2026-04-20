#!/usr/bin/env node

/**
 * Build script: generates HTML highlight blocks from markdown source files.
 *
 * Usage: node build-highlights.js
 *
 * Reads 02-highlights/*.md files and injects the generated HTML into index.html.
 * Each <ul class="highlights-list" data-src="filename"> in index.html is matched
 * to the corresponding markdown file and its contents are replaced.
 */

const fs = require('fs');
const path = require('path');

const HIGHLIGHTS_DIR = path.join(__dirname, '02-highlights');
const INDEX_PATH = path.join(__dirname, 'index.html');

function parseMarkdown(content) {
  const lines = content.split('\n');
  const highlights = [];
  let current = null;

  for (const line of lines) {
    // Skip metadata lines
    if (line.startsWith('#') || line.startsWith('**Speaker:') || line.startsWith('**Talk:') || line.startsWith('**Note:') || line.startsWith('---') || line.trim() === '') {
      continue;
    }

    // New highlight item: starts with "- **"
    const itemMatch = line.match(/^- \*\*(.+?)\*\*\s*(.*)?$/);
    if (itemMatch) {
      current = {
        lead: itemMatch[1],
        body: (itemMatch[2] || '').trim(),
        subItems: []
      };
      highlights.push(current);
      continue;
    }

    // Sub-list item: indented numbered line
    const subMatch = line.match(/^\s+\d+\.\s+(.+)$/);
    if (subMatch && current) {
      current.subItems.push(subMatch[1]);
      continue;
    }
  }

  return highlights;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateHtml(highlights, indent) {
  const pad = ' '.repeat(indent);
  const lines = [];

  for (const item of highlights) {
    lines.push(`${pad}<li>`);
    lines.push(`${pad}    <strong class="highlight-lead">${escapeHtml(item.lead)}</strong>`);

    if (item.body) {
      lines.push(`${pad}    <span class="highlight-body">${escapeHtml(item.body)}</span>`);
    }

    if (item.subItems.length > 0) {
      lines.push(`${pad}    <ol class="highlight-sublist">`);
      for (const sub of item.subItems) {
        lines.push(`${pad}        <li>${escapeHtml(sub)}</li>`);
      }
      lines.push(`${pad}    </ol>`);
    }

    lines.push(`${pad}</li>`);
  }

  return lines.join('\n');
}

// Read index.html
let html = fs.readFileSync(INDEX_PATH, 'utf-8');

// Find all highlights-list elements with data-src attributes
const pattern = /(<ul class="highlights-list" data-src="([^"]+)">)([\s\S]*?)(<\/ul>)/g;

let match;
let replacements = 0;

while ((match = pattern.exec(html)) !== null) {
  const openTag = match[1];
  const srcName = match[2];
  const closeTag = match[4];

  const mdPath = path.join(HIGHLIGHTS_DIR, srcName + '.md');

  if (!fs.existsSync(mdPath)) {
    console.error(`Warning: markdown file not found: ${mdPath}`);
    continue;
  }

  const mdContent = fs.readFileSync(mdPath, 'utf-8');
  const highlights = parseMarkdown(mdContent);

  if (highlights.length === 0) {
    console.error(`Warning: no highlights parsed from ${srcName}.md`);
    continue;
  }

  // Detect indentation from the opening tag position
  const beforeTag = html.substring(0, match.index);
  const lastNewline = beforeTag.lastIndexOf('\n');
  const currentLineIndent = beforeTag.substring(lastNewline + 1).match(/^(\s*)/)[1].length;
  const contentIndent = currentLineIndent + 4;

  const newContent = '\n' + generateHtml(highlights, contentIndent) + '\n' + ' '.repeat(currentLineIndent);

  html = html.replace(openTag + match[3] + closeTag, openTag + newContent + closeTag);
  replacements++;

  console.log(`  ${srcName}: ${highlights.length} highlights`);
}

if (replacements === 0) {
  console.error('No highlights-list elements with data-src attributes found in index.html.');
  console.error('Make sure <ul class="highlights-list" data-src="..."> elements exist.');
  process.exit(1);
}

fs.writeFileSync(INDEX_PATH, html, 'utf-8');
console.log(`\nDone. Updated ${replacements} highlight sections in index.html.`);
