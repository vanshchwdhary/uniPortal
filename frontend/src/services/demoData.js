export const demoStudent = {
  name: 'Demo Student',
  studentId: '23BCS11130',
  email: 'student@example.com',
  semester: 6,
  department: 'Computer Science & Engineering',
  mentorName: 'Dr. Mentor Name',
  mentorEmail: 'mentor@example.com',
}

export const demoCourses = [
  { _id: 'c1', subject: 'Cloud Computing', semester: 6, attendance: 90.91 },
  {
    _id: 'c2',
    subject: 'Full Stack Development',
    semester: 6,
    attendance: 95.45,
  },
  { _id: 'c3', subject: 'System Design', semester: 6, attendance: 86.21 },
  { _id: 'c4', subject: 'Mini Project', semester: 6, attendance: 87.5 },
]

export const demoAnnouncements = [
  {
    _id: 'a1',
    title: 'IMPORTANT: How to fill Reappear/Improvement Form',
    message:
      'Please check the Examination section for the latest forms and timelines. (Demo data)',
    date: new Date().toISOString(),
  },
  {
    _id: 'a2',
    title: 'Library Access Update',
    message:
      'E-Library access has been extended for all students. Use your university email to log in. (Demo data)',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
]

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

