
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';

interface HeaderProps {
  currentCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentCategory, onCategoryChange, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Banner Branding */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 md:hidden text-2xl">
          <i className="fa-solid fa-bars"></i>
        </button>
        
        <div className="flex-1 flex justify-center md:justify-start">
          <h1 
            className="text-2xl md:text-3xl font-bold text-red-600 cursor-pointer tracking-tighter"
            onClick={() => onCategoryChange('होम')}
          >
            धमाल <span className="text-gray-900">न्यूज़</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block text-sm font-medium text-gray-600">मेरा शहर</button>
          <button className="text-gray-700 text-xl">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-red-600 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="max-w-7xl mx-auto flex">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2 text-sm font-bold transition-colors ${
                currentCategory === cat 
                  ? 'bg-red-700 text-yellow-400 border-b-4 border-yellow-400' 
                  : 'text-white hover:bg-red-500'
              }`}
            >
              {cat === 'होम' ? <i className="fa-solid fa-house mr-1"></i> : null}
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      <div className="bg-white border-b px-4 py-2">
        <form onSubmit={handleSearchSubmit} className="relative max-w-xl mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="समाचार खोजें..."
            className="w-full bg-gray-100 border-none rounded-full py-2 px-4 focus:ring-2 focus:ring-red-500 transition-all text-sm"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-red-600">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>
      </div>

      {/* Menu Backdrop */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Side Menu (Mobile) */}
      <div className={`fixed top-0 left-0 bottom-0 w-64 bg-white z-50 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b bg-red-600 text-white flex justify-between items-center">
          <span className="font-bold">धमाल न्यूज़</span>
          <button onClick={() => setIsMenuOpen(false)}><i className="fa-solid fa-xmark text-xl"></i></button>
        </div>
        <div className="py-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onCategoryChange(cat);
                setIsMenuOpen(false);
              }}
              className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b border-gray-50 flex justify-between items-center"
            >
              <span>{cat}</span>
              <i className="fa-solid fa-chevron-right text-xs text-gray-400"></i>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
