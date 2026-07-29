# RTG frontend

This is a React + Vite + Tailwind frontend for the supplied RTG Express backend.

## 1. Install and configure

```bash
npm install
copy .env.example .env
```

Keep `VITE_API_URL=http://localhost:8000` if the backend uses port 8000.

## 2. Start both applications

In one terminal:

```bash
cd backend
npm install
npm run dev
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite address, normally `http://localhost:5173`.

## How data moves

1. A form stores its input in React state (`useState`).
2. On submit, `AuthPage.jsx` constructs the object required by your backend.
3. `api()` in `src/api/api.js` calls `fetch()` and JSON-stringifies that object.
4. Express parses it through `express.json()` and runs the controller.
5. The backend responds with `{ token, user }` or `{ token, captain }`.
6. The frontend saves both to `localStorage`.
7. For `/profile` and `/logout`, `api()` sends `Authorization: Bearer <token>`.
8. Your `authUser` / `authCaptain` middleware verifies the token and returns the profile.

## Backend routes used

| Frontend action | API request |
| --- | --- |
| Rider sign up | `POST /users/register` |
| Rider log in | `POST /users/login` |
| Rider profile | `GET /users/profile` |
| Rider log out | `GET /users/logout` |
| Captain sign up | `POST /captain/register` |
| Captain log in | `POST /captain/login` |
| Captain profile | `GET /captain/profile` |
| Captain log out | `GET /captain/logout` |

## Important note

This project intentionally uses a Bearer token, because your current backend accepts it. `localStorage` is easy for learning, but for a production app prefer a secure, httpOnly cookie and correctly configured CORS.
