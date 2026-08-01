import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, AlertTriangle, ShieldCheck, CornerDownRight, MessageSquare, HelpCircle, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

const SUGGESTIONS = [
  "¿Cómo se relaciona la revisión de vida en las ECM con el Aviso místico?",
  "¿Qué papel juegan los cometas y la gran Cruz de Luz en el firmamento?",
  "¿Qué diferencia hay entre el Aviso místico y la salida del sol por el oeste en el Islam?",
  "¿Qué es el periodo de tregua de seis semanas y la ceguera de Satanás?",
  "¿Cuál es la profecía de la Estrella Azul de la cosmogonía Hopi?"
];

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check API Key status
  useEffect(() => {
    fetch("/api/ai-status")
      .then((res) => res.json())
      .then((data) => {
        setHasApiKey(data.hasApiKey);
      })
      .catch(() => {
        setHasApiKey(false);
      });
  }, []);

  // Auto-scroll chat to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: "user", text: textToSend.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userMsg.text,
          history: messages, // Send existing history for multi-turn chats
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessages((prev) => [...prev, { role: "model", text: data.answer }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "model", text: `⚠️ **Error de Servidor:** ${data.error || "No se pudo obtener una respuesta."}` }
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: "model", text: `⚠️ **Error de Conexión:** No pudimos contactar con la IA. Asegúrate de que el servidor está encendido.` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Safe renderer for Gemini markdown answers (splits bolding and lists into readable HTML paragraphs)
  const renderMessageContent = (text: string) => {
    return text.split("\n").map((line, i) => {
      let trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-2" />;

      // List bullet
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ") || trimmed.startsWith("• ")) {
        const itemText = trimmed.substring(2);
        return (
          <li key={i} className="ml-4 list-disc text-stone-700 leading-relaxed text-sm mb-1.5">
            {parseBoldText(itemText)}
          </li>
        );
      }

      // Check numbered list (e.g. "1. ")
      const numberedMatch = trimmed.match(/^(\d+)\.\s(.*)/);
      if (numberedMatch) {
        return (
          <li key={i} className="ml-5 list-decimal text-stone-700 leading-relaxed text-sm mb-1.5">
            {parseBoldText(numberedMatch[2])}
          </li>
        );
      }

      // Headers (e.g., "### Heading")
      if (trimmed.startsWith("### ")) {
        return (
          <h5 key={i} className="font-serif font-bold text-stone-900 text-sm mt-3 mb-1 bg-stone-100 px-2.5 py-1 rounded-md border-l-2 border-amber-500 inline-block">
            {trimmed.substring(4)}
          </h5>
        );
      }
      if (trimmed.startsWith("#### ")) {
        return (
          <h6 key={i} className="font-sans font-bold text-stone-800 text-xs mt-2.5 mb-1 uppercase tracking-wide">
            {trimmed.substring(5)}
          </h6>
        );
      }

      return (
        <p key={i} className="text-stone-700 leading-relaxed text-sm mb-2.5">
          {parseBoldText(line)}
        </p>
      );
    });
  };

  const parseBoldText = (text: string) => {
    // Regex matches double asterisks **text**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="text-stone-900 font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div id="ai-assistant" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Suggestions & info panel (4/12 cols) */}
        <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full text-xs font-mono font-semibold self-start uppercase tracking-wider mb-3 inline-block">
              <Sparkles className="w-3.5 h-3.5" />
              Grounded AI Companion
            </div>
            <h3 className="font-serif text-xl font-bold text-stone-900 leading-tight">
              Investigador Escatológico Virtual
            </h3>
            <p className="text-stone-500 text-xs mt-1.5 leading-relaxed">
              Esta inteligencia artificial ha sido configurada exclusivamente con el texto del estudio comparativo de las conciencias. Puedes consultarle dudas teológicas, pedirle comparaciones sistemáticas o profundizar en misiones específicas de los videntes.
            </p>

            {/* Quick Suggestions */}
            <div className="mt-6">
              <span className="block text-[10px] text-stone-400 font-mono font-bold uppercase tracking-wider mb-2.5">
                Consultas sugeridas (clic para enviar)
              </span>
              <div className="space-y-2">
                {SUGGESTIONS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(s)}
                    disabled={isLoading || hasApiKey === false}
                    className="w-full text-left bg-stone-50 hover:bg-amber-50/50 border border-stone-200 hover:border-amber-200 text-stone-700 hover:text-stone-900 text-xs py-2 px-3 rounded-xl transition-all flex items-start gap-2 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CornerDownRight className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    <span>{s}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Key status notifications */}
          <div className="mt-8 pt-4 border-t border-stone-100">
            {hasApiKey === false ? (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span>Falta la Clave de API</span>
                </div>
                <p className="leading-relaxed">
                  Para habilitar las respuestas de la IA, debes configurar una clave <strong>GEMINI_API_KEY</strong> en el panel de <strong>Secrets</strong> de AI Studio (menú desplegable de Ajustes).
                </p>
              </div>
            ) : hasApiKey === true ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-[11px] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>IA Activa:</strong> Modelo Gemini 3.5-flash conectado y anclado al estudio de conciencias.</span>
              </div>
            ) : (
              <div className="h-8 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
              </div>
            )}
          </div>
        </div>

        {/* Right column: Active Chat box (8/12 cols) */}
        <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl shadow-sm flex flex-col h-[560px] overflow-hidden">
          {/* Box Header */}
          <div className="px-6 py-4 border-b border-stone-150 flex items-center gap-3 bg-stone-50">
            <div className="bg-amber-500 text-white p-1.5 rounded-lg">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-stone-900 text-sm">Canal del Consultor de Conciencias</h4>
              <p className="text-[10px] text-stone-400 font-mono">Búsqueda semántica estricta en el paper comparado</p>
            </div>
          </div>

          {/* Conversational Screen */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-stone-50/30">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 py-16">
                <HelpCircle className="w-12 h-12 text-stone-200 mb-2" />
                <p className="font-serif text-base font-bold text-stone-600">Comienza tu Consulta de Estudio</p>
                <p className="text-xs text-stone-400 max-w-xs text-center mt-1">
                  Formula una pregunta o haz clic en cualquiera de las sugerencias laterales para dialogar con la IA sobre el Aviso y la fenomenología.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((m, idx) => {
                  const isUser = m.role === "user";
                  return (
                    <div
                      key={idx}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                          isUser
                            ? "bg-stone-900 text-white rounded-br-none shadow-sm"
                            : "bg-white border border-stone-200 text-stone-800 rounded-bl-none shadow-xs"
                        }`}
                      >
                        {/* Speaker Indicator */}
                        <div className="flex items-center gap-1.5 mb-1.5 text-[9px] font-mono font-bold tracking-wider uppercase">
                          <span className={isUser ? "text-amber-400" : "text-stone-400"}>
                            {isUser ? "Tú (Consultor)" : "Grounded AI Helper"}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="prose prose-sm max-w-none text-xs">
                          {isUser ? <p className="leading-relaxed">{m.text}</p> : renderMessageContent(m.text)}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-stone-200 rounded-2xl rounded-bl-none p-4 max-w-[85%] shadow-xs flex items-center gap-3">
                      <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
                      <span className="text-xs text-stone-400 italic">
                        La IA está escaneando el estudio comparativo...
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Form input controls */}
          <div className="p-4 border-t border-stone-150 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2 items-center"
            >
              <input
                type="text"
                placeholder={
                  hasApiKey === false
                    ? "Por favor configura tu clave API para poder dialogar..."
                    : "Pregunta sobre el Aviso, Fátima, Garabandal, las señales..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading || hasApiKey === false}
                className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading || hasApiKey === false}
                className="bg-stone-900 hover:bg-stone-850 text-white p-2.5 rounded-xl shrink-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 text-amber-400" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
