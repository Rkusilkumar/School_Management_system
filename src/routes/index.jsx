import { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@components/guards/ProtectedRoute';
import { GuestRoute } from '@components/guards/GuestRoute';
import { DashboardLayout } from '@layouts/DashboardLayout/DashboardLayout';
import { ROLES } from '@constants/roles';

// Auth Pages
const LoginPage = lazy(() => import('@features/auth/pages/LoginPage'));
const UnauthorizedPage = lazy(() => import('@features/auth/pages/UnauthorizedPage'));
const NotFoundPage = lazy(() => import('@features/auth/pages/NotFoundPage'));

// Admin Pages
const AdminDashboard = lazy(() => import('@features/dashboard/pages/AdminDashboard'));
const StudentListPage = lazy(() => import('@features/students/pages/StudentListPage'));
const StudentCreatePage = lazy(() => import('@features/students/pages/StudentCreatePage'));
const StudentDetailPage = lazy(() => import('@features/students/pages/StudentDetailPage'));
const TeacherListPage = lazy(() => import('@features/teachers/pages/TeacherListPage'));
const ClassesPage = lazy(() => import('@features/classes/pages/ClassesPage'));
const AttendancePage = lazy(() => import('@features/attendance/pages/AttendancePage'));
const ExamsPage = lazy(() => import('@features/exams/pages/ExamsPage'));
const FeesPage = lazy(() => import('@features/fees/pages/FeesPage'));
const TimetablePage = lazy(() => import('@features/timetable/pages/TimetablePage'));
const NoticesPage = lazy(() => import('@features/notices/pages/NoticesPage'));
const SettingsPage = lazy(() => import('@features/settings/pages/SettingsPage'));

// Teacher Pages
const TeacherDashboard = lazy(() => import('@features/dashboard/pages/TeacherDashboard'));

// Student Pages
const StudentDashboard = lazy(() => import('@features/dashboard/pages/StudentDashboard'));

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<StudentListPage />} />
        <Route path="students/create" element={<StudentCreatePage />} />
        <Route path="students/:id" element={<StudentDetailPage />} />
        <Route path="students/:id/edit" element={<StudentCreatePage />} />
        <Route path="teachers" element={<TeacherListPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="exams" element={<ExamsPage />} />
        <Route path="fees" element={<FeesPage />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Teacher Routes */}
      <Route path="/teacher" element={<ProtectedRoute allowedRoles={[ROLES.TEACHER]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TeacherDashboard />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="students" element={<StudentListPage />} />
        <Route path="students/:id" element={<StudentDetailPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="exams" element={<ExamsPage />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Student Routes */}
      <Route path="/student" element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]}><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="courses" element={<ClassesPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="results" element={<ExamsPage />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="fees" element={<FeesPage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Default & 404 */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
