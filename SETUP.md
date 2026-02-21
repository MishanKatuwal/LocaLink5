# LocaLink Setup Guide

## Quick Start

### 1. Clone and Install

\`\`\`bash
# Install all dependencies
npm run install:all
\`\`\`

### 2. Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a new cluster
- Get your connection string
- Update `MONGODB_URI` in `server/.env`

### 3. Configure Environment Variables

The `server/.env` file has been created with default values. Update these:

\`\`\`env
# Required: Change JWT secret for production
JWT_SECRET=your_unique_secret_key_here

# Required: Your MongoDB connection
MONGODB_URI=mongodb://localhost:27017/localink
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/localink

# Optional: Email configuration (for password reset)
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_gmail_app_password

# Optional: Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional: Payment gateway
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
\`\`\`

### 4. Run the Application

**Development mode (recommended):**
\`\`\`bash
# Run both frontend and backend together
npm run dev:all
\`\`\`

**Or run separately:**
\`\`\`bash
# Terminal 1 - Frontend
npm run dev:client

# Terminal 2 - Backend
npm run dev:server
\`\`\`

### 5. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/api/health

## Default Test Accounts

After setting up the database, you can create test accounts:

**Admin Account:**
- Email: admin@localink.com
- Password: (create via registration)
- Role: Change to 'admin' in MongoDB

**Organizer Account:**
- Email: organizer@localink.com
- Password: (create via registration)
- Role: Change to 'organizer' in MongoDB

## Project Structure

\`\`\`
LocaLink/
├── client/              # React frontend (Port 5173)
│   ├── src/
│   │   ├── pages/      # All page components
│   │   ├── components/ # Reusable UI components
│   │   └── assets/     # Images and static files
│   └── package.json
│
├── server/              # Express backend (Port 5000)
│   ├── controllers/    # Business logic
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth, validation, etc.
│   └── utils/          # Helper functions
│
└── package.json         # Root scripts
\`\`\`

## Troubleshooting

### Port Already in Use

\`\`\`bash
# Kill process on port 5173 (frontend)
npx kill-port 5173

# Kill process on port 5000 (backend)
npx kill-port 5000
\`\`\`

### MongoDB Connection Issues

1. Check if MongoDB is running: `mongo` or `mongosh`
2. Verify connection string in `.env`
3. For Atlas, check IP whitelist in MongoDB Atlas

### Module Not Found

\`\`\`bash
# Clean install
rm -rf node_modules client/node_modules server/node_modules
npm run install:all
\`\`\`

### CORS Errors

- Ensure `CLIENT_URL` in `server/.env` matches your frontend URL
- Default is `http://localhost:5173`

## Next Steps

1. Seed the database with sample data (optional)
2. Configure email service for password reset
3. Set up Cloudinary for image uploads
4. Integrate payment gateway for production
5. Update JWT_SECRET for security

## Need Help?

Check the README files:
- Root: `README.md`
- Server: `server/README.md`
\`\`\`
