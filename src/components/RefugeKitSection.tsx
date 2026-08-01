import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GRACE_PERIOD_RULES, POST_AVISO_FAQS, HOME_BLESSING_GUIDE } from "../data/refugeKitData.ts";
import { Shield, Home, HelpCircle, Sparkles, ChevronDown, ChevronUp, Copy, Check, HeartHandshake, Compass, AlertTriangle } from "lucide-react";

export default function RefugeKitSection() {
  const [activeTab, setActiveTab] = useState<"tregua" | "faqs" | "hogar">("tregua");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>("faq-que-paso");
  const [copiedHomePrayer, setCopiedHomePrayer] = useState(false);

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  const copyHomePrayer = () => {
    navigator.clipboard.writeText(HOME_BLESSING_GUIDE.homeProtectionPrayer);
    setCopiedHomePrayer(true);
    setTimeout(() => setCopiedHomePrayer(false), 3000);
  };

  return (
    <div id="refuge-kit-section" className="w-full">
      {/* Top Banner Header */}
      <div className="bg-stone-900 text-stone-100 border border-stone-800 rounded-2xl p-6 mb-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              Kit de Emergencia Espiritual Pos-Aviso
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-2">
              Primeros Auxilios del Alma para el Período de Tregua
            </h3>
            <p className="text-stone-300 text-sm mt-1">
              Manual práctico de contención, paz interior y refugio de verdad para actuar con calma durante las <strong className="text-amber-300">seis semanas y media de tregua de la Llama de Amor</strong>.
            </p>
          </div>

          {/* Sub-tab selectors */}
          <div className="flex bg-stone-950 p-1 rounded-xl border border-stone-800 shrink-0 self-start md:self-auto">
            <button
              onClick={() => setActiveTab("tregua")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "tregua" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-white"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Las 6 Semanas de Tregua
            </button>

            <button
              onClick={() => setActiveTab("faqs")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "faqs" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-white"
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Preguntas Frecuentes
            </button>

            <button
              onClick={() => setActiveTab("hogar")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "hogar" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-white"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Consagración del Hogar
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* VIEW 1: THE 6.5 WEEKS GRACE PERIOD PROTOCOL */}
        {activeTab === "tregua" && (
          <motion.div
            key="tregua-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-900 text-xs flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-serif text-sm block text-amber-950 mb-1">
                  La Ventana de Libertad Espiritual (Revelación de la Llama de Amor)
                </strong>
                <p className="leading-relaxed">
                  Tras el estremecimiento del Aviso, la Divina Misericordia otorgará aproximadamente seis semanas y media de ceguera temporal a Satanás. Durante este periodo, las almas no sentirán los ataques ni la tentación directa del demonio, permitiendo elegir en libertad absoluta el camino del arrepentimiento y de Dios.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GRACE_PERIOD_RULES.map((rule) => (
                <div
                  key={rule.stepNumber}
                  className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">
                      Protocolo {rule.stepNumber}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-stone-900 mt-2 leading-tight">
                      {rule.title}
                    </h4>
                    <p className="text-stone-700 text-xs leading-relaxed mt-2.5">
                      {rule.action}
                    </p>
                  </div>

                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-150 text-[11px] text-stone-500 font-serif italic">
                    {rule.biblicalGrounding}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* VIEW 2: FAQS FOR AWAKENING SOULS */}
        {activeTab === "faqs" && (
          <motion.div
            key="faqs-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 max-w-4xl mx-auto"
          >
            {POST_AVISO_FAQS.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-stone-50/80 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-amber-600 font-bold uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded">
                        {faq.category}
                      </span>
                      <h4 className="font-serif text-base font-bold text-stone-900">
                        {faq.question}
                      </h4>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-stone-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-stone-100 text-stone-700 text-xs leading-relaxed bg-stone-50/40">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}

        {/* VIEW 3: HOME CONSECRATION AND PROTECTION GUIDE */}
        {activeTab === "hogar" && (
          <motion.div
            key="hogar-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Steps (6/12 cols) */}
            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h4 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
                <Home className="w-5 h-5 text-amber-600" />
                {HOME_BLESSING_GUIDE.title}
              </h4>

              <div className="space-y-3">
                {HOME_BLESSING_GUIDE.steps.map((step, idx) => (
                  <div key={idx} className="p-3.5 bg-stone-50 rounded-xl border border-stone-150 text-xs text-stone-800 leading-relaxed font-medium">
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Protection Prayer (6/12 cols) */}
            <div className="lg:col-span-6 bg-stone-900 text-white border border-stone-800 rounded-2xl p-6 md:p-8 shadow-xl space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Oración de Sellamiento del Hogar
                  </span>
                  <button
                    onClick={copyHomePrayer}
                    className="text-stone-400 hover:text-amber-400 p-1.5 rounded-lg border border-stone-800 hover:border-stone-700 transition-colors cursor-pointer"
                    title="Copiar oración de sellamiento"
                  >
                    {copiedHomePrayer ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <p className="font-serif italic text-amber-100 text-xs md:text-sm leading-relaxed mt-4 bg-stone-950 p-5 rounded-2xl border border-stone-850">
                  "{HOME_BLESSING_GUIDE.homeProtectionPrayer}"
                </p>
              </div>

              <div className="text-[11px] text-stone-400 bg-stone-950/60 p-3 rounded-xl border border-stone-850">
                💡 Rezar esta oración reunidos en familia tomando la mano de cada ser querido y rociando agua bendita en los umbrales de la vivienda.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
