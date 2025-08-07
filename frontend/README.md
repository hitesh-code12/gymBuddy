# GymBuddy Frontend

A modern React application for the GymBuddy fitness tracking platform. Built with TypeScript, Tailwind CSS, and React Router.

## Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Authentication**: JWT-based login/registration system
- **Dashboard**: Overview of user stats and group activities
- **Group Management**: Create, join, and manage fitness groups
- **Attendance Tracking**: Daily check-ins with streak calculation
- **Leaderboards**: Compare performance with group members
- **Profile Management**: Edit personal information and view progress
- **Mobile Responsive**: Optimized for all device sizes

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Routing**: React Router v6
- **State Management**: React Context API
- **HTTP Client**: Axios with interceptors
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navbar.tsx      # Navigation component
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── LandingPage.tsx # Homepage
│   ├── Login.tsx       # Login page
│   ├── Register.tsx    # Registration page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── GroupPage.tsx   # Group details page
│   └── Profile.tsx     # User profile page
├── types/              # TypeScript type definitions
│   └── index.ts        # Main types file
├── utils/              # Utility functions
│   └── api.ts          # API client configuration
├── App.tsx             # Main app component
└── index.css           # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Key Components

### Authentication Context
Manages user authentication state and provides login/logout functionality.

### API Client
Centralized API client with automatic token management and error handling.

### Protected Routes
Route protection based on authentication status.

### Responsive Design
Mobile-first design with Tailwind CSS breakpoints.

## Styling

The application uses Tailwind CSS with custom components:

- **Custom Colors**: Primary color scheme defined in `tailwind.config.js`
- **Component Classes**: Reusable button and card styles
- **Responsive Design**: Mobile-first approach with responsive utilities

## API Integration

The frontend communicates with the backend API through:

- **Authentication**: JWT token management
- **User Management**: Profile updates and statistics
- **Group Operations**: Create, join, and manage groups
- **Attendance Tracking**: Check-ins and history
- **Leaderboards**: Group performance metrics

## State Management

- **Context API**: For global authentication state
- **Local State**: Component-level state management
- **API State**: Server state managed with React hooks

## Error Handling

- **API Errors**: Centralized error handling in API client
- **Form Validation**: Client-side validation with user feedback
- **Loading States**: Loading indicators for better UX

## Performance Optimizations

- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **Optimized Builds**: Production builds with minification

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Implement proper error boundaries

### Component Structure
- Keep components small and focused
- Use proper prop typing
- Implement loading and error states
- Follow consistent naming conventions

### State Management
- Use Context for global state
- Prefer local state for component-specific data
- Implement proper cleanup in useEffect

## Deployment

The application can be deployed to:

- **GitHub Pages**: Static hosting
- **Netlify**: Continuous deployment
- **Vercel**: React-optimized hosting
- **AWS S3**: Static website hosting

### Build Process
1. Run `npm run build`
2. Deploy the `build` folder
3. Configure environment variables
4. Set up API endpoint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
