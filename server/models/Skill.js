import mongoose from 'mongoose';

export const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools'];
export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      unique: true,
      maxlength: [60, 'Skill name cannot exceed 60 characters'],
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: SKILL_CATEGORIES,
    },
    level: {
      type: String,
      enum: SKILL_LEVELS,
      default: 'Intermediate',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Skill = mongoose.model('Skill', skillSchema);
