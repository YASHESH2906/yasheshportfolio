import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skills = [
  "REACT & FRONTEND CHARMS!",
  "NODE.JS BACKEND TRANSFIGURATION!",
  "DEFENSE AGAINST THE DARK ARTS (CYBERSECURITY)!",
  "UI/UX INTUITION & MAGIC!",
  "FULL-STACK WIZARDRY!"
];

export default function SortingHat({ onComplete }) {
  const [phase, setPhase] = useState(0); 
  // 0: Initial rest, 1: "Hmm...", 2: Skill revealed
  const [assignedSkill, setAssignedSkill] = useState("");

  useEffect(() => {
    // Randomly pick a skill
    setAssignedSkill(skills[Math.floor(Math.random() * skills.length)]);

    // Sequence
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 3500);
    const t3 = setTimeout(() => onComplete(), 5500);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div 
        className="sorting-hat-overlay"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1 } }}
        style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'var(--bg-parchment)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-primary)',
          padding: '2rem'
        }}
      >
        <motion.div
           animate={{ 
             y: phase === 0 ? [-5, 5, -5] : [0, -5, 5, 0],
             rotate: phase === 1 ? [-5, 5, -5] : 0,
             scale: phase === 2 ? 1.2 : 1
           }}
           transition={{ duration: phase === 1 ? 0.5 : 2, repeat: phase === 2 ? 0 : Infinity, ease: "easeInOut" }}
           style={{ fontSize: '120px', marginBottom: '2rem', filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.1))' }}
        >
          🧙‍♂️
        </motion.div>
        
        <div style={{ minHeight: '120px', textAlign: 'center', maxWidth: '600px' }}>
          {phase === 1 && (
             <motion.h2
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }}
               style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '1.5rem', lineHeight: '1.6' }}
             >
               "Hmm. Difficult. Very difficult. Plenty of courage, I see. Not a bad mind either. There's talent, oh my goodness, yes..."
             </motion.h2>
          )}
          {phase === 2 && (
             <motion.h1
               initial={{ scale: 0.5, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               transition={{ type: 'spring', bounce: 0.5 }}
               style={{ color: 'var(--accent-gold-dark)', fontSize: '3rem', margin: 0 }}
             >
               {assignedSkill}
             </motion.h1>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
