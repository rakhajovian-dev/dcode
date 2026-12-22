import { useState } from 'react'
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react'

const colors = {
  error: 'text-red-600 dark:text-red-400 bg-red-500/10',
  warn: 'text-amber-700 dark:text-amber-300 bg-amber-500/10',
}

export default function ConsolePanel({ logs, onClear }) {
  const [open, setOpen] = useState(true)
  const Chevron = open ? ChevronDown : ChevronUp
  return (
    <section className="border-t border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between px-2">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex flex-1 items-center gap-2 py-2 text-sm font-semibold">
          <Chevron size={16} /> Console ({logs.length})
        </button>
        <button onClick={onClear} className="flex items-center gap-1 p-2 text-xs">
          <Trash2 size={14} /> Clear Console
        </button>
      </div>
      {open && (
        <ul className="h-36 overflow-auto font-mono text-xs">
          {logs.length === 0 && <li className="px-3 py-2 opacity-60">Belum ada output. Coba console.log() di tab JS.</li>}
          {logs.map((log, i) => (
            <li key={i} className={`whitespace-pre-wrap break-all border-t border-slate-200/60 px-3 py-1 dark:border-slate-800 ${colors[log.level] || ''}`}>
              {log.text}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
