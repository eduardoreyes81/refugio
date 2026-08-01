import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { TITLE, SUBTITLE, SECTIONS, PRECURSORS, CHRONOLOGY, COMPARATIVE_MATRIX } from "./src/data/studyData.ts";
import { WITNESSES } from "./src/data/witnessesData.ts";
import { TEN_COMMANDMENTS, CONFESSION_STEPS, SACRAMENTAL_PRAYERS } from "./src/data/confessionData.ts";
import { GRACE_PERIOD_RULES, POST_AVISO_FAQS, HOME_BLESSING_GUIDE } from "./src/data/refugeKitData.ts";
import { VIDEOS_DATA } from "./src/data/videosData.ts";

import fs from "fs";

// Initialize the Google GenAI Client with appropriate agent header for telemetry
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

// Persistent or baseline Counter Storage
const COUNTER_FILE = path.join(process.cwd(), "visitor_counter.json");
let totalVisits = 1420; // Default baseline counter
let activeOnline = Math.floor(Math.random() * 12) + 14; // Simulated active live online count (14-25)

try {
  if (fs.existsSync(COUNTER_FILE)) {
    const raw = fs.readFileSync(COUNTER_FILE, "utf-8");
    const data = JSON.parse(raw);
    if (data.totalVisits) totalVisits = data.totalVisits;
  } else {
    fs.writeFileSync(COUNTER_FILE, JSON.stringify({ totalVisits }), "utf-8");
  }
} catch (e) {
  console.log("Using in-memory counter backup:", e);
}

