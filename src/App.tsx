import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header.tsx";
import ReadingContent from "./components/ReadingContent.tsx";
import InteractiveTimeline from "./components/InteractiveTimeline.tsx";
import InteractiveMatrix from "./components/InteractiveMatrix.tsx";
import WitnessesSection from "./components/WitnessesSection.tsx";
import VideoLibrarySection from "./components/VideoLibrarySection.tsx";
import ConfessionGuideSection from "./components/ConfessionGuideSection.tsx";
import RefugeKitSection from "./components/RefugeKitSection.tsx";
import AiAssistant from "./components/AiAssistant.tsx";
import { BookOpen, ShieldCheck, Film, Heart, Compass, Sparkles } from "lucide-react";

type MainTabType = "estudio" | "testigos" | "videos" | "confesion" | "refugio" | "ai";
type EstudioSubTab = "lectura" | "timeline" | "matriz";

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTabType>("estudio");
  const [estudioSubTab, setEstudioSubTab] = useState<EstudioSubTab>("lectura");

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case "estudio":
        return (
          <div className="space-y-8">
            {/* Sub-navigation bar inside Estudio */}
            <div className="flex bg-stone-200/80 p-1 rounded-xl border border-stone-300/60 max-w-xl mx-auto shadow-2xs">
              <button
                onClick={() => setEstudioSubTab("lectura")}
                aria-label="Ver el texto completo del estudio"
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  estudioSubTab === "lectura" ? "bg-white text-stone-900 shadow-xs font-bold" : "text-stone-600 hover:text-stone-950"
                }`}
              >
                Texto del Estudio
              </button>
              <button
                onClick={() => setEstudioSubTab("timeline")}
                aria-label="Ver la cronología interactiva de hitos"
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  estudioSubTab === "timeline" ? "bg-white text-stone-900 shadow-xs font-bold" : "text-stone-600 hover:text-stone-950"
                }`}
              >
                Cronología de Hitos
              </button>
              <button
                onClick={() => setEstudioSubTab("matriz")}
                aria-label="Ver la matriz comparativa interreligiosa"
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  estudioSubTab === "matriz" ? "bg-white text-stone-900 shadow-xs font-bold" : "text-stone-600 hover:text-stone-950"
                }`}
              >
                Matriz Comparativa
              </button>
            </div>

            {/* Sub-tab view */}
            {estudioSubTab === "lectura" && <ReadingContent />}
            {estudioSubTab === "timeline" && <InteractiveTimeline />}
            {estudioSubTab === "matriz" && <InteractiveMatrix />}
          </div>
        );

      case "testigos":
        return <WitnessesSection />;

      case "videos":
        return <VideoLibrarySection />;

      case "confesion":
        return <ConfessionGuideSection />;

      case "refugio":
        return <RefugeKitSection />;

      case "ai":
        return <AiAssistant />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-800 font-sans selection:bg-amber-100 selection:text-amber-900 pb-16">
      {/* Structural layout wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Main Title Banner Header */}
        <Header />

        {/* Top Main Navigation Tabs */}
        <div className="bg-white border border-stone-200 p-1.5 rounded-2xl mb-8 shadow-xs overflow-x-auto w-full no-scrollbar">
          <div className="flex gap-1.5 w-full min-w-[760px] md:min-w-0">
            <button
              onClick={() => setActiveTab("estudio")}
              aria-label="Ver la sección del estudio comparativo teológico"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "estudio"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0 text-amber-500" />
              1. ESTUDIO
            </button>

            <button
              onClick={() => setActiveTab("testigos")}
              aria-label="Ver la nube de testigos y profetas precursores"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "testigos"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0 text-amber-500" />
              2. TESTIGOS
            </button>

            <button
              onClick={() => setActiveTab("videos")}
              aria-label="Ver la sección de vídeos y documentales del aviso"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "videos"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <Film className="w-4 h-4 shrink-0 text-amber-500" />
              3. ARCHIVO EN VÍDEO
            </button>

            <button
              onClick={() => setActiveTab("confesion")}
              aria-label="Ver la guía de formación y confesión sacramental"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "confesion"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <Heart className="w-4 h-4 shrink-0 text-amber-500" />
              4. BUENA CONFESIÓN
            </button>

            <button
              onClick={() => setActiveTab("refugio")}
              aria-label="Ver el kit de emergencia espiritual pos-aviso"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "refugio"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <Compass className="w-4 h-4 shrink-0 text-amber-500" />
              5. KIT DE REFUGIO
            </button>

            <button
              onClick={() => setActiveTab("ai")}
              aria-label="Abrir el consultor asistido por inteligencia artificial"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === "ai"
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:text-stone-950 hover:bg-stone-50"
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
              6. CONSULTOR IA
            </button>
          </div>
        </div>

        {/* Main Display Area */}
        <main className="w-full relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              {renderActiveTabContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Academic Bibliography and Footer */}
        <footer className="mt-16 border-t border-stone-200 pt-10 text-center max-w-4xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left bg-white/60 p-6 rounded-2xl border border-stone-200/55 shadow-3xs">
            {/* Sources & Portals */}
            <div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                Fuentes Teológicas e Históricas
              </span>
              <ul className="space-y-1.5 text-xs text-stone-500 leading-normal">
                <li>• <strong>Diario de Santa Faustina Kowalska</strong>: Apóstol de la Divina Misericordia (Num. 83).</li>
                <li>• <strong>Archivos de Garabandal & Padre Pío</strong>: Cartas y testimonios de 1961 - 1968.</li>
                <li>• <strong>Llama de Amor de Elizabeth Kindelmann</strong>: Revelación sobre las 6.5 semanas de tregua.</li>
                <li>• <strong>Christine Watkins (El Gran Aviso)</strong>: Compendio de investigaciones y testimonios.</li>
              </ul>
            </div>

            {/* Scientific and Phenomenological Validation */}
            <div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                Validación Científica y Fenomenológica
              </span>
              <ul className="space-y-1.5 text-xs text-stone-500 leading-normal">
                <li>• <strong>Dr. Sam Parnia (Estudio AWARE)</strong>: Investigación de lucidez en el paro cardiorrespiratorio.</li>
                <li>• <strong>Dr. Raymond Moody (Life Review, 1975)</strong>: Panorámica de conciencia en reanimación médica.</li>
                <li>• <strong>Marino Restrepo (Peregrinos del Amor)</strong>: Testimonio de iluminación particular.</li>
                <li>• <strong>Profecías Comparadas Hopi y Védicas</strong>: Tradición oral sobre la purificación mundial.</li>
              </ul>
            </div>
          </div>

          <div className="text-stone-400 text-[10px] font-mono uppercase tracking-widest pt-2">
            El Arca Digital • Refugio de Información y Conversión Pos-Aviso © 2026
          </div>
        </footer>
      </div>
    </div>
  );
}
