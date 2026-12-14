import { motion } from 'framer-motion';
import { ArrowRight, Scale, ShieldCheck, BookOpenCheck } from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { TextReveal, ImageMaskReveal } from '../components/RevealPrimitives';
import MagneticButton from '../components/MagneticButton';
import SectionDivider from '../components/SectionDivider';

const milestones = [
  {
    phase: 'Foundation',
    title: 'Chamber Establishment in New Delhi',
    detail:
      'Established independent chambers at Patiala House Courts, India Gate, focusing on civil, commercial, and trial advocacy.',
  },
  {
    phase: 'Expansion',
    title: 'Editorial Legal Knowledge Initiative',
    detail:
      'Launched public legal commentary on corporate structuring, matrimonial mediation, cyber remedies, and statutory governance.',
  },
  {
    phase: 'Mentorship',
    title: 'Pan-India Online Research Internship',
    detail:
      'Opened structured 1–3 month remote research and drafting cohorts for law undergraduates and recent graduates across India.',
  },
  {
    phase: 'Modern Practice',
    title: 'Integrated Advisory & Dispute Resolution',
    detail:
      'Supporting clients across corporate compliance, arbitration, family settlements, privacy governance, and High Court writ practice.',
  },
];

export default function AboutPage({ settings }) {
  useSEO({
    title: 'About Us',
    description:
      'Learn about Ravindra Vikram Law Associates — our legal philosophy, vision, mission, managing advocate, and New Delhi chambers.',
  });

  const advocate = settings?.managingAdvocate || {};

  return (
    <div className="pt-16 sm:pt-20 bg-[#F8FAFC]">
      {/* Page Header with Architectural Background */}
      <section
        data-cursor-theme="dark"
        className="relative bg-[#0B1F42] text-white overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero-courthouse.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B1F42]/80 via-[#0B1F42]/80 to-[#07152E]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-18 lg:px-10 lg:py-24">
          <div className="max-w-4xl">
            <TextReveal
              as="h1"
              immediate
              className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white"
            >
              Principled Advocacy Built on Preparation and Clarity
            </TextReveal>
            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#E2E8F0] text-justify max-w-3xl">
              {settings?.aboutIntro}
            </p>
          </div>
        </div>
      </section>

      <SectionDivider
        fromColor="#07152E"
        toColor="#F8FAFC"
        accentColor="#0284C7"
        highlightColor="#F2B029"
        variant="arch"
      />

      {/* Firm Background & Compact Masked Image */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-4 sm:space-y-5"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F42]">
              Our Background &amp; Chambers
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              Operating from New Delhi with chambers at Patiala House Courts, Ravindra Vikram Law
              Associates brings together courtroom discipline and thoughtful legal research. Our
              work spans litigation, contractual risk advisory, matrimonial mediation, and
              digital-age regulatory compliance.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              Whether advising an early-stage founder on incorporation, guiding a family through
              mediation, or representing a litigant in commercial or criminal proceedings, we believe
              measured preparation is the strongest safeguard of a client’s interests.
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <ImageMaskReveal
              src="/images/about-chambers.jpg"
              alt="Law library and chambers in New Delhi"
              className="aspect-[16/11] max-h-[340px] sm:max-h-[360px] border border-[#0B1F42]/15 rounded-sm"
              parallax
            />
          </div>
        </div>
      </section>

      <SectionDivider
        fromColor="#F8FAFC"
        toColor="#0B1F42"
        accentColor="#0284C7"
        highlightColor="#F2B029"
        variant="arch"
      />

      {/* Vision, Mission, Philosophy (Dark Navy  Gold highlights kept) */}
      <section data-cursor-theme="dark" className="bg-[#0B1F42] text-white py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="border border-white/15 bg-white/[0.04] p-6 sm:p-7 space-y-3"
          >
            <Scale className="h-6 w-6 text-[#F2B029]" />
            <h3 className="font-serif text-2xl sm:text-3xl font-medium">Vision</h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1] text-justify">{settings?.vision}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="border border-white/15 bg-white/[0.04] p-6 sm:p-7 space-y-3"
          >
            <BookOpenCheck className="h-6 w-6 text-[#F2B029]" />
            <h3 className="font-serif text-2xl sm:text-3xl font-medium">Mission</h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1] text-justify">{settings?.mission}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="border border-white/15 bg-white/[0.04] p-6 sm:p-7 space-y-3"
          >
            <ShieldCheck className="h-6 w-6 text-[#F2B029]" />
            <h3 className="font-serif text-2xl sm:text-3xl font-medium">Legal Philosophy</h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1] text-justify">{settings?.philosophy}</p>
          </motion.div>
        </div>
      </section>

      <SectionDivider
        fromColor="#0B1F42"
        toColor="#F8FAFC"
        accentColor="#0284C7"
        highlightColor="#F2B029"
        variant="wave"
        flip
      />

      {/* Advocate Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10 border-b border-[#0B1F42]/12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <ImageMaskReveal
              src="/images/advocate-portrait.jpg"
              alt={advocate.name || 'Adv. Ravindra Vikram — Founder & Managing Advocate'}
              className="aspect-square max-w-[330px] sm:max-w-[360px] mx-auto lg:mx-0 border border-[#0B1F42]/15 rounded-sm shadow-sm"
              imgClassName="object-top"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-4"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
              Leadership &amp; Counsel
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F42]">
              {advocate.name || 'Adv. Ravindra Vikram'}
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
              {advocate.designation || 'Founder & Managing Advocate'} ·{' '}
              {advocate.credentials || 'New Delhi'}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
              {advocate.bio}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline / Evolution */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10 border-b border-[#0B1F42]/12">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
            Practice Trajectory
          </span>
          <TextReveal as="h2" className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F42]">
            Growth of Our Chambers &amp; Research Desk
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((m, idx) => (
            <div key={m.phase} className="border-t-2 border-[#0284C7] pt-5 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0369A1]">
                0{idx + 1} · {m.phase}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F42]">{m.title}</h3>
              <p className="text-sm leading-relaxed text-[#334155] text-justify">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Insights + Contact CTA */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8 border border-[#0B1F42]/15 bg-[#EEF2F7] p-6 sm:p-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0B1F42]">
              Explore Published Legal Insights or Speak With Our Chambers
            </h2>
            <p className="text-sm text-[#334155] text-justify">
              Read our analytical articles across corporate, family, cyber, and dispute resolution
              law, or submit an enquiry directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <MagneticButton to="/insights/" variant="outlineDark">
              Read Insights
            </MagneticButton>
            <MagneticButton to="/contact-us/" variant="dark">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
