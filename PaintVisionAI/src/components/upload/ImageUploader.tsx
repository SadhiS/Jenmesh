import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

interface Props {
  onImageSelected: (file: File, previewUrl: string) => void;
}

export const ImageUploader: React.FC<Props> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFile(file);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }
    const url = URL.createObjectURL(file);
    onImageSelected(file, url);
  };

  return (
    <div 
      className={`glass-panel animate-fade-in ${isDragging ? 'drag-active' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      style={{
        padding: '48px',
        textAlign: 'center',
        borderStyle: 'dashed',
        borderWidth: '2px',
        borderColor: isDragging ? 'var(--primary-color)' : 'var(--glass-border)',
        cursor: 'pointer',
        transition: 'var(--transition)'
      }}
      onClick={() => document.getElementById('file-upload')?.click()}
    >
      <input 
        id="file-upload" 
        type="file" 
        accept="image/*" 
        style={{ display: 'none' }} 
        onChange={handleChange}
      />
      
      <div style={{ display: 'inline-flex', padding: '16px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', marginBottom: '16px' }}>
        <UploadCloud size={48} color="var(--primary-color)" />
      </div>
      
      <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
        Drop your room photo here
      </h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        or click to browse from your device
      </p>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <ImageIcon size={16} /> Supports JPG, PNG, WEBP
      </div>
    </div>
  );
};
