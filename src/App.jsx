import { useCallback, useEffect, useRef, useState } from 'react'
import Toolbar from './components/Toolbar'
import EditorPanel from './components/EditorPanel'
import PreviewPanel from './components/PreviewPanel'
import ConsolePanel from './components/ConsolePanel'
import TemplateLibraryModal from './components/TemplateLibraryModal'
import Toast from './components/Toast'
import { decodeCode, downloadHtml, encodeCode, isValidCode } from './utils/codeUtils'
import { defaultTemplate } from './utils/defaultTemplate'
import { TEMPLATES } from './utils/templates'

const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const write = (key, value) => { try { localStorage.setItem(key, value) } catch { /* penyimpanan diblokir/penuh */ } }

function loadInitialCode() {
  const shared = new URLSearchParams(location.search).get('code')
  const fromUrl = shared && decodeCode(shared)
  if (fromUrl) return fromUrl
  try {
    const saved = JSON.parse(read('dcode:code'))
    if (isValidCode(saved)) return saved
  } catch { /* data rusak: pakai template */ }
  return defaultTemplate
}

export default function App() {
  const [code, setCode] = useState(loadInitialCode)
  const [preview, setPreview] = useState({ code, id: 0 })
  const [autoRun, setAutoRun] = useState(true)
  const [dark, setDark] = useState(() => read('dcode:theme') !== 'light')
  const [activeTemplateId, setActiveTemplateId] = useState(() => read('dcode:template') || TEMPLATES[0]?.id || '')
  const [libraryOpen, setLibraryOpen] = useState(false)
  const [logs, setLogs] = useState([])
  const [toast, setToast] = useState('')
  const [view, setView] = useState('editor')
  const [split, setSplit] = useState(50)
  const [dragging, setDragging] = useState(false)
  const frame = useRef(null)
  const main = useRef(null)

  const run = useCallback((next) => {
    setLogs([])
    setPreview((p) => ({ code: next, id: p.id + 1 }))
  }, [])

  useEffect(() => {
    if (!autoRun || preview.code === code) return
    const timer = setTimeout(() => run(code), 400)
    return () => clearTimeout(timer)
  }, [code, autoRun, preview.code, run])

  useEffect(() => write('dcode:code', JSON.stringify(code)), [code])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    write('dcode:theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const shared = new URLSearchParams(location.search).get('code')
    if (!shared) return
    if (!decodeCode(shared)) setToast('Link tidak valid. Memuat kode tersimpan.')
    history.replaceState(null, '', location.pathname)
  }, [])

  useEffect(() => {
    const onMessage = (e) => {
      if (e.source !== frame.current?.contentWindow || e.data?.source !== 'dcode') return
      const { level, text } = e.data
      setLogs((l) => [...l.slice(-199), { level, text: String(text).slice(0, 5000) }])
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  const applyTemplate = (tpl) => {
    if (!tpl) return
    const nextCode = { html: tpl.html ?? '', css: tpl.css ?? '', js: tpl.js ?? '' }
    setCode(nextCode)
    setActiveTemplateId(tpl.id)
    write('dcode:template', tpl.id)
    run(nextCode)
    setLibraryOpen(false)
    setToast(`Template "${tpl.label}" dimuat.`)
  }

  const share = async () => {
    const url = `${location.origin}${location.pathname}?code=${encodeCode(code)}`
    try {
      await navigator.clipboard.writeText(url)
      setToast('Link berhasil disalin!')
    } catch {
      window.prompt('Salin link ini secara manual:', url)
    }
  }

  const reset = () => {
    if (!window.confirm('Reset semua kode ke template awal? Kode saat ini akan hilang.')) return
    const active = TEMPLATES.find((t) => t.id === activeTemplateId)
    const fallback = active
      ? { html: active.html, css: active.css, js: active.js }
      : defaultTemplate
    setCode(fallback)
    run(fallback)
    setToast('Kode dikembalikan ke template awal.')
  }

  const clamp = (v) => Math.min(80, Math.max(20, v))
  const drag = (e) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const box = main.current.getBoundingClientRect()
    setSplit(clamp(((e.clientX - box.left) / box.width) * 100))
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-x-hidden bg-white text-slate-900 [height:100dvh] dark:bg-[#0F172A] dark:text-slate-100">
      <Toolbar
        autoRun={autoRun}
        dark={dark}
        templates={TEMPLATES}
        activeTemplateId={activeTemplateId}
        onSelectTemplate={applyTemplate}
        onOpenLibrary={() => setLibraryOpen(true)}
        onRun={() => { run(code); setView('preview') }}
        onAuto={() => setAutoRun(!autoRun)}
        onShare={share}
        onReset={reset}
        onTheme={() => setDark(!dark)}
        onDownload={() => { downloadHtml(code); setToast('index.html diunduh.') }}
      />

      <nav className="grid grid-cols-2 border-b border-slate-200 dark:border-slate-700 lg:hidden">
        {['editor', 'preview'].map((v) => (
          <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
            className={`py-2 text-sm capitalize ${view === v ? 'bg-blue-500 text-white' : ''}`}>{v}</button>
        ))}
      </nav>

      <main ref={main} className="flex min-h-0 flex-1" style={{ '--split': `${split}%` }}>
        <div className={`min-w-0 overflow-hidden lg:block lg:w-[var(--split)] lg:flex-none ${view === 'editor' ? 'flex-1' : 'hidden'}`}>
          <EditorPanel code={code} dark={dark} onChange={(k, v) => setCode((c) => ({ ...c, [k]: v }))} />
        </div>
        <div role="separator" aria-orientation="vertical" aria-label="Ubah lebar panel" aria-valuenow={Math.round(split)} tabIndex={0}
          className="hidden w-1.5 cursor-col-resize touch-none bg-slate-200 hover:bg-blue-500 dark:bg-slate-700 lg:block"
          onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); setDragging(true) }}
          onPointerMove={drag} onLostPointerCapture={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplit((s) => clamp(s - 2))
            if (e.key === 'ArrowRight') setSplit((s) => clamp(s + 2))
          }} />
        <div className={`min-w-0 flex-col lg:flex lg:flex-1 ${view === 'preview' ? 'flex flex-1' : 'hidden'}`}>
          <PreviewPanel ref={frame} code={preview.code} runId={preview.id} dragging={dragging} />
          <ConsolePanel logs={logs} onClear={() => setLogs([])} />
        </div>
      </main>
      <TemplateLibraryModal
        isOpen={libraryOpen}
        templates={TEMPLATES}
        activeTemplateId={activeTemplateId}
        darkMode={dark}
        onClose={() => setLibraryOpen(false)}
        onLoadTemplate={applyTemplate}
        onCopySuccess={setToast}
      />
      <Toast message={toast} />
    </div>
  )
}