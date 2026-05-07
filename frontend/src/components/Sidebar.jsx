import React, { useState } from 'react';
import { ChevronRight, Search, Sun, Moon } from 'lucide-react';

const Sidebar = ({ categories, activeCategory, onSelectCategory, theme, toggleTheme }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.filter(c => 
    c.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="sidebar glass-panel">
      <div className="brand-header">
        <img 
          src="/Gemini_Generated_Image_6q26pe6q26pe6q26.png" 
          alt="Tropical Tides" 
          className="brand-logo"
          style={{ width: '100%', maxWidth: '240px', marginBottom: '0', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
      
      <div className="sidebar-controls">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search styles..." 
            className="search-input"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="category-list">
        {filteredCategories.length === 0 ? (
          <div className="empty-search">No categories found</div>
        ) : (
          filteredCategories.map((category, index) => (
            <div
              key={category}
              className={`category-item animate-slide-right ${activeCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <span className="category-label">
                {category.replace(/_/g, ' ')}
              </span>
              <ChevronRight size={16} className="category-icon" />
            </div>
          ))
        )}
      </div>

      <div className="sidebar-footer">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
