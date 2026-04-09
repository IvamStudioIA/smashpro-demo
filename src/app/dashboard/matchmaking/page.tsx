"use client";

import { useState } from "react";
import StatCard from "@/components/stats/StatCard";
import CourtMini from "@/components/courts/CourtMini";
import StatusBadge from "@/components/ui/StatusBadge";
import { matches } from "@/data/matches";
import { courts } from "@/data/courts";
import { CATEGORY_COLORS } from "@/lib/constants";

export default function MatchmakingPage() {
  const [generating, setGenerating] = useState(false);
  const [showMatches, setShowMatches] = useState(true);

  const confirmed = matches.filter((m) => m.status === "confirmado").length;
  const pending = matches.filter((m) => m.status === "pendiente").length;
  const incomplete = matches.filter((m) => m.status === "incompleto").length;

  function handleGenerate() {
    setGenerating(true);
    setShowMatches(false);
    setTimeout(() => {
      setGenerating(false);
      setShowMatches(true);
    }, 2000);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Partidos generados por IA</h2>
          <p className="text-sm text-text-secondary">Semana del 6 al 12 de abril</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="px-6 py-2.5 rounded-lg bg-gold text-bg-primary font-semibold text-sm transition-all duration-200 hover:bg-gold-light disabled:opacity-60 animate-pulse-glow"
        >
          {generating ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generando...
            </span>
          ) : (
            "✨ Generar partidos semana"
          )}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Confirmados" value={confirmed} icon="✅" delay={0} />
        <StatCard label="Pendientes" value={pending} icon="⏳" delay={80} />
        <StatCard label="Incompletos" value={incomplete} icon="⚠️" delay={160} />
      </div>

      {/* Match list */}
      {showMatches && (
        <div className="space-y-3">
          {matches.map((match, i) => {
            const court = courts.find((c) => c.id === match.courtId);
            const catColors = CATEGORY_COLORS[match.categoria];

            return (
              <div
                key={match.id}
                className="animate-fade-in-right flex items-center gap-4 rounded-xl border border-border bg-gradient-to-r from-bg-card to-bg-secondary p-4 hover:border-border-light transition-colors"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Mini court */}
                <CourtMini players={match.players} />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-medium text-sm">{court?.name}</span>
                    <span className="text-text-tertiary text-xs">•</span>
                    <span className="text-text-secondary text-xs">{match.date} {match.time}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: catColors.bg, color: catColors.text }}
                    >
                      {match.categoria}
                    </span>
                    <StatusBadge status={match.status} />
                  </div>
                  {/* Player chips */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {match.players.map((p, j) => (
                      <span
                        key={j}
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          p.id === 0
                            ? "border border-dashed border-red-500/50 text-red-400"
                            : p.confirmed
                            ? "bg-tecnisur/20 text-blue-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {p.id === 0 ? "Vacante" : `${p.nombre} ${p.apellido}`}
                      </span>
                    ))}
                    {match.substitute && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-300">
                        🔄 {match.substitute.nombre} {match.substitute.apellido}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
