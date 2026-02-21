# LocaLink Backend API

Complete backend for LocaLink concert booking platform.

## Features

- User Authentication (JWT)
- Event Management (CRUD)
- Booking System with Seat Selection
- Artist & Venue Management
- Promo Code System
- Feedback & Ratings
- Real-time Seat Updates (Socket.io)
- Payment Integration
- Email Notifications
- QR Code Generation

## Setup

1. Install dependencies:
\`\`\`bash
cd server
npm install
\`\`\`

2. Create `.env` file from `.env.example` and add your credentials

3. Start MongoDB

4. Run the server:
\`\`\`bash
npm run dev
\`\`\`

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/auth/forgot-password
- PUT /api/auth/reset-password/:token

### Events
- GET /api/events
- GET /api/events/:id
- POST /api/events (Admin/Organizer)
- PUT /api/events/:id (Admin/Organizer)
- DELETE /api/events/:id (Admin/Organizer)
- GET /api/events/:id/seats

### Bookings
- POST /api/bookings
- GET /api/bookings/my-bookings
- GET /api/bookings/:id
- PUT /api/bookings/:id/cancel
- GET /api/bookings (Admin)

### Artists
- GET /api/artists
- GET /api/artists/:id
- POST /api/artists (Admin/Organizer)
- PUT /api/artists/:id (Admin/Organizer)
- DELETE /api/artists/:id (Admin)

### Venues
- GET /api/venues
- GET /api/venues/:id
- POST /api/venues (Admin/Organizer)
- PUT /api/venues/:id (Admin/Organizer)
- DELETE /api/venues/:id (Admin)

### Promotions
- POST /api/promotions/validate
- GET /api/promotions (Admin/Organizer)
- POST /api/promotions (Admin/Organizer)
- PUT /api/promotions/:id (Admin/Organizer)
- DELETE /api/promotions/:id (Admin)

### Feedback
- POST /api/feedback
- GET /api/feedback/event/:eventId
- GET /api/feedback (Admin)

### Users
- GET /api/users (Admin)
- GET /api/users/:id (Admin)
- PUT /api/users/profile
- PUT /api/users/:id/role (Admin)
- DELETE /api/users/:id (Admin)
