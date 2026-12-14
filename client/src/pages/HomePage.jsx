import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  MessageSquare,
  Scale,
  GraduationCap,
} from 'lucide-react';
import { api } from '../lib/api';
import { useSEO } from '../lib/useSEO';
import MagneticButton from '../components/MagneticButton';
import SectionDivider from '../components/SectionDivider';
import {
  TextReveal,
  ImageMaskReveal,
  StaggerGrid,
  StaggerCard,
} from '../components/RevealPrimitives';
import ArticleCard from '../components/ArticleCard';

gsap.registerPlugin(ScrollTrigger);

const whyChooseUsPillars = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Research-Oriented Approach',
    description:
      'Every matter begins with primary statutory text, recent High Court and Supreme Court precedents, and thorough factual verification.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategic Legal Guidance',
    description:
      'We assess pre-litigation alternatives, mediation viability, and forum strategy before committing clients to protracted proceedings.',
  },
  {
    number: '03',
    icon: MessageSquare,
    title: 'Client-Focused Communication',
    description:
      'Complex procedural steps are translated into clear, candid briefings so clients understand timelines, risks, and options at every stage.',
  },
  {
    number: '04',
    icon: Scale,
    title: 'Legal Knowledge & Analysis',
    description:
      'Sustained legal writing and commentary keep our chambers closely engaged with evolving commercial, constitutional, and privacy jurisprudence.',
  },
];

