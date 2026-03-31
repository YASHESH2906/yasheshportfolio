import { useState } from 'react';
import ParallaxSection from '../ParallaxSection';
import ParchmentCard from '../ParchmentCard';
import bgImage from '../../assets/ministry.png';
import { motion, AnimatePresence } from 'framer-motion';

export default function TechStack({ onEnter }) {
  const [sortState, setSortState] = useState('idle'); // idle, thinking, sorted

  const handleSort = () => {
    if (sortState !== 'idle') return;
    setSortState('thinking');
    setTimeout(() => {
      setSortState('sorted');
    }, 3500);
  };

  const houses = [
    {
      name: "Gryffindor",
      color: "#922626", // dimmed from #740001
      trait: "Leadership & Management",
      skills: ["Class Representative", "MLSC Coordinator", "Team Leadership"]
    },
    {
      name: "Ravenclaw",
      color: "#222f5b",
      trait: "Logic & Languages",
      skills: ["Java", "Python", "Virtual Memory", "System Design"]
    },
    {
      name: "Slytherin",
      color: "#2a623d",
      trait: "Ambition & Power",
      skills: ["React & GSAP", "Hackathon Technical Lead", "Complex APIs"]
    },
    {
      name: "Hufflepuff",
      color: "#d4a938",
      trait: "Collaboration & PR",
      skills: ["Team Collaboration", "Public Relations", "Agile Workflow"]
    }
  ];

  return (
    <ParallaxSection id="tech-stack" sectionName="the Sorting Ceremony" onEnter={onEnter} bgImage={bgImage} overlayOpacity={0.6}>
      <ParchmentCard title="The Sorting Hat">
        <div style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <motion.div 
            onClick={handleSort}
            animate={sortState === 'thinking' ? { 
              rotate: [0, -10, 10, -5, 5, -2, 2, 0], 
              y: [0, -10, 0, -5, 0] 
            } : {}}
            transition={{ repeat: sortState === 'thinking' ? Infinity : 0, duration: 1.5, ease: "easeInOut" }}
            style={{ 
              fontSize: '8rem', 
              cursor: sortState === 'idle' ? 'pointer' : 'default', 
              display: 'inline-block',
              filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.3))'
            }}
          >
            🎩
          </motion.div>
          
          <div style={{ height: '60px', marginTop: '1rem', position: 'relative', width: '100%', maxWidth: '400px' }}>
            <AnimatePresence mode="wait">
              {sortState === 'idle' && (
                <motion.p 
                  key="idle"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
                  style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '1.2rem', margin: 0 }}
                >
                  Click the Hat to reveal your magical aptitude...
                </motion.p>
              )}
              
              {sortState === 'thinking' && (
                <motion.div 
                  key="thinking"
                  initial={{ opacity: 0, scale: 0.8, y: 10 }} 
                  animate={{ opacity: 1, scale: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.8 }}
                  style={{ 
                    background: 'var(--bg-parchment-dark)', padding: '1rem 1.5rem', borderRadius: '20px', 
                    border: '2px dashed var(--accent-gold)', display: 'inline-block',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)', fontStyle: 'italic', fontWeight: 'bold'
                  }}
                >
                  "Hmm... difficult. Very difficult. Plenty of ambition, I see... Not a bad mind, either. There's talent, oh yes..."
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {sortState === 'sorted' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              transition={{ duration: 1 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}
            >
              {houses.map((house, idx) => (
                <motion.div 
                  key={house.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.3, type: 'spring' }}
                  whileHover={{ y: -5, boxShadow: `0 10px 20px -5px ${house.color}40` }}
                  style={{ 
                    borderTop: `6px solid ${house.color}`, 
                    background: 'rgba(255, 250, 240, 0.4)',
                    padding: '2rem 1.5rem', borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                    position: 'relative', overflow: 'hidden'
                  }}
                >
                  {/* Faint background color tint */}
                  <div style={{ position: 'absolute', inset: 0, background: house.color, opacity: 0.03, pointerEvents: 'none' }} />
                  
                  <h3 style={{ color: house.color, marginBottom: '0.5rem', fontSize: '1.8rem', fontFamily: 'var(--font-heading)' }}>
                    {house.name}
                  </h3>
                  <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '1.5rem', borderBottom: '1px solid var(--accent-gold-light)', paddingBottom: '0.5rem' }}>
                    {house.trait}
                  </div>
                  
                  <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {house.skills.map(skill => (
                      <li key={skill} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                        <span style={{ color: house.color, fontSize: '1.2rem' }}>✦</span> {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </ParchmentCard>
    </ParallaxSection>
  );
}
