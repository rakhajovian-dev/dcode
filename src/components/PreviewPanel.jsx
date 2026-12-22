import { forwardRef, useMemo } from 'react'
import { generateSrcDoc } from '../utils/codeUtils'

const PreviewPanel = forwardRef(function PreviewPanel({ code, runId, dragging }, ref) {
  const srcDoc = useMemo(() => generateSrcDoc(code), [code])
  return (
    <iframe key={runId} ref={ref} title="Live Preview" srcDoc={srcDoc} sandbox="allow-scripts allow-modals"
      className={`min-h-0 w-full flex-1 bg-white ${dragging ? 'pointer-events-none' : ''}`} />
  )
})

export default PreviewPanel
