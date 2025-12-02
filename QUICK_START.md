# Quick Start Guide

## Step-by-Step Instructions

### 1. Install Node.js (If Not Already Installed)

**Download:** https://nodejs.org/ (Choose LTS version)

After installation, **close and reopen your terminal**.

### 2. Verify Node.js Installation

Open PowerShell and run:
```powershell
node --version
npm --version
```

If you see version numbers, you're ready!

### 3. Navigate to Project Directory

```powershell
cd "C:\Users\muzam\Downloads\Cursor Data Files-20251121T145223Z-1-001\Cursor Data Files"
```

### 4. Install Dependencies

```powershell
npm install
```

This will take a few minutes the first time.

### 5. Start Both Servers

```powershell
npm run dev
```

You should see:
- Backend server starting on port 3001
- Frontend server starting on port 3000

### 6. Open in Browser

Once you see "Compiled successfully!" in the terminal:

- **Website:** http://localhost:3000
- **API Health Check:** http://localhost:3001/api/health

## What You Should See

✅ Backend console shows: `🚀 Backend server running on http://localhost:3001`
✅ Frontend console shows: `Compiled successfully!`
✅ Browser opens automatically to http://localhost:3000

## If Something Goes Wrong

1. **Make sure ports 3000 and 3001 are not in use**
2. **Check that Node.js is properly installed** (run `node --version`)
3. **Try deleting `node_modules` and reinstalling:**
   ```powershell
   Remove-Item -Recurse -Force node_modules
   npm install
   ```

## Stopping the Servers

Press `Ctrl + C` in the terminal to stop both servers.

