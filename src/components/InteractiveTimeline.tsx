import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PRECURSORS, CHRONOLOGY, PrecursorMilestone, EschatologicalHito } from "../data/studyData.ts";
import { CheckCircle, Clock, Calendar, Shield, Search, Eye, Filter, Sparkles } from "lucide-react";

export default function InteractiveTimeline() {
  const [activeTab, setActiveTab] = useState<"precursors" | "chronology">("precursors");
  const [statusFilter, setStatusFilter] = useState<"todos" | "cumplido" | "pendiente">("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrecursor, setSelectedPrecursor] = useState<PrecursorMilestone | null>(PRECURSORS[0]);
  const [selectedHito, setSelectedHito] = useState<EschatologicalHito | null>(CHRONOLOGY[9]); // default to Dukhan (first pending)

  // Filter precursors
  const filteredPrecursors = PRECURSORS.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter chronology
  const filteredChronology = CHRONOLOGY.filter(h => {
    const matchesSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.support.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === "todos") return matchesSearch;
    if (statusFilter === "cumplido") return matchesSearch && h.status === "Cumplido";
    if (statusFilter === "pendiente") return matchesSearch && h.status === "Pendiente";
    return matchesSearch;
  });

  return (
    <div id="interactive-timeline" className="w-full">
      {/* Header Panel */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              Sucesión Profética y Cronológica
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
              Explorador de Señales y Eventos Escatológicos
            </h3>
            <p className="text-stone-500 text-sm mt-1">
              Sigue la secuencia ordenada de advertencias previas y el despliegue del Aviso místico en la historia.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 self-start md:self-auto">
            <button
              onClick={() => { setActiveTab("precursors"); setSearchQuery(""); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeTab === "precursors"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              1. PRECURSORES E INMEDIATOS
            </button>
            <button
              onClick={() => { setActiveTab("chronology"); setSearchQuery(""); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeTab === "chronology"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              2. CRONOLOGÍA GENERAL
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 pt-6 border-t border-stone-100 w-full">
          {/* Search bar */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder={
                activeTab === "precursors"
                  ? "Buscar precursores (ej. viaje papal, sínodo, cometa)..."
                  : "Buscar hitos (ej. Fátima, Garabandal, milagro)..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-stone-800"
            />
          </div>

          {/* Status filter (only for chronology) */}
          {activeTab === "chronology" && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-stone-400 shrink-0 hidden sm:block" />
              <div className="flex bg-stone-50 border border-stone-200 p-1 rounded-xl w-full sm:w-auto">
                {(["todos", "cumplido", "pendiente"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all w-full sm:w-auto ${
                      statusFilter === filter
                        ? "bg-amber-600 text-white shadow-sm"
                        : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: The Scrollable Timeline List (7/12 cols) */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm max-h-[700px] overflow-y-auto">
          <h4 className="font-serif text-lg font-bold text-stone-900 border-b border-stone-100 pb-3 mb-6 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            {activeTab === "precursors" ? "Secuencia de Detonantes Precursores" : "Línea de Hitos Proféticos"}
          </h4>

          {activeTab === "precursors" ? (
            <div className="relative border-l-2 border-stone-100 ml-4 pl-6 space-y-6">
              {filteredPrecursors.length === 0 ? (
                <p className="text-stone-400 text-sm text-center py-6">No se encontraron señales coincidentes.</p>
              ) : (
                filteredPrecursors.map((p, index) => {
                  const isSelected = selectedPrecursor?.step === p.step;
                  return (
                    <motion.div
                      key={p.step}
                      onClick={() => setSelectedPrecursor(p)}
                      className={`relative cursor-pointer p-4 rounded-xl transition-all border ${
                        isSelected
                          ? "bg-amber-50/50 border-amber-200 shadow-sm"
                          : "bg-stone-50/50 hover:bg-stone-50 border-stone-100 hover:border-stone-200"
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "bg-amber-500 border-amber-100 ring-4 ring-amber-50"
                          : "bg-white border-stone-300"
                      }`} />

                      {/* Content */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-xs text-amber-600 font-bold">
                            Hito Precursor {p.step}
                          </span>
                          <h5 className="font-serif font-bold text-stone-900 mt-0.5">{p.title}</h5>
                          <span className="inline-block text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full mt-1.5 font-mono">
                            {p.source}
                          </span>
                        </div>
                        <Eye className={`w-4 h-4 shrink-0 transition-colors ${isSelected ? "text-amber-600" : "text-stone-400"}`} />
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="relative border-l-2 border-stone-100 ml-4 pl-6 space-y-6">
              {filteredChronology.length === 0 ? (
                <p className="text-stone-400 text-sm text-center py-6">No se encontraron hitos para los filtros seleccionados.</p>
              ) : (
                filteredChronology.map((h, index) => {
                  const isSelected = selectedHito?.title === h.title;
                  const isCompleted = h.status === "Cumplido";

                  return (
                    <motion.div
                      key={h.title}
                      onClick={() => setSelectedHito(h)}
                      className={`relative cursor-pointer p-4 rounded-xl transition-all border ${
                        isSelected
                          ? "bg-amber-50/50 border-amber-200 shadow-sm"
                          : "bg-stone-50/50 hover:bg-stone-50 border-stone-100 hover:border-stone-200"
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? isCompleted ? "bg-emerald-500 border-emerald-100 ring-4 ring-emerald-50" : "bg-amber-500 border-amber-100 ring-4 ring-amber-50"
                          : isCompleted ? "bg-emerald-500 border-white" : "bg-white border-stone-300"
                      }`} />

                      {/* Content */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                              isCompleted
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                : "bg-amber-50 text-amber-700 border border-amber-100 animate-pulse"
                            }`}>
                              {isCompleted ? <CheckCircle className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                              {h.status}
                            </span>
                            <span className="text-stone-400 text-xs font-mono">• {h.support}</span>
                          </div>
                          <h5 className="font-serif font-bold text-stone-900">{h.title}</h5>
                          <p className="text-stone-500 text-xs line-clamp-1 mt-0.5">{h.description}</p>
                        </div>
                        <Eye className={`w-4 h-4 shrink-0 mt-1 transition-colors ${isSelected ? "text-amber-600" : "text-stone-400"}`} />
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Detailed Focused Card Viewer (5/12 cols) */}
        <div className="lg:col-span-5 sticky top-6">
          <AnimatePresence mode="wait">
            {activeTab === "precursors" && selectedPrecursor ? (
              <motion.div
                key={`precursor-${selectedPrecursor.step}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-stone-900 text-stone-100 border border-stone-800 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-4">
                  <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    Detonante Nivel {selectedPrecursor.step}
                  </span>
                  <div className="bg-stone-800 text-stone-300 font-mono text-xs px-2.5 py-1 rounded-full border border-stone-700">
                    Pre-Aviso
                  </div>
                </div>

                <h4 className="font-serif text-2xl font-bold text-white mb-2 leading-tight">
                  {selectedPrecursor.title}
                </h4>

                <div className="bg-stone-800/60 rounded-xl p-3.5 border border-stone-800 my-4">
                  <span className="block text-[10px] text-stone-400 font-mono uppercase tracking-wider">
                    Místico / Revelación Asociada
                  </span>
                  <span className="text-amber-200 text-sm font-serif italic mt-1 block">
                    {selectedPrecursor.source}
                  </span>
                </div>

                <div className="space-y-4 text-stone-300 text-sm leading-relaxed">
                  <p className="border-l-2 border-amber-500/40 pl-4 italic bg-stone-800/20 py-3 rounded-r-xl">
                    "{selectedPrecursor.description}"
                  </p>
                  
                  <div className="pt-4 border-t border-stone-800 text-xs text-stone-400 leading-normal flex items-start gap-2.5 bg-stone-950 p-3 rounded-xl">
                    <Shield className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      Este hito representa una de las señales acumulativas necesarias antes de que la percepción del tiempo lineal cese de forma absoluta en el planeta.
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : activeTab === "chronology" && selectedHito ? (
              <motion.div
                key={`hito-${selectedHito.title}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-stone-900 text-stone-100 border border-stone-800 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-4">
                  <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    {selectedHito.support}
                  </span>
                  
                  <span className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${
                    selectedHito.status === "Cumplido"
                      ? "bg-emerald-950/50 text-emerald-400 border-emerald-900"
                      : "bg-amber-950/50 text-amber-400 border-amber-900 animate-pulse"
                  }`}>
                    {selectedHito.status}
                  </span>
                </div>

                <h4 className="font-serif text-2xl font-bold text-white mb-2 leading-tight">
                  {selectedHito.title}
                </h4>

                <div className="bg-stone-800/60 rounded-xl p-3.5 border border-stone-800 my-4">
                  <span className="block text-[10px] text-stone-400 font-mono uppercase tracking-wider">
                    Místico u Origen
                  </span>
                  <span className="text-amber-200 text-sm font-serif italic mt-1 block">
                    {selectedHito.source}
                  </span>
                </div>

                <div className="space-y-4 text-stone-300 text-sm leading-relaxed">
                  <p className="border-l-2 border-amber-500/40 pl-4 italic bg-stone-800/20 py-3 rounded-r-xl">
                    "{selectedHito.description}"
                  </p>

                  <div className="pt-4 border-t border-stone-800 text-xs text-stone-400 leading-normal flex items-start gap-2.5 bg-stone-950 p-3 rounded-xl">
                    <Shield className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      {selectedHito.status === "Cumplido" 
                        ? "Este suceso forma parte del corpus histórico documentado que valida la trayectoria profética mística contemporánea."
                        : "Este suceso permanece como un evento por venir dentro de la escatología providencial anunciada por los místicos examinados."}
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-stone-800 rounded-2xl p-6 text-center text-stone-400 shadow-lg border border-stone-700 py-16">
                <p>Selecciona una señal o hito para visualizar sus especificaciones místicas y teológicas detalladas.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
