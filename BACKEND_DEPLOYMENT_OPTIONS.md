# 🚀 Backend Deployment Options

## Alternative Platforms to Railway

Here are several excellent alternatives for deploying your Node.js backend:

---

## 1. 🎨 Render (Recommended - Free Tier Available)

**Best for:** Easy setup, free tier, automatic HTTPS

### Setup Steps:

1. **Create Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the **`backend`** folder as root directory

3. **Configure Settings**
   - **Name**: `autonex-backend` (or your choice)
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for better performance)

4. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable" for each:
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

5. **Deploy**
   - Click "Create Web Service"
   - Wait for build (3-5 minutes)
   - Your backend URL: `https://autonex-backend.onrender.com`

**Pros:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Auto-deploy on git push
- ✅ Easy to use

**Cons:**
- ⚠️ Free tier spins down after 15 min inactivity (first request may be slow)
- ⚠️ Limited resources on free tier

---

## 2. ✈️ Fly.io (Recommended - Generous Free Tier)

**Best for:** Fast cold starts, global edge deployment

### Setup Steps:

1. **Install Fly CLI**
   ```bash
   # Windows (PowerShell)
   powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
   ```

2. **Login**
   ```bash
   fly auth login
   ```

3. **Initialize Project**
   ```bash
   cd backend
   fly launch
   ```
   - Choose app name
   - Select region
   - Don't deploy yet (we'll configure first)

4. **Create `fly.toml`** (in `backend` folder)
   ```toml
   app = "your-app-name"
   primary_region = "iad"

   [build]

   [http_service]
     internal_port = 5000
     force_https = true
     auto_stop_machines = true
     auto_start_machines = true
     min_machines_running = 0
     processes = ["app"]

   [[vm]]
     cpu_kind = "shared"
     cpus = 1
     memory_mb = 256
   ```

5. **Set Secrets (Environment Variables)**
   ```bash
   fly secrets set PORT=5000
   fly secrets set NODE_ENV=production
   fly secrets set JWT_SECRET=oM9CqH9cFYlrEPuFP/YiaNa1Z8dbbRIM1gd9abJnMao=
   fly secrets set FRONTEND_URL=https://your-frontend.vercel.app
   fly secrets set SUPABASE_URL=https://wonwqeovmnwikofnewjv.supabase.co
   fly secrets set SUPABASE_SERVICE_ROLE_KEY=sb_secret_KdvxcJUdLMFPpu_nRGIh2Q_YrAXqAUr
   fly secrets set SUPABASE_ANON_KEY=sb_publishable_P-ybaJXnBB86e2B8pvUERw_Hf3HMS5R
   fly secrets set LLM_API_URL=https://api.deepseek.com/chat/completions
   fly secrets set LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
   fly secrets set LLM_MODEL=deepseek-chat
   ```

6. **Deploy**
   ```bash
   fly deploy
   ```

**Pros:**
- ✅ Generous free tier (3 shared-cpu VMs)
- ✅ Fast cold starts
- ✅ Global edge network
- ✅ No credit card required for free tier

**Cons:**
- ⚠️ Requires CLI setup
- ⚠️ Slightly more complex initial setup

---

## 3. 🌐 Vercel (Can Host Backend Too!)

**Best for:** If you want everything on one platform

### Setup Steps:

1. **Go to Vercel Dashboard**
   - https://vercel.com
   - Sign up/login

2. **Add New Project**
   - Import your GitHub repository
   - **Root Directory**: Set to `backend`
   - **Framework Preset**: Other

3. **Configure Build Settings**
   - **Build Command**: `npm run build`
   - **Output Directory**: `.` (or leave default)
   - **Install Command**: `npm install`

4. **Add Environment Variables**
   Same as Render above.

