import { useSEO } from '../lib/useSEO';
import { TextReveal } from '../components/RevealPrimitives';

export default function LegalPage({ type, settings }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Legal Disclaimer';
  const html = isPrivacy ? settings?.privacyPolicyHtml : settings?.disclaimerHtml;

  useSEO({
    title,
    description: `${title} for Ravindra Vikram Law Associates, New Delhi.`,
  });

  return (
    <div className="pt-20 sm:pt-24 bg-[#F8FAFC]">
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 border-b border-[#0B1F42]/12">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
          <span className="h-[2px] w-8 bg-[#0369A1]" />
          <span>Legal Information</span>
        </div>
        <TextReveal
          as="h1"
          immediate
          className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F42]"
        >
          {title}
        </TextReveal>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#475569]">
          Ravindra Vikram Law Associates · A Delhi Based Full Service Law Firm
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div
          className="editorial-prose"
          dangerouslySetInnerHTML={{
            __html:
              html ||
              '<p>Legal notice information is maintained via the Firm Settings panel.</p>',
          }}
        />
      </section>
    </div>
  );
}
