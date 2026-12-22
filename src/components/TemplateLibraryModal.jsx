import { useMemo, useState } from 'react';
import { X, Copy, Check, Upload, BookOpen } from 'lucide-react';

const CODE_TABS = ['html', 'css', 'js'];

export default function TemplateLibraryModal({
  isOpen,
  templates,
  activeTemplateId,
  darkMode,
  onClose,
  onLoadTemplate,
  onCopySuccess,
}) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(templates.map((t) => t.category)));
    return ['All', ...unique];
  }, [templates]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'All') return templates;
    return templates.filter((t) => t.category === selectedCategory);
  }, [templates, selectedCategory]);

  const [selectedId, setSelectedId] = useState(
    activeTemplateId || templates[0]?.id || ''
  );
  const [codeTab, setCodeTab] = useState('html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentTemplate =
    filteredTemplates.find((t) => t.id === selectedId) ||
    filteredTemplates[0] ||
    templates[0];

  const codeContent = currentTemplate?.[codeTab] ?? '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      onCopySuccess?.(`Kode ${codeTab.toUpperCase()} disalin.`);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      onCopySuccess?.('Gagal menyalin kode.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Referensi Template Kode"
    >
      <div
        className={`flex h-[84vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          darkMode
            ? 'border-slate-700 bg-slate-900 text-slate-100'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-700/40 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-blue-500" />
            <div>
              <h2 className="text-base font-semibold">Code Library & Referensi</h2>
              <p className="text-xs text-slate-400">
                Baca struktur HTML, CSS, dan JS atau muat langsung ke editor Dcode
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:bg-slate-700/30"
            aria-label="Tutup modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-700/30 px-5 py-2.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-blue-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[260px_1fr]">
          <aside className="overflow-y-auto border-b border-slate-700/30 p-3 md:border-b-0 md:border-r">
            <div className="space-y-1.5">
              {filteredTemplates.map((tpl) => {
                const isSelected = currentTemplate?.id === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedId(tpl.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-600/15'
                        : darkMode
                        ? 'border-slate-800 bg-slate-800/50 hover:border-slate-700'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-semibold">{tpl.label}</div>
                    <div className="mt-0.5 text-[11px] text-blue-400">{tpl.category}</div>
                    {tpl.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                        {tpl.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="flex min-h-0 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/30 px-4 py-2.5">
              <div className="flex gap-1.5">
                {CODE_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCodeTab(tab)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold uppercase ${
                      codeTab === tab
                        ? 'bg-blue-600 text-white'
                        : darkMode
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    darkMode
                      ? 'border-slate-700 bg-slate-800 hover:bg-slate-700'
                      : 'border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Tersalin' : 'Copy Tab Ini'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!currentTemplate) return;
                    onLoadTemplate(currentTemplate);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Load ke Editor
                </button>
              </div>
            </div>

            <pre
              className={`min-h-0 flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed ${
                darkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-800'
              }`}
            >
              <code>{codeContent}</code>
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
}