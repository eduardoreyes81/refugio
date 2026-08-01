export interface CommandmentRule {
  number: number;
  title: string;
  commandmentText: string;
  biblicalFocus: string;
  examinationQuestions: string[];
}

export interface ConfessionStep {
  stepNumber: number;
  title: string;
  description: string;
  spiritualMeaning: string;
}

export const CONFESSION_STEPS: ConfessionStep[] = [
  {
    stepNumber: 1,
    title: "1. Examen de Conciencia",
    description: "Revisar sinceramente con la luz del Espíritu Santo todas las acciones, palabras, pensamientos u omisiones contrarias a la Ley de Dios cometidas desde la última confesión bien hecha.",
    spiritualMeaning: "Aceptar la verdad de nuestras faltas sin justificarlas ni buscar excusas humanas."
  },
  {
    stepNumber: 2,
    title: "2. Dolor del Corazón (Contrición)",
    description: "Un pesar sincero y aborrecimiento del pecado cometido, unido a la resolución de no volver a pecar. La contrición es 'perfecta' cuando nace del amor a Dios sobre todas las cosas.",
    spiritualMeaning: "Darse cuenta de cuánto duele a Dios el pecado porque destruye nuestro bien y el del prójimo."
  },
  {
    stepNumber: 3,
    title: "3. Propósito de Enmienda",
    description: "La firme determinación de evitar el pecado en el futuro, huir de las ocasiones próximas de pecado y reparar el mal ocasionado.",
    spiritualMeaning: "Tomar decisiones concretas de cambio de vida y sanación de relaciones."
  },
  {
    stepNumber: 4,
    title: "4. Confesión Vocal de los Pecados",
    description: "Decir al sacerdote (que actúa en la persona de Cristo - In Persona Christi) todos los pecados graves o mortales según su especie y número, de manera clara y directa.",
    spiritualMeaning: "La humildad de pronunciar la verdad libera al alma del peso oculto de la culpa."
  },
  {
    stepNumber: 5,
    title: "5. Satisfacción y Cumplimiento de la Penitencia",
    description: "Realizar la oración o buena obra impuesta por el sacerdote para reparar los daños del pecado y restablecer los hábitos de gracia en el alma.",
    spiritualMeaning: "Sellar la restitución y restauración del orden divino en nuestras vidas."
  }
];

