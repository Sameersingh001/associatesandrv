import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    featuredImage: {
      url: { type: String, default: '/images/insights-column.png' },
      publicId: { type: String, default: '' },
      alt: { type: String, default: '' },
    },
    author: {
      name: { type: String, default: 'Ravindra Vikram' },
      role: { type: String, default: 'Managing Advocate' },
    },
    publishedAt: { type: Date, default: Date.now },
    readingTime: { type: Number, default: 5 },
    featured: { type: Boolean, default: false },
    tags: [{ type: String, trim: true }],
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
    legalReviewNote: { type: String, default: '' },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

articleSchema.index({ title: 'text', excerpt: 'text', content: 'text', category: 'text' });

export default mongoose.models.Article || mongoose.model('Article', articleSchema);
