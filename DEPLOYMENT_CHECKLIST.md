# ✅ Deployment Checklist

## Before You Start

### 1. Code Preparation
- [ ] All code is committed to GitHub
- [ ] No sensitive data in code (API keys, passwords)
- [ ] `.env` files are in `.gitignore`
- [ ] Build works locally (`npm run build` in both frontend and backend)

### 2. Environment Variables Ready
- [ ] Supabase URL
- [ ] Supabase Service Role Key
- [ ] Supabase Anon Key
- [ ] DeepSeek API Key (already have: `sk-84b78e39161d49e081bb04d0fcc99fd9`)
- [ ] JWT Secret (generate a strong one)

---

## 🚂 Railway Backend Deployment

### Setup
- [ ] Created Railway account
- [ ] Connected GitHub repository
- [ ] Selected `backend` folder as root

### Environment Variables (Railway)
- [ ] `PORT=5000`
- [ ] `NODE_ENV=production`
- [ ] `JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=`
- [ ] `FRONTEND_URL=<will-update-after-vercel>`
- [ ] `SUPABASE_URL=https://wonwqeovmnwikofnewjv.supabase.co`
- [ ] `SUPABASE_SERVICE_ROLE_KEY=sb_secret_KdvxcJUdLMFPpu_nRGIh2Q_YrAXqAUr`
- [ ] `SUPABASE_ANON_KEY=sb_publishable_P-ybaJXnBB86e2B8pvUERw_Hf3HMS5R`
- [ ] `LLM_API_URL=https://api.deepseek.com/chat/completions`
- [ ] `LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9`
- [ ] `LLM_MODEL=deepseek-chat`

### Build Settings
- [ ] Root Directory: `backend`
- [ ] Build Command: `npm install && npm run build`
- [ ] Start Command: `npm start`

### Verification
- [ ] Backend deployed successfully
- [ ] Backend URL copied: `https://________________.up.railway.app`
- [ ] Health check works: `/api/health` returns OK

---

## 🎨 Vercel Frontend Deployment

### Setup
- [ ] Created Vercel account
- [ ] Connected GitHub repository
- [ ] Selected `frontend` folder as root

### Environment Variables (Vercel)
- [ ] `NEXT_PUBLIC_API_URL=https://<your-railway-backend>.up.railway.app/api`

### Build Settings
- [ ] Framework: Next.js (auto-detected)
- [ ] Build Command: `npm run build` (default)
- [ ] Output Directory: `.next` (default)

### Verification
- [ ] Frontend deployed successfully
- [ ] Frontend URL copied: `https://________________.vercel.app`
- [ ] Frontend loads without errors

---

## 🔄 Final Steps

### Update Backend CORS
- [ ] Go back to Railway
- [ ] Update `FRONTEND_URL` to your Vercel URL
- [ ] Backend auto-redeploys

### Test Everything
- [ ] Login works
- [ ] Dashboard loads
- [ ] Chat works
- [ ] Admin panel works (if admin user)
- [ ] Mentor dashboard works (if mentor user)
- [ ] No console errors
- [ ] All API calls succeed

---

## 🐛 If Something Breaks

1. **Check Logs**
   - Railway: Dashboard → Your Service → Logs
   - Vercel: Dashboard → Your Project → Deployments → View Logs

2. **Common Issues**
   - Build fails → Check logs, verify `package.json` scripts
   - API errors → Verify `NEXT_PUBLIC_API_URL` is correct
   - CORS errors → Update `FRONTEND_URL` in Railway
   - Database errors → Verify Supabase credentials

3. **Redeploy**
   - Railway: Click "Redeploy" button
   - Vercel: Push new commit or click "Redeploy"

---

## 📞 Quick Reference

### Generate JWT Secret
```powershell
# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### Test Backend
```bash
curl https://your-backend.up.railway.app/api/health
```

### Your URLs
- Backend: `https://________________.up.railway.app`
- Frontend: `https://________________.vercel.app`

---

Good luck! 🚀
