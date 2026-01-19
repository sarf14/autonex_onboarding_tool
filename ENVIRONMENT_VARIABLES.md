# Environment Variables Guide

## Frontend Environment Variables

Create `frontend/.env.local` file:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**For Production:**
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api
```

**Note:** In Next.js, environment variables that start with `NEXT_PUBLIC_` are exposed to the browser. Never put sensitive keys here.

---

## Backend Environment Variables

Create `backend/.env` file:

```env
# Database Connection (PostgreSQL)
# For Supabase: Get from Settings > Database > Connection String
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"

# Direct URL for connection pooling (Supabase)
# Use same as DATABASE_URL for local development
DIRECT_URL="postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"

# JWT Secret (Generate a secure random string)
# Use: openssl rand -base64 32
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL="http://localhost:3000"

# LLM API Configuration (for Support Chat)
# Get your API key from https://console.groq.com/keys
GROQ_API_KEY="gsk-your-api-key-here"
# Optional: Use different LLM provider or model
# LLM_API_KEY="your-api-key"
# LLM_API_URL="https://api.groq.com/openai/v1/chat/completions"
# LLM_MODEL="llama-3.1-70b-versatile"
# Other Groq models: "mixtral-8x7b-32768", "llama-3.1-8b-instant"
```

**For Production:**
```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
DIRECT_URL="postgresql://user:password@host:5432/dbname"
JWT_SECRET="[GENERATE_SECURE_RANDOM_STRING]"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV=production
FRONTEND_URL="https://your-frontend-domain.com"
```

---

## Required API Keys / Services

### 1. Database (Required)
**Option A: Supabase (Recommended)**
- Go to https://supabase.com
- Create account and project
- Get connection string from Settings > Database
- No API key needed, just connection string

**Option B: Local PostgreSQL**
- Install PostgreSQL locally
- Create database: `createdb onboarding_db`
- Use: `postgresql://postgres:password@localhost:5432/onboarding_db`

**Option C: Railway PostgreSQL**
- Go to https://railway.app
- Create PostgreSQL database
- Get connection string from database settings

### 2. JWT Secret (Required)
Generate a secure random string:
```bash
openssl rand -base64 32
```
Or use an online generator. This is used to sign JWT tokens.

### 3. Email Service (Optional - for future notifications)
If you want to add email notifications later:
- **Resend:** Get API key from https://resend.com
- **SendGrid:** Get API key from https://sendgrid.com
- **AWS SES:** Configure AWS credentials

### 4. LLM API (Required for Support Chat)
For the support assistant chat feature:
- **Groq (Default):** Get API key from https://console.groq.com/keys
  - Add to backend/.env as: `GROQ_API_KEY=gsk_...`
  - Default model: `llama-3.1-70b-versatile`
  - Other Groq models: `mixtral-8x7b-32768`, `llama-3.1-8b-instant`
- **Alternative:** Any OpenAI-compatible API
  - Set `LLM_API_KEY` and `LLM_API_URL` in backend/.env
  - Set `LLM_MODEL` (default: llama-3.1-70b-versatile)

### 5. File Storage (Optional - for reports/files)
If you want to store files:
- **AWS S3:** AWS Access Key ID and Secret
- **Cloudinary:** Cloud name, API Key, API Secret
- **Supabase Storage:** Included with Supabase account

---

## Quick Setup Guide

### Step 1: Database Setup (Choose one)

**Supabase (Easiest):**
1. Sign up at https://supabase.com
2. Create new project
3. Wait for database to be ready
4. Go to Settings > Database
5. Copy "Connection string" (URI format)
6. Paste into `backend/.env` as `DATABASE_URL`

**Local PostgreSQL:**
1. Install PostgreSQL
2. Create database: `createdb onboarding_db`
3. Use: `postgresql://postgres:yourpassword@localhost:5432/onboarding_db`

### Step 2: Generate JWT Secret
```bash
openssl rand -base64 32
```
Copy the output and paste into `backend/.env` as `JWT_SECRET`

### Step 3: Create Environment Files

**Frontend:**
```bash
cd frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

**Backend:**
```bash
cd backend
cp .env.example .env
# Edit .env and add your DATABASE_URL and JWT_SECRET
```

### Step 4: Run Database Migrations
```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed  # Creates default users
```

---

## Environment Variables Summary

### Frontend (.env.local)
- `NEXT_PUBLIC_API_URL` - Backend API URL

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string ⚠️ REQUIRED
- `DIRECT_URL` - Direct database URL (same as DATABASE_URL for local)
- `JWT_SECRET` - Secret for signing tokens ⚠️ REQUIRED
- `JWT_EXPIRES_IN` - Token expiration (default: 7d)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS
- `GROQ_API_KEY` - Groq API key for support chat ⚠️ REQUIRED for chat feature
- `LLM_API_URL` - Optional: Custom LLM API URL (default: Groq)
- `LLM_MODEL` - Optional: LLM model name (default: llama-3.1-70b-versatile)

---

## Security Notes

1. **Never commit .env files** - They're in .gitignore
2. **JWT_SECRET** - Must be strong and secret in production
3. **DATABASE_URL** - Contains password, keep secure
4. **NEXT_PUBLIC_*** - Only use for non-sensitive public values
5. **Production** - Use environment variables from hosting platform (Vercel, Railway, etc.)

---

## Testing Without Database

If you want to test the frontend without setting up database first:

1. Create `frontend/.env.local` with API URL
2. Start frontend: `npm run dev`
3. Frontend will try to connect to backend
4. Backend will fail without database, but you can see the UI

For full functionality, you need the database set up.
