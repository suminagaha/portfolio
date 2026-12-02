import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle fade-and-rise entrance animation, triggered once when the
 * element scrolls into view. Respects "reduce motion" settings.
 */
export default function Reveal({ children, delay = 0, y = 18, as = 'div', className = '', ...props }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Component>
  );
}
