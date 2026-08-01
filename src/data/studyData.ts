export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
}

export interface PrecursorMilestone {
  step: number;
  title: string;
  source: string;
  description: string;
}

export interface EschatologicalHito {
  title: string;
  status: 'Cumplido' | 'Pendiente';
  source: string;
  support: string;
  description: string;
}

export interface ComparativeRow {
  tradition: string;
  mechanism: string;
  coincidences: string;
  differences: string;
  consequence: string;
}

export const TITLE = "El Aviso y la Iluminación de las Conciencias";
export const SUBTITLE = "Un Estudio Comparativo de la Escatología Mística, las Señales de los Últimos Tiempos y la Fenomenología de la Conciencia";

export const INTRO_TEXT = [
  "La escatología mística, entendida como el análisis teológico de las revelaciones privadas sobre el destino último de la humanidad, presenta una de sus expresiones más complejas en el fenómeno conocido como el Gran Aviso o la Iluminación de las Conciencias.",
  "Este suceso, descrito fundamentalmente dentro del misticismo católico pero con notorias correspondencias en tradiciones orientales, islámicas e indígenas americanas, se define como una intervención sobrenatural directa de carácter global.",
  "A través de esta experiencia, cada individuo en la Tierra experimentará un cese temporal del tiempo ordinario para confrontar el estado real de su alma ante la justicia y la misericordia divinas.",
  "El presente informe examina de manera exhaustiva los fundamentos teológicos de esta iluminación, las señales físicas y socio-morales que actuarán como detonantes, las revelaciones atribuidas a santos y místicos específicos, y las asombrosas analogías fenomenológicas con las experiencias cercanas a la muerte (ECM) y las teorías modernas de la sincronicidad."
];