5. **Create `vercel.json`** (in `backend` folder)
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "dist/index.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "dist/index.js"
       }
     ]
   }
   ```

**Pros:**
- ✅ Same platform as frontend
- ✅ Free tier available
- ✅ Automatic HTTPS

**Cons:**
- ⚠️ Serverless functions (may need adjustments)
- ⚠️ Better suited for API routes than long-running servers

---

## 4. ☁️ DigitalOcean App Platform

**Best for:** Production apps, predictable pricing

### Setup Steps:

1. **Create Account**
   - Go to https://www.digitalocean.com/products/app-platform
   - Sign up (requires credit card, but has free trial)

2. **Create App**
   - Click "Create App"
   - Connect GitHub repository
   - Select `backend` folder

3. **Configure**
   - **Type**: Web Service
   - **Build Command**: `npm install && npm run build`
   - **Run Command**: `npm start`
   - **Environment Variables**: Add all from Render section above

4. **Deploy**
   - Choose plan (Basic starts at $5/month)
   - Deploy

**Pros:**
- ✅ Reliable and fast
- ✅ Good documentation
- ✅ Predictable pricing

**Cons:**
- ⚠️ Paid (no free tier, but $5/month is reasonable)

---

## 5. 🔄 Cyclic.sh (Serverless)

**Best for:** Simple deployment, automatic scaling

### Setup Steps:

1. **Sign Up**
   - Go to https://cyclic.sh
   - Sign up with GitHub

2. **Create App**
   - Click "New App"
   - Connect repository
   - Select `backend` folder

3. **Environment Variables**
   - Add all variables from Render section above

4. **Deploy**
   - Automatic deployment
   - Get URL: `https://your-app.cyclic.app`

**Pros:**
- ✅ Free tier available
- ✅ Automatic scaling
- ✅ Simple setup

**Cons:**
- ⚠️ Serverless (may need code adjustments)

---

## 6. 🚢 Koyeb

**Best for:** Global edge deployment, Docker support

### Setup Steps:

1. **Sign Up**
   - Go to https://www.koyeb.com
   - Sign up with GitHub

2. **Create App**
   - Click "Create App"
   - Select GitHub repository
   - Choose `backend` folder

3. **Configure**
   - **Build Command**: `npm install && npm run build`
   - **Run Command**: `npm start`
   - Add all environment variables

4. **Deploy**
   - Click "Deploy"
   - Get URL: `https://your-app.koyeb.app`

**Pros:**
- ✅ Free tier available
- ✅ Global edge network
- ✅ Docker support

**Cons:**
- ⚠️ Newer platform (less community resources)

---

## 📊 Comparison Table

| Platform | Free Tier | Ease of Setup | Cold Start | Best For |
|----------|-----------|---------------|------------|----------|
| **Render** | ✅ Yes | ⭐⭐⭐⭐⭐ | Slow (15min) | Beginners |
| **Fly.io** | ✅ Yes | ⭐⭐⭐ | Fast | Production |
| **Vercel** | ✅ Yes | ⭐⭐⭐⭐ | Fast | Full-stack |
| **DigitalOcean** | ❌ No ($5/mo) | ⭐⭐⭐⭐ | Fast | Production |
| **Cyclic** | ✅ Yes | ⭐⭐⭐⭐⭐ | Fast | Simple apps |
| **Koyeb** | ✅ Yes | ⭐⭐⭐⭐ | Fast | Global apps |

---

## 🎯 Recommendation

**For beginners:** Use **Render** - easiest setup, free tier, works out of the box.

**For production:** Use **Fly.io** or **DigitalOcean** - better performance and reliability.

---

## 📝 After Deployment

Regardless of which platform you choose:

1. **Get your backend URL** (e.g., `https://your-backend.onrender.com`)
2. **Update frontend** (`NEXT_PUBLIC_API_URL` in Vercel)
3. **Update backend** (`FRONTEND_URL` in backend env vars)
4. **Test**: Visit `https://your-backend-url/api/health`

---

## 🔧 Environment Variables (Same for All Platforms)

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

---

Good luck with your deployment! 🚀
