import {
  GraduationCap,
  Link2,
  Mail,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AnnouncementPanel from '../components/AnnouncementPanel.jsx'
import AttendanceTable from '../components/AttendanceTable.jsx'
import Card from '../components/Card.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'
import { announcementApi, studentApi } from '../services/api.js'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

export default function Dashboard() {
  const navigate = useNavigate()

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeSection, setActiveSection] = useState('Academics')

  const [student, setStudent] = useState(() =>
    safeParse(localStorage.getItem('student') || ''),
  )
  const [courses, setCourses] = useState([])
  const [overallAttendance, setOverallAttendance] = useState(0)
  const [announcements, setAnnouncements] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const quickLinks = useMemo(
    () => [
      { title: 'Important Links', icon: Link2, action: 'Click here' },
      {
        title: 'Student Facilitation',
        icon: Users,
        action: 'Click to view',
      },
      { title: 'Anti Ragging', icon: ShieldCheck, action: 'Read now' },
      {
        title: 'CU LMS',
        icon: GraduationCap,
        action: 'Click here',
        highlight: true,
      },
      { title: 'My University Email', icon: Mail, action: 'View details' },
    ],
    [],
  )

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('student')
    navigate('/login', { replace: true })
  }

  useEffect(() => {
    let mounted = true

    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const [profileRes, coursesRes, attendanceRes, announcementsRes] =
          await Promise.all([
            studentApi.profile(),
            studentApi.courses(),
            studentApi.attendance(),
            announcementApi.list(),
          ])

        if (!mounted) return

        setStudent(profileRes.student)
        localStorage.setItem('student', JSON.stringify(profileRes.student))
        setCourses(coursesRes.courses || [])
        setOverallAttendance(attendanceRes.overallAttendance || 0)
        setAnnouncements(announcementsRes.announcements || [])
      } catch (err) {
        if (!mounted) return
        const msg =
          err?.response?.data?.message || err?.message || 'Failed to load data'
        setError(msg)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((v) => !v)}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          student={student}
          onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
          onLogout={logout}
          searchValue={search}
          onSearchChange={setSearch}
        />

        <main className="flex-1 p-4 lg:p-6">
          {error ? (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {quickLinks.map((l) => {
              const Icon = l.icon
              return (
                <Card
                  key={l.title}
                  className={l.highlight ? 'border-brand-700 bg-brand-700' : ''}
                  noPadding
                  bodyClassName="p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          l.highlight ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {l.title}
                      </div>
                      <button
                        type="button"
                        className={`mt-1 text-xs font-medium ${
                          l.highlight
                            ? 'text-brand-100 hover:text-white'
                            : 'text-brand-700 hover:text-brand-800'
                        }`}
                      >
                        {l.action}
                      </button>
                    </div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        l.highlight
                          ? 'bg-white/10 text-white'
                          : 'bg-brand-50 text-brand-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="space-y-4 xl:col-span-2">
              <Card title="Important Message">
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="rounded-xl bg-slate-50 px-3 py-2">
                    1. For examination forms and updates, check the Examination
                    section.
                  </div>
                  <div className="rounded-xl bg-slate-50 px-3 py-2">
                    2. Keep your mentor details updated for smoother academic
                    guidance.
                  </div>
                </div>
              </Card>

              <Card
                title="My Course & Attendance"
                subtitle={
                  loading
                    ? 'Loading…'
                    : `Overall attendance: ${Number(overallAttendance).toFixed(2)}%`
                }
              >
                <AttendanceTable courses={courses} />
              </Card>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card
                  title="Mentor Details"
                  headerRight={<UserRound className="h-4 w-4 text-slate-400" />}
                >
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-slate-500">Mentor Name</div>
                      <div className="font-medium text-slate-900">
                        {student?.mentorName || '—'}
                      </div>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-slate-500">Mentor Email</div>
                      <div className="font-medium text-slate-900">
                        {student?.mentorEmail || '—'}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Upcoming Events">
                  <div className="space-y-2 text-sm text-slate-700">
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <div>Hackathon (Internal)</div>
                      <div className="text-xs text-slate-500">Mar 20</div>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <div>Mentor Meeting</div>
                      <div className="text-xs text-slate-500">Mar 25</div>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <div>Mid-Sem Feedback</div>
                      <div className="text-xs text-slate-500">Apr 02</div>
                    </div>
                  </div>
                </Card>
              </div>

              <Card title="Job Alert">
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                    <div className="font-medium text-slate-900">
                      Frontend Intern
                    </div>
                    <div className="text-xs text-slate-500">New</div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                    <div className="font-medium text-slate-900">
                      Backend Developer (Trainee)
                    </div>
                    <div className="text-xs text-slate-500">New</div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <Card title="Announcements">
                <AnnouncementPanel
                  announcements={announcements}
                  search={search}
                  onSearch={setSearch}
                />
              </Card>

              <Card title="Student Snapshot" subtitle="Quick profile info">
                <div className="space-y-2 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-slate-500">Semester</div>
                    <div className="font-medium text-slate-900">
                      {student?.semester ?? '—'}
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-slate-500">Department</div>
                    <div className="font-medium text-slate-900">
                      {student?.department || '—'}
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-slate-500">Email</div>
                    <div className="font-medium text-slate-900">
                      {student?.email || '—'}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

