import { useState } from 'react';
import type { RoomDimensions } from '../../types';
import { Maximize2, Edit2, Check } from 'lucide-react';

interface Props {
  dimensions: RoomDimensions;
  onUpdate: (dims: RoomDimensions) => void;
}

export const DimensionEstimator: React.FC<Props> = ({ dimensions, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localDims, setLocalDims] = useState<RoomDimensions>(dimensions);

  const handleSave = () => {
    const newFloorArea = localDims.length * localDims.width;
    const newWallArea = 2 * (localDims.length + localDims.width) * localDims.height;
    const updatedDims = {
      ...localDims,
      floorArea: parseFloat(newFloorArea.toFixed(2)),
      wallArea: parseFloat(newWallArea.toFixed(2))
    };
    onUpdate(updatedDims);
    setIsEditing(false);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Maximize2 size={20} color="var(--primary-color)" />
          Estimated Dimensions
        </h3>
        <button 
          className="btn-outline" 
          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? <><Check size={16}/> Save</> : <><Edit2 size={16}/> Edit</>}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
        <div className="input-group">
          <label>Length (m)</label>
          <input 
            type="number" 
            className="glass-input" 
            value={localDims.length}
            disabled={!isEditing}
            onChange={(e) => setLocalDims({...localDims, length: parseFloat(e.target.value) || 0})}
          />
        </div>
        <div className="input-group">
          <label>Width (m)</label>
          <input 
            type="number" 
            className="glass-input" 
            value={localDims.width}
            disabled={!isEditing}
            onChange={(e) => setLocalDims({...localDims, width: parseFloat(e.target.value) || 0})}
          />
        </div>
        <div className="input-group">
          <label>Height (m)</label>
          <input 
            type="number" 
            className="glass-input" 
            value={localDims.height}
            disabled={!isEditing}
            onChange={(e) => setLocalDims({...localDims, height: parseFloat(e.target.value) || 0})}
          />
        </div>
      </div>
      
      <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-around' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Floor Area</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{dimensions.floorArea} m²</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Wall Area</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary-color)' }}>{dimensions.wallArea} m²</div>
        </div>
      </div>
      
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '16px', textAlign: 'center' }}>
        * AI estimates may vary depending on image quality. Please adjust if you have exact measurements.
      </p>
    </div>
  );
};
