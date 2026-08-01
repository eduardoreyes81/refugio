import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONFESSION_STEPS, TEN_COMMANDMENTS, SACRAMENTAL_PRAYERS, CommandmentRule } from "../data/confessionData.ts";
import { ShieldCheck, BookOpen, CheckSquare, Square, Heart, Copy, Check, FileText, Sparkles, HelpCircle, AlertCircle, RefreshCw } from "lucide-react";

export default function ConfessionGuideSection() {
  const [activeTab, setActiveTab] = useState<"pasos" | "examen" | "oraciones">("examen");
  const [activeCommandmentIndex, setActiveCommandmentIndex] = useState<number>(0);
  
  // Checked sins stored in LocalStorage for user privacy
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [confessionNotes, setConfessionNotes] = useState<string>("");
  const [copiedPrayer, setCopiedPrayer] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedChecks = localStorage.getItem("confession_checked_questions");
      if (savedChecks) setCheckedQuestions(JSON.parse(savedChecks));
      
      const savedNotes = localStorage.getItem("confession_private_notes");
      if (savedNotes) setConfessionNotes(savedNotes);
    } catch (e) {
      console.error("Failed loading confession data", e);
    }
  }, []);

  const toggleCheck = (qKey: string) => {
    const updated = { ...checkedQuestions, [qKey]: !checkedQuestions[qKey] };
    setCheckedQuestions(updated);
    try {
      localStorage.setItem("confession_checked_questions", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleNotesChange = (val: string) => {
    setConfessionNotes(val);
    try {
      localStorage.setItem("confession_private_notes", val);
    } catch (e) {
      console.error(e);
    }
  };

  const clearConfessionData = () => {
    if (confirm("¿Deseas borrar las marcas de tu examen de conciencia y notas privadas de confesión de este navegador?")) {
      setCheckedQuestions({});
      setConfessionNotes("");
      localStorage.removeItem("confession_checked_questions");
      localStorage.removeItem("confession_private_notes");
    }
  };

  const copyPrayerToClipboard = (title: string, prayerText: string) => {
    navigator.clipboard.writeText(prayerText);
    setCopiedPrayer(title);
    setTimeout(() => setCopiedPrayer(null), 3000);
  };

  const currentCommandment = TEN_COMMANDMENTS[activeCommandmentIndex];
  const totalCheckedCount = Object.values(checkedQuestions).filter(Boolean).length;

  return (
    <div id="confession-guide-section" className="w-full">
      {/* Top Banner */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              Formación Sacramental e Iniciación de Conversión
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
              Guía para una Buena Confesión Sacramental
            </h3>
            <p className="text-stone-500 text-sm mt-1">
              Preparación pastoral y teológica de la Iglesia para convertir la conmoción de la conciencia en paz del alma mediante el perdón verdadero de Cristo.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 shrink-0 self-start md:self-auto">
            <button
              onClick={() => setActiveTab("examen")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "examen" ? "bg-stone-900 text-white shadow-xs" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
              Examen de Conciencia
            </button>

            <button
              onClick={() => setActiveTab("pasos")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "pasos" ? "bg-stone-900 text-white shadow-xs" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              Los 5 Pasos del Sacramento
            </button>

            <button
              onClick={() => setActiveTab("oraciones")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "oraciones" ? "bg-stone-900 text-white shadow-xs" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-amber-400" />
              Oraciones de Contrición
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Views */}
      <AnimatePresence mode="wait">
        {/* VIEW 1: INTERACTIVE EXAMINATION OF CONSCIENCE */}
        {activeTab === "examen" && (
          <motion.div
            key="examen-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Privacy Guarantee Box */}
            <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 border border-stone-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Privacidad y Sigilo Digital Cuidadoso</h4>
                  <p className="text-stone-300 text-xs">
                    Tus selecciones y notas privadas no viajan a ningún servidor. Quedan guardadas únicamente de forma local en tu navegador para guiar tu confesión presencial con un sacerdote.
                  </p>
                </div>
              </div>

              {totalCheckedCount > 0 && (
                <button
                  onClick={clearConfessionData}
                  className="bg-stone-800 hover:bg-red-900/60 text-stone-300 hover:text-red-200 border border-stone-700 text-xs font-mono px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Limpiar Notas
                </button>
              )}
            </div>

            {/* Main Commandment Explorer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: List of 10 Commandments (4/12 cols) */}
              <div className="lg:col-span-4 space-y-2">
                <span className="block font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                  Selecciona el Mandamiento a revisar:
                </span>
                {TEN_COMMANDMENTS.map((c, idx) => {
                  const isSelected = activeCommandmentIndex === idx;
                  return (
                    <button
                      key={c.number}
                      onClick={() => setActiveCommandmentIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? "bg-amber-500 text-stone-950 font-bold border-amber-600 shadow-sm"
                          : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      <span className="font-serif text-sm">{c.title}</span>
                      <span className={`font-mono text-[10px] px-2 py-0.5 rounded-md ${isSelected ? "bg-stone-900 text-amber-300" : "bg-stone-100 text-stone-500"}`}>
                        Nº {c.number}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Column: Questions Checklist (5/12 cols) */}
              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="border-b border-stone-100 pb-3">
                  <span className="font-mono text-xs font-bold text-amber-600 uppercase tracking-wider">
                    {currentCommandment.title}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                    "{currentCommandment.commandmentText}"
                  </h4>
                  <p className="text-stone-400 text-xs mt-1 italic">
                    Enfoque: {currentCommandment.biblicalFocus}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {currentCommandment.examinationQuestions.map((q, qIdx) => {
                    const qKey = `cmd_${currentCommandment.number}_q_${qIdx}`;
                    const isChecked = !!checkedQuestions[qKey];

                    return (
                      <div
                        key={qIdx}
                        onClick={() => toggleCheck(qKey)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isChecked
                            ? "bg-amber-50/70 border-amber-300 text-stone-900 shadow-2xs"
                            : "bg-stone-50/60 hover:bg-stone-50 border-stone-150 text-stone-700"
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-amber-600" />
                          ) : (
                            <Square className="w-4 h-4 text-stone-300" />
                          )}
                        </div>
                        <p className="text-xs leading-relaxed font-medium">
                          {q}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Private Notes for Confession (3/12 cols) */}
              <div className="lg:col-span-3 bg-stone-900 text-white border border-stone-800 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-stone-800 pb-3">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <h4 className="font-serif font-bold text-sm">Tu Apunte para la Confesión</h4>
                </div>

                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Anota aquí circunstancias o puntos específicos que quieras recordar al hablar con el sacerdote en el confesionario:
                </p>

                <textarea
                  value={confessionNotes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="Escribe aquí de forma confidencial tus apuntes o recordatorios..."
                  rows={8}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500 transition-all"
                />

                <div className="bg-stone-950/70 p-2.5 rounded-xl border border-stone-850 text-[10px] font-mono text-stone-400">
                  <span className="text-amber-400 font-bold block mb-0.5">Faltas marcadas:</span>
                  <span>{totalCheckedCount} puntos revisados en tu examen.</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: THE 5 STEPS OF SACRAMENTAL CONFESSION */}
        {activeTab === "pasos" && (
          <motion.div
            key="pasos-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-5 gap-4"
          >
            {CONFESSION_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs hover:shadow-sm transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">
                    Paso {step.stepNumber}
                  </span>
                  <h4 className="font-serif text-base font-bold text-stone-900 mt-2 leading-tight">
                    {step.title.split(". ")[1]}
                  </h4>
                  <p className="text-stone-600 text-xs leading-relaxed mt-2">
                    {step.description}
                  </p>
                </div>

                <div className="bg-stone-50 p-3 rounded-xl border border-stone-150 text-[11px] text-stone-500 italic mt-3">
                  <strong className="text-stone-700 not-italic block font-mono text-[9px] uppercase tracking-wider mb-0.5">Gracia interior:</strong>
                  "{step.spiritualMeaning}"
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* VIEW 3: ESSENTIAL PRAYERS FOR CONTRITION */}
        {activeTab === "oraciones" && (
          <motion.div
            key="oraciones-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Act of Contrition */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">Acto de Contrición</h4>
                  <button
                    onClick={() => copyPrayerToClipboard("Acto de Contrición", SACRAMENTAL_PRAYERS.actOfContrition)}
                    className="text-stone-400 hover:text-amber-600 p-1.5 rounded-lg border border-stone-200 transition-colors cursor-pointer"
                    title="Copiar oración"
                  >
                    {copiedPrayer === "Acto de Contrición" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="font-serif italic text-stone-700 text-xs leading-relaxed mt-3 bg-amber-50/40 p-4 rounded-xl border border-amber-100">
                  "{SACRAMENTAL_PRAYERS.actOfContrition}"
                </p>
              </div>
              <span className="text-[10px] text-stone-400 font-mono">Rezar antes de entrar al confesionario o al arrepentirse sinceramente.</span>
            </div>

            {/* St. Michael Prayer */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">Oración a San Miguel Arcángel</h4>
                  <button
                    onClick={() => copyPrayerToClipboard("San Miguel Arcángel", SACRAMENTAL_PRAYERS.stMichaelPrayer)}
                    className="text-stone-400 hover:text-amber-600 p-1.5 rounded-lg border border-stone-200 transition-colors cursor-pointer"
                    title="Copiar oración"
                  >
                    {copiedPrayer === "San Miguel Arcángel" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="font-serif italic text-stone-700 text-xs leading-relaxed mt-3 bg-stone-50 p-4 rounded-xl border border-stone-150">
                  "{SACRAMENTAL_PRAYERS.stMichaelPrayer}"
                </p>
              </div>
              <span className="text-[10px] text-stone-400 font-mono">Para protección espiritual frente a la confusión o la desesperanza.</span>
            </div>

            {/* Consecration to Mary */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">Consagración a la Virgen María</h4>
                  <button
                    onClick={() => copyPrayerToClipboard("Consagración a María", SACRAMENTAL_PRAYERS.consecrationToMary)}
                    className="text-stone-400 hover:text-amber-600 p-1.5 rounded-lg border border-stone-200 transition-colors cursor-pointer"
                    title="Copiar oración"
                  >
                    {copiedPrayer === "Consagración a María" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="font-serif italic text-stone-700 text-xs leading-relaxed mt-3 bg-amber-50/40 p-4 rounded-xl border border-amber-100">
                  "{SACRAMENTAL_PRAYERS.consecrationToMary}"
                </p>
              </div>
              <span className="text-[10px] text-stone-400 font-mono">Ponerse bajo el Manto Inmaculado de la Madre de Misericordia.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
