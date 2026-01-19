# 🔐 Complete Environment Variables for Deployment

## Backend Environment Variables (Railway)

Copy these EXACTLY into Railway → Variables tab:

```env
PORT=5000
NODE_ENV=production
JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
FRONTEND_URL=https://your-frontend.vercel.app
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-service-role-key-here
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-anon-key-here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

### Where to Get Each Value:

1. **PORT**: `5000` (fixed)
2. **NODE_ENV**: `production` (fixed)
3. **JWT_SECRET**: `oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=` (already provided)
4. **FRONTEND_URL**: Update after Vercel deployment (e.g., `https://your-app.vercel.app`)
5. **SUPABASE_URL**: 
   - Go to Supabase Dashboard → Settings → API
   - Copy "Project URL"
6. **SUPABASE_SERVICE_ROLE_KEY**: 
   - Go to Supabase Dashboard → Settings → API
   - Copy "service_role" key (secret, starts with `eyJhbGci...`)
7. **SUPABASE_ANON_KEY**: 
   - Go to Supabase Dashboard → Settings → API
   - Copy "anon" key (public, starts with `eyJhbGci...`)
8. **LLM_API_URL**: `https://api.deepseek.com/chat/completions` (fixed)
9. **LLM_API_KEY**: `sk-84b78e39161d49e081bb04d0fcc99fd9` (already provided)
10. **LLM_MODEL**: `deepseek-chat` (fixed)

---

## Frontend Environment Variables (Vercel)

Copy this into Vercel → Settings → Environment Variables:

```env
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
```

### Where to Get This Value:

- **NEXT_PUBLIC_API_URL**: 
  - After Railway backend deploys, copy the URL
  - Format: `https://your-project-name.up.railway.app/api`
  - Replace `your-project-name` with your actual Railway project name

---

## 📝 Quick Copy-Paste Format

### For Railway (Backend):
```
PORT=5000
NODE_ENV=production
JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
FRONTEND_URL=https://your-frontend.vercel.app
SUPABASE_URL=your-supabase-url-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
SUPABASE_ANON_KEY=your-anon-key-here
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

### For Vercel (Frontend):
```
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
```

---

## ⚠️ Important Notes

1. **Don't include quotes** around values in Railway/Vercel
2. **Update FRONTEND_URL** in Railway after Vercel deployment
3. **Update NEXT_PUBLIC_API_URL** in Vercel after Railway deployment
4. **Keep secrets secure** - never commit `.env` files to GitHub
