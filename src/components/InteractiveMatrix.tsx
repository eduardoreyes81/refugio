import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { COMPARATIVE_MATRIX, ComparativeRow } from "../data/studyData.ts";
import { Table, LayoutGrid, Heart, Sparkles, AlertCircle, Compass, HelpCircle } from "lucide-react";

export default function InteractiveMatrix() {
  const [viewMode, setViewMode] = useState<"table" | "cards">("cards");
  const [activeCard, setActiveCard] = useState<number>(0);

  // Decorative custom icons for each tradition
  const getTraditionIcon = (tradition: string) => {
    if (tradition.includes("Católico")) return "✝️";
    if (tradition.includes("Islámica")) return "🌙";
    if (tradition.includes("Hopi")) return "🦅";
    if (tradition.includes("Hinduista")) return "☸️";
    return "🩺";
  };

  const getTraditionBg = (tradition: string) => {
    if (tradition.includes("Católico")) return "from-amber-500/10 to-amber-600/5 border-amber-200/50";
    if (tradition.includes("Islámica")) return "from-emerald-500/10 to-emerald-600/5 border-emerald-200/50";
    if (tradition.includes("Hopi")) return "from-orange-500/10 to-orange-600/5 border-orange-200/50";
    if (tradition.includes("Hinduista")) return "from-purple-500/10 to-purple-600/5 border-purple-200/50";
    return "from-sky-500/10 to-sky-600/5 border-sky-200/50";
  };

  const getTraditionText = (tradition: string) => {
    if (tradition.includes("Católico")) return "text-amber-800 bg-amber-50";
    if (tradition.includes("Islámica")) return "text-emerald-800 bg-emerald-50";
    if (tradition.includes("Hopi")) return "text-orange-800 bg-orange-50";
    if (tradition.includes("Hinduista")) return "text-purple-800 bg-purple-50";
    return "text-sky-800 bg-sky-50";
  };

  return (
    <div id="comparative-matrix" className="w-full">
      {/* Title block */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
            Estudio Comparado Interreligioso
          </span>
          <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
            Matriz Comparativa de Purificación de la Mente
          </h3>
          <p className="text-stone-500 text-sm mt-1">
            Contrasta los mecanismos del despertar moral, los puntos de coincidencia mística y las divergencias fundamentales entre tradiciones espirituales e investigaciones de ECM.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 shrink-0 self-start md:self-auto">
          <button
            onClick={() => setViewMode("cards")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "cards" ? "bg-white text-stone-900 shadow-sm" : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-amber-600" />
            Tarjetas Enfocadas
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "table" ? "bg-white text-stone-900 shadow-sm" : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <Table className="w-3.5 h-3.5 text-amber-600" />
            Tabla Comparativa
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "cards" ? (
          <motion.div
            key="cards-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch"
          >
            {/* Sidebar list of traditions */}
            <div className="md:col-span-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0">
              {COMPARATIVE_MATRIX.map((row, index) => {
                const isActive = activeCard === index;
                const activeClasses = getTraditionText(row.tradition);

                return (
                  <button
                    key={row.tradition}
                    onClick={() => setActiveCard(index)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left text-xs font-semibold tracking-wide transition-all duration-200 shrink-0 md:shrink w-auto md:w-full ${
                      isActive
                        ? `${activeClasses} border-stone-300 shadow-sm`
                        : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50 hover:text-stone-900"
                    }`}
                  >
                    <span className="text-lg">{getTraditionIcon(row.tradition)}</span>
                    <span className="font-serif font-bold text-sm leading-tight">{row.tradition.split(" (")[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Main focused detail card */}
            <div className="md:col-span-8">
              {COMPARATIVE_MATRIX.map((row, index) => {
                if (index !== activeCard) return null;
                const bgGradient = getTraditionBg(row.tradition);

                return (
                  <motion.div
                    key={row.tradition}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`bg-gradient-to-br ${bgGradient} border rounded-2xl p-6 md:p-8 shadow-sm flex flex-col h-full bg-white`}
                  >
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl p-2 bg-white rounded-2xl border border-stone-200/50 shadow-xs">
                        {getTraditionIcon(row.tradition)}
                      </span>
                      <div>
                        <h4 className="font-serif text-xl font-bold text-stone-900">
                          {row.tradition}
                        </h4>
                        <p className="text-stone-500 text-xs mt-0.5">Perspectiva y fenomenología</p>
                      </div>
                    </div>

                    {/* Content segments */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
                      {/* Mechanism */}
                      <div className="bg-white/85 backdrop-blur-sm p-4.5 rounded-xl border border-stone-200/40">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                          <Compass className="w-3.5 h-3.5 text-amber-500" />
                          Mecanismo del Despertar
                        </span>
                        <p className="text-stone-800 text-sm leading-relaxed">{row.mechanism}</p>
                      </div>

                      {/* Coincidences */}
                      <div className="bg-white/85 backdrop-blur-sm p-4.5 rounded-xl border border-stone-200/40">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          Coincidencias con el Aviso
                        </span>
                        <p className="text-stone-800 text-sm leading-relaxed">{row.coincidences}</p>
                      </div>

                      {/* Differences */}
                      <div className="bg-white/85 backdrop-blur-sm p-4.5 rounded-xl border border-stone-200/40">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                          Diferencias Fundamentales
                        </span>
                        <p className="text-stone-800 text-sm leading-relaxed">{row.differences}</p>
                      </div>

                      {/* Consequences */}
                      <div className="bg-white/85 backdrop-blur-sm p-4.5 rounded-xl border border-stone-200/40">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                          <Heart className="w-3.5 h-3.5 text-amber-500" />
                          Consecuencia Espiritual
                        </span>
                        <p className="text-stone-800 text-sm leading-relaxed">{row.consequence}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="table-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 font-mono text-[10px] font-bold uppercase tracking-wider">
                    <th className="px-6 py-4 font-serif text-sm font-bold text-stone-800 capitalize w-1/5">Tradición Espiritual o Ámbito Clínico</th>
                    <th className="px-6 py-4">Mecanismo del Despertar</th>
                    <th className="px-6 py-4">Coincidencias Fenomenológicas</th>
                    <th className="px-6 py-4">Diferencias Fundamentales</th>
                    <th className="px-6 py-4">Consecuencia Espiritual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-150 text-sm text-stone-700 leading-relaxed">
                  {COMPARATIVE_MATRIX.map((row) => (
                    <tr key={row.tradition} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-6 py-5 font-serif font-bold text-stone-900 border-r border-stone-100">
                        <div className="flex items-center gap-2">
                          <span className="text-lg shrink-0">{getTraditionIcon(row.tradition)}</span>
                          <span>{row.tradition}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">{row.mechanism}</td>
                      <td className="px-6 py-5 bg-amber-50/10 font-medium text-stone-800">{row.coincidences}</td>
                      <td className="px-6 py-5 text-stone-600">{row.differences}</td>
                      <td className="px-6 py-5 border-l border-stone-100 font-serif italic text-amber-900 bg-stone-50/20">{row.consequence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
