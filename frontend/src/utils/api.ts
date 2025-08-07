import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData: any) => api.post('/auth/register', userData),
  login: (credentials: any) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (userData: any) => api.put('/auth/profile', userData),
};

// Users API
export const usersAPI = {
  getStats: () => api.get('/users/stats'),
  getGroups: () => api.get('/users/groups'),
  searchUsers: (query: string) => api.get(`/users/search?q=${query}`),
};

// Groups API
export const groupsAPI = {
  createGroup: (groupData: any) => api.post('/groups', groupData),
  getGroups: () => api.get('/groups'),
  getGroup: (groupId: string) => api.get(`/groups/${groupId}`),
  joinGroup: (inviteCode: string) => api.post(`/groups/join/${inviteCode}`),
  leaveGroup: (groupId: string) => api.post(`/groups/${groupId}/leave`),
  removeMember: (groupId: string, userId: string) => 
    api.delete(`/groups/${groupId}/members/${userId}`),
};

// Attendance API
export const attendanceAPI = {
  checkin: (checkinData: any) => api.post('/attendance/checkin', checkinData),
  getHistory: (groupId?: string, limit?: number) => 
    api.get('/attendance/history', { params: { groupId, limit } }),
  getTodayAttendance: (groupId: string) => 
    api.get(`/attendance/group/${groupId}/today`),
  getLeaderboard: (groupId: string, period?: string) => 
    api.get(`/attendance/group/${groupId}/leaderboard`, { params: { period } }),
};

// Challenges API
export const challengesAPI = {
  createChallenge: (challengeData: any) => api.post('/challenges', challengeData),
  getGroupChallenges: (groupId: string) => api.get(`/challenges/group/${groupId}`),
  joinChallenge: (challengeId: string) => api.post(`/challenges/${challengeId}/join`),
  leaveChallenge: (challengeId: string) => api.post(`/challenges/${challengeId}/leave`),
  getChallenge: (challengeId: string) => api.get(`/challenges/${challengeId}`),
  updateChallenge: (challengeId: string, challengeData: any) => 
    api.put(`/challenges/${challengeId}`, challengeData),
};

export default api; 