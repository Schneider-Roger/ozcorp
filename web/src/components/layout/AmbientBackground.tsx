import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function AmbientBackground() {
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const moving = desktop && !reduced;
  return <div className="ambient" aria-hidden="true">
    <motion.div className="ambient-blob ambient-blob-blue" animate={moving ? { x: [0, 28, 0], y: [0, 20, 0], rotate: [0, 8, 0] } : { x: 0, y: 0, rotate: 0 }} transition={moving ? { duration: 22, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}/>
    <motion.div className="ambient-blob ambient-blob-violet" animate={moving ? { x: [0, -24, 0], y: [0, 24, 0], rotate: [0, -9, 0] } : { x: 0, y: 0, rotate: 0 }} transition={moving ? { duration: 26, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}/>
    <svg className="ambient-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false"><path d="M0 80C220 10 390 120 690 70S1190 16 1440 80V120H0Z"/></svg>
  </div>;
}