export const SECTIONS: Section[] = [
  {
    id: "fundamentos-teologicos",
    title: "Fundamentos Teológicos de la Iluminación",
    subtitle: "El Concepto de Conciencia en la Tradición Mística",
    content: [
      "En la tradición teológica y filosófica, el concepto de iluminación posee profundas raíces agustinianas y franciscanas, habiendo sido desarrollado posteriormente de forma sistemática por Santo Tomás de Aquino. Desde esta perspectiva, la iluminación es una manifestación constante de la acción divina que eleva la razón natural del ser humano para capacitarla en la comprensión de las verdades sobrenaturales de la fe.",
      "La Iglesia Católica reconoce diversas formas de esta gracia, que van desde la iluminación bautismal —donde el creyente es transformado en un hijo de la luz— hasta la guía moral de la conciencia recta y, en su grado máximo y connatural, la visión beatífica en el cielo. El don del entendimiento, derivado del Espíritu Santo, actúa como un fortalecimiento del intelecto para penetrar los misterios de la revelación. Por el contrario, corrientes como el alumbradismo del siglo XVI y el quietismo fueron condenadas por la Iglesia al proponer una iluminación mística que prescindía de los sacramentos, la gracia activa y la moralidad activa.",
      "En el contexto de las revelaciones escatológicas modernas, el Gran Aviso se presenta como una aceleración dramática e infusa de este proceso iluminativo. No se trata de un esclarecimiento intelectual meramente teórico (u Aufklärung), sino de una vivencia espiritual profunda (o Erleuchtung) de carácter correctivo. Los portales especializados de difusión católica, tales como Foros de la Virgen María, señalan que este acontecimiento debe interpretarse como un último ultimátum misericordioso del cielo para la conversión de la humanidad antes de que la justicia divina actúe mediante el castigo.",
      "Durante esta irrupción mística, el alma experimenta un destello de luz divina que ciega transitoriamente la percepción sensorial externa. En este estado de suspensión temporal, el tiempo lineal se detiene debido a que el individuo es extraído del plano tridimensional ordinario para ingresar en la dimensión de la eternidad. Es en este espacio atemporal donde se produce la manifestación gnoseológica del Aviso: la palabra de Dios, descrita en la epístola a los Hebreos como viva, eficaz y más cortante que una espada de dos filos, penetra las coyunturas del alma y desnuda los pensamientos del corazón, revelando cómo cada pecado personal ha dañado la propia alma y ha herido la majestad de Dios."
    ]
  },
  {
    id: "revelaciones-marianas",
    title: "Revelaciones Marianas y Místicas del Ámbito Católico",
    subtitle: "De la Rue du Bac a Garabandal y Santa Faustina",
    content: [
      "La configuración contemporánea de la profecía sobre el Aviso tiene su epicentro en las apariciones marianas de los siglos XIX y XX, estableciéndose una progresión histórica de urgencia espiritual. Desde las manifestaciones de la Rue du Bac en 1830, pasando por La Salette en 1846 y Fátima en 1917, la Virgen María ha exhortado reiteradamente a la conversión, la penitencia y la oración eucarística ante la inminencia de graves tribulaciones. No obstante, es en el pequeño pueblo de San Sebastián de Garabandal, situado en las montañas cántabras del norte de España, donde el formato del Aviso, el Milagro y el Castigo queda plenamente definido.",
      "Entre 1961 y 1965, cuatro niñas de entre once y trece años —Mari Loli Mazón, Conchita González, Jacinta González y Mari Cruz González— fueron testigos de más de dos mil éxtasis marianos. Estas apariciones estuvieron precedidas por la visita del Arcángel San Miguel el 18 de junio de 1961, quien preparó el camino para la llegada de Nuestra Señora del Carmen el 2 de julio del mismo año. Durante sus trances, examinados minuciosamente por médicos y científicos que atestiguaron la ausencia de sensibilidad al dolor físico ante pinchazos o quemaduras, las videntes caminaban de espaldas con la mirada fija en el cielo, devolviendo con precisión objetos religiosos bendecidos a sus respectivos dueños sin mediar contacto visual. En el plano fenomenológico, los éxtasis de Garabandal prefiguran la inmovilidad física que experimentará la humanidad durante el Aviso, un estado de arrobamiento absoluto similar al observado en las videntes contemporáneas de Medjugorje.",
      "La mística polaca Santa Faustina Kowalska, apóstol de la Divina Misericordia, recibió en su diario revelaciones directas que coinciden estructuralmente con el Aviso. Ella relató haber sido conducida espiritualmente a conocer el infierno para dar testimonio de su existencia. En sus visiones, describió que antes del día del juicio final se dará una gran señal en el cielo: todas las luces celestes se apagarán y una gran cruz resplandeciente emanará de las llagas de las manos y pies del Salvador, iluminando la Tierra y mostrando a cada alma el estado de su conciencia. Faustina experimentó en vida esta iluminación personal al pararse ante Jesús, cuyas pupilas penetraban su ser como llamas de fuego, revelándole hasta el más mínimo pensamiento oculto y el daño exacto que sus imperfecciones causaban a su propia alma.",
      "En las últimas décadas, este mensaje ha sido reforzado por revelaciones contemporáneas ampliamente discutidas en foros marianos. Sulema, mística canadiense de origen salvadoreño, publicó bajo el amparo de la Fundación Jesús de la Misericordia el volumen titulado Vengo a prepararles a este acontecimiento: La iluminación de conciencias, donde detalla que estas pruebas son indispensables para sacudir el letargo moral de la sociedad actual.",
      "Por su parte, la mensajera Luz de María describe que el Aviso será precedido por un gran terremoto físico y la aparición de una inmensa cruz luminosa en el firmamento durante varios días. En el momento del Aviso, el alma percibirá de manera instantánea el momento exacto de su creación por las manos del Padre Celestial. Acto seguido, la mirada de Cristo, descrita en el Apocalipsis como llamas de fuego, atravesará el alma del individuo, quien experimentará un profundo remordimiento al contemplar sus propios pecados representados de forma tan realista que se sentirá como un \"cadáver putrefacto\" devastado por la anarquía de sus actos.",
      "En este mismo contexto escatológico, la mística húngara Elizabeth Kindelmann recibió las revelaciones sobre la Llama de Amor del Inmaculado Corazón de María. Kindelmann profetizó que, inmediatamente después de la Iluminación de la Conciencia, se otorgará a la humanidad un período extraordinario de tregua espiritual que durará aproximadamente seis semanas y media. Durante esta ventana temporal, Satanás quedará completamente ciego e impotente para tentar a las almas, permitiendo que cada ser humano ejerza su libre albedrío de forma pura, decidiendo con total libertad aceptar la gracia divina o rechazarla de manera definitiva.",
      "Otras figuras místicas de gran relevancia eclesial respaldan indirectamente la veracidad de estos acontecimientos. El Padre Pío de Pietrelcina escribió una carta en 1962 dirigida a las niñas de Garabandal, cuya autenticidad fue confirmada posteriormente por las videntes a través de una locución con la Virgen María. Asimismo, las visiones de la mística francesa Marta Robin, de la venerable sor María de Jesús de Ágreda en su obra Mística Ciudad de Dios, y las revelaciones de Luisa Piccarreta sobre el \"reino de la divina voluntad\" y la conformación de refugios marianos espirituales y físicos para la protección de los fieles en los tiempos de la gran apostasía, configuran un corpus escatológico coherente y sistemático de preparación espiritual."
    ]
  },
  {
    id: "senales-detonantes",
    title: "Las Señales de los Últimos Tiempos como Detonantes",
    subtitle: "Degradación Moral y Fenómenos Astrofísicos",
    content: [
      "La manifestación física e histórica del Gran Aviso requiere de una serie de detonantes específicos que los místicos dividen en dos categorías: la degradación moral y eclesial, y las catástrofes de orden cosmogónico.",
      "En el ámbito socio-moral, plataformas de debate como Semillas de Fe y Foros de la Virgen María enfatizan que el detonante principal es la profunda anestesia de la conciencia moral colectiva. La deconstrucción de la moral natural mediante ideologías de género y el relativismo ético adormecen la capacidad del ser humano para discernir el pecado, haciendo necesaria una intervención pedagógica y correctiva de carácter divino.",
      "La literatura espiritual expuesta en Semillas de Fe subraya que el pecado actúa como un \"errar al blanco\" que aparta al hombre de lo recto y lo justo, generando heridas profundas en la psique donde el enemigo toma control, perpetuando ciclos de esclavitud moral. Para romper este determinismo del mal, se requiere de un proceso de arrepentimiento profundo (entendido como la metanoia o cambio radical de pensamiento) y una conversión consecuente.",
      "San Pablo de Tarso se erige como el arquetipo bíblico de esta transformación: su ceguera física temporal en el camino a Damasco, provocada por una luz celestial brillante que superaba la del sol, representa la parálisis sensorial externa necesaria para que se produzca la verdadera iluminación de la conciencia moral interna. De igual manera, el salmista David imploraba a Dios que eliminara de él el orgullo oculto para poder ser un hombre \"sin tacha\", reconociendo que la soberbia impide al ser humano identificar sus propios errores. El Aviso actuará, por tanto, como una purificación dolorosa pero liberadora, donde los querubines y serafines simbólicamente aplicarán brasas encendidas del altar del Sagrado Corazón sobre los labios de las almas para borrar su culpa, emulando la purificación profética de Isaías.",
      "En el plano astrofísico y cósmico, el detonante final se manifestará en la bóveda celeste. Luz de María y las videntes de Garabandal coinciden en que la aproximación de un gran cuerpo celeste o cometa provocará pánico global. Este objeto colisionará visualmente con otro cuerpo en el firmamento, generando una inmensa luminosidad y un fuego ardiente que se sentirá físicamente en toda la superficie terrestre, aunque sin causar la destrucción total del planeta.",
      "Inmediatamente después de este fenómeno astronómico y en medio de un gran terremoto que sacudirá los cimientos de la Tierra, aparecerá de forma estática la señal de la Santa Cruz en el cielo durante varios días. Para los creyentes, esta cruz será un bálsamo que los moverá a la confesión sacramental y a la reparación espiritual; para los incrédulos y los perseguidores de la Iglesia, será catalogada como una estratagema humana o un engaño tecnológico, lo que desatará una persecución aún mayor contra la fe católica, a la que acusarán de infundir terror psicológico en las masas."
    ]
  },
  {
    id: "escatologia-islamica",
    title: "Escatología Islámica",
    subtitle: "Las Señales de la Hora y el Cierre del Arrepentimiento",
    content: [
      "La teología islámica posee una estructura escatológica sumamente detallada respecto a los acontecimientos que anuncian el fin de los tiempos o la llegada de la Hora (Al-Qiyamah). El Profeta Muhammad describió una secuencia precisa de señales menores y mayores que prefiguran el colapso del orden cósmico y moral.",
      "Las señales menores, en su gran mayoría ya cumplidas en la época contemporánea, describen un declive ético absoluto: la pérdida generalizada de la honradez espiritual, la entrega de la autoridad política a personas no capacitadas, la propagación de la usura (riba), el consumo masivo de alcohol, el adulterio (zina), el predominio de la música frívola, las muertes repentinas e injustificadas y la aceleración del tiempo físico. Asimismo, se profetizó como señal menor el hecho de que pastores beduinos descalzos y semidesnudos compitieran entre sí por erigir rascacielos elevados, una realidad plenamente constatable en la península arábiga actual.",
      "Las diez señales mayores del Islam marcan la irrupción directa del poder divino en la historia humana. Entre ellas se encuentran la aparición del falso mesías o el Anticristo (Dajjal) —un ser de baja estatura, tuerto del ojo derecho y con la inscripción de incrédulo en su frente—, el descenso de Jesús hijo de María (Isa) para destruirlo, la invasión de las hordas destructoras de Gog y Magog (Ya'juj y Ma'juj), tres grandes desprendimientos de tierra en el planeta, y la aparición de una Bestia de la Tierra.",
      "No obstante, el paralelismo más asombroso con la Iluminación de las Conciencias católica se halla en dos señales mayores específicas: el Humo (Dukhan) y la salida del sol por el occidente.",
      "El Corán y los hadices describen que una inmensa y densa cortina de humo celestial cubrirá la Tierra durante cuarenta días. Este humo actuará como una purificación moral y física: para los verdaderos creyentes, tendrá el efecto de un resfriado leve, mientras que para los pecadores e incrédulos penetrará dolorosamente por sus sentidos, forzándolos a experimentar la gravedad de su extravío moral.",
      "Posteriormente, ocurrirá el acontecimiento astronómico definitivo: un día viernes, el sol alterará su órbita cósmica ordinaria y saldrá por el oeste. En ese instante de conmoción física, toda la humanidad contemplará el suceso y experimentará un despertar espiritual forzado, cayendo de rodillas y declarando su fe unánime en Al-lah. Sin embargo, la gran diferencia con el Aviso católico radica en el libre albedrío: mientras que el Aviso abre una ventana de tregua misericordiosa para la conversión voluntaria, el amanecer del sol por el oeste en el Islam representa el cierre definitivo de la puerta del arrepentimiento. En ese preciso instante, la fe declarada por un alma que no había creído con anterioridad carecerá de validez salvífica, puesto que el velo de lo invisible habrá sido retirado de forma irreversible, eliminando el mérito de la obediencia fundada en la fe libre."
    ]
  },
  {
    id: "hopi-hinduismo",
    title: "Profecías de las Culturas Hopi y del Hinduismo",
    subtitle: "La Estrella Azul y la Restauración Mental de Kali Yuga",
    content: [
      "El concepto de una advertencia celestial que antecede a una limpieza total de la corteza planetaria y del alma humana encuentra ecos notables en el saber tradicional de las culturas nativas de Norteamérica y en las complejas cosmogonías del extremo oriente.",
      "La cosmogonía del pueblo Hopi enseña que la humanidad reside actualmente en el \"Cuarto Mundo\" (Túwaqachi), habiendo sido los tres mundos anteriores (Tokpela, Tokpa y Kuskurza) destruidos de forma sucesiva debido a la corrupción moral, la soberbia y el olvido de las leyes naturales dadas por el Creador. De acuerdo con las profecías tradicionales transmitidas oralmente y recopiladas en el siglo XX a partir de las declaraciones del anciano Pluma Blanca al pastor David Young, la inminente transición hacia el \"Quinto Mundo\" será anunciada por el retorno de un espíritu celestial conocido como la Kachina de la Estrella Azul o Saquasohuh. Su aparición física en el firmamento marcará el cese definitivo de todos los rituales tradicionales Hopi.",
      "Detrás de la Estrella Azul llegará el \"Purificador\" o la Kachina Roja, una entidad de gran poder espiritual que emanará una intensa luz roja que cubrirá la Tierra, tiñendo el amanecer de color sangre. Durante este período de transformación, denominado el \"Día de la Purificación\", se producirá un conflicto de carácter espiritual con repercusiones materiales. Las profecías Hopi advierten que este suceso actuará como una purificación de la mente humana: aquellos individuos que hayan permanecido desconectados de su propio espíritu y de la Madre Tierra experimentarán una dolorosa parálisis mental y emocional, y sus mentes arderán internamente con deseos caóticos y demente desesperación. Por el contrario, quienes hayan conservado un estilo de vida natural, pacífico y fiel a las enseñanzas éticas originarias no serán afectados por el poder del Purificador, sirviendo como la semilla espiritual para edificar el nuevo ciclo planetario. Antropólogos como Jason Colavito e investigadores de la Harmonic Convergence de 1987 sugieren que parte de estas narrativas Hopi fueron reinterpretadas o asimiladas a mediados del siglo XX con elementos de la escatología apocalíptica cristiana, lo que explicaría su notable coincidencia estructural con la Iluminación de las Conciencias.",
      "En la filosofía e historia sagrada del Hinduismo, el orden temporal se divide en cuatro grandes edades o Yugas que describen un ciclo decreciente de rectitud moral, pureza espiritual y discernimiento intelectual (Dharma). La era actual, conocida como Kali Yuga o la Edad de la Oscuridad y la Hipocresía, se caracteriza por el predominio absoluto del orgullo, la avaricia, el odio y el materialismo denso. En esta era, la mente humana está profundamente oscurecida por la ignorancia espiritual, de modo que el toro simbólico del Dharma, que sostenía la creación en la edad de oro sobre cuatro patas —austeridad (Tapas), limpieza (Sauca), compasión (Daya) y verdad (Satya)—, queda reducido a sostenerse tambaleante sobre una única pata, la de la verdad superficial.",
      "Los textos de los Puranas y el Mahabharata profetizan que al final de Kali Yuga, cuando la maldad y el olvido de las leyes divinas alcancen su punto álgido, descenderá el décimo avatar del Señor Vishnu, conocido como Kalki. Montado sobre un caballo blanco y empuñando una espada de fuego devorador, Kalki purificará de forma fulminante la mente y el corazón de aquellos seres humanos que conserven un destello de rectitud, aniquilando a los gobernantes tiranos y restableciendo el orden moral primigenio para inaugurar una nueva Satya Yuga o Edad de Oro.",
      "En interpretaciones esotéricas modernas, maestros de yoga como Sadhguru proponen una explicación astronómica de estos ciclos. Según esta perspectiva, la transición de las eras oscuras a las de luz no se produce mediante una destrucción física apocalíptica violenta, sino debido a la precesión equinoccial de la Tierra, cuya proximidad o lejanía respecto al centro galéctico altera la receptividad del sistema nervioso del cuerpo humano. La entrada a una nueva era de luz (prevista en esta cosmología para las próximas décadas del siglo XXI) inducirá un incremento natural y ascendente en la percepción extrasensorial y la inteligencia espiritual colectiva de la humanidad. El despertar místico individual consiste, por tanto, en el desapego de las barreras del ego e ignorancia para fusionar el alma encarnada con la divinidad universal (Atman) en un estado de unidad mística suprema o Nirvikalpa Samadhi."
    ]
  },
  {
    id: "fenomenologia-conciencia",
    title: "Fenomenología de la Conciencia: Las Experiencias Cercanas a la Muerte",
    subtitle: "La Revisión Retroactiva de la Vida y la Ciencia Médica",
    content: [
      "La confrontación de los testimonios místicos con las investigaciones de la medicina y la psicología contemporánea revela un paralelismo asombroso con las Experiencias Cercanas a la Muerte (ECM). Desde la publicación del libro Life After Life del Dr. Raymond Moody en 1975, el ámbito clínico ha documentado de forma científica la presencia de estados de conciencia expandida e hiperlucidez en pacientes que han sufrido paros cardíacos prolongados o estados de muerte clínica transitoria.",
      "El núcleo fenomenológico de una ECM incluye de forma regular fases específicas que imitan con exactitud la experiencia profetizada del Gran Aviso:",
      "• La Extracorporalidad y el Cese del Tiempo: El individuo experimenta una separación de su conciencia respecto al cuerpo físico (autoscopia), acompañada de una desaparición absoluta del tiempo lineal y del espacio ordinario, ingresando en una dimensión atemporal y de profunda paz interior.",
      "• La Revisión Retrospectiva de la Vida (Life Review): En este estado atemporal, el sujeto experimenta una proyección simultánea y tridimensional de cada uno de los sucesos de su existencia terrenal. Esta revisión no adopta la forma de una lista abstracta, sino de una vivencia empática de una nitidez absoluta.",
      "• La Experiencia Empática de las Acciones Propias: El aspecto más relevante de la revisión de vida es que el individuo no solo contempla sus actos desde fuera, sino que experimenta directamente el impacto moral y emocional de sus acciones en los demás. Si causó dolor, humillación o tristeza a otra persona (o incluso a un animal), siente con precisión matemática ese mismo dolor desde la perspectiva de la víctima. Por el contrario, los actos de amor, generosidad y caridad oculta le son devueltos en forma de oleadas de calor, felicidad y comunión espiritual.",
      "• El Juicio Autónomo ante el Ser de Luz: Durante este proceso, se manifiesta una presencia catalogada como un \"ser de luz\", descrita con frecuencia por personas de distintas religiones como una entidad de amor incondicional y absoluta compasión que no emite un juicio condenatorio externo. Es el propio individuo quien, expuesto a la santidad inmaculada de esta luz, actúa como su propio juez, experimentando remordimiento, vergüenza purificadora o paz según la rectitud de su vida pasada.",
      "Investigaciones científicas rigurosas, tales como el estudio multicéntrico AWARE dirigido por el Dr. Sam Parnia, confirman de forma clínica que la lucidez mental y la memoria detallada persisten en un alto porcentaje de pacientes resucitados incluso cuando la actividad cortical y el flujo sanguíneo cerebral detectable han cesado por completo. Los autores del estudio señalan que la paradoja de una hiperlucidez en un cerebro gravemente desordenado o clínicamente inactivo plantea la necesidad científica de considerar alternativas a la idea reduccionista de que la conciencia es un mero epifenómeno generado por el cerebro físico, sugiriendo la existencia real de un alma o de una dimensión de conciencia que trasciende el soporte biológico ordinario."
    ]
  },
  {
    id: "sincronicidad-conclusiones",
    title: "Sincronicidad, Éxtasis y Conclusión",
    subtitle: "Física Cuántica, Psicología de Jung y el Despertar Colectivo",
    content: [
      "La confluencia de acontecimientos inusuales, tanto en la vida de los místicos como en las coincidencias de la física y la psicología profunda, encuentra un marco explicativo en el principio de sincronicidad formulado por el psicólogo Carl Gustav Jung y el físico cuántico Wolfgang Pauli. Jung definió la sincronicidad como la coincidencia temporal de dos o más sucesos que no están vinculados por una relación de causa y efecto (acausalidad), pero que poseen un significado profundo y transformador para el individuo que los experimenta.",
      "En la fenomenología de los estados marianos y místicos, las coincidencias y sincronicidades actúan como \"señales\" de que el sujeto está alineado con un plano superior de la realidad o con la Divina Voluntad. Quienes experimentan estas coincidencias con frecuencia reportan una profunda sensación de seguridad interior, sintiendo que sus vidas están siendo guiadas y protegidas por una inteligencia invisible.",
      "Un ejemplo notable es el fenómeno de la transverberación, experimentado por místicas como Santa Teresa de Jesús. En este estado de éxtasis beatífico, representado célebremente por Bernini en su escultura de la capilla Cornaro, la santa experimenta una unión íntima con Dios y siente su corazón atravesado físicamente por una flecha de fuego sobrenatural. La postura de la santa durante el trance —la cabeza inclinada hacia atrás, los párados entreabiertos y la respiración susurrante— revela una notable analogía física con los estados alterados de conciencia y las descripciones del éxtasis físico observables en la fenomenología moderna de la neurobiología.",
      "Sin embargo, para percibir estas sincronicidades y transformarlas en sabiduría espiritual, la mente racional debe abdicar de su pretensión de control absoluto. Teóricos modernos como Peter Senge y Deepak Chopra enfatizan que la receptividad intuitiva y la rendición de la voluntad racional egoísta ante la incertidumbre del misterio cósmico son indispensables para que se produzca el despertar de la conciencia profunda. El Gran Aviso puede entenderse, desde esta perspectiva psicológica, como una sincronización planetaria acausal de carácter extremo, donde la macrofísica celeste (el choque de los cometas) y la microfísica de la psique humana (la iluminación de la conciencia moral) colisionan de forma simultánea para disolver las ilusiones del materialismo egoísta y reorientar el destino evolutivo de la humanidad hacia su verdadero sendero espiritual.",
      "A la luz de los datos expuestos, el fenómeno del Gran Aviso deja de presentarse como una mera fantasía apocalíptica de carácter sectario para erigirse como una constante antropológica, espiritual y psicológica de valor universal. Tanto el misticismo abrahámico como las sabidurías orientales e indígenas americanas coinciden en que la degradación extrema del orden ético natural de una sociedad no puede prolongarse de manera indefinida sin provocar un colapso correctivo en la física del planeta y en la psique humana.",
      "La asombrosa coincidencia entre la revisión de vida de las Experiencias Cercanas a la Muerte y la iluminación mística del Aviso sugiere que la mente posee la capacidad intrínseca de experimentar un autoexamen ético total y simultáneo cuando es expuesta a una dimensión de luz o conciencia superior. Para el investigador moderno, estos paralelismos demuestran que las profecías escatológicas místicas no son meros relatos de destrucción exterior, sino llamadas de atención de carácter interior, orientadas a restaurar la rectitud moral, el respeto por las leyes de la creación y la preeminencia de la conciencia sobre la materia, ofreciendo un horizonte de esperanza y transformación cualitativa para el porvenir espiritual de la humanidad."
    ]
  }
];

