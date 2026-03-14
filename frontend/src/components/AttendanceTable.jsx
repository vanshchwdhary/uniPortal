function getBadgeClasses(pct) {
  if (pct >= 85) return 'bg-emerald-50 text-emerald-700 border-emerald-200'
  if (pct >= 75) return 'bg-amber-50 text-amber-700 border-amber-200'
  return 'bg-rose-50 text-rose-700 border-rose-200'
}

export default function AttendanceTable({ courses }) {
  if (!courses?.length) {
    return (
      <div className="text-sm text-slate-500">
        No courses found. Run backend seed or add courses for this student.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="text-xs text-slate-500">
          <tr className="border-b border-slate-100">
            <th className="px-2 py-2 font-medium">Subject</th>
            <th className="px-2 py-2 font-medium">Sem.</th>
            <th className="px-2 py-2 font-medium">Attendance</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => {
            const pct = Number(c.attendance || 0)
            return (
              <tr key={c._id || c.subject} className="border-b border-slate-50">
                <td className="px-2 py-3 font-medium text-slate-900">
                  {c.subject}
                </td>
                <td className="px-2 py-3 text-slate-600">{c.semester}</td>
                <td className="px-2 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-brand-600"
                        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                      />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-1 text-xs font-semibold ${getBadgeClasses(
                        pct,
                      )}`}
                    >
                      {pct.toFixed(2)}%
                    </span>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

