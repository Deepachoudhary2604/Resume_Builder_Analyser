# Resume Builder — Server

Quick steps to run locally for development:

1. Install dependencies

```powershell
cd d:\Resume_Project\Resume_Builder\server
npm install
```

2. Create a `.env` in the `server` folder (don't commit it). Required keys:

- `JWT_SECRET` - a long random secret (required for auth)
- `GEMINI_API_KEY` - preferred (Google Gemini) or `OPENAI_API_KEY` as fallback
- `MONGODB_URI` - optional. If omitted the app will try `mongodb://localhost:27017/resume_builder` then an in-memory DB.
- `PORT` - optional (defaults to `3000`)

Example `.env` (local only):

```
JWT_SECRET=change_this_to_a_long_random_secret
GEMINI_API_KEY=
OPENAI_API_KEY=
#MONGODB_URI=
PORT=3000
CORS_ORIGIN=*
```

3. Start server (development):

```powershell
npm run server
```

4. Run the built-in smoke tests (waits for DB if needed):

```powershell
node test-smoke.js
```

Notes:
- I commented out the Atlas `MONGODB_URI` in your local `.env` to avoid DNS and IP-whitelist issues during development. Restore it for production and ensure your IP is whitelisted in Atlas.
- `server/.env.example` contains placeholder values.
- If you prefer to use a local MongoDB, set `MONGODB_URI=mongodb://localhost:27017/resume_builder` in `.env`.

If you want, I can also add a GitHub Actions workflow to run smoke tests on push. Would you like that?