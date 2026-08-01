import { useState, useEffect } from "react";
import { Users, Eye, Sparkles } from "lucide-react";

export default function VisitorCounter() {
  const [stats, setStats] = useState<{ totalVisits: number; activeOnline: number }>({
    totalVisits: 1420,
    activeOnline: 18,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Record visit on load
    async function recordVisit() {
      try {
        const res = await fetch("/api/visit", { method: "POST" });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error("Error updating visitor counter:", err);
      } finally {
        setLoading(false);
      }
    }

    recordVisit();

    // Periodically refresh stats every 30s
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/visit");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        // ignore background fetch error
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-stone-950/80 border border-amber-500/30 rounded-2xl p-3 px-4 shadow-lg inline-flex flex-wrap items-center justify-between gap-4 text-left max-w-full">
      {/* Live Active Online Indicator */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="font-mono text-xs text-stone-300 font-medium">
          Refugiados en Línea: <strong className="text-white font-bold">{stats.activeOnline}</strong>
        </span>
      </div>

      <div className="h-4 w-px bg-stone-800 hidden sm:block" />

      {/* Cumulative Visitor Counter */}
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4 text-amber-400" />
        <span className="font-mono text-xs text-stone-300 font-medium">
          Total de Visitas Registradas:{" "}
          <strong className="text-amber-300 font-mono text-sm tracking-wide">
            {stats.totalVisits.toLocaleString("es-ES")}
          </strong>
        </span>
      </div>
    </div>
  );
}
