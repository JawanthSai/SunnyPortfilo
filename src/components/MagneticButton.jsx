import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function MagneticButton({ children, className = '', href, onClick, type = 'button', disabled = false }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.26;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.26;
    setPos({ x: relX, y: relY });
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 });
  }

  const sharedProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    animate: { x: pos.x, y: pos.y },
    transition: { type: 'spring', stiffness: 260, damping: 18, mass: 0.4 },
    className: `inline-flex items-center justify-center gap-2 cursor-pointer ${className}`,
  };

  if (href) {
    return (
      <motion.a href={href} {...sharedProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} {...sharedProps}>
      {children}
    </motion.button>
  );
}
