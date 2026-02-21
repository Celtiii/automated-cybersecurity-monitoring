import { cn } from '@/lib/utils';

type Status = 'active' | 'inactive' | 'pending' | 'running' | 'completed' | 'failed' | 'open' | 'resolved' | 'dismissed';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusStyles: Record<Status, { bg: string; text: string; dot: string }> = {
  active: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-400' },
  inactive: { bg: 'bg-gray-500/10', text: 'text-gray-400', dot: 'bg-gray-400' },
  pending: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  running: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', dot: 'bg-cyan-400 animate-pulse' },
  completed: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-400' },
  failed: { bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-400' },
  open: { bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-400' },
  resolved: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-400' },
  dismissed: { bg: 'bg-gray-500/10', text: 'text-gray-400', dot: 'bg-gray-400' },
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = statusStyles[status];
  
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium",
      style.bg,
      style.text,
      className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", style.dot)} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
