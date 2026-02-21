import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Globe, Server, Cloud, Database, Code, MoreVertical, Trash2, Edit } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import StatusBadge from '@/components/ui/status-badge';
import { cn } from '@/lib/utils';
import db from '@/lib/shared/kliv-database.js';
import { useToast } from '@/hooks/use-toast';

interface Asset {
  _row_id: number;
  name: string;
  type: string;
  target: string;
  status: string;
  risk_score: number;
  last_scan: string;
  open_vulnerabilities: number;
  tags: string;
}

const assetTypeIcons: Record<string, typeof Globe> = {
  website: Globe,
  server: Server,
  cloud: Cloud,
  database: Database,
  api: Code,
};

export default function Assets() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newAsset, setNewAsset] = useState({ name: '', type: 'website', target: '', tags: '' });
  const { toast } = useToast();

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    try {
      const data = await db.query('assets');
      setAssets(data);
    } catch (error) {
      console.log('Error loading assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAsset = async () => {
    if (!newAsset.name || !newAsset.target) {
      toast({ title: 'Error', description: 'Please fill in all required fields', variant: 'destructive' });
      return;
    }

    try {
      await db.insert('assets', {
        name: newAsset.name,
        type: newAsset.type,
        target: newAsset.target,
        status: 'active',
        risk_score: 0,
        last_scan: null,
        open_vulnerabilities: 0,
        tags: newAsset.tags
      });
      
      toast({ title: 'Success', description: 'Asset added successfully' });
      setDialogOpen(false);
      setNewAsset({ name: '', type: 'website', target: '', tags: '' });
      loadAssets();
    } catch (error) {
      console.log('Error adding asset:', error);
      toast({ title: 'Error', description: 'Failed to add asset', variant: 'destructive' });
    }
  };

  const handleDeleteAsset = async (id: number) => {
    try {
      await db.delete('assets', { _row_id: `eq.${id}` });
      toast({ title: 'Success', description: 'Asset deleted' });
      loadAssets();
    } catch (error) {
      console.log('Error deleting asset:', error);
    }
  };

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.target.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || asset.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getRiskColor = (score: number) => {
    if (score >= 70) return 'text-red-400';
    if (score >= 50) return 'text-orange-400';
    if (score >= 30) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="min-h-screen">
      <Header title="Assets" subtitle="Manage and monitor your digital assets" />
      
      <div className="p-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-40 bg-secondary border-border">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="website">Websites</SelectItem>
              <SelectItem value="server">Servers</SelectItem>
              <SelectItem value="cloud">Cloud</SelectItem>
              <SelectItem value="database">Databases</SelectItem>
              <SelectItem value="api">APIs</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Asset
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Add New Asset</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Asset Name</Label>
                  <Input
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                    placeholder="e.g., Main Website"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label>Type</Label>
                  <Select value={newAsset.type} onValueChange={(v) => setNewAsset({ ...newAsset, type: v })}>
                    <SelectTrigger className="mt-1 bg-secondary border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="website">Website</SelectItem>
                      <SelectItem value="server">Server</SelectItem>
                      <SelectItem value="cloud">Cloud Asset</SelectItem>
                      <SelectItem value="database">Database</SelectItem>
                      <SelectItem value="api">API</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Target (Domain/IP)</Label>
                  <Input
                    value={newAsset.target}
                    onChange={(e) => setNewAsset({ ...newAsset, target: e.target.value })}
                    placeholder="e.g., example.com or 192.168.1.1"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label>Tags (comma-separated)</Label>
                  <Input
                    value={newAsset.tags}
                    onChange={(e) => setNewAsset({ ...newAsset, tags: e.target.value })}
                    placeholder="e.g., production, critical"
                    className="mt-1 bg-secondary border-border"
                  />
                </div>
                <Button onClick={handleAddAsset} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600">
                  Add Asset
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Assets Table */}
        <div className="glass-card rounded-xl overflow-hidden gradient-border">
          <div className="table-container">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Asset</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Target</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Risk Score</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Vulnerabilities</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Scan</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-muted-foreground">
                      {loading ? 'Loading assets...' : 'No assets found. Add your first asset to get started.'}
                    </td>
                  </tr>
                ) : (
                  filteredAssets.map((asset) => {
                    const Icon = assetTypeIcons[asset.type] || Globe;
                    return (
                      <tr key={asset._row_id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-secondary/50 text-cyan-400">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-medium">{asset.name}</p>
                              <p className="text-xs text-muted-foreground capitalize">{asset.type}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <code className="text-sm font-mono text-cyan-400">{asset.target}</code>
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={asset.status as 'active' | 'inactive'} />
                        </td>
                        <td className="py-3 px-4">
                          <span className={cn("font-semibold", getRiskColor(asset.risk_score))}>
                            {asset.risk_score}%
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={asset.open_vulnerabilities > 0 ? 'text-orange-400' : 'text-green-400'}>
                            {asset.open_vulnerabilities}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {asset.last_scan || 'Never'}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-card border-border">
                              <DropdownMenuItem className="cursor-pointer">
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="cursor-pointer text-red-400"
                                onClick={() => handleDeleteAsset(asset._row_id)}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
