import React from 'react';
import { Paintbrush } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 50, padding: '16px 0', borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: 0 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <Paintbrush size={28} color="var(--primary-color)" />
          <span style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
            PaintVision <span className="text-gradient">AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500, transition: 'var(--transition)' }}>Home</a>
          <a href="#analyze" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'var(--transition)' }}>Analyze Room</a>
          <a href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'var(--transition)' }}>About</a>
        </div>
      </div>
    </nav>
  );
};
