import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WITNESSES, Witness } from "../data/witnessesData.ts";
import { ShieldCheck, Search, Filter, Quote, Award, Sparkles, BookOpen, CheckCircle, ExternalLink } from "lucide-react";

export default function WitnessesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeWitness, setActiveWitness] = useState<Witness>(WITNESSES[0]);

  const categories = ["Todos", "Santo Canonizado", "Místico Tradicional", "Vidente Contemporáneo", "Fenomenología / ECM"];

  const filteredWitnesses = WITNESSES.filter((w) => {
    const matchesCategory = selectedCategory === "Todos" || w.category === selectedCategory;
    const matchesSearch =
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.prophecyDetails.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="witnesses-section" className="w-full">
      {/* Top Banner Header */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              Evidencia Histórica y Revelación Previa
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
              Nube de Testigos: Quienes Profetizaron el Aviso
            </h3>
            <p className="text-stone-500 text-sm mt-1">
              Prueba irrebatible para la humanidad: Santos canonizados, místicos examinados por la Iglesia e investigaciones médicas que anunciaron la Iluminación de Conciencias <strong className="text-stone-800">décadas y siglos antes</strong> de que ocurriera.
            </p>
          </div>
        </div>

        {/* Filter and Search controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 pt-6 border-t border-stone-100 w-full">
          {/* Search bar */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder="Buscar por santo, vidente, cita o tratado (ej. Faustina, Padre Pío, Garabandal)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-stone-800"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex bg-stone-50 border border-stone-200 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-stone-900 text-white shadow-xs font-bold"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Layout: Left List + Right Focused Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: List of Witnesses (5/12 cols) */}
        <div className="lg:col-span-5 space-y-3 max-h-[650px] overflow-y-auto pr-1">
          {filteredWitnesses.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center text-stone-400">
              <p className="font-serif text-sm font-bold text-stone-600">No hay testigos que coincidan</p>
              <p className="text-xs text-stone-400 mt-1">Ajusta los filtros de búsqueda.</p>
            </div>
          ) : (
            filteredWitnesses.map((w) => {
              const isSelected = activeWitness.id === w.id;
              return (
                <div
                  key={w.id}
                  onClick={() => setActiveWitness(w)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "bg-stone-900 text-white border-stone-900 shadow-md translate-x-1"
                      : "bg-white text-stone-800 border-stone-200 hover:border-amber-300 hover:bg-stone-50 shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${
                      isSelected ? "bg-amber-500 text-stone-950" : "bg-amber-50 text-amber-800 border border-amber-100"
                    }`}>
                      {w.category}
                    </span>
                    <span className={`text-[10px] font-mono ${isSelected ? "text-stone-400" : "text-stone-400"}`}>
                      {w.era}
                    </span>
                  </div>

                  <h4 className={`font-serif text-base font-bold mt-2 ${isSelected ? "text-white" : "text-stone-900"}`}>
                    {w.name}
                  </h4>
                  <p className={`text-xs ${isSelected ? "text-stone-300" : "text-stone-500"}`}>
                    {w.title}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Detailed Witness Spotlight (7/12 cols) */}
        <div className="lg:col-span-7 sticky top-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWitness.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {activeWitness.category} • {activeWitness.era}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
                    {activeWitness.name}
                  </h3>
                  <p className="text-stone-500 text-xs font-medium mt-0.5">
                    {activeWitness.title}
                  </p>
                </div>
              </div>

              {/* Quote Block */}
              <div className="bg-amber-50/60 border-l-4 border-amber-500 p-4 rounded-r-xl relative">
                <Quote className="w-8 h-8 text-amber-300/40 absolute right-3 bottom-2 pointer-events-none" />
                <p className="font-serif italic text-stone-900 text-sm md:text-base leading-relaxed">
                  "{activeWitness.quote}"
                </p>
              </div>

              {/* Prophecy Details */}
              <div>
                <h4 className="font-mono text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Profecía y Revelación del Aviso
                </h4>
                <p className="text-stone-800 text-sm leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-150">
                  {activeWitness.prophecyDetails}
                </p>
              </div>

              {/* Veracity Argument */}
              <div>
                <h4 className="font-mono text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Prueba de Origen Divino y Respaldo Institucional
                </h4>
                <p className="text-stone-700 text-xs leading-relaxed bg-emerald-50/40 p-3.5 rounded-xl border border-emerald-100 text-emerald-950">
                  {activeWitness.veracityArgument}
                </p>
              </div>

              {/* Key Works */}
              <div>
                <h4 className="font-mono text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-stone-500" />
                  Obras y Documentos Escritos Conservados
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeWitness.keyWorks.map((kw, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 bg-stone-100 border border-stone-200 text-stone-700 text-xs px-3 py-1 rounded-lg font-mono font-medium"
                    >
                      <CheckCircle className="w-3 h-3 text-amber-600" />
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
