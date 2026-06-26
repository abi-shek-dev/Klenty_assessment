# TaskFlow — Premium Task Management SaaS

A production-ready full-stack task management application inspired by Linear, Vercel, and Stripe Dashboard.

![TaskFlow Dashboard](./screenshots/dashboard.png)

---

## 🚀 Tech Stack

### Frontend
- **React 19** + **Vite** — Fast, modern frontend
- **Tailwind CSS** — Utility-first styling with custom design tokens
- **Framer Motion** — Smooth animations and transitions
- **React Router DOM** — Client-side routing
- **React Hook Form** + **Zod** — Form validation
- **Axios** — HTTP client with interceptors
- **Recharts** — Analytics charts
- **React Hot Toast** — Beautiful notifications
- **Lucide React** — Premium icon set

### Backend
- **Node.js** + **Express.js** — REST API server
- **MongoDB** + **Mongoose** — Primary database
- **In-Memory Database** — Automatic fallback (Demo Mode)
- **Helmet** + **CORS** — Security middleware
- **Express Validator** — Server-side validation

---

## 📁 Project Structure

```
Klenty_assessment/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/      # Modal, Button, Badge, EmptyState, ConfirmDialog
│   │   │   ├── dashboard/   # StatCard, TaskCard, TaskList, FilterBar, SortMenu
│   │   │   ├── layout/      # Sidebar, TopNav
│   │   │   ├── modals/      # TaskFormModal, TaskDetailModal, CommandPalette
│   │   │   └── ui/          # SkeletonCard, SkeletonStats
│   │   ├── context/         # ThemeContext, TaskContext
│   │   ├── hooks/           # useDebounce, useAnimatedCounter, useKeyboardShortcuts
│   │   ├── layouts/         # AppLayout
│   │   ├── pages/           # Dashboard, Tasks, Analytics, Settings, NotFound
│   │   ├── routes/          # AppRouter
│   │   ├── services/        # api.js, taskService.js
│   │   ├── styles/          # globals.css
│   │   └── utils/           # helpers.js
│   └── package.json
│
└── server/                  # Express backend
    ├── config/              # db.js (MongoDB + fallback)
    ├── controllers/         # taskController.js
    ├── database/            # inMemoryDb.js
    ├── middleware/          # errorHandler.js, validate.js
    ├── models/              # Task.js
    ├── routes/              # taskRoutes.js
    ├── services/            # taskService.js
    ├── utils/               # apiResponse.js
    └── index.js
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn
- MongoDB (optional — app works without it in Demo Mode)

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

```bash
# server/.env (already included)
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
NODE_ENV=development
```

### 3. Run Development Servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🎯 Features

### Core
- ✅ Full CRUD — Create, Read, Update, Delete tasks
- ✅ Real-time search with text highlighting
- ✅ Filter by Status, Priority, Due Date
- ✅ Sort: Newest, Oldest, Alphabetical, Priority
- ✅ Status toggle on cards (click status icon)
- ✅ Task detail view

### UI/UX
- ✅ Dark Mode (default) + Light Mode with smooth transitions
- ✅ Animated stat cards with number counters
- ✅ Shimmer skeleton loading states
- ✅ Beautiful empty states with SVG illustrations
- ✅ Animated confirmation dialog for delete
- ✅ Collapsible sidebar with hover tooltips
- ✅ Floating Add Task button with glow animation
- ✅ Card hover elevation effects

### Advanced
- ✅ **Ctrl+K** Command Palette with task search + keyboard navigation
- ✅ Analytics page with Pie, Bar, and Area charts
- ✅ Demo Mode badge when MongoDB is unavailable
- ✅ Overdue task detection with visual indicators
- ✅ Responsive design (desktop + tablet + mobile)
- ✅ Toast notifications for all operations

### Backend
- ✅ REST API: `GET /api/tasks`, `POST`, `PUT`, `DELETE`, `GET /api/tasks/stats`
- ✅ MongoDB with Mongoose schema validation
- ✅ Auto in-memory fallback with seeded demo data
- ✅ Centralized error handling
- ✅ Server-side validation with express-validator

---

## 🎨 Design System

| Token | Dark Mode | Light Mode |
|-------|-----------|------------|
| Background | `#0B1120` | `#F8FAFC` |
| Surface | `#111827` | `#FFFFFF` |
| Card | `#1F2937` | `#FFFFFF` |
| Primary | `#6366F1` | `#6366F1` |
| Secondary | `#06B6D4` | `#06B6D4` |
| Success | `#10B981` | `#10B981` |
| Warning | `#F59E0B` | `#F59E0B` |
| Danger | `#F43F5E` | `#F43F5E` |

---

## 🔑 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open Command Palette |
| `Ctrl+N` | Create New Task |
| `Esc` | Close modal / palette |
| `↑ ↓` | Navigate command palette |
| `Enter` | Select command |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Get all tasks (search, filter, sort, paginate) |
| `GET` | `/api/tasks/stats` | Get task statistics |
| `GET` | `/api/tasks/:id` | Get single task |
| `POST` | `/api/tasks` | Create task |
| `PUT` | `/api/tasks/:id` | Update task |
| `DELETE` | `/api/tasks/:id` | Delete task |
| `GET` | `/api/health` | Health check + DB status |

### Query Parameters for `GET /api/tasks`

| Param | Example | Description |
|-------|---------|-------------|
| `search` | `?search=design` | Search title and description |
| `status` | `?status=pending` | Filter by status |
| `priority` | `?priority=high` | Filter by priority |
| `sort` | `?sort=newest` | Sort order |
| `page` | `?page=1` | Pagination page |
| `limit` | `?limit=20` | Items per page |

---

## 🧪 In-Memory Database (Demo Mode)

If MongoDB is unavailable, the app automatically switches to an in-memory store seeded with 8 sample tasks. A **"Demo Mode"** badge appears in the top navigation. All CRUD operations work normally — data resets on server restart.

---

Made with ❤️ for the Klenty Assessment
