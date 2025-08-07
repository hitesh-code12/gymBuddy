import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usersAPI } from '../utils/api';
import { UserStats, Group } from '../types';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Calendar,
  Plus,
  ArrowRight,
  Trophy,
  Flame,
  Activity,
  CheckCircle,
  Sparkles,
  Zap
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [checkingIn, setCheckingIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsResponse, groupsResponse] = await Promise.all([
          usersAPI.getStats(),
          usersAPI.getGroups()
        ]);
        
        setStats(statsResponse.data);
        setGroups(groupsResponse.data.groups);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCheckIn = async () => {
    if (!selectedGroup) return;
    
    setCheckingIn(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error checking in:', error);
    } finally {
      setCheckingIn(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="spinner-large mx-auto mb-4"></div>
          <p className="text-gray-600 animate-pulse">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section with Animation */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">
          Ready to crush your fitness goals today?
        </p>
      </div>

      {/* Stats Cards with Interactive Animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center icon-interactive">
              <Flame className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Current Streak</p>
              <p className="text-2xl font-bold text-gray-900 animate-pulse">{stats?.currentStreak || 0}</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center icon-interactive">
              <Trophy className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Longest Streak</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.longestStreak || 0}</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center icon-interactive">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Check-ins</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.totalCheckins || 0}</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center icon-interactive">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Groups</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.groups || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions with Enhanced Interactivity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Create/Join Group */}
        <div className="card animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Groups</h2>
            <button className="btn-primary flex items-center space-x-2 group">
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>Create Group</span>
            </button>
          </div>

          {groups.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No groups yet</h3>
              <p className="text-gray-600 mb-4">
                Create a group or join one to start tracking with friends
              </p>
              <div className="space-y-2">
                <button className="btn-primary w-full group">
                  <span className="group-hover:scale-105 transition-transform">Create Your First Group</span>
                </button>
                <button className="btn-secondary w-full group">
                  <span className="group-hover:scale-105 transition-transform">Join with Invite Code</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {groups.slice(0, 3).map((group, index) => (
                <Link
                  key={group._id}
                  to={`/group/${group._id}`}
                  className="group-card flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-300"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <div>
                    <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">{group.name}</h3>
                    <p className="text-sm text-gray-600">
                      {group.currentMembers} members
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all duration-300" />
                </Link>
              ))}
              
              {groups.length > 3 && (
                <Link
                  to="/groups"
                  className="block text-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
                >
                  View all {groups.length} groups
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Today's Check-in with Enhanced Interactivity */}
        <div className="card animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Today's Check-in</h2>
            <Calendar className="w-5 h-5 text-gray-400 animate-pulse" />
          </div>

          <div className="text-center py-8">
            {showSuccess ? (
              <div className="success-animation">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Checked in! 🎉
                </h3>
                <p className="text-gray-600">
                  Great job staying consistent today
                </p>
              </div>
            ) : (
              <div>
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                  <Target className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Ready to check in?
                </h3>
                <p className="text-gray-600 mb-6">
                  Mark your gym attendance and keep your streak going
                </p>
                
                {groups.length > 0 ? (
                  <div className="space-y-3">
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                      value={selectedGroup}
                      onChange={(e) => setSelectedGroup(e.target.value)}
                    >
                      <option value="">Select a group</option>
                      {groups.map((group) => (
                        <option key={group._id} value={group._id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                    <button 
                      onClick={handleCheckIn}
                      disabled={checkingIn || !selectedGroup}
                      className="checkin-btn w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {checkingIn ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="spinner"></div>
                          <span>Checking in...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center space-x-2">
                          <Zap className="w-5 h-5" />
                          <span>Check In Today</span>
                        </div>
                      )}
                    </button>
                  </div>
                ) : (
                  <button className="btn-primary w-full group">
                    <span className="group-hover:scale-105 transition-transform">Create Group to Start</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Motivation Section with Interactive Background */}
      <div className="card bg-gradient-to-r from-primary-600 to-blue-600 text-white bg-pattern animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <div className="text-center">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">
            Keep up the great work!
          </h2>
          <p className="text-primary-100 mb-6">
            Consistency is the key to achieving your fitness goals. 
            Every check-in brings you closer to your best self.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 group">
              <span className="group-hover:scale-105 transition-transform">View Progress</span>
            </button>
            <button className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-300 group">
              <span className="group-hover:scale-105 transition-transform">Set Goals</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.9s' }}>
        <div className="card text-center group hover:scale-105 transition-transform duration-300">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 icon-interactive">
            <Sparkles className="w-6 h-6 text-yellow-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Weekly Goal</h3>
          <p className="text-2xl font-bold text-primary-600">5/7 days</p>
        </div>
        
        <div className="card text-center group hover:scale-105 transition-transform duration-300">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 icon-interactive">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">This Month</h3>
          <p className="text-2xl font-bold text-green-600">18 days</p>
        </div>
        
        <div className="card text-center group hover:scale-105 transition-transform duration-300">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 icon-interactive">
            <Trophy className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Best Month</h3>
          <p className="text-2xl font-bold text-purple-600">24 days</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 