export const TEN_COMMANDMENTS: CommandmentRule[] = [
  {
    number: 1,
    title: "Primer Mandamiento",
    commandmentText: "Amarás a Dios sobre todas las cosas.",
    biblicalFocus: "Fe, esperanza y caridad hacia el Creador.",
    examinationQuestions: [
      "¿He dudado voluntariamente de las verdades que la fe nos enseña?",
      "¿He practicado el esoterismo, brujería, astrología, cartas del tarot, espiritismo o amuleto superticioso?",
      "¿He puesto el dinero, el poder, el placer o la carrera por encima de Dios?",
      "¿He tenido vergüenza de manifestar mi fe cristiana en público?",
      "¿He dejado de orar con frecuencia o me he desesperado de la misericordia divina?"
    ]
  },
  {
    number: 2,
    title: "Segundo Mandamiento",
    commandmentText: "No tomarás el Nombre de Dios en vano.",
    biblicalFocus: "Respeto a la santidad divina y las cosas sagradas.",
    examinationQuestions: [
      "¿He jurado en falso utilizando el Nombre Santo de Dios, de la Virgen o de los Santos?",
      "¿He blasfemado o hablado con desprecio sobre la Iglesia, los sacramentos o la religión?",
      "¿He incumplido promesas o votos solemnes hechos a Dios?",
      "¿He usado frases sagradas para bromas, burlas o chistes irreverentes?"
    ]
  },
  {
    number: 3,
    title: "Tercer Mandamiento",
    commandmentText: "Santificarás las fiestas.",
    biblicalFocus: "El Día del Señor y la Eucarística comunitaria.",
    examinationQuestions: [
      "¿He faltado a la Santa Misa los domingos o días de precepto sin una causa grave (enfermedad, imposibilidad física)?",
      "¿He llegado tarde sistemáticamente o me he distraído voluntariamente en la Misa?",
      "¿He realizado trabajos pesados e innecesarios en domingo impidiendo el descanso de la familia o la adoración?",
      "¿He comulgado estando en pecado grave sin haberme confesado antes?"
    ]
  },
  {
    number: 4,
    title: "Cuarto Mandamiento",
    commandmentText: "Honrarás a tu padre y a tu madre.",
    biblicalFocus: "La familia, el respeto a los padres y autoridades legítimas.",
    examinationQuestions: [
      "¿He desobedecido o faltado al respeto a mis padres, ancianos o autoridades?",
      "¿He abandonado a mis padres en la vejez o en momentos de enfermedad o necesidad económica?",
      "¿He tratado con dureza o maltratado a mis hijos, cónyuge o familiares?",
      "¿He sembrado discordia, rencores o envidias dentro del núcleo familiar?"
    ]
  },
  {
    number: 5,
    title: "Quinto Mandamiento",
    commandmentText: "No matarás.",
    biblicalFocus: "Inviolabilidad de la vida humana y la paz interior.",
    examinationQuestions: [
      "¿He aconsejado, colaborado o realizado un aborto?",
      "¿He albergado odio, rencor encarnizado o deseos de venganza en el corazón hacia alguien?",
      "¿He agredido físicamente, insultado o destruido la reputación de una persona?",
      "¿He puesto en peligro mi vida o la de otros mediante drogas, alcoholismo o conducción temeraria?",
      "¿He incitado al suicidio o considerado quitarme la vida?"
    ]
  },
  {
    number: 6,
    title: "Sexto y Noveno Mandamiento",
    commandmentText: "No cometerás actos impuros. No desearás la mujer ni el hombre de tu prójimo.",
    biblicalFocus: "Pureza del cuerpo, fidelidad conyugal y respeto al matrimonio.",
    examinationQuestions: [
      "¿He cometido adulterio o infidelidad en el matrimonio?",
      "¿He consumido pornografía o buscado pensamientos y espectáculos impuros voluntariamente?",
      "¿He caído en la masturbación o en actos sexuales fuera del matrimonio sagrado?",
      "¿He incitado a otros a pecar contra la pureza o he faltado al pudor en la vestimenta y conducta?"
    ]
  },
  {
    number: 7,
    title: "Séptimo y Décimo Mandamiento",
    commandmentText: "No hurtarás. No codiciarás los bienes ajenos.",
    biblicalFocus: "Justicia, honestidad material y desapego de la codicia.",
    examinationQuestions: [
      "¿He robado dinero, bienes o pertenencias ajenas? ¿He devuelto lo tomado o reparado el daño?",
      "¿He engañado en negocios, compras, impuestos o contratos de trabajo?",
      "¿He sido tacaño o egoísta negando ayuda al necesitado pudiendo hacerlo?",
      "¿He sentido envidia del éxito, riqueza o suerte de las demás personas?"
    ]
  },
  {
    number: 8,
    title: "Octavo Mandamiento",
    commandmentText: "No dirás falso testimonio ni mentirás.",
    biblicalFocus: "Verdad, honestidad y respeto a la buena fama.",
    examinationQuestions: [
      "¿He dicho mentiras para perjudicar a otros o para beneficio egoísta?",
      "¿He practicado la difamación, el chisme o la calumnia revelando defectos ajenos injustamente?",
      "¿He juzgado temerariamente las intenciones interiores de las personas sin pruebas?",
      "¿He traicionado secretos confiados o roto promesas confidenciales?"
    ]
  }
];

export const SACRAMENTAL_PRAYERS = {
  actOfContrition: `Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, Bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón haberos ofendido; también me pesa porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.`,
  
  stMichaelPrayer: `San Miguel Arcángel, defiéndenos en la lucha. Sé nuestro amparo contra la perversidad y acechanzas del demonio. Que Dios manifieste su poder sobre él, es nuestra humilde súplica. Y tú, oh Príncipe de la Milicia Celestial, con el poder que Dios te ha conferido, arroja al infierno a Satanás y a los demás espíritus malignos que vagan por el mundo para la perdición de las almas. Amén.`,

  consecrationToMary: `¡Oh Señora mía, oh Madre mía! Yo me ofrezco enteramente a Vos. Y en prueba de mi filial afecto, os consagro en este día: mis ojos, mis oídos, mi lengua, mi corazón; en una palabra, todo mi ser. Ya que soy todo vuestro, oh Madre de Bondad, guardadme y defendedme como cosa y posesión vuestra. Amén.`
};
