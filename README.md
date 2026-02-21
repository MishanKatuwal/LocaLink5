# LocaLink - Concert Booking Platform

A full-stack concert booking platform built with React, Express.js, and MongoDB.

## 🚀 Quick Start

### Prerequisites
- Node.js v18 or higher
- MongoDB (local or Atlas)
- npm

### Installation & Setup

1. **Install all dependencies:**
\`\`\`bash
npm run install:all
\`\`\`

2. **Configure MongoDB:**
   - **Local:** Install and start MongoDB service
   - **Cloud:** Get connection string from MongoDB Atlas
   - Update `MONGODB_URI` in `server/.env`

3. **Start the application:**
\`\`\`bash
# Run both frontend and backend
npm run dev:all

# OR run separately:
# Terminal 1 - Frontend
npm run dev:client

# Terminal 2 - Backend  
npm run dev:server
\`\`\`

4. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## 📁 Project Structure

\`\`\`
LocaLink/
├── client/              # React + Vite frontend (Port 5173)
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── pages/       # All page components
│   │   │   ├── admin/   # Admin dashboard pages
│   │   │   └── organizer/ # Organizer pages
│   │   ├── components/  # Reusable UI components
│   │   └── assets/      # Images and icons
│   └── package.json
│
├── server/              # Express.js backend (Port 5000)
│   ├── controllers/     # Business logic
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth, validation, errors
│   ├── utils/           # Helper functions
│   ├── config/          # Database, socket config
│   └── package.json
│
└── package.json         # Root scripts
\`\`\`

## ✨ Features

### User Features
- 🎫 Browse concerts and events
- 💺 Interactive seat selection
- 💳 Secure booking and payment
- 👤 User profile management
- 📜 Booking history and tickets
- ⭐ Event ratings and feedback

### Organizer Features
- 🎪 Event management (CRUD)
- 🎤 Artist management
- 📊 Analytics dashboard
- 🎟️ Promotion codes
- 📈 Revenue tracking

### Admin Features
- 👥 User management
- ✅ Event approval
- 📋 Booking oversight
- 📊 System analytics
- 🔧 Platform configuration

## 🛠️ Tech Stack

**Frontend:**
- React 19
- Vite 7
- React Router 7
- Tailwind CSS 4
- Lucide Icons
- React Hot Toast

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.io (real-time)
- Nodemailer (emails)
- QRCode generation
- Cloudinary (images)

## 🔧 Configuration

### Environment Variables

Create `server/.env` (template in `server/.env.example`):

\`\`\`env
# Database
MONGODB_URI=mongodb://localhost:27017/localink

# JWT
JWT_SECRET=your_secret_key_here

# Client
CLIENT_URL=http://localhost:5173

# Email (optional)
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_password

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
\`\`\`

## 📡 API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user
- `POST /auth/forgot-password` - Password reset request

### Events
- `GET /events` - List all events
- `GET /events/:id` - Get event details
- `POST /events` - Create event (Organizer/Admin)
- `PUT /events/:id` - Update event
- `DELETE /events/:id` - Delete event

### Bookings
- `POST /bookings` - Create booking
- `GET /bookings/my-bookings` - User bookings
- `GET /bookings/:id` - Booking details
- `PUT /bookings/:id/cancel` - Cancel booking

### Artists, Venues, Promotions, Feedback
See [server/README.md](./server/README.md) for complete API documentation.

## 🚀 Deployment

### Frontend (Vercel/Netlify)
\`\`\`bash
cd client
npm run build
# Deploy dist/ folder
\`\`\`

### Backend (Heroku/Railway/Render)
\`\`\`bash
cd server
# Set environment variables
# Deploy
\`\`\`

## 🐛 Troubleshooting

**Port already in use:**
\`\`\`bash
npx kill-port 5173  # Frontend
npx kill-port 5000  # Backend
\`\`\`

**MongoDB connection failed:**
- Check if MongoDB is running
- Verify connection string in `.env`
- For Atlas, check IP whitelist

**Module not found:**
\`\`\`bash
rm -rf node_modules client/node_modules server/node_modules
npm run install:all
\`\`\`

## 📝 License

Private - All rights reserved

## 🤝 Contributing

This is a private project. Contact the team for contribution guidelines.
\`\`\`
