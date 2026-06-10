/**
 * Types et interfaces partagées pour Cam CI
 */

export type CameraType = 'ANALOGIQUE' | 'IP' | '4G' | 'WIFI';
export type CameraStatus = 'ONLINE' | 'OFFLINE' | 'MAINTENANCE' | 'UNKNOWN';

/**
 * Représente une caméra installée chez un client
 */
export interface Camera {
  id: string;
  nom: string;
  type: CameraType;
  status: CameraStatus;
  adresseIP?: string;          // affiché avec IBM Plex Mono
  macAddress?: string;
  installationId: string;
  localisation: string;        // Ex: "Cocody Riviera 3, face Total"
  quartier: string;            // Quartier d'Abidjan
  dateInstallation: string;    // ISO string
  derniereConnexion: string;   // ISO string
  signalForce?: number;        // 0-100 (pour 4G et WiFi)
  resolutionVideo?: string;    // Ex: "1080p", "720p", "4K"
  marque?: string;
  modele?: string;
  notesTechnicien?: string;
}

/**
 * Représente une installation client contenant plusieurs caméras
 */
export interface Installation {
  id: string;
  nomClient: string;
  adresse: string;
  quartier: string;
  ville: string;               // Abidjan, Bouaké, etc.
  telephone: string;           // Format CI: +225 XX XX XX XX XX
  nombreCameras: number;
  cameras: string[];           // IDs
  dateInstallation: string;    // ISO string
  technicienId: string;
}

export interface Alert {
  id: string;
  cameraId: string;
  type: 'OFFLINE' | 'SIGNAL_FAIBLE' | 'MAINTENANCE_REQUISE' | 'INTRUSION';
  message: string;
  timestamp: string; // ISO string
  resolu: boolean;
}

export interface DashboardStats {
  totalCameras: number;
  camerasOnline: number;
  camerasOffline: number;
  camerasMaintenance: number;
  tauxDisponibilite: number;   // pourcentage
  parType: Record<CameraType, number>;
  alertesActives: number;
}
