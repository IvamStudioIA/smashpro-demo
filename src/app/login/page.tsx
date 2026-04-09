"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(26,60,176,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative z-10 w-full max-w-md px-6 animate-fade-in">
        {/* Club logo */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 w-28 h-28 relative">
            <Image
              src="/assets/tecnisur-logo.png"
              alt="Tecnisur Pádel"
              fill
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>
          <h1 className="text-3xl font-bold text-white">Tecnisur Pádel</h1>
          <p className="text-text-secondary mt-1">Tenerife</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-bg-card/80 backdrop-blur-sm p-8 space-y-5">
          <div>
            <label className="block text-sm text-text-secondary mb-2">Email</label>
            <input
              type="email"
              defaultValue="admin@tecnisur.com"
              className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-white text-sm focus:outline-none focus:border-tecnisur transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2">Contraseña</label>
            <input
              type="password"
              defaultValue="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-white text-sm focus:outline-none focus:border-tecnisur transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-tecnisur hover:bg-tecnisur-light text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-tecnisur/30"
          >
            Acceder
          </button>
        </form>

        {/* Powered by SmashPro */}
        <div className="text-center mt-6 flex items-center justify-center gap-2">
          <span className="text-text-tertiary text-xs">Powered by</span>
          <Image
            src="/assets/smashpro-logo.png"
            alt="SmashPro"
            width={90}
            height={24}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
