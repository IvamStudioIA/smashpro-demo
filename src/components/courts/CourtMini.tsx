import { COURT_STATE_COLORS } from "@/lib/constants";
import { MatchPlayer } from "@/lib/types";

interface CourtMiniProps {
  players: MatchPlayer[];
  state?: "playing" | "matchmaking" | "class" | "free";
}

const POSITIONS = [
  { cx: 18, cy: 14 },
  { cx: 42, cy: 14 },
  { cx: 18, cy: 46 },
  { cx: 42, cy: 46 },
];

export default function CourtMini({ players, state = "matchmaking" }: CourtMiniProps) {
  const colors = COURT_STATE_COLORS[state];

  return (
    <svg viewBox="0 0 60 60" className="w-14 h-14 flex-shrink-0">
      {/* Court background */}
      <rect x="2" y="2" width="56" height="56" rx="3" fill={colors.bg} stroke={colors.border} strokeWidth="1" opacity="0.8" />
      {/* Net */}
      <line x1="2" y1="30" x2="58" y2="30" stroke="white" strokeWidth="0.8" opacity="0.4" />
      {/* Players */}
      {players.slice(0, 4).map((player, i) => {
        const pos = POSITIONS[i];
        const isEmpty = !player.nombre || player.id === 0;
        return (
          <g key={i}>
            {isEmpty ? (
              <circle cx={pos.cx} cy={pos.cy} r="6" fill="none" stroke="#6b7280" strokeWidth="0.8" strokeDasharray="2 2" />
            ) : (
              <>
                <circle cx={pos.cx} cy={pos.cy} r="6" fill={colors.border} opacity="0.8" />
                <text x={pos.cx} y={pos.cy + 3} textAnchor="middle" fill="white" fontSize="5" fontWeight="700">
                  {player.nombre[0]}{player.apellido[0]}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
