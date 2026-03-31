import { User, Zone, ZoneHistoryEntry, UserRole, ZoneStatus } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@substation.com',
    name: 'John Administrator',
    role: 'admin',
    createdAt: '2024-01-15T08:00:00Z',
    lastLogin: '2024-01-20T09:30:00Z',
  },
  {
    id: '2',
    email: 'supervisor@substation.com',
    name: 'Sarah Supervisor',
    role: 'supervisor',
    createdAt: '2024-01-16T08:00:00Z',
    lastLogin: '2024-01-20T08:15:00Z',
  },
  {
    id: '3',
    email: 'lineman1@substation.com',
    name: 'Mike Johnson',
    role: 'lineman',
    assignedZones: ['zone_a', 'zone_b', 'zone_c'],
    createdAt: '2024-01-17T08:00:00Z',
    lastLogin: '2024-01-20T07:45:00Z',
  },
  {
    id: '4',
    email: 'lineman2@substation.com',
    name: 'David Smith',
    role: 'lineman',
    assignedZones: ['zone_d', 'zone_e'],
    createdAt: '2024-01-18T08:00:00Z',
    lastLogin: '2024-01-19T16:20:00Z',
  },
  {
    id: '5',
    email: 'lineman3@substation.com',
    name: 'Emma Wilson',
    role: 'lineman',
    assignedZones: ['zone_f', 'zone_g', 'zone_h'],
    createdAt: '2024-01-19T08:00:00Z',
    lastLogin: '2024-01-20T06:30:00Z',
  },
];

// Mock Zones
export const mockZones: Zone[] = [
  {
    id: 'zone_a',
    name: 'Zone A - Primary Feeder',
    status: 'online',
    isActive: true,
    location: 'North Section',
    description: 'Main power distribution for industrial area',
    lastToggled: '2024-01-20T06:00:00Z',
    toggledBy: 'Mike Johnson',
  },
  {
    id: 'zone_b',
    name: 'Zone B - Secondary Feeder',
    status: 'online',
    isActive: true,
    location: 'North Section',
    description: 'Backup power distribution',
    lastToggled: '2024-01-20T05:30:00Z',
    toggledBy: 'Mike Johnson',
  },
  {
    id: 'zone_c',
    name: 'Zone C - Residential Area',
    status: 'offline',
    isActive: false,
    controlledBy: '3',
    controlledByName: 'Mike Johnson',
    timerEnd: new Date(Date.now() + 45 * 60 * 1000).toISOString(), // 45 minutes from now
    maxOffDuration: 60,
    location: 'East Section',
    description: 'Residential power distribution',
    lastToggled: '2024-01-20T09:15:00Z',
    toggledBy: 'Mike Johnson',
  },
  {
    id: 'zone_d',
    name: 'Zone D - Commercial District',
    status: 'online',
    isActive: true,
    location: 'South Section',
    description: 'Commercial area power supply',
    lastToggled: '2024-01-20T07:00:00Z',
    toggledBy: 'David Smith',
  },
  {
    id: 'zone_e',
    name: 'Zone E - Hospital Complex',
    status: 'warning',
    isActive: true,
    location: 'South Section',
    description: 'Critical healthcare facility power',
    lastToggled: '2024-01-20T08:00:00Z',
    toggledBy: 'Sarah Supervisor',
  },
  {
    id: 'zone_f',
    name: 'Zone F - School District',
    status: 'online',
    isActive: true,
    location: 'West Section',
    description: 'Educational facilities power',
    lastToggled: '2024-01-19T22:00:00Z',
    toggledBy: 'Emma Wilson',
  },
  {
    id: 'zone_g',
    name: 'Zone G - Industrial Park',
    status: 'maintenance',
    isActive: false,
    controlledBy: '2',
    controlledByName: 'Sarah Supervisor',
    location: 'West Section',
    description: 'Heavy industrial power distribution',
    lastToggled: '2024-01-20T04:00:00Z',
    toggledBy: 'Sarah Supervisor',
  },
  {
    id: 'zone_h',
    name: 'Zone H - Municipal Services',
    status: 'online',
    isActive: true,
    location: 'Central Section',
    description: 'City services and utilities',
    lastToggled: '2024-01-20T06:30:00Z',
    toggledBy: 'Emma Wilson',
  },
];

// Mock Zone History
export const mockZoneHistory: ZoneHistoryEntry[] = [
  {
    id: '1',
    zoneId: 'zone_c',
    zoneName: 'Zone C - Residential Area',
    action: 'turned_off',
    timestamp: '2024-01-20T09:15:00Z',
    userId: '3',
    userName: 'Mike Johnson',
    duration: 60,
  },
  {
    id: '2',
    zoneId: 'zone_g',
    zoneName: 'Zone G - Industrial Park',
    action: 'turned_off',
    timestamp: '2024-01-20T04:00:00Z',
    userId: '2',
    userName: 'Sarah Supervisor',
  },
  {
    id: '3',
    zoneId: 'zone_a',
    zoneName: 'Zone A - Primary Feeder',
    action: 'turned_on',
    timestamp: '2024-01-20T06:00:00Z',
    userId: '3',
    userName: 'Mike Johnson',
  },
  {
    id: '4',
    zoneId: 'zone_h',
    zoneName: 'Zone H - Municipal Services',
    action: 'turned_on',
    timestamp: '2024-01-20T06:30:00Z',
    userId: '5',
    userName: 'Emma Wilson',
  },
  {
    id: '5',
    zoneId: 'zone_d',
    zoneName: 'Zone D - Commercial District',
    action: 'turned_on',
    timestamp: '2024-01-20T07:00:00Z',
    userId: '4',
    userName: 'David Smith',
  },
];

// Mock current user (can be changed to simulate different roles)
export const mockCurrentUser: User = mockUsers[2]; // Default to lineman for demo

// Helper functions
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getZoneById = (id: string): Zone | undefined => {
  return mockZones.find(zone => zone.id === id);
};

export const getZonesForUser = (user: User): Zone[] => {
  if (user.role === 'admin' || user.role === 'supervisor') {
    return mockZones;
  }
  return mockZones.filter(zone => user.assignedZones?.includes(zone.id));
};

export const canUserControlZone = (user: User, zone: Zone): boolean => {
  if (user.role === 'admin' || user.role === 'supervisor') {
    return true;
  }
  if (user.role === 'lineman') {
    return user.assignedZones?.includes(zone.id) || false;
  }
  return false;
};