import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface Alert {
  id: number;
  title: string;
  message: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  time: string;
}

interface RecentAlertsProps {
  alerts: Alert[];
}

const severityConfig = {
  critical: { icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10', badge: 'bg-red-500/20 text-red-400' },
  high: { icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-500/10', badge: 'bg-orange-500/20 text-orange-400' },
  medium: { icon: Info, color: 'text-yellow-500', bg: 'bg-yellow-500/10', badge: 'bg-yellow-500/20 text-yellow-400' },
  low: { icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-500/10', badge: 'bg-blue-500/20 text-blue-400' },
};

export default function RecentAlerts({ alerts }: RecentAlertsProps) {
  return (
    <div className="glass-card rounded-xl p-5 gradient-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Alerts</h3>
        <Badge variant="outline" className="text-muted-foreground">
          {alerts.length} new
        </Badge>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <div 
              key={alert.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <div className={cn("p-2 rounded-lg", config.bg)}>
                <Icon className={cn("w-4 h-4", config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-sm truncate">{alert.title}</p>
                  <Badge className={cn("text-xs", config.badge)}>
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground truncate">{alert.message}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
