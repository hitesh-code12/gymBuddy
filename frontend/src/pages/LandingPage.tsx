import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, 
  Users, 
  TrendingUp, 
  Target, 
  CheckCircle, 
  ArrowRight,
  Calendar,
  Award,
  Zap,
  Star
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
      {/* Hero Section with Enhanced Animations */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-8 animate-fade-in">
              <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg animate-float">
                <Trophy className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Stay Motivated with
              <span className="text-gradient"> GymBuddy</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Join your friends in a fitness journey. Track your gym attendance, 
              compete on leaderboards, and achieve your fitness goals together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Link
                to="/register"
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2 group"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link
                to="/login"
                className="btn-secondary text-lg px-8 py-4 group"
              >
                <span className="group-hover:scale-105 transition-transform duration-300">Sign In</span>
              </Link>
            </div>

            {/* Floating Stats */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="text-center group">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2 icon-interactive">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">10K+</p>
                <p className="text-sm text-gray-600">Active Users</p>
              </div>
              <div className="text-center group">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 icon-interactive">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">500K+</p>
                <p className="text-sm text-gray-600">Check-ins</p>
              </div>
              <div className="text-center group">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2 icon-interactive">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">5K+</p>
                <p className="text-sm text-gray-600">Groups</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section with Interactive Cards */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to stay motivated
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              GymBuddy combines social motivation with smart tracking to help you 
              build consistent fitness habits.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
              onMouseEnter={() => setHoveredFeature(0)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <CheckCircle className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Daily Check-ins
              </h3>
              <p className="text-gray-600">
                Mark your gym attendance with one tap. Track your progress and 
                build consistent habits.
              </p>
              {hoveredFeature === 0 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">✨ One-tap check-in</p>
                </div>
              )}
            </div>

            {/* Feature 2 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.2s' }}
              onMouseEnter={() => setHoveredFeature(1)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Streak Tracking
              </h3>
              <p className="text-gray-600">
                Watch your streak grow and compete with friends. Never break 
                your momentum again.
              </p>
              {hoveredFeature === 1 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">🔥 Build momentum</p>
                </div>
              )}
            </div>

            {/* Feature 3 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.3s' }}
              onMouseEnter={() => setHoveredFeature(2)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Group Accountability
              </h3>
              <p className="text-gray-600">
                Join fitness groups with friends. Share your progress and 
                motivate each other.
              </p>
              {hoveredFeature === 2 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">👥 Stay accountable</p>
                </div>
              )}
            </div>

            {/* Feature 4 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.4s' }}
              onMouseEnter={() => setHoveredFeature(3)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <Award className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Leaderboards
              </h3>
              <p className="text-gray-600">
                Compete with your group on monthly leaderboards. See who's 
                most consistent.
              </p>
              {hoveredFeature === 3 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">🏆 Compete & win</p>
                </div>
              )}
            </div>

            {/* Feature 5 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.5s' }}
              onMouseEnter={() => setHoveredFeature(4)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Fitness Challenges
              </h3>
              <p className="text-gray-600">
                Participate in group challenges. Set goals and earn rewards 
                together.
              </p>
              {hoveredFeature === 4 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">🎯 Achieve goals</p>
                </div>
              )}
            </div>

            {/* Feature 6 */}
            <div 
              className="card text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: '0.6s' }}
              onMouseEnter={() => setHoveredFeature(5)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 icon-interactive">
                <Calendar className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Progress History
              </h3>
              <p className="text-gray-600">
                View your complete fitness journey. Track patterns and 
                celebrate milestones.
              </p>
              {hoveredFeature === 5 && (
                <div className="mt-4 p-3 bg-primary-50 rounded-lg animate-fade-in">
                  <p className="text-sm text-primary-700 font-medium">📊 Track progress</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Testimonials Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What our users say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of users who transformed their fitness journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card group hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-bold text-primary-600">S</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah M.</h4>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "GymBuddy helped me stay consistent for 6 months straight! The group accountability is amazing."
              </p>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-bold text-green-600">M</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Mike R.</h4>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The leaderboards make working out fun! I've never been this motivated to hit the gym."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced CTA Section */}
      <div className="py-20 bg-gradient-to-r from-primary-600 to-blue-600 text-white bg-pattern">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to transform your fitness journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join thousands of users who are already staying motivated with GymBuddy.
            </p>
            <Link
              to="/register"
              className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 inline-flex items-center space-x-2 group"
            >
              <span>Start Your Free Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6 animate-fade-in">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center animate-float">
                <Trophy className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">GymBuddy</h3>
            <p className="text-gray-400 mb-6">
              Your daily gym motivation & accountability tracker
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <button className="text-gray-400 hover:text-white transition-colors duration-300">About</button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">Features</button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">Support</button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">Privacy</button>
            </div>
            <div className="text-gray-500 text-sm">
              © 2024 GymBuddy. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 