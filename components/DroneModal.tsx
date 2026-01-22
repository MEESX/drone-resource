import React, { useEffect } from 'react';
import { Drone, DroneCategory } from '../types';

interface DroneModalProps {
  drone: Drone | null;
  onClose: () => void;
}

const DroneModal: React.FC<DroneModalProps> = ({ drone, onClose }) => {
  useEffect(() => {
    if (drone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [drone]);

  if (!drone) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-MY', {
      style: 'currency',
      currency: 'MYR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getThemeColor = () => {
     switch (drone.category) {
      case DroneCategory.CONSUMER: return 'text-cyber-cyan border-cyber-cyan shadow-neon-cyan';
      case DroneCategory.FPV_RACING: return 'text-cyber-purple border-cyber-purple shadow-neon-purple';
      case DroneCategory.INDUSTRIAL: return 'text-orange-400 border-orange-400 shadow-[0_0_15px_orange]';
      case DroneCategory.MILITARY: return 'text-cyber-red border-cyber-red shadow-neon-red';
      default: return 'text-white border-white';
    }
  };

  const themeClass = getThemeColor();
  const borderColor = themeClass.split(' ')[1];
  const textColor = themeClass.split(' ')[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with scanlines */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
      </div>

      {/* Modal Container */}
      <div className={`relative w-full max-w-4xl bg-[#080808] border ${borderColor} shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-pulse-fast`}>
        
        {/* Animated Header / Icon Area */}
        <div className="w-full md:w-1/3 bg-black/50 border-b md:border-b-0 md:border-r border-gray-800 p-8 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Spinning Rings Animation */}
            <div className={`absolute w-[140%] h-[140%] border border-dashed ${borderColor} opacity-20 rounded-full animate-[spin_10s_linear_infinite]`}></div>
            <div className={`absolute w-[100%] h-[100%] border border-dotted ${borderColor} opacity-30 rounded-full animate-[spin_15s_linear_infinite_reverse]`}></div>
            
            {/* Main Icon */}
            <div className={`z-10 transform scale-150 ${textColor}`}>
                {/* Reusing simplified icons from card but larger */}
                {drone.category === DroneCategory.CONSUMER && (
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/></svg>
                )}
                {drone.category === DroneCategory.FPV_RACING && (
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                )}
                {drone.category === DroneCategory.INDUSTRIAL && (
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><path d="M12 2l10 6-10 6-10-6 10-6zM12 14l10 6-10 6-10-6 10-6z"/></svg>
                )}
                {drone.category === DroneCategory.MILITARY && (
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M6 12h12"/></svg>
                )}
            </div>
            
            <div className="mt-8 text-center z-10">
                <h2 className="text-3xl font-mono font-bold text-white tracking-widest uppercase">{drone.model}</h2>
                <span className={`text-sm font-mono ${textColor} uppercase tracking-wider`}>[{drone.brand}]</span>
            </div>
        </div>

        {/* Data Content */}
        <div className="w-full md:w-2/3 p-8 font-mono text-sm relative overflow-y-auto custom-scrollbar">
            {/* Close */}
            <button onClick={onClose} className={`absolute top-4 right-4 ${textColor} hover:text-white`}>
                [X] CLOSE
            </button>

            {/* Decorative Header Lines */}
            <div className="flex items-center mb-6 opacity-50">
                <div className={`w-2 h-2 bg-current ${textColor} mr-2`}></div>
                <div className="h-px bg-gray-700 flex-grow"></div>
                <span className="ml-2 text-gray-500">DATA_FILE_V1.0</span>
            </div>

            <div className="space-y-6">
                <div>
                    <h3 className="text-gray-500 mb-1 text-xs">ANALYSIS_SUMMARY</h3>
                    <p className="text-gray-300 text-lg leading-relaxed border-l-2 border-gray-700 pl-4">{drone.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="bg-white/5 p-3 border border-white/10">
                        <span className="block text-gray-500 text-[10px] uppercase">FLIGHT_TIME</span>
                        <span className="text-white text-lg">{drone.specs.flightTime}</span>
                     </div>
                     <div className="bg-white/5 p-3 border border-white/10">
                        <span className="block text-gray-500 text-[10px] uppercase">RANGE</span>
                        <span className="text-white text-lg">{drone.specs.range}</span>
                     </div>
                     <div className="bg-white/5 p-3 border border-white/10">
                        <span className="block text-gray-500 text-[10px] uppercase">MASS</span>
                        <span className="text-white text-lg">{drone.specs.weight}</span>
                     </div>
                     <div className={`bg-white/5 p-3 border ${borderColor} bg-opacity-10`}>
                        <span className="block text-gray-500 text-[10px] uppercase">COST_EST</span>
                        <span className={`text-lg font-bold ${textColor}`}>{formatCurrency(drone.priceMYR)}</span>
                     </div>
                </div>

                <div>
                    <h3 className="text-gray-500 mb-2 text-xs">OPERATIONAL_ADVANTAGES</h3>
                    <ul className="space-y-2">
                        {drone.pros.map((pro, i) => (
                            <li key={i} className="flex items-center text-gray-300">
                                <span className={`mr-2 ${textColor}`}>&gt;&gt;</span>
                                {pro}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-800">
                    <a 
                        href={drone.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full text-center py-4 border ${borderColor} ${textColor} hover:bg-white/5 transition-all uppercase tracking-widest font-bold text-xs group`}
                    >
                        Check Official Site for Availability & Specs
                        <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">-&gt;</span>
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DroneModal;