import type React from 'react';
import type { ColourRecommendation } from '../../types';
import { Image as ImageIcon } from 'lucide-react';

interface Props {
  imageUrl: string;
  selectedColour: ColourRecommendation | null;
}

export const RoomVisualizer: React.FC<Props> = ({ imageUrl, selectedColour }) => {
  return (
    <div className="glass-panel animate-fade-in delay-200" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <ImageIcon size={20} color="var(--primary-color)" />
        Room Visualizer
      </h3>
      
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        paddingTop: '66.66%', // 3:2 aspect ratio
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#000'
      }}>
        <img 
          src={imageUrl} 
          alt="Room" 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover' 
          }} 
        />
        
        {/* Mock Color Overlay - Using multiply/overlay blend mode to simulate painting walls */}
        {selectedColour && (
          <div 
            className="animate-fade-in"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: selectedColour.hex,
              mixBlendMode: 'soft-light', // soft-light or overlay usually works well for mock
              opacity: 0.8,
              pointerEvents: 'none',
              transition: 'background-color 0.5s ease'
            }}
          />
        )}
      </div>

      {selectedColour ? (
        <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: selectedColour.hex }}></div>
            <div style={{ fontWeight: 600 }}>{selectedColour.name}</div>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {selectedColour.reason}
          </p>
        </div>
      ) : (
        <div style={{ marginTop: '16px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Select a recommended colour to preview it on your walls.
        </div>
      )}
    </div>
  );
};
