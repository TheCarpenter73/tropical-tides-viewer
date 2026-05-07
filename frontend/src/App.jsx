import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Gallery from './components/Gallery';
import Lightbox from './components/Lightbox';

function App() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    fetch('http://localhost:3001/api/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        if (data.length > 0) setActiveCategory(data[0]);
      })
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  useEffect(() => {
    if (!activeCategory) return;
    setLoading(true);
    fetch(`http://localhost:3001/api/photos?category=${encodeURIComponent(activeCategory)}`)
      .then(res => res.json())
      .then(data => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching photos:", err);
        setLoading(false);
      });
  }, [activeCategory]);

  return (
    <div className="app-container">
      <div className="mesh-background"></div>
      <Sidebar 
        categories={categories} 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory} 
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <Gallery 
        photos={photos} 
        loading={loading} 
        category={activeCategory} 
        onPhotoClick={setLightboxIndex} 
      />
      
      {lightboxIndex !== null && (
        <Lightbox 
          photos={photos} 
          currentIndex={lightboxIndex} 
          onClose={() => setLightboxIndex(null)} 
          onChangeIndex={setLightboxIndex} 
        />
      )}
    </div>
  );
}

export default App;
