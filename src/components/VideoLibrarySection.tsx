import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { VIDEOS_DATA, VideoItem } from "../data/videosData.ts";
import { Play, Search, Film, Clock, User, Tag, Sparkles, X, ExternalLink, ShieldCheck } from "lucide-react";

export default function VideoLibrarySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeVideoModal, setActiveVideoModal] = useState<VideoItem | null>(null);

  const categories = [
    "Todos",
    "Documental Histórico",
    "Testimonio Personal",
    "Conferencia Teológica",
    "Investigación Médica / ECM"
  ];

  const filteredVideos = VIDEOS_DATA.filter((v) => {
    const matchesCategory = selectedCategory === "Todos" || v.category === selectedCategory;
    const matchesSearch =
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.keyTopics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="video-library-section" className="w-full">
      {/* Header Banner */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-amber-600" />
              Archivo Audiovisual e Histórico
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
              Vídeos y Documentales que Anunciaron el Aviso
            </h3>
            <p className="text-stone-500 text-sm mt-1">
              Conferencias, documentales archivados, testimonios en primera persona e investigaciones científicas grabados <strong className="text-stone-800">antes de la llegada del fenómeno</strong>.
            </p>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 pt-6 border-t border-stone-100 w-full">
          {/* Search input */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder="Buscar por orador, título o tema (ej. Christine Watkins, Garabandal, Marino Restrepo)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-stone-800"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex bg-stone-50 border border-stone-200 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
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

      {/* Grid of Video Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.length === 0 ? (
          <div className="col-span-full bg-white border border-stone-200 rounded-2xl p-12 text-center text-stone-400">
            <p className="font-serif text-base font-bold text-stone-600">No se encontraron vídeos</p>
            <p className="text-xs text-stone-400 mt-1">Intenta con otro término de búsqueda o categoría.</p>
          </div>
        ) : (
          filteredVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              {/* Thumbnail preview with play button overlay */}
              <div
                onClick={() => setActiveVideoModal(video)}
                className="relative aspect-video bg-stone-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-stone-950/40 flex items-center justify-center group-hover:bg-stone-950/20 transition-all">
                  <div className="w-12 h-12 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-stone-950 ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 right-2 bg-stone-950/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {video.duration}
                </div>

                <div className="absolute top-2 left-2 bg-stone-900/90 text-amber-400 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-amber-500/20">
                  {video.category}
                </div>
              </div>

              {/* Video Content Summary */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-900 group-hover:text-amber-700 transition-colors leading-snug">
                    {video.title}
                  </h4>
                  <p className="text-xs font-semibold text-stone-500 mt-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    {video.speaker}
                  </p>
                  <p className="text-stone-600 text-xs leading-relaxed mt-2.5 line-clamp-3">
                    {video.summary}
                  </p>
                </div>

                {/* Key Topics tags */}
                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {video.keyTopics.map((topic, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-stone-100 text-stone-600 border border-stone-200 px-2 py-0.5 rounded-md font-mono"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveVideoModal(video)}
                    className="w-full mt-2 bg-stone-900 hover:bg-amber-600 text-white text-xs font-semibold py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Reproducir Vídeo e Información
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Video Modal Player Dialog */}
      <AnimatePresence>
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl space-y-0 relative max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-4 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800 shrink-0">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-amber-400" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                    {activeVideoModal.category}
                  </span>
                </div>
                <button
                  onClick={() => setActiveVideoModal(null)}
                  className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Video Embed */}
              <div className="relative aspect-video bg-black w-full shrink-0">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoModal.youtubeId}?autoplay=1`}
                  title={activeVideoModal.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Modal Details Scrollable Area */}
              <div className="p-6 overflow-y-auto space-y-4 text-stone-800">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    {activeVideoModal.title}
                  </h3>
                  <p className="text-xs font-semibold text-stone-500 mt-1">
                    Orador / Fuente: <strong className="text-stone-800">{activeVideoModal.speaker}</strong> • Duración: {activeVideoModal.duration}
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-4 rounded-xl text-xs leading-relaxed text-stone-700">
                  <strong className="font-mono text-[10px] text-amber-700 uppercase tracking-wider block mb-1">Resumen del Vídeo:</strong>
                  {activeVideoModal.summary}
                </div>

                <div className="bg-amber-50/60 border border-amber-200 p-3.5 rounded-xl text-xs text-amber-950 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-mono text-[10px] text-amber-800 uppercase tracking-wider block mb-0.5">Contexto Histórico del Documento:</strong>
                    {activeVideoModal.historicalContext}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeVideoModal.keyTopics.map((topic, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-stone-100 text-stone-700 border border-stone-200 px-2.5 py-1 rounded-md font-mono"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
