export enum Page {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  ANALYTICS = 'ANALYTICS',
  ALERTS = 'ALERTS',
  ABOUT = 'ABOUT'
}

export interface AnimalStats {
  id: string;
  name: string;
  scientificName: string;
  population: number;
  status: 'Critical' | 'Endangered' | 'Vulnerable' | 'Stable';
  region: string;
  image: string;
}

export interface Alert {
  id: number;
  type: 'POACHING' | 'MIGRATION' | 'WEATHER';
  message: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string;
  isLoading?: boolean;
}