import express from 'express';
import Challenge from '../models/Challenge';
import Group from '../models/Group';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Create a new challenge
router.post('/', authenticateToken, async (req: any, res) => {
  try {
    const { title, description, groupId, type, startDate, endDate, target, rewards } = req.body;

    // Validate group ownership
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only group owner can create challenges' });
    }

    const challenge = new Challenge({
      title,
      description,
      group: groupId,
      createdBy: req.user._id,
      type,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      target,
      rewards,
      participants: []
    });

    await challenge.save();

    res.status(201).json({
      message: 'Challenge created successfully',
      challenge
    });
  } catch (error: any) {
    console.error('Create challenge error:', error);
    res.status(500).json({ 
      message: 'Error creating challenge',
      error: error.message 
    });
  }
});

// Get group challenges
router.get('/group/:groupId', authenticateToken, async (req: any, res) => {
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

    const challenges = await Challenge.find({ 
      group: groupId,
      isActive: true 
    })
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 });

    res.json({ challenges });
  } catch (error: any) {
    console.error('Get challenges error:', error);
    res.status(500).json({ 
      message: 'Error fetching challenges',
      error: error.message 
    });
  }
});

// Join a challenge
router.post('/:challengeId/join', authenticateToken, async (req: any, res) => {
  try {
    const { challengeId } = req.params;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Check if challenge is active
    if (!challenge.isActive) {
      return res.status(400).json({ message: 'Challenge is not active' });
    }

    // Check if user is already a participant
    if (challenge.participants.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already participating in this challenge' });
    }

    // Validate group membership
    const group = await Group.findById(challenge.group);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.includes(req.user._id) || group.owner.toString() === req.user._id.toString();
    if (!isMember) {
      return res.status(403).json({ message: 'Not a member of this group' });
    }

    // Add user to participants
    challenge.participants.push(req.user._id);
    await challenge.save();

    res.json({
      message: 'Successfully joined challenge',
      challenge
    });
  } catch (error: any) {
    console.error('Join challenge error:', error);
    res.status(500).json({ 
      message: 'Error joining challenge',
      error: error.message 
    });
  }
});

// Leave a challenge
router.post('/:challengeId/leave', authenticateToken, async (req: any, res) => {
  try {
    const { challengeId } = req.params;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Remove user from participants
    challenge.participants = challenge.participants.filter(
      (participantId: any) => participantId.toString() !== req.user._id.toString()
    );
    await challenge.save();

    res.json({ message: 'Successfully left challenge' });
  } catch (error: any) {
    console.error('Leave challenge error:', error);
    res.status(500).json({ 
      message: 'Error leaving challenge',
      error: error.message 
    });
  }
});

// Get challenge details
router.get('/:challengeId', authenticateToken, async (req: any, res) => {
  try {
    const { challengeId } = req.params;

    const challenge = await Challenge.findById(challengeId)
      .populate('createdBy', 'name')
      .populate('participants', 'name currentStreak totalCheckins');

    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Validate group membership
    const group = await Group.findById(challenge.group);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.includes(req.user._id) || group.owner.toString() === req.user._id.toString();
    if (!isMember) {
      return res.status(403).json({ message: 'Not a member of this group' });
    }

    res.json({ challenge });
  } catch (error: any) {
    console.error('Get challenge error:', error);
    res.status(500).json({ 
      message: 'Error fetching challenge',
      error: error.message 
    });
  }
});

// Update challenge (admin only)
router.put('/:challengeId', authenticateToken, async (req: any, res) => {
  try {
    const { challengeId } = req.params;
    const { title, description, target, rewards, isActive } = req.body;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Check if user is the creator
    if (challenge.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only challenge creator can update' });
    }

    // Update fields
    if (title) challenge.title = title;
    if (description) challenge.description = description;
    if (target) challenge.target = target;
    if (rewards) challenge.rewards = rewards;
    if (typeof isActive === 'boolean') challenge.isActive = isActive;

    await challenge.save();

    res.json({
      message: 'Challenge updated successfully',
      challenge
    });
  } catch (error: any) {
    console.error('Update challenge error:', error);
    res.status(500).json({ 
      message: 'Error updating challenge',
      error: error.message 
    });
  }
});

export default router; 