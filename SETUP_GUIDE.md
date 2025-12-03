# 🚀 Quick Start Guide

## Prerequisites

Before you begin, make sure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Check version: `node --version`

2. **MongoDB**
   - Option 1 (Local): Download from https://www.mongodb.com/try/download/community
   - Option 2 (Cloud): Use MongoDB Atlas (free tier) at https://www.mongodb.com/cloud/atlas

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

## Step-by-Step Installation

### 1. Open PowerShell
Navigate to your project folder:
```powershell
cd "C:\Users\Koadly\Desktop\Github coder"
```

### 2. Install Dependencies
```powershell
npm install
```

This will install all required packages:
- express (web server)
- mongoose (MongoDB)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- cors (cross-origin requests)
- axios (HTTP client)
- And more...

### 3. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```powershell
   net start MongoDB
   ```
3. Your connection string will be: `mongodb://localhost:27017/ai-code-generator`

#### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Update `.env` file with your connection string

### 4. Configure Environment Variables

The `.env` file is already created. You can edit it with:
```powershell
notepad .env
```

Update these values:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: Change to a random secure string (e.g., "my-super-secret-key-123")
- Optional: Add OpenAI API key for enhanced AI features
- Optional: Add GitHub token for higher API limits

### 5. Start the Server

```powershell
npm start
```

Or for development with auto-reload:
```powershell
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:3000
```

### 6. Open in Browser

Navigate to: **http://localhost:3000**

## 🎯 First Steps

1. **Try Guest Mode** (10 free requests):
   - Click "Use as Guest" button
   - Start generating code immediately

2. **Create Account** (Unlimited):
   - Click "Login" → "Sign up here"
   - Enter username, email, password
   - Enjoy unlimited code generation!

3. **Generate Code**:
   - Go to "Generate" section
   - Enter what you want to create
   - Select programming language
   - Click "Generate Code"

4. **Preview Live** (HTML/CSS/JS only):
   - After generating web code
   - Click the eye icon to preview
   - See your code running in real-time!

5. **Fetch from GitHub**:
   - Go to "GitHub" section
   - Paste any public GitHub URL
   - Fetch and view code

## 🔧 Troubleshooting

### MongoDB Connection Error
**Error:** "MongoDB connection error"

**Solution:**
- Make sure MongoDB is running
- Check if connection string in `.env` is correct
- For Atlas, ensure your IP is whitelisted

### Port Already in Use
**Error:** "Port 3000 is already in use"

**Solution:**
Change port in `.env`:
```
PORT=3001
```

### Module Not Found
**Error:** "Cannot find module..."

**Solution:**
Delete `node_modules` and reinstall:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

## 📦 Deployment Options

### 1. Railway (Easiest)
1. Go to https://railway.app/
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Add environment variables
5. Deploy!

### 2. Render
1. Go to https://render.com/
2. Create new Web Service
3. Connect your GitHub repo
4. Add environment variables
5. Deploy!

### 3. Vercel
1. Go to https://vercel.com/
2. Import your project
3. Configure MongoDB Atlas for database
4. Deploy!

### 4. Heroku
```powershell
heroku create your-app-name
heroku addons:create mongolab
git push heroku main
```

## 🌐 MongoDB Atlas Setup (Detailed)

1. **Create Account**: https://www.mongodb.com/cloud/atlas/register
2. **Create Cluster**:
   - Choose AWS/Google Cloud/Azure
   - Select region closest to you
   - Choose M0 (Free tier)
3. **Create Database User**:
   - Click "Database Access"
   - Add new user with password
   - Remember username & password
4. **Whitelist IP**:
   - Click "Network Access"
   - Add IP Address
   - Choose "Allow Access from Anywhere" (for testing)
5. **Get Connection String**:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password

Example connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-code-generator?retryWrites=true&w=majority
```

## 🔑 API Keys (Optional)

### OpenAI API Key
For enhanced AI code generation:
1. Go to https://platform.openai.com/
2. Sign up/Login
3. Go to API Keys section
4. Create new secret key
5. Add to `.env`: `OPENAI_API_KEY=sk-...`

### GitHub Personal Access Token
For higher GitHub API limits:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token"
3. Select scopes: `public_repo`
4. Generate and copy token
5. Add to `.env`: `GITHUB_TOKEN=ghp_...`

## 📱 Features Overview

✅ **Code Generation**
- Support for 10+ programming languages
- AI-powered code suggestions
- Detailed explanations

✅ **Live Preview**
- Real-time preview for HTML/CSS/JavaScript
- Instant updates
- Copy code with one click

✅ **GitHub Integration**
- Fetch code from any public repository
- Browse repository contents
- View file contents with syntax highlighting

✅ **Authentication**
- Secure signup/login
- JWT token-based auth
- Guest mode (10 requests)

✅ **History**
- Save all generations (registered users)
- View past projects
- Delete old items

## 🎨 Customization

Want to customize the look? Edit:
- `public/css/style.css` - All styling
- `public/index.html` - Structure and content
- `public/js/app.js` - Functionality

Want to add features? Check:
- `routes/code.js` - Code generation logic
- `routes/github.js` - GitHub integration
- `routes/auth.js` - Authentication

## 🆘 Need Help?

- Check the console for error messages
- Review the `.env` file configuration
- Ensure MongoDB is running
- Try restarting the server

## 📝 Next Steps

1. Customize the design to match your brand
2. Add more code templates in `routes/code.js`
3. Integrate OpenAI API for smarter generation
4. Deploy to production
5. Share with the world! 🌍

---

**Built with ❤️ - Happy Coding! 🚀**
