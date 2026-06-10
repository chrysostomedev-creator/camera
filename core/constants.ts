import type { CameraType } from '../types';

export const CAMERA_TYPES: CameraType[] = ['ANALOGIQUE', 'IP', '4G', 'WIFI'];

export const CAMERA_TYPE_LABELS: Record<CameraType, string> = {
  ANALOGIQUE: 'Caméra Analogique',
  IP: 'Caméra IP',
  '4G': 'Caméra 4G',
  WIFI: 'Caméra WiFi',
};

export const CAMERA_TYPE_COLORS: Record<CameraType, string> = {
  ANALOGIQUE: '#64748B',
  IP: '#1E3A8A',
  '4G': '#7C3AED',
  WIFI: '#0EA5E9',
};

export const QUARTIERS_ABIDJAN = [
  'Cocody', 'Plateau', 'Marcory', 'Treichville',
  'Yopougon', 'Adjamé', 'Abobo', 'Koumassi',
  'Port-Bouët', 'Attécoubé', 'Riviera', 'Angré',
];
