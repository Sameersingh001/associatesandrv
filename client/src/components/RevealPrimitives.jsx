import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export function TextReveal({ children, className = '', delay = 0, as = 'h2', immediate = false }) {
  const containerRef = useRef(null);
  const Tag = as;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = el.querySelectorAll('.reveal-word-inner');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.045,
            delay,
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.035,
            delay,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay, immediate, children]);

  if (typeof children !== 'string') {
    return (
      <Tag ref={containerRef} className={className}>
        {children}
      </Tag>
    );
  }

  const words = children.split(' ');
  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.26em]">
          <span className="reveal-word-inner inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
}

export function ImageMaskReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = false,
  cursor = 'view',
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(12% 0% 12% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.12 },
        {
          scale: parallax ? 1.06 : 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} data-cursor={cursor} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function StaggerGrid({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
