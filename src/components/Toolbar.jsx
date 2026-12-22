import { BookOpen, Download, Play, RotateCcw, Share2, Sun, Moon, Zap, ZapOff } from 'lucide-react'

function Button({ icon: Icon, label, primary, pressed, ...props }) {
  const tone = primary
    ? 'bg-blue-500 text-white hover:bg-blue-600'
    : pressed
      ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
      : 'hover:bg-slate-200 dark:hover:bg-slate-800'
  return (
    <button type="button" title={label} aria-label={label} aria-pressed={pressed}
      className={`flex items-center gap-1.5 rounded-md p-2 text-sm ${tone}`} {...props}>
      <Icon size={16} />
      <span className="hidden md:inline">{label}</span>
    </button>
  )
}

export default function Toolbar({
  autoRun,
  dark,
  templates = [],
  activeTemplateId = '',
  onSelectTemplate,
  onOpenLibrary,
  onRun,
  onAuto,
  onShare,
  onDownload,
  onReset,
  onTheme,
}) {
  return (
    <header className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 dark:border-slate-700">
      <h1 className="font-mono text-lg font-bold">
        <span className="text-blue-500">&lt;/&gt;</span> Dcode
      </h1>
      <div className="flex items-center gap-0.5 sm:gap-1">
        {templates.length > 0 && (
          <select
            aria-label="Pilih template"
            value={activeTemplateId}
            onChange={(e) => {
              const tpl = templates.find((item) => item.id === e.target.value)
              if (tpl) onSelectTemplate?.(tpl)
            }}
            className="mr-1 max-w-[130px] rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:max-w-[180px]"
          >
            {templates.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.label}
              </option>
            ))}
          </select>
        )}
        <Button icon={BookOpen} label="Library" onClick={onOpenLibrary} />
        <Button icon={Play} label="Run" primary onClick={onRun} />
        <Button
          icon={autoRun ? Zap : ZapOff}
          label={`Auto-Run ${autoRun ? 'ON' : 'OFF'}`}
          pressed={autoRun}
          onClick={onAuto}
        />
        <Button icon={Share2} label="Share" onClick={onShare} />
        <Button icon={Download} label="Download HTML" onClick={onDownload} />
        <Button icon={RotateCcw} label="Reset" onClick={onReset} />
        <Button icon={dark ? Sun : Moon} label={dark ? 'Terang' : 'Gelap'} onClick={onTheme} />
      </div>
    </header>
  )
}
