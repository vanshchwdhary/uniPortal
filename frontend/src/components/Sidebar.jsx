import { useMemo, useState } from 'react'
import {
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Hotel,
  LibraryBig,
  Shield,
  Wallet,
} from 'lucide-react'

const iconMap = {
  Academics: GraduationCap,
  Accounts: Wallet,
  Administration: Shield,
  CSW: HeartHandshake,
  DCPD: BriefcaseBusiness,
  'E Library': LibraryBig,
  Examination: ClipboardCheck,
  Hostel: Hotel,
  'Student Leave Application': CalendarDays,
}

const defaultSections = [
  {
    label: 'Academics',
    items: [
      'My Attendance',
      'My Courses & Lecture Plan',
      'My Time Table',
      'Project',
      'Resource Library',
      'Social Internship',
    ],
  },
  {
    label: 'Accounts',
    items: ['Accounts Receipt', 'Fee Payment', 'Fee Submission Appointment'],
  },
  {
    label: 'Administration',
    items: [
      'Document Upload',
      'International Student Application',
      'Medical Insurance',
    ],
  },
  { label: 'CSW', items: ['Mentoring', 'Counseling', 'Wellbeing'] },
  {
    label: 'DCPD',
    items: [
      'Career Options',
      'Assessments',
      'Competitive Exams',
      'Events',
      'Policies',
    ],
  },
  {
    label: 'E Library',
    items: [
      'Academic Collection',
      'Management Collection',
      'E-Journals',
      'Publication Finder',
      'Web of Science',
    ],
  },
  {
    label: 'Examination',
    items: [
      'Examination Form Details',
      'My Date Sheet',
      'Raise Query',
      'Result',
    ],
  },
  { label: 'Hostel', items: ['Details', 'Refund Policy'] },
  {
    label: 'Student Leave Application',
    items: ['Duty Leave', 'General Leave', 'Medical Leave'],
  },
]

export default function Sidebar({
  collapsed,
  onToggleCollapsed,
  activeSection,
  onSelectSection,
}) {
  const sections = useMemo(() => defaultSections, [])
  const [open, setOpen] = useState(() => new Set(['Academics']))

  const toggleOpen = (label) => {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(label)) next.delete(label)
      else next.add(label)
      return next
    })
  }

  return (
    <aside
      className={`h-screen shrink-0 border-r border-slate-200/70 bg-white ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div className="flex h-14 items-center justify-between gap-2 border-b border-slate-200/70 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-bold text-white">
            U
          </div>
          {collapsed ? null : (
            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-900">
                Uni Portal
              </div>
              <div className="text-xs text-slate-500">Student Dashboard</div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleCollapsed}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className="text-lg leading-none">{collapsed ? '›' : '‹'}</span>
        </button>
      </div>

      <nav className="h-[calc(100vh-3.5rem)] overflow-y-auto p-2">
        {sections.map((section) => {
          const Icon = iconMap[section.label] || GraduationCap
          const isOpen = open.has(section.label)
          const isActive = activeSection === section.label

          return (
            <div key={section.label} className="mb-1">
              <button
                type="button"
                onClick={() => {
                  onSelectSection(section.label)
                  if (!collapsed) toggleOpen(section.label)
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                title={collapsed ? section.label : undefined}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {collapsed ? null : (
                    <span className="font-medium">{section.label}</span>
                  )}
                </div>
                {collapsed ? null : (
                  <ChevronDown
                    className={`h-4 w-4 transition ${isOpen ? '' : '-rotate-90'}`}
                  />
                )}
              </button>

              {collapsed || !isOpen ? null : (
                <div className="mt-1 space-y-1 pl-9">
                  {section.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}

