import StatCard from "@/components/stats/StatCard";
import CourtGrid from "@/components/courts/CourtGrid";
import { dashboardStats } from "@/data/stats";
import { COURT_STATE_COLORS } from "@/lib/constants";

const legend = [
  { key: "playing", ...COURT_STATE_COLORS.playing },
  { key: "matchmaking", ...COURT_STATE_COLORS.matchmaking },
  { key: "class", ...COURT_STATE_COLORS.class },
  { key: "free", ...COURT_STATE_COLORS.free },
  { key: "maintenance", ...COURT_STATE_COLORS.maintenance },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Ocupación hoy"
          value={`${dashboardStats.occupancyToday}%`}
          icon="🏟️"
          trend="+5% vs ayer"
          delay={0}
        />
        <StatCard
          label="Partidos IA semana"
          value={dashboardStats.aiMatchesWeek}
          icon="🤖"
          trend="+12 vs semana pasada"
          delay={80}
        />
        <StatCard
          label="Jugadores activos"
          value={dashboardStats.activePlayers}
          icon="👥"
          trend="de 78 registrados"
          delay={160}
        />
        <StatCard
          label="Ingresos mes"
          value={`${(dashboardStats.monthlyRevenue / 1000).toFixed(1)}k`}
          icon="💰"
          suffix="€"
          trend="+8% vs mes anterior"
          delay={240}
        />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4">
        {legend.map((item) => (
          <div key={item.key} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.border }}
            />
            <span className="text-xs text-text-secondary">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Court grid */}
      <CourtGrid />
    </div>
  );
}
