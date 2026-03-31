export type UserRole = 'lineman' | 'supervisor' | 'admin';

export type ZoneStatus = 'online' | 'offline' | 'maintenance' | 'warning';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  assignedZones?: string[];
  createdAt: string;
  lastLogin?: string;
}

export interface Zone {
  id: string;
  name: string;
  status: ZoneStatus;
  isActive: boolean;
  controlledBy?: string;
  controlledByName?: string;
  timerEnd?: string;
  maxOffDuration?: number; // in minutes
  location?: string;
  description?: string;
  lastToggled?: string;
  toggledBy?: string;
}

export interface ZoneHistoryEntry {
  id: string;
  zoneId: string;
  zoneName: string;
  action: 'turned_on' | 'turned_off';
  timestamp: string;
  userId: string;
  userName: string;
  duration?: number; // for off actions, duration in minutes
}

export interface DashboardStats {
  totalZones: number;
  onlineZones: number;
  offlineZones: number;
  maintenanceZones: number;
  warningZones: number;
}