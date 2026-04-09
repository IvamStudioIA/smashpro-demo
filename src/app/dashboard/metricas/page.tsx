import StatCard from "@/components/stats/StatCard";
import GoldBox from "@/components/ui/GoldBox";
import { weeklyOccupancy, hourlyOccupancy, metricsData } from "@/data/stats";
import { players } from "@/data/players";

export default function MetricasPage() {
  const alertPlayers = players.filter((p) => p.estado === "alerta_abandono");
  const topPlayers = [...players]
    .sort((a, b) => b.partidosJugados - a.partidosJugados)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pista más activa" value={metricsData.mostActiveCourt} icon="🏆" delay={0} />
        <StatCard label="Hora pico" value={metricsData.peakHour} icon="🔥" delay={80} />
        <StatCard label="Tasa cancelación" value={`${metricsData.cancellationRate}%`} icon="📉" delay={160} />
        <StatCard label="Ocupación media" value={`${metricsData.avgOccupancy}%`} icon="📊" delay={240} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly occupancy chart */}
        <div className="animate-fade-in-up rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-secondary p-6" style={{ animationDelay: "100ms" }}>
          <h3 className="text-white font-semibold mb-4">Ocupación por día</h3>
          <div className="flex items-end justify-between gap-2 h-40">
            {weeklyOccupancy.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-text-tertiary text-xs">{d.percent}%</span>
                <div className="w-full relative" style={{ height: "120px" }}>
                  <div
                    className="absolute bottom-0 w-full rounded-t-md transition-all duration-500"
                    style={{
                      height: `${d.percent}%`,
                      background: d.percent > 80
                        ? "linear-gradient(to top, #059669, #10b981)"
                        : d.percent > 50
                        ? "linear-gradient(to top, #1a3cb0, #2d5be0)"
                        : "linear-gradient(to top, #374151, #4b5563)",
                    }}
                  />
                </div>
                <span className="text-text-secondary text-xs">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly occupancy chart */}
        <div className="animate-fade-in-up rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-secondary p-6" style={{ animationDelay: "200ms" }}>
          <h3 className="text-white font-semibold mb-4">Ocupación por franja</h3>
          <div className="space-y-2">
            {hourlyOccupancy.map((h) => (
              <div key={h.hour} className="flex items-center gap-3">
                <span className="text-text-tertiary text-xs w-12 text-right">{h.hour}</span>
                <div className="flex-1 h-5 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${h.percent}%`,
                      background: h.percent > 80
                        ? "linear-gradient(to right, #059669, #10b981)"
                        : h.percent > 50
                        ? "linear-gradient(to right, #1a3cb0, #2d5be0)"
                        : "linear-gradient(to right, #374151, #4b5563)",
                    }}
                  />
                </div>
                <span className="text-text-secondary text-xs w-8">{h.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Abandonment alert */}
        <GoldBox className="animate-fade-in-up" >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">⚠️</span>
            <h3 className="text-gold font-semibold">Alerta de abandono</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
              {alertPlayers.length} jugadores
            </span>
          </div>
          <p className="text-text-secondary text-sm mb-4">
            Jugadores que llevan 15+ días sin jugar. Actúa antes de perderlos.
          </p>
          <div className="space-y-2">
            {alertPlayers.map((p) => {
              const daysSince = Math.floor(
                (new Date("2026-04-09").getTime() - new Date(p.ultimoPartido).getTime()) /
                  (1000 * 60 * 60 * 24)
              );
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-2 border-b border-gold/10 last:border-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm">
                      {p.nombre} {p.apellido}
                    </span>
                    <span className="text-xs text-text-tertiary">{p.categoria}</span>
                  </div>
                  <span className="text-amber-400 text-xs font-medium">
                    {daysSince} días sin jugar
                  </span>
                </div>
              );
            })}
          </div>
        </GoldBox>

        {/* Top 5 players */}
        <div className="animate-fade-in-up rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-secondary p-6" style={{ animationDelay: "200ms" }}>
          <h3 className="text-white font-semibold mb-4">🏅 Top 5 jugadores más activos</h3>
          <div className="space-y-3">
            {topPlayers.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-lg w-8 text-center">
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}
                </span>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">
                    {p.nombre} {p.apellido}
                  </p>
                  <p className="text-text-tertiary text-xs">{p.categoria}</p>
                </div>
                <span className="text-tecnisur-light font-bold text-sm">
                  {p.partidosJugados} partidos
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
