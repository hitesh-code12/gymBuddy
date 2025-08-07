# GymBuddy Backend API

A Node.js/Express backend API for the GymBuddy application - a daily gym motivation & accountability tracker.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Group Management**: Create, join, and manage gym groups
- **Attendance Tracking**: Daily check-ins with streak calculation
- **Leaderboards**: Compare group members based on attendance
- **Challenges**: Create and participate in group fitness challenges
- **User Profiles**: Manage personal information and fitness goals

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing, helmet for security headers
- **Validation**: Built-in Mongoose validation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Users
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/groups` - Get user's groups
- `GET /api/users/search` - Search users

### Groups
- `POST /api/groups` - Create new group
- `GET /api/groups` - Get public groups
- `GET /api/groups/:groupId` - Get group details
- `POST /api/groups/join/:inviteCode` - Join group by invite code
- `POST /api/groups/:groupId/leave` - Leave group
- `DELETE /api/groups/:groupId/members/:userId` - Remove member (admin only)

### Attendance
- `POST /api/attendance/checkin` - Daily check-in
- `GET /api/attendance/history` - Get attendance history
- `GET /api/attendance/group/:groupId/today` - Get today's group attendance
- `GET /api/attendance/group/:groupId/leaderboard` - Get group leaderboard

### Challenges
- `POST /api/challenges` - Create new challenge
- `GET /api/challenges/group/:groupId` - Get group challenges
- `POST /api/challenges/:challengeId/join` - Join challenge
- `POST /api/challenges/:challengeId/leave` - Leave challenge
- `GET /api/challenges/:challengeId` - Get challenge details
- `PUT /api/challenges/:challengeId` - Update challenge (creator only)

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Copy `env.example` to `.env` and configure:
   ```bash
   cp env.example .env
   ```

3. **Database Setup**:
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `.env`

4. **Development**:
   ```bash
   npm run dev
   ```

5. **Production Build**:
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/gymbuddy

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Database Models

### User
- Basic info (name, email, phone)
- Fitness data (height, weight, goals)
- Statistics (streaks, total check-ins)
- Group memberships

### Group
- Group info (name, description)
- Owner and members
- Invite codes for joining
- Privacy settings

### Attendance
- Daily check-ins per user per group
- Workout details (type, duration, notes)
- Date tracking with unique constraints

### Challenge
- Challenge details (title, description, rewards)
- Time-based challenges (weekly/monthly)
- Participant tracking
- Progress monitoring

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Rate limiting on API endpoints
- CORS configuration
- Security headers with helmet
- Input validation and sanitization

## Error Handling

- Centralized error handling middleware
- Consistent error response format
- Detailed logging for debugging
- User-friendly error messages

## API Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "Detailed error message (development only)"
}
```

## Development

- TypeScript for type safety
- ESLint for code quality
- Nodemon for development hot-reload
- Source maps for debugging

## Deployment

The backend is designed to be deployed on Render.com with:
- Automatic builds from Git
- Environment variable configuration
- MongoDB Atlas integration
- SSL/TLS termination 