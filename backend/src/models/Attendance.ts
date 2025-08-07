import mongoose, { Document, Schema } from 'mongoose';

export interface IAttendance extends Document {
  user: mongoose.Types.ObjectId;
  group: mongoose.Types.ObjectId;
  date: Date;
  note?: string;
  workoutType?: string;
  duration?: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

const attendanceSchema = new Schema<IAttendance>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  group: {
    type: Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  note: {
    type: String,
    trim: true,
    maxlength: [200, 'Note cannot be more than 200 characters']
  },
  workoutType: {
    type: String,
    enum: ['cardio', 'strength', 'flexibility', 'mixed', 'other'],
    default: 'other'
  },
  duration: {
    type: Number,
    min: [1, 'Duration must be at least 1 minute'],
    max: [480, 'Duration cannot exceed 8 hours']
  }
}, {
  timestamps: true
});

// Compound index to ensure one check-in per user per day per group
attendanceSchema.index({ user: 1, group: 1, date: 1 }, { unique: true });

// Index for querying attendance by date ranges
attendanceSchema.index({ date: 1 });
attendanceSchema.index({ group: 1, date: 1 });

// Virtual for formatted date
attendanceSchema.virtual('formattedDate').get(function() {
  return this.date.toISOString().split('T')[0];
});

// Ensure virtuals are serialized
attendanceSchema.set('toJSON', { virtuals: true });
attendanceSchema.set('toObject', { virtuals: true });

export default mongoose.model<IAttendance>('Attendance', attendanceSchema); 