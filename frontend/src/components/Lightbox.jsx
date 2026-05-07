import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const Lightbox = ({ photos, currentIndex, onClose, onChangeIndex }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        onChangeIndex((currentIndex + 1) % photos.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying(p => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  const currentPhoto = photos[currentIndex];

  if (!currentPhoto) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <div className="lightbox-watermark" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
          <img 
            src="/Tropical TIdes Logo - no words.png" 
            alt="Tropical Tides Watermark" 
            style={{ width: '80vw', maxWidth: '600px', opacity: 0.1, filter: 'grayscale(100%) brightness(200%)' }} 
            onError={(e) => e.target.style.display = 'none'}
          />
        </div>
        <img 
          src={`http://localhost:3001${currentPhoto.url}`} 
          alt={currentPhoto.name} 
          className="lightbox-img" 
          key={currentPhoto.id}
        />
        
        <div className="lightbox-controls">
          <button className="control-btn btn-close" onClick={onClose}>
            <X size={24} />
          </button>
          
          <button 
            className="control-btn btn-prev" 
            onClick={(e) => { e.stopPropagation(); onChangeIndex((currentIndex - 1 + photos.length) % photos.length); }}
          >
            <ChevronLeft size={36} strokeWidth={1.5} />
          </button>
          
          <button 
            className="control-btn btn-next" 
            onClick={(e) => { e.stopPropagation(); onChangeIndex((currentIndex + 1) % photos.length); }}
          >
            <ChevronRight size={36} strokeWidth={1.5} />
          </button>
          
          <button 
            className="control-btn btn-play" 
            onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
        </div>

        <div className="lightbox-info">
          <div className="lightbox-title">{currentPhoto.name}</div>
          <div className="lightbox-counter">{currentIndex + 1} / {photos.length}</div>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
