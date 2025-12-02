# Setup Instructions - Rafael Constructions Website

## Prerequisites

1. **Node.js and npm** must be installed
   - Download from: https://nodejs.org/
   - Recommended version: Node.js 18.x or higher
   - Verify installation:
     ```powershell
     node --version
     npm --version
     ```

## Installation Steps

1. **Navigate to the project directory:**
   ```powershell
   cd "Cursor Data Files"
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

   This will install:
   - React and React DOM
   - Express (backend server)
   - CORS (for API communication)
   - Concurrently (to run both servers)

## Running the Application

### Option 1: Run Both Servers Together (Recommended)

```powershell
npm run dev
```

This will start:
- **Backend API** on `http://localhost:3001`
- **Frontend React App** on `http://localhost:3000`

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```powershell
npm run server
```

**Terminal 2 - Frontend:**
```powershell
npm start
```

### Option 3: Use PowerShell Scripts

**Start both servers:**
```powershell
.\start-all.ps1
```

**Or start individually:**
```powershell
.\start-backend.ps1    # Backend only
.\start-frontend.ps1   # Frontend only
```

## Accessing the Application

Once both servers are running:

- **Frontend Website:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Health Check:** http://localhost:3001/api/health

## API Endpoints

The backend provides the following endpoints:

- `POST /api/webinar-signup` - Webinar registration form
- `POST /api/contact` - Contact form submission
- `GET /api/health` - Server health check

## Troubleshooting

### Port Already in Use

If port 3000 or 3001 is already in use:

1. **Change React port:**
   - Create `.env` file in project root
   - Add: `PORT=3002`

2. **Change backend port:**
   - Edit `server.js`
   - Change: `const PORT = process.env.PORT || 3002;`

### Dependencies Not Installing

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Node.js Not Found

- Ensure Node.js is installed
- Restart terminal/PowerShell after installation
- Verify PATH includes Node.js installation directory

## Development Notes

- Backend logs all form submissions to console
- Forms are configured to use local backend API by default
- To use external webhook, set `REACT_APP_WEBHOOK_URL` in `.env` file

## Next Steps

1. Test the forms on the website
2. Check backend console for form submissions
3. Integrate with your CRM/webhook system
4. Deploy to production

