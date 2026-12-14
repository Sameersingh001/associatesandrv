import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState({
    mode: 'default',
    label: '',
    isDarkBg: false,
    visible: false,
  });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0 && !finePointer;

    if (!finePointer || reducedMotion || isTouch) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target;
      if (!(target instanceof Element)) return;

      const darkSection = target.closest('[data-cursor-theme="dark"]');
      const isDarkBg = Boolean(darkSection);

      const cursorEl = target.closest('[data-cursor]');
      const linkEl = target.closest('a, button, [role="button"], input, select, textarea');

      let mode = 'default';
      let label = '';

      if (cursorEl) {
        const attr = cursorEl.getAttribute('data-cursor');
        if (attr === 'view') {
          mode = 'badge';
          label = 'VIEW';
        } else if (attr === 'read') {
          mode = 'badge';
          label = 'READ';
        } else if (attr === 'drag') {
          mode = 'badge';
          label = 'DRAG';
        } else if (attr === 'magnetic') {
          mode = 'magnetic';
        } else if (attr === 'link') {
          mode = 'link';
        }
      } else if (linkEl) {
        mode = 'link';
      }

      setCursorState((prev) => {
        if (
          prev.mode === mode &&
          prev.label === label &&
          prev.isDarkBg === isDarkBg &&
          prev.visible === true
        ) {
          return prev;
        }
        return { mode, label, isDarkBg, visible: true };
      });
    };

    const handleLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.16);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.16);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) return null;

  const { mode, label, isDarkBg, visible } = cursorState;
  const ringSize =
    mode === 'badge' ? 76 : mode === 'magnetic' ? 54 : mode === 'link' ? 46 : 28;

  const ringBorderColor = isDarkBg
    ? 'rgba(248, 250, 252, 0.7)'
    : 'rgba(11, 31, 66, 0.55)';
  const dotColor = isDarkBg ? '#F2B029' : '#0B1F42';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,opacity] duration-200"
        style={{
          width: mode === 'badge' ? 0 : 6,
          height: mode === 'badge' ? 0 : 6,
          marginLeft: mode === 'badge' ? 0 : -3,
          marginTop: mode === 'badge' ? 0 : -3,
          backgroundColor: mode === 'magnetic' ? '#F2B029' : dotColor,
          opacity: mode === 'badge' ? 0 : 1,
        }}
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,margin,background-color,border-color] duration-200 ease-out"
        style={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          border: `1.5px solid ${mode === 'badge' || mode === 'magnetic' ? '#F2B029' : ringBorderColor}`,
          backgroundColor:
            mode === 'badge'
              ? '#0B1F42'
              : mode === 'link'
              ? 'rgba(2, 132, 199, 0.12)'
              : mode === 'magnetic'
              ? 'rgba(242, 176, 41, 0.16)'
              : 'transparent',
        }}
      >
        {mode === 'badge' && (
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#F8FAFC]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
