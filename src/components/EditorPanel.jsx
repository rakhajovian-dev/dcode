import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView } from '@codemirror/view'

const tabs = [
  { id: 'html', label: 'HTML', dot: 'bg-orange-500', extensions: [html(), EditorView.lineWrapping] },
  { id: 'css', label: 'CSS', dot: 'bg-sky-500', extensions: [css(), EditorView.lineWrapping] },
  { id: 'js', label: 'JS', dot: 'bg-yellow-400', extensions: [javascript(), EditorView.lineWrapping] },
]

export default function EditorPanel({ code, dark, onChange }) {
  const [active, setActive] = useState('html')
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div role="tablist" className="flex border-b border-slate-200 dark:border-slate-700">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)}
            className={`flex items-center gap-2 border-b-2 px-4 py-2 text-sm ${active === t.id ? 'border-blue-500 font-semibold' : 'border-transparent opacity-60'}`}>
            <span className={`h-2 w-2 rounded-full ${t.dot}`} />{t.label}
          </button>
        ))}
      </div>
      {/* Tiga editor tetap terpasang agar riwayat undo tiap tab tidak hilang */}
      {tabs.map((t) => (
        <div key={t.id} className={`min-h-0 flex-1 overflow-hidden ${active === t.id ? '' : 'hidden'}`}>
          <CodeMirror value={code[t.id]} height="100%" className="h-full" theme={dark ? oneDark : 'light'}
            extensions={t.extensions} basicSetup={{ tabSize: 2 }} aria-label={`Editor ${t.label}`}
            onChange={(value) => onChange(t.id, value)} />
        </div>
      ))}
    </div>
  )
}
