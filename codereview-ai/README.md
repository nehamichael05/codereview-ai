# CodeReview AI 🤖

An AI-powered code review tool built with React + FastAPI + Claude AI.

Paste your code, pick a language, and get instant feedback on bugs, performance, style, and improvements.

---

## Project Structure

```
codereview-ai/
├── frontend/        ← React + Vite + Tailwind (deploy to Vercel)
└── backend/         ← FastAPI + Claude API (deploy to Render)
```

---

## Step 1 — Get Your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click **API Keys** in the left sidebar
4. Click **Create Key** → give it a name like "codereview-ai"
5. Copy the key (starts with `sk-ant-...`) — save it somewhere safe!

---

## Step 2 — Run Locally (Optional)

### Backend
```bash
cd backend
pip install -r requirements.txt
ANTHROPIC_API_KEY=sk-ant-your-key-here uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: set VITE_API_URL=http://localhost:8000
npm run dev
```

---

## Step 3 — Push to GitHub

1. Go to https://github.com → click **New repository**
2. Name it `codereview-ai` → click **Create repository**
3. Open your terminal in the `codereview-ai` folder:

```bash
git init
git add .
git commit -m "Initial commit - CodeReview AI"
git remote add origin https://github.com/YOUR_USERNAME/codereview-ai.git
git push -u origin main
```

---

## Step 4 — Deploy Backend to Render

1. Go to https://render.com → Sign up / Log in
2. Click **New** → **Web Service**
3. Connect your GitHub → select `codereview-ai`
4. Fill in these settings:
   - **Name:** `codereview-ai-backend`
   - **Root Directory:** `backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Scroll down to **Environment Variables** → Add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your `sk-ant-...` key
6. Click **Create Web Service**
7. Wait ~3 minutes → copy the URL (e.g. `https://codereview-ai-backend.onrender.com`)

---

## Step 5 — Deploy Frontend to Vercel

1. Go to https://vercel.com → Sign up / Log in
2. Click **Add New Project** → Import `codereview-ai` from GitHub
3. Set **Root Directory** to `frontend`
4. Under **Environment Variables** → Add:
   - Key: `VITE_API_URL`
   - Value: your Render backend URL from Step 4
5. Click **Deploy**
6. Done! Your live URL will be something like `https://codereview-ai.vercel.app`

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React, React Markdown
- **Backend:** FastAPI, Python, Anthropic SDK
- **AI:** Claude Sonnet (claude-sonnet-4-6)
- **Hosting:** Vercel (frontend) + Render (backend)
