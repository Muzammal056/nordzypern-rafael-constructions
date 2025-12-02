# Node.js Installation Guide

## Quick Installation

**Node.js is required to run this React website.** Here's how to install it:

### Option 1: Direct Download (Recommended)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS version** (Long Term Support)
   - Choose the Windows Installer (.msi) for your system (64-bit recommended)

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through the installation wizard
   - **IMPORTANT:** Make sure "Add to PATH" is checked (it should be by default)
   - Click "Install"
   - Wait for installation to complete

3. **Verify Installation:**
   - Close and reopen your terminal/PowerShell
   - Run these commands:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., v18.17.0)

### Option 2: Using Chocolatey (If you have it)

```powershell
choco install nodejs-lts
```

### Option 3: Using Winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

## After Installation

1. **Close and reopen your terminal/PowerShell** (required for PATH to update)

2. **Navigate to project directory:**
   ```powershell
   cd "C:\Users\muzam\Downloads\Cursor Data Files-20251121T145223Z-1-001\Cursor Data Files"
   ```

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start the servers:**
   ```powershell
   npm run dev
   ```

5. **Open your browser:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## Troubleshooting

### "node is not recognized" after installation

1. **Restart your computer** (ensures PATH is fully updated)
2. Or manually add Node.js to PATH:
   - Find where Node.js was installed (usually `C:\Program Files\nodejs`)
   - Add it to System Environment Variables PATH

### Installation Issues

- Make sure you're downloading from the official site: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- Run the installer as Administrator if you encounter permission issues

## Need Help?

If you can't install Node.js right now, I can create a simplified static HTML version of the website that can run without Node.js (though it won't have the form functionality).

