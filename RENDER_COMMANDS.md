# ✅ Render Build & Start Commands

## Correct Configuration

### Build Command
```
npm install && npm run build
```

**What this does:**
- `npm install` - Installs all dependencies
- `npm run build` - Compiles TypeScript (`tsc`) → creates `dist/` folder with compiled JavaScript

### Start Command
```
npm start
```

**What this does:**
- Runs `node dist/server.js` (from your package.json)
- Starts your Express server on the assigned port

---

## ❌ Common Mistakes

### WRONG ❌
- Build Command: `npm start` ← This tries to start the server during build!
- Start Command: (empty) ← Nothing to run!

### CORRECT ✅
- Build Command: `npm install && npm run build` ← Compiles code
- Start Command: `npm start` ← Runs server

---

## 📋 Step-by-Step in Render Dashboard

1. Go to your service → **Settings** tab
2. Scroll to **Build & Deploy** section
3. Set **Root Directory**: `backend`
4. Set **Build Command**: `npm install && npm run build`
5. Set **Start Command**: `npm start`
6. Click **Save Changes**
7. Go to **Manual Deploy** → **Deploy latest commit**

---

## 🔍 How to Verify

After deploying, check the **Logs** tab. You should see:

```
✅ Installing dependencies...
✅ Running 'npm install && npm run build'
✅ > tsc
✅ Build successful 🎉
✅ Running 'npm start'
✅ > node dist/server.js
✅ 🚀 Server running on port XXXX
```

If you see `npm start` in the build logs, that's wrong! It should only appear in the start phase.

---

## 🎯 Summary

| Field | Value |
|-------|-------|
| **Root Directory** | `backend` |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |

That's it! 🚀
