import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export default function HeroImage() {
  const container = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  return <figure ref={container} className="hero-visual">
    <motion.img style={reduced ? undefined : { y, scale: 1.15 }} src="./brand/ozcorp-hero.webp" width={1536} height={1024} alt="Ilustração de um notebook e um tablet exibindo interfaces de software empresarial" fetchPriority="high"/>
    <figcaption>Imagem ilustrativa</figcaption>
  </figure>;
}

