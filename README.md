# My Portfolio

## Stack

- Frontend: React 19, Vite, Tailwind CSS, React Router, Framer Motion, Axios, React Icons, Lenis
- Backend: Django, Django REST Framework, PostgreSQL, Django Admin
- Deployment: Vercel frontend, Render backend, domain `ujwalguragain.com.np`

## Structure

- `frontend/` - React application
- `backend/` - Django REST API

## Seeded content

The backend includes a repeatable seed command based on the CV you provided.

- Name: Ujwal Guragain
- Email: ujwalguragain436@gmail.com
- GitHub: UjwalGuragain
- Location: Sundarharaincha-12, Morang, Nepal
- Resume source: `backend/media/resume/Ujwal_Guragain_CV.pdf`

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

## Deployment

### Frontend on Vercel

- Set `VITE_API_URL` to the live Render backend API URL.
- Keep `frontend/vercel.json` for SPA rewrites.

### Backend on Render

- Build command: `pip install -r backend/requirements.txt`
- Start command: `python backend/manage.py migrate && python backend/manage.py collectstatic --noinput && gunicorn portfolio_backend.wsgi:application`
- Set `DJANGO_DEBUG=false`, `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `DATABASE_URL`.
- Upload or keep the resume PDF at `backend/media/resume/Ujwal_Guragain_CV.pdf`.

## Remaining input needed

- Your photo file path so I can wire the real avatar image into the site.
- Your exact LinkedIn URL if you want that button to point to the right profile.
