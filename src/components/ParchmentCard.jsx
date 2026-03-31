import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function ParchmentCard({ children, title, className = "" }) {
  const titleRef = useRef(null);

  const handleMouseEnter = () => {
    if (!titleRef.current) return;
    const chars = titleRef.current.children;
    gsap.fromTo(
      chars,
      { opacity: 0, filter: "blur(10px)", scale: 1.2 },
      { opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.6, stagger: 0.05, ease: "power2.out", overwrite: "auto" }
    );
  };

  return (
    <div 
      className={className}
      style={{
        background: 'var(--bg-parchment)',
        padding: '3rem',
        borderRadius: '5px',
        boxShadow: '0 15px 35px rgba(59,47,47,0.15), inset 0 0 80px rgba(212,175,55,0.05)',
        border: '1px solid var(--bg-parchment-darker)',
        position: 'relative',
        maxWidth: '900px',
        margin: '0 auto',
        backgroundImage: 'linear-gradient(to bottom right, rgba(2df,245,230,0.8), rgba(227,213,184,0.3))'
      }}
    >
      <div style={{ position: 'absolute', top: '10px', left: '10px', width: '20px', height: '20px', borderTop: '2px solid var(--accent-gold)', borderLeft: '2px solid var(--accent-gold)' }} />
      <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', borderTop: '2px solid var(--accent-gold)', borderRight: '2px solid var(--accent-gold)' }} />
      <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '20px', height: '20px', borderBottom: '2px solid var(--accent-gold)', borderLeft: '2px solid var(--accent-gold)' }} />
      <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '20px', height: '20px', borderBottom: '2px solid var(--accent-gold)', borderRight: '2px solid var(--accent-gold)' }} />

      {title && (
        <h2 
          ref={titleRef}
          onMouseEnter={handleMouseEnter}
          style={{ 
            textAlign: 'center', 
            fontSize: '2.5rem', 
            marginBottom: '2rem', 
            color: 'var(--text-primary)',
            borderBottom: '1px solid var(--bg-parchment-darker)',
            paddingBottom: '1rem',
            cursor: 'default'
          }}
        >
          {title.split('').map((char, i) => (
            <span key={i} style={{ display: 'inline-block' }}>{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </h2>
      )}
      {children}
    </div>
  );
}
