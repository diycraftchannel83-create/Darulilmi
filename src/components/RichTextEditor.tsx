import DOMPurify from 'dompurify';
import {
  Bold,
  Eye,
  Heading2,
  Heading3,
  Italic,
  ImagePlus,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Underline,
  Undo2,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { processArticleCoverFile } from './PhotoUploadField';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('https://');
  const imageInputRef = useRef<HTMLInputElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const [imageBusy, setImageBusy] = useState(false);
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = DOMPurify.sanitize(value);
    }
  }, [value]);

  const exec = (command: string, arg?: string) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, arg);
    onChange(DOMPurify.sanitize(editorRef.current.innerHTML));
  };

  const rememberSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editorRef.current) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const handleArticleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImageError('');
    setImageBusy(true);
    try {
      const imageData = await processArticleCoverFile(file);
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      const selection = window.getSelection();
      const range = savedRangeRef.current;
      if (selection && range && editor.contains(range.commonAncestorContainer)) {
        selection.removeAllRanges();
        selection.addRange(range);
      } else if (selection) {
        const endRange = document.createRange();
        endRange.selectNodeContents(editor);
        endRange.collapse(false);
        selection.removeAllRanges();
        selection.addRange(endRange);
      }
      const safeAlt = file.name.replace(/\\.[^.]+$/, '').replace(/[<>&"]/g, '').slice(0, 120);
      const image = document.createElement('img');
      image.src = imageData;
      image.alt = safeAlt || 'Gambar artikel';
      image.className = 'article-inline-image rounded-xl max-w-full h-auto my-4';
      image.style.maxWidth = '100%';
      image.style.height = 'auto';
      const currentSelection = window.getSelection();
      if (currentSelection && currentSelection.rangeCount > 0) {
        const insertRange = currentSelection.getRangeAt(0);
        insertRange.deleteContents();
        insertRange.insertNode(image);
        const paragraph = document.createElement('p');
        paragraph.appendChild(document.createElement('br'));
        image.after(paragraph);
        const nextRange = document.createRange();
        nextRange.setStart(paragraph, 0);
        nextRange.collapse(true);
        currentSelection.removeAllRanges();
        currentSelection.addRange(nextRange);
        savedRangeRef.current = nextRange.cloneRange();
      } else {
        editor.appendChild(image);
      }
      onChange(DOMPurify.sanitize(editor.innerHTML));
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Gagal mengunggah gambar ke artikel.');
    } finally {
      setImageBusy(false);
    }
  };

  const handleInsertSafeLink = () => {
    const trimmed = linkUrl.trim();
    if (/^https?:\/\//i.test(trimmed)) {
      exec('createLink', trimmed);
    }
    setLinkModalOpen(false);
    setLinkUrl('https://');
  };

  return (
    <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => exec('bold')}
            title="Tebal"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('italic')}
            title="Miring"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('underline')}
            title="Garis Bawah"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Underline className="w-4 h-4" />
          </button>
          <span className="h-4 w-px bg-slate-300 mx-1" aria-hidden="true" />
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h2>')}
            title="Subjudul H2"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h3>')}
            title="Subjudul H3"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Heading3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<p>')}
            title="Paragraf Normal"
            className="px-2 py-1 text-xs font-medium rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            Paragraf
          </button>
          <span className="h-4 w-px bg-slate-300 mx-1" aria-hidden="true" />
          <button
            type="button"
            onClick={() => exec('insertUnorderedList')}
            title="Daftar Poin"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('insertOrderedList')}
            title="Daftar Bernomor"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<blockquote>')}
            title="Kutipan"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Quote className="w-4 h-4" />
          </button>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleArticleImageUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={imageBusy}
            onMouseDown={rememberSelection}
            onClick={() => imageInputRef.current?.click()}
            title="Sisipkan Gambar ke Artikel"
            className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors disabled:opacity-50"
          >
            <ImagePlus className="w-4 h-4" />
            {imageBusy ? 'Memproses...' : 'Gambar'}
          </button>
          <button
            type="button"
            onClick={() => setLinkModalOpen((v) => !v)}
            title="Sisipkan Tautan"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <LinkIcon className="w-4 h-4" />
          </button>
          <span className="h-4 w-px bg-slate-300 mx-1" aria-hidden="true" />
          <button
            type="button"
            onClick={() => exec('undo')}
            title="Urungkan"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('redo')}
            title="Ulangi"
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPreviewMode((p) => !p)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            previewMode
              ? 'bg-blue-700 text-white'
              : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          {previewMode ? 'Mode Editor' : 'Pratinjau'}
        </button>
      </div>

      {imageError && (
        <div className="px-3 py-2 bg-red-50 border-b border-red-100 text-xs text-red-700">
          {imageError}
        </div>
      )}

      {linkModalOpen && (
        <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-blue-50 border-b border-blue-100">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://nusantara.ac.id/..."
            className="flex-1 min-w-[200px] rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs"
          />
          <button
            type="button"
            onClick={handleInsertSafeLink}
            className="px-3 py-1 rounded-md bg-blue-700 text-white text-xs font-medium"
          >
            Terapkan Tautan
          </button>
          <button
            type="button"
            onClick={() => setLinkModalOpen(false)}
            className="px-2.5 py-1 rounded-md text-slate-600 text-xs hover:bg-slate-200"
          >
            Batal
          </button>
        </div>
      )}

      {previewMode ? (
        <div
          className="article-prose p-5 min-h-[240px] max-h-[420px] overflow-y-auto bg-white"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(value) }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={() => {
            rememberSelection();
            if (editorRef.current) {
              onChange(DOMPurify.sanitize(editorRef.current.innerHTML));
            }
          }}
          onKeyUp={rememberSelection}
          onMouseUp={rememberSelection}
          className="article-prose p-4 min-h-[240px] max-h-[420px] overflow-y-auto focus:outline-none bg-white"
        />
      )}
    </div>
  );
};
