import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

const SkeletonGallery = () => (
  <div className="masonry-grid">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="gallery-item skeleton" style={{ height: `${Math.floor(Math.random() * 150) + 200}px`, animationDelay: `${i * 0.05}s` }}>
      </div>
    ))}
  </div>
);

const Gallery = ({ photos, loading, category, onPhotoClick }) => {
  if (!category) {
    return (
      <div className="main-content">
        <div className="empty-state animate-fade-in">
          <ImageIcon size={48} className="empty-icon" />
          <h2>Welcome to Tropical Tides Viewer</h2>
          <p>Please select a category from the sidebar to view photos.</p>
        </div>
      </div>
    );
  }

  const heroImage = photos.length > 0 ? `http://localhost:3001${photos[0].url}` : null;

  return (
    <div className="main-content">
      {heroImage && (
        <div className="hero-header animate-fade-in">
          <div className="hero-background" style={{ backgroundImage: `url(${heroImage})` }}></div>
          <div className="hero-content">
            <h2 className="hero-title">{category.replace(/_/g, ' ')}</h2>
            <div className="hero-subtitle">{photos.length} Photos</div>
          </div>
        </div>
      )}
      
      {!heroImage && (
        <div className="gallery-header animate-fade-in">
          <h2 className="gallery-title">{category.replace(/_/g, ' ')}</h2>
        </div>
      )}

      {loading ? (
        <SkeletonGallery />
      ) : photos.length === 0 ? (
        <div className="empty-state animate-fade-in">
          <p>No photos found in this category.</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="gallery-item animate-slide-up"
              onClick={() => onPhotoClick(index)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img src={`http://localhost:3001${photo.url}`} alt={photo.name} loading="lazy" />
              <div className="gallery-item-glow" style={{ backgroundImage: `url(http://localhost:3001${photo.url})` }}></div>
              <div className="gallery-item-overlay">
                <div className="gallery-item-title">{photo.name}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
