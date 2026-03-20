# 🔥 Streak100

A modern habit tracking app that helps you build habits that last 100 days. Built with React, Node.js, Express, and Supabase.

![Streak100](https://img.shields.io/badge/version-1.0.0-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-18.x-61dafb)
![Node](https://img.shields.io/badge/Node-18.x-green)

## ✨ Features

- 🎯 **Challenge System** - Create and join 100-day challenges
- 🔥 **Streak Tracking** - Track your daily progress and maintain streaks
- 👥 **Social Features** - Add friends, send messages, and compete on leaderboards
- 📊 **Analytics Dashboard** - Visualize your progress with stats and badges
- 🔔 **Smart Reminders** - Daily notifications to keep you on track
- 🎨 **Beautiful UI** - Modern, responsive design for mobile and desktop
- 🔐 **Secure Authentication** - JWT-based auth with bcrypt password hashing
- 📍 **GPS Verification** - Location-based check-ins for fitness challenges
- 💬 **Group Chat** - Discuss challenges with other participants
- 🏆 **Badges & Rewards** - Earn achievements as you progress

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Supabase** - PostgreSQL database and authentication
- **JWT** - Token-based authentication
- **Bcrypt** - Password hashing

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Supabase account (free tier works)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Ayush-wattakhare/streak100-project.git
cd streak100-project
```

### 2. Install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Set up environment variables

#### Server (.env)
Create `server/.env`:

```env
PORT=5001
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
JWT_SECRET=your_jwt_secret_key
```

#### Client (.env)
Create `client/.env`:

```env
VITE_API_URL=http://localhost:5001
```

### 4. Set up Supabase database

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Go to SQL Editor
4. Copy the contents of `server/database/schema.sql`
5. Paste and run the SQL script

### 5. Start the development servers

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5174
- Backend: http://localhost:5001

## 📱 Usage

### Demo Account
Try the app without creating an account:
- Click "Try Demo Account" on the login page
- Explore all features with pre-populated data

### Create Account
1. Click "Register" tab
2. Enter username, email, and password
3. Click "Create Account"
4. Login with your credentials

### Create a Challenge
1. Click the "New" button in the top bar
2. Fill in challenge details:
   - Title and description
   - Category (Fitness, Learning, Wellness, etc.)
   - Duration (7-365 days)
   - Mode (Solo or Competitive)
   - Visibility (Public or Private)
3. Click "Create Challenge"

### Join a Challenge
1. Go to "Explore" tab
2. Browse available challenges
3. Click "Join" on any challenge
4. Start checking in daily!

## 🎨 Responsive Design

The app is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🔒 Security Features

- JWT token authentication (30-day expiry)
- Bcrypt password hashing
- CORS protection
- Rate limiting
- SQL injection prevention
- XSS protection

## 📚 Documentation

- [Quick Start Guide](QUICK_START.md)
- [JWT Authentication Guide](JWT_AUTH_GUIDE.md)
- [Responsive Design Guide](RESPONSIVE_GUIDE.md)
- [Supabase Setup](SUPABASE_SETUP.md)
- [Testing Guide](TEST_ALL_FEATURES.md)
- [Project Status](PROJECT_STATUS.md)

## 🧪 Testing

Run the automated API tests:

```bash
# Windows PowerShell
./test-api.ps1

# Or manually test endpoints
curl http://localhost:5001/api/health
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Your Name - [@your_twitter](https://twitter.com/your_twitter)

## 🙏 Acknowledgments

- Design inspiration from modern habit tracking apps
- Icons from Feather Icons
- Fonts from Google Fonts (Syne & DM Sans)

## 📞 Support

For support, email your_email@example.com or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Social media sharing
- [ ] Challenge templates
- [ ] AI-powered habit recommendations
- [ ] Integration with fitness trackers
- [ ] Team challenges
- [ ] Habit analytics and insights

---

Made with ❤️ and ☕
