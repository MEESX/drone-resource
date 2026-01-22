import React from 'react';
import { Drone, DroneCategory } from '../types';

interface DroneCardProps {
  drone: Drone;
  onClick: (drone: Drone) => void;
}

const DroneCard: React.FC<DroneCardProps> = ({ drone, onClick }) => {
  
  // Icon Generation based on Category
  const getIcon = (category: DroneCategory) => {
    switch (category) {
      case DroneCategory.CONSUMER:
        return (
          <svg className="w-12 h-12 text-cyber-cyan opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="12" cy="12" r="10" strokeDasharray="4 4" className="animate-spin-slow" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
          </svg>
        );
      case DroneCategory.FPV_RACING:
        return (
          <svg className="w-12 h-12 text-cyber-purple opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" className="drop-shadow-[0_0_5px_rgba(188,19,254,0.8)]" />
          </svg>
        );
      case DroneCategory.INDUSTRIAL:
        return (
          <svg className="w-12 h-12 text-orange-400 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
             <path d="M12 2l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z" transform="scale(0.8) translate(3,3)" />
             <rect x="2" y="2" width="20" height="20" strokeDasharray="2 2" />
             <path d="M2 2l5 5M22 2l-5 5M2 22l5-5M22 22l-5-5" />
          </svg>
        );
      case DroneCategory.MILITARY:
        return (
          <svg className="w-12 h-12 text-cyber-red opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 2l10 18H2L12 2z" />
            <circle cx="12" cy="14" r="2" fill="currentColor" className="animate-pulse" />
            <line x1="12" y1="2" x2="12" y2="6" />
          </svg>
        );
      default:
        return <div className="w-12 h-12 border border-white"></div>;
    }
  };

  const getBorderColor = () => {
    switch (drone.category) {
      case DroneCategory.CONSUMER: return 'hover:border-cyber-cyan hover:shadow-neon-cyan';
      case DroneCategory.FPV_RACING: return 'hover:border-cyber-purple hover:shadow-neon-purple';
      case DroneCategory.INDUSTRIAL: return 'hover:border-orange-500 hover:shadow-[0_0_10px_orange]';
      case DroneCategory.MILITARY: return 'hover:border-cyber-red hover:shadow-neon-red';
    }
  };

  const getTextColor = () => {
    switch (drone.category) {
        case DroneCategory.CONSUMER: return 'text-cyber-cyan';
        case DroneCategory.FPV_RACING: return 'text-cyber-purple';
        case DroneCategory.INDUSTRIAL: return 'text-orange-400';
        case DroneCategory.MILITARY: return 'text-cyber-red';
      }
  }

  return (
    <div 
      onClick={() => onClick(drone)}
      className={`group relative bg-cyber-panel border border-white/10 p-6 cursor-pointer transition-all duration-300 flex flex-col justify-between h-48 overflow-hidden ${getBorderColor()}`}
    >
        {/* Background Grid Pattern for texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
        </div>

        <div className="flex justify-between items-start z-10">
            <div>
                <span className="text-[10px] text-gray-500 font-mono block mb-1">ID: {drone.id.toUpperCase().substring(0,8)}</span>
                <h3 className={`text-xl font-sans font-bold text-white uppercase tracking-wider group-hover:text-white transition-colors`}>
                    {drone.model}
                </h3>
                <span className={`text-xs font-mono uppercase ${getTextColor()}`}>
                    {drone.brand}
                </span>
            </div>
            <div className="transform transition-transform group-hover:scale-110 duration-500">
                {getIcon(drone.category)}
            </div>
        </div>

        <div className="z-10 mt-2">
            <div className="w-8 h-0.5 bg-gray-800 mb-3 group-hover:bg-white/50 transition-colors"></div>
            <p className="text-gray-400 text-xs font-mono leading-relaxed line-clamp-2">
                &gt; {drone.tagline}
            </p>
        </div>

        {/* Corner Accents */}
        <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 opacity-50 ${getTextColor().replace('text', 'border')}`}></div>
    </div>
  );
};

export default DroneCard;