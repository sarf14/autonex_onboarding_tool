# 🔧 Fix Frontend-Backend Connection Issue

## Problem
Your frontend is trying to connect to `localhost:5000` instead of your deployed backend, causing network errors.

## Root Cause
The `NEXT_PUBLIC_API_URL` environment variable is not set in Vercel, so it defaults to `http://localhost:5000/api`.

---

## ✅ Solution: Set Environment Variable in Vercel

### Step 1: Get Your Backend URL

1. Go to your **Render dashboard** (or whatever platform you used)
2. Copy your backend URL (e.g., `https://your-backend.onrender.com`)
3. Add `/api` to the end: `https://your-backend.onrender.com/api`

### Step 2: Set Environment Variable in Vercel

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click on your frontend project

2. **Go to Settings**
   - Click **Settings** tab
   - Click **Environment Variables** in the left sidebar

3. **Add New Variable**
   - Click **Add New**
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://your-backend.onrender.com/api` (replace with your actual backend URL)
   - **Environment**: Select all (Production, Preview, Development)
   - Click **Save**

4. **Redeploy Frontend**
   - Go to **Deployments** tab
   - Click the **3 dots** (⋯) on the latest deployment
   - Click **Redeploy**
   - Or push a new commit to trigger redeploy

---

## ✅ Step 3: Update Backend CORS

Make sure your backend allows requests from your Vercel frontend URL.

### In Render (or your backend platform):

1. Go to your backend service → **Environment** tab
2. Set `FRONTEND_URL` to your Vercel URL:
   ```
   FRONTEND_URL=https://your-frontend.vercel.app
   ```
3. Redeploy backend

---

## 🔍 Verify It's Working

### Check Frontend Console
After redeploying, open your Vercel frontend and check the browser console. You should see:
```
Attempting login with: { email: "...", apiUrl: "https://your-backend.onrender.com/api" }
```

Instead of:
```
Attempting login with: { email: "...", apiUrl: "http://localhost:5000/api" }
```

### Test Login
Try logging in - it should now connect to your deployed backend!

---

## 🐛 Troubleshooting

### Still seeing `localhost:5000`?

1. **Clear browser cache** - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
2. **Check Vercel build logs** - Make sure the env var was included in the build
3. **Verify env var name** - Must be exactly `NEXT_PUBLIC_API_URL` (case-sensitive)
4. **Redeploy** - Environment variables require a new deployment to take effect

### CORS Errors?

If you see CORS errors:
1. Make sure `FRONTEND_URL` in backend matches your Vercel URL exactly
2. Check backend CORS configuration allows your Vercel domain
3. Redeploy backend after updating `FRONTEND_URL`

### Network Error / ERR_BLOCKED_BY_CLIENT?

- **Ad blockers** - Disable ad blockers temporarily to test
- **CORS** - Make sure backend CORS is configured correctly
- **Backend not running** - Verify backend is deployed and accessible

---

## 📋 Quick Checklist

- [ ] Backend is deployed and accessible (test: `https://your-backend.onrender.com/api/health`)
- [ ] `NEXT_PUBLIC_API_URL` is set in Vercel to your backend URL + `/api`
- [ ] `FRONTEND_URL` is set in backend to your Vercel URL
- [ ] Frontend has been redeployed after setting env var
- [ ] Backend has been redeployed after setting `FRONTEND_URL`
- [ ] Browser cache cleared

---

## 🎯 Example Configuration

### Vercel (Frontend) Environment Variables:
```
NEXT_PUBLIC_API_URL=https://autonex-backend.onrender.com/api
```

### Render (Backend) Environment Variables:
```
FRONTEND_URL=https://autonex-frontend.vercel.app
PORT=5000
NODE_ENV=production
JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
SUPABASE_URL=https://wonwqeovmnwikofnewjv.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sb_secret_KdvxcJUdLMFPpu_nRGIh2Q_YrAXqAUr
SUPABASE_ANON_KEY=sb_publishable_P-ybaJXnBB86e2B8pvUERw_Hf3HMS5R
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

---

Good luck! 🚀
