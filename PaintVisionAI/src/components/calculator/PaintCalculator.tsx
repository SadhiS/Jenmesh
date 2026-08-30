import { useState, useEffect } from 'react';
import type { RoomDimensions, PaintRequirement } from '../../types';
import { calculatePaintRequirements } from '../../services/paintCalculationService';
import { PaintBucket } from 'lucide-react';

interface Props {
  dimensions: RoomDimensions;
  onCalculated: (req: PaintRequirement) => void;
}

export const PaintCalculator: React.FC<Props> = ({ dimensions, onCalculated }) => {
  const [doors, setDoors] = useState(1);
  const [windows, setWindows] = useState(1);
  const [coats, setCoats] = useState(2);
  const [coverage, setCoverage] = useState(10); // m² per litre
  
  const [result, setResult] = useState<PaintRequirement | null>(null);

  useEffect(() => {
    const req = calculatePaintRequirements({
      wallArea: dimensions.wallArea,
      doors,
      windows,
      coats,
      coveragePerLitre: coverage
    });
    setResult(req);
    onCalculated(req);
  }, [dimensions, doors, windows, coats, coverage]);

  return (
    <div className="glass-panel animate-fade-in delay-100" style={{ padding: '24px' }}>
      <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <PaintBucket size={20} color="var(--primary-color)" />
        Paint Requirement
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        <div className="input-group">
          <label>Number of Doors</label>
          <input type="number" min="0" className="glass-input" value={doors} onChange={(e) => setDoors(parseInt(e.target.value) || 0)} />
        </div>
        <div className="input-group">
          <label>Number of Windows</label>
          <input type="number" min="0" className="glass-input" value={windows} onChange={(e) => setWindows(parseInt(e.target.value) || 0)} />
        </div>
        <div className="input-group">
          <label>Number of Coats</label>
          <select className="glass-input" value={coats} onChange={(e) => setCoats(parseInt(e.target.value))}>
            <option value={1}>1 Coat</option>
            <option value={2}>2 Coats (Recommended)</option>
            <option value={3}>3 Coats</option>
          </select>
        </div>
        <div className="input-group">
          <label>Coverage (m²/L)</label>
          <input type="number" className="glass-input" value={coverage} onChange={(e) => setCoverage(parseFloat(e.target.value) || 10)} />
        </div>
      </div>

      {result && (
        <div style={{ marginTop: '24px', padding: '24px', background: 'var(--primary-color)', color: 'white', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '8px' }}>Estimated Paint Required</div>
          <div style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>{result.recommendedLitres} L</div>
          <div style={{ marginTop: '16px', fontSize: '0.9rem', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
            We recommend purchasing approx. {result.recommendedLitres} litres to account for surface absorption and minor wastage (actual needed: {result.requiredLitres}L).
          </div>
        </div>
      )}
    </div>
  );
};
