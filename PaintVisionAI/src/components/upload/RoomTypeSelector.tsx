import type React from 'react';
import type { RoomType } from '../../types';
import { Home, Bed, Coffee, Droplets, Utensils, Box } from 'lucide-react';

interface Props {
  selectedType: RoomType | null;
  onSelect: (type: RoomType) => void;
}

const ROOMS: { type: RoomType; icon: React.ReactNode }[] = [
  { type: 'Hall', icon: <Home /> },
  { type: 'Bedroom', icon: <Bed /> },
  { type: 'Kitchen', icon: <Coffee /> },
  { type: 'Bathroom', icon: <Droplets /> },
  { type: 'Dining Room', icon: <Utensils /> },
  { type: 'Other', icon: <Box /> },
];

export const RoomTypeSelector: React.FC<Props> = ({ selectedType, onSelect }) => {
  return (
    <div className="animate-fade-in delay-100">
      <h3 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>Select Room Type</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
        {ROOMS.map((r) => (
          <div 
            key={r.type}
            className="glass-panel"
            style={{
              padding: '24px 16px',
              textAlign: 'center',
              cursor: 'pointer',
              borderColor: selectedType === r.type ? 'var(--primary-color)' : 'var(--glass-border)',
              background: selectedType === r.type ? 'rgba(59, 130, 246, 0.1)' : 'var(--glass-bg)',
              transform: selectedType === r.type ? 'translateY(-2px)' : 'none'
            }}
            onClick={() => onSelect(r.type)}
          >
            <div style={{ color: selectedType === r.type ? 'var(--primary-color)' : 'var(--text-primary)', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
              {r.icon}
            </div>
            <div style={{ fontWeight: 500 }}>{r.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
