import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface RiskData {
  name: string;
  value: number;
  color: string;
}

interface RiskChartProps {
  data: RiskData[];
}

export default function RiskChart({ data }: RiskChartProps) {
  return (
    <div className="glass-card rounded-xl p-5 gradient-border">
      <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(222 47% 8%)', 
                border: '1px solid hsl(222 30% 18%)',
                borderRadius: '8px'
              }}
            />
            <Legend 
              verticalAlign="bottom"
              formatter={(value) => <span className="text-muted-foreground text-sm">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
