import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/layout/HeroSection';
import { ImageUploader } from './components/upload/ImageUploader';
import { RoomTypeSelector } from './components/upload/RoomTypeSelector';
import { DimensionEstimator } from './components/calculator/DimensionEstimator';
import { PaintCalculator } from './components/calculator/PaintCalculator';
import { ColourRecommendationEngine } from './components/visualization/ColourRecommendationEngine';
import { RoomVisualizer } from './components/visualization/RoomVisualizer';
import { AnalysisDashboard } from './components/results/AnalysisDashboard';

import type { RoomType, RoomDimensions, PaintRequirement, ColourRecommendation, AnalysisResult } from './types';
import { estimateDimensions } from './services/dimensionEstimationService';
import { Loader2 } from 'lucide-react';

type Step = 'hero' | 'upload' | 'analyzing' | 'calculator' | 'colours' | 'dashboard';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('hero');
  
  // State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [roomType, setRoomType] = useState<RoomType | null>(null);
  const [referenceSize, setReferenceSize] = useState<string>('');
  
  const [dimensions, setDimensions] = useState<RoomDimensions | null>(null);
  const [paintReq, setPaintReq] = useState<PaintRequirement | null>(null);
  
  const [colours, setColours] = useState<ColourRecommendation[]>([]);
  const [selectedColour, setSelectedColour] = useState<ColourRecommendation | null>(null);

  const handleStart = () => setCurrentStep('upload');

  const handleImageSelected = (file: File, url: string) => {
    setImageFile(file);
    setImageUrl(url);
  };

  const handleAnalyze = async () => {
    if (!imageFile || !roomType) return;
    
    setCurrentStep('analyzing');
    
    const refMatch = referenceSize ? { object: 'Custom', sizeCm: parseFloat(referenceSize) || 200 } : undefined;
    const dims = await estimateDimensions(imageFile, roomType, refMatch);
    
    setDimensions(dims);
    setCurrentStep('calculator');
  };

  const handleCompleteAnalysis = () => {
    if (!dimensions || !paintReq || !roomType) return;
    setCurrentStep('dashboard');
  };

  const handleReset = () => {
    setImageFile(null);
    setImageUrl('');
    setRoomType(null);
    setDimensions(null);
    setPaintReq(null);
    setColours([]);
    setSelectedColour(null);
    setCurrentStep('hero');
  };

  const analysisResult: AnalysisResult | null = (dimensions && paintReq && roomType) ? {
    roomType,
    dimensions,
    paintRequirement: paintReq,
    colours
  } : null;

  return (
    <>
      <Navbar />
      
      <main style={{ paddingBottom: '80px' }}>
        {currentStep === 'hero' && <HeroSection onStart={handleStart} />}
        
        {currentStep === 'upload' && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px', maxWidth: '800px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '24px', textAlign: 'center' }}>Tell us about your room</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <ImageUploader onImageSelected={handleImageSelected} />
              {imageUrl && (
                <div style={{ marginTop: '16px', borderRadius: '12px', overflow: 'hidden', height: '300px' }}>
                  <img src={imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
            </div>

            {imageUrl && (
              <div style={{ marginBottom: '32px' }}>
                <RoomTypeSelector selectedType={roomType} onSelect={setRoomType} />
              </div>
            )}

            {roomType && (
              <div className="glass-panel animate-fade-in" style={{ padding: '24px', marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>Reference Measurement (Optional)</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
                  For accurate dimension estimation, enter a known measurement of an object in the photo.
                </p>
                <div className="input-group">
                  <label>Known height/width (in cm) e.g., 210 for a standard door</label>
                  <input 
                    type="number" 
                    className="glass-input" 
                    placeholder="e.g. 210" 
                    value={referenceSize}
                    onChange={(e) => setReferenceSize(e.target.value)}
                  />
                </div>
              </div>
            )}

            {roomType && imageUrl && (
              <div style={{ textAlign: 'center' }}>
                <button className="btn-primary" onClick={handleAnalyze} style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                  Analyze Room
                </button>
              </div>
            )}
          </div>
        )}

        {currentStep === 'analyzing' && (
          <div className="container" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Loader2 className="animate-spin" size={64} color="var(--primary-color)" style={{ marginBottom: '24px' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Analyzing Room...</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Our AI is detecting edges and estimating dimensions.</p>
          </div>
        )}

        {currentStep === 'calculator' && dimensions && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '32px', textAlign: 'center' }}>Room Dimensions & Paint</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              <DimensionEstimator dimensions={dimensions} onUpdate={setDimensions} />
              <PaintCalculator dimensions={dimensions} onCalculated={setPaintReq} />
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <button className="btn-primary" onClick={() => setCurrentStep('colours')} disabled={!paintReq} style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                Next: Choose Colours
              </button>
            </div>
          </div>
        )}

        {currentStep === 'colours' && roomType && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '32px', textAlign: 'center' }}>Visualize Colours</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              <ColourRecommendationEngine 
                roomType={roomType} 
                onRecommendationsReady={setColours} 
                onColourSelected={setSelectedColour}
                selectedColour={selectedColour}
              />
              <RoomVisualizer 
                imageUrl={imageUrl} 
                selectedColour={selectedColour} 
              />
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <button 
                className="btn-primary" 
                onClick={handleCompleteAnalysis} 
                disabled={colours.length === 0} 
                style={{ padding: '16px 48px', fontSize: '1.1rem' }}
              >
                View Full Analysis
              </button>
            </div>
          </div>
        )}

        {currentStep === 'dashboard' && analysisResult && (
          <AnalysisDashboard result={analysisResult} onReset={handleReset} />
        )}
      </main>
    </>
  );
}

export default App;
