# 🚀 Push to GitHub - Quick Guide

## Option 1: Automated Script (Recommended)

Run the PowerShell script:

```powershell
cd streak100-project
./push-to-github.ps1
```

The script will:
- ✅ Check if Git is installed
- ✅ Initialize Git repository
- ✅ Verify .gitignore exists
- ✅ Add all files
- ✅ Create initial commit
- ✅ Add remote repository
- ✅ Push to GitHub

## Option 2: Manual Steps

### 1. Create GitHub Repository

Go to https://github.com/new and create a new repository named `streak100-project`

**Important:** Do NOT initialize with README, .gitignore, or license

### 2. Initialize Git

```bash
cd streak100-project
git init
```

### 3. Add Files

```bash
git add .
git status
```

### 4. Commit

```bash
git commit -m "Initial commit: Streak100 habit tracking app"
```

### 5. Add Remote

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/streak100-project.git
```

### 6. Push

```bash
git branch -M main
git push -u origin main
```

## ⚠️ Before Pushing - Security Checklist

Make sure these are in `.gitignore`:

- ✅ `node_modules/`
- ✅ `.env` files
- ✅ `dist/` folders
- ✅ `*.log` files

**Never commit:**
- Supabase credentials
- JWT secrets
- API keys
- Passwords

## 📝 After Pushing

1. Update README.md with your GitHub username
2. Add your contact information
3. Add screenshots (optional)
4. Configure repository settings

## 🔗 Your Repository URL

After pushing, your project will be at:
```
https://github.com/YOUR_USERNAME/streak100-project
```

## 📚 Detailed Guide

For more detailed instructions, see [GITHUB_SETUP.md](GITHUB_SETUP.md)

## 🆘 Need Help?

- [GitHub Docs](https://docs.github.com/en/get-started/quickstart/create-a-repo)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Support](https://support.github.com/)

---

Happy coding! 🎉
