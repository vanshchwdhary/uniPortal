import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

function formatDate(d) {
  try {
    return new Date(d).toLocaleString()
  } catch {
    return String(d || '')
  }
}

export default function AnnouncementPanel({ announcements, search, onSearch }) {
  const [expanded, setExpanded] = useState(null)

  const list = useMemo(() => {
    const q = String(search || '').trim().toLowerCase()
    if (!q) return announcements || []
    return (announcements || []).filter((a) => {
      const hay = `${a.title || ''} ${a.message || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [announcements, search])

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
        <Search className="h-4 w-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => onSearch?.(e.target.value)}
          placeholder="Search announcements..."
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      {!list?.length ? (
        <div className="text-sm text-slate-500">No announcements found.</div>
      ) : (
        <div className="space-y-2">
          {list.map((a) => {
            const isOpen = expanded === a._id
            return (
              <button
                key={a._id}
                type="button"
                onClick={() => setExpanded((v) => (v === a._id ? null : a._id))}
                className="w-full rounded-xl border border-slate-200/70 bg-white p-3 text-left shadow-sm hover:bg-slate-50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {a.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {formatDate(a.date)}
                    </div>
                  </div>
                  <span className="text-xs text-brand-700">
                    {isOpen ? 'Hide' : 'View'}
                  </span>
                </div>

                {isOpen ? (
                  <div className="mt-2 text-sm text-slate-700">{a.message}</div>
                ) : null}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

