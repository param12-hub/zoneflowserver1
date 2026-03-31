import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Zone Analytics',
    href: '/analytics',
    icon: BarChart3,
  },
  {
    name: 'System Status',
    href: '/status',
    icon: Zap,
  },
];

const adminNavigation = [
  {
    name: 'User Management',
    href: '/admin/users',
    icon: Users,
  },
  {
    name: 'System Settings',
    href: '/admin/settings',
    icon: Settings,
  },
];

export const Navigation: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <nav className="w-64 border-r bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="p-4">
        <div className="space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive(item.href)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        {(user?.role === 'admin' || user?.role === 'supervisor') && (
          <>
            <div className="my-4 border-t pt-4">
              <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Administration
              </h3>
              <div className="space-y-2">
                {adminNavigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={cn(
                      'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      isActive(item.href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </>
        )}

        {user?.role === 'lineman' && user.assignedZones && (
          <div className="my-4 border-t pt-4">
            <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              My Assigned Zones
            </h3>
            <div className="space-y-1">
              {user.assignedZones.map((zoneId) => (
                <div
                  key={zoneId}
                  className="px-3 py-1 text-xs text-muted-foreground"
                >
                  {zoneId.replace('zone_', 'Zone ').toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};