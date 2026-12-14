import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.7v3h2.7v8h3.1Z" />
    </svg>
  );
}

function TwitterIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.11 12.11 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function Footer({ settings }) {
  const firmName = 'Ravindra Vikram Law Associates';
  const address =
    settings?.address || 'Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001';
  const email = settings?.email || 'office@associatesandrv.in';
  const phone = settings?.phone || '+91 11 2338 0000';

  const socialItems = [
    {
      name: 'Facebook',
      href: settings?.socialLinks?.facebook || 'https://www.facebook.com/associatesandrv/',
      Icon: FacebookIcon,
    },
    {
      name: 'Twitter',
      href: settings?.socialLinks?.twitter || 'https://www.twitter.com/associatesandrv',
      Icon: TwitterIcon,
    },
    {
      name: 'YouTube',
      href:
        settings?.socialLinks?.youtube ||
        'https://www.youtube.com/channel/UCCDGK-3d2OhyF-Ehuqq_PMw',
      Icon: YouTubeIcon,
    },
    {
      name: 'LinkedIn',
      href: settings?.socialLinks?.linkedin || 'https://www.linkedin.com/company/associatesandrv',
      Icon: LinkedInIcon,
    },
  ];

  return (
    <footer
      data-cursor-theme="dark"
      className="bg-[#0B1F42] text-white border-t-2 border-[#F2B029]"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Firm Identity + Square Logo */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-md bg-white p-1.5 shadow-md overflow-hidden shrink-0">
                <img
                  src="/images/arastu-logo.jpg"
                  alt="Ravindra Vikram Law Associates"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white leading-tight">
                  {firmName}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.04em] text-[#F2B029]">
                  A Delhi based full service Law Firm
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#CBD5E1] text-justify max-w-md">
              {settings?.aboutIntro ||
                'Committed to providing thoughtful legal guidance, strategic representation, and research-driven solutions across diverse areas of Indian law.'}
            </p>
            <div className="pt-1 flex items-center gap-3">
              {socialItems.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-white/[0.06] text-[#E2E8F0] hover:border-[#F2B029] hover:bg-[#F2B029] hover:text-[#0B1F42] transition-all duration-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us/" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/insights/" className="hover:text-white transition-colors">
                  Insights &amp; Blogs
                </Link>
              </li>
              <li>
                <Link to="/internship/" className="hover:text-white transition-colors">
                  Internship Programme
                </Link>
              </li>
              <li>
                <Link to="/contact-us/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
              New Delhi Chambers
            </h4>
            <div className="space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#F2B029] shrink-0 mt-1" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#F2B029] shrink-0" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#F2B029] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors break-all">
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#CBD5E1]">
          <p>
            © {new Date().getFullYear()} {firmName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/disclaimer/" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