export default function HomePage({ settings, practiceAreas }) {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const heroBgRef = useRef(null);
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);
  const offsetRef = useRef(0);
  const isHoveringLoop = useRef(false);
  const isDraggingLoop = useRef(false);
  const dragLastX = useRef(0);

  useSEO({
    title: 'Clarity in Law. Confidence in Every Decision.',
    description:
      settings?.seoDefault?.metaDescription ||
      'Ravindra Vikram Law Associates — A Delhi based full service law firm offering thoughtful legal guidance, strategic representation, legal insights, and online legal internships.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      name: 'Ravindra Vikram Law Associates',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Chamber No. 87, Patiala House Courts, India Gate',
        addressLocality: 'New Delhi',
        postalCode: '110001',
        addressCountry: 'IN',
      },
      url: 'https://associatesandrv.in',
    },
  });

  useEffect(() => {
    api
      .getArticles({ limit: 3 })
      .then((res) => setFeaturedArticles(res.items || []))
      .catch(() => { });
  }, []);

  useEffect(() => {
    const bg = heroBgRef.current;
    if (!bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 14,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: bg.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet || practiceAreas.length === 0) return;

    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 64;

    const applyTransform = () => {
      const setWidth = firstSet.offsetWidth;
      if (setWidth > 0) {
        if (offsetRef.current >= setWidth) {
          offsetRef.current -= setWidth;
        } else if (offsetRef.current < 0) {
          offsetRef.current += setWidth;
        }
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    };

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isHoveringLoop.current && !isDraggingLoop.current) {
        offsetRef.current += speedPxPerSec * dt;
        applyTransform();
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [practiceAreas]);

  const handleLoopMouseDown = (e) => {
    isDraggingLoop.current = true;
    dragLastX.current = e.clientX;
  };

  const handleLoopMouseUpOrLeave = () => {
    isDraggingLoop.current = false;
  };

  const handleLoopMouseMove = (e) => {
    if (!isDraggingLoop.current || !trackRef.current || !firstSetRef.current) return;
    const dx = e.clientX - dragLastX.current;
    dragLastX.current = e.clientX;
    offsetRef.current -= dx;
    const setWidth = firstSetRef.current.offsetWidth;
    if (setWidth > 0) {
      if (offsetRef.current >= setWidth) offsetRef.current -= setWidth;
      if (offsetRef.current < 0) offsetRef.current += setWidth;
    }
    trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  };

  return (
    <div>
      {/* HERO */}
      <section
        data-cursor-theme="dark"
        className="relative min-h-[78vh] sm:min-h-[82vh] max-h-[820px] flex items-end pb-12 sm:pb-16 pt-28 sm:pt-32 lg:pb-20 bg-[#0B1F42] text-white overflow-hidden"
      >
        <div
          ref={heroBgRef}
          className="absolute inset-0 bg-cover bg-center opacity-50 scale-105 will-change-transform"
          style={{ backgroundImage: "url('/images/hero-home-new.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07152E] via-[#0B1F42]/75 to-[#0B1F42]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="max-w-4xl">
            <TextReveal
              as="h1"
              immediate
              className="font-serif text-3xl sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-white"
            >
              Clarity in Law. Confidence in Every Decision.
            </TextReveal>

            <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#E2E8F0] text-justify">
              Committed to providing thoughtful legal guidance, strategic representation, and
              practical solutions across diverse areas of Indian law from our New Delhi chambers.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <MagneticButton to="/insights/" variant="gold">
                Explore Legal Insights
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/contact-us/" variant="outlineIvory">
                Contact Our Office
              </MagneticButton>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 pt-5 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-xs">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
                Seat of Practice
              </span>
              <span className="mt-1 block text-white font-medium">New Delhi, India</span>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
                Chambers
              </span>
              <span className="mt-1 block text-white font-medium">Patiala House Courts</span>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
                Publications
              </span>
              <span className="mt-1 block text-white font-medium">Legal Insights &amp; Updates</span>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
                Mentorship
              </span>
              <span className="mt-1 block text-white font-medium">Online Law Internships</span>
            </div>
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

      {/* ABOUT THE FIRM */}
      <section className="relative py-12 sm:py-16 lg:py-24 bg-[#F8FAFC] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.06]"
          style={{ backgroundImage: "url('/images/insights-column.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <ImageMaskReveal
                src="/images/home-about-new.jpg"
                alt="Ravindra Vikram Law Associates Chambers and Conference Room in New Delhi"
                className="aspect-[16/11] max-h-[340px] sm:max-h-[360px] border border-[#0B1F42]/15 rounded-sm shadow-sm"
                parallax
              />
            </div>

            <div className="lg:col-span-7 lg:pl-6 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
                <span className="h-[2px] w-8 bg-[#0369A1]" />
                <span>About Our Chambers</span>
              </div>

              <TextReveal
                as="h2"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] text-[#0B1F42]"
              >
                Thoughtful Advocacy Grounded in Research and Integrity
              </TextReveal>

              <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify">
                {settings?.aboutIntro ||
                  'Ravindra Vikram Law Associates is a Delhi-based full-service law firm dedicated to disciplined statutory analysis, strategic courtroom advocacy, and clear advisory counsel.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 pt-4 border-t border-[#0B1F42]/12">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#0B1F42]">
                    Legal Philosophy
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] text-justify">
                    {settings?.philosophy ||
                      'Effective advocacy begins with listening deeply, examining every factual nuance, and formulating a strategy grounded in statutory clarity.'}
                  </p>
                </div>
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#0B1F42]">
                    Professional Commitment
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] text-justify">
                    Timely responsiveness, candid assessment of legal merit, and strict adherence to
                    Bar Council ethical standards.
                  </p>
                </div>
              </div>

              <div className="pt-2 sm:pt-3">
                <MagneticButton to="/about-us/" variant="outlineDark">
                  Read More About Us
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider
        fromColor="#F8FAFC"
        toColor="#EEF2F7"
        accentColor="#0284C7"
        highlightColor="#0369A1"
        variant="wave"
        flip
      />

      {/* LEGAL COUNSEL FOCUS (Continuous Right-to-Left Horizontal Loop) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#EEF2F7] overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
                <span className="h-[2px] w-8 bg-[#0369A1]" />
                <span>Legal Disciplines</span>
              </div>
              <TextReveal
                as="h2"
                className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F42]"
              >
                Core Areas of Counsel &amp; Research
              </TextReveal>
              <p className="mt-2.5 text-sm text-[#334155] text-justify">
                Hover over any card to pause, explore related legal insights, or initiate a
                consultation enquiry.
              </p>
            </div>
            <Link
              to="/contact-us/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] hover:text-[#0284C7] transition-colors"
            >
              Discuss a Legal Matter
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div
          className="relative mt-10"
          onMouseEnter={() => {
            isHoveringLoop.current = true;
          }}
          onMouseLeave={() => {
            isHoveringLoop.current = false;
            handleLoopMouseUpOrLeave();
          }}
        >
          {/* Subtle Edge Gradients */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#EEF2F7] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#EEF2F7] to-transparent"
            aria-hidden="true"
          />

          <div
            data-cursor="drag"
            onMouseDown={handleLoopMouseDown}
            onMouseUp={handleLoopMouseUpOrLeave}
            onMouseMove={handleLoopMouseMove}
            className="overflow-hidden py-2 select-none"
          >
            <div ref={trackRef} className="flex w-max will-change-transform">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  ref={copyIdx === 0 ? firstSetRef : undefined}
                  className="flex gap-6 pr-6"
                >
                  {practiceAreas.map((area, idx) => (
                    <div
                      key={`${copyIdx}-${area.slug}`}
                      className="group shrink-0 w-[275px] sm:w-[340px] lg:w-[370px] flex flex-col justify-between border border-[#0B1F42]/15 bg-white p-5 sm:p-7 transition-all duration-300 hover:border-[#0284C7] hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                          <span className="text-[#0369A1] font-bold">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
                        </div>
                        <h3 className="mt-4 sm:mt-5 font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-[#0B1F42]">
                          {area.title}
                        </h3>
                        <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-[#334155] text-justify">
                          {area.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#0B1F42]/10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em]">
                        <Link
                          to={`/insights/?category=${encodeURIComponent(area.title)}`}
                          className="text-[#0284C7] hover:text-[#0B1F42] transition-colors"
                        >
                          Read Insights
                        </Link>
                        <Link
                          to={`/contact-us/?area=${encodeURIComponent(area.title)}`}
                          className="inline-flex items-center gap-1 text-[#0B1F42] hover:text-[#0369A1] transition-colors"
                        >
                          Enquire <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider
        fromColor="#EEF2F7"
        toColor="#0B1F42"
        accentColor="#0284C7"
        highlightColor="#F2B029"
        variant="arch"
      />

      {/* WHY CHOOSE US */}
      <section data-cursor-theme="dark" className="py-12 sm:py-16 lg:py-24 bg-[#0B1F42] text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B029]">
                <span className="h-[2px] w-8 bg-[#F2B029]" />
                <span>Our Approach</span>
              </div>
              <TextReveal
                as="h2"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white"
              >
                Why Clients Trust Our Chambers
              </TextReveal>
              <p className="text-sm leading-relaxed text-[#CBD5E1] text-justify">
                Built on quiet rigour and thorough case preparationevery brief receives focused
                statutory analysis and direct counsel.
              </p>
            </div>

            <StaggerGrid className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyChooseUsPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerCard
                    key={item.number}
                    className="border border-white/15 bg-white/[0.04] p-6 sm:p-7 transition-colors hover:border-[#F2B029]/70"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl font-semibold text-[#F2B029]">
                        {item.number}
                      </span>
                      <Icon className="h-5 w-5 text-[#F2B029]" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl sm:text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] text-justify">
                      {item.description}
                    </p>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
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

      {/* FEATURED INSIGHTS */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
                <span className="h-[2px] w-8 bg-[#0369A1]" />
                <span>Editorial Publications</span>
              </div>
              <TextReveal
                as="h2"
                className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F42]"
              >
                Featured Legal Insights
              </TextReveal>
            </div>

            <Link
              to="/insights/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] hover:text-[#0284C7] transition-colors"
            >
              Browse All Articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGrid className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.slice(0, 3).map((article) => (
              <StaggerCard key={article._id || article.slug} className="flex">
                <ArticleCard article={article} />
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <SectionDivider
        fromColor="#F8FAFC"
        toColor="#EEF2F7"
        accentColor="#0284C7"
        highlightColor="#0369A1"
        variant="arch"
      />

      {/* INTERNSHIP HIGHLIGHT */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#EEF2F7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 order-first lg:order-last">
              <ImageMaskReveal
                src="/images/internship-research.jpg"
                alt="Legal research brief and journals for internship scholars"
                className="aspect-[16/10] max-h-[240px] sm:max-h-[320px] border border-[#0B1F42]/15 rounded-sm shadow-sm"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1]">
                <span className="h-[2px] w-7 bg-[#0369A1] shrink-0" />
                <GraduationCap className="h-4 w-4 shrink-0" />
                <span>Mentorship &amp; Legal Scholarship</span>
              </div>
              <TextReveal
                as="h2"
                className="font-serif text-[1.7rem] leading-[1.16] sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0B1F42]"
              >
                Online Research Interns at Ravindra Vikram Law Associates
              </TextReveal>
              <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-justify max-w-2xl">
                Inviting law students and graduates across India to research and write short
                articles on Indian law from college or home over a flexible 1-to-3-month
                duration — with a Certificate of Excellence and Recommendation Letter upon
                contributing 5–10 competent articles.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <MagneticButton to="/internship/" variant="dark" className="w-full sm:w-auto">
                  Programme Details
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  href="https://forms.gle/NVnwjB1y7PFGTNXs8"
                  variant="outlineDark"
                  className="w-full sm:w-auto"
                >
                  Apply via Google Form
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider
        fromColor="#EEF2F7"
        toColor="#07152E"
        accentColor="#0284C7"
        highlightColor="#F2B029"
        variant="wave"
      />

      {/* CONTACT CTA */}
      <section data-cursor-theme="dark" className="py-16 sm:py-20 lg:py-24 bg-[#07152E] text-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 text-center space-y-5 sm:space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2B029]">
            New Delhi · Confidential Consultation
          </p>
          <TextReveal
            as="h2"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-white"
          >
            Have a Legal Concern? Let’s Discuss.
          </TextReveal>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#CBD5E1] leading-relaxed text-justify sm:text-center">
            Reach out to our New Delhi office to schedule a formal consultation or submit an initial
            enquiry regarding your legal matter.
          </p>
          <div className="pt-2 flex justify-center">
            <MagneticButton to="/contact-us/" variant="gold">
              Schedule an Enquiry
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
