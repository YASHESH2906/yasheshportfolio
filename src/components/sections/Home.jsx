import ParallaxSection from '../ParallaxSection';
import ParchmentCard from '../ParchmentCard';
import bgImage from '../../assets/great_hall.png';

export default function Home({ onEnter }) {
  return (
    <ParallaxSection id="home" sectionName="the Great Hall" onEnter={onEnter} bgImage={bgImage} overlayOpacity={0.4}>
      <ParchmentCard title="The Marauder's Map">
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', margin: '0 0 1rem 0', color: 'var(--text-primary)' }}>
            Yashesh Thakkar
          </h1>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-gold-dark)', marginBottom: '2rem' }}>
            Senior Frontend Wizard
          </h3>
          <p style={{ fontSize: '1.4rem', fontStyle: 'italic', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            "I solemnly swear that I am up to no good (and great engineering)."
          </p>
          <p style={{ marginTop: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
            Welcome to my magical portfolio. Scroll down to explore my projects, journey, and the spells I've mastered.
          </p>
        </div>
      </ParchmentCard>
    </ParallaxSection>
  );
}
