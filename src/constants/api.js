export const API_ENDPOINTS = Object.freeze({
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  ME: '/auth/me',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',

  STUDENTS: '/students',
  STUDENT_BY_ID: (id) => `/students/${id}`,
  STUDENT_ATTENDANCE: (id) => `/students/${id}/attendance`,
  STUDENT_RESULTS: (id) => `/students/${id}/results`,

  TEACHERS: '/teachers',
  TEACHER_BY_ID: (id) => `/teachers/${id}`,
  TEACHER_CLASSES: (id) => `/teachers/${id}/classes`,

  CLASSES: '/classes',
  CLASS_BY_ID: (id) => `/classes/${id}`,
  CLASS_STUDENTS: (id) => `/classes/${id}/students`,

  ATTENDANCE: '/attendance',
  ATTENDANCE_BY_CLASS: (classId) => `/attendance/class/${classId}`,
  ATTENDANCE_MARK: '/attendance/mark',

  EXAMS: '/exams',
  EXAM_BY_ID: (id) => `/exams/${id}`,
  EXAM_RESULTS: (examId) => `/exams/${examId}/results`,

  TIMETABLE: '/timetable',
  TIMETABLE_BY_CLASS: (classId) => `/timetable/class/${classId}`,

  FEES: '/fees',
  FEE_BY_ID: (id) => `/fees/${id}`,
  FEE_PAYMENT: '/fees/payment',

  NOTICES: '/notices',
  NOTICE_BY_ID: (id) => `/notices/${id}`,

  DASHBOARD_ADMIN: '/dashboard/admin',
  DASHBOARD_TEACHER: '/dashboard/teacher',
  DASHBOARD_STUDENT: '/dashboard/student',

  SETTINGS: '/settings',
  PROFILE: '/settings/profile',
  CHANGE_PASSWORD: '/settings/change-password',
});
