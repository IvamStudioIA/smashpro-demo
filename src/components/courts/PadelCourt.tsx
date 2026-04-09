import { CourtLiveData } from "@/lib/types";
import { COURT_STATE_COLORS, CourtState } from "@/lib/constants";
import { courts } from "@/data/courts";

interface PadelCourtProps {
  data: CourtLiveData;
  delay?: number;
}

const PLAYER_POSITIONS = {
  "top-left": { cx: 60, cy: 55 },
  "top-right": { cx: 140, cy: 55 },
  "bottom-left": { cx: 60, cy: 205 },
  "bottom-right": { cx: 140, cy: 205 },
} as const;

export default function PadelCourt({ data, delay = 0 }: PadelCourtProps) {
  const court = courts.find((c) => c.id === data.courtId);
  const stateColors = COURT_STATE_COLORS[data.state as CourtState];
  const isActive = data.state !== "free";
  const surfaceColor = isActive ? stateColors.bg : "#111827";

  return (
    <div
      className="animate-fade-in-up group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="rounded-xl border bg-gradient-to-br from-bg-card to-bg-secondary p-4 transition-all duration-300 hover:scale-[1.02]"
        style={{
          borderColor: stateColors.border,
          boxShadow: `0 0 20px ${stateColors.glow}, 0 0 40px ${stateColors.glow}`,
        }}
      >
        {/* Court header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold text-sm">{court?.name}</h3>
          <div className="flex items-center gap-2">
            {data.category && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-text-secondary">
                {data.category}
              </span>
            )}
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: stateColors.border + "30", color: stateColors.border }}
            >
              {stateColors.label}
            </span>
          </div>
        </div>

        {/* SVG Court */}
        <svg viewBox="0 0 200 260" className="w-full" style={{ maxHeight: "280px" }}>
          {/* Court outline */}
          <rect
            x="10" y="10" width="180" height="240" rx="4"
            fill="none"
            stroke={stateColors.border}
            strokeWidth="2"
            opacity="0.6"
          />

          {/* Surface */}
          <rect x="14" y="14" width="172" height="232" rx="2" fill={surfaceColor} />

          {/* Grass pattern */}
          {isActive && (
            <g opacity="0.08">
              {Array.from({ length: 23 }, (_, i) => (
                <line
                  key={i}
                  x1="14" y1={24 + i * 10}
                  x2="186" y2={24 + i * 10}
                  stroke="#22c55e"
                  strokeWidth="0.5"
                />
              ))}
            </g>
          )}

          {/* Glass walls */}
          <rect x="10" y="10" width="4" height="240" rx="1" fill={stateColors.border} opacity="0.2" />
          <rect x="186" y="10" width="4" height="240" rx="1" fill={stateColors.border} opacity="0.2" />
          {/* Top wall with door gap */}
          <rect x="10" y="10" width="60" height="4" rx="1" fill={stateColors.border} opacity="0.2" />
          <rect x="130" y="10" width="60" height="4" rx="1" fill={stateColors.border} opacity="0.2" />
          {/* Bottom wall with door gap */}
          <rect x="10" y="246" width="60" height="4" rx="1" fill={stateColors.border} opacity="0.2" />
          <rect x="130" y="246" width="60" height="4" rx="1" fill={stateColors.border} opacity="0.2" />

          {/* Net */}
          <line x1="14" y1="130" x2="186" y2="130" stroke="white" strokeWidth="1.5" opacity="0.6" />
          {/* Net posts */}
          <rect x="10" y="127" width="4" height="6" fill="white" opacity="0.4" rx="1" />
          <rect x="186" y="127" width="4" height="6" fill="white" opacity="0.4" rx="1" />

          {/* Service lines */}
          <line x1="14" y1="75" x2="186" y2="75" stroke="white" strokeWidth="0.8" opacity="0.3" />
          <line x1="14" y1="185" x2="186" y2="185" stroke="white" strokeWidth="0.8" opacity="0.3" />

          {/* Center service lines */}
          <line x1="100" y1="75" x2="100" y2="130" stroke="white" strokeWidth="0.8" opacity="0.3" />
          <line x1="100" y1="130" x2="100" y2="185" stroke="white" strokeWidth="0.8" opacity="0.3" />

          {/* Coach badge */}
          {data.coach && (
            <g>
              <rect x="55" y="118" width="90" height="24" rx="12" fill="#d97706" opacity="0.9" />
              <text x="100" y="134" textAnchor="middle" fill="white" fontSize="9" fontWeight="600">
                🎓 {data.coach}
              </text>
            </g>
          )}

          {/* Players */}
          {data.players.map((player) => {
            const pos = PLAYER_POSITIONS[player.position];
            const isEmpty = player.initials === "?";

            return (
              <g key={player.position}>
                {isEmpty ? (
                  <>
                    <circle
                      cx={pos.cx} cy={pos.cy} r="14"
                      fill="none"
                      stroke="#6b7280"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                      opacity="0.5"
                    />
                    <text
                      x={pos.cx} y={pos.cy + 4}
                      textAnchor="middle"
                      fill="#6b7280"
                      fontSize="14"
                      fontWeight="600"
                    >
                      ?
                    </text>
                  </>
                ) : (
                  <>
                    <circle
                      cx={pos.cx} cy={pos.cy} r="14"
                      fill={stateColors.border}
                      opacity="0.8"
                    />
                    <text
                      x={pos.cx} y={pos.cy + 4}
                      textAnchor="middle"
                      fill="white"
                      fontSize="9"
                      fontWeight="700"
                    >
                      {player.initials}
                    </text>
                    <text
                      x={pos.cx}
                      y={pos.cy + (pos.cy < 130 ? -20 : 28)}
                      textAnchor="middle"
                      fill="#9ca3af"
                      fontSize="7"
                    >
                      {player.name.split(" ")[0]}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Empty state */}
          {data.state === "free" && data.players.length === 0 && (
            <text x="100" y="135" textAnchor="middle" fill="#374151" fontSize="14" fontWeight="500">
              Disponible
            </text>
          )}

          {/* Maintenance state */}
          {data.state === "maintenance" && (
            <text x="100" y="135" textAnchor="middle" fill="#7c3aed" fontSize="12" fontWeight="500">
              🔧 Mantenimiento
            </text>
          )}
        </svg>

        {/* Time & substitute */}
        <div className="mt-3 flex items-center justify-between">
          {data.time && (
            <span className="text-text-tertiary text-xs">{data.time}</span>
          )}
          {data.substitute && (
            <span className="text-xs text-text-secondary">
              Suplente: <span className="text-amber-400">{data.substitute}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
