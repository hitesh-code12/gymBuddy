import express from 'express';
import Attendance from '../models/Attendance';
import User from '../models/User';
import Group from '../models/Group';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Check in for today
router.post('/checkin', authenticateToken, async (req: any, res) => {
  try {
    const { groupId, note, workoutType, duration } = req.body;

    // Validate group membership
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.includes(req.user._id) || group.owner.toString() === req.user._id.toString();
    if (!isMember) {
      return res.status(403).json({ message: 'Not a member of this group' });
    }

    // Check if already checked in today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingCheckin = await Attendance.findOne({
      user: req.user._id,
      group: groupId,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    });

    if (existingCheckin) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    // Create attendance record
    const attendance = new Attendance({
      user: req.user._id,
      group: groupId,
      date: new Date(),
      note,
      workoutType,
      duration
    });

    await attendance.save();

    // Update user stats
    const user = await User.findById(req.user._id);
    if (user) {
      user.totalCheckins += 1;
      
      // Calculate streak
      const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      const yesterdayCheckin = await Attendance.findOne({
        user: req.user._id,
        group: groupId,
        date: {
          $gte: yesterday,
          $lt: today
        }
      });

      if (yesterdayCheckin) {
        user.currentStreak += 1;
      } else {
        user.currentStreak = 1;
      }

      if (user.currentStreak > user.longestStreak) {
        user.longestStreak = user.currentStreak;
      }

      await user.save();
    }

    res.status(201).json({
      message: 'Check-in successful',
      attendance: {
        _id: attendance._id,
        date: attendance.date,
        note: attendance.note,
        workoutType: attendance.workoutType,
        duration: attendance.duration
      }
    });
  } catch (error: any) {
    console.error('Check-in error:', error);
    res.status(500).json({ 
      message: 'Error checking in',
      error: error.message 
    });
  }
});

// Get user's attendance history
router.get('/history', authenticateToken, async (req: any, res) => {
  try {
    const { groupId, limit = 30 } = req.query;

    const query: any = { user: req.user._id };
    if (groupId) {
      query.group = groupId;
    }

    const attendance = await Attendance.find(query)
      .populate('group', 'name')
      .sort({ date: -1 })
      .limit(parseInt(limit as string));

    res.json({ attendance });
  } catch (error: any) {
    console.error('Get history error:', error);
    res.status(500).json({ 
      message: 'Error fetching attendance history',
      error: error.message 
    });
  }
});

// Get group attendance for today
router.get('/group/:groupId/today', authenticateToken, async (req: any, res) => {
  try {
    const { groupId } = req.params;

    // Validate group membership
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.includes(req.user._id) || group.owner.toString() === req.user._id.toString();
    if (!isMember) {
      return res.status(403).json({ message: 'Not a member of this group' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAttendance = await Attendance.find({
      group: groupId,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    }).populate('user', 'name');

    res.json({ 
      attendance: todayAttendance,
      totalMembers: group.currentMembers,
      checkedInToday: todayAttendance.length
    });
  } catch (error: any) {
    console.error('Get group attendance error:', error);
    res.status(500).json({ 
      message: 'Error fetching group attendance',
      error: error.message 
    });
  }
});

// Get group leaderboard
router.get('/group/:groupId/leaderboard', authenticateToken, async (req: any, res) => {
  try {
    const { groupId } = req.params;
    const { period = 'month' } = req.query;

    // Validate group membership
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.includes(req.user._id) || group.owner.toString() === req.user._id.toString();
    if (!isMember) {
      return res.status(403).json({ message: 'Not a member of this group' });
    }

    // Calculate date range
    const now = new Date();
    let startDate: Date;
    
    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // Get attendance counts for all members
    const memberIds = [...group.members, group.owner];
    
    const leaderboard = await Attendance.aggregate([
      {
        $match: {
          group: group._id,
          date: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$user',
          checkins: { $sum: 1 }
        }
      },
      {
        $sort: { checkins: -1 }
      }
    ]);

    // Get user details
    const leaderboardWithUsers = await User.populate(leaderboard, {
      path: '_id',
      select: 'name currentStreak longestStreak'
    });

    res.json({ 
      leaderboard: leaderboardWithUsers,
      period,
      startDate,
      endDate: now
    });
  } catch (error: any) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ 
      message: 'Error fetching leaderboard',
      error: error.message 
    });
  }
});

export default router; 