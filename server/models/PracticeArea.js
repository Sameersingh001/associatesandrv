import mongoose from 'mongoose';

const practiceAreaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, default: '' },
    shortDescription: { type: String, required: true },
    overview: { type: String, required: true },
    mattersCovered: [{ type: String }],
    legalFramework: [
      {
        statute: { type: String, required: true },
        description: { type: String, default: '' },
      },
    ],
    firmApproach: [{ type: String }],
    image: {
      url: { type: String, default: '/images/practice-scales.png' },
      publicId: { type: String, default: '' },
    },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.models.PracticeArea || mongoose.model('PracticeArea', practiceAreaSchema);
