# PulseWorks-AI — Internship CRUD Tasks

The original React/Vite application structure and existing landing, login and registration pages are retained. The employee CRUD feature is added as a separate API and frontend page. Task 3 has not been implemented.

## Employee CRUD included

- **Create:** `POST /api/employees`
- **Read all:** `GET /api/employees`
- **Read one:** `GET /api/employees/:id`
- **Update:** `PUT /api/employees/:id`
- **Delete:** `DELETE /api/employees/:id`

Employee fields: `name` (required), `email` (required and unique), `position`, and `department`.

## 1. Configure MongoDB and authentication

1. Open `server/.env.example` and copy it to `server/.env`.
2. Replace `MONGODB_URI` with your MongoDB Atlas connection string.
3. Set `JWT_SECRET` to a random secret of at least 32 characters.
4. In MongoDB Atlas, allow your development IP address under Network Access and create a database user.
5. Do not share or commit your real database password or JWT secret.

Example `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/pulseworks?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=your_random_secret_at_least_32_characters_long
```

Registration and sign-in use MongoDB. Passwords are stored as bcrypt hashes. The API provides `POST /api/auth/register` and `POST /api/auth/login`.

## 2. Start the backend

Open a terminal in the `server` folder:

```bash
npm install
npm run dev
```

The API starts at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 3. Start the frontend

Open a second terminal in the `pulseworkai` folder:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). Select **Employees** in the navigation or visit `/employees`.

## API examples

Create an employee:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "position": "Software Engineer",
  "department": "Engineering"
}
```

The employee screen supports adding, listing, searching, editing, and deleting records. Duplicate email addresses and invalid IDs return clear API errors.

## Notes

- Frontend API base URL defaults to `http://localhost:5000/api`. Override it by creating a frontend `.env` file with `VITE_API_URL=http://localhost:5000/api`.
- Backend and frontend must both be running, and MongoDB Atlas must be reachable.
- Task 3 was intentionally left untouched.

## Cloudinary employee photos

Set these values in `server/.env`:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

The employee form accepts PNG or JPG images up to 5 MB. Images are uploaded to the `pulseworkai/employees` Cloudinary folder. Replacing or deleting an employee photo removes the previous Cloudinary asset.
