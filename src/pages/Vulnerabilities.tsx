import { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import SeverityBadge from '@/components/ui/severity-badge';
import StatusBadge from '@/components/ui/status-badge';
import { cn } from '@/lib/utils';
import db from '@/lib/shared/kliv-database.js';

interface Vulnerability {
  _row_id: number;
  asset_id: number;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  cve_id: string;
  status: string;
  discovered_at: string;
  remediation: string;
  affected_component: string;
}

// Demo data for display
const demoVulnerabilities: Vulnerability[] = [
  {
    _row_id: 1,
    asset_id: 1,
    title: 'SQL Injection in Login Form',
    description: 'The login form is vulnerable to SQL injection attacks through the username parameter.',
    severity: 'critical',
    cve_id: 'CVE-2024-1234',
    status: 'open',
    discovered_at: '2024-02-15',
    remediation: 'Use parameterized queries or prepared statements for all database operations.',
    affected_component: 'Authentication Module'
  },
  {
    _row_id: 2,
    asset_id: 1,
    title: 'Cross-Site Scripting (XSS)',
    description: 'Reflected XSS vulnerability found in search functionality.',
    severity: 'high',
    cve_id: 'CVE-2024-5678',
    status: 'open',
    discovered_at: '2024-02-14',
    remediation: 'Implement proper input validation and output encoding.',
    affected_component: 'Search Module'
  },
  {
    _row_id: 3,
    asset_id: 2,
    title: 'Outdated SSL/TLS Version',
    description: 'Server supports TLS 1.0 and 1.1 which are considered insecure.',
    severity: 'medium',
    cve_id: '',
    status: 'open',
    discovered_at: '2024-02-13',
    remediation: 'Disable TLS 1.0 and 1.1, enable TLS 1.2 and 1.3 only.',
    affected_component: 'Web Server'
  },
  {
    _row_id: 4,
    asset_id: 3,
    title: 'Missing Security Headers',
    description: 'The application is missing important security headers like X-Frame-Options.',
    severity: 'low',
    cve_id: '',
    status: 'resolved',
    discovered_at: '2024-02-10',
    remediation: 'Add X-Frame-Options, X-Content-Type-Options, and CSP headers.',
    affected_component: 'HTTP Headers'
  },
];

export default function Vulnerabilities() {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>(demoVulnerabilities);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    loadVulnerabilities();
  }, []);

  const loadVulnerabilities = async () => {
    try {
      const data = await db.query('vulnerabilities');
      if (data.length > 0) {
        setVulnerabilities(data);
      }
    } catch (error) {
      console.log('Using demo data:', error);
    }
  };

  const filteredVulnerabilities = vulnerabilities.filter(vuln => {
    const matchesSearch = vuln.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vuln.cve_id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || vuln.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || vuln.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const stats = {
    total: vulnerabilities.length,
    critical: vulnerabilities.filter(v => v.severity === 'critical').length,
    high: vulnerabilities.filter(v => v.severity === 'high').length,
    medium: vulnerabilities.filter(v => v.severity === 'medium').length,
    low: vulnerabilities.filter(v => v.severity === 'low').length,
  };

  return (
    <div className="min-h-screen">
      <Header title="Vulnerabilities" subtitle="Track and remediate security vulnerabilities" />
      
      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
          <div className="glass-card rounded-xl p-4 text-center">
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Total</p>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border-red-500/20">
            <p className="text-2xl font-bold text-red-400">{stats.critical}</p>
            <p className="text-sm text-muted-foreground">Critical</p>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border-orange-500/20">
            <p className="text-2xl font-bold text-orange-400">{stats.high}</p>
            <p className="text-sm text-muted-foreground">High</p>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border-yellow-500/20">
            <p className="text-2xl font-bold text-yellow-400">{stats.medium}</p>
            <p className="text-sm text-muted-foreground">Medium</p>
          </div>
          <div className="glass-card rounded-xl p-4 text-center border-blue-500/20">
            <p className="text-2xl font-bold text-blue-400">{stats.low}</p>
            <p className="text-sm text-muted-foreground">Low</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search vulnerabilities or CVE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-full sm:w-40 bg-secondary border-border">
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
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40 bg-secondary border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Vulnerabilities List */}
        <div className="space-y-4">
          {filteredVulnerabilities.map((vuln) => (
            <div 
              key={vuln._row_id} 
              className="glass-card rounded-xl overflow-hidden gradient-border"
            >
              <div 
                className="p-4 cursor-pointer hover:bg-secondary/20 transition-colors"
                onClick={() => setExpandedId(expandedId === vuln._row_id ? null : vuln._row_id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <SeverityBadge severity={vuln.severity} />
                      <StatusBadge status={vuln.status as 'open' | 'resolved'} />
                      {vuln.cve_id && (
                        <a 
                          href={`https://nvd.nist.gov/vuln/detail/${vuln.cve_id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <code>{vuln.cve_id}</code>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg">{vuln.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{vuln.description}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="flex-shrink-0">
                    {expandedId === vuln._row_id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </Button>
                </div>
              </div>
              
              {expandedId === vuln._row_id && (
                <div className="px-4 pb-4 pt-2 border-t border-border/50 bg-secondary/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Affected Component</h4>
                      <p className="text-sm">{vuln.affected_component}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Discovered</h4>
                      <p className="text-sm">{vuln.discovered_at}</p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Remediation</h4>
                      <p className="text-sm bg-secondary/30 rounded-lg p-3">{vuln.remediation}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline">Mark as Resolved</Button>
                    <Button size="sm" variant="outline">Add to Report</Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
