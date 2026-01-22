import React, { useState, useMemo } from 'react';
import NavBar from './components/NavBar';
import DroneCard from './components/DroneCard';
import DroneModal from './components/DroneModal';
import { DRONE_DATA } from './constants';
import { Drone } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);

  // Filter Logic
  const filteredDrones = useMemo(() => {
    return DRONE_DATA.filter((drone) => {
      const matchesCategory = selectedCategory === 'All' || drone.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        drone.model.toLowerCase().includes(query) || 
        drone.brand.toLowerCase().includes(query) ||
        drone.id.toLowerCase().includes(query);
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      
      <NavBar 
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
      />

      <main className="flex-grow container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10 relative">
        {/* Terminal Header Info */}
        <div className="flex justify-between items-end mb-6 border-b border-gray-800 pb-2 font-mono text-xs text-gray-500">
            <div>
                SYSTEM_READY... <span className="text-cyber-green">OK</span><br/>
                CONNECTING_DB... <span className="text-cyber-green">ESTABLISHED</span>
            </div>
            <div className="text-right">
                TOTAL_RECORDS: <span className="text-white">{DRONE_DATA.length}</span><br/>
                VISIBLE: <span className="text-cyber-cyan">{filteredDrones.length}</span>
            </div>
        </div>

        {/* Dense Grid */}
        {filteredDrones.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDrones.map((drone) => (
              <DroneCard 
                key={drone.id} 
                drone={drone} 
                onClick={setSelectedDrone} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-96 text-gray-600 border border-gray-800 border-dashed">
            <span className="text-6xl mb-4 font-mono opacity-20">404</span>
            <p className="text-xl font-mono uppercase">Data Not Found</p>
            <p className="text-xs mt-2">Check search parameters or verify category uplink.</p>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-900 bg-black py-4 z-10 relative mt-8">
        <div className="container mx-auto px-4 flex justify-between text-[10px] font-mono text-gray-600 uppercase">
          <span>Global Drone Wiki // Secure Terminal</span>
          <span>Latency: 12ms</span>
        </div>
      </footer>

      <DroneModal 
        drone={selectedDrone} 
        onClose={() => setSelectedDrone(null)} 
      />
    </div>
  );
};

export default App;