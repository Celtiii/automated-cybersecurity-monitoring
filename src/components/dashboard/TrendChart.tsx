import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TrendData {
  date: string;
  vulnerabilities: number;
  resolved: number;
}

interface TrendChartProps {
  data: TrendData[];
}

export default function TrendChart({ data }: TrendChartProps) {
  return (
    <div className="glass-card rounded-xl p-5 gradient-border">
      <h3 className="text-lg font-semibold mb-4">Vulnerability Trends</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorVulns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(215 20% 55%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(215 20% 55%)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(222 47% 8%)', 
                border: '1px solid hsl(222 30% 18%)',
                borderRadius: '8px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="vulnerabilities" 
              stroke="#ef4444" 
              fillOpacity={1} 
              fill="url(#colorVulns)" 
              name="Open"
            />
            <Area 
              type="monotone" 
              dataKey="resolved" 
              stroke="#22c55e" 
              fillOpacity={1} 
              fill="url(#colorResolved)" 
              name="Resolved"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
