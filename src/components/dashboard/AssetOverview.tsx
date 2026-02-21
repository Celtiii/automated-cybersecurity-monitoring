import { Globe, Server, Cloud, Database, Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface AssetCategory {
  name: string;
  count: number;
  icon: typeof Globe;
  color: string;
  riskScore: number;
}

const defaultCategories: AssetCategory[] = [
  { name: 'Websites', count: 12, icon: Globe, color: 'text-cyan-400', riskScore: 65 },
  { name: 'Servers', count: 8, icon: Server, color: 'text-purple-400', riskScore: 45 },
  { name: 'Cloud Assets', count: 15, icon: Cloud, color: 'text-blue-400', riskScore: 30 },
  { name: 'Databases', count: 5, icon: Database, color: 'text-green-400', riskScore: 55 },
  { name: 'APIs', count: 10, icon: Code, color: 'text-orange-400', riskScore: 40 },
];

interface AssetOverviewProps {
  categories?: AssetCategory[];
}

export default function AssetOverview({ categories = defaultCategories }: AssetOverviewProps) {
  const getRiskColor = (score: number) => {
    if (score >= 70) return 'bg-red-500';
    if (score >= 50) return 'bg-orange-500';
    if (score >= 30) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="glass-card rounded-xl p-5 gradient-border">
      <h3 className="text-lg font-semibold mb-4">Asset Overview</h3>
      <div className="space-y-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.name} className="flex items-center gap-4">
              <div className={cn("p-2 rounded-lg bg-secondary/50", category.color)}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className="text-sm text-muted-foreground">{category.count} assets</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress 
                    value={category.riskScore} 
                    className="h-2 flex-1"
                    indicatorClassName={getRiskColor(category.riskScore)}
                  />
                  <span className="text-xs text-muted-foreground w-8">{category.riskScore}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
