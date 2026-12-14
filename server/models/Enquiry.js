import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: '', trim: true },
    practiceArea: { type: String, default: 'General Legal Enquiry', trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    consentAccepted: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'responded', 'archived'],
      default: 'new',
    },
    emailStatus: {
      type: String,
      enum: ['sent', 'skipped', 'failed'],
      default: 'skipped',
    },
    emailMessageId: { type: String, default: '' },
    emailError: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
