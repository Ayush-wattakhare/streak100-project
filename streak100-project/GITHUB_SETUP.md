# 📦 Push to GitHub - Step by Step Guide

Follow these steps to push your Streak100 project to GitHub.

## Prerequisites

- Git installed on your computer
- GitHub account created
- GitHub repository created (optional - can be done in step 2)

## Step 1: Initialize Git Repository

Open your terminal in the project root directory and run:

```bash
cd streak100-project
git init
```

## Step 2: Create GitHub Repository

### Option A: Via GitHub Website
1. Go to https://github.com/new
2. Repository name: `streak100-project` (or your preferred name)
3. Description: "A modern habit tracking app for 100-day challenges"
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Option B: Via GitHub CLI (if installed)
```bash
gh repo create streak100-project --public --source=. --remote=origin
```

## Step 3: Add Files to Git

```bash
# Add all files
git add .

# Check what will be committed
git status
```

## Step 4: Create First Commit

```bash
git commit -m "Initial commit: Streak100 habit tracking app

- React frontend with Vite
- Node.js/Express backend
- Supabase database integration
- JWT authentication
- Responsive design for mobile and desktop
- Friend system and social features
- Challenge creation and tracking
- Real-time notifications"
```

## Step 5: Add Remote Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/streak100-project.git
```

Or if using SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/streak100-project.git
```

## Step 6: Push to GitHub

```bash
# Push to main branch
git push -u origin main
```

If you get an error about the branch name, try:

```bash
# Rename branch to main if needed
git branch -M main

# Then push
git push -u origin main
```

## Step 7: Verify on GitHub

1. Go to your repository: `https://github.com/YOUR_USERNAME/streak100-project`
2. You should see all your files
3. The README.md will be displayed on the main page

## 🔒 Important: Protect Sensitive Data

Before pushing, make sure these files are in `.gitignore`:

- ✅ `node_modules/`
- ✅ `.env` files
- ✅ `dist/` build folders
- ✅ `.DS_Store` (Mac)
- ✅ `*.log` files

**Never commit:**
- Supabase credentials
- JWT secrets
- API keys
- Database passwords

## 📝 Update README

After pushing, update the README.md with:
1. Your GitHub username in clone URL
2. Your contact information
3. Your Twitter/social media handles
4. Screenshots of your app (optional)

## 🎨 Add Screenshots (Optional)

1. Take screenshots of your app
2. Create a `screenshots` folder
3. Add images to the folder
4. Update README.md with image links:

```markdown
## Screenshots

![Dashboard](screenshots/dashboard.png)
![Challenges](screenshots/challenges.png)
```

## 🏷️ Create a Release (Optional)

```bash
# Tag your first release
git tag -a v1.0.0 -m "First release"
git push origin v1.0.0
```

## 🌿 Create Development Branch

```bash
# Create and switch to dev branch
git checkout -b dev

# Push dev branch
git push -u origin dev
```

## 📋 Future Updates

When making changes:

```bash
# Check status
git status

# Add changes
git add .

# Commit with descriptive message
git commit -m "Add feature: description of changes"

# Push to GitHub
git push
```

## 🔄 Pull Latest Changes

If working from multiple computers:

```bash
git pull origin main
```

## 🚨 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/streak100-project.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

### Error: "Permission denied (publickey)"
Use HTTPS instead of SSH, or set up SSH keys:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/streak100-project.git
```

## ✅ Checklist

- [ ] Git initialized
- [ ] GitHub repository created
- [ ] All files added and committed
- [ ] Remote origin added
- [ ] Pushed to GitHub successfully
- [ ] README.md updated with your info
- [ ] .env files are NOT in the repository
- [ ] Repository is public/private as desired

## 🎉 Done!

Your project is now on GitHub! Share the link:
`https://github.com/YOUR_USERNAME/streak100-project`

---

Need help? Check the [GitHub Docs](https://docs.github.com/en/get-started/quickstart/create-a-repo)
