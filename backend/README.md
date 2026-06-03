# Backend Deployment

This backend is ready for deployment. It uses `server.js` and reads configuration from environment variables.

## Required environment variables
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `PORT` - optional, default is `8080`

## Available scripts
- `npm run dev` - development with nodemon
- `npm start` - production start

## Recommended platforms
### Heroku
1. `heroku create <app-name>`
2. `heroku config:set MONGO_URI="<your-mongo-uri>" JWT_SECRET="<your-jwt-secret>"`
3. `git push heroku main`

### Railway
1. Create a new project on Railway
2. Connect your GitHub repo or deploy from local
3. Add `MONGO_URI` and `JWT_SECRET` in Railway environment variables
4. Railway will use `Procfile` and `npm start`

### Render
1. Create a new Web Service on Render
2. Connect your GitHub repo and choose the `main` branch
3. Render will detect `render.yaml` and use the backend service config
4. Set environment variables `MONGO_URI`, `JWT_SECRET` in the Render dashboard
5. Deploy the service

### Render manifest
This repo includes `render.yaml` at the project root.
- `student-manager-backend` uses `backend` as its root
- `student-manager-frontend` uses `frontend` as its root
- `backend` service uses `npm start`
- `frontend` static site builds with `npm install` + `npm run build`

## Notes
- The backend reads `.env` only locally via `dotenv`
- In production, set env vars in the host provider UI
- Frontend should point to your backend URL via `VITE_API_URL`
