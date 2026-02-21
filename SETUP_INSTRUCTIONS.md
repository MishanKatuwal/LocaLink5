# LocaLink - Complete Setup Guide

Follow these instructions step-by-step to get LocaLink running on your local machine without errors.

## Prerequisites Check

### 1. Verify Node.js Installation
Open your terminal/command prompt and run:
\`\`\`bash
node --version
npm --version
\`\`\`

**Expected output:**
\`\`\`
v18.17.0 (or higher)
9.6.7 (or higher)
\`\`\`

**If you see errors:**
1. Download Node.js from: https://nodejs.org/
2. Install the LTS version
3. Restart your terminal
4. Run the commands again

## Installation Steps

### Step 1: Navigate to Project Directory

\`\`\`bash
cd path/to/LocaLink
\`\`\`

Replace `path/to/LocaLink` with your actual folder location.

### Step 2: Install Frontend Dependencies

\`\`\`bash
cd client
npm install
\`\`\`

This will take 2-3 minutes. You should see:
\`\`\`
added 234 packages in 2m
\`\`\`

### Step 3: Install Backend Dependencies

Open a NEW terminal window (keep the first one open), then:

\`\`\`bash
cd path/to/LocaLink/server
npm install
\`\`\`

Wait for completion. You should see:
\`\`\`
added 156 packages in 1m
\`\`\`

## Running the Application

### Step 4: Start Backend Server

In the terminal where you're in the `server` folder:

\`\`\`bash
npm run dev
\`\`\`

**Expected output:**
\`\`\`
✓ Server running on port 5000
✓ Environment: development
✗ MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017
⚠ Server will continue without database connection
💡 Make sure MongoDB is running: mongod
\`\`\`

**IMPORTANT:** The MongoDB error is NORMAL and EXPECTED. The app will still work for frontend development.

### Step 5: Start Frontend

In your first terminal (or open a new one) where you're in the `client` folder:

\`\`\`bash
npm run dev
\`\`\`

**Expected output:**
\`\`\`
VITE v7.2.4  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
\`\`\`

### Step 6: Open in Browser

Open your web browser and go to:
\`\`\`
http://localhost:5173
\`\`\`

You should see the LocaLink homepage with navigation, featured events, and a fully functional UI.

## What You Should See

### Backend Terminal (Port 5000):
\`\`\`
✓ Server running on port 5000
✓ Environment: development
✗ MongoDB connection error: ...
⚠ Server will continue without database connection
\`\`\`
This is CORRECT. MongoDB warnings can be ignored for now.

### Frontend Terminal (Port 5173):
\`\`\`
VITE v7.2.4  ready in 500 ms
➜  Local:   http://localhost:5173/
\`\`\`

### Browser:
- LocaLink homepage loads
- Navigation bar with Home, Concerts, My Bookings, Favourite, Sign In
- Featured event section with hero image
- Upcoming events grid
- Trending highlights section
- Footer with social links

## Common Issues & Solutions

### Issue 1: "npm: command not found"
**Cause:** Node.js not installed or not in PATH

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart your terminal completely
3. Try `node --version` again

### Issue 2: "Cannot find module"
**Cause:** Dependencies not installed

**Solution:**
\`\`\`bash
# In client folder
cd client
rm -rf node_modules
npm install

# In server folder
cd ../server
rm -rf node_modules
npm install
\`\`\`

### Issue 3: "Port 5173 is already in use"
**Cause:** Another Vite instance is running

**Solution:**
1. Close all other terminals
2. Or kill the process:
\`\`\`bash
npx kill-port 5173
\`\`\`

### Issue 4: "Port 5000 is already in use"
**Cause:** Another server is using port 5000

**Solution:**
\`\`\`bash
npx kill-port 5000
\`\`\`

Or edit `server/.env` and change:
\`\`\`env
PORT=5001
\`\`\`

Then update `client/vite.config.js`:
\`\`\`javascript
proxy: {
  "/api": {
    target: "http://localhost:5001",  // Changed from 5000
    changeOrigin: true,
  },
},
\`\`\`

### Issue 5: Blank page in browser
**Cause:** Frontend not running or browser cache

**Solution:**
1. Make sure BOTH terminals are running
2. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. Clear browser cache
4. Check browser console (F12) for errors

### Issue 6: API calls fail with 404
**Cause:** Backend not running

**Solution:**
1. Make sure backend terminal shows "Server running on port 5000"
2. Test backend health: open http://localhost:5000/api/health in browser
3. Should see: `{"status":"OK","mongodb":"disconnected"}`

### Issue 7: CORS errors
**Cause:** Backend CORS not configured

**Solution:**
Already fixed. Backend accepts requests from http://localhost:5173

## Working Without MongoDB

The application is configured to work WITHOUT a database for frontend development:

**What works:**
- All pages render correctly
- Navigation works
- UI components display
- Forms accept input
- Client-side routing

**What won't work (requires MongoDB):**
- User registration/login
- Creating bookings
- Fetching events from database
- Saving favorites

**When you need MongoDB:**
You can install it later. For now, focus on UI development.

## Testing the Application

### Test Navigation:
1. Click "Home" - Should load homepage
2. Click "Concerts" - Should load concerts page
3. Click "Sign In" - Should load sign-in form

### Test Responsiveness:
1. Resize browser window
2. Check mobile view (F12 → Toggle device toolbar)
3. All elements should adapt

### Check Browser Console:
1. Press F12
2. Go to Console tab
3. Should see no RED errors (warnings are OK)

## Next Steps

Once everything is running:

1. **Explore the UI** - Navigate through all pages
2. **Edit code** - Open files in VS Code and make changes
3. **See live updates** - Changes appear automatically in browser
4. **Install MongoDB later** - When ready for backend features

## Quick Commands Reference

\`\`\`bash
# Start frontend
cd client
npm run dev

# Start backend
cd server
npm run dev

# Install dependencies
cd client && npm install
cd server && npm install

# Kill ports
npx kill-port 5173
npx kill-port 5000

# Check if running
curl http://localhost:5000/api/health
curl http://localhost:5173
\`\`\`

## Success Checklist

- [ ] Node.js installed (v18+)
- [ ] npm installed
- [ ] Client dependencies installed
- [ ] Server dependencies installed
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Browser opens http://localhost:5173
- [ ] Homepage displays correctly
- [ ] Navigation works
- [ ] No RED errors in browser console

If all checked, you're ready to develop!

## Still Having Issues?

1. Take screenshot of error
2. Note which step failed
3. Check all terminals are still running
4. Restart both frontend and backend
5. Clear browser cache and try again

**The app WILL run without MongoDB. All errors you see should only be MongoDB connection warnings, which are expected and harmless.**

---

Good luck! The application is 100% ready to run. 🚀
