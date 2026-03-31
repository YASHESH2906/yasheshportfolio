import { motion } from 'framer-motion';

export default function DailyProphet() {
  return (
    <section style={{
      background: '#dcd5c6', color: '#2a2a2a', padding: '3rem 1rem', textAlign: 'center',
      borderTop: '6px double #1a1a1a', fontFamily: '"Times New Roman", Times, serif',
      boxShadow: 'inset 0 20px 40px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ 
        fontSize: '4.5rem', textTransform: 'uppercase', marginBottom: '2rem', 
        letterSpacing: '1px', borderBottom: '3px solid #1a1a1a', 
        borderTop: '3px solid #1a1a1a', display: 'inline-block', padding: '0.5rem 2rem'
      }}>
        The Daily Prophet
      </h1>
      <h2 style={{ fontSize: '2.8rem', marginBottom: '2rem', fontWeight: 'bold' }}>
        STUDENT ENGINEER COORDINATES HACKATHON SUCCESS!
      </h2>
      <div style={{ 
        maxWidth: '800px', margin: '0 auto', border: '1px solid #1a1a1a', padding: '8px',
        position: 'relative'
      }}>
        {/* Grain overlay for magic photo effect */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          backgroundImage: 'radial-gradient(circle, transparent 20%, #1a1a1a 120%)', 
          opacity: 0.3, pointerEvents: 'none', zIndex: 10 
        }} />
        <div style={{ overflow: 'hidden', filter: 'sepia(0.5) grayscale(1) contrast(1.4) brightness(0.9) blur(0.3px)' }}>
          <img 
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjRqaHNqa3hjcTR4em8waWZrcHRpeGhlNXIxdWNmdDZrbHJ0OXh5cyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/LMB3W50gO3JqU/giphy.gif"
            alt="Moving magic photograph"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
      </div>
      <p style={{ marginTop: '2rem', fontStyle: 'italic', fontSize: '1.4rem', maxWidth: '800px', margin: '2rem auto 0' }}>
        Photographs continuously confirm groundbreaking code deployment during the late hours. Ministry officials are reportedly "impressed by the execution time."
      </p>
    </section>
  );
}
