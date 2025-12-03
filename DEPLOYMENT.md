# 🌐 Deployment Guide

Complete guide to deploy your AI Code Generator to various hosting platforms.

## Table of Contents
1. [Railway Deployment](#railway-deployment)
2. [Render Deployment](#render-deployment)
3. [Vercel + MongoDB Atlas](#vercel--mongodb-atlas)
4. [Heroku Deployment](#heroku-deployment)
5. [VPS/Digital Ocean](#vpsdigital-ocean)

---

## Railway Deployment (Recommended - Easiest)

Railway offers free tier with $5 free credits monthly.

### Steps:

1. **Prepare Your Code**
   - Make sure all files are saved
   - Ensure `.gitignore` includes `node_modules` and `.env`

2. **Create GitHub Repository**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ai-code-generator.git
   git push -u origin main
   ```

3. **Deploy to Railway**
   - Go to https://railway.app/
   - Sign up with GitHub
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will auto-detect Node.js

4. **Add Environment Variables**
   - Click on your project
   - Go to "Variables" tab
   - Add these variables:
     ```
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_random_secret_key
     NODE_ENV=production
     GUEST_REQUEST_LIMIT=10
     ```

5. **Add MongoDB (if not using Atlas)**
   - Click "New" → "Database" → "Add MongoDB"
   - Railway will provide connection string
   - Copy and use as MONGODB_URI

6. **Deploy!**
   - Railway auto-deploys on every git push
   - Your app will be live at: `https://your-app.up.railway.app`

---

## Render Deployment

Render offers free tier with auto-sleep after inactivity.

### Steps:

1. **Push to GitHub** (same as Railway steps 1-2)

2. **Create Render Account**
   - Go to https://render.com/
   - Sign up with GitHub

3. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** ai-code-generator
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Plan:** Free

4. **Add Environment Variables**
   In "Environment" section, add:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_random_secret_key
   NODE_ENV=production
   PORT=10000
   GUEST_REQUEST_LIMIT=10
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your app will be at: `https://your-app.onrender.com`

### Notes:
- Free tier sleeps after 15 min of inactivity
- First request after sleep takes 30-60 seconds
- Use MongoDB Atlas for database

---

## Vercel + MongoDB Atlas

Vercel is great for frontend but requires serverless functions for backend.

### Option 1: Frontend Only (Static)
Not recommended as this needs backend.

### Option 2: Full Stack with Vercel Functions

1. **Install Vercel CLI**
   ```powershell
   npm install -g vercel
   ```

2. **Create `vercel.json`**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

3. **Deploy**
   ```powershell
   vercel
   ```

4. **Add Environment Variables**
   ```powershell
   vercel env add MONGODB_URI
   vercel env add JWT_SECRET
   vercel env add NODE_ENV
   ```

5. **Deploy to Production**
   ```powershell
   vercel --prod
   ```

---

## Heroku Deployment

Heroku requires credit card (even for free tier).

### Steps:

1. **Install Heroku CLI**
   - Download from: https://devcenter.heroku.com/articles/heroku-cli
   - Install and restart terminal

2. **Login**
   ```powershell
   heroku login
   ```

3. **Create Heroku App**
   ```powershell
   heroku create your-app-name
   ```

4. **Add MongoDB**
   ```powershell
   heroku addons:create mongolab:sandbox
   ```
   Or use MongoDB Atlas and set connection string manually.

5. **Set Environment Variables**
   ```powershell
   heroku config:set JWT_SECRET=your_random_secret_key
   heroku config:set NODE_ENV=production
   heroku config:set GUEST_REQUEST_LIMIT=10
   ```

6. **Deploy**
   ```powershell
   git push heroku main
   ```

7. **Open App**
   ```powershell
   heroku open
   ```

---

## VPS/Digital Ocean

For full control, deploy to a VPS.

### Prerequisites:
- Ubuntu 20.04+ VPS
- SSH access
- Domain name (optional)

### Steps:

1. **Connect to VPS**
   ```bash
   ssh root@your_server_ip
   ```

2. **Update System**
   ```bash
   apt update && apt upgrade -y
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   apt install -y nodejs
   ```

4. **Install MongoDB**
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   apt update
   apt install -y mongodb-org
   systemctl start mongod
   systemctl enable mongod
   ```

5. **Install Git**
   ```bash
   apt install git -y
   ```

6. **Clone Repository**
   ```bash
   cd /var/www
   git clone https://github.com/YOUR_USERNAME/ai-code-generator.git
   cd ai-code-generator
   ```

7. **Install Dependencies**
   ```bash
   npm install
   ```

8. **Create .env File**
   ```bash
   nano .env
   ```
   Add your environment variables and save (Ctrl+X, Y, Enter)

9. **Install PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   ```

10. **Start Application**
    ```bash
    pm2 start server.js --name "ai-code-generator"
    pm2 startup
    pm2 save
    ```

11. **Install Nginx (Reverse Proxy)**
    ```bash
    apt install nginx -y
    ```

12. **Configure Nginx**
    ```bash
    nano /etc/nginx/sites-available/ai-code-generator
    ```
    
    Add:
    ```nginx
    server {
        listen 80;
        server_name your_domain.com;

        location / {
            proxy_pass http://localhost:3000;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

13. **Enable Site**
    ```bash
    ln -s /etc/nginx/sites-available/ai-code-generator /etc/nginx/sites-enabled/
    nginx -t
    systemctl restart nginx
    ```

14. **Setup SSL (Optional but Recommended)**
    ```bash
    apt install certbot python3-certbot-nginx -y
    certbot --nginx -d your_domain.com
    ```

15. **Setup Firewall**
    ```bash
    ufw allow 'Nginx Full'
    ufw allow OpenSSH
    ufw enable
    ```

---

## MongoDB Atlas Setup (For All Platforms)

Since most platforms don't include MongoDB, use MongoDB Atlas:

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster**
   - Choose cloud provider (AWS/Google/Azure)
   - Select region closest to your users
   - Choose M0 (Free tier)

3. **Database Access**
   - Create database user
   - Set username and password
   - Save credentials

4. **Network Access**
   - Add IP address: `0.0.0.0/0` (allow from anywhere)
   - For production, restrict to your server's IP

5. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Use this as `MONGODB_URI`

---

## Post-Deployment Checklist

✅ **Test all features:**
- [ ] Signup/Login works
- [ ] Guest mode works (10 requests)
- [ ] Code generation works
- [ ] GitHub integration works
- [ ] Live preview works
- [ ] History saves (for logged-in users)

✅ **Security:**
- [ ] Change JWT_SECRET to strong random value
- [ ] Use HTTPS (SSL certificate)
- [ ] Restrict MongoDB access to server IP only
- [ ] Enable rate limiting
- [ ] Keep dependencies updated

✅ **Performance:**
- [ ] Enable gzip compression
- [ ] Use CDN for static assets
- [ ] Monitor server resources
- [ ] Set up error logging

✅ **Monitoring:**
- [ ] Set up uptime monitoring (e.g., UptimeRobot)
- [ ] Configure error alerts
- [ ] Monitor database usage
- [ ] Track API usage

---

## Environment Variables Reference

```env
# Required
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your-super-secret-random-string-here
NODE_ENV=production

# Optional
PORT=3000
GUEST_REQUEST_LIMIT=10
OPENAI_API_KEY=sk-your-openai-key
GITHUB_TOKEN=ghp_your-github-token
```

---

## Troubleshooting Deployment

### Issue: App crashes on deployment
**Solution:** Check logs
- Railway: Click "Deployments" → "View Logs"
- Render: Click "Logs" tab
- Heroku: `heroku logs --tail`

### Issue: MongoDB connection fails
**Solution:**
- Verify connection string format
- Check MongoDB Atlas network access
- Ensure password is URL-encoded

### Issue: Environment variables not working
**Solution:**
- Verify all variables are set in platform dashboard
- Restart the application
- Check for typos in variable names

### Issue: Build fails
**Solution:**
- Ensure `package.json` is correct
- Check Node.js version compatibility
- Clear build cache and retry

---

## Domain Setup (Optional)

### Add Custom Domain:

**Railway:**
1. Go to Settings → Domains
2. Add your domain
3. Update DNS with provided records

**Render:**
1. Go to Settings → Custom Domains
2. Add domain
3. Update DNS CNAME record

**Vercel:**
1. Go to Settings → Domains
2. Add domain
3. Follow DNS instructions

---

## Updating Deployed App

### Railway/Render:
Simply push to GitHub:
```powershell
git add .
git commit -m "Update features"
git push
```
Auto-deploys on push!

### Heroku:
```powershell
git push heroku main
```

### VPS:
```bash
cd /var/www/ai-code-generator
git pull
npm install
pm2 restart ai-code-generator
```

---

## Cost Estimates

| Platform | Free Tier | Paid Plans Start At |
|----------|-----------|---------------------|
| Railway | $5/month credit | $5/month usage-based |
| Render | 750 hours/month | $7/month |
| Vercel | 100GB bandwidth | $20/month |
| Heroku | 550-1000 hours | $7/month |
| Digital Ocean | $200 credit (60 days) | $5/month |
| MongoDB Atlas | 512MB free | $9/month |

---

## Recommendations

🥇 **Best for Beginners:** Railway
- Easiest setup
- Auto-deployment
- Generous free tier

🥈 **Best for Production:** VPS (Digital Ocean)
- Full control
- Better performance
- More cost-effective at scale

🥉 **Best for Frontend Developers:** Render
- Simple interface
- Good documentation
- Free SSL

---

**Need help? Check the main README.md or create an issue on GitHub!**

Happy Deploying! 🚀
