import React from 'react';
import { Camera, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="container animate-fade-in" style={{ padding: '80px 24px', textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '100px', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '24px' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-color)', display: 'inline-block' }}></span>
        AI-Powered Interior Design
      </div>
      
      <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '24px', maxWidth: '900px' }}>
        Upload your room. <br/>
        <span className="text-gradient">Measure it.</span> Visualize it. <span className="text-gradient">Paint it.</span>
      </h1>
      
      <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '40px' }}>
        Estimate room dimensions from a photo, calculate exact paint requirements, and discover AI-recommended colors suited for your space.
      </p>
      
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={onStart} style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
          <Camera size={20} />
          Analyze My Room
        </button>
        <button className="btn-outline" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
          How it Works <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};
