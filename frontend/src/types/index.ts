export interface User {
  _id: string;
  email: string;
  name: string;
  phone?: string;
  profilePicture?: string;
  dateOfBirth?: Date;
  height?: number;
  weight?: number;
  fitnessGoals?: string[];
  currentStreak: number;
  longestStreak: number;
  totalCheckins: number;
  groups: string[];
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Group {
  _id: string;
  name: string;
  description?: string;
  owner: User;
  members: User[];
  inviteCode: string;
  isPrivate: boolean;
  maxMembers: number;
  currentMembers: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  _id: string;
  user: User;
  group: Group;
  date: Date;
  note?: string;
  workoutType?: 'cardio' | 'strength' | 'flexibility' | 'mixed' | 'other';
  duration?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Challenge {
  _id: string;
  title: string;
  description: string;
  group: string;
  createdBy: User;
  type: 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  target: number;
  participants: User[];
  isActive: boolean;
  rewards?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ApiResponse<T = any> {
  message: string;
  data?: T;
  error?: string;
}

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  totalCheckins: number;
  groups: number;
}

export interface LeaderboardEntry {
  _id: User;
  checkins: number;
} 