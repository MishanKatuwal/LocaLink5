# Database Setup Guide for LocaLink

## Prerequisites
- MongoDB installed locally OR MongoDB Atlas account
- Node.js and npm installed

---

## Option 1: Local MongoDB Setup

### Step 1: Install MongoDB
Download from: https://www.mongodb.com/try/download/community

### Step 2: Start MongoDB Service

**Windows:**
\`\`\`bash
# Start MongoDB service
net start MongoDB

# Or run manually
mongod --dbpath C:\data\db
\`\`\`

**Mac/Linux:**
\`\`\`bash
# Start MongoDB service
sudo systemctl start mongod

# Or use Homebrew
brew services start mongodb-community
\`\`\`

### Step 3: Verify Connection
\`\`\`bash
mongosh
# You should see MongoDB shell
\`\`\`

### Step 4: Update .env
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/localink
\`\`\`

---

## Option 2: MongoDB Atlas (Cloud - Recommended)

### Step 1: Create Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a free M0 cluster (512MB)

### Step 2: Configure Network Access
1. Go to Network Access
2. Add IP Address: `0.0.0.0/0` (allow from anywhere) or your specific IP

### Step 3: Create Database User
1. Go to Database Access
2. Add new user with username & password
3. Grant "Read and write to any database" role

### Step 4: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your user password

### Step 5: Update .env
\`\`\`env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/localink?retryWrites=true&w=majority
\`\`\`

---

## Database Seeding

### Step 1: Navigate to Server Directory
\`\`\`bash
cd server
\`\`\`

### Step 2: Run Seed Script
\`\`\`bash
# Seed sample data (users, events, artists, venues)
npm run seed

# Or manually
node scripts/seed.js
\`\`\`

### Step 3: Verify Data
\`\`\`bash
# Connect to MongoDB
mongosh "your_connection_string"

# Switch to database
use localink

# Check collections
show collections

# View sample data
db.users.find().pretty()
db.events.find().pretty()
db.artists.find().pretty()
\`\`\`

---

## Sample Data Included

After seeding, you'll have:

**Users:**
- Admin: admin@localink.com / admin123
- Organizer: organizer@localink.com / organizer123
- Attendee: user@localink.com / user123

**Events:**
- 5 upcoming concerts (Rock, Pop, Electronic genres)
- Featured event on homepage
- Various ticket types (VIP, Premium, Standard)

**Artists:**
- 10 sample artists with different genres
- Social media links
- Ratings and popularity scores

**Venues:**
- 5 venues across different cities
- Seating capacity and facilities
- Geographic coordinates for maps

---

## Database Management

### View All Collections
\`\`\`bash
mongosh
use localink
show collections
\`\`\`

### Clear All Data
\`\`\`bash
db.users.deleteMany({})
db.events.deleteMany({})
db.bookings.deleteMany({})
db.artists.deleteMany({})
db.venues.deleteMany({})
db.promotions.deleteMany({})
\`\`\`

### Backup Database
\`\`\`bash
mongodump --uri="your_connection_string" --out=./backup
\`\`\`

### Restore Database
\`\`\`bash
mongorestore --uri="your_connection_string" ./backup
\`\`\`

---

## Troubleshooting

### Connection Refused
- Check if MongoDB service is running
- Verify connection string in .env
- Check network access (for Atlas)

### Authentication Failed
- Verify username and password
- Check database user permissions
- Escape special characters in password

### Slow Queries
- Indexes are automatically created
- Check query performance: `db.events.find({}).explain("executionStats")`

---

## Production Deployment

1. Use MongoDB Atlas for reliability
2. Enable authentication
3. Whitelist only application server IPs
4. Set up automated backups
5. Monitor database performance
6. Use environment variables for credentials

---

For more details, see `DATABASE_NORMALIZATION.md`
