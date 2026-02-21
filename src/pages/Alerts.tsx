import { useState, useEffect } from 'react';
import { Bell, AlertTriangle, AlertCircle, Info, CheckCircle, Trash2, Check, Filter } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import db from '@/lib/shared/kliv-database.js';
import { useToast } from '@/hooks/use-toast';

interface Alert {
  _row_id: number;
  title: string;
  message: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  asset_id: number;
  is_read: number;
  dismissed: number;
  _created_at: number;
}

const demoAlerts: Alert[] = [
  {
    _row_id: 1,
    title: 'Critical Vulnerability Detected',
    message: 'SQL Injection vulnerability found on api.example.com. Immediate action required.',
    severity: 'critical',
    type: 'vulnerability',
    asset_id: 1,
    is_read: 0,
    dismissed: 0,
    _created_at: Date.now() - 1000 * 60 * 5
  },
  {
    _row_id: 2,
    title: 'SSL Certificate Expiring',
    message: 'The SSL certificate for mail.example.com will expire in 7 days.',
    severity: 'high',
    type: 'certificate',
    asset_id: 2,
    is_read: 0,
    dismissed: 0,
    _created_at: Date.now() - 1000 * 60 * 30
  },
  {
    _row_id: 3,
    title: 'New Open Port Discovered',
    message: 'Port 8080 was found open on server-01.example.com during routine scan.',
    severity: 'medium',
    type: 'discovery',
    asset_id: 3,
    is_read: 1,
    dismissed: 0,
    _created_at: Date.now() - 1000 * 60 * 60 * 2
  },
  {
    _row_id: 4,
    title: 'Scan Completed Successfully',
    message: 'Weekly security scan completed. 3 new findings detected.',
    severity: 'low',
    type: 'scan',
    asset_id: 0,
    is_read: 1,
    dismissed: 0,
    _created_at: Date.now() - 1000 * 60 * 60 * 5
  },
];

const severityConfig = {
  critical: { icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  high: { icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
  medium: { icon: Info, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  low: { icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
};

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>(demoAlerts);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [readFilter, setReadFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const data = await db.query('alerts', { dismissed: 'eq.0' });
      if (data.length > 0) {
        setAlerts(data);
      }
    } catch (error) {
      console.log('Using demo data:', error);
    }
  };

  const markAsRead = async (id: number) => {
    try {
      await db.update('alerts', { _row_id: `eq.${id}` }, { is_read: 1 });
      setAlerts(alerts.map(a => a._row_id === id ? { ...a, is_read: 1 } : a));
    } catch (error) {
      console.log('Error marking as read:', error);
      setAlerts(alerts.map(a => a._row_id === id ? { ...a, is_read: 1 } : a));
    }
  };

  const dismissAlert = async (id: number) => {
    try {
      await db.update('alerts', { _row_id: `eq.${id}` }, { dismissed: 1 });
      setAlerts(alerts.filter(a => a._row_id !== id));
      toast({ title: 'Alert dismissed' });
    } catch (error) {
      console.log('Error dismissing alert:', error);
      setAlerts(alerts.filter(a => a._row_id !== id));
    }
  };

  const markAllRead = async () => {
    const unread = alerts.filter(a => !a.is_read);
    for (const alert of unread) {
      await markAsRead(alert._row_id);
    }
    toast({ title: 'All alerts marked as read' });
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
    const matchesRead = readFilter === 'all' || 
                       (readFilter === 'unread' && !alert.is_read) ||
                       (readFilter === 'read' && alert.is_read);
    return matchesSeverity && matchesRead;
  });

  const unreadCount = alerts.filter(a => !a.is_read).length;

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen">
      <Header title="Alerts" subtitle={`${unreadCount} unread notifications`} alertCount={unreadCount} />
      
      <div className="p-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center justify-between">
          <div className="flex gap-4">
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-40 bg-secondary border-border">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={readFilter} onValueChange={setReadFilter}>
              <SelectTrigger className="w-40 bg-secondary border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark All as Read
            </Button>
          )}
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium">No alerts to display</p>
              <p className="text-muted-foreground">You're all caught up!</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const config = severityConfig[alert.severity];
              const Icon = config.icon;
              return (
                <div 
                  key={alert._row_id}
                  className={cn(
                    "glass-card rounded-xl p-4 border-l-4 transition-all",
                    config.border,
                    !alert.is_read && "bg-secondary/30"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn("p-2 rounded-lg flex-shrink-0", config.bg)}>
                      <Icon className={cn("w-5 h-5", config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={cn("font-semibold", !alert.is_read && "text-foreground")}>
                              {alert.title}
                            </h3>
                            {!alert.is_read && (
                              <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{alert.message}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs text-muted-foreground">
                              {formatTime(alert._created_at)}
                            </span>
                            <span className="text-xs text-muted-foreground capitalize">
                              {alert.type}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {!alert.is_read && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8"
                              onClick={() => markAsRead(alert._row_id)}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-red-400"
                            onClick={() => dismissAlert(alert._row_id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
