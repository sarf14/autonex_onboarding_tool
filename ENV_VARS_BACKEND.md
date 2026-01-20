# 🔐 Backend Environment Variables (Railway)

Copy these EXACTLY into Railway → Variables tab:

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

## 📝 Instructions:
1. Go to Railway dashboard → Your Project → Variables tab
2. Click "New Variable" for each one
3. Copy-paste each line exactly as shown above
4. **Supabase Keys**: Already configured (no action needed)
5. Replace `your-frontend.vercel.app` with your actual Vercel URL (after frontend deploys)
