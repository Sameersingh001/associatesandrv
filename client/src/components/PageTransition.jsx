import { motion, AnimatePresence } from 'framer-motion';

export default function PageTransitionOverlay({ routeKey }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0 }}
        exit={{ scaleY: 1, originY: 1 }}
        transition={{ duration: 0.36, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-0 z-[900] bg-[#0B1F42] border-b-2 border-[#F2B029]"
        aria-hidden="true"
      />
    </AnimatePresence>
  );
}
