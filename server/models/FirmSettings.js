import mongoose from 'mongoose';

const firmSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    firmName: { type: String, default: 'Ravindra Vikram Law Associates' },
    tagline: { type: String, default: 'Clarity in Law. Confidence in Every Decision.' },
    locationShort: { type: String, default: 'New Delhi, India' },
    address: {
      type: String,
      default: 'Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001',
    },
    phone: { type: String, default: '+91 11 2338 0000' },
    email: { type: String, default: 'office@associatesandrv.in' },
    officeHours: { type: String, default: 'Monday – Saturday, 10:00 AM – 6:30 PM IST' },
    managingAdvocate: {
      name: { type: String, default: 'Adv. Ravindra Vikram' },
      designation: { type: String, default: 'Founder & Managing Advocate' },
      bio: { type: String, default: '' },
      credentials: { type: String, default: 'Bar Council of Delhi · Patiala House Courts & Delhi High Court' },
    },
    aboutIntro: { type: String, default: '' },
    vision: { type: String, default: '' },
    mission: { type: String, default: '' },
    philosophy: { type: String, default: '' },
    socialLinks: {
      facebook: { type: String, default: 'https://www.facebook.com/associatesandrv/' },
      twitter: { type: String, default: 'https://www.twitter.com/associatesandrv' },
      youtube: { type: String, default: 'https://www.youtube.com/channel/UCCDGK-3d2OhyF-Ehuqq_PMw' },
      linkedin: { type: String, default: 'https://www.linkedin.com/company/associatesandrv' },
    },
    privacyPolicyHtml: { type: String, default: '' },
    disclaimerHtml: { type: String, default: '' },
    seoDefault: {
      metaTitle: { type: String, default: 'Ravindra Vikram Law Associates | New Delhi' },
      metaDescription: {
        type: String,
        default:
          'Thoughtful legal guidance, strategic representation, legal insights and online legal internships from Ravindra Vikram Law Associates, New Delhi.',
      },
    },
  },
  { timestamps: true }
);

export default mongoose.models.FirmSettings || mongoose.model('FirmSettings', firmSettingsSchema);
