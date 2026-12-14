import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Clock,
  PhoneCall,
  Award,
  ChevronDown,
  ExternalLink,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { TextReveal, ImageMaskReveal } from '../components/RevealPrimitives';

const GOOGLE_FORM_URL = 'https://forms.gle/NVnwjB1y7PFGTNXs8';

const researchTopics = [
  'Corporate Law',
  'Family Law',
  'Constitution Law',
  'Intellectual Property Rights (IPR)',
  'Arbitration Law',
  'Environmental Law',
  'Criminal Law',
  'Civil Law',
];

const faqs = [
  {
    q: 'Who is eligible to apply for the internship programme?',
    a: 'Any law student or law graduate across India is welcome to apply. All we ask of you is competent legal research and writing skills.',
  },
  {
    q: 'What is the mode and duration of the internship?',
    a: 'You are free to work from your college or home. Communication is conducted via phone calls and emails, and the duration is flexible from one to three months.',
  },
  {
    q: 'When are the Certificate of Excellence and Recommendation Letter awarded?',
    a: 'A Certificate of Excellence along with a Recommendation Letter will be provided after 5–10 competent articles have been contributed during your internship period. Exceptional applicants may also be invited to intern with us full-time.',
  },
  {
    q: 'Is there a deadline to apply?',
    a: 'Noapplications are accepted on an ongoing basis. You can submit your application at any time through the official Google Form.',
  },
];

export default function InternshipPage() {
  const [openFaq, setOpenFaq] = useState(0);

  useSEO({
    title: 'Online Research Interns at Ravindra Vikram Law Associates',
    description:
      'Online Research Internship Programme inviting law students and graduates across India to research and write short legal articles. Flexible 1–3 month duration. Apply via Google Form.',
  });

  return (
    <div className="pt-20 sm:pt-24 bg-[#F8FAFC]">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-20 border-b border-[#0B1F42]/12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
              <span className="h-[2px] w-8 bg-[#0369A1]" />
              <span>Application Deadline: Ongoing</span>
            </div>
            <TextReveal
              as="h1"
              immediate
              className="font-serif text-[1.85rem] sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.12] text-[#0B1F42]"
            >
              Online Research Interns at Ravindra Vikram Law Associates
            </TextReveal>
            <p className="text-sm sm:text-lg leading-relaxed text-[#334155] text-justify max-w-2xl">
              Ravindra Vikram Law Associates is inviting law students across India to research and
              write short articles on law. All we ask of you is competent legal research and writing
              skills.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="magnetic"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0B1F42] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#0284C7] transition-colors rounded-sm"
              >
                Apply Now (Google Form)
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImageMaskReveal
              src="/images/internship-research.jpg"
              alt="Legal research journals and fountain pen"
              className="aspect-[16/10] max-h-[300px] border border-[#0B1F42]/15 rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* About the Internship Programme */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 border-b border-[#0B1F42]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
              About the Internship Programme
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#0B1F42]">
              Collaborative Legal Research &amp; Writing From Home or College
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              The aim of this programme is to create a collaborative and productive relationship
              between the law firm and law students in the realm of the Indian legal system.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              You are free to work from your college or home – just send us short articles on the
              latest news, updates, cases, and amendments related to Corporate, Family,
              Constitution, IPR and Arbitration Laws, Environmental Law, Criminal and Civil Laws.
            </p>
          </div>

          <div className="lg:col-span-5 border border-[#0B1F42]/15 bg-white p-6 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1F42]">
              Focus Areas for Articles
            </h3>
            <div className="flex flex-wrap gap-2">
              {researchTopics.map((topic) => (
                <span
                  key={topic}
                  className="border border-[#0B1F42]/20 bg-[#EEF2F7] px-3 py-1.5 text-xs font-medium text-[#0B1F42]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Details Cards */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 border-b border-[#0B1F42]/12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <div className="border border-[#0B1F42]/15 p-6 space-y-2.5 bg-white">
            <GraduationCap className="h-5 w-5 text-[#0369A1]" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F42]">Eligibility</h3>
            <p className="text-sm text-[#334155] leading-relaxed text-justify">
              Any law student or graduate is welcome to apply.
            </p>
          </div>

          <div className="border border-[#0B1F42]/15 p-6 space-y-2.5 bg-white">
            <Clock className="h-5 w-5 text-[#0369A1]" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F42]">Duration</h3>
            <p className="text-sm text-[#334155] leading-relaxed text-justify">
              The duration is flexible, one to three months.
            </p>
          </div>

          <div className="border border-[#0B1F42]/15 p-6 space-y-2.5 bg-white">
            <PhoneCall className="h-5 w-5 text-[#0369A1]" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F42]">Mode of Internship</h3>
            <p className="text-sm text-[#334155] leading-relaxed text-justify">
              Work remotely from your college or home. Communication via phone calls and emails.
            </p>
          </div>

          <div className="border border-[#0B1F42]/15 p-6 space-y-2.5 bg-white">
            <CalendarCheck className="h-5 w-5 text-[#0369A1]" />
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F42]">
              Application Deadline
            </h3>
            <p className="text-sm text-[#334155] leading-relaxed text-justify">
              <strong>Ongoing</strong>  rolling review throughout the year.
            </p>
          </div>
        </div>

        {/* Certificate + Benefits */}
        <div className="mt-8 border border-[#0B1F42]/15 bg-[#EEF2F7] p-6 sm:p-9 flex flex-col md:flex-row md:items-center gap-5 sm:gap-6">
          <div className="h-12 w-12 rounded-full bg-[#0B1F42] text-[#F2B029] flex items-center justify-center shrink-0">
            <Award className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F42]">
              Certificate + Benefits
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              A <strong>Certificate of Excellence</strong> along with a{' '}
              <strong>Recommendation Letter</strong> will be provided after 5–10 competent articles
              have been contributed during the internship period. Exceptional applicants may be
              invited to intern with us full-time.
            </p>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 space-y-14">
        <div data-cursor-theme="dark" className="bg-[#0B1F42] text-white p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2B029]">
                How to Apply
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Submit Your Application via Google Form
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#CBD5E1]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#F2B029] shrink-0 mt-0.5" />
                  <span>
                    Prepare your <strong className="text-white">resume</strong>, a{' '}
                    <strong className="text-white">short writing sample</strong>, your{' '}
                    <strong className="text-white">areas of interest</strong>, and your reasoning
                    for applying to this online research internship.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#F2B029] shrink-0 mt-0.5" />
                  <span>
                    Complete and submit the official{' '}
                    <a
                      href={GOOGLE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F2B029] underline break-all font-semibold"
                    >
                      Internship Application Form
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end justify-center">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="magnetic"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F2B029] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F42] hover:bg-white transition-colors rounded-sm w-full sm:w-auto"
              >
                Fill Internship Application Form
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
            Clarifications
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F42] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="border-t border-[#0B1F42]/15">
            {faqs.map((faq, idx) => {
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
                      className={`h-5 w-5 text-[#0369A1] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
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
                        <p className="pb-5 text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
                          {faq.a}
                        </p>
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
