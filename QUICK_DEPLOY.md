# Quick Deploy to Vercel - Step by Step

## ✅ Project is Ready!

Your project has been prepared for deployment. Follow these steps:

## Step 1: Set Git Identity (One-time setup)

```bash
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

## Step 2: Commit Your Code

```bash
git commit -m "Initial commit - Ready for Vercel deployment"
```

## Step 3: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click **"+"** → **"New repository"**
3. Name: `nordzypern-rafael-constructions`
4. **Don't** check any boxes (no README, .gitignore, license)
5. Click **"Create repository"**

## Step 4: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/nordzypern-rafael-constructions.git
git branch -M main
git push -u origin main
```

*(Replace YOUR_USERNAME with your GitHub username)*

## Step 5: Deploy to Vercel

1. Go to **https://vercel.com**
2. Sign in with **GitHub** (easiest way)
3. Click **"Add New..."** → **"Project"**
4. Click **"Import"** next to your repository
5. Vercel auto-detects everything - just click **"Deploy"**
6. Wait 2-3 minutes ⏳

## 🎉 Done!

Your website will be live at:
- `https://nordzypern-rafael-constructions.vercel.app`

(Or a similar URL - Vercel will show you the exact URL)

## What's Included

✅ Frontend React app  
✅ Backend API endpoints (`/api/webinar-signup`, `/api/contact`, `/api/health`)  
✅ All forms working  
✅ SEO optimized  
✅ Mobile responsive  

## Need Help?

- Check `DEPLOY.md` for detailed instructions
- Vercel docs: https://vercel.com/docs

