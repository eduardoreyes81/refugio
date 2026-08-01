export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Explicación del Evento" | "Primeros Pasos" | "Familia y Hogar" | "Combate Espiritual";
}

export interface GracePeriodRule {
  stepNumber: number;
  title: string;
  action: string;
  biblicalGrounding: string;
}

export const GRACE_PERIOD_RULES: GracePeriodRule[] = [
  {
    stepNumber: 1,
    title: "Mantener la Calma y el Agradecimiento",
    action: "No caigas en el pánico ni en la desesperación. Reconoce que el dolor o la conmoción experimentada no fue una condena, sino un acto de Amor Absoluto del Padre para salvar tu alma de la perdición eterna.",
    biblicalGrounding: "Salmo 51: 'Un corazón contrito y humillado, oh Dios, no lo desprecias'."
  },
  {
    stepNumber: 2,
    title: "Aprovechar la Tregua Espiritual de 6 Semanas",
    action: "Durante este periodo, la acción tentadora directa de Satanás estará frenada por gracia divina. Es la ventana de libertad perfecta para acudir a la Confesión Sacramental con un sacerdote, reparar ofensas y consagrar tu hogar.",
    biblicalGrounding: "2 Corintios 6, 2: 'En el tiempo favorable te escuché, en el día de salvación te socorrí. ¡Este es el tiempo favorable!'."
  },
  {
    stepNumber: 3,
    title: "Apertura del Hogar como Cenáculo de Paz",
    action: "Reúne a tu familia con mansedumbre, sin reproches ni acusaciones sobre lo que cada uno haya visto en su conciencia. Coloca un Crucifijo y una imagen de la Santísima Virgen en el centro de tu casa.",
    biblicalGrounding: "Josué 24, 15: 'Yo y mi casa serviremos al Señor'."
  },
  {
    stepNumber: 4,
    title: "Oración Diaria del Santo Rosario y la Coronilla",
    action: "Establece el rezo diario del Santo Rosario a la Virgen María y la Coronilla de la Divina Misericordia a las 3:00 PM. Estas oraciones mantendrán la luz de la gracia encendida en tu hogar.",
    biblicalGrounding: "San Mateo 18, 20: 'Donde están dos o tres reunidos en mi nombre, allí estoy yo en medio de ellos'."
  },
  {
    stepNumber: 5,
    title: "Rechazo Absoluto de Engaños y Falsas Explicaciones",
    action: "Surgirán narrativas humanas para intentar explicar el fenómeno como una 'alucinación masiva', 'rayos solares' o 'tecnología holográfica'. Permanece firme: lo que viviste en tu corazón es real y proviene de tu Creador.",
    biblicalGrounding: "San Mateo 24, 24: 'Surgirán falsos profetas que harán grandes señales para engañar, si fuera posible, a los mismos elegidos'."
  }
];

export const POST_AVISO_FAQS: FAQItem[] = [
  {
    id: "faq-que-paso",
    question: "¿Qué fue exactamente lo que acaba de suceder en todo el mundo?",
    category: "Explicación del Evento",
    answer: "Has vivido la 'Iluminación de Conciencia' o 'El Aviso'. Fue una intervención directa y milagrosa de Dios sobre toda la humanidad, donde el tiempo terrestre pareció detenerse y cada persona vio su alma con la Luz de la Verdad Divina. Es la última gran oportunidad de misericordia antes de la purificación de los tiempos."
  },
  {
    id: "faq-por-que-dolió",
    question: "¿Por qué sentí tanto dolor al ver mis acciones?",
    category: "Explicación del Evento",
    answer: "El dolor no fue un castigo punitivo, sino la luz de la santidad de Dios que nos hace experimentar el peso real y la consecuencia de nuestras faltas y desamor hacia el prójimo. Al estar acostumbrados al ruido y a la anestesia moral del mundo, la santidad absoluta produce un impacto conmovedor."
  },
  {
    id: "faq-estoy-condenado",
    question: "Si vi faltas terribles en mi conciencia, ¿estoy condenado?",
    category: "Primeros Pasos",
    answer: "¡De ninguna manera! Si estás leyendo esto y respiras, significa que Dios te ha concedido el regalo del tiempo para arrepentirte. Jesús dijo a Santa Faustina: 'Aunque tus pecados fueran como la grana, mi Misericordia es un océano infinito'. El arrepentimiento sincero y la confesión borran todo pecado."
  },
  {
    id: "faq-que-hago-primero",
    question: "¿Cuál es el primer paso práctico que debo dar hoy mismo?",
    category: "Primeros Pasos",
    answer: "1) Haz una oración de agradecimiento al Creador por no haber dejado que te perdieras. 2) Utiliza nuestra guía de Examen de Conciencia para anotar de manera privada tus faltas. 3) Acude a un templo católico para recibir el Sacramento de la Confesión. 4) Perdona a quienes te hayan ofendido."
  },
  {
    id: "faq-como-ayudo-a-mi-familia",
    question: "¿Cómo debo tratar a mis familiares que están en shock o avergonzados?",
    category: "Familia y Hogar",
    answer: "Con infinita compasión y ternura. Nadie debe señalar ni juzgar los secretos revelados a otros. Abraza a tu familia, invítalos a orar juntos en paz y recuérdales que Dios los ama profundamente y desea su conversión."
  },
  {
    id: "faq-engano-tecnologico",
    question: "¿Por qué los medios o gobiernos intentarán dar explicaciones científicas o tecnológicas?",
    category: "Combate Espiritual",
    answer: "Satanás y la soberbia humana intentarán despojar al evento de su carácter sobrenatural para evitar que las personas se conviertan a Dios. Dirán que fue un pulso magnético, un cometa o tecnología psicológica. Recuerda tu experiencia interior: ningún ser humano puede conocer tus pensamientos más íntimos excepto tu Creador."
  }
];

export const HOME_BLESSING_GUIDE = {
  title: "Guía de Bendición y Consagración del Hogar",
  steps: [
    "1. Limpieza Física y Espiritual: Desecha del hogar cualquier objeto relacionado con esoterismo, amuletos, magia, pornografía o violencia.",
    "2. Entronización del Crucifijo: Coloca un Crucifijo en la entrada principal o en la sala de estar como señal visible de la Señoría de Jesucristo.",
    "3. Agua Bendita e Incienso: Esparce Agua Bendita en las puertas y ventanas pidiendo la protección de la Sangre de Cristo.",
    "4. Oración de Consagración: Reúne a la familia frente a la imagen de Jesús y María y reciten la Oración de Protección del Hogar."
  ],
  homeProtectionPrayer: `Señor Jesucristo, te abrimos las puertas de nuestra casa y de nuestro corazón. Reconocemos tu Soberanía absoluta sobre nuestras vidas. Te pedimos que selles con tu Preciosísima Sangre este hogar, a cada miembro de nuestra familia, nuestras pertenencias, pensamientos y palabras. Derrama sobre nosotros tu Espíritu Santo, ahuyenta a todo espíritu de división, desesperación y engaño, y haz de este hogar un refugio de paz, misericordia y verdad divina. Amén.`
};
