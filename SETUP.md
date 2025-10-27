# CampusHive Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Setup MongoDB

Make sure MongoDB is running on your system. You can either:

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# Start MongoDB service
mongod

# Or use MongoDB Compass (GUI tool)
```

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string
- Update MONGODB_URI in server/.env

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
touch .env
```

Add the following content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campushive
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
BASE_URL=http://localhost:3000
```

### 4. Start the Application

**Development Mode (Runs both server and client):**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Creating Test Users

### Using the Registration Page

1. Go to http://localhost:3000/register
2. Create a student account
3. Create an organizer account (role: organizer)
4. Create an admin account (role: admin)

### Or use MongoDB to create admin user

Connect to MongoDB and run:

```javascript
use campushive

db.users.insertOne({
  name: "Admin User",
  email: "admin@campushive.com",
  password: "$2a$10$HASHED_PASSWORD_HERE", // Use bcrypt to hash password
  role: "admin",
  studentId: "ADMIN001",
  isVerified: true
})
```

## Project Structure

```
campushive-dtm/
├── server/                 # Backend
│   ├── config/            # Configuration
│   ├── middleware/        # Auth middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── index.js          # Entry point
│
├── client/                # Frontend
│   ├── public/           # Static files
│   └── src/
│       ├── components/   # Reusable components
│       ├── pages/        # Page components
│       ├── context/      # React context
│       └── utils/        # Utilities
│
└── package.json
```

## Available Scripts

### Root Directory
- `npm run dev` - Start both server and client in dev mode
- `npm run install-all` - Install all dependencies
- `npm run build` - Build client for production

### Server
- `cd server && npm run dev` - Start dev server with nodemon
- `cd server && npm start` - Start production server

### Client
- `cd client && npm start` - Start React dev server
- `cd client && npm build` - Build for production

## Testing the Application

### 1. Register a User
- Navigate to http://localhost:3000/register
- Fill in the form and submit
- You should be redirected to /events

### 2. Create a Club (as Organizer)
- Login as organizer
- Navigate to /clubs
- Create a new club

### 3. Create an Event
- As organizer, create a new event
- Event will be in "pending" status
- Admin needs to approve it

### 4. Approve Event (as Admin)
- Login as admin
- Navigate to /admin
- Find pending events and approve them

### 5. Register for Event (as Student)
- Login as student
- Browse events
- Register for an approved event
- View QR code in My Registrations

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGODB_URI in .env
- Verify MongoDB is accessible

### Port Already in Use
- Change PORT in server/.env
- Kill process using the port: `lsof -ti:5000 | xargs kill`

### Module Not Found
- Delete node_modules and reinstall
- Clear npm cache: `npm cache clean --force`

### JWT Error
- Check JWT_SECRET in .env
- Make sure it's set and not empty

## Production Deployment

### Backend (Railway, Heroku, Render)
1. Set environment variables
2. Deploy server folder
3. Update BASE_URL to production URL

### Frontend (Vercel, Netlify)
1. Run `npm run build` in client folder
2. Deploy build folder
3. Update API endpoints to production

## Support

For issues or questions, check the main README.md or open an issue on GitHub.

