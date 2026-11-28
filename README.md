
# Norsk Lær — Norwegian Language Learning Platform

Norsk Lær is a MERN-based web application inspired by the Bildetema (OsloMet) visual dictionary, designed to help users learn Norwegian through interactive vocabulary cards, images, audio pronunciation, and structured language courses from A1 to C1.

The platform includes user authentication, personal learning collections, progress tracking, and an admin dashboard.

## 👩‍💻 My Contribution

My contribution focused on frontend development, including:

- Responsive and user-friendly interface development
- Reusable React components
- REST API integration
- State management with Redux Toolkit and RTK Query
- Client-side routing and navigation
- Course search, filtering, sorting, and pagination
- Interactive vocabulary cards
- User and admin interfaces

## 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui
- Redux Toolkit
- RTK Query
- React Router

### Project Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

## 📁 Project Structure

```text
norsk-laer/
├── server/     Express + MongoDB (Mongoose), JWT, Multer
└── frontend/   React + TypeScript + Vite, Tailwind CSS,
                shadcn/ui, Redux Toolkit, RTK Query, React Router
```

Uploaded images are stored in `server/uploads`.

## 🚀 Installation & Setup

### 1. Prerequisites

MongoDB is required. You can use a local MongoDB instance (`mongodb://127.0.0.1:27017`) or MongoDB Atlas.

Configure `MONGO_URI` in the `server/.env` file.

### 2. Start the Backend

```bash
cd server
npm install
npm run seed
npm run dev
```

The backend runs at `http://localhost:5000`.

**Note:** The seed command clears the existing database and populates it with initial data, including an admin account, 15 courses, and FAQs. Use it only with a development database.

### 3. Start the Frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

Requests to `/api` and `/uploads` are proxied to the backend on port 5000.

### 4. Demo Accounts

The following accounts are available after running the seed command.

| Role | Email | Password |
|---|---|---|
| Admin | admin@norsk.az | admin123 |
| User | user@norsk.az | user1234 |

These credentials are intended for local development and demonstration purposes only.

## ✨ Key Features

### Public Pages

- **Home (`/`):** Hero section, language levels, courses by level, featured courses, and topics.
- **About (`/about`):** Information about the platform.
- **Contact (`/contact`):** Contact form and frequently asked questions.
- **Courses (`/course`):** Course catalog with a filter sidebar, three-column course grid, search, level and topic filters, sorting, and pagination.
- **Course Details (`/course/:id`):** Interactive vocabulary cards, audio pronunciation, written-word visibility toggle, and grid/list views.

### User Features

- User registration and authentication
- Course enrollment
- Personal course collection
- Bookmarking courses
- Interactive vocabulary learning
- Marking words as learned
- Learning progress tracking
- Progress percentages displayed in `/my-collection`

Unauthenticated users are redirected to the registration page when attempting to start or save a course. After authentication, they are redirected back to the original page.

Once enrolled in a course, users gain access to all vocabulary words and can track their learning progress.

### Admin Dashboard (`/admin`)

- Dashboard with statistics and charts
- User management, including roles, blocking, and deletion
- Course management with CRUD operations
- Image uploads and vocabulary management
- Category management
- Contact message management, including read/unread status and replies
- FAQ management

## 🔄 State Management

Redux Toolkit and RTK Query are used to manage application state and API communication.

- `authSlice` — Manages authentication tokens and user information, persisted in localStorage.
- `uiSlice` — Manages grid/list view preferences and written-word visibility, persisted in localStorage.
- `baseApi` (RTK Query) — Handles API requests, caching, and automatic data updates through cache tags.

## 🔗 API Overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/auth/me`, `/api/me/library` | User |
| GET | `/api/courses`, `/api/courses/:id`, `/api/categories`, `/api/faq` | Public |
| POST | `/api/courses/:id/save`, `/enroll`, `/words/:wordId/learn` | User |
| POST | `/api/contact` | Public |
| * | `/api/admin/courses`, `/api/users`, `/api/stats`, Category/FAQ/Message CRUD | Admin |

---

## 📸 Project Screenshots

### 🏠 Home Page

![Home Page](screenshots/home.png)

### 📚 Courses and Filtering

![Courses and Filtering](screenshots/courses.png)

### 🗂️ Vocabulary Cards — Grid View

![Vocabulary Grid View](screenshots/vocabulary-grid.png)

### 📝 Vocabulary Cards — List View

![Vocabulary List View](screenshots/vocabulary-list.png)

### 🔐 Registration Page

![Registration Page](screenshots/register.png)

### 📖 Personal Collection and Learning Progress

![Personal Collection](screenshots/collection.png)

### 📊 Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

### 📱 Mobile View

<p align="center">
  <img src="screenshots/mobile.png" width="300" alt="Mobile View" />
</p>

---

## 👩‍💻 Developer

**Simara Shabanova — Junior Frontend Developer**

- [GitHub](https://github.com/shabanovasimara)
- [LinkedIn](https://www.linkedin.com/in/simara-shabanova)

---

<p align="center">
  Always learning, always building. ✨
</p>
