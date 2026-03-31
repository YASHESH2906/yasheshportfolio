import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor({ activeLocation }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [footprints, setFootprints] = useState([]);
  const lastPrint = useRef({ x: 0, y: 0 });
  const isLeft = useRef(true);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Footprint logic
      const dist = Math.hypot(e.clientX - lastPrint.current.x, e.clientY - lastPrint.current.y);
      if (dist > 80) {
        const dx = e.clientX - lastPrint.current.x;
        const dy = e.clientY - lastPrint.current.y;
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        
        lastPrint.current = { x: e.clientX, y: e.clientY };
        
        const newPrint = { 
          id: Date.now(), 
          x: e.clientX, 
          y: e.clientY, 
          left: isLeft.current,
          rotation: angle + 90
        };
        isLeft.current = !isLeft.current;
        
        setFootprints((prev) => [...prev.slice(-10), newPrint]);
        
        setTimeout(() => {
          setFootprints((prev) => prev.filter(f => f.id !== newPrint.id));
        }, 150);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Active Location Label (Marauder's Map style) */}
      <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 9999,
          color: 'var(--accent-gold)',
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          pointerEvents: 'none',
          textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          opacity: 0.9
      }}>
        <AnimatePresence mode="wait">
          {activeLocation && (
            <motion.div
              key={activeLocation}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
            >
              Yashesh is currently in {activeLocation}...
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Marauder's Footprints */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9997, overflow: 'hidden' }}>
        <AnimatePresence>
          {footprints.map((print) => (
            <motion.div
              key={print.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.5, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              style={{
                position: 'absolute',
                left: print.x + (print.left ? -20 : 20),
                top: print.y,
                width: '16px',
                height: '32px',
                transform: `translate(-50%, -50%) rotate(${print.rotation}deg)`,
                color: 'var(--text-primary)'
              }}
            >
              <svg viewBox="0 0 50 100" fill="currentColor" style={{ opacity: 0.7, filter: 'blur(0.5px)' }}>
                {/* Simplified realistic foot sole footprint */}
                {print.left ? (
                  <path d="M 25 2 C 15 2 5 15 5 35 C 5 60 15 95 25 95 C 40 95 45 60 45 35 C 45 15 35 2 25 2 Z" stroke="var(--accent-gold-dark)" strokeWidth="2" />
                ) : (
                  <path d="M 25 2 C 35 2 45 15 45 35 C 45 60 35 95 25 95 C 10 95 5 60 5 35 C 5 15 15 2 25 2 Z" stroke="var(--accent-gold-dark)" strokeWidth="2" />
                )}
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
