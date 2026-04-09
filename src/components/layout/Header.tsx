"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/dashboard": "Pistas en vivo",
  "/dashboard/matchmaking": "Motor de Matchmaking",
  "/dashboard/jugadores": "Jugadores",
  "/dashboard/calendario": "Calendario",
  "/dashboard/metricas": "Métricas",
};

export default function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="h-16 border-b border-border bg-bg-primary/80 backdrop-blur-sm flex items-center justify-between px-6 lg:px-8">
      <div className="flex items-center gap-4 lg:ml-0 ml-12">
        <div className="w-8 h-8 relative flex-shrink-0 lg:hidden">
          <Image
            src="/assets/tecnisur-logo.png"
            alt="Tecnisur"
            fill
            className="object-contain"
          />
        </div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-border">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-text-secondary">En línea</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-tecnisur flex items-center justify-center text-white text-sm font-semibold">
          AD
        </div>
      </div>
    </header>
  );
}
