import { useState } from 'react';
import type { RoomType, RoomSize, NaturalLighting, PreferredMood, ColourRecommendation } from '../../types';
import { getColourRecommendations } from '../../services/colourRecommendationService';
import { Palette, Loader2 } from 'lucide-react';

interface Props {
  roomType: RoomType;
  onRecommendationsReady: (recs: ColourRecommendation[]) => void;
  onColourSelected: (colour: ColourRecommendation) => void;
  selectedColour?: ColourRecommendation | null;
}

export const ColourRecommendationEngine: React.FC<Props> = ({ roomType, onRecommendationsReady, onColourSelected, selectedColour }) => {
  const [size, setSize] = useState<RoomSize>('Medium');
  const [lighting, setLighting] = useState<NaturalLighting>('Medium');
  const [mood, setMood] = useState<PreferredMood>('Calm');
  const [isLoading, setIsLoading] = useState(false);
  const [recs, setRecs] = useState<ColourRecommendation[]>([]);

  const handleGenerate = async () => {
    setIsLoading(true);
    const results = await getColourRecommendations(roomType, size, lighting, mood);
    setRecs(results);
    onRecommendationsReady(results);
    setIsLoading(false);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '24px' }}>
      <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <Palette size={20} color="var(--primary-color)" />
        AI Colour Recommendations
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="input-group">
          <label>Room Size</label>
          <select className="glass-input" value={size} onChange={(e) => setSize(e.target.value as RoomSize)}>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </div>
        <div className="input-group">
          <label>Natural Lighting</label>
          <select className="glass-input" value={lighting} onChange={(e) => setLighting(e.target.value as NaturalLighting)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="input-group">
          <label>Preferred Mood</label>
          <select className="glass-input" value={mood} onChange={(e) => setMood(e.target.value as PreferredMood)}>
            <option value="Calm">Calm</option>
            <option value="Modern">Modern</option>
            <option value="Luxury">Luxury</option>
            <option value="Minimal">Minimal</option>
            <option value="Energetic">Energetic</option>
            <option value="Cozy">Cozy</option>
          </select>
        </div>
      </div>

      <button 
        className="btn-primary" 
        style={{ width: '100%', marginBottom: '24px' }} 
        onClick={handleGenerate}
        disabled={isLoading}
      >
        {isLoading ? <><Loader2 className="animate-spin" size={20} /> Analyzing Preferences...</> : 'Generate Palettes'}
      </button>

      {recs.length > 0 && (
        <div className="animate-fade-in">
          <h4 style={{ marginBottom: '16px' }}>Recommended Palettes</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {recs.map((rec) => (
              <div 
                key={rec.name}
                className="glass-panel"
                style={{
                  padding: '16px',
                  cursor: 'pointer',
                  borderColor: selectedColour?.name === rec.name ? 'var(--primary-color)' : 'var(--glass-border)',
                  transform: selectedColour?.name === rec.name ? 'translateY(-2px)' : 'none'
                }}
                onClick={() => onColourSelected(rec)}
              >
                {rec.isBestMatch && (
                  <div style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.2)', color: 'var(--accent-color)', padding: '4px 8px', borderRadius: '100px', display: 'inline-block', marginBottom: '8px', fontWeight: 600 }}>
                    🏆 Best Match
                  </div>
                )}
                <div style={{ 
                  height: '80px', 
                  backgroundColor: rec.hex, 
                  borderRadius: '8px', 
                  marginBottom: '12px',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' 
                }}></div>
                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{rec.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{rec.hex}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
