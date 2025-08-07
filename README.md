# GymBuddy - Daily Gym Motivation & Accountability Tracker

A full-stack web application that helps users stay motivated and accountable in their fitness journey through group-based tracking, daily check-ins, and social features.

## 🏋️ Features

### Core Features
- **Daily Check-ins**: One-tap gym attendance tracking
- **Streak Tracking**: Monitor consecutive gym days
- **Group Accountability**: Join fitness groups with friends
- **Leaderboards**: Compete with group members
- **Fitness Challenges**: Participate in group challenges
- **Progress History**: View complete attendance history

### User Management
- **Authentication**: JWT-based login/registration
- **User Profiles**: Manage personal information and fitness goals
- **Statistics**: Track current streak, longest streak, and total check-ins
- **Group Management**: Create, join, and manage fitness groups

### Social Features
- **Group Invites**: Share invite codes to add friends
- **Real-time Updates**: See who checked in today
- **Member Management**: Add/remove group members (admin only)
- **Activity Feed**: View recent group activity

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API communication
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing

### Infrastructure
- **GitHub Pages** (Frontend hosting)
- **Render** (Backend hosting)
- **MongoDB Atlas** (Database)

## 📁 Project Structure

```
GymBuddy/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── contexts/   # React contexts
│   │   ├── pages/      # Page components
│   │   ├── types/      # TypeScript definitions
│   │   └── utils/      # Utility functions
│   └── README.md
├── backend/            # Node.js backend API
│   ├── src/
│   │   ├── models/     # Database models
│   │   ├── routes/     # API routes
│   │   ├── middleware/ # Express middleware
│   │   ├── controllers/# Route controllers
│   │   └── utils/      # Utility functions
│   └── README.md
└── plan.md            # Original project requirements
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/gymbuddy
   JWT_SECRET=your-super-secret-jwt-key
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   Create `.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start development server**:
   ```bash
   npm start
   ```

5. **Open your browser**:
   Navigate to `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Group Endpoints
- `POST /api/groups` - Create new group
- `GET /api/groups` - Get public groups
- `GET /api/groups/:id` - Get group details
- `POST /api/groups/join/:code` - Join group by invite code

### Attendance Endpoints
- `POST /api/attendance/checkin` - Daily check-in
- `GET /api/attendance/history` - Get attendance history
- `GET /api/attendance/group/:id/today` - Get today's group attendance
- `GET /api/attendance/group/:id/leaderboard` - Get group leaderboard

### Challenge Endpoints
- `POST /api/challenges` - Create new challenge
- `GET /api/challenges/group/:id` - Get group challenges
- `POST /api/challenges/:id/join` - Join challenge

## 🎯 Key Features Explained

### Daily Check-ins
Users can mark their gym attendance once per day per group. The system automatically:
- Prevents duplicate check-ins
- Calculates and updates streaks
- Updates user statistics
- Shows real-time group activity

### Streak Tracking
The application tracks:
- **Current Streak**: Consecutive days of check-ins
- **Longest Streak**: Best streak achieved
- **Total Check-ins**: Lifetime attendance count

### Group Management
Groups provide:
- **Invite Codes**: Easy sharing with friends
- **Member Limits**: Configurable group sizes
- **Privacy Settings**: Public or private groups
- **Admin Controls**: Owner can manage members

### Leaderboards
Monthly leaderboards show:
- Check-in counts for the period
- User streaks and statistics
- Ranking based on consistency

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: API request throttling
- **CORS Protection**: Cross-origin request security
- **Input Validation**: Server-side data validation
- **Error Handling**: Secure error responses

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile-first** approach
- **Progressive enhancement**
- **Touch-friendly** interfaces
- **Optimized** for all screen sizes

## 🚀 Deployment

### Frontend (GitHub Pages)
1. Build the application: `npm run build`
2. Deploy to GitHub Pages
3. Configure environment variables

### Backend (Render)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Database (MongoDB Atlas)
1. Create Atlas cluster
2. Configure network access
3. Update connection string

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **React** team for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **MongoDB** for the flexible database
- **Express.js** for the robust backend framework

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in each component's README
- Review the API documentation

---

**Built with ❤️ for the fitness community** 