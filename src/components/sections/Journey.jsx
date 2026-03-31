import ParallaxSection from '../ParallaxSection';
import ParchmentCard from '../ParchmentCard';
import bgImage from '../../assets/classrooms.png';

export default function Journey({ onEnter }) {
  const experiences = [
    {
      role: "MLSC Coordinator",
      date: "2025 - Present",
      description: "Leading the Microsoft Learn Student Ambassador chapter, organizing workshops, and brewing up large scale events."
    },
    {
      role: "VCET Hackathon Technical Lead",
      date: "2024 - 2025",
      description: "Managed hackathon infrastructure, guided participants through coding challenges, and ensured a seamless platform."
    },
    {
      role: "Class Representative",
      date: "2023 - Present",
      description: "Serving as a liaison between students and faculty, demonstrating leadership and excellent communication skills."
    }
  ];

  return (
    <ParallaxSection id="journey" sectionName="the Classrooms" onEnter={onEnter} bgImage={bgImage} overlayOpacity={0.5}>
      <ParchmentCard title="The Pensieve">
        <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.2rem', fontStyle: 'italic' }}>
          Swirling memories of leadership roles and major milestones.
        </p>

        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Timeline track */}
          <div style={{
            position: 'absolute',
            left: '0',
            top: '10px',
            bottom: '10px',
            width: '2px',
            background: 'var(--accent-gold)'
          }} />

          {experiences.map((exp, idx) => (
            <div key={idx} style={{ position: 'relative', marginBottom: '3rem' }}>
              {/* Timeline dot */}
              <div style={{
                position: 'absolute',
                left: '-2.4rem',
                top: '0.3rem',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: 'var(--bg-parchment)',
                border: '3px solid var(--accent-gold)'
              }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>{exp.role}</h3>
                <span style={{ fontSize: '1rem', color: 'var(--accent-gold-dark)', fontWeight: 'bold' }}>{exp.date}</span>
              </div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginTop: '0.5rem' }}>
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </ParchmentCard>
    </ParallaxSection>
  );
}
