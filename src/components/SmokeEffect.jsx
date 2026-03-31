import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SmokeEffect({ triggerKey }) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!triggerKey) return;
    setIsActive(true);
    
    // Play parchment crinkle sound
    try {
      const audio = new Audio('https://www.soundjay.com/misc/sounds/page-flip-01a.mp3'); 
      audio.volume = 0.4;
      audio.play().catch(e => console.log('Audio autoplay blocked', e));
    } catch(err) {}

    const t = setTimeout(() => setIsActive(false), 900);
    return () => clearTimeout(t);
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.8, scale: 1.5 }}
          exit={{ opacity: 0, scale: 2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 9996,
            background: 'radial-gradient(circle, rgba(220, 210, 200, 0.4) 0%, transparent 60%)',
            backdropFilter: 'blur(8px)'
          }}
        />
      )}
    </AnimatePresence>
  );
}
