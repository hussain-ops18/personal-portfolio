import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = ['Full-Stack', 'Frontend', 'Backend', 'Other'];

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    summary: {
      type: String,
      required: [true, 'Short project summary is required'],
      trim: true,
      maxlength: [260, 'Summary cannot exceed 260 characters'],
    },
    description: {
      type: String,
      required: [true, 'Detailed project description is required'],
      trim: true,
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    techStack: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one technology tag is required',
      },
    },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      default: 'Full-Stack',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    repoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
