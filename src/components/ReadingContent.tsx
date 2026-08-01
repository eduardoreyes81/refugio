import { useState } from "react";
import { SECTIONS, Section } from "../data/studyData.ts";
import { BookOpen, Search, Type, ZoomIn, ZoomOut, Compass, Sparkles, AlertCircle } from "lucide-react";

export default function ReadingContent() {
  const [activeSectionId, setActiveSectionId] = useState<string>("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg" | "xl">("base");
  const [lineHeight, setLineHeight] = useState<"normal" | "relaxed" | "loose">("relaxed");

  // Filter sections by search or section selection
  const displayedSections = SECTIONS.filter(s => {
    const matchesSection = activeSectionId === "todos" || s.id === activeSectionId;
    
    if (!searchQuery) return matchesSection;

    // If there is a search query, look into Title, Subtitle or Paragraphs
    const textToSearch = `${s.title} ${s.subtitle || ''} ${s.content.join(" ")}`.toLowerCase();
    return matchesSection && textToSearch.includes(searchQuery.toLowerCase());
  });

  // Get font size CSS class
  const getFontSizeClass = () => {
    switch (fontSize) {
      case "sm": return "text-sm";
      case "base": return "text-base";
      case "lg": return "text-lg";
      case "xl": return "text-xl";
    }
  };

  // Get line height CSS class
  const getLineHeightClass = () => {
    switch (lineHeight) {
      case "normal": return "leading-normal";
      case "relaxed": return "leading-relaxed";
      case "loose": return "leading-loose";
    }
  };

  // Helper to highlight matching text in search
  const highlightText = (text: string, search: string) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return (
      <>
        {parts.map((part, index) =>
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={index} className="bg-amber-200/80 text-stone-900 px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div id="reading-content" className="w-full">
      {/* Top Controls Bar */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 mb-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Table of contents mini-selector */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
          <select
            value={activeSectionId}
            onChange={(e) => setActiveSectionId(e.target.value)}
            className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-stone-700 focus:outline-none focus:border-amber-500 w-full md:w-56 cursor-pointer"
          >
            <option value="todos">📖 Mostrar Estudio Completo</option>
            {SECTIONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Real-time search inside text */}
        <div className="relative w-full md:flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
          <input
            type="text"
            placeholder="Buscar palabras o conceptos dentro del texto del estudio..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-stone-800"
          />
        </div>

        {/* Reader customization */}
        <div className="flex items-center gap-4 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-stone-100 w-full md:w-auto justify-end">
          {/* Font size */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-stone-400 font-mono font-bold uppercase tracking-wider mr-1">Tamaño</span>
            <button
              onClick={() => fontSize !== "sm" && setFontSize(fontSize === "xl" ? "lg" : fontSize === "lg" ? "base" : "sm")}
              className="p-1 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-500 hover:text-stone-800 cursor-pointer"
              title="Reducir fuente"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => fontSize !== "xl" && setFontSize(fontSize === "sm" ? "base" : fontSize === "base" ? "lg" : "xl")}
              className="p-1 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-500 hover:text-stone-800 cursor-pointer"
              title="Aumentar fuente"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Line spacing */}
          <div className="flex items-center gap-1.5 border-l border-stone-200 pl-4">
            <span className="text-[10px] text-stone-400 font-mono font-bold uppercase tracking-wider">Interlineado</span>
            <div className="flex bg-stone-50 border border-stone-200 p-0.5 rounded-lg">
              {(["normal", "relaxed", "loose"] as const).map((spacing) => (
                <button
                  key={spacing}
                  onClick={() => setLineHeight(spacing)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase transition-all cursor-pointer ${
                    lineHeight === spacing
                      ? "bg-stone-800 text-white"
                      : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  {spacing === "normal" ? "A" : spacing === "relaxed" ? "A+" : "A++"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Text Container */}
      <div className="space-y-12">
        {displayedSections.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-16 text-center text-stone-400">
            <p className="font-serif text-lg font-bold text-stone-600 mb-1">Ningún texto coincide con la búsqueda</p>
            <p className="text-xs text-stone-400">Intenta buscar un término más amplio o cambia la sección seleccionada.</p>
          </div>
        ) : (
          displayedSections.map((s) => {
            return (
              <article
                key={s.id}
                className="bg-white border border-stone-200 rounded-2xl p-6 md:p-10 shadow-xs hover:shadow-sm transition-shadow fade-in-section"
              >
                {/* Section Header */}
                <header className="border-b border-stone-100 pb-5 mb-8">
                  <span className="font-mono text-xs text-amber-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    Sección de Estudio
                  </span>
                  <h4 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 mt-2">
                    {s.title}
                  </h4>
                  {s.subtitle && (
                    <p className="font-serif text-amber-800 italic text-sm mt-1">
                      {s.subtitle}
                    </p>
                  )}
                </header>

                {/* Section Paragraphs */}
                <div className={`space-y-6 text-stone-800 ${getFontSizeClass()} ${getLineHeightClass()}`}>
                  {s.content.map((paragraph, index) => {
                    // Check if paragraph is a bullet/blockquote item
                    const isBullet = paragraph.startsWith("• ") || paragraph.startsWith("•") || paragraph.startsWith("* ");
                    
                    if (isBullet) {
                      const cleanParagraph = paragraph.substring(1).trim();
                      return (
                        <div
                          key={index}
                          className="bg-stone-50/50 hover:bg-stone-50/80 border-l-3 border-amber-500 p-4 rounded-r-xl transition-colors text-xs font-serif italic my-4 flex items-start gap-2 text-stone-700 shadow-3xs"
                        >
                          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <p className="leading-relaxed">
                            {highlightText(cleanParagraph, searchQuery)}
                          </p>
                        </div>
                      );
                    }

                    return (
                      <p key={index} className="indent-0 md:indent-4 text-justify">
                        {highlightText(paragraph, searchQuery)}
                      </p>
                    );
                  })}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
