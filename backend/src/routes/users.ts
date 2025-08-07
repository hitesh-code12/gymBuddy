import express from 'express';
import User from '../models/User';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Get user statistics
router.get('/stats', authenticateToken, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      totalCheckins: user.totalCheckins,
      groups: user.groups.length
    });
  } catch (error: any) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      message: 'Error fetching user statistics',
      error: error.message 
    });
  }
});

// Get user's groups
router.get('/groups', authenticateToken, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'groups',
        select: 'name description owner currentMembers maxMembers inviteCode'
      })
      .select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ groups: user.groups });
  } catch (error: any) {
    console.error('Get groups error:', error);
    res.status(500).json({ 
      message: 'Error fetching user groups',
      error: error.message 
    });
  }
});

// Search users (for adding to groups)
router.get('/search', authenticateToken, async (req: any, res) => {
  try {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ message: 'Search query required' });
    }

    const users = await User.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ],
      _id: { $ne: req.user._id } // Exclude current user
    })
    .select('name email')
    .limit(10);

    res.json({ users });
  } catch (error: any) {
    console.error('Search users error:', error);
    res.status(500).json({ 
      message: 'Error searching users',
      error: error.message 
    });
  }
});

export default router; 