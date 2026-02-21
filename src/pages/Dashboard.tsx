import { useEffect, useState } from 'react';
import { Server, AlertTriangle, Shield, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import Header from '@/components/layout/Header';
import StatCard from '@/components/dashboard/StatCard';
import RiskChart from '@/components/dashboard/RiskChart';
import TrendChart from '@/components/dashboard/TrendChart';
import RecentAlerts from '@/components/dashboard/RecentAlerts';
import AssetOverview from '@/components/dashboard/AssetOverview';
import db from '@/lib/shared/kliv-database.js';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalAssets: 0,
    openVulnerabilities: 0,
    criticalAlerts: 0,
    securityScore: 85
  });
  const [alertCount, setAlertCount] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const assetCount = await db.count('assets');
      const vulnCount = await db.count('vulnerabilities', { status: 'eq.open' });
      const alertsData = await db.query('alerts', { is_read: 'eq.0' });
      
      setStats({
        totalAssets: assetCount,
        openVulnerabilities: vulnCount,
        criticalAlerts: alertsData.filter((a: { severity: string }) => a.severity === 'critical').length,
        securityScore: 85
      });
      setAlertCount(alertsData.length);
    } catch (error) {
      console.log('Error loading dashboard data:', error);
    }
  };

  const riskData = [
    { name: 'Critical', value: 5, color: '#ef4444' },
    { name: 'High', value: 12, color: '#f97316' },
    { name: 'Medium', value: 23, color: '#eab308' },
    { name: 'Low', value: 35, color: '#22c55e' },
  ];

  const trendData = [
    { date: 'Jan', vulnerabilities: 45, resolved: 30 },
    { date: 'Feb', vulnerabilities: 52, resolved: 38 },
    { date: 'Mar', vulnerabilities: 48, resolved: 42 },
    { date: 'Apr', vulnerabilities: 61, resolved: 45 },
    { date: 'May', vulnerabilities: 55, resolved: 50 },
    { date: 'Jun', vulnerabilities: 48, resolved: 52 },
    { date: 'Jul', vulnerabilities: 42, resolved: 55 },
  ];

  const recentAlerts = [
    { id: 1, title: 'SQL Injection Detected', message: 'Potential SQL injection attempt on api.example.com', severity: 'critical' as const, time: '2m ago' },
    { id: 2, title: 'SSL Certificate Expiring', message: 'Certificate for mail.example.com expires in 7 days', severity: 'high' as const, time: '15m ago' },
    { id: 3, title: 'New Port Discovered', message: 'Port 8080 opened on server-01.example.com', severity: 'medium' as const, time: '1h ago' },
    { id: 4, title: 'Outdated Software', message: 'WordPress 5.4 detected on blog.example.com', severity: 'low' as const, time: '2h ago' },
  ];

  return (
    <div className="min-h-screen">
      <Header 
        title="Security Dashboard" 
        subtitle="Overview of your security posture"
        alertCount={alertCount}
      />
      
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Assets"
            value={stats.totalAssets || 50}
            change="+5 this week"
            changeType="positive"
            icon={Server}
            iconColor="text-cyan-400"
            glowColor="glow-cyan"
          />
          <StatCard
            title="Open Vulnerabilities"
            value={stats.openVulnerabilities || 23}
            change="-8 from last week"
            changeType="positive"
            icon={AlertTriangle}
            iconColor="text-orange-400"
          />
          <StatCard
            title="Critical Alerts"
            value={stats.criticalAlerts || 3}
            change="+2 today"
            changeType="negative"
            icon={Shield}
            iconColor="text-red-400"
            glowColor="glow-red"
          />
          <StatCard
            title="Security Score"
            value={`${stats.securityScore}%`}
            change="+3% this month"
            changeType="positive"
            icon={Activity}
            iconColor="text-green-400"
            glowColor="glow-green"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart data={trendData} />
          </div>
          <RiskChart data={riskData} />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentAlerts alerts={recentAlerts} />
          <AssetOverview />
        </div>
      </div>
    </div>
  );
}