export const PRECURSORS: PrecursorMilestone[] = [
  {
    step: 1,
    title: "Colapso moral y crisis eclesial",
    source: "Videntes de Garabandal, Marie-Julie Jahenny",
    description: "Una profunda crisis sacudirá las estructuras de la Iglesia; cardenales, obispos y sacerdotes caerán en componendas teológicas o herejías sistemáticas, pervirtiendo la conciencia moral de los fieles."
  },
  {
    step: 2,
    title: "Convocatoria de un sínodo clave",
    source: "Revelaciones a Conchita González",
    description: "Un Sínodo muy importante e inusual dentro de la Iglesia servirá como la última advertencia o \"Preaviso\" institucional antes de que se desaten los acontecimientos escatológicos."
  },
  {
    step: 3,
    title: "Resurgimiento y expansión del comunismo",
    source: "Videntes de Garabandal, Sulema",
    description: "El comunismo retornará con fuerza bajo nuevas formas culturales y políticas (marxismo cultural, ideología de género y deconstrucción familiar), infiltrando incluso el interior de la Iglesia y persiguiendo a sacerdotes rectos."
  },
  {
    step: 4,
    title: "Colapso económico de Occidente",
    source: "Misticismo mariano contemporáneo",
    description: "Se producirá una devaluación drástica de las bolsas de valores y las divisas mundiales; la pérdida de valor monetario desatará hambrunas generalizadas, caos urbano y desesperación civil."
  },
  {
    step: 5,
    title: "El viaje papal a Moscú",
    source: "Revelaciones de Albrecht Weber",
    description: "El Sumo Pontífice realizará un histórico e inesperado viaje a Moscú, Rusia; inmediatamente después de que regrese al Vaticano, estallarán hostilidades bélicas abiertas en diversas partes de Europa."
  },
  {
    step: 6,
    title: "Cierre de templos y supresión de sacramentos",
    source: "Videntes de Garabandal",
    description: "En el peor momento de la persecución anticristiana en Europa, los templos serán físicamente cerrados por decretos estatales o disturbios, impidiendo por completo a los fieles recibir la Sagrada Eucaristía."
  },
  {
    step: 7,
    title: "Intuición natural y presagio animal",
    source: "Visiones de Marie-Julie Jahenny",
    description: "Las aves de los cielos y los animales pequeños desaparecerán abruptamente de sus hábitats urbanos y campestres, presintiendo por instinto natural el colapso cósmico inminente."
  },
  {
    step: 8,
    title: "La Cruz Blanca o Cruz del Perdón en el cielo",
    source: "Luz de María, Marie-Julie Jahenny",
    description: "Una inmensa Cruz Blanca o mística se manifestará de forma estática en la bóveda celeste durante los siete días anteriores al Aviso, siendo visible de forma ininterrumpida las 24 horas del día."
  },
  {
    step: 9,
    title: "El descenso de los rayos de misericordia",
    source: "Luz de María, misticismo marianista",
    description: "De la Cruz del cielo y de las llagas de Cristo emanarán rayos de luz resplandeciente que penetrarán en los seres humanos, provocando una gracia previa de dolor agudo en las almas por sus ofensas."
  },
  {
    step: 10,
    title: "Colisión cósmica y terremoto planetario (Día 0)",
    source: "Garabandal, Luz de María, Sulema",
    description: "Un cometa o asteroide se aproximará velozmente; visualmente colisionará con otro cuerpo celeste, generando un destello de fuego ardiente en el firmamento. Paralelamente, un gran terremoto sacudirá e inclinará el eje terrestre, detonando de inmediato el cese del tiempo y el inicio del Aviso."
  }
];