function saveCounter() {
  try {
    fs.writeFileSync(COUNTER_FILE, JSON.stringify({ totalVisits }), "utf-8");
  } catch (e) {
    console.error("Error saving visitor counter:", e);
  }
}

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API Route: Grounded Q&A Assistant
  app.post("/api/ask", async (req: Request, res: Response) => {
    try {
      const { question, history } = req.body;

      if (!question || typeof question !== "string") {
        res.status(400).json({ error: "Se requiere una pregunta válida en formato texto." });
        return;
      }

      if (!ai) {
        res.status(503).json({
          error: "El servicio de IA no está configurado aún. Por favor, asegúrate de configurar GEMINI_API_KEY en la sección de Secrets."
        });
        return;
      }

      // Construct a dense background context representing the entire study paper + refuge portal
      const studyContext = `
DOCUMENTO DE REFERENCIA - EL ARCA DIGITAL Y REFUGIO DE INFORMACIÓN:
Título: ${TITLE}
Subtítulo: ${SUBTITLE}

SECCIONES DETALLADAS DEL ESTUDIO COMPARATIVO:
${SECTIONS.map(s => `--- ${s.title} (${s.subtitle || ''}) ---\n${s.content.join("\n")}`).join("\n\n")}

HITOS PRECURSORES DE ADVERTENCIA (SEÑALES DETONANTES):
${PRECURSORS.map(p => `${p.step}. ${p.title} (Fuente: ${p.source}): ${p.description}`).join("\n")}

CRONOLOGÍA DE HITOS ESCATOLÓGICOS (CUMPLIDOS Y PENDIENTES):
${CHRONOLOGY.map(h => `- [${h.status}] ${h.title} (Místico: ${h.source}, Soporte: ${h.support}): ${h.description}`).join("\n")}

MATRIZ COMPARATIVA INTERRELIGIOSA DE LA PURIFICACIÓN MENTAL:
${COMPARATIVE_MATRIX.map(c => `- Tradición: ${c.tradition}\n  * Mecanismo: ${c.mechanism}\n  * Coincidencias: ${c.coincidences}\n  * Diferencias: ${c.differences}\n  * Consecuencia: ${c.consequence}`).join("\n")}

TESTIMONIOS DE NUBE DE TESTIGOS Y VIDENTES QUE HABLARON DEL AVISO PREVIAMENTE:
${WITNESSES.map(w => `- ${w.name} (${w.title}, ${w.era}, Cat: ${w.category}):
  * Cita / Revelación: "${w.quote}"
  * Profecía: ${w.prophecyDetails}
  * Argumento de Veracidad: ${w.veracityArgument}`).join("\n")}

GUÍA DE PREPARACIÓN SACRAMENTAL Y CONFESIÓN DE LA IGLESIA:
* Pasos: ${CONFESSION_STEPS.map(cs => `${cs.title}: ${cs.description}`).join(" | ")}
* Mandamientos y Examen de Conciencia:
${TEN_COMMANDMENTS.map(tc => `- ${tc.title} (${tc.commandmentText}): Preguntas: ${tc.examinationQuestions.join(" ") }`).join("\n")}

KIT DE EMERGENCIA ESPIRITUAL Y PREGUNTAS FRECUENTES POS-AVISO:
* Reglas de Tregua de 6 Semanas: ${GRACE_PERIOD_RULES.map(g => `Paso ${g.stepNumber}: ${g.title} -> ${g.action}`).join(" | ")}
* Preguntas Frecuentes Pos-Aviso:
${POST_AVISO_FAQS.map(f => `P: ${f.question}\nR: ${f.answer}`).join("\n")}

ARCHIVO DE VÍDEOS Y DOCUMENTALES GRABADOS ANTES DEL AVISO:
${VIDEOS_DATA.map(v => `- ${v.title} (${v.speaker}, ${v.duration}, ${v.category}): ${v.summary} [Temas: ${v.keyTopics.join(", ")}]`).join("\n")}
`;

      const systemInstruction = `Eres el Consultor del Arca Digital y Refugio Espiritual. Eres respetuoso, sabio, consolador, riguroso y objetivo.
Tu única fuente de información autoritativa es el "DOCUMENTO DE REFERENCIA" que se te proporciona a continuación.
Tu tarea es responder a las preguntas del usuario basándote EXCLUSIVAMENTE en la información contenida en dicho documento (estudio comparativo, testimonios de santos/videntes, examen de conciencia para la confesión y kit de emergencia pos-aviso).
- Si la respuesta a la pregunta no se puede deducir directamente del documento de referencia, responde con cortesía que la información proporcionada no abarca esa pregunta, pero resume brevemente qué temas de consuelo, preparación confesional o profecías sí están disponibles.
- Mantén un tono profundamente consolador, pastoral, sereno y científicamente/teológicamente impecable.
- Responde en español de manera fluida y elegante, usando formato Markdown bien estructurado (negritas, listas, saltos de línea) para que sea muy fácil de leer.
- Nunca inventes datos que no figuren en el documento de referencia.
`;

      // Build contents payload including conversational history
      const contents = [];
      
      // Append conversation history if present
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          if (turn.role === "user") {
            contents.push({ role: "user", parts: [{ text: turn.text }] });
          } else if (turn.role === "model") {
            contents.push({ role: "model", parts: [{ text: turn.text }] });
          }
        }
      }

      // Append current question with studyContext appended to guarantee solid grounding
      const finalPrompt = `Pregunta del usuario: "${question}"\n\nResponde estrictamente utilizando los hechos y narrativas del siguiente documento:\n\n${studyContext}`;
      contents.push({ role: "user", parts: [{ text: finalPrompt }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.2, // low temperature for high fidelity grounding
        }
      });

      const responseText = response.text || "No se pudo generar una respuesta.";

      res.json({ answer: responseText });
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      res.status(500).json({ error: "Ocurrió un error al procesar tu consulta: " + (error.message || String(error)) });
    }
  });

  // Verify API Key status route
  app.get("/api/ai-status", (req: Request, res: Response) => {
    res.json({ hasApiKey: !!apiKey });
  });

  // Visitor Counter API Endpoints
  app.get("/api/visit", (req: Request, res: Response) => {
    // Return current visit stats
    res.json({ totalVisits, activeOnline });
  });

  app.post("/api/visit", (req: Request, res: Response) => {
    totalVisits += 1;
    saveCounter();
    res.json({ totalVisits, activeOnline });
  });

  // Vite middleware or production static files serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
