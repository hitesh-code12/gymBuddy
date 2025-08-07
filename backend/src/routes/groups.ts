import express from 'express';
import Group from '../models/Group';
import User from '../models/User';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Create a new group
router.post('/', authenticateToken, async (req: any, res) => {
  try {
    const { name, description, isPrivate, maxMembers } = req.body;

    const group = new Group({
      name,
      description,
      owner: req.user._id,
      members: [],
      isPrivate: isPrivate || false,
      maxMembers: maxMembers || 20
    });

    await group.save();

    // Add group to user's groups
    await User.findByIdAndUpdate(req.user._id, {
      $push: { groups: group._id }
    });

    res.status(201).json({
      message: 'Group created successfully',
      group
    });
  } catch (error: any) {
    console.error('Create group error:', error);
    res.status(500).json({ 
      message: 'Error creating group',
      error: error.message 
    });
  }
});

// Get all groups (public ones)
router.get('/', authenticateToken, async (req: any, res) => {
  try {
    const groups = await Group.find({ isPrivate: false })
      .populate('owner', 'name')
      .select('-members')
      .limit(20);

    res.json({ groups });
  } catch (error: any) {
    console.error('Get groups error:', error);
    res.status(500).json({ 
      message: 'Error fetching groups',
      error: error.message 
    });
  }
});

// Get group by ID
router.get('/:groupId', authenticateToken, async (req: any, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId)
      .populate('owner', 'name email')
      .populate('members', 'name email currentStreak totalCheckins');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if user is member or owner
    const isMember = group.members.some((member: any) => member._id.toString() === req.user._id.toString());
    const isOwner = group.owner._id.toString() === req.user._id.toString();

    if (group.isPrivate && !isMember && !isOwner) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ group });
  } catch (error: any) {
    console.error('Get group error:', error);
    res.status(500).json({ 
      message: 'Error fetching group',
      error: error.message 
    });
  }
});

// Join group by invite code
router.post('/join/:inviteCode', authenticateToken, async (req: any, res) => {
  try {
    const { inviteCode } = req.params;

    const group = await Group.findOne({ inviteCode: inviteCode.toUpperCase() });
    if (!group) {
      return res.status(404).json({ message: 'Invalid invite code' });
    }

    // Check if user is already a member
    const isAlreadyMember = group.members.includes(req.user._id);
    if (isAlreadyMember) {
      return res.status(400).json({ message: 'Already a member of this group' });
    }

    // Check if group is full
    if (group.currentMembers >= group.maxMembers) {
      return res.status(400).json({ message: 'Group is full' });
    }

    // Add user to group
    group.members.push(req.user._id);
    await group.save();

    // Add group to user's groups
    await User.findByIdAndUpdate(req.user._id, {
      $push: { groups: group._id }
    });

    res.json({
      message: 'Successfully joined group',
      group: {
        _id: group._id,
        name: group.name,
        description: group.description
      }
    });
  } catch (error: any) {
    console.error('Join group error:', error);
    res.status(500).json({ 
      message: 'Error joining group',
      error: error.message 
    });
  }
});

// Leave group
router.post('/:groupId/leave', authenticateToken, async (req: any, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if user is a member
    const isMember = group.members.includes(req.user._id);
    if (!isMember) {
      return res.status(400).json({ message: 'Not a member of this group' });
    }

    // Remove user from group
    group.members = group.members.filter((memberId: any) => memberId.toString() !== req.user._id.toString());
    await group.save();

    // Remove group from user's groups
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { groups: group._id }
    });

    res.json({ message: 'Successfully left group' });
  } catch (error: any) {
    console.error('Leave group error:', error);
    res.status(500).json({ 
      message: 'Error leaving group',
      error: error.message 
    });
  }
});

// Remove member from group (admin only)
router.delete('/:groupId/members/:userId', authenticateToken, async (req: any, res) => {
  try {
    const { groupId, userId } = req.params;

    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if user is owner
    if (group.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only group owner can remove members' });
    }

    // Remove user from group
    group.members = group.members.filter((memberId: any) => memberId.toString() !== userId);
    await group.save();

    // Remove group from user's groups
    await User.findByIdAndUpdate(userId, {
      $pull: { groups: group._id }
    });

    res.json({ message: 'Member removed successfully' });
  } catch (error: any) {
    console.error('Remove member error:', error);
    res.status(500).json({ 
      message: 'Error removing member',
      error: error.message 
    });
  }
});

export default router; 