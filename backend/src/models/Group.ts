import mongoose, { Document, Schema } from 'mongoose';

export interface IGroup extends Document {
  name: string;
  description?: string;
  owner: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
  inviteCode: string;
  isPrivate: boolean;
  maxMembers: number;
  currentMembers: number;
  createdAt: Date;
  updatedAt: Date;
}

const groupSchema = new Schema<IGroup>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: [50, 'Group name cannot be more than 50 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  inviteCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  isPrivate: {
    type: Boolean,
    default: false
  },
  maxMembers: {
    type: Number,
    default: 20,
    min: [2, 'Group must have at least 2 members'],
    max: [100, 'Group cannot have more than 100 members']
  },
  currentMembers: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

// Generate invite code before saving
groupSchema.pre('save', function(next) {
  if (!this.isModified('inviteCode')) {
    // Generate a random 6-character invite code
    this.inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  }
  next();
});

// Update current members count when members array changes
groupSchema.pre('save', function(next) {
  this.currentMembers = this.members.length + 1; // +1 for owner
  next();
});

// Index for better query performance
groupSchema.index({ inviteCode: 1 });
groupSchema.index({ owner: 1 });
groupSchema.index({ members: 1 });

export default mongoose.model<IGroup>('Group', groupSchema); 