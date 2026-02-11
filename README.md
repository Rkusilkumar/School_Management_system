# School Management System (SMS)

A production-grade, enterprise-level SaaS School Management System built with **React 19 + Vite**.

## Architecture

- **State Management**: Redux Toolkit (chosen over Context API for scalability, DevTools, middleware support, and async thunks)
- **Routing**: React Router v7 with lazy loading, role-based guards
- **HTTP Client**: Axios with interceptors (auto token attach, global error handling)
- **Styling**: CSS Modules (scoped, no class conflicts, zero runtime cost)
- **Structure**: Feature-based architecture (each module is self-contained)

## Tech Stack

| Layer          | Technology               |
|----------------|--------------------------|
| Framework      | React 19                 |
| Build Tool     | Vite 6                   |
| State          | Redux Toolkit            |
| Router         | React Router v7          |
| HTTP           | Axios                    |
| Styling        | CSS Modules              |
| Notifications  | React Hot Toast          |
| Icons          | React Icons              |
| Charts         | Chart.js + react-chartjs-2 |
| Date           | Day.js                   |

## Folder Structure

```
src/
├── assets/styles/       # Global CSS
├── components/
│   ├── common/          # Reusable UI components (Button, Modal, DataTable, etc.)
│   ├── feedback/        # ErrorBoundary, Toast
│   └── guards/          # ProtectedRoute, GuestRoute
├── config/              # Env config, navigation config
├── constants/           # Roles, API endpoints, status enums
├── features/            # Feature modules (auth, dashboard, students, teachers, etc.)
│   └── [feature]/
│       ├── api/         # Feature-specific API calls
│       ├── components/  # Feature-specific components
│       ├── hooks/       # Feature-specific hooks
│       ├── pages/       # Route pages
│       └── slices/      # Redux slices
├── hooks/               # Shared hooks (useForm, useDebounce, etc.)
├── layouts/             # AuthLayout, DashboardLayout
├── routes/              # App routing configuration
├── services/api/        # Axios instance + all API services
├── store/               # Redux store configuration
└── utils/               # Helpers (formatters, validators, token, cn)
```

## Roles

| Role    | Dashboard              | Modules                                            |
|---------|------------------------|----------------------------------------------------|
| Admin   | Full overview          | Students, Teachers, Classes, Attendance, Exams, Fees, Timetable, Notices, Settings |
| Teacher | Class-focused          | My Classes, Students, Attendance, Exams, Timetable, Notices |
| Student | Personal overview      | Courses, Attendance, Results, Timetable, Fees, Notices |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Environment Variables

Copy `.env.example` to `.env` and update:

```
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_API_TIMEOUT=30000
VITE_APP_NAME=School Management System
```

## Backend Integration

All API calls go through `src/services/api/axiosInstance.js`. The Axios interceptor:
- Attaches JWT token to every request
- Handles 401 (redirects to login)
- Shows toast for 403, 404, 500 errors
- Returns `response.data` directly (no need to unwrap)

Connect your Node.js/Express/Laravel backend by updating `VITE_API_BASE_URL` in `.env`.

## Why Redux Toolkit over Context?

1. **DevTools** — Time-travel debugging, action history
2. **Middleware** — Thunks for async, logging, error handling
3. **Performance** — Selective re-renders via `useSelector`
4. **Scalability** — Feature-sliced pattern scales to 50+ modules
5. **Ecosystem** — RTK Query can be added for caching

---

Built with enterprise patterns used at companies like Meta, Google, and Microsoft.
