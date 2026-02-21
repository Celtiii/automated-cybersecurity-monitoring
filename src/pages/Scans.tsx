import { useState, useEffect } from 'react';
import { Plus, Play, Pause, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import StatusBadge from '@/components/ui/status-badge';
import db from '@/lib/shared/kliv-database.js';
import { useToast } from '@/hooks/use-toast';

interface Scan {
  _row_id: number;
  name: string;
  type: string;
  status: string;
  target: string;
  scheduled_at: string;
  started_at: string;
  completed_at: string;
  findings_count: number;
  schedule: string;
}

const demoScans: Scan[] = [
  {
    _row_id: 1,
    name: 'Full Infrastructure Scan',
    type: 'full',
    status: 'completed',
    target: '*.example.com',
    scheduled_at: '2024-02-20 02:00',
    started_at: '2024-02-20 02:00',
    completed_at: '2024-02-20 04:30',
    findings_count: 23,
    schedule: 'weekly'
  },
  {
    _row_id: 2,
    name: 'API Security Audit',
    type: 'api',
    status: 'running',
    target: 'api.example.com',
    scheduled_at: '2024-02-21 10:00',
    started_at: '2024-02-21 10:00',
    completed_at: '',
    findings_count: 5,
    schedule: 'daily'
  },
  {
    _row_id: 3,
    name: 'Port Discovery',
    type: 'ports',
    status: 'pending',
    target: '192.168.1.0/24',
    scheduled_at: '2024-02-22 00:00',
    started_at: '',
    completed_at: '',
    findings_count: 0,
    schedule: 'weekly'
  },
];

export default function Scans() {
  const [scans, setScans] = useState<Scan[]>(demoScans);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newScan, setNewScan] = useState({
    name: '',
    type: 'full',
    target: '',
    schedule: 'once'
  });
  const { toast } = useToast();

  useEffect(() => {
    loadScans();
  }, []);

  const loadScans = async () => {
    try {
      const data = await db.query('scans');
      if (data.length > 0) {
        setScans(data);
      }
    } catch (error) {
      console.log('Using demo data:', error);
    }
  };

  const handleCreateScan = async () => {
    if (!newScan.name || !newScan.target) {
      toast({ title: 'Error', description: 'Please fill in all required fields', variant: 'destructive' });
      return;
    }

    try {
      await db.insert('scans', {
        name: newScan.name,
        type: newScan.type,
        target: newScan.target,
        status: 'pending',
        schedule: newScan.schedule,
        scheduled_at: new Date().toISOString(),
        findings_count: 0
      });
      
      toast({ title: 'Success', description: 'Scan created successfully' });
      setDialogOpen(false);
      setNewScan({ name: '', type: 'full', target: '', schedule: 'once' });
      loadScans();
    } catch (error) {
      console.log('Error creating scan:', error);
      toast({ title: 'Error', description: 'Failed to create scan', variant: 'destructive' });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-400" />;
    }
  };

  const scanTypeLabels: Record<string, string> = {
    full: 'Full Scan',
    vulnerability: 'Vulnerability Scan',
    ports: 'Port Discovery',
    api: 'API Security',
    ssl: 'SSL/TLS Check',
  };

  return (
    <div className="min-h-screen">
      <Header title="Scans" subtitle="Schedule and monitor security scans" />
      
      <div className="p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
              </div>
              <div>
                <p className="text-2xl font-bold">{scans.filter(s => s.status === 'running').length}</p>
                <p className="text-sm text-muted-foreground">Running</p>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <Clock className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{scans.filter(s => s.status === 'pending').length}</p>
                <p className="text-sm text-muted-foreground">Scheduled</p>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{scans.filter(s => s.status === 'completed').length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Play className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{scans.length}</p>
                <p className="text-sm text-muted-foreground">Total Scans</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end mb-6">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                New Scan
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Create New Scan</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Scan Name</Label>
                  <Input
                    value={newScan.name}
                    onChange={(e) => setNewScan({ ...newScan, name: e.target.value })}
                    placeholder="e.g., Weekly Security Audit"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label>Scan Type</Label>
                  <Select value={newScan.type} onValueChange={(v) => setNewScan({ ...newScan, type: v })}>
                    <SelectTrigger className="mt-1 bg-secondary border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="full">Full Scan</SelectItem>
                      <SelectItem value="vulnerability">Vulnerability Scan</SelectItem>
                      <SelectItem value="ports">Port Discovery</SelectItem>
                      <SelectItem value="api">API Security</SelectItem>
                      <SelectItem value="ssl">SSL/TLS Check</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Target</Label>
                  <Input
                    value={newScan.target}
                    onChange={(e) => setNewScan({ ...newScan, target: e.target.value })}
                    placeholder="e.g., example.com or 192.168.1.0/24"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label>Schedule</Label>
                  <Select value={newScan.schedule} onValueChange={(v) => setNewScan({ ...newScan, schedule: v })}>
                    <SelectTrigger className="mt-1 bg-secondary border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="once">Run Once</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleCreateScan} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600">
                  Create Scan
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Scans List */}
        <div className="space-y-4">
          {scans.map((scan) => (
            <div key={scan._row_id} className="glass-card rounded-xl p-4 gradient-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  {getStatusIcon(scan.status)}
                  <div>
                    <h3 className="font-semibold">{scan.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-muted-foreground">{scanTypeLabels[scan.type] || scan.type}</span>
                      <span className="text-muted-foreground">•</span>
                      <code className="text-sm text-cyan-400">{scan.target}</code>
                    </div>
                    {scan.status === 'running' && (
                      <div className="mt-3 w-64">
                        <Progress value={65} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">65% complete</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={scan.status as 'pending' | 'running' | 'completed' | 'failed'} />
                  <div className="mt-2 text-sm text-muted-foreground">
                    {scan.completed_at ? (
                      <span>{scan.findings_count} findings</span>
                    ) : (
                      <span>Scheduled: {scan.scheduled_at}</span>
                    )}
                  </div>
                  <div className="mt-2 flex gap-2 justify-end">
                    {scan.status === 'pending' && (
                      <Button size="sm" variant="outline">
                        <Play className="w-3 h-3 mr-1" />
                        Start Now
                      </Button>
                    )}
                    {scan.status === 'running' && (
                      <Button size="sm" variant="outline">
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </Button>
                    )}
                    {scan.status === 'completed' && (
                      <Button size="sm" variant="outline">
                        View Results
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
