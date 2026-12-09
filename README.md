# Pro-Tasker

Full-stack MERN project management app: users create projects, add tasks, and track status. Ownership-based authorization — you only see and edit your own data.

**Live app:**  https://protaskerfrontend.onrender.com
**API:** https://protasker-qyqu.onrender.com

## Features~

- Register / login with JWT authentication
- Password hashing via bcrypt (w/ pre-save hook)
- Create, read, update, delete projects — ownership enforced on every request
- Create, read, update, delete tasks nested under a project
- Task statuses: To Do, In Progress, Done
- Loading, error, and empty states on every data-driven screen
- Protected routes via React Router

## Tech Stack~

- **Frontend:** React (Vite), React Router, Axios, Context API
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
- **Deployment:** Render (static site for frontend, web service for backend), MongoDB Atlas

## Deployment~

- **Backend:** Render Web Service, root directory `backend`, env vars `MONGO_URI` and `JWT_SECRET` set in Render dashboard.
- **Frontend:** Render Static Site, root directory `frontend`, build `npm install && npm run build`, publish `dist`, rewrite `/*` → `/index.html` for client-side routing.
- **Database:** MongoDB Atlas, IP access `0.0.0.0/0` to allow Render's dynamic IPs.

## Project Structure
pro-tasker/
backend/
controllers/ # Request logic
middleware/ # Auth middleware
models/ # Mongoose schemas
routes/ # URL → controller mappings
server.js # Express entry point
package.json

└── frontend/
src/
api/ # API base URL config
components/
context/ # AuthContext
pages/ # Route components
package.json

## Run Locally~

### Prerequisites
- Node.js 
- MongoDB Atlas cluster 

### Backend/Frontend~

```bash
cd backend/frontend
npm install
# Create .env with:
#   PORT=5000
#   MONGO_URI=<your Atlas connection string>
#   JWT_SECRET=<any long random string>

then npm run dev


## API Endpoints

All `/api/projects` and `/api/projects/:projectId/tasks` routes needs `Authorization: Bearer <token>`.

### Auth

 POST  `/api/auth/register` | Create account, returns user + token |
 POST  `/api/auth/login` | Log in, returns user + token |

### Projects (protected)

 GET  `/api/projects` | List the current user's projects 
 POST  `/api/projects` | Create a project 
 GET  `/api/projects/:id` | Get one (must be owner) 
 PUT  `/api/projects/:id` | Update (must be owner) 
 DELETE  `/api/projects/:id` | Delete (must be owner) 

### Tasks (protected, under projects)

 GET  `/api/projects/:projectId/tasks` | List tasks in a project 
 POST  `/api/projects/:projectId/tasks` | Create a task 
 PUT  `/api/projects/:projectId/tasks/:taskId` | Update a task 
 DELETE  `/api/projects/:projectId/tasks/:taskId` | Delete a task 

**Ownership:**
every protected route first verifies `owner === req.user._id` (projects) or `project.owner === req.user._id` (tasks). Failed check → `404` !


## Notes & Reflection~

**New terms I learned:**
- **Middleware:** a function that runs between request and response for auth.
- **Pre-save hook:** a Mongoose hook that runs before `.save()`, to hash passwords.
- **JWT:** a signed string proving "I am user X" — verifiable only with `JWT_SECRET`.
- **Ownership check:** a query with two conditions (`{ _id, owner }`) so users can't access others' data.
- **`mergeParams: true`:** makes a nested router inherit `:projectId` from the parent.
- **ES Modules:** `import`/`export` syntax; requires `"type": "module"` in `package.json` and `.js` .
- **Vite env vars:** only `VITE_*` is exposed to the browser via `import.meta.env`.

**What made me get stuck:**
- `E11000 duplicate key` from a stale `username` index in the default `test` DB — fixed by naming the DB in `MONGO_URI` and dropping the old collection.
- Nested routers need `mergeParams: true` — otherwise `req.params.projectId` is `undefined`.
- React Router v6 uses `element={<X />}`, not `component={X}`.
- Rewrite (keep URL, swap file) vs Redirect (change URL) — React Router needed rewrite.