import mongoose from 'mongoose';

const bugSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [120, 'Title cannot be more than 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: ['UI/UX', 'Backend', 'Frontend', 'Database', 'Authentication', 'Performance', 'Validation', 'Other'],
        message: '{VALUE} is not a supported category',
      },
    },
    priority: {
      type: String,
      enum: {
        values: ['Low', 'Medium', 'High', 'Critical'],
        message: '{VALUE} is not a valid priority',
      },
      default: 'Medium',
    },
    status: {
      type: String,
      enum: {
        values: ['Open', 'In Progress', 'Resolved'],
        message: '{VALUE} is not a valid status',
      },
      default: 'Open',
    },
    reporter: {
      type: String,
      trim: true,
      default: 'Anonymous',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Bug', bugSchema);