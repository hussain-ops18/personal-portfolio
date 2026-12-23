import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'site',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '/resume.pdf',
    },
    resumeFileName: {
      type: String,
      trim: true,
      default: 'Khadhar_Hussain_Resume.pdf',
    },
    resumePdfBase64: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Setting = mongoose.model('Setting', settingSchema);
