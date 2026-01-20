# 🚀 Quick Deployment Guide

## Recommended: Vercel (Frontend) + Railway (Backend)

This is the easiest and most reliable option for your stack.

> **💡 Looking for alternatives to Railway?** Check out `BACKEND_DEPLOYMENT_OPTIONS.md` for Render, Fly.io, DigitalOcean, Cyclic, Koyeb, and more!

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure you have:
- [ ] GitHub repository with your code pushed
- [ ] Supabase project set up with database
- [ ] All environment variables ready

---

## 🔧 Step 1: Deploy Backend to Railway

### 1.1 Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"

### 1.2 Connect Your Repository
1. Select "Deploy from GitHub repo"
2. Choose your repository
3. Select the **`backend`** folder (not root!)

### 1.3 Configure Environment Variables
In Railway dashboard → Variables tab, add:

```env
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

**Important:**
- Generate a strong `JWT_SECRET` (use: `openssl rand -base64 32` or online generator)
- Get Supabase keys from: Supabase Dashboard → Settings → API
- Get `LLM_API_KEY` from your DeepSeek account

### 1.4 Set Build Settings
- **Root Directory**: `backend`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

### 1.5 Deploy
1. Railway will auto-deploy
2. Wait for build to complete
3. Copy your backend URL (e.g., `https://your-backend.up.railway.app`)
4. Test: Visit `https://your-backend.up.railway.app/api/health`

---

## 🎨 Step 2: Deploy Frontend to Vercel

### 2.1 Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New Project"

### 2.2 Import Your Repository
1. Select your GitHub repository
2. **Root Directory**: Set to `frontend` (important!)
3. Framework Preset: Next.js (auto-detected)

### 2.3 Configure Environment Variables
In Vercel dashboard → Settings → Environment Variables, add:

```env
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
```

**Replace `your-backend.up.railway.app` with your actual Railway backend URL!**

### 2.4 Deploy
1. Click "Deploy"
2. Wait for build (2-3 minutes)
3. You'll get a URL like `https://your-app.vercel.app`

### 2.5 Update Backend CORS
1. Go back to Railway
2. Update `FRONTEND_URL` variable to your Vercel URL
3. Redeploy backend (Railway auto-redeploys on env change)

---

## ✅ Step 3: Verify Deployment

### Test Backend
```bash
curl https://your-backend.up.railway.app/api/health
```
Should return: `{"status":"ok","message":"Onboarding API is running"}`

### Test Frontend
1. Visit your Vercel URL
2. Try logging in
3. Check browser console for errors
4. Test chat functionality

---

## 🔐 Environment Variables Reference

### Backend (Railway)
```env
PORT=5000
NODE_ENV=production
JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
FRONTEND_URL=https://your-app.vercel.app
SUPABASE_URL=https://wonwqeovmnwikofnewjv.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sb_secret_KdvxcJUdLMFPpu_nRGIh2Q_YrAXqAUr
SUPABASE_ANON_KEY=sb_publishable_P-ybaJXnBB86e2B8pvUERw_Hf3HMS5R
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

### Frontend (Vercel)
```env
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
```

---

## 🐛 Troubleshooting

### Backend Issues
- **Build fails**: Check Railway logs, ensure `npm run build` works locally
- **Port error**: Make sure `PORT` env var is set (Railway auto-assigns, but set it anyway)
- **Database error**: Verify Supabase credentials are correct

### Frontend Issues
- **API calls fail**: Check `NEXT_PUBLIC_API_URL` is correct
- **CORS errors**: Update `FRONTEND_URL` in backend and redeploy
- **Build fails**: Check Vercel build logs, ensure all dependencies are in `package.json`

### Common Fixes
1. **Clear build cache**: In Vercel/Railway, trigger a new deployment
2. **Check logs**: Always check deployment logs for specific errors
3. **Test locally first**: Make sure everything works locally before deploying

---

## 💰 Cost Estimate

- **Vercel**: Free (Hobby plan) - Unlimited deployments
- **Railway**: $5/month free credit (usually enough for small apps)
- **Supabase**: Free tier (generous limits)
- **Total**: ~$0-5/month

---

## 📝 Post-Deployment Checklist

- [ ] Backend health check works
- [ ] Frontend loads correctly
- [ ] Login works
- [ ] Dashboard loads
- [ ] Chat functionality works
- [ ] All API calls succeed
- [ ] No CORS errors in console
- [ ] Database operations work

---

## 🆘 Need Help?

If you encounter issues:
1. Check deployment logs in Railway/Vercel
2. Verify all environment variables are set
3. Test backend API directly (use Postman/curl)
4. Check browser console for frontend errors

---

## 🎯 Quick Commands

### Generate JWT Secret (for Railway)
```bash
# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

# Or use online: https://randomkeygen.com/
```

### Test Backend Health
```bash
curl https://your-backend.up.railway.app/api/health
```

### Test API Endpoint
```bash
curl https://your-backend.up.railway.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

---

Good luck with your deployment! 🚀
