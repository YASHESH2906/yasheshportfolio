import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function ParallaxSection({ id, bgImage, children, overlayOpacity = 0.5, sectionName, onEnter }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!onEnter) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          onEnter(sectionName);
        }
      });
    }, { threshold: 0.5 });
    
    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => observer.disconnect();
  }, [onEnter, sectionName]);

  return (
    <section 
      id={id}
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${bgImage})`,
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: `rgba(253, 245, 230, ${overlayOpacity})`, // light parchment tint
          zIndex: 1
        }}
      />
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ margin: "-100px", once: true }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '2rem',
          maxWidth: '1200px',
          width: '100%'
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}
