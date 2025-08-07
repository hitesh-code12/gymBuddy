import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { groupsAPI, attendanceAPI } from '../utils/api';
import { Group, LeaderboardEntry } from '../types';
import { 
  Users, 
  Trophy, 
  CheckCircle, 
  X, 
  Copy,
  Share2,
  Crown,
  TrendingUp,
  Activity,
  Zap,
  Star,
  ArrowLeft,
  Settings,
  UserPlus
} from 'lucide-react';

const GroupPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const { user } = useAuth();
  const [group, setGroup] = useState<Group | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [todayAttendance, setTodayAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingIn, setCheckingIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'leaderboard'>('members');

  useEffect(() => {
    const fetchGroupData = async () => {
      if (!groupId) return;
      
      try {
        const [groupResponse, leaderboardResponse, attendanceResponse] = await Promise.all([
          groupsAPI.getGroup(groupId),
          attendanceAPI.getLeaderboard(groupId),
          attendanceAPI.getTodayAttendance(groupId)
        ]);
        
        setGroup(groupResponse.data);
        setLeaderboard(leaderboardResponse.data);
        setTodayAttendance(attendanceResponse.data);
      } catch (error) {
        console.error('Error fetching group data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupData();
  }, [groupId]);

  const handleCheckIn = async () => {
    if (!groupId) return;
    
    setCheckingIn(true);
    try {
      await attendanceAPI.checkin({ groupId });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      // Refresh data
      const [leaderboardResponse, attendanceResponse] = await Promise.all([
        attendanceAPI.getLeaderboard(groupId),
        attendanceAPI.getTodayAttendance(groupId)
      ]);
      setLeaderboard(leaderboardResponse.data);
      setTodayAttendance(attendanceResponse.data);
    } catch (error) {
      console.error('Error checking in:', error);
    } finally {
      setCheckingIn(false);
    }
  };

  const copyInviteCode = async () => {
    if (!group?.inviteCode) return;
    
    try {
      await navigator.clipboard.writeText(group.inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy invite code:', error);
    }
  };

  const isCheckedInToday = todayAttendance.some(attendance => 
    attendance.user._id === user?._id
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="spinner-large mx-auto mb-4"></div>
          <p className="text-gray-600 animate-pulse">Loading group details...</p>
        </div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <X className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Group not found</h2>
          <p className="text-gray-600 mb-4">The group you're looking for doesn't exist.</p>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Back Button */}
      <div className="mb-8 animate-fade-in">
        <Link 
          to="/dashboard" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          Back to Dashboard
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{group.name}</h1>
            <p className="text-gray-600">{group.description}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn-secondary flex items-center space-x-2 group">
              <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>Settings</span>
            </button>
            <button className="btn-primary flex items-center space-x-2 group">
              <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Invite</span>
            </button>
          </div>
        </div>
      </div>

      {/* Group Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center icon-interactive">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Members</p>
              <p className="text-2xl font-bold text-gray-900">{group.currentMembers}</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center icon-interactive">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Today's Check-ins</p>
              <p className="text-2xl font-bold text-gray-900">{todayAttendance.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center icon-interactive">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Streak</p>
              <p className="text-2xl font-bold text-gray-900">
                {leaderboard.find(entry => entry._id._id === user?._id)?.checkins || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center icon-interactive">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Group Rank</p>
                             <p className="text-2xl font-bold text-gray-900">
                 #{leaderboard.findIndex(entry => entry._id._id === user?._id) + 1 || 'N/A'}
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Code Section */}
      <div className="card mb-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Invite Friends</h3>
            <p className="text-gray-600">Share this code with friends to invite them to the group</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-gray-100 px-4 py-2 rounded-lg font-mono text-lg">
              {group.inviteCode}
            </div>
            <button 
              onClick={copyInviteCode}
              className="btn-secondary flex items-center space-x-2 group"
            >
              <Copy className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button className="btn-primary flex items-center space-x-2 group">
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Check-in Section */}
      <div className="card mb-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <div className="text-center">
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
          ) : isCheckedInToday ? (
            <div className="animate-fade-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Already checked in today! ✅
              </h3>
              <p className="text-gray-600">
                Keep up the great work
              </p>
            </div>
          ) : (
            <div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
                <Activity className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Ready to check in?
              </h3>
              <p className="text-gray-600 mb-6">
                Mark your gym attendance and keep your streak going
              </p>
              <button 
                onClick={handleCheckIn}
                disabled={checkingIn}
                className="checkin-btn disabled:opacity-50 disabled:cursor-not-allowed"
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
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.7s' }}>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('members')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-300 ${
                activeTab === 'members'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Members ({group.members.length})
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-300 ${
                activeTab === 'leaderboard'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Leaderboard
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in" style={{ animationDelay: '0.8s' }}>
        {activeTab === 'members' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {group.members.map((member, index) => (
              <div 
                key={member._id} 
                className="card group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${0.9 + index * 0.1}s` }}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4 icon-interactive">
                    {member._id === group.owner._id ? (
                      <Crown className="w-6 h-6 text-yellow-600" />
                    ) : (
                      <span className="text-lg font-bold text-primary-600">
                        {member.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                      {member.name}
                      {member._id === group.owner._id && (
                        <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                          Owner
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">{member.email}</p>
                  </div>
                  {todayAttendance.some(attendance => attendance.user._id === member._id) && (
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card">
            <div className="space-y-4">
              {leaderboard.map((entry, index) => (
                <div 
                  key={entry._id._id}
                  className="leaderboard-item flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-300"
                  style={{ animationDelay: `${0.9 + index * 0.1}s` }}
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-4 icon-interactive">
                      {index === 0 ? (
                        <Trophy className="w-5 h-5 text-yellow-600" />
                      ) : index === 1 ? (
                        <Star className="w-5 h-5 text-gray-400" />
                      ) : index === 2 ? (
                        <Star className="w-5 h-5 text-yellow-700" />
                      ) : (
                                               <span className="text-sm font-bold text-primary-600">
                         {entry._id.name.charAt(0).toUpperCase()}
                       </span>
                     )}
                   </div>
                   <div>
                     <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                       {entry._id.name}
                       {entry._id._id === user?._id && (
                         <span className="ml-2 text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                           You
                         </span>
                       )}
                     </h3>
                     <p className="text-sm text-gray-600">
                       {entry.checkins} check-ins
                     </p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-lg font-bold text-gray-900">{entry.checkins}</p>
                   <p className="text-sm text-gray-600">check-ins</p>
                 </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupPage; 