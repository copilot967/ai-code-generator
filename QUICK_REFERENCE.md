# 🚀 Quick Reference Card

## ⚡ Quick Commands

### First Time Setup
```powershell
# Navigate to project
cd "C:\Users\Koadly\Desktop\Github coder"

# Install dependencies
npm install

# Start server
npm start
```

### Daily Use
```powershell
# Start server
npm start

# Or use shortcut
.\start.ps1

# Or double-click
start.bat
```

---

## 🌐 URLs

- **Local App**: http://localhost:3000
- **API Health**: http://localhost:3000/api/health
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Railway Deploy**: https://railway.app
- **Render Deploy**: https://render.com

---

## 🔑 Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/ai-code-generator
JWT_SECRET=your-secret-key-here
NODE_ENV=development
PORT=3000
GUEST_REQUEST_LIMIT=10
```

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/signup     - Create account
POST   /api/auth/login      - Login
POST   /api/auth/guest      - Guest session
GET    /api/auth/verify     - Verify token
```

### Code Generation
```
POST   /api/code/generate   - Generate code
GET    /api/code/history    - Get history
DELETE /api/code/history/:id - Delete item
```

### GitHub
```
POST   /api/github/fetch    - Fetch repo/file
GET    /api/github/browse/:owner/:repo - Browse repo
GET    /api/github/file/:owner/:repo/* - Get file
GET    /api/github/search   - Search repos
```

---

## 🎨 Key Files

### Backend
- `server.js` - Main server
- `models/User.js` - User schema
- `routes/auth.js` - Authentication
- `routes/code.js` - Code generation
- `routes/github.js` - GitHub API

### Frontend
- `public/index.html` - Main page
- `public/css/style.css` - All styling
- `public/js/app.js` - All JavaScript

### Config
- `.env` - Environment variables
- `package.json` - Dependencies

---

## 🛠️ NPM Scripts

```bash
npm start      # Start production server
npm run dev    # Start with nodemon (auto-reload)
```

---

## 🐛 Troubleshooting

### MongoDB Not Connecting
```powershell
# Check MongoDB is running
mongod --version

# Or use MongoDB Atlas
# Update MONGODB_URI in .env
```

### Port Already in Use
```powershell
# Change port in .env
PORT=3001
```

### Dependencies Issue
```powershell
# Reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

---

## 📦 Dependencies

### Production
- express - Web framework
- mongoose - MongoDB ORM
- jsonwebtoken - JWT auth
- bcryptjs - Password hashing
- axios - HTTP client
- cors - CORS middleware
- helmet - Security
- dotenv - Environment vars

### Development
- nodemon - Auto-reload

---

## 🎯 Default Credentials

### MongoDB (Local)
```
Host: localhost
Port: 27017
Database: ai-code-generator
```

### Guest User
```
Requests: 10 per session
Duration: 24 hours
```

---

## 🚀 Deployment Checklist

- [ ] MongoDB Atlas setup
- [ ] Environment variables set
- [ ] Change JWT_SECRET
- [ ] Push to GitHub
- [ ] Deploy to Railway/Render
- [ ] Test all features
- [ ] Enable SSL
- [ ] Set up monitoring

---

## 🎨 Customization Points

### Colors (style.css)
```css
:root {
    --primary: #667eea;
    --secondary: #764ba2;
    --success: #48bb78;
    --danger: #f56565;
}
```

### Templates (code.js)
```javascript
const codeTemplates = {
    html: { /* Add templates */ },
    javascript: { /* Add templates */ },
    python: { /* Add templates */ }
}
```

### Branding (index.html)
```html
<div class="logo">
    <i class="fas fa-code"></i>
    <span>Your Brand Name</span>
</div>
```

---

## 📊 Project Stats

```
Files: 20+
Code Lines: 3,000+
Languages: 10+
Features: 15+
Documentation: 5 files
```

---

## 🌟 Key Features

✅ Code Generation (10+ languages)
✅ Live Preview (HTML/CSS/JS)
✅ GitHub Integration
✅ Authentication (JWT)
✅ Guest Mode (10 requests)
✅ History Tracking
✅ Responsive Design
✅ Beautiful UI
✅ Secure & Fast

---

## 💡 Quick Tips

1. **Use Guest Mode** to test without signup
2. **Preview Button** only shows for HTML/CSS/JS
3. **Copy Button** copies entire code
4. **GitHub URLs** must be public repos
5. **History** only saved for registered users
6. **Request Limit** only for guest users

---

## 📱 Browser Support

✅ Chrome/Edge (Latest)
✅ Firefox (Latest)
✅ Safari (Latest)
✅ Mobile browsers

---

## 🔒 Security Features

- JWT Token Auth
- Password Hashing (Bcrypt)
- Rate Limiting
- CORS Protection
- Helmet Security Headers
- XSS Prevention
- Input Sanitization

---

## 📚 Documentation Files

1. **README.md** - Overview
2. **SETUP_GUIDE.md** - Setup steps
3. **DEPLOYMENT.md** - Deploy guide
4. **FEATURES.md** - All features
5. **URDU_GUIDE.md** - Urdu guide
6. **PROJECT_SUMMARY.md** - Summary
7. **QUICK_REFERENCE.md** - This file

---

## 🎓 Learning Path

1. Start server locally
2. Test as guest user
3. Create account
4. Generate code
5. Use live preview
6. Fetch from GitHub
7. View history
8. Customize design
9. Deploy online
10. Share with world!

---

## 💰 Monetization Ideas

- Subscription ($9.99/month)
- API Access ($49/month)
- Premium Templates ($99 one-time)
- White Label ($499 one-time)
- Enterprise ($999/month)

---

## 🆘 Get Help

### Resources
- MongoDB Docs: https://docs.mongodb.com
- Express Docs: https://expressjs.com
- Node.js Docs: https://nodejs.org/docs

### Check Logs
```powershell
# View server logs in terminal
# Check browser console (F12)
# Review error messages
```

---

## ✅ Testing Checklist

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Guest mode works
- [ ] Signup creates account
- [ ] Login works
- [ ] Code generation works
- [ ] Preview shows for HTML/CSS/JS
- [ ] GitHub fetch works
- [ ] History saves (logged in)
- [ ] Copy button works
- [ ] Logout works

---

## 🎉 Success Metrics

### You'll Know It Works When:
✅ Browser opens at localhost:3000
✅ Homepage loads beautifully
✅ Can create guest session
✅ Code generates instantly
✅ Preview shows correctly
✅ GitHub integration works
✅ MongoDB connects successfully

---

## 📞 Emergency Fixes

### Server Won't Start
```powershell
# Check Node.js installed
node --version

# Reinstall dependencies
npm install

# Check .env file exists
Get-Content .env
```

### Database Error
```powershell
# Use MongoDB Atlas instead
# Get free connection string
# Update MONGODB_URI in .env
```

---

**Keep this file handy for quick reference! 📌**

**Last Updated: December 3, 2025**
