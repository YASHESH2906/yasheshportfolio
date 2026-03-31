import ParallaxSection from '../ParallaxSection';
import ParchmentCard from '../ParchmentCard';
import bgImage from '../../assets/quidditch.png';
import { GitBranch, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects({ onEnter }) {
  const projects = [
    {
      title: "Prescription Management System",
      description: "A comprehensive backend and frontend solution for managing patient prescriptions, integrating secure authentication and database transfiguration.",
      link: "#",
      github: "#"
    },
    {
      title: "Interactive Bento Box",
      description: "A highly dynamic portfolio layout crafted with React, GSAP, and advanced charms for an engaging visual layout.",
      link: "#",
      github: "#"
    },
    {
      title: "Hardware Meets Software API",
      description: "A system built integrating PCB-style component tracking with a sleek digital dashboard.",
      link: "#",
      github: "#"
    }
  ];

  return (
    <ParallaxSection id="projects" sectionName="the Quidditch Ground" onEnter={onEnter} bgImage={bgImage} overlayOpacity={0.6}>
      <ParchmentCard title="The Room of Requirement">
        <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
          Artifacts and major builds that appear exactly when requested.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              style={{
                padding: '2.5rem', 
                background: 'var(--bg-parchment-dark)',
                borderRadius: '8px', 
                border: '1px solid var(--accent-gold-light)',
                display: 'flex', flexDirection: 'column'
              }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {project.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', flex: 1, lineHeight: '1.6' }}>
                {project.description}
              </p>
              
              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 'bold' }}>
                  <GitBranch size={18} /> Code
                </a>
                <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 'bold' }}>
                  <ExternalLink size={18} /> View
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </ParchmentCard>
    </ParallaxSection>
  );
}
