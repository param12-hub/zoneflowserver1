import React from 'react';
import { Server, Wifi, Database, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const SystemStatus: React.FC = () => {
  const systemComponents = [
    { name: 'API Server', status: 'online', uptime: '99.9%', icon: Server },
    { name: 'WebSocket Connection', status: 'online', uptime: '99.7%', icon: Wifi },
    { name: 'Database', status: 'online', uptime: '99.8%', icon: Database },
    { name: 'Security System', status: 'online', uptime: '100%', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Status</h1>
        <p className="text-muted-foreground">Monitor overall system health and performance</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systemComponents.map((component) => (
          <Card key={component.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{component.name}</CardTitle>
              <component.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Badge className="bg-zone-online text-zone-online-foreground">
                  {component.status.toUpperCase()}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Uptime: {component.uptime}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};