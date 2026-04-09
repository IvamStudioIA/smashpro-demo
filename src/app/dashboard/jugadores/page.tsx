"use client";

import { useState } from "react";
import { players } from "@/data/players";
import StatusBadge from "@/components/ui/StatusBadge";
import { CATEGORY_COLORS } from "@/lib/constants";
import type { Category, PlayerStatus, Player } from "@/lib/types";

export default function JugadoresPage() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<Category | "all">("all");
  const [filterStatus, setFilterStatus] = useState<PlayerStatus | "all">("all");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const filtered = players.filter((p) => {
    const matchesSearch =
      `${p.nombre} ${p.apellido}`.toLowerCase().includes(search.toLowerCase());
    const matchesCat = filterCat === "all" || p.categoria === filterCat;
    const matchesStatus = filterStatus === "all" || p.estado === filterStatus;
    return matchesSearch && matchesCat && matchesStatus;
  });

  const categories: (Category | "all")[] = ["all", "1ª", "2ª", "3ª", "4ª"];
  const statuses: (PlayerStatus | "all")[] = ["all", "activo", "inactivo", "alerta_abandono"];

  return (
    <div className="space-y-6">
      {/* Search & filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Buscar jugador..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-lg bg-bg-card border border-border text-white text-sm placeholder:text-text-tertiary focus:outline-none focus:border-tecnisur transition-colors"
        />
        <div className="flex gap-2">
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value as Category | "all")}
            className="px-3 py-2.5 rounded-lg bg-bg-card border border-border text-white text-sm focus:outline-none focus:border-tecnisur"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "Categoría" : c}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as PlayerStatus | "all")}
            className="px-3 py-2.5 rounded-lg bg-bg-card border border-border text-white text-sm focus:outline-none focus:border-tecnisur"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "Estado" : s === "alerta_abandono" ? "Alerta" : s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-text-secondary text-sm">{filtered.length} jugadores</p>

      {/* Player grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map((player, i) => {
          const catColors = CATEGORY_COLORS[player.categoria];
          const initials = `${player.nombre[0]}${player.apellido[0]}`;

          return (
            <button
              key={player.id}
              onClick={() => setSelectedPlayer(player)}
              className="animate-fade-in-up text-left rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-secondary p-4 hover:border-border-light transition-all duration-200 hover:scale-[1.01]"
              style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: catColors.bg }}
                >
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">
                    {player.nombre} {player.apellido}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: catColors.bg, color: catColors.text }}
                    >
                      {player.categoria}
                    </span>
                    <StatusBadge status={player.estado} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-white text-sm font-semibold">{player.partidosJugados}</p>
                  <p className="text-text-tertiary text-xs">partidos</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Player detail modal */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSelectedPlayer(null)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-border bg-bg-card p-6 animate-fade-in">
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute top-4 right-4 text-text-tertiary hover:text-white"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3"
                style={{ backgroundColor: CATEGORY_COLORS[selectedPlayer.categoria].bg }}
              >
                {selectedPlayer.nombre[0]}{selectedPlayer.apellido[0]}
              </div>
              <h3 className="text-xl font-bold text-white">
                {selectedPlayer.nombre} {selectedPlayer.apellido}
              </h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: CATEGORY_COLORS[selectedPlayer.categoria].bg,
                    color: CATEGORY_COLORS[selectedPlayer.categoria].text,
                  }}
                >
                  {selectedPlayer.categoria}
                </span>
                <StatusBadge status={selectedPlayer.estado} size="md" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-text-secondary text-sm">Partidos jugados</span>
                <span className="text-white font-medium">{selectedPlayer.partidosJugados}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-text-secondary text-sm">Último partido</span>
                <span className="text-white font-medium">{selectedPlayer.ultimoPartido}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-text-secondary text-sm">Frecuencia</span>
                <span className="text-white font-medium capitalize">{selectedPlayer.frecuencia}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-text-secondary text-sm">Teléfono</span>
                <span className="text-white font-medium">{selectedPlayer.telefono}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-text-secondary text-sm">Email</span>
                <span className="text-white font-medium text-xs">{selectedPlayer.email}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
