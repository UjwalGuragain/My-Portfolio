# My Portfolio
###You can visit my portfolio at ujwalguragain.com.np
## Stack

- Frontend: React 19, Vite, Tailwind CSS, React Router, Framer Motion, Axios, React Icons, Lenis
- Backend: Django, Django REST Framework, PostgreSQL, Django Admin
- Deployment: Vercel frontend, Render backend, domain `ujwalguragain.com.np`

## Structure

- `frontend/` - React application
- `backend/` - Django REST API

## Local setup

### Backend

1. Create and activate a virtual environment.
2. Install `backend/requirements.txt`.
3. Run `python manage.py migrate`.
4. Seed the portfolio with `python manage.py seed_portfolio`.
5. Create an admin user with `python manage.py createsuperuser`.
6. Start the server with `python manage.py runserver`.

### Frontend

1. Install dependencies in `frontend/`.
2. Set `VITE_API_URL` to your backend API, for example `http://localhost:8000/api`.
3. Run `npm run dev`.
