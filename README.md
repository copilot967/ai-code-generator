# 🚀 AI Code Generator Platform

A powerful AI-powered code generator with GitHub integration, live preview, and support for multiple programming languages.

## ✨ Features

- 🤖 **AI Code Generation** - Generate code in any programming language with detailed explanations
- 🔍 **GitHub Integration** - Fetch and browse code from GitHub repositories
- 👁️ **Live Preview** - Real-time preview for HTML, CSS, and JavaScript
- 🔐 **Authentication** - Secure signup/login with JWT
- 🎯 **Guest Mode** - Use without signup (10 requests limit)
- 🎨 **Modern UI** - Beautiful animations and responsive design
- 💾 **Request History** - Track your code generation history
- 🌐 **Multi-language Support** - HTML, CSS, JavaScript, Python, Java, C++, and more

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: JWT
- **APIs**: GitHub API, OpenAI API (optional)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Github coder"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   copy .env.example .env
   ```
   Edit `.env` and add your configuration:
   - MongoDB connection string
   - JWT secret key
   - OpenAI API key (optional)
   - GitHub token (optional)

4. **Start MongoDB**
   Make sure MongoDB is running on your system

5. **Run the application**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 🚀 Deployment

### Deploy to Vercel, Railway, or Render

1. **Push to GitHub**
2. **Connect your repository** to your hosting platform
3. **Set environment variables** in the platform dashboard
4. **Deploy**

### MongoDB Hosting
Use MongoDB Atlas (free tier available):
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to `.env` as `MONGODB_URI`

## 📖 Usage

### Guest Mode
- Click "Use as Guest" on the homepage
- Generate up to 10 code requests without signing up
- Limited features

### Registered User
- Sign up with email and password
- Unlimited code generation requests
- Save and access history
- Full feature access

### Generate Code
1. Enter your code request/prompt
2. Select programming language
3. Click "Generate Code"
4. View generated code with syntax highlighting
5. Copy or preview (for web languages)

### GitHub Integration
1. Enter GitHub repository URL
2. Browse repository structure
3. View and copy code files
4. Use as reference for your projects

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/guest` - Get guest session

### Code Generation
- `POST /api/generate` - Generate code
- `GET /api/history` - Get user's generation history

### GitHub
- `POST /api/github/fetch` - Fetch code from GitHub repo
- `GET /api/github/browse/:owner/:repo` - Browse repository

## 🎨 Customization

Edit the following files to customize:
- `public/css/style.css` - Styling and animations
- `public/index.html` - Main interface
- `server.js` - Backend logic and routes

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ by Koadly
