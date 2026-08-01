export interface VideoItem {
  id: string;
  title: string;
  speaker: string;
  duration: string;
  category: "Documental Histórico" | "Testimonio Personal" | "Conferencia Teológica" | "Investigación Médica / ECM";
  youtubeId: string; // Valid YouTube video ID for responsive embed player
  summary: string;
  keyTopics: string[];
  historicalContext: string;
}

export const VIDEOS_DATA: VideoItem[] = [
  {
    id: "christine-watkins-aviso",
    title: "El Gran Aviso: La Iluminación de las Conciencias",
    speaker: "Christine Watkins (Autora e Investigadora)",
    duration: "45 min",
    category: "Conferencia Teológica",
    youtubeId: "2XyN89L6zT4", // Illustrative curated video ID
    summary: "Conferencia magistral basada en el libro best-seller 'El Aviso' (The Warning). Christine Watkins presenta testimonios impactantes verificados de personas que experimentaron la iluminación de conciencia previa y examina las profecías de santos y místicos de la Iglesia.",
    keyTopics: ["Testimonios de ECM", "Profecías de Garabandal", "Consecuencias morales", "Preparación en gracia"],
    historicalContext: "Documental y conferencia grabados y distribuidos internacionalmente antes de la llegada de los acontecimientos mundiales contemporáneos."
  },
  {
    id: "garabandal-documental-oficial",
    title: "Garabandal: Solo Dios lo Sabe (Documental de Apariciones)",
    speaker: "Mater Spei & Testigos de Garabandal",
    duration: "1h 36m",
    category: "Documental Histórico",
    youtubeId: "vB-W3uQJ01g",
    summary: "Documental de investigación sobre las sombras y luces de San Sebastián de Garabandal (1961-1965). Incluye las entrevistas originales a Mari Loli y Conchita donde profetizan con exactitud el fenómeno de la detención del tiempo mundial y el choque de astros.",
    keyTopics: ["Extasis médicos de 1961", "Entrevista a Mari Loli sobre el Aviso", "Carta de San Pío de Pietrelcina", "El Gran Milagro"],
    historicalContext: "Material grabado con testimonios directos de los médicos y aldeanos de Cantabria que presenciaron los fenómenos sobrehumanos en vivo."
  },
  {
    id: "marino-restrepo-ecm",
    title: "De la Oscuridad a la Luz: Testimonio de un Juicio Particular",
    speaker: "Marino Restrepo (Fundador de Peregrinos del Amor)",
    duration: "1h 12m",
    category: "Testimonio Personal",
    youtubeId: "8kY1c7N0g_Y",
    summary: "Marino Restrepo narra su experiencia tras ser secuestrado en la selva colombiana en 1997, donde vivió una iluminación de conciencia y un juicio particular ante Jesús. Experimentó el dolor cósmico de cada pecado cometido y la majestad de la misericordia divina.",
    keyTopics: ["Life Review en la selva", "Consecuencia del pecado oculto", "Retorno al estado de gracia", "Conversión radical"],
    historicalContext: "Testimonio impartido en más de 120 países con la bendición de obispos y sacerdotes católicos desde finales de los años 90."
  },
  {
    id: "santa-faustina-misericordia-doc",
    title: "La Gran Señal en los Cielos: Santa Faustina Kowalska",
    speaker: "Padre Chris Alar, MIC (Mariano de la Inmaculada)",
    duration: "38 min",
    category: "Conferencia Teológica",
    youtubeId: "k5F4E9wZ2M0",
    summary: "Exégesis profunda sobre el Diario de Santa Faustina Kowalska y la visión del numeral 83. El Padre Chris Alar explica cómo la Divina Misericordia prepara al mundo previo al día de la Justicia mediante una luz cósmica visible a todo el planeta.",
    keyTopics: ["Diario Num. 83", "La Cruz de Luz en el firmamento", "Misericordia vs. Justicia", "La Fiesta de la Misericordia"],
    historicalContext: "Exposición teológica con Imprimatur eclesiástico basada en las actas de canonización de San Juan Pablo II."
  },
  {
    id: "dr-sam-parnia-aware-study",
    title: "Evidencia Científica del Juicio Panorámico de Vida (AWARE Project)",
    speaker: "Dr. Sam Parnia (Director de Investigación de Reanimación, NYU)",
    duration: "28 min",
    category: "Investigación Médica / ECM",
    youtubeId: "H2I5cW1X0b4",
    summary: "Presentación clínica de los resultados del estudio AWARE sobre pacientes revividos clínicamente. Demuestra científicamente cómo la conciencia humana experimenta una revisión hiperlúcida y detallada de todas sus interacciones morales pasadas.",
    keyTopics: ["Paro cardíaco y electroencefalograma", "Lucidez paradójica", "Panorámica de vida 360°", "Física de la conciencia"],
    historicalContext: "Presentado en la reunión científica de la American Heart Association (AHA) y publicado en la revista médica Resuscitation."
  },
  {
    id: "gloria-polo-video",
    title: "Herida por un Rayo: Mi Iluminación de Conciencia en el Juicio Particular",
    speaker: "Dra. Gloria Polo (Odontóloga y Testigo)",
    duration: "1h 05m",
    category: "Testimonio Personal",
    youtubeId: "5y3yZ0_sZcE",
    summary: "Testimonio dramático de la Dra. Gloria Polo tras sobrevivir al impacto directo de un rayo en 1995. Relata en detalle cómo vivió la Iluminación de Conciencia, vio el libro de sus obras y sintió el dolor que causó a Dios y al prójimo antes de recibir una segunda oportunidad de vida.",
    keyTopics: ["Impacto de Rayo en Bogotá", "Libro de la Vida", "Restauración de Órganos", "Conversión Sincera"],
    historicalContext: "Testimonio grabado en video y traducido a más de 20 idiomas con más de 30 años de difusión previa a los eventos actuales."
  },
  {
    id: "elizabeth-kindelmann-llama-de-amor",
    title: "Las 6 Semanas de Tregua y la Ceguera de Satanás",
    speaker: "Movimiento Internacional Llama de Amor",
    duration: "42 min",
    category: "Documental Histórico",
    youtubeId: "M_X8K1q4Dq8",
    summary: "Análisis documental de las revelaciones concedidas a Elizabeth Kindelmann en Hungría (1961-1985). Detalla la efusión de la Llama de Amor que cegará a Satanás durante la ventana de gracia posterior al evento cósmico.",
    keyTopics: ["Diario de Hungría", "Aprobación del Cardenal Erdő", "Período de ceguera del demonio", "La gran efusión del Espíritu"],
    historicalContext: "Movimiento de oración aprobado oficialmente por la Santa Sede y promovido por múltiples obispos de Europa y América Latina."
  }
];
