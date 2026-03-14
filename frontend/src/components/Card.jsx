export default function Card({
  title,
  subtitle,
  headerRight,
  className = '',
  bodyClassName = '',
  noPadding = false,
  children,
}) {
  return (
    <div
      className={`rounded-xl border border-slate-200/70 bg-white shadow-card ${className}`}
    >
      {title || subtitle || headerRight ? (
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
          <div>
            {title ? (
              <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            ) : null}
            {subtitle ? (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            ) : null}
          </div>
          {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
        </div>
      ) : null}

      <div className={noPadding ? bodyClassName : `px-4 py-4 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  )
}

