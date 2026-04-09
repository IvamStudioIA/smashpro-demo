"use client";

import { useState } from "react";
import { getFullWeekSchedule, DAYS, TIMES } from "@/data/schedule";
import { courts } from "@/data/courts";
import { COURT_STATE_COLORS } from "@/lib/constants";

const SLOT_TYPE_TO_STATE: Record<string, string> = {
  matchmaking: "matchmaking",
  reserva: "playing",
  clase: "class",
  libre: "free",
  mantenimiento: "maintenance",
};

const SLOT_LABELS: Record<string, string> = {
  matchmaking: "Match IA",
  reserva: "Reserva",
  clase: "Clase",
  libre: "",
  mantenimiento: "Mant.",
};

export default function CalendarioPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);

  const fullSchedule = getFullWeekSchedule();

  const weekLabel =
    weekOffset === 0
      ? "Semana actual"
      : weekOffset === -1
      ? "Semana anterior"
      : "Semana siguiente";

  return (
    <div className="space-y-6">
      {/* Week selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Vista semanal</h2>
          <p className="text-sm text-text-secondary">{weekLabel}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setWeekOffset((p) => p - 1)}
            className="px-3 py-1.5 rounded-lg bg-bg-card border border-border text-text-secondary text-sm hover:text-white transition-colors"
          >
            ← Anterior
          </button>
          <button
            onClick={() => setWeekOffset(0)}
            className="px-3 py-1.5 rounded-lg bg-tecnisur/20 border border-tecnisur/30 text-white text-sm"
          >
            Hoy
          </button>
          <button
            onClick={() => setWeekOffset((p) => p + 1)}
            className="px-3 py-1.5 rounded-lg bg-bg-card border border-border text-text-secondary text-sm hover:text-white transition-colors"
          >
            Siguiente →
          </button>
        </div>
      </div>

      {/* Calendar grid - one table per court */}
      <div className="space-y-6 overflow-x-auto">
        {courts.map((court) => (
          <div key={court.id} className="animate-fade-in-up" style={{ animationDelay: `${(court.id - 1) * 60}ms` }}>
            <h3 className="text-white font-medium text-sm mb-2">{court.name}</h3>
            <div className="grid grid-cols-[60px_repeat(9,1fr)] gap-px bg-border rounded-lg overflow-hidden min-w-[700px]">
              {/* Header row */}
              <div className="bg-bg-primary p-2 text-text-tertiary text-xs" />
              {TIMES.map((time) => (
                <div
                  key={time}
                  className="bg-bg-primary p-2 text-center text-text-tertiary text-xs"
                >
                  {time}
                </div>
              ))}

              {/* Days */}
              {DAYS.map((day) => (
                <>
                  <div
                    key={`${day}-label`}
                    className="bg-bg-primary p-2 text-text-secondary text-xs font-medium flex items-center"
                  >
                    {day}
                  </div>
                  {TIMES.map((time) => {
                    const slot = fullSchedule.find(
                      (s) => s.day === day && s.courtId === court.id && s.time === time
                    );
                    const slotType = slot?.type || "libre";
                    const stateKey = SLOT_TYPE_TO_STATE[slotType] || "free";
                    const colors = COURT_STATE_COLORS[stateKey as keyof typeof COURT_STATE_COLORS];
                    const slotKey = `${court.id}-${day}-${time}`;
                    const isHovered = hoveredSlot === slotKey;

                    return (
                      <div
                        key={slotKey}
                        className="relative p-1.5 text-center cursor-pointer transition-all duration-150"
                        style={{
                          backgroundColor: colors.bg,
                          opacity: isHovered ? 1 : 0.8,
                          transform: isHovered ? "scale(1.05)" : "scale(1)",
                        }}
                        onMouseEnter={() => setHoveredSlot(slotKey)}
                        onMouseLeave={() => setHoveredSlot(null)}
                      >
                        <span className="text-xs" style={{ color: colors.border }}>
                          {SLOT_LABELS[slotType]}
                        </span>

                        {/* Tooltip */}
                        {isHovered && slotType !== "libre" && (
                          <div className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 rounded-lg bg-bg-card border border-border p-2 shadow-xl pointer-events-none">
                            <p className="text-white text-xs font-medium">{court.name} — {time}</p>
                            <p className="text-text-secondary text-xs mt-0.5 capitalize">{slotType}</p>
                            {slot?.coach && (
                              <p className="text-amber-400 text-xs mt-0.5">🎓 {slot.coach}</p>
                            )}
                            {slot?.players && slot.players.length > 0 && (
                              <div className="mt-1">
                                {slot.players.map((p, i) => (
                                  <p key={i} className="text-text-tertiary text-xs">
                                    {p.nombre} {p.apellido}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
