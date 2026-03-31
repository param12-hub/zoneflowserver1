import React, { useMemo } from 'react';
import { Calendar, TrendingUp, Activity, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { mockZones, mockZoneHistory, getZonesForUser } from '@/lib/mockData';

export const Analytics: React.FC = () => {
  const { user } = useAuth();

  const userZones = useMemo(() => {
    if (!user) return [];
    return getZonesForUser(user);
  }, [user]);

  // Generate mock time series data for the last 7 days
  const timeSeriesData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        online: Math.floor(Math.random() * 5) + userZones.filter(z => z.status === 'online').length,
        offline: Math.floor(Math.random() * 3),
        maintenance: Math.floor(Math.random() * 2),
        warning: Math.floor(Math.random() * 2),
      });
    }
    return data;
  }, [userZones]);

  // Zone activity data
  const zoneActivityData = useMemo(() => {
    return userZones.map(zone => ({
      name: zone.name.split(' - ')[1] || zone.name,
      toggles: Math.floor(Math.random() * 20) + 5,
      uptime: Math.floor(Math.random() * 30) + 70,
    }));
  }, [userZones]);

  // Status distribution
  const statusData = useMemo(() => {
    const statusCounts = userZones.reduce((acc, zone) => {
      acc[zone.status] = (acc[zone.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return [
      { name: 'Online', value: statusCounts.online || 0, color: 'hsl(var(--zone-online))' },
      { name: 'Offline', value: statusCounts.offline || 0, color: 'hsl(var(--zone-offline))' },
      { name: 'Warning', value: statusCounts.warning || 0, color: 'hsl(var(--zone-warning))' },
      { name: 'Maintenance', value: statusCounts.maintenance || 0, color: 'hsl(var(--zone-maintenance))' },
    ].filter(item => item.value > 0);
  }, [userZones]);

  // Recent activity
  const recentActivity = useMemo(() => {
    return mockZoneHistory
      .filter(entry => userZones.some(zone => zone.id === entry.zoneId))
      .slice(0, 10)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [userZones]);

  if (!user) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Zone Analytics</h1>
          <p className="text-muted-foreground">
            Monitor zone performance and activity trends
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline">
            {userZones.length} Zones Monitored
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zone-online">97.8%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Toggles</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">347</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.3s</div>
            <p className="text-xs text-muted-foreground">System response</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Incidents</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zone-warning">3</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Zone Status Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Zone Status Trends</CardTitle>
            <CardDescription>
              Daily zone status distribution over the last week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="online" 
                  stroke="hsl(var(--zone-online))" 
                  strokeWidth={2}
                  name="Online"
                />
                <Line 
                  type="monotone" 
                  dataKey="offline" 
                  stroke="hsl(var(--zone-offline))" 
                  strokeWidth={2}
                  name="Offline"
                />
                <Line 
                  type="monotone" 
                  dataKey="warning" 
                  stroke="hsl(var(--zone-warning))" 
                  strokeWidth={2}
                  name="Warning"
                />
                <Line 
                  type="monotone" 
                  dataKey="maintenance" 
                  stroke="hsl(var(--zone-maintenance))" 
                  strokeWidth={2}
                  name="Maintenance"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Current Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Current Status Distribution</CardTitle>
            <CardDescription>
              Zone status breakdown right now
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Zone Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Zone Activity</CardTitle>
            <CardDescription>
              Number of toggles per zone this week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={zoneActivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="toggles" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest zone control actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={activity.id} className="flex items-center space-x-4">
                  <div className={`h-2 w-2 rounded-full ${
                    activity.action === 'turned_on' 
                      ? 'bg-zone-online' 
                      : 'bg-zone-offline'
                  }`} />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.zoneName} was {activity.action.replace('_', ' ')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      by {activity.userName} • {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              {recentActivity.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No recent activity found
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};