interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  suffix?: string;
  trend?: string;
  delay?: number;
}

export default function StatCard({ label, value, icon, suffix, trend, delay = 0 }: StatCardProps) {
  return (
    <div
      className="animate-fade-in-up rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-secondary p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-text-tertiary text-sm">{label}</p>
          <p className="text-2xl font-bold text-white mt-1">
            {value}
            {suffix && <span className="text-lg text-text-secondary ml-1">{suffix}</span>}
          </p>
          {trend && (
            <p className="text-green-400 text-xs mt-1">{trend}</p>
          )}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}
