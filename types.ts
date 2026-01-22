export enum DroneCategory {
  CONSUMER = 'Consumer',
  FPV_RACING = 'FPV / Racing',
  INDUSTRIAL = 'Industrial',
  MILITARY = 'Military'
}

export interface Drone {
  id: string;
  model: string;
  brand: string;
  category: DroneCategory;
  priceMYR: number; 
  tagline: string;
  description: string;
  pros: string[];
  // imageUrl removed as per requirements
  officialUrl: string;
  specs: {
    weight: string;
    flightTime: string;
    range: string;
  };
}