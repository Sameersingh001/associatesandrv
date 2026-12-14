import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function MagneticButton({
  to,
  href,
  onClick,
  children,
  className = '',
  variant = 'dark',
  type = 'button',
  disabled = false,
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ease-out will-change-transform rounded-sm';

  const variantStyles = {
    dark: 'bg-[#0B1F42] text-white border border-[#0B1F42] hover:bg-[#0284C7] hover:border-[#0284C7]',
    ivory: 'bg-white text-[#0B1F42] border border-white hover:bg-[#F2B029] hover:border-[#F2B029]',
    outlineDark: 'bg-transparent text-[#0B1F42] border border-[#0B1F42]/40 hover:border-[#0B1F42] hover:bg-[#0B1F42] hover:text-white',
    outlineIvory: 'bg-transparent text-white border border-white/55 hover:border-[#F2B029] hover:text-[#F2B029]',
    gold: 'bg-[#F2B029] text-[#0B1F42] border border-[#F2B029] hover:bg-white hover:border-white hover:text-[#0B1F42]',
  };

  const combined = `${baseStyles} ${variantStyles[variant] || variantStyles.dark} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        data-cursor="magnetic"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combined}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        data-cursor="magnetic"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor="magnetic"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={combined}
    >
      {children}
    </button>
  );
}
