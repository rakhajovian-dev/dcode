export default function Toast({ message }) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      {message && <div className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white shadow-lg">{message}</div>}
    </div>
  )
}
