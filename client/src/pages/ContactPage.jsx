import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ChevronDown,
  Send,
  Loader2,
  Info,
} from 'lucide-react';
import { api } from '../lib/api';
import { useSEO } from '../lib/useSEO';
import { TextReveal } from '../components/RevealPrimitives';

const contactFaqs = [
  {
    q: 'How are initial consultations scheduled?',
    a: 'Submit the enquiry form with a concise summary of your legal matter. Our office responds during chamber hours to confirm an in-person appointment at New Delhi chambers or a scheduled video/telephonic conference.',
  },
  {
    q: 'Does submitting the enquiry form create an advocate–client relationship?',
    a: 'No. Submitting an enquiry is strictly an initial request for communication and does not create an advocate–client relationship until a formal engagement is confirmed.',
  },
  {
    q: 'Should confidential documents be uploaded or pasted into the form?',
    a: 'Please share only an overview of your concern in the web form. Confidential pleadings or evidence can be shared securely once an initial consultation is scheduled.',
  },
];

export default function ContactPage({ settings, practiceAreas = [] }) {
  const [searchParams] = useSearchParams();
  const initialArea = searchParams.get('area') || 'General Legal Enquiry';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: initialArea,
    subject: '',
    message: '',
    consentAccepted: true,
  });

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useSEO({
    title: 'Contact Us',
    description:
      'Contact Ravindra Vikram Law Associates in New Delhi. Submit a consultation enquiry or view chamber details at Patiala House Courts.',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setResult(null);

    try {
      const res = await api.submitContact(form);
      setResult(res);
      setForm({
        name: '',
        email: '',
        phone: '',
        practiceArea: 'General Legal Enquiry',
        subject: '',
        message: '',
        consentAccepted: true,
      });
    } catch (err) {
      setError(err.message || 'Unable to send your enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const address =
    settings?.address || 'Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001';
  const phone = settings?.phone || '+91 11 2338 0000';
  const email = settings?.email || 'office@associatesandrv.in';
  const officeHours = settings?.officeHours || 'Monday – Saturday, 10:00 AM – 6:30 PM IST';

  return (
    <div className="pt-20 sm:pt-24 bg-[#F8FAFC]">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-18 border-b border-[#0B1F42]/12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
            <span className="h-[2px] w-8 bg-[#0369A1]" />
            <span>New Delhi Chambers · Enquiries</span>
          </div>
          <TextReveal
            as="h1"
            immediate
            className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#0B1F42]"
          >
            Contact Our Chambers
          </TextReveal>
          <p className="mt-4 text-sm sm:text-lg leading-relaxed text-[#334155] text-justify">
            Write to Ravindra Vikram Law Associates to request a consultation or submit an enquiry.
            Automated notifications and acknowledgements are delivered via Brevo transactional email.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Left: Chamber Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#0B1F42]/15 bg-white p-6 sm:p-7 space-y-5 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F42]">
                Office Coordinates
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#0369A1] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                      Chamber Address
                    </span>
                    <p className="mt-1 text-[#0B1F42] font-medium leading-relaxed">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-[#0369A1] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                      Telephone
                    </span>
                    <p className="mt-1 text-[#0B1F42] font-medium">{phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-[#0369A1] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 block font-medium text-[#0284C7] underline break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-[#0369A1] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                      Office Hours
                    </span>
                    <p className="mt-1 text-[#0B1F42] font-medium">{officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0B1F42]/10">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2.5">
                  Official Social Channels
                </span>
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  <a
                    href={settings?.socialLinks?.facebook || 'https://www.facebook.com/associatesandrv/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#0B1F42]/20 px-3 py-1.5 text-[#0B1F42] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={settings?.socialLinks?.twitter || 'https://www.twitter.com/associatesandrv'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#0B1F42]/20 px-3 py-1.5 text-[#0B1F42] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href={
                      settings?.socialLinks?.youtube ||
                      'https://www.youtube.com/channel/UCCDGK-3d2OhyF-Ehuqq_PMw'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#0B1F42]/20 px-3 py-1.5 text-[#0B1F42] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
                  >
                    YouTube
                  </a>
                  <a
                    href={
                      settings?.socialLinks?.linkedin ||
                      'https://www.linkedin.com/company/associatesandrv'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#0B1F42]/20 px-3 py-1.5 text-[#0B1F42] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="border border-[#0B1F42]/15 overflow-hidden bg-white">
              <div className="px-5 py-3 border-b border-[#0B1F42]/10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                <span>Location Map</span>
                <span>Patiala House Courts, India Gate</span>
              </div>
              <iframe
                title="Patiala House Courts, India Gate, New Delhi"
                src="https://www.google.com/maps?q=Patiala+House+Courts+India+Gate+New+Delhi+110001&output=embed"
                loading="lazy"
                className="h-60 w-full border-0"
              />
            </div>
          </div>

          {/* Right: Consultation Enquiry Form (Brevo Backend) */}
          <div className="lg:col-span-7">
            <div className="border border-[#0B1F42]/15 bg-white p-6 sm:p-10 shadow-sm">
              <div className="mb-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
                  Direct Enquiry
                </span>
                <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#0B1F42]">
                  Request a Legal Consultation
                </h2>
              </div>

              {result ? (
                <div className="border border-[#0284C7] bg-[#F8FAFC] p-8 space-y-4">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1F42]">
                      Enquiry Submitted Successfully
                    </h3>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Thank you for writing to Ravindra Vikram Law Associates. Your enquiry has been
                    recorded by our office.
                  </p>
                  {result.emailDelivery?.note && (
                    <div className="flex items-start gap-2.5 bg-white p-3.5 border border-[#0B1F42]/15 text-xs text-[#334155]">
                      <Info className="h-4 w-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{result.emailDelivery.note}</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="bg-[#0B1F42] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="border border-red-700/30 bg-red-50 p-4 text-xs text-red-800">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                        Subject Area
                      </label>
                      <select
                        value={form.practiceArea}
                        onChange={(e) => setForm({ ...form, practiceArea: e.target.value })}
                        className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                      >
                        <option value="General Legal Enquiry">General Legal Enquiry</option>
                        {practiceAreas.map((area) => (
                          <option key={area.slug} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                      Subject *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Brief subject of your legal concern"
                      className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1.5">
                      Enquiry Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Please share a high-level overview of your matter without sensitive documents..."
                      className="w-full border border-[#0B1F42]/25 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[#334155] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-0.5 accent-[#0B1F42]"
                    />
                    <span>
                      I acknowledge the{' '}
                      <Link to="/disclaimer/" className="underline font-semibold text-[#0B1F42]">
                        Disclaimer
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy-policy/" className="underline font-semibold text-[#0B1F42]">
                        Privacy Policy
                      </Link>
                      , and understand that sending this enquiry does not create an advocate–client
                      relationship.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-cursor="magnetic"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#0B1F42] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#0284C7] transition-colors disabled:opacity-50 rounded-sm"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Consultation FAQs */}
        <div className="mt-14 sm:mt-16 max-w-4xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
            Enquiry Guidelines
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F42] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="border-t border-[#0B1F42]/15">
            {contactFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border-b border-[#0B1F42]/15">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between py-4 sm:py-5 text-left gap-4"
                  >
                    <span className="font-serif text-lg sm:text-2xl font-medium text-[#0B1F42]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#0369A1] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-[#334155] text-justify">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
