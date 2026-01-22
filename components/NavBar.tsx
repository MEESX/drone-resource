import React from 'react';
import { DroneCategory } from '../types';

interface NavBarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
}

const NavBar: React.FC<NavBarProps> = ({ selectedCategory, onSelectCategory, searchQuery, onSearch }) => {
  const categories = ['All', ...Object.values(DroneCategory)];

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-cyber-bg/90 border-b border-cyber-cyan/20 shadow-neon-cyan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between h-auto md:h-20 py-4 md:py-0 gap-4">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer" onClick={() => onSelectCategory('All')}>
            <div className="w-8 h-8 border-2 border-cyber-cyan mr-3 flex items-center justify-center animate-pulse">
                <div className="w-4 h-4 bg-cyber-red"></div>
            </div>
            <span className="font-mono text-2xl font-bold tracking-tighter text-white">
              G_DRONE<span className="text-cyber-cyan">.DB</span>
            </span>
          </div>

          {/* Desktop Categories */}
          <div className="hidden md:flex space-x-1 lg:space-x-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1 text-sm font-mono tracking-wide transition-all duration-100 uppercase border-b-2 ${
                  selectedCategory === cat
                    ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-700'
                }`}
              >
                [{cat}]
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              className="block w-full pl-3 pr-3 py-2 border border-gray-800 bg-black text-cyber-green placeholder-gray-700 font-mono text-sm focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
              placeholder="SEARCH_QUERY..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-cyber-dim text-xs animate-pulse">_</span>
            </div>
          </div>
        </div>

        {/* Mobile Categories (Horizontal Scroll) */}
        <div className="md:hidden flex space-x-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`whitespace-nowrap px-3 py-1 text-xs font-mono border transition-colors ${
                selectedCategory === cat
                  ? 'bg-cyber-cyan text-black border-cyber-cyan'
                  : 'bg-black border-gray-800 text-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;