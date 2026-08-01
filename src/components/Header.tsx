import { Sparkles, Book, Compass, Eye, ShieldCheck, Anchor } from "lucide-react";
import { TITLE, SUBTITLE } from "../data/studyData.ts";
import VisitorCounter from "./VisitorCounter.tsx";

export default function Header() {
  return (
    <header className="w-full relative overflow-hidden bg-stone-900 text-stone-100 border-b border-stone-800 py-10 px-6 md:px-12 rounded-3xl shadow-2xl mb-10">
      {/* Decorative vector background lines */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-stone-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Main Container */}
      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-5">
        {/* Top bar with Badge and Visitor Counter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-500/15 border border-amber-500/30 rounded-full text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
            <Anchor className="w-3.5 h-3.5 text-amber-400" />
            El Arca Digital • Refugio Espiritual
          </div>

          <VisitorCounter />
        </div>

        {/* Display Heading */}
        <div className="space-y-2">
          <h1 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {TITLE}
          </h1>
          <h2 className="font-serif text-amber-200/90 italic text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {SUBTITLE} — <span className="text-white not-italic font-sans text-xs">Un refugio de evidencias y guía de confesión preparado para el despertar de la humanidad.</span>
          </h2>
        </div>

        {/* Core Purpose & Warning Callout Banner */}
        <div className="bg-stone-950/80 border-2 border-amber-500/40 p-5 rounded-2xl text-left max-w-3xl mx-auto shadow-xl relative overflow-hidden my-4">
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl shrink-0 mt-0.5 border border-amber-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400 block">
                Propósito Crucial: Rechazo Absoluto de Engaños y Falsas Explicaciones
              </span>
              <p className="text-xs text-stone-200 leading-relaxed font-sans">
                Surgirán narrativas humanas para intentar explicar el fenómeno como una <strong className="text-amber-200 font-semibold">"alucinación masiva"</strong>, <strong className="text-amber-200 font-semibold">"rayos solares"</strong> o <strong className="text-amber-200 font-semibold">"tecnología holográfica"</strong>. Permanece firme: lo que viviste en tu corazón es real y proviene de tu Creador.
              </p>
              <p className="text-[11px] text-stone-400 italic pt-1">
                Por este motivo es vital estudiar esta guía y prepararse espiritualmente para la ventana de gracia.
              </p>
            </div>
          </div>
        </div>

        {/* Informative Grid Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto pt-5 border-t border-stone-800">
          <div className="bg-stone-950/50 border border-stone-850 p-3 rounded-2xl">
            <Book className="w-4 h-4 text-amber-500 mx-auto mb-1" />
            <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-400">Estudio Místico</span>
            <span className="font-serif font-bold text-white text-xs">Aviso e Iluminación</span>
          </div>

          <div className="bg-stone-950/50 border border-stone-850 p-3 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
            <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-400">Nube de Testigos</span>
            <span className="font-serif font-bold text-white text-xs">Santos y Profetas</span>
          </div>

          <div className="bg-stone-950/50 border border-stone-850 p-3 rounded-2xl">
            <Compass className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-400">Formación Sacramental</span>
            <span className="font-serif font-bold text-white text-xs">Examen y Confesión</span>
          </div>

          <div className="bg-stone-950/50 border border-stone-850 p-3 rounded-2xl">
            <Eye className="w-4 h-4 text-sky-400 mx-auto mb-1" />
            <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-400">Kit de Emergencia</span>
            <span className="font-serif font-bold text-white text-xs">Tregua de 6 Semanas</span>
          </div>
        </div>
      </div>
    </header>
  );
}

