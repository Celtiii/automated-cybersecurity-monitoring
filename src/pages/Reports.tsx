import { useState } from 'react';
import { FileText, Download, Calendar, BarChart, PieChart, TrendingUp, Plus } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

interface Report {
  id: number;
  name: string;
  type: string;
  createdAt: string;
  period: string;
  status: 'ready' | 'generating';
  size: string;
}

const demoReports: Report[] = [
  {
    id: 1,
    name: 'Monthly Security Summary',
    type: 'executive',
    createdAt: '2024-02-20',
    period: 'Jan 2024',
    status: 'ready',
    size: '2.4 MB'
  },
  {
    id: 2,
    name: 'Vulnerability Assessment',
    type: 'technical',
    createdAt: '2024-02-18',
    period: 'Feb 1-15, 2024',
    status: 'ready',
    size: '5.1 MB'
  },
  {
    id: 3,
    name: 'Compliance Audit Report',
    type: 'compliance',
    createdAt: '2024-02-15',
    period: 'Q1 2024',
    status: 'ready',
    size: '8.7 MB'
  },
  {
    id: 4,
    name: 'Weekly Scan Report',
    type: 'scan',
    createdAt: '2024-02-21',
    period: 'Feb 14-21, 2024',
    status: 'generating',
    size: '--'
  },
];

const reportTypeConfig: Record<string, { icon: typeof BarChart; color: string }> = {
  executive: { icon: PieChart, color: 'text-purple-400' },
  technical: { icon: BarChart, color: 'text-cyan-400' },
  compliance: { icon: FileText, color: 'text-green-400' },
  scan: { icon: TrendingUp, color: 'text-orange-400' },
};

export default function Reports() {
  const [reports] = useState<Report[]>(demoReports);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newReport, setNewReport] = useState({
    name: '',
    type: 'executive',
    includeVulnerabilities: true,
    includeAssets: true,
    includeAlerts: true,
    includeCharts: true
  });
  const { toast } = useToast();

  const handleGenerateReport = () => {
    toast({ title: 'Report generation started', description: 'You will be notified when ready.' });
    setDialogOpen(false);
    setNewReport({
      name: '',
      type: 'executive',
      includeVulnerabilities: true,
      includeAssets: true,
      includeAlerts: true,
      includeCharts: true
    });
  };

  const handleDownload = (report: Report) => {
    toast({ title: 'Download started', description: `Downloading ${report.name}...` });
  };

  return (
    <div className="min-h-screen">
      <Header title="Reports" subtitle="Generate and download security reports" />
      
      <div className="p-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <button className="glass-card rounded-xl p-4 text-left hover:bg-secondary/30 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                <PieChart className="w-5 h-5 text-purple-400" />
              </div>
              <span className="font-medium">Executive Summary</span>
            </div>
            <p className="text-sm text-muted-foreground">High-level overview for leadership</p>
          </button>
          <button className="glass-card rounded-xl p-4 text-left hover:bg-secondary/30 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                <BarChart className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="font-medium">Technical Report</span>
            </div>
            <p className="text-sm text-muted-foreground">Detailed vulnerability analysis</p>
          </button>
          <button className="glass-card rounded-xl p-4 text-left hover:bg-secondary/30 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                <FileText className="w-5 h-5 text-green-400" />
              </div>
              <span className="font-medium">Compliance Report</span>
            </div>
            <p className="text-sm text-muted-foreground">Regulatory compliance status</p>
          </button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <button className="glass-card rounded-xl p-4 text-left hover:bg-secondary/30 transition-colors group border-dashed border-2 border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-secondary group-hover:bg-secondary/80 transition-colors">
                    <Plus className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <span className="font-medium">Custom Report</span>
                </div>
                <p className="text-sm text-muted-foreground">Create a custom report</p>
              </button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Generate Custom Report</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Report Name</Label>
                  <Input
                    value={newReport.name}
                    onChange={(e) => setNewReport({ ...newReport, name: e.target.value })}
                    placeholder="e.g., Q1 Security Assessment"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label>Report Type</Label>
                  <Select value={newReport.type} onValueChange={(v) => setNewReport({ ...newReport, type: v })}>
                    <SelectTrigger className="mt-1 bg-secondary border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="executive">Executive Summary</SelectItem>
                      <SelectItem value="technical">Technical Report</SelectItem>
                      <SelectItem value="compliance">Compliance Report</SelectItem>
                      <SelectItem value="scan">Scan Results</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-3 block">Include Sections</Label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        checked={newReport.includeVulnerabilities}
                        onCheckedChange={(c) => setNewReport({ ...newReport, includeVulnerabilities: !!c })}
                      />
                      <span className="text-sm">Vulnerabilities</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        checked={newReport.includeAssets}
                        onCheckedChange={(c) => setNewReport({ ...newReport, includeAssets: !!c })}
                      />
                      <span className="text-sm">Assets</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        checked={newReport.includeAlerts}
                        onCheckedChange={(c) => setNewReport({ ...newReport, includeAlerts: !!c })}
                      />
                      <span className="text-sm">Alerts & Notifications</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        checked={newReport.includeCharts}
                        onCheckedChange={(c) => setNewReport({ ...newReport, includeCharts: !!c })}
                      />
                      <span className="text-sm">Charts & Visualizations</span>
                    </label>
                  </div>
                </div>
                <Button onClick={handleGenerateReport} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600">
                  Generate Report
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Reports List */}
        <div className="glass-card rounded-xl overflow-hidden gradient-border">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold">Recent Reports</h3>
          </div>
          <div className="table-container">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Report</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Period</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Created</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Size</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => {
                  const config = reportTypeConfig[report.type] || reportTypeConfig.executive;
                  const Icon = config.icon;
                  return (
                    <tr key={report.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-secondary/50 ${config.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-medium">{report.name}</p>
                            <p className="text-xs text-muted-foreground capitalize">{report.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {report.period}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {report.createdAt}
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {report.size}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {report.status === 'ready' ? (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownload(report)}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        ) : (
                          <span className="text-sm text-muted-foreground flex items-center justify-end gap-2">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            Generating...
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
