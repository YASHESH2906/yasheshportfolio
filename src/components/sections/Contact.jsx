import { useState } from 'react';
import ParallaxSection from '../ParallaxSection';
import ParchmentCard from '../ParchmentCard';
import bgImage from '../../assets/ministry.png';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact({ onEnter }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ParallaxSection id="contact" sectionName="the Owlry" onEnter={onEnter} bgImage={bgImage} overlayOpacity={0.6}>
      <motion.div
        animate={isHovered ? { 
          x: [-2, 2, -3, 3, -1, 1],
          rotate: [-1, 1, -1, 1, 0, 0],
          boxShadow: "0 0 40px rgba(200,0,0,0.4)"
        } : {}}
        transition={{ duration: 0.2, repeat: isHovered ? Infinity : 0 }}
      >
        <ParchmentCard title="Owl Post" 
          className="howler-card"
          style={{ transition: 'filter 0.3s ease', filter: isHovered ? 'hue-rotate(-20deg) saturate(1.5)' : 'none' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.2rem', fontStyle: 'italic', color: isHovered ? '#8b0000' : 'var(--text-secondary)', transition: 'color 0.3s' }}>
              {isHovered ? "SPEAK NOW OR FOREVER HOLD YOUR PEACE!" : "Send a letter (or a Howler) to my inbox. I typically reply before the next full moon."}
            </p>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                placeholder="Your Name (Wizard/Witch)"
                style={{ flex: 1, minWidth: '200px', padding: '1rem', border: '1px solid var(--accent-gold-light)', background: 'var(--bg-parchment-dark)', color: 'var(--text-primary)', fontSize: '1rem', borderRadius: '4px' }}
              />
              <input 
                type="email" 
                placeholder="Your Email (Owl Address)"
                style={{ flex: 1, minWidth: '200px', padding: '1rem', border: '1px solid var(--accent-gold-light)', background: 'var(--bg-parchment-dark)', color: 'var(--text-primary)', fontSize: '1rem', borderRadius: '4px' }}
              />
            </div>
            <textarea 
              placeholder="Your message... (Speak quickly, ink doesn't last forever)"
              rows={5}
              style={{ width: '100%', padding: '1rem', border: '1px solid var(--accent-gold-light)', background: 'var(--bg-parchment-dark)', color: 'var(--text-primary)', fontSize: '1rem', borderRadius: '4px', resize: 'vertical' }}
            />
            <button 
              type="submit"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                padding: '1rem 2rem',
                background: isHovered ? '#8b0000' : 'var(--text-primary)',
                color: 'var(--bg-parchment)',
                border: 'none', borderRadius: '4px',
                fontSize: '1.2rem', fontFamily: 'var(--font-heading)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                alignSelf: 'center', cursor: 'inherit',
                transition: 'all 0.2s ease',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)'
              }}
            >
              <Send size={20} />
              Dispatch {isHovered ? "Howler" : "Owl"}
            </button>
          </form>
        </ParchmentCard>
      </motion.div>
    </ParallaxSection>
  );
}
