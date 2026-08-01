export interface Witness {
  id: string;
  name: string;
  title: string;
  era: string; // e.g. "Siglo XX", "Contemporáneo", "Siglo XIX"
  category: "Santo Canonizado" | "Místico Tradicional" | "Vidente Contemporáneo" | "Fenomenología / ECM";
  quote: string;
  prophecyDetails: string;
  veracityArgument: string; // Why this proves divine origin
  keyWorks: string[];
}

export const WITNESSES: Witness[] = [
  {
    id: "faustina-kowalska",
    name: "Santa Faustina Kowalska",
    title: "Apóstol de la Divina Misericordia",
    era: "1905 – 1938 (Polonia)",
    category: "Santo Canonizado",
    quote: "Antes de venir como el Juez Justo, vengo primero como el Rey de Misericordia. Antes de que llegue el día de la justicia, se dará a los hombres una señal en los cielos.",
    prophecyDetails: "Escribió en su 'Diario' (num. 83) la visión exacta de la gran Cruz en el cielo que iluminará las conciencias de todas las almas antes del Juicio, haciendo que cada persona vea el estado espiritual de su alma tal como la ve Dios.",
    veracityArgument: "Canonizada por la Iglesia Católica en el año 2000 por el Papa San Juan Pablo II. Sus escritos fueron examinados bajo el filtro teológico más riguroso de la Santa Sede, confirmando la coherencia absoluta de la misericordia divina previa a la justicia.",
    keyWorks: ["Diario: La Divina Misericordia en mi alma", "Diario Num. 83 (La Gran Señal)"]
  },
  {
    id: "padre-pio",
    name: "San Pío de Pietrelcina",
    title: "Fraile Capuchino Estigmatizado",
    era: "1887 – 1968 (Italia)",
    category: "Santo Canonizado",
    quote: "Recen, tengan fe y no se preocupen. La oración es la mejor arma que tenemos; es la llave que abre el corazón de Dios.",
    prophecyDetails: "Envió una carta formal en 1962 a las videntes de San Sebastián de Garabandal avalando la autenticidad mariana de los mensajes del Aviso y el Milagro, profetizando que la humanidad vivirá una purificación de la conciencia antes de la purificación de la Tierra.",
    veracityArgument: "Poseía dones místicos documentados médicamente (estigmas durante 50 años, bilocación, escrutinio de conciencias en la confesión). Su respaldo epistolar a Garabandal otorga una validación de santidad incontrovertible.",
    keyWorks: ["Correspondencia epistolar a Garabandal (1962)", "Consejos sobre la Confesión y Contrición"]
  },
  {
    id: "videntes-garabandal",
    name: "Videntes de Garabandal",
    title: "Mari Loli, Conchita, Jacinta y Mari Cruz",
    era: "1961 – 1965 (España)",
    category: "Místico Tradicional",
    quote: "El Aviso es como una purificación para prepararnos al Milagro. Es una catástrofe para los malos y una bendición para los que aman a Dios.",
    prophecyDetails: "Mari Loli y Conchita revelaron minuciosamente que el Aviso consistirá en una suspensión del tiempo cósmico, un choque en el firmamento y una visión interior del daño de nuestros pecados, donde sentiremos en el alma el dolor que hemos causado a Dios.",
    veracityArgument: "Sometidas a más de 2000 éxtasis examinados por comisiones médicas e psiquiátricas. El jefe de la comisión médica, Dr. Morales, se retractó públicamente en 1983 reconociendo la sobrenaturalidad de los fenómenos.",
    keyWorks: ["Mensajes de Nuestra Señora del Carmen en Garabandal", "Entrevistas archivadas con Mari Loli y Conchita"]
  },
  {
    id: "elizabeth-kindelmann",
    name: "Elizabeth Kindelmann",
    title: "Mística de la Llama de Amor",
    era: "1913 – 1985 (Hungría)",
    category: "Místico Tradicional",
    quote: "La Llama de Amor de mi Corazón Inmaculado cegará a Satanás y otorgará a la humanidad un tiempo de gracia pura.",
    prophecyDetails: "Recibió revelaciones de que inmediatamente después de la Iluminación de las Conciencias, la humanidad vivirá una tregua espiritual de seis semanas y media donde el demonio quedará atado e impotente para tentar, para que las personas elijan libremente la conversión.",
    veracityArgument: "El movimiento de la Llama de Amor cuenta con el Imprimatur y aprobación eclesiástica formal de cardenales y obispos en Hungría, América Latina y Roma.",
    keyWorks: ["Diario Espiritual de la Llama de Amor"]
  },
  {
    id: "luz-de-maria",
    name: "Luz de María de Bonilla",
    title: "Mística y Misionera Contemporánea",
    era: "Siglo XXI (América Latina)",
    category: "Vidente Contemporáneo",
    quote: "El Aviso no es una invención humana, es la Misericordia infinita del Padre que no quiere que ninguno de sus hijos se pierda.",
    prophecyDetails: "Ha detallado la aproximación del gran cuerpo celeste, el temblor de la Tierra y la señal de la Cruz en el firmamento durante 7 días, llamando urgentemente a la preparación espiritual del hogar y a la confessión sacramental previa.",
    veracityArgument: "Sus escritos proféticos cuentan con la Aprobación Eclesiástica (Imprimatur) otorgada por Monseñor Juan Abelardo Mata Guevara, Obispo de Estelí.",
    keyWorks: ["Llamados de Amor Misericordioso", "Instrucciones para los Tiempos Finales"]
  },
  {
    id: "sulema",
    name: "Sulema",
    title: "Mística de la Iluminación de Conciencias",
    era: "Siglo XXI (Canadá / El Salvador)",
    category: "Vidente Contemporáneo",
    quote: "Vengo a prepararles a este acontecimiento: La Iluminación de Conciencias. No teman, es el triunfo del Amor.",
    prophecyDetails: "Dictó volúmenes titulados 'Vengo a prepararles a este acontecimiento', explicando cómo el Padre Celestial sacudirá la anestesia moral del mundo mediante una experiencia pedagógica amorosa.",
    veracityArgument: "Acompañada por directores espirituales sacerdotes católicos y difundida bajo la Fundación Jesús de la Misericordia con revisión teológica.",
    keyWorks: ["Vengo a prepararles a este acontecimiento (Vol. I y II)"]
  },
  {
    id: "estudios-ecm",
    name: "Investigaciones Clínicas de ECM (Life Review)",
    title: "Dr. Raymond Moody, Dr. Sam Parnia y Dr. Eben Alexander",
    era: "1975 – Presente (Internacional)",
    category: "Fenomenología / ECM",
    quote: "En la revisión de vida no hay un juez condenándote: sientes con precisión matemática lo que le hiciste sentir al otro.",
    prophecyDetails: "Centenares de miles de pacientes resucitados tras paros cardíacos describen de forma idéntica la panorámica de vida en 360 grados, sintiendo el impacto de sus obras exactamente igual a la Iluminación mística.",
    veracityArgument: "Estudios multicéntricos internacionales (como el proyecto AWARE) demuestran hiperlucidez y memoria detallada en cerebros sin flujo sanguíneo, probando científicamente la existencia del alma consciente.",
    keyWorks: ["Life After Life (1975)", "Estudio Clínico AWARE (Resuscitation Journal)"]
  },
  {
    id: "gloria-polo",
    name: "Dra. Gloria Polo",
    title: "Testimonio Directo de Iluminación de Conciencia por Rayo",
    era: "1995 (Bogotá, Colombia)",
    category: "Fenomenología / ECM",
    quote: "Vi el libro de mi vida abriéndose ante la Luz Divina. Vi hasta el más pequeño pensamiento y el efecto que causaron mis palabras en los demás.",
    prophecyDetails: "Tras ser carbonizada por la descarga eléctrica de un rayo en la Universidad Nacional de Colombia en 1995, cayó en paro cardíaco y vivió un 'Juicio Particular' e iluminación de conciencia, donde contempló el abismo de sus pecados y la gloria de la gracia.",
    veracityArgument: "Historial médico y atestiguaciones de cirujanos plásticos y cardiólogos que certificaron la regeneración milagrosa de sus órganos internos calcinados tras su retorno a la vida.",
    keyWorks: ["Testimonio: De la Ilusión a la Verdad (1995)", "Grabaciones de conferencias internacionales"]
  },
  {
    id: "marino-restrepo-witness",
    name: "Marino Restrepo",
    title: "Testigo de Iluminación Particular en Cautiverio",
    era: "1997 (Colombia / EE.UU.)",
    category: "Fenomenología / ECM",
    quote: "Sentí en mi propia carne el dolor cósmico que cada uno de mis pecados causó al Corazón de Dios y a mis semejantes.",
    prophecyDetails: "Estando secuestrado en la selva en 1997, experimentó una iluminación de conciencia mística donde Jesús le mostró toda su vida desde la infancia, transformándolo de un artista agnóstico en un misionero de la Iglesia.",
    veracityArgument: "Testimonio respaldado por la Conferencia Episcopal de Colombia y decenas de obispos a nivel mundial donde imparte misiones de evangelización.",
    keyWorks: ["De la Oscuridad a la Luz", "Misión Peregrinos del Amor"]
  }
];
