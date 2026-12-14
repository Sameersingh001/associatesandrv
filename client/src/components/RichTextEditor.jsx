import { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Link2,
  ImagePlus,
  Undo2,
  Redo2,
  RemoveFormatting,
  FilePlus2,
  Eye,
  Edit3,
  Loader2,
} from 'lucide-react';
import { api } from '../lib/api';
import MarkdownRenderer, { markdownToHtml } from './MarkdownRenderer';

const STARTER_TEMPLATE = `<h2>Background &amp; Overview</h2>
<p>Introduce the legal issue, statutory context, or recent judicial development in 2–3 clear sentences.</p>
<h2>Key Legal Framework</h2>
<p>Discuss the governing Act, Section numbers, or regulatory rules applicable in India.</p>
<ul>
  <li><strong>Primary Statute:</strong> Mention the relevant Act and key provisions.</li>
  <li><strong>Judicial Precedent:</strong> Reference landmark High Court or Supreme Court principles.</li>
</ul>
<h2>Practical Takeaways</h2>
<p>Summarise actionable guidance for individuals, founders, or organisations.</p>
<h2>Conclusion</h2>
<p>Conclude with a concise analytical observation.</p>`;

export default function RichTextEditor({ value, onChange, onStatsChange }) {
  const editorRef = useRef(null);
  const savedSelectionRef = useRef(null);
  const [mode, setMode] = useState('write'); // 'write' | 'preview'
  const [uploadingInline, setUploadingInline] = useState(false);
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkUrl, setLinkUrl] = useState('https://');
  const [wordCount, setWordCount] = useState(0);

  // Sync incoming value when editing a different article or switching to write mode
  useEffect(() => {
    if (mode !== 'write') return;
    const el = editorRef.current;
    if (!el) return;
    const htmlValue = markdownToHtml(value || '');
    if (el.innerHTML !== htmlValue) {
      el.innerHTML = htmlValue;
    }
    computeStats(el.innerText || '');
  }, [value, mode]);

  const computeStats = (plainText = '') => {
    const words = plainText.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(words);
    const readingTime = Math.max(1, Math.ceil(words / 200));
    onStatsChange?.({ words, readingTime });
  };

  const emitChange = () => {
    const el = editorRef.current;
    if (!el) return;
    const html = el.innerHTML;
    computeStats(el.innerText || '');
    onChange(html);
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelectionRef.current = sel.getRangeAt(0);
    }
  };

  const restoreSelection = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (savedSelectionRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedSelectionRef.current);
    }
  };

  const exec = (command, arg = null) => {
    if (mode !== 'write') return;
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    emitChange();
  };

  const formatBlock = (tag) => {
    if (mode !== 'write') return;
    editorRef.current?.focus();
    document.execCommand('formatBlock', false, `<${tag}>`);
    emitChange();
  };

  const handleOpenLinkBox = () => {
    saveSelection();
    setLinkUrl('https://');
    setShowLinkBox((prev) => !prev);
  };

  const handleApplyLink = (e) => {
    e.preventDefault();
    if (!linkUrl.trim()) return;
    restoreSelection();
    document.execCommand('createLink', false, linkUrl.trim());
    setShowLinkBox(false);
    emitChange();
  };

  const handleInlineImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInline(true);
    try {
      const uploaded = await api.uploadImage(file);
      restoreSelection();
      const imgHtml = `<p><img src="${uploaded.url}" alt="Article visual" style="max-width:100%;height:auto;margin:16px 0;border:1px solid #cbd5e1;" /></p><p><br/></p>`;
      document.execCommand('insertHTML', false, imgHtml);
      emitChange();
    } catch (err) {
      alert(`Image upload failed: ${err.message}`);
    } finally {
      setUploadingInline(false);
      e.target.value = '';
    }
  };

  const handleInsertTemplate = () => {
    const currentText = editorRef.current?.innerText?.trim() || '';
    if (currentText.length > 25 && !window.confirm('Replace current draft with the Legal Article Starter Template?')) {
      return;
    }
    if (editorRef.current) {
      editorRef.current.innerHTML = STARTER_TEMPLATE;
      emitChange();
    }
  };

  const toolBtn =
    'inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-sm border border-transparent text-[#334155] hover:bg-[#EEF2F7] hover:text-[#0B1F42] hover:border-[#0B1F42]/15 transition-colors';

  return (
    <div className="border border-[#0B1F42]/20 bg-white rounded-sm overflow-hidden">
      {/* Top Toolbar */}
      <div className="bg-[#F8FAFC] border-b border-[#0B1F42]/15 p-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <button type="button" onClick={() => exec('undo')} className={toolBtn} title="Undo">
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec('redo')} className={toolBtn} title="Redo">
            <Redo2 className="h-3.5 w-3.5" />
          </button>

          <span className="h-5 w-[1px] bg-[#0B1F42]/15 mx-1" />

          <button
            type="button"
            onClick={() => formatBlock('h2')}
            className={`${toolBtn} font-serif text-sm font-bold`}
            title="Section Heading (appears in Table of Contents)"
          >
            H2 Section
          </button>
          <button
            type="button"
            onClick={() => formatBlock('h3')}
            className={`${toolBtn} font-serif text-xs font-semibold`}
            title="Subheading (appears in Table of Contents)"
          >
            H3 Sub
          </button>
          <button
            type="button"
            onClick={() => formatBlock('p')}
            className={toolBtn}
            title="Normal Paragraph"
          >
            Normal
          </button>

          <span className="h-5 w-[1px] bg-[#0B1F42]/15 mx-1" />

          <button type="button" onClick={() => exec('bold')} className={toolBtn} title="Bold">
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec('italic')} className={toolBtn} title="Italic">
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => exec('underline')} className={toolBtn} title="Underline">
            <Underline className="h-3.5 w-3.5" />
          </button>

          <span className="h-5 w-[1px] bg-[#0B1F42]/15 mx-1" />

          <button
            type="button"
            onClick={() => exec('insertUnorderedList')}
            className={toolBtn}
            title="Bullet List"
          >
            <List className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec('insertOrderedList')}
            className={toolBtn}
            title="Numbered List"
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => formatBlock('blockquote')}
            className={toolBtn}
            title="Legal Quote / Callout"
          >
            <Quote className="h-3.5 w-3.5" />
          </button>

          <span className="h-5 w-[1px] bg-[#0B1F42]/15 mx-1" />

          <button
            type="button"
            onClick={handleOpenLinkBox}
            className={toolBtn}
            title="Insert Hyperlink"
          >
            <Link2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Link</span>
          </button>

          <label
            className={`${toolBtn} cursor-pointer`}
            title="Upload & Insert Image into Article (Cloudinary)"
            onMouseDown={saveSelection}
          >
            {uploadingInline ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0284C7]" />
            ) : (
              <ImagePlus className="h-3.5 w-3.5 text-[#0284C7]" />
            )}
            <span className="hidden sm:inline">
              {uploadingInline ? 'Uploading...' : 'Insert Image'}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleInlineImageUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => exec('removeFormat')}
            className={toolBtn}
            title="Clear Formatting"
          >
            <RemoveFormatting className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleInsertTemplate}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] bg-[#EEF2F7] text-[#0369A1] hover:bg-[#0B1F42] hover:text-white rounded-sm transition-colors ml-1"
            title="Insert ready-to-fill Legal Article structure"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Starter Template
          </button>
        </div>

        {/* Write / Preview Mode Switch */}
        <div className="flex items-center border border-[#0B1F42]/20 bg-white rounded-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setMode('write')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${
              mode === 'write' ? 'bg-[#0B1F42] text-white' : 'text-[#334155] hover:bg-[#EEF2F7]'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" />
            Write
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${
              mode === 'preview' ? 'bg-[#0B1F42] text-white' : 'text-[#334155] hover:bg-[#EEF2F7]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
        </div>
      </div>

      {/* Inline Link Input Popover */}
      {showLinkBox && (
        <div className="bg-[#EEF2F7] border-b border-[#0B1F42]/15 px-4 py-2.5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#0B1F42]">Link URL:</span>
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
            className="flex-1 min-w-[200px] border border-[#0B1F42]/25 bg-white px-3 py-1.5 text-xs text-[#0B1F42]"
          />
          <button
            type="button"
            onClick={handleApplyLink}
            className="bg-[#0B1F42] px-3 py-1.5 text-xs font-semibold text-white rounded-sm"
          >
            Apply Link
          </button>
          <button
            type="button"
            onClick={() => setShowLinkBox(false)}
            className="text-xs text-[#475569] px-2 py-1"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Editor Surface or Live Preview */}
      {mode === 'write' ? (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          onBlur={saveSelection}
          data-placeholder="Start writing your legal article here, or click 'Starter Template' above for a ready-made legal structure..."
          className="editorial-prose min-h-[380px] max-h-[620px] overflow-y-auto p-6 focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-[#94A3B8] empty:before:pointer-events-none"
        />
      ) : (
        <div className="min-h-[380px] max-h-[620px] overflow-y-auto p-6 bg-white">
          {value ? (
            <MarkdownRenderer content={value} />
          ) : (
            <p className="text-sm text-[#64748B] italic">Nothing written yet to preview.</p>
          )}
        </div>
      )}

      {/* Footer Status Bar */}
      <div className="bg-[#F8FAFC] border-t border-[#0B1F42]/12 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569]">
        <span>
          Tip: Use <strong>H2 Section</strong> and <strong>H3 Sub</strong> to automatically build
          the article’s Table of Contents.
        </span>
        <span className="font-semibold text-[#0B1F42]">
          {wordCount} words · ~{Math.max(1, Math.ceil(wordCount / 200))} min read
        </span>
      </div>
    </div>
  );
}
