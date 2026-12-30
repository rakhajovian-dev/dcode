import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'

const bridge = `<script>
(() => {
  const send = (level, args) => {
    const text = args.map((a) => {
      if (a instanceof Error) return a.name + ': ' + a.message
      if (typeof a === 'string') return a
      try { return JSON.stringify(a) ?? String(a) } catch { return String(a) }
    }).join(' ')
    parent.postMessage({ source: 'dcode', level, text }, '*')
  }
  for (const level of ['log', 'info', 'warn', 'error']) {
    const original = console[level]
    console[level] = (...args) => { send(level, args); original.apply(console, args) }
  }
  addEventListener('error', (e) => send('error', [e.message + (e.lineno ? ' (baris ' + e.lineno + ')' : '')]))
  addEventListener('unhandledrejection', (e) => send('error', ['Promise ditolak:', e.reason]))
})()
</script>`

// Sisipkan potongan sebelum/sesudah penanda; fungsi replace mencegah "$" ditafsirkan
const inject = (doc, pattern, make, fallback) =>
  pattern.test(doc) ? doc.replace(pattern, make) : fallback(doc)

export function generateSrcDoc({ html, css, js }, { withConsole = true } = {}) {
  const style = `<style>\n${css.replace(/<\/style/gi, '<\\/style')}\n</style>`
  const safeJs = js.replace(/<\/script/gi, '<\\/script')
  const script = `<script>\ntry {\n${safeJs}\n} catch (err) {\n  console.error(err)\n}\n</script>`
  const head = withConsole ? bridge : ''
  const ready = withConsole ? `\n<script>parent.postMessage({ source: 'dcode', level: 'ready' }, '*')</script>` : ''

  let doc = /<html[\s>]/i.test(html)
    ? html
    : `<!doctype html>\n<html lang="id">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>\n<body>\n${html}\n</body>\n</html>`

  if (!/<head[\s>]/i.test(doc)) doc = doc.replace(/<html[^>]*>/i, (m) => `${m}\n<head></head>`)
  doc = doc.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n${head}`)
  doc = inject(doc, /<\/head>/i, (m) => `${style}\n${m}`, (d) => style + d)
  return inject(doc, /<\/body>(?![\s\S]*<\/body>)/i, (m) => `${script}${ready}\n${m}`, (d) => d + script + ready)
}

export const encodeCode = (code) => compressToEncodedURIComponent(JSON.stringify(code))

export const isValidCode = (c) => !!c && ['html', 'css', 'js'].every((k) => typeof c[k] === 'string')

export function decodeCode(value) {
  try {
    const code = JSON.parse(decompressFromEncodedURIComponent(value))
    return isValidCode(code) ? code : null
  } catch {
    return null
  }
}

export function downloadHtml(code) {
  const blob = new Blob([generateSrcDoc(code, { withConsole: false })], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'index.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