export const CHRONOLOGY: EschatologicalHito[] = [
  {
    title: "Aparición y Mensajes de La Salette",
    status: "Cumplido",
    source: "Melanie Calvat y Maximin Giraud (1846)",
    support: "Escatología Mariana Contemporánea",
    description: "Advertencia sobre la pérdida de la fe en Roma, la decadencia del clero y la proximidad de juicios divinos si la humanidad no se enmendaba."
  },
  {
    title: "Apariciones de Fátima y el Ángel",
    status: "Cumplido",
    source: "Lucía dos Santos, Francisco y Jacinta Marto (1916–1917)",
    support: "Escatología Mariana e Histórica",
    description: "Tres visitas de un ángel preparatorio seguidas por seis apariciones marianas del 13 de mayo al 13 de octubre de 1917, con el milagro del sol como confirmación cósmica."
  },
  {
    title: "Visitas del Arcángel San Miguel en Garabandal",
    status: "Cumplido",
    source: "Mari Loli, Conchita, Jacinta y Mari Cruz (18 de junio de 1961)",
    support: "Preparación Angélica de Garabandal",
    description: "Aparición silenciosa del arcángel para preparar los corazones de las videntes ante la inminente llegada de la Santísima Virgen."
  },
  {
    title: "Ciclo de Apariciones de Nuestra Señora del Carmen",
    status: "Cumplido",
    source: "Cuatro Videntes de Garabandal (2 de julio de 1961 – 13 de noviembre de 1965)",
    support: "Fenomenología del Éxtasis Místico",
    description: "Más de dos mil éxtasis públicos donde la Virgen enseñó el rezo del Rosario, la penitencia, el amor a la Eucaristía y dictó dos mensajes formales al mundo."
  },
  {
    title: "La Carta del Padre Pío a las Videntes",
    status: "Cumplido",
    source: "San Pío de Pietrelcina (1962)",
    support: "Validaciones Místicas Cruzadas",
    description: "Carta escrita por el fraile estigmatizado a las niñas de Garabandal confirmando la autenticidad celestial de las apariciones."
  },
  {
    title: "Milagruco de la Hostia Eucarística",
    status: "Cumplido",
    source: "Conchita González (18 de julio de 1962)",
    support: "Milagro Eucarístico Visible",
    description: "Una hostia consagrada invisible se materializó de forma milagrosa y visible sobre la lengua de la vidente durante la comunión dada por el ángel."
  },
  {
    title: "Profecía de los Últimos Papas",
    status: "Cumplido",
    source: "Conchita González (junio de 1963, tras la muerte de Juan XXIII)",
    support: "Cronología de los Últimos Tiempos",
    description: "Declaración de Conchita señalando que, a partir del fallecimiento de Juan XXIII, solo quedaban tres pontífices para que se iniciara el \"fin de los tiempos\"."
  },
  {
    title: "Estudio y Retractación Pública del Dr. Morales",
    status: "Cumplido",
    source: "Dr. Morales, jefe de la comisión médica (30 de mayo de 1983)",
    support: "Evidencia Médica y Científica",
    description: "El médico que inicialmente negó el carácter sobrenatural de las apariciones de Garabandal se retractó públicamente en una conferencia en Santander."
  },
  {
    title: "El Destierro y Vida Norteamericana de las Videntes",
    status: "Cumplido",
    source: "Videntes de Garabandal (Década de 1970 en adelante)",
    support: "Historia Pos-Aparición de Garabandal",
    description: "Tres de las videntes (Conchita, Jacinta y Mari Loli) se casaron con ciudadanos estadounidenses y se mudaron a EE. UU., mientras Mari Cruz permaneció en España."
  },
  {
    title: "La Revelación del Dukhan (Humo) y la Señal Cósmica",
    status: "Pendiente",
    source: "Luz de María, Sulema, Escatología Islámica",
    support: "Apocalipsis Cósmico y Teológico",
    description: "Aproximación del cometa, choque astronómico ardiente, terremoto global y aparición de la gran Cruz luminosa en el cielo por varios días."
  },
  {
    title: "El Gran Aviso e Iluminación de las Conciencias",
    status: "Pendiente",
    source: "Revelaciones a Faustina Kowalska, Garabandal, Luz de María, Sulema",
    support: "Particular Juicio en Vida",
    description: "Detención mística del tiempo ordinario a escala global. Exposición directa de cada alma ante Dios; dolor purificador y conocimiento de los pecados."
  },
  {
    title: "El Período de Tregua y Ceguera de Satanás",
    status: "Pendiente",
    source: "Elizabeth Kindelmann (Llama de Amor)",
    support: "Ventana de Libre Albedrío Puro",
    description: "Ventana temporal de seis semanas y media pos-Aviso donde el demonio carecerá de poder para tentar, facilitando una decisión libre de conversión."
  },
  {
    title: "El Gran Milagro de Los Pinos",
    status: "Pendiente",
    source: "Conchita González (Garabandal)",
    support: "El Mayor Milagro de la Historia",
    description: "Ocurrirá dentro del año posterior al Aviso, un jueves a las 8:30 PM, coincidiendo con la fiesta de un mártir eucarístico y un evento relevante en la Iglesia."
  },
  {
    title: "Restauración Física e Incorrupción",
    status: "Pendiente",
    source: "Conchita González (Garabandal)",
    support: "Signos de Credibilidad del Milagro",
    description: "Curación de los enfermos presentes; restitución de la vista al ciego Joey Lomangino; desentierro del cuerpo incorrupto del Padre Luis María Andreu."
  },
  {
    title: "Establecimiento de la Señal Permanente",
    status: "Pendiente",
    source: "Conchita González (Garabandal)",
    support: "Testimonio Indestructible del Cielo",
    description: "Aparición de un monolito o señal sobrenatural, visible y permanente en el área de Los Pinos de Garabandal hasta el fin del mundo."
  },
  {
    title: "El Castigo Purificador Condicional",
    status: "Pendiente",
    source: "Videntes de Garabandal",
    support: "Juicio Final de las Naciones",
    description: "Fuego purificador que descenderá sobre la Tierra únicamente en caso de que la humanidad ignore las advertencias del Aviso y del Milagro."
  }
];

