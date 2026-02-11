import { HiOutlineHome, HiOutlineUsers, HiOutlineAcademicCap, HiOutlineClipboardList, HiOutlineCalendar, HiOutlineCog, HiOutlineCash, HiOutlineChartBar, HiOutlineBell, HiOutlineBookOpen } from 'react-icons/hi';

export const ADMIN_NAV = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: HiOutlineHome },
  { label: 'Students', path: '/admin/students', icon: HiOutlineUsers },
  { label: 'Teachers', path: '/admin/teachers', icon: HiOutlineAcademicCap },
  { label: 'Classes', path: '/admin/classes', icon: HiOutlineBookOpen },
  { label: 'Attendance', path: '/admin/attendance', icon: HiOutlineClipboardList },
  { label: 'Exams', path: '/admin/exams', icon: HiOutlineChartBar },
  { label: 'Timetable', path: '/admin/timetable', icon: HiOutlineCalendar },
  { label: 'Fees', path: '/admin/fees', icon: HiOutlineCash },
  { label: 'Notices', path: '/admin/notices', icon: HiOutlineBell },
  { label: 'Settings', path: '/admin/settings', icon: HiOutlineCog },
];

export const TEACHER_NAV = [
  { label: 'Dashboard', path: '/teacher/dashboard', icon: HiOutlineHome },
  { label: 'My Classes', path: '/teacher/classes', icon: HiOutlineBookOpen },
  { label: 'Students', path: '/teacher/students', icon: HiOutlineUsers },
  { label: 'Attendance', path: '/teacher/attendance', icon: HiOutlineClipboardList },
  { label: 'Exams', path: '/teacher/exams', icon: HiOutlineChartBar },
  { label: 'Timetable', path: '/teacher/timetable', icon: HiOutlineCalendar },
  { label: 'Notices', path: '/teacher/notices', icon: HiOutlineBell },
  { label: 'Settings', path: '/teacher/settings', icon: HiOutlineCog },
];

export const STUDENT_NAV = [
  { label: 'Dashboard', path: '/student/dashboard', icon: HiOutlineHome },
  { label: 'My Courses', path: '/student/courses', icon: HiOutlineBookOpen },
  { label: 'Attendance', path: '/student/attendance', icon: HiOutlineClipboardList },
  { label: 'Results', path: '/student/results', icon: HiOutlineChartBar },
  { label: 'Timetable', path: '/student/timetable', icon: HiOutlineCalendar },
  { label: 'Fees', path: '/student/fees', icon: HiOutlineCash },
  { label: 'Notices', path: '/student/notices', icon: HiOutlineBell },
  { label: 'Settings', path: '/student/settings', icon: HiOutlineCog },
];

export const getNavByRole = (role) => {
  const map = { admin: ADMIN_NAV, teacher: TEACHER_NAV, student: STUDENT_NAV };
  return map[role] || [];
};
