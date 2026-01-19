# 📦 Git Repository Setup & Push Commands

## Step 1: Initialize Git Repository (if not already done)

```bash
cd c:\Users\Sarfaraz\Desktop\autonex_project
git init
```

## Step 2: Create GitHub Repository

### Option A: Using GitHub Website (Easier)
1. Go to https://github.com/new
2. Repository name: `autonex-project` (or any name you prefer)
3. Description: "Autonex Onboarding Platform"
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

### Option B: Using GitHub CLI (if installed)
```bash
gh repo create autonex-project --public --source=. --remote=origin --push
```

## Step 3: Add All Files and Commit

```bash
# Make sure you're in the project root
cd c:\Users\Sarfaraz\Desktop\autonex_project

# Add all files
git add .

# Commit
git commit -m "Initial commit: Autonex onboarding platform with dark theme"
```

## Step 4: Connect to GitHub and Push

### If you created repo via website (Option A):

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/autonex-project.git

# Rename main branch (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### If you used GitHub CLI (Option B):
Already done! Skip to Step 5.

## Step 5: Verify Push

1. Go to your GitHub repository page
2. You should see all your files
3. Verify `.env` files are NOT visible (they should be in `.gitignore`)

---

## 🔄 Future Updates (After Initial Push)

When you make changes and want to push:

```bash
# Add changes
git add .

# Commit
git commit -m "Your commit message here"

# Push
git push
```

---

## 🛠️ Troubleshooting

### If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/autonex-project.git
```

### If you get authentication errors:
1. Use GitHub Personal Access Token instead of password
2. Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### If you need to force push (be careful!):
```bash
git push -u origin main --force
```

---

## ✅ Pre-Push Checklist

Before pushing, make sure:
- [ ] `.env` files are in `.gitignore` (they are!)
- [ ] No sensitive data in code (API keys, passwords)
- [ ] All code is working locally
- [ ] You've tested the build: `npm run build` in both frontend and backend

---

## 📋 Complete Command Sequence

Copy and paste these commands one by one:

```bash
# Navigate to project
cd c:\Users\Sarfaraz\Desktop\autonex_project

# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Autonex onboarding platform"

# Add remote (REPLACE YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/autonex-project.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## 🔐 GitHub Authentication

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your password)
  - Create one: https://github.com/settings/tokens
  - Select "repo" scope
  - Copy token and use as password

---

Good luck! 🚀
