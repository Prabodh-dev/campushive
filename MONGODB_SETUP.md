# MongoDB Setup for CampusHive

## ⭐ Recommended: MongoDB Atlas (Free Cloud Database)

### Step 1: Create Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google account

### Step 2: Create Free Cluster
1. Click "Create" or "Build a Database"
2. Choose **FREE** (M0) tier
3. Select a cloud provider (AWS is fine)
4. Choose a region close to you
5. Click "Create"

### Step 3: Set Up Database Access
1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username and password (save these!)
5. Set privilege to "Atlas admin" or "Read and write to any database"
6. Click "Add User"

### Step 4: Set Up Network Access
1. Go to "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere"
4. Click "Confirm"

### Step 5: Get Connection String
1. Go back to "Database" tab
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

### Step 6: Update .env File
Open `server/.env` and update:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/campushive?retryWrites=true&w=majority
```

Replace:
- `your_username` with your Atlas username
- `your_password` with your Atlas password
- Add `/campushive` before `?` to specify database name

### Step 7: Restart Server
The server will automatically connect when you restart it.

## Option 2: Install MongoDB Locally

### Windows
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer
3. Choose "Complete" installation
4. Check "Install MongoDB as a Service"
5. Check "Install MongoDB Compass" (GUI tool)
6. Click "Install"
7. MongoDB will start automatically

### Verify Installation
```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# Or try to connect
mongosh
```

### Update .env
Your .env file should already have:
```env
MONGODB_URI=mongodb://localhost:27017/campushive
```

This is already set correctly for local MongoDB!

## Testing the Connection

After setting up MongoDB (either Atlas or local):

1. Start the server: `cd server && npm run dev`
2. Look for this message: `✓ MongoDB connected`
3. If you see connection errors, check:
   - Atlas: Make sure IP is whitelisted (0.0.0.0/0)
   - Local: Make sure MongoDB service is running
   - Credentials: Double-check username/password

## Need More Help?

- MongoDB Atlas Docs: https://docs.atlas.mongodb.com/
- Local Installation: https://docs.mongodb.com/manual/installation/
- Community Support: https://www.mongodb.com/community/forums/

