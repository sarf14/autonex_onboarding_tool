# 🔧 Fix 404 Error on Login

## Problem
Getting `404` error when trying to login. This means the frontend is connecting to the backend, but the endpoint isn't found.

---

## ✅ Step 1: Verify Backend URL Format

Your `NEXT_PUBLIC_API_URL` in Vercel should be:
```
https://your-backend.onrender.com/api
```

**NOT:**
- ❌ `https://your-backend.onrender.com` (missing `/api`)
- ❌ `https://your-backend.onrender.com/api/` (trailing slash can cause issues)

---

## ✅ Step 2: Test Backend Endpoints Directly

### Test Health Endpoint
Open in browser or use curl:
```
https://your-backend.onrender.com/api/health
```

**Expected response:**
```json
{
  "status": "ok",
  "message": "Onboarding API is running",
  "database": "connected"
}
```

### Test Login Endpoint
Use Postman, curl, or browser console:
```bash
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

**If you get 404 here too**, the backend routes aren't working.

---

## ✅ Step 3: Check Backend Deployment

### In Render Dashboard:

1. **Check Logs**
   - Go to your backend service → **Logs** tab
   - Look for: `🚀 Server running on port XXXX`
   - If you don't see this, the server didn't start properly

2. **Check Environment Variables**
   Make sure all are set:
   ```
   PORT=5000
   NODE_ENV=production
   JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
   FRONTEND_URL=https://your-frontend.vercel.app
   SUPABASE_URL=https://wonwqeovmnwikofnewjv.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=sb_secret_KdvxcJUdLMFPpu_nRGIh2Q_YrAXqAUr
   SUPABASE_ANON_KEY=sb_publishable_P-ybaJXnBB86e2B8pvUERw_Hf3HMS5R
   LLM_API_URL=https://api.deepseek.com/chat/completions
   LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
   LLM_MODEL=deepseek-chat
   ```

3. **Check Build Output**
   Look for errors like:
   - `Error: Cannot find module`
   - `Error: SUPABASE_URL is required`
   - `Error: Missing environment variables`

---

## ✅ Step 4: Verify Frontend API URL

### In Vercel Dashboard:

1. Go to **Settings** → **Environment Variables**
2. Check `NEXT_PUBLIC_API_URL` value:
   - Should be: `https://your-backend.onrender.com/api`
   - Should NOT have trailing slash
   - Should include `/api` at the end

3. **Redeploy** if you changed it

---

## ✅ Step 5: Check Browser Network Tab

1. Open your Vercel frontend
2. Open DevTools (F12) → **Network** tab
3. Try to login
4. Look for the login request:
   - **Request URL**: Should be `https://your-backend.onrender.com/api/auth/login`
   - **Status**: If 404, the URL is wrong or backend route isn't registered

---

## 🐛 Common Issues

### Issue 1: Backend URL Missing `/api`
**Symptom:** 404 on all endpoints  
**Fix:** Set `NEXT_PUBLIC_API_URL` to `https://backend-url/api` (with `/api`)

### Issue 2: Backend Not Running
**Symptom:** Connection refused or timeout  
**Fix:** Check Render logs, ensure server started successfully

### Issue 3: Wrong Backend URL
**Symptom:** 404 or connection error  
**Fix:** Double-check the backend URL in Render dashboard → copy the exact URL

### Issue 4: Routes Not Registered
**Symptom:** Health check works but `/api/auth/login` returns 404  
**Fix:** Check backend logs for route registration errors

---

## 🔍 Debugging Steps

### 1. Test Backend Health
```bash
curl https://your-backend.onrender.com/api/health
```
If this works → backend is running ✅  
If this fails → backend isn't running ❌

### 2. Test Login Endpoint
```bash
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```
If this works → routes are registered ✅  
If 404 → routes aren't registered ❌

### 3. Check Frontend Console
Look for the actual URL being called:
```
Attempting login with: { apiUrl: "..." }
```
Verify it matches your backend URL + `/api`

---

## 📋 Quick Checklist

- [ ] Backend is deployed and running (check Render logs)
- [ ] Health endpoint works: `https://backend-url/api/health`
- [ ] Login endpoint works: `https://backend-url/api/auth/login` (test with curl)
- [ ] `NEXT_PUBLIC_API_URL` in Vercel = `https://backend-url/api` (with `/api`)
- [ ] Frontend has been redeployed after setting env var
- [ ] Browser cache cleared (hard refresh: Ctrl+Shift+R)

---

## 🎯 Expected Flow

1. **Frontend calls:** `https://your-backend.onrender.com/api/auth/login`
2. **Backend receives:** POST request to `/api/auth/login`
3. **Backend route:** `app.use('/api/auth', authRoutes)` → `router.post('/login', ...)`
4. **Result:** Should return 200 with token, not 404

---

## 💡 Still Not Working?

1. **Share backend logs** - Check Render logs for any errors
2. **Share frontend console** - Check what URL is actually being called
3. **Test endpoints directly** - Use curl/Postman to verify backend works
4. **Check Render service status** - Make sure it's "Live" not "Stopped"

---

Good luck! 🚀
