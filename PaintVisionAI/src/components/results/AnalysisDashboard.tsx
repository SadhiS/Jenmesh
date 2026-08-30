import type React from 'react';
import type { AnalysisResult } from '../../types';
import { CheckCircle, Repeat } from 'lucide-react';

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

export const AnalysisDashboard: React.FC<Props> = ({ result, onReset }) => {
  const bestMatch = result.colours.find(c => c.isBestMatch) || result.colours[0];

  return (
    <div className="animate-fade-in container" style={{ padding: '40px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '16px' }}>
          <CheckCircle size={48} color="var(--success-color)" />
        </div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Your Room Analysis is Complete</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Here is a complete summary of your {result.roomType.toLowerCase()}.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {/* Dimensions Summary */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>Area Calculation</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Floor Area</span>
            <span style={{ fontWeight: 600 }}>{result.dimensions.floorArea} m²</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Total Wall Area</span>
            <span style={{ fontWeight: 600 }}>{result.dimensions.wallArea} m²</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed var(--glass-border)' }}>
            <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Paintable Area</span>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{result.paintRequirement.paintableArea} m²</span>
          </div>
        </div>

        {/* Paint Requirement Summary */}
        <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.2) 100%)', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
          <h3 style={{ marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>Paint Requirement</h3>
          <div style={{ textAlign: 'center', margin: '24px 0' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 700, lineHeight: 1, color: 'var(--text-primary)' }}>{result.paintRequirement.recommendedLitres} L</div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Recommended Quantity</div>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.8 }}>
            Based on {result.paintRequirement.coats} coats. Includes approx 10% extra for wastage.
          </div>
        </div>

        {/* Best Colour Match */}
        {bestMatch && (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
              Best Colour Match
              <span>🏆</span>
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '12px', backgroundColor: bestMatch.hex, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>{bestMatch.name}</div>
                <div style={{ color: 'var(--text-secondary)' }}>{bestMatch.hex}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {bestMatch.reason}
            </p>
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button className="btn-outline" onClick={onReset} style={{ padding: '12px 32px' }}>
          <Repeat size={18} /> Start New Analysis
        </button>
      </div>
    </div>
  );
};
