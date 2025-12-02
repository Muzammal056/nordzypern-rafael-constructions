# Deployment Guide - Vercel

This guide will help you deploy your Rafael Constructions website to Vercel (free hosting).

## Prerequisites

1. **GitHub Account** (free) - https://github.com
2. **Vercel Account** (free) - https://vercel.com

## Step-by-Step Deployment

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit - Rafael Constructions website"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the "+" icon in the top right → "New repository"
3. Name it: `nordzypern-rafael-constructions` (or any name you prefer)
4. **Don't** initialize with README, .gitignore, or license
5. Click "Create repository"

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/nordzypern-rafael-constructions.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 4: Deploy to Vercel

1. Go to https://vercel.com and sign in (you can use GitHub to sign in)
2. Click "Add New..." → "Project"
3. Import your GitHub repository (`nordzypern-rafael-constructions`)
4. Vercel will auto-detect the settings:
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
   - **Install Command:** `npm install`
5. Click "Deploy"
6. Wait 2-3 minutes for deployment to complete

### Step 5: Access Your Live Website

Once deployed, Vercel will give you a URL like:
- `https://nordzypern-rafael-constructions.vercel.app`

Your website is now live! 🎉

## API Endpoints

After deployment, your API endpoints will be available at:
- `https://your-site.vercel.app/api/health`
- `https://your-site.vercel.app/api/webinar-signup`
- `https://your-site.vercel.app/api/contact`

## Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `nordzypern.de`)
4. Follow DNS configuration instructions

## Environment Variables (If Needed)

If you need to set environment variables:
1. Go to Vercel project → "Settings" → "Environment Variables"
2. Add variables like:
   - `REACT_APP_API_BASE_URL` (if needed)
   - `REACT_APP_WEBHOOK_URL` (if needed)

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify `npm run build` works locally

### API Not Working
- Check that `api/` folder files are correct
- Verify CORS is enabled in API functions
- Check Vercel function logs

## Updating Your Site

After making changes:
```bash
git add .
git commit -m "Update website"
git push
```

Vercel will automatically redeploy your site!

