# CampusHive - Unified Event & Club Management Platform

**Tagline:** One Campus. One Platform. Infinite Events.

## Overview

CampusHive is a centralized SaaS platform that unifies clubs, events, registrations, volunteers, venues, and budgets for campus event management. It streamlines event discovery, simplifies management, and provides transparency to students, organizers, and campus administrators.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud - see [MongoDB Setup](#-mongodb-setup))
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd campushive-dtm
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Configure environment variables**

Create `server/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campushive
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
BASE_URL=http://localhost:3000
```

4. **Start the application**
```bash
npm run dev
```

Access the application at http://localhost:3000

## 🗄️ MongoDB Setup

You need MongoDB for the application to work. Choose one option:

### Option 1: MongoDB Atlas (Recommended - Free)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster (M0)
4. Set up database user and network access (allow from anywhere: 0.0.0.0/0)
5. Get connection string and update `MONGODB_URI` in `server/.env`

### Option 2: Local MongoDB

1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Update `MONGODB_URI` in `server/.env` to: `mongodb://localhost:27017/campushive`

See `MONGODB_SETUP.md` for detailed instructions.

## Features

### For Students
- 🎯 Event discovery with filters
- 📱 One-click registration with QR code tickets
- 🏆 Digital certificates upon event completion
- 📊 Track event history and attendance
- 👥 View club information

### For Club Organizers
- 📅 Create and manage events
- 👥 Volunteer coordination tools
- 💰 Budget request and tracking
- 📈 Post-event analytics
- 📍 Event management dashboard

### For Administrators
- 📊 Live view of all campus events
- 📈 Student engagement analytics
- 🏅 Event approval workflow
- 💵 Transparent budget management and approvals
- 📊 Comprehensive analytics dashboard

## 📁 Project Structure

```
campushive-dtm/
├── server/              # Backend (Node.js + Express)
│   ├── models/         # MongoDB models
│   ├── routes/        # API routes
│   ├── middleware/    # Auth middleware
│   └── index.js       # Server entry point
│
├── client/             # Frontend (React.js)
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/     # Page components
│   │   ├── context/   # React context
│   │   └── utils/     # Utilities
│   └── public/
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (Organizer/Admin)
- `PUT /api/events/:id/approve` - Approve event (Admin)

### Registrations
- `POST /api/registrations` - Register for event
- `GET /api/registrations/my-registrations` - Get user registrations

### Other
- `GET /api/clubs` - Get all clubs
- `GET /api/volunteers` - Volunteer management
- `GET /api/budgets` - Budget management
- `GET /api/analytics/overview` - Analytics (Admin)

See `SETUP.md` for complete API documentation.

## 👥 User Roles

### Student
- Browse and discover events
- Register for events
- View registration history
- Download QR code tickets
- Receive digital certificates

### Organizer
- All student features
- Create and manage events
- Manage volunteers
- Submit budget requests
- View event analytics

### Admin
- All organizer features
- Approve/reject events
- Approve/reject budgets
- Access comprehensive analytics
- Manage all users and clubs

## 🛠️ Development

### Run in Development Mode
```bash
npm run dev
```

### Run Server Only
```bash
cd server
npm run dev
```

### Run Client Only
```bash
cd client
npm start
```

### Build for Production
```bash
cd client
npm run build
```

## 🧪 Testing the Application

1. **Create Test Users**
   - Go to http://localhost:3000/register
   - Create accounts with different roles (student, organizer, admin)

2. **Access Features**
   - Students: Browse events, register, view QR tickets
   - Organizers: Create events, manage volunteers, request budgets
   - Admins: Approve events/budgets, view analytics

3. **Check Database**
   - Open MongoDB Compass
   - View users, events, registrations collections

## 📦 Dependencies

### Backend
- express, mongoose, jsonwebtoken, bcryptjs
- cors, dotenv, express-validator
- qrcode, socket.io

### Frontend
- react, react-router-dom, axios
- react-icons, react-qr-code
- date-fns

## 🚀 Deployment

### Backend
- Set environment variables in production
- Use a secure JWT secret
- Configure MongoDB connection
- Deploy to Railway, Heroku, or Render

### Frontend
- Run `npm run build` in client folder
- Deploy build folder to Vercel, Netlify, or any static host
- Configure API URL for production

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📚 Documentation

- `SETUP.md` - Detailed setup instructions
- `MONGODB_SETUP.md` - MongoDB configuration guide
- Server README at `server/README.md`

## 💡 Key Features Implementation

### QR Code Generation
QR codes are automatically generated upon event registration for quick event entry.

### Event Approval Workflow
Events created by organizers require admin approval before becoming visible.

### Budget Management
Transparent budget requests with approval workflow for events.

### Analytics Dashboard
Comprehensive analytics for administrators including event statistics and engagement metrics.

---

Built with ❤️ for better campus event management
