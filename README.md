
# Employee Management System

A full-stack Employee Management System built with **React.js** (frontend) and **Node.js + Express.js + MongoDB** (backend). Includes JWT authentication, full CRUD for employee records, image uploads via Cloudinary, search/filter/sort, and a responsive Tailwind CSS UI.

## Tech Stack

**Frontend:** React (Vite), React Router, Redux Toolkit, Axios, Tailwind CSS, React Hot Toast
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt.js, Multer, Cloudinary

## Project Structure

```
employee-management-system/
├── backend/
│   ├── config/          # DB & Cloudinary config
│   ├── controllers/     # Route logic (auth, employees)
│   ├── models/          # Mongoose schemas (User, Employee)
│   ├── routes/          # Express routers
│   ├── middleware/      # JWT auth guard, error handler, multer upload
│   ├── utils/           # Token generator, Cloudinary stream uploader
│   ├── seed.js          # Creates a default admin user
│   └── server.js
└── frontend/
    └── src/
        ├── api/          # Axios instance with JWT interceptor
        ├── app/          # Redux store
        ├── features/     # Redux slices (auth, employees)
        ├── components/   # Navbar, Spinner, ProtectedRoute, EmployeeForm, ConfirmModal
        └── pages/         # Login, Register, Dashboard, EmployeeList, AddEmployee, EditEmployee
```

## 1. Prerequisites

- Node.js 18+
- A MongoDB database — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster
- A free [Cloudinary](https://cloudinary.com/) account (for profile image uploads) — grab your **Cloud Name**, **API Key**, and **API Secret** from the Cloudinary dashboard

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in your real values. Use plain values with **no surrounding quotes**, and make sure the variable is named exactly `MONGO_URI` (not `MONGODB_URI`) since that's what `config/db.js` reads:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_management
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=1d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

> **Using MongoDB Atlas and getting `querySrv ECONNREFUSED` or `ETIMEOUT`?** This is a common Windows/network issue with `mongodb+srv://` DNS lookups, not a code bug. Either run MongoDB locally instead (fastest fix — see the `MONGO_URI` above), or get the non-SRV connection string from Atlas (Connect → Drivers → look for the standard `mongodb://` format with explicit host list) and use that instead.

Create a default admin user so you can log in right away:

```bash
npm run seed
# Creates: admin@gmail.com / admin123
```

Start the API:

```bash
npm run dev      # nodemon, auto-restarts
# or
npm start
```

The API runs at `http://localhost:5000`.

## 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` just needs:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5173`. You can either log in with the seeded admin account (`admin@example.com` / `admin123`) or click **"Create one"** on the login page to register a new account via the `/register` page.

## 4. API Reference

All endpoints are prefixed with `/api`.

| Method | Endpoint             | Description                          | Auth |
|--------|-----------------------|---------------------------------------|------|
| POST   | `/auth/register`      | Create a new user                     | No   |
| POST   | `/auth/login`          | Login, returns JWT                    | No   |
| GET    | `/auth/me`             | Get current logged-in user            | Yes  |
| GET    | `/employees`           | List employees (search/filter/sort/pagination via query params) | Yes  |
| GET    | `/employees/:id`       | Get one employee                      | Yes  |
| POST   | `/employees`           | Create employee (multipart/form-data, `profileImage` optional) | Yes  |
| PUT    | `/employees/:id`       | Update employee                       | Yes  |
| DELETE | `/employees/:id`       | Delete employee                       | Yes  |

**Query params for `GET /employees`:** `search`, `department`, `sortBy`, `sortOrder` (`asc`/`desc`), `page`, `limit`.

> Note: The assignment brief lists `POST /login` etc. at the root — this implementation namespaces all routes under `/api` (e.g. `/api/auth/login`, `/api/employees`) and adds `/api/auth/register` for account creation. This is standard REST practice and is called out here so it doesn't cause confusion when checking against the original spec.

Send the JWT as: `Authorization: Bearer <token>`

## 5. Features Checklist

- [x] JWT login, register, logout, protected dashboard & routes
- [x] Password hashing with bcrypt
- [x] Full employee CRUD (all 8 required fields + optional profile image)
- [x] Cloudinary image upload/replace/delete
- [x] Search by name/email/ID, filter by department, sort by name/salary/joining date
- [x] Pagination
- [x] Redux Toolkit for global state (auth + employees)
- [x] Form validation (frontend) + Mongoose validation (backend)
- [x] Loading spinners, toast notifications, responsive Tailwind UI
- [x] Centralized error handling, environment variables

## 6. Customizing the Dashboard

`frontend/src/pages/Dashboard.jsx` shows a "Recently Added" preview list capped at a fixed number of employees, separate from the "Total Employees" stat card (which always shows the real total count). To change how many rows appear in the preview list, edit the `RECENT_LIMIT` constant near the top of that file — it controls both the API fetch limit and the render cap, so there's only one number to change.

## 7. Building for Production

```bash
cd frontend
npm run build   # outputs to frontend/dist
```

