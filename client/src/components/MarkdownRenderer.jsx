import { useMemo } from 'react';

export function slugifyHeading(text = '') {
  return text
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

function formatInline(text = '') {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

export function markdownToHtml(content = '') {
  if (!content) return '';
  if (/^\s*<(h[1-6]|p|div|ul|ol|blockquote)/i.test(content)) {
    return content;
  }

  const lines = content.split(/\r?\n/);
  const out = [];
  let listType = null;

  const closeList = () => {
    if (listType) {
      out.push(listType === 'ul' ? '</ul>' : '</ol>');
      listType = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }

    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      closeList();
      const text = h2Match[1].trim();
      out.push(`<h2 id="${slugifyHeading(text)}">${formatInline(text)}</h2>`);
      continue;
    }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      closeList();
      const text = h3Match[1].trim();
      out.push(`<h3 id="${slugifyHeading(text)}">${formatInline(text)}</h3>`);
      continue;
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (listType !== 'ul') {
        closeList();
        out.push('<ul>');
        listType = 'ul';
      }
      out.push(`<li>${formatInline(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (listType !== 'ol') {
        closeList();
        out.push('<ol>');
        listType = 'ol';
      }
      out.push(`<li>${formatInline(olMatch[1])}</li>`);
      continue;
    }

    const quoteMatch = line.match(/^>\s+(.+)$/);
    if (quoteMatch) {
      closeList();
      out.push(`<blockquote>${formatInline(quoteMatch[1])}</blockquote>`);
      continue;
    }

    closeList();
    out.push(`<p>${formatInline(line)}</p>`);
  }

  closeList();
  return out.join('\n');
}

export function extractHeadings(content = '') {
  if (!content) return [];
  const headings = [];

  // Handle HTML content (from rich-text editor)
  if (/^\s*<(h[1-6]|p|div|ul|ol|blockquote)/i.test(content)) {
    const regex = /<(h[23])[^>]*>([\s\S]*?)<\/\1>/gi;
    let match;
    while ((match = regex.exec(content)) !== null) {
      const level = match[1].toLowerCase() === 'h2' ? 2 : 3;
      const text = match[2].replace(/<[^>]+>/g, '').trim();
      if (text) {
        headings.push({ level, text, id: slugifyHeading(text) });
      }
    }
    return headings;
  }

  // Handle Markdown content
  const lines = content.split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      headings.push({
        level,
        text,
        id: slugifyHeading(text),
      });
    }
  }
  return headings;
}

export default function MarkdownRenderer({ content = '' }) {
  const html = useMemo(() => {
    if (!content) return '';
    if (/^\s*<(h[1-6]|p|div|ul|ol|blockquote)/i.test(content)) {
      // Ensure h2 and h3 tags have IDs for smooth Table of Contents navigation
      return content.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, inner) => {
        if (/id=/i.test(attrs)) return full;
        const id = slugifyHeading(inner);
        return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
      });
    }
    return markdownToHtml(content);
  }, [content]);

  return (
    <div
      className="editorial-prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