export const COMPARATIVE_MATRIX: ComparativeRow[] = [
  {
    tradition: "Misticismo Católico (El Gran Aviso)",
    mechanism: "Irrupción sobrenatural del Espíritu Santo en el alma humana.",
    coincidences: "Suspensión temporal; autoconocimiento absoluto del pecado; dolor purificador.",
    differences: "Preserva de forma absoluta el libre albedrío posterior para la conversión voluntaria.",
    consequence: "División moral de la humanidad; conversión masiva o endurecimiento de los incrédulos."
  },
  {
    tradition: "Escatología Islámica (Al-Qiyamah)",
    mechanism: "Modificación cósmica de las órbitas celestes y manifestación del Humo (Dukhan).",
    coincidences: "Conmoción global inevitable; reconocimiento forzado y unánime de la majestad del Creador.",
    differences: "Cancela de forma irreversible la validez espiritual del arrepentimiento posterior.",
    consequence: "Cierre de la puerta de la misericordia; inicio de la separación definitiva de almas."
  },
  {
    tradition: "Cosmogonía Hopi (Día de la Purificación)",
    mechanism: "Emanación de la gran luz roja de la Kachina Purificadora.",
    coincidences: "Autoevaluación psíquica profunda; cese de la vida y del orden social ordinario.",
    differences: "Enfatiza la conexión ecológica con la Tierra y el respeto a las tradiciones nativas.",
    consequence: "Destrucción del \"Cuarto Mundo\"; tránsito de los seres espirituales hacia el \"Quinto Mundo\"."
  },
  {
    tradition: "Filosofía Hinduista (Fin de Kali Yuga)",
    mechanism: "Descenso del Avatar Kalki y alteración de los campos energéticos por precesión equinoccial.",
    coincidences: "Purificación de las mentes oscurecidas; elevación drástica de la autoconciencia moral.",
    differences: "Concibe el proceso como una mecánica inevitable de ciclos cósmicos eternos (Yugas).",
    consequence: "Restauración absoluta del Dharma; renacimiento de la edad de oro o Satya Yuga."
  },
  {
    tradition: "Investigación Clínica (ECM / Life Review)",
    mechanism: "Paro de las funciones cardiorrespiratorias e hiperlucidez mental por desinhibición cortical.",
    coincidences: "Detención del tiempo; revisión retrospectiva total sintiendo la emoción exacta de otros.",
    differences: "Acontece de forma individual y circunscrita a un estado de muerte clínica temporal.",
    consequence: "Transformación ética radical del individuo; pérdida del miedo a la muerte y aumento del amor al prójimo."
  }
];
