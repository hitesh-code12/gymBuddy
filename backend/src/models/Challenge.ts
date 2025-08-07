import mongoose, { Document, Schema } from 'mongoose';

export interface IChallenge extends Document {
  title: string;
  description: string;
  group: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  type: 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  target: number; // target check-ins or other metric
  participants: mongoose.Types.ObjectId[];
  isActive: boolean;
  rewards?: string;
  createdAt: Date;
  updatedAt: Date;
}

const challengeSchema = new Schema<IChallenge>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  group: {
    type: Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['weekly', 'monthly', 'custom'],
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  target: {
    type: Number,
    required: true,
    min: [1, 'Target must be at least 1']
  },
  participants: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  rewards: {
    type: String,
    trim: true,
    maxlength: [200, 'Rewards description cannot be more than 200 characters']
  }
}, {
  timestamps: true
});

// Validate that end date is after start date
challengeSchema.pre('save', function(next) {
  if (this.endDate <= this.startDate) {
    next(new Error('End date must be after start date'));
  }
  next();
});

// Index for better query performance
challengeSchema.index({ group: 1, isActive: 1 });
challengeSchema.index({ startDate: 1, endDate: 1 });
challengeSchema.index({ participants: 1 });

export default mongoose.model<IChallenge>('Challenge', challengeSchema); 