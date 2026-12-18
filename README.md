# LearnHub

LearnHub is a MERN learning management system for discovering courses, enrolling as a student, and managing courses as an instructor. It includes JWT authentication, bcrypt password hashing, role-protected dashboards, and an Express/Mongoose REST API.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and a private, random `JWT_SECRET`.
2. Install dependencies from the project root:

   ```sh
   npm install
   ```

3. Start MongoDB, then launch the client and API:

   ```sh
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173). The API health check is at [http://localhost:5000/api/health](http://localhost:5000/api/health).

Public registration creates student accounts. To create an instructor account, choose **Instructor** in the registration form. Admin accounts must be assigned by an existing administrator; for a class demo, update a user's `role` to `admin` in MongoDB after registering.

## Production build

```sh
npm run build
npm start
```

Configure the production `MONGODB_URI` and `JWT_SECRET` in the hosting provider's environment settings. The API serves the built client from `client/dist` when that directory exists.

## Deploy to Render

The included `render.yaml` deploys the React build and Express API as one web service.

1. Push this repository to GitHub and create a new **Blueprint** in Render using the repository.
2. Enter the MongoDB Atlas connection string when Render prompts for `MONGODB_URI`. Render generates a private `JWT_SECRET`.
3. In Atlas Network Access, add the outbound IP ranges shown in the Render service settings. Avoid allowing all IPs (`0.0.0.0/0`) for a production database.
4. Deploy and open the Render service URL. Check `/api/health` for the API/database status.

The free Render plan may spin down while idle, so the first request after inactivity can take longer. Vercel would require adapting this Express server to serverless functions; Render keeps the current application structure intact.

## API overview

All endpoints are prefixed with `/api`.

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | Public | API and database status |
| POST | `/register` or `/auth/register` | Public | Register a student or instructor |
| POST | `/auth/login` | Public | Authenticate and receive a JWT |
| GET | `/courses` | Public | Browse courses |
| GET | `/courses/:id` | Public | Course details |
| POST | `/courses` | Instructor, admin | Create a course |
| PUT | `/courses/:id` | Owner, admin | Update a course |
| DELETE | `/courses/:id` | Owner, admin | Delete a course |
| POST | `/enroll` | Student | Enroll in a course |
| GET | `/my-courses` | Student | List enrolled courses and progress |
| GET | `/admin/analytics` | Admin | Course and user totals |
| GET | `/admin/users` | Admin | List users |
| PATCH | `/admin/users/:id/role` | Admin | Change a user's role |

Send protected requests with `Authorization: Bearer <token>`. Course prices are in USD. Passwords are never returned by the API.

## Project structure

```text
client/       React, Vite, React Router, Axios
  src/
    components/
    context/
    pages/
    services/
server/       Express, Mongoose, JWT, bcrypt
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
```

## Evidence for submission

Run the app and capture your own screenshots of the course catalog, course detail, student and instructor dashboards, a protected-route redirect, the API health response, and an enrollment request/response using Postman or another API client. Include those screenshots and your deployment URL in the course PDF report after you deploy the app. Do not include `.env` or real credentials in screenshots or your repository.
