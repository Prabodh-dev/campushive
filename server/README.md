# CampusHive Backend Server

## Environment Setup

Create a `.env` file in the server directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campushive
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
BASE_URL=http://localhost:3000
```

## Starting the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

## MongoDB Setup

Make sure MongoDB is running on your system:

**Option 1: Local MongoDB**
- Start MongoDB: `mongod` or use MongoDB Compass

**Option 2: MongoDB Atlas**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Update MONGODB_URI with your connection string

## Available API Endpoints

- Health: `GET /api/health`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Events: `GET /api/events`, `POST /api/events`, etc.
- Registrations: `POST /api/registrations`, `GET /api/registrations/my-registrations`
- Clubs: `GET /api/clubs`, `POST /api/clubs`
- Volunteers: `POST /api/volunteers`, `GET /api/volunteers`
- Budgets: `GET /api/budgets`, `POST /api/budgets`
- Analytics: `GET /api/analytics/overview`

## Server Features

- JWT Authentication
- Role-based access control (Student, Organizer, Admin)
- MongoDB with Mongoose ODM
- QR Code generation for event tickets
- Socket.io for real-time updates
- File upload support with Multer
- Email notifications with Nodemailer

