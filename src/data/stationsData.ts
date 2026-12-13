import {
  DetectiveClue,
  DetectiveQuestion,
  IdeaBookSpark,
  IdeaFactoryPrompt,
  NewsPillar,
  NewsQuizQuestion,
  StationData,
  SurpriseQuestion,
  TechEvolutionPair,
  TrueFalseQuestion,
} from '../types/mission';

export const HERO_IMAGE = '/src/assets/images/timeline_portal_hero_1796817779978.jpg';

export const STATIONS: StationData[] = [
  {
    id: 1,
    name: 'Estación 1. La Ciencia',
    shortTitle: 'La Ciencia',
    portalName: 'Observatorio del Descubrimiento',
    eraLabel: 'Origen del Saber · Siglos XVI–XXI',
    estimatedMinutes: 12,
    teamRole: 'Exploradores Empíricos',
    imageSrc: '/src/assets/images/station_science_lab_1796817779180.jpg',
    imageAlt: 'Observatorio científico ilustrado con microscopio de latón, matraces y globo celeste',
    theme: {
      accentHex: '#0F766E',
      accentSoftBg: 'bg-emerald-100/75',
      cardBg: 'bg-gradient-to-br from-emerald-100/90 via-teal-50/90 to-cyan-100/80',
      headerBg: 'bg-gradient-to-r from-emerald-200 to-teal-200',
      accentText: 'text-emerald-950',
      accentBorder: 'border-emerald-300',
      buttonBg: 'bg-gradient-to-r from-emerald-300 to-teal-300 border border-emerald-400 text-emerald-950 shadow-xs',
      buttonHover: 'hover:from-emerald-400 hover:to-teal-300',
      stampColor: '#0D9488',
      portalLabel: 'Portal I',
    },
    stampTitle: 'Sello de Galileo',
    stampMotto: 'Dudar para comprobar',
    materials: [
      'Pasaporte de Expedición (físico o digital)',
      'Tarjetas de "Verdadero" y "Falso" o dispositivo del equipo',
      'Cronómetro de 20 segundos por afirmación',
      'Libreta de campo para anotar la hipótesis del reto',
    ],
    rules: [
      'Lean cada afirmación en equipo antes de votar (tienen 20 segundos por ronda).',
      'Si dudan, pueden activar 1 Pista sin perder la racha, pero el análisis final vale el doble.',
      'Para desbloquear el Sello de Galileo, superen el juego y resuelvan el caso del Bio-Invernadero.',
    ],
    missionBrief:
      'La aventura comienza preguntándonos cómo pasamos de explicar el mundo con mitos a descubrir leyes universales mediante observación, pruebas y evidencia.',
    connectionToNext:
      'La ciencia nos dio el deseo de comprender la realidad con pruebas; el siguiente paso natural fue ordenar ese proceso en un método riguroso: la Investigación.',
    discoveryTitle: 'Cronología viva: ¿cómo evolucionó la ciencia?',
    discoveryNodes: [
      {
        id: 'sci-1',
        era: 'Antigüedad',
        title: 'Observar el cielo y la naturaleza',
        summary:
          'Las primeras civilizaciones midieron estaciones, eclipses y propiedades de las plantas observando patrones repetitivos sin microscopios ni sensores.',
        keyTakeaway: 'Toda gran ciencia nace de una observación atenta y una pregunta honesta.',
        promptQuestion: '¿Qué patrón cotidiano en tu ciudad o empresa nadie está midiendo todavía?',
      },
      {
        id: 'sci-2',
        era: 'Siglo XVII',
        title: 'Nace el método científico',
        summary:
          'Galileo Galilei y Francis Bacon demostraron que no basta con debatir ideas: hay que diseñar experimentos repetibles y medir resultados reales.',
        keyTakeaway: 'Una afirmación científica siempre puede ponerse a prueba y refutarse si falla.',
        promptQuestion: '¿Cómo sabrías si una creencia popular en el trabajo es cierta o solo costumbre?',
      },
      {
        id: 'sci-3',
        era: 'Siglo XIX–XX',
        title: 'De la teoría al laboratorio moderno',
        summary:
          'Las vacunas, la electricidad y la genética multiplicaron la esperanza de vida al conectar física, química y biología con pruebas controladas.',
        keyTakeaway: 'Comprobar errores temprano ahorra recursos y salva vidas.',
        promptQuestion: '¿Qué descubrimiento científico cambió por completo la forma en que vives hoy?',
      },
      {
        id: 'sci-4',
        era: 'Siglo XXI',
        title: 'Ciencia abierta y colaborativa',
        summary:
          'Hoy equipos multidisciplinarios en todo el planeta comparten datos en tiempo real para enfrentar retos climáticos, médicos y energéticos.',
        keyTakeaway: 'La ciencia es un esfuerzo colectivo que evoluciona cada vez que aparece mejor evidencia.',
        promptQuestion: '¿Por qué es importante que distintos equipos revisen un mismo hallazgo?',
      },
    ],
    gameTitle: 'Verdadero o falso científico',
    gameType: 'true_false',
    gameInstructions:
      'Decidan en equipo si cada afirmación científica es verdadera o falsa antes de que termine el tiempo. Cada respuesta revela un dato clave.',
    gameTimerSeconds: 20,
    challengeTitle: 'Reto: Emergencia en el Bio-Invernadero',
    challengeScenario:
      'En una granja urbana, las plantas del sector norte dejaron de crecer mientras las del sector sur siguen sanas. Ambas reciben el mismo fertilizante. Apliquen el pensamiento científico para resolver la causa sin adivinar.',
    challengeHint:
      'Recuerden cambiar una sola variable a la vez y mantener un grupo de comparación intacto.',
    challengeTimerSeconds: 180,
    challengeChecklist: [
      'Identificar la variable sospechosa (luz, riego o ventilación del sector norte)',
      'Formular una hipótesis comprobable con causa y efecto',
      'Diseñar una prueba con grupo control para confirmar la solución',
    ],
  },
  {
    id: 2,
    name: 'Estación 2. La Investigación',
    shortTitle: 'La Investigación',
    portalName: 'Archivo de Detectives',
    eraLabel: 'El Arte de Indagar · Método Aplicado',
    estimatedMinutes: 15,
    teamRole: 'Detectives de Evidencia',
    imageSrc: '/src/assets/images/station_research_desk_1796817781063.jpg',
    imageAlt: 'Escritorio de investigador con lupa de latón, planos, tarjetas de pistas y lámpara ámbar',
    theme: {
      accentHex: '#B45309',
      accentSoftBg: 'bg-amber-100/75',
      cardBg: 'bg-gradient-to-br from-amber-100/90 via-yellow-50/90 to-orange-100/75',
      headerBg: 'bg-gradient-to-r from-amber-200 to-yellow-200',
      accentText: 'text-amber-950',
      accentBorder: 'border-amber-300',
      buttonBg: 'bg-gradient-to-r from-amber-300 to-yellow-300 border border-amber-400 text-amber-950 shadow-xs',
      buttonHover: 'hover:from-amber-400 hover:to-yellow-300',
      stampColor: '#D97706',
      portalLabel: 'Portal II',
    },
    stampTitle: 'Sello de la Lupa Dorada',
    stampMotto: 'Sin datos no hay veredicto',
    materials: [
      'Pasaporte de Expedición y bolígrafo',
      '4 tarjetas de pistas impresas o visibles en pantalla',
      'Plantilla grupal: Pregunta + Hipótesis + Prueba',
      'Temporizador de 3 minutos para el laboratorio de hipótesis',
    ],
    rules: [
      'Revisen todas las tarjetas de evidencia antes de sacar una conclusión precipitada.',
      'Descarten sospechosos que contradigan los registros horarios o las encuestas.',
      'En el reto grupal, redacten una hipótesis clara con la fórmula: "Si..., entonces...".',
    ],
    missionBrief:
      'Investigar es mucho más que buscar en internet: es seguir pistas ordenadas para transformar un problema confuso en una respuesta comprobable.',
    connectionToNext:
      'Cuando investigamos a fondo y entendemos qué falla o qué necesita la humanidad, creamos herramientas concretas para resolverlo: así nace la Tecnología.',
    discoveryTitle: 'Las 5 etapas de toda investigación exitosa',
    discoveryNodes: [
      {
        id: 'res-1',
        era: 'Etapa 1',
        title: 'Plantear el problema y la pregunta',
        summary:
          'No se puede encontrar una respuesta brillante si la pregunta es vaga. Delimitar qué ocurre, dónde y desde cuándo enfoca toda la búsqueda.',
        keyTakeaway: 'Una buena pregunta ya contiene la mitad de la solución.',
        promptQuestion: '¿Qué diferencia hay entre "las ventas bajaron" y "¿por qué bajaron los pedidos los martes en la tarde?"',
      },
      {
        id: 'res-2',
        era: 'Etapa 2',
        title: 'Explorar antecedentes y pistas',
        summary:
          'Revisar registros previos, hablar con quienes viven el problema y observar el entorno evita repetir errores que otros ya descubrieron.',
        keyTakeaway: 'Antes de inventar teorías, escucha los hechos existentes.',
        promptQuestion: '¿A qué tres personas consultarías primero ante un problema en un equipo?',
      },
      {
        id: 'res-3',
        era: 'Etapa 3',
        title: 'Formular una hipótesis',
        summary:
          'Es una suposición informada que explica el fenómeno y puede medirse: relaciona una causa probable con un efecto observable.',
        keyTakeaway: 'Una hipótesis no es un dogma; es una brújula para poner a prueba.',
        promptQuestion: '¿Por qué es valioso que una hipótesis pueda resultar falsa?',
      },
      {
        id: 'res-4',
        era: 'Etapa 4',
        title: 'Recolectar y analizar datos',
        summary:
          'Mediante encuestas, entrevistas, pruebas piloto o bitácoras, se reúne evidencia limpia y se buscan patrones reales en lugar de coincidencias.',
        keyTakeaway: 'Correlación no siempre significa causalidad: hay que verificar el vínculo.',
        promptQuestion: '¿Qué herramienta usarías para medir la satisfacción real de tus clientes?',
      },
      {
        id: 'res-5',
        era: 'Etapa 5',
        title: 'Concluir y comunicar hallazgos',
        summary:
          'El conocimiento solo genera impacto cuando se traduce en decisiones claras, reportes entendibles y acciones concretas.',
        keyTakeaway: 'Investigar sirve para decidir mejor, no para archivar carpetas.',
        promptQuestion: '¿Cómo resumirías un hallazgo complejo en menos de 30 segundos?',
      },
    ],
    gameTitle: 'Detectives de la investigación',
    gameType: 'detective',
    gameInstructions:
      'El Café Tostador "Aurora" perdió el 35% de sus pedidos matutinos en tres semanas aunque la calidad del café sigue intacta. Inspeccionen las 4 pistas y resuelvan el misterio.',
    gameTimerSeconds: 120,
    challengeTitle: 'Reto: Laboratorio de Hipótesis en Equipo',
    challengeScenario:
      'Imaginen que en su centro de estudios o empresa el 40% de los participantes abandona una actividad antes de terminarla. Formulen una pregunta investigativa, una hipótesis y un método de comprobación.',
    challengeHint:
      'Usen la estructura: "Si implementamos [cambio concreto], entonces [resultado medible], porque [razón lógica]".',
    challengeTimerSeconds: 180,
    challengeChecklist: [
      'Definir una pregunta de investigación específica y medible',
      'Redactar una hipótesis con relación causa-efecto clara',
      'Elegir el instrumento de comprobación (encuesta, prueba piloto A/B o entrevista)',
    ],
  },
  {
    id: 3,
    name: 'Estación 3. La Tecnología',
    shortTitle: 'La Tecnología',
    portalName: 'Taller de Engranajes y Circuitos',
    eraLabel: 'Evolución Aplicada · De la Rueda a la IA',
    estimatedMinutes: 14,
    teamRole: 'Ingenieros del Tiempo',
    imageSrc: '/src/assets/images/station_tech_workshop_1796817779119.jpg',
    imageAlt: 'Taller tecnológico cronológico con engranajes, máquina de escribir, circuitos y brazo robótico',
    theme: {
      accentHex: '#1D4ED8',
      accentSoftBg: 'bg-sky-100/75',
      cardBg: 'bg-gradient-to-br from-sky-100/90 via-indigo-50/90 to-violet-100/75',
      headerBg: 'bg-gradient-to-r from-sky-200 to-indigo-200',
      accentText: 'text-sky-950',
      accentBorder: 'border-sky-300',
      buttonBg: 'bg-gradient-to-r from-sky-300 to-indigo-200 border border-sky-400 text-sky-950 shadow-xs',
      buttonHover: 'hover:from-sky-400 hover:to-indigo-300',
      stampColor: '#2563EB',
      portalLabel: 'Portal III',
    },
    stampTitle: 'Sello del Engranaje Cuántico',
    stampMotto: 'Herramientas al servicio humano',
    materials: [
      'Pasaporte de Expedición',
      'Tarjetas de objetos del pasado y del futuro',
      'Hoja de diseño rápido para la solución empresarial',
      'Reloj de 3 minutos para el diseño colaborativo',
    ],
    rules: [
      'Conecten cada invento clásico con su equivalente moderno analizando qué necesidad humana resuelve.',
      'En el combinador de inventos, justifiquen para qué sirve la fusión tecnológica.',
      'Completen el reto proponiendo una mejora real para un proceso empresarial.',
    ],
    missionBrief:
      'La tecnología no son solo pantallas: es cualquier conocimiento convertido en herramienta para ampliar nuestras capacidades y transformar el trabajo.',
    connectionToNext:
      'Tener tecnología potente no basta si todos hacen lo mismo con ella; el verdadero salto ocurre cuando aprendemos a generar ideas originales y disruptivas.',
    discoveryTitle: 'Cuatro saltos tecnológicos que transformaron la empresa',
    discoveryNodes: [
      {
        id: 'tech-1',
        era: 'Era Mecánica',
        title: 'Imprenta y engranajes',
        summary:
          'Permitió multiplicar libros, planos y mediciones precisas. El conocimiento dejó de estar encerrado en pocas manos y aceleró la educación.',
        keyTakeaway: 'Compartir información barata multiplica el progreso colectivo.',
        promptQuestion: '¿Qué proceso hoy sigue haciéndose a mano cuando podría estandarizarse?',
      },
      {
        id: 'tech-2',
        era: 'Revolución Industrial',
        title: 'Motor a vapor y electricidad',
        summary:
          'Reemplazó la fuerza muscular por energía continua, dando origen a fábricas, transporte masivo y logística nacional.',
        keyTakeaway: 'La energía confiable reorganiza ciudades y horarios enteros.',
        promptQuestion: '¿Cómo cambia una empresa cuando acelera sus tiempos de transporte?',
      },
      {
        id: 'tech-3',
        era: 'Era Digital',
        title: 'Computación, internet y nube',
        summary:
          'Conectó equipos globales en segundos, automatizó registros contables y permitió trabajar y vender sin fronteras físicas.',
        keyTakeaway: 'Los datos digitales permiten medir cada paso en tiempo real.',
        promptQuestion: '¿Qué tarea digital ahorra más horas a la semana en un negocio pequeño?',
      },
      {
        id: 'tech-4',
        era: 'Actualidad',
        title: 'Sensores IoT e Inteligencia Artificial',
        summary:
          'Sistemas capaces de detectar fallas antes de que ocurran, personalizar atención al cliente y liberar al talento humano para tareas estratégicas.',
        keyTakeaway: 'La mejor tecnología potencia la creatividad humana, no la reemplaza.',
        promptQuestion: '¿Qué tarea repetitiva delegarías a un asistente inteligente hoy mismo?',
      },
    ],
    gameTitle: 'Tecnología del pasado vs. futuro',
    gameType: 'tech_match',
    gameInstructions:
      'Emparejen los 5 objetos históricos con su evolución tecnológica actual o futura y luego prueben el Combinador de Inventos.',
    gameTimerSeconds: 120,
    challengeTitle: 'Reto: Solución Tecnológica para una Empresa',
    challengeScenario:
      'Elijan un cuello de botella empresarial real y diseñen una solución combinando herramientas tecnológicas viables (sensores, automatización, app móvil o analítica de datos).',
    challengeHint:
      'Piensen primero en el dolor del usuario o trabajador, y después elijan la tecnología más simple que lo resuelve.',
    challengeTimerSeconds: 180,
    challengeChecklist: [
      'Seleccionar el problema operativo a resolver',
      'Combinar al menos dos tecnologías de forma práctica',
      'Explicar el beneficio medible en tiempo, costo o calidad',
    ],
  },
  {
    id: 4,
    name: 'Estación 4. Libro ‘Cómo generar ideas’',
    shortTitle: 'Cómo Generar Ideas',
    portalName: 'La Fábrica de Ideas',
    eraLabel: 'Chispa Creativa · Inspirado en Jack Foster',
    estimatedMinutes: 15,
    teamRole: 'Creadores Disruptivos',
    imageSrc: '/src/assets/images/station_ideas_factory_1796817780311.jpg',
    imageAlt: 'Estudio creativo vibrante con bombillas encendidas, aviones de origami, bloques y bocetos',
    theme: {
      accentHex: '#C2410C',
      accentSoftBg: 'bg-orange-100/75',
      cardBg: 'bg-gradient-to-br from-orange-100/90 via-rose-50/90 to-amber-100/75',
      headerBg: 'bg-gradient-to-r from-orange-200 to-rose-200',
      accentText: 'text-orange-950',
      accentBorder: 'border-orange-300',
      buttonBg: 'bg-gradient-to-r from-orange-300 to-rose-200 border border-orange-400 text-orange-950 shadow-xs',
      buttonHover: 'hover:from-orange-400 hover:to-rose-300',
      stampColor: '#EA580C',
      portalLabel: 'Portal IV',
    },
    stampTitle: 'Sello de la Bombilla Viva',
    stampMotto: 'Combinar lo inesperado',
    materials: [
      'Notas adhesivas o tarjetas en blanco',
      'Marcadores de colores',
      'Cronómetro de 60 segundos para lluvia de ideas contrarreloj',
      'Pasaporte de Expedición',
    ],
    rules: [
      'Durante los 60 segundos de la Fábrica de Ideas está PROHIBIDO criticar o decir "eso no sirve".',
      'Busquen cantidad primero: registren mínimo 3 ideas rápidas usando el disparador creativo.',
      'Luego seleccionen la mejor idea y transfórmenla en una oportunidad real de negocio.',
    ],
    missionBrief:
      'El clásico libro "Cómo generar ideas" enseña que la creatividad no es magia para elegidos: es un hábito de redefinir problemas, jugar y combinar elementos distintos.',
    connectionToNext:
      'Una idea brillante en papel necesita liderazgo, finanzas, cultura y estrategia para sobrevivir en el mercado: así llegamos a la Gestión Empresarial.',
    discoveryTitle: '5 claves del libro “Cómo generar ideas” (Jack Foster)',
    discoveryNodes: [
      {
        id: 'idea-1',
        era: 'Clave 1',
        title: 'Diviértete y sé curioso',
        summary:
          'El miedo y el aburrimiento bloquean la mente. Las mejores ideas nacen cuando te permites jugar, preguntar "¿y por qué no?" y observar otros mundos.',
        keyTakeaway: 'El humor y la curiosidad relajan el cerebro y abren conexiones nuevas.',
        promptQuestion: '¿Qué tema fuera de tu trabajo te apasiona y podría inspirar una idea nueva?',
      },
      {
        id: 'idea-2',
        era: 'Clave 2',
        title: 'Redefine el problema',
        summary:
          'Si preguntas "¿cómo vendemos más lápices?" tendrás respuestas comunes. Si preguntas "¿cómo ayudamos a recordar ideas rápidas?" nacen inventos nuevos.',
        keyTakeaway: 'Cambiar la forma de plantear el reto cambia por completo las soluciones.',
        promptQuestion: 'Reformula un problema cotidiano empezando con "¿De qué otra manera podríamos...?"',
      },
      {
        id: 'idea-3',
        era: 'Clave 3',
        title: 'Una idea es una nueva combinación',
        summary:
          'Foster recuerda a James Webb Young: crear es unir dos elementos conocidos que nunca habían estado juntos (como maleta + ruedas = equipaje rodante).',
        keyTakeaway: 'Cuantas más experiencias diversas reúnas, más combinaciones podrás inventar.',
        promptQuestion: '¿Qué pasaría si combinaras una biblioteca con una cafetería o un gimnasio?',
      },
      {
        id: 'idea-4',
        era: 'Clave 4',
        title: 'Cuestiona todas las suposiciones',
        summary:
          'Muchas reglas existen solo porque "siempre se hizo así". Cuestionar horarios, empaques o formatos revela oportunidades ocultas a plena vista.',
        keyTakeaway: 'Rompe las reglas invisibles antes de empezar a diseñar.',
        promptQuestion: '¿Qué regla "obligatoria" de tu sector podrías eliminar mañana?',
      },
      {
        id: 'idea-5',
        era: 'Clave 5',
        title: 'Acepta el fracaso como combustible',
        summary:
          'Para tener una gran idea necesitas producir muchas ideas mediocres primero y perder el temor a equivocarte frente al grupo.',
        keyTakeaway: 'Cantidad genera calidad cuando suspendes el juicio inicial.',
        promptQuestion: '¿Qué idea descartaste por pena que hoy valdría la pena rescatar?',
      },
    ],
    gameTitle: 'La fábrica de ideas (Contrarreloj)',
    gameType: 'idea_factory',
    gameInstructions:
      'Elijan un reto, activen el reloj de 60 segundos y escriban al menos 3 soluciones originales combinando el disparador creativo sin autocensura.',
    gameTimerSeconds: 60,
    challengeTitle: 'Reto: De Idea Creativa a Modelo de Negocio',
    challengeScenario:
      'Tomen la idea más atrevida que surgió en la Fábrica de Ideas y conviértanla en una propuesta viable para emprender o mejorar una empresa real.',
    challengeHint:
      'Definan claramente: quién pagaría por esto (o qué costo interno ahorra) y por qué es mejor que lo actual.',
    challengeTimerSeconds: 180,
    challengeChecklist: [
      'Definir la propuesta de valor en una frase clara',
      'Identificar al cliente o área beneficiada',
      'Explicar cómo genera ingresos o mejora la eficiencia empresarial',
    ],
  },
  {
    id: 5,
    name: 'Estación 5. Noticia de Gestión Empresarial',
    shortTitle: 'Gestión Empresarial',
    portalName: 'Sala de Redacción Estratégica',
    eraLabel: 'Caso Real 2026 · Innovación y Liderazgo',
    estimatedMinutes: 16,
    teamRole: 'Directores y Periodistas',
    imageSrc: '/src/assets/images/station_business_news_1796817781355.jpg',
    imageAlt: 'Sala de redacción y consejo directivo con periódico, mapa estratégico y piezas de ajedrez',
    theme: {
      accentHex: '#9F1239',
      accentSoftBg: 'bg-pink-100/75',
      cardBg: 'bg-gradient-to-br from-pink-100/90 via-fuchsia-50/90 to-violet-100/80',
      headerBg: 'bg-gradient-to-r from-pink-200 to-fuchsia-200',
      accentText: 'text-rose-950',
      accentBorder: 'border-pink-300',
      buttonBg: 'bg-gradient-to-r from-pink-300 to-fuchsia-200 border border-pink-400 text-rose-950 shadow-xs',
      buttonHover: 'hover:from-pink-400 hover:to-fuchsia-300',
      stampColor: '#DB2777',
      portalLabel: 'Portal V',
    },
    stampTitle: 'Sello del Estratega Maestro',
    stampMotto: 'Visionar, alinear y ejecutar',
    materials: [
      'Dossier de la noticia empresarial 2026 (en pantalla o impreso)',
      'Libreta de periodista para analizar causas e impacto',
      'Tablero de 3 pilares para el Consejo Directivo',
      'Pasaporte de Expedición para el sello final',
    ],
    rules: [
      'Analicen los 4 pilares de la noticia real antes de responder como periodistas.',
      'Evalúen las decisiones de liderazgo, cultura organizacional y productividad involucradas.',
      'Presenten una estrategia administrativa sólida para cerrar la Misión del Conocimiento.',
    ],
    missionBrief:
      'Cerramos el viaje viendo cómo ciencia, investigación, tecnología e ideas cobran vida en una organización real que transforma su liderazgo y productividad.',
    connectionToNext:
      'Has completado el círculo completo: de la curiosidad científica a la dirección estratégica capaz de generar impacto real en la sociedad y las empresas.',
    discoveryTitle: 'Dossier real 2026: Corona Industrial lidera la innovación empresarial',
    discoveryNodes: [
      {
        id: 'news-1',
        era: '¿Qué sucedió?',
        title: 'Primer lugar entre 303 compañías',
        summary:
          'En el Ranking de Innovación Empresarial 2026 de la ANDI (12º Innovation Land Summit en Medellín), Corona Industrial fue reconocida como la empresa más innovadora de Colombia, superando a gigantes financieros, energéticos y tecnológicos.',
        keyTakeaway: 'Sectores tradicionales de manufactura pueden liderar la innovación nacional.',
        promptQuestion: '¿Por qué sorprende que una empresa industrial supere a bancos o firmas digitales?',
      },
      {
        id: 'news-2',
        era: '¿Quiénes participaron?',
        title: 'Ecosistema de 303 empresas y talento interno',
        summary:
          'Participaron 303 compañías de 50 subsectores evaluadas por la ANDI. En el podio acompañaron a Corona Industrial organizaciones como Alpina (2º) y la Fundación Cardio Infantil – La Cardio (3º), destacando sus programas internos como "Campeones de la Innovación".',
        keyTakeaway: 'La innovación sostenida involucra a operarios, ingenieros, diseñadores y directivos.',
        promptQuestion: '¿Qué papel juega un programa interno como "Campeones de la Innovación"?',
      },
      {
        id: 'news-3',
        era: '¿Qué reto se presentó?',
        title: 'Romper silos y unir IA con cultura humana',
        summary:
          'El desafío crítico en manufactura pesada es evitar que la innovación quede encerrada en un solo departamento o que la automatización genere rechazo laboral. Debían integrar tecnología (IA en calidad) con co-creación y formación del personal.',
        keyTakeaway: 'El reto administrativo no es comprar software, sino transformar la cultura operativa.',
        promptQuestion: '¿Qué pasa si una empresa instala tecnología avanzada sin capacitar a su equipo?',
      },
      {
        id: 'news-4',
        era: 'Impacto empresarial',
        title: 'Productividad medible y plataformas como 1200° Corona',
        summary:
          'Las firmas del ranking invirtieron en promedio 5,61% de sus ventas en ciencia, tecnología e innovación y crearon 5.887 empleos especializados. Corona consolidó su sistema de gestión PRISMA y escaló la plataforma de co-creación 1200° Corona hacia múltiples líneas de negocio.',
        keyTakeaway: 'Gestionar bien la innovación convierte la creatividad en ventaja competitiva duradera.',
        promptQuestion: '¿Cómo conecta este caso las cuatro estaciones anteriores del recorrido?',
      },
    ],
    gameTitle: 'Periodistas por un día',
    gameType: 'newsroom',
    gameInstructions:
      'Asuman el rol de periodistas económicos: analicen la noticia de Corona Industrial y la ANDI 2026 para responder 4 preguntas clave sobre gestión y liderazgo.',
    gameTimerSeconds: 120,
    challengeTitle: 'Reto Final: Consejo Directivo Estratégico',
    challengeScenario:
      'Una empresa manufacturera tradicional quiere replicar el éxito del caso real, pero sus empleados temen la automatización y cada área trabaja aislada. Diseñen un plan administrativo en 3 pilares para transformar la empresa.',
    challengeHint:
      'Conecten liderazgo empático, incentivos para ideas internas (como "Campeones") y metas claras de productividad.',
    challengeTimerSeconds: 240,
    challengeChecklist: [
      'Definir la estrategia de liderazgo y comunicación para reducir el miedo al cambio',
      'Crear un mecanismo participativo para captar ideas de todas las áreas',
      'Establecer cómo medirán la productividad y el impacto empresarial',
    ],
  },
];

// Datos específicos de los minijuegos por estación

export const SCIENCE_TRUE_FALSE: TrueFalseQuestion[] = [
  {
    id: 'tf-1',
    statement: 'Una teoría científica es apenas una suposición sin pruebas, igual que una corazonada.',
    isTrue: false,
    hint: 'Piensa en la diferencia entre el uso cotidiano de la palabra "teoría" y su significado en física o biología.',
    explanation:
      'Falso. En ciencia, una teoría (como la gravedad o la evolución) es una explicación ampliamente respaldada por miles de observaciones y experimentos verificables.',
  },
  {
    id: 'tf-2',
    statement: 'Galileo Galilei impulsó la ciencia moderna al demostrar que las ideas deben probarse mediante experimentos y mediciones.',
    isTrue: true,
    hint: 'Siglo XVII: telescopio, planos inclinados y observación directa frente a la autoridad antigua.',
    explanation:
      'Verdadero. Combinar matemáticas con experimentación controlada marcó el nacimiento de la ciencia moderna.',
  },
  {
    id: 'tf-3',
    statement: 'Los rayos nunca caen dos veces en el mismo lugar.',
    isTrue: false,
    hint: 'Piensa en los pararrayos de los rascacielos altos.',
    explanation:
      'Falso. Los edificios altos y pararrayos reciben decenas de impactos al año porque ofrecen el camino de menor resistencia eléctrica.',
  },
  {
    id: 'tf-4',
    statement: 'Si un experimento refuta tu hipótesis inicial, el experimento fracasó y no sirve para la ciencia.',
    isTrue: false,
    hint: 'Descartar caminos equivocados también acerca a la verdad.',
    explanation:
      'Falso. Refutar una hipótesis aporta conocimiento valioso porque evita sostener ideas incorrectas y orienta nuevas preguntas.',
  },
  {
    id: 'tf-5',
    statement: 'La penicilina fue descubierta gracias a que Alexander Fleming observó con atención un moho inesperado en su cultivo.',
    isTrue: true,
    hint: 'La observación preparada convierte un accidente en un hallazgo médico histórico.',
    explanation:
      'Verdadero. Un descuido fortuito se convirtió en el primer antibiótico gracias a la mentalidad científica de observar anomalías.',
  },
  {
    id: 'tf-6',
    statement: 'En un experimento controlado se recomienda cambiar muchas variables al mismo tiempo para ahorrar tiempo.',
    isTrue: false,
    hint: 'Si cambias luz, agua y tierra a la vez, ¿cómo sabrás qué causó el cambio?',
    explanation:
      'Falso. Para identificar causa y efecto con precisión, se aísla una variable independiente mientras las demás permanecen constantes.',
  },
];

export const DETECTIVE_CLUES: DetectiveClue[] = [
  {
    id: 'clue-1',
    label: 'Pista A · Registro de Calidad',
    source: 'Laboratorio de Tueste',
    detail:
      'El proveedor de café, la temperatura de las máquinas y la receta llevan 6 meses exactamente iguales. Las reseñas de sabor siguen en 4.9/5.',
    isKeyEvidence: false,
  },
  {
    id: 'clue-2',
    label: 'Pista B · Bitácora de Horarios',
    source: 'Sistema de Caja (POS)',
    detail:
      'La caída del 35% ocurre exclusivamente entre las 7:30 a. m. y las 9:00 a. m. de lunes a viernes. Los fines de semana las ventas incluso subieron 8%.',
    isKeyEvidence: true,
  },
  {
    id: 'clue-3',
    label: 'Pista C · Observación de Campo',
    source: 'Cámaras y Fila Exterior',
    detail:
      'Hace 3 semanas instalaron una parada de bus exprés frente al local y ahora 15 personas llegan juntas a las 8:00 a. m., pero la fila tarda 11 minutos porque solo hay un datáfono lento.',
    isKeyEvidence: true,
  },
  {
    id: 'clue-4',
    label: 'Pista D · Encuesta Rápida',
    source: 'Clientes de la Zona',
    detail:
      'El 72% de quienes se fueron sin comprar dijeron: "Amo el café de Aurora, pero si demoro más de 5 minutos pierdo el transporte al trabajo".',
    isKeyEvidence: true,
  },
];

export const DETECTIVE_QUESTIONS: DetectiveQuestion[] = [
  {
    id: 'dq-1',
    question: 'Según la evidencia recolectada, ¿cuál es la verdadera causa raíz de la caída en ventas?',
    options: [
      'El café perdió calidad y el proveedor cambió el grano.',
      'El tiempo de espera en hora pico supera la tolerancia de quienes toman el bus.',
      'La competencia bajó los precios los fines de semana.',
    ],
    correctIndex: 1,
    explanation:
      'Las pistas B, C y D muestran que la calidad sigue alta (4.9/5), los fines de semana suben las ventas y el cuello de botella es el pago lento entre 7:30 y 9:00 a. m.',
  },
  {
    id: 'dq-2',
    question: '¿Qué etapa de la investigación fue decisiva para no cometer un error costoso?',
    options: [
      'Cambiar de inmediato el proveedor de café sin revisar los horarios.',
      'Cruzar datos cuantitativos (caja/horarios) con observación y encuestas breves.',
      'Cerrar la cafetería los lunes y martes.',
    ],
    correctIndex: 1,
    explanation:
      'Cruzar datos de caja con observación directa evitó cambiar un producto excelente cuando el problema real era el flujo de atención.',
  },
];

export const TECH_EVOLUTION_PAIRS: TechEvolutionPair[] = [
  {
    id: 'tp-1',
    pastName: 'Ábaco y libros contables de papel',
    pastEra: 'Antigüedad – Siglo XIX',
    pastDescription: 'Registro manual lento y propenso a errores de suma.',
    futureName: 'Software financiero en la nube con analítica en vivo',
    futureEra: 'Siglo XXI',
    futureImpact: 'Permite ver flujo de caja, inventarios y alertas en tiempo real.',
  },
  {
    id: 'tp-2',
    pastName: 'Telégrafo de cables y código Morse',
    pastEra: 'Siglo XIX',
    pastDescription: 'Mensajes cortos punto por punto a través de estaciones fijas.',
    futureName: 'Redes 5G y colaboración remota instantánea',
    futureEra: 'Presente y Futuro',
    futureImpact: 'Conecta equipos globales con video, datos y decisiones sin latencia.',
  },
  {
    id: 'tp-3',
    pastName: 'Telar mecánico manual',
    pastEra: 'Siglo XVIII',
    pastDescription: 'Operación física continua con control visual de fallas.',
    futureName: 'Manufactura inteligente con visión por IA y sensores',
    futureEra: 'Industria 4.0',
    futureImpact: 'Detecta defectos microscópicos en milisegundos y reduce desperdicios.',
  },
  {
    id: 'tp-4',
    pastName: 'Mapa en pergamino y brújula simple',
    pastEra: 'Era de los Navegantes',
    pastDescription: 'Rutas estimadas sin conocimiento del tráfico ni clima adelante.',
    futureName: 'GPS satelital con optimización predictiva de rutas',
    futureEra: 'Logística Moderna',
    futureImpact: 'Ahorra combustible y predice la hora exacta de entrega al cliente.',
  },
  {
    id: 'tp-5',
    pastName: 'Archivo físico en gavetas metálicas',
    pastEra: 'Siglo XX',
    pastDescription: 'Búsqueda manual carpeta por carpeta en un solo edificio.',
    futureName: 'Bases de datos inteligentes con búsqueda semántica',
    futureEra: 'Era de la Información',
    futureImpact: 'Encuentra información crítica en segundos desde cualquier lugar.',
  },
];

export const TECH_INVENTION_PARTS = {
  baseTools: [
    'Sensor de temperatura y humedad',
    'App móvil con código QR',
    'Brazo robótico colaborativo',
    'Asistente de voz con IA',
  ],
  businessTargets: [
    'Bodega de alimentos frescos',
    'Fila de atención al cliente',
    'Taller de empaque artesanal',
    'Capacitación de nuevos empleados',
  ],
};

export const IDEA_BOOK_SPARKS: IdeaBookSpark[] = [
  {
    id: 'sp-1',
    principleNumber: 'Principio 01',
    title: 'Cambia el lente del problema',
    teaching:
      'En "Cómo generar ideas", Jack Foster insiste en redefinir el reto antes de buscar respuestas. Preguntar distinto abre caminos invisibles.',
    tryItNow: 'En vez de "¿cómo hacer una silla más barata?", pregunta "¿cómo descansar cómodamente en espacios mínimos?".',
  },
  {
    id: 'sp-2',
    principleNumber: 'Principio 02',
    title: 'Alimenta tu mente con curiosidad',
    teaching:
      'Las ideas no salen de la nada: son materia prima acumulada leyendo, conversando con gente distinta y observando detalles cotidianos.',
    tryItNow: 'Toma una solución de la naturaleza o de un videojuego y aplícala a una oficina.',
  },
  {
    id: 'sp-3',
    principleNumber: 'Principio 03',
    title: 'Combina dos mundos opuestos',
    teaching:
      'Crear es conectar elementos que ya existían por separado para producir algo sorprendente y útil.',
    tryItNow: 'Une "bicicleta" + "licuadora" = batidos ecológicos en eventos deportivos.',
  },
  {
    id: 'sp-4',
    principleNumber: 'Principio 04',
    title: 'Cuestiona el "siempre se ha hecho así"',
    teaching:
      'El mayor enemigo de la innovación es asumir que las reglas actuales son leyes de la física.',
    tryItNow: '¿Quién dijo que un restaurante debe tener menú impreso o mesas fijas?',
  },
  {
    id: 'sp-5',
    principleNumber: 'Principio 05',
    title: 'Pierde el miedo al error temprano',
    teaching:
      'Los grandes creadores producen muchas ideas malas sin vergüenza para poder descubrir las dos joyas escondidas.',
    tryItNow: 'Escribe 5 ideas absurdas en 30 segundos y rescata lo valioso de cada una.',
  },
];

export const IDEA_FACTORY_PROMPTS: IdeaFactoryPrompt[] = [
  {
    id: 'if-1',
    problem: 'Muchos estudiantes olvidan llevar sus materiales o tareas a clase y pierden el ritmo del equipo.',
    constraint: 'Disparador creativo: Debe funcionar sin internet y usar algo que quepa en un bolsillo.',
    sparkHint: 'Piensa en tarjetas táctiles, pulseras modulares, códigos de color o intercambios comunitarios.',
  },
  {
    id: 'if-2',
    problem: 'En una tienda de barrio se desperdicia el 20% de las frutas maduras al final del día.',
    constraint: 'Disparador creativo: Conviértelo en una experiencia divertida o en un producto completamente nuevo.',
    sparkHint: 'Cajas sorpresa nocturnas, batidos exprés, suscripciones vecinales o cocina en vivo.',
  },
  {
    id: 'if-3',
    problem: 'Las reuniones de trabajo duran más de una hora y la mayoría termina sin acuerdos claros.',
    constraint: 'Disparador creativo: Inspírate en un deporte o juego de mesa con reglas estrictas de tiempo.',
    sparkHint: 'Tarjetas amarillas, turnos de 90 segundos, tablero visual de decisiones o reuniones de pie.',
  },
];

export const NEWS_PILLARS: NewsPillar[] = [
  {
    id: 'np-1',
    label: 'Qué sucedió',
    headline: 'Corona Industrial: Empresa más innovadora 2026',
    content:
      'Durante el 12º Innovation Land Summit en Medellín, la ANDI reconoció a Corona Industrial con el primer puesto del Ranking de Innovación Empresarial 2026, destacando su capacidad de transformar manufactura tradicional en innovación constante.',
    dataPoint: 'Puesto #1 entre 303 compañías evaluadas',
  },
  {
    id: 'np-2',
    label: 'Quiénes participaron',
    headline: '303 empresas de 50 subsectores económicos',
    content:
      'El ranking reunió a 303 organizaciones en 13 departamentos. El podio general estuvo integrado por Corona Industrial (1º), Alpina (2º) y Fundación Cardio Infantil – La Cardio (3º), demostrando diversidad de industrias.',
    dataPoint: '5,61% promedio de ventas invertido en CTI',
  },
  {
    id: 'np-3',
    label: 'Problema o situación',
    headline: 'Superar la inercia de la industria pesada',
    content:
      'Históricamente la innovación se asociaba solo al software. El reto directivo era convertir la creatividad en un hábito de toda la planta, integrando Inteligencia Artificial en control de calidad sin desconectar ni desplazar al talento humano.',
    dataPoint: 'Reto cultural: innovación transversal, no aislada',
  },
  {
    id: 'np-4',
    label: 'Impacto empresarial',
    headline: 'Plataformas 1200° Corona, PRISMA y empleo',
    content:
      'Corona escaló su modelo de co-creación 1200° Corona desde vajillas hacia soluciones arquitectónicas y mobiliario, operando con sistemas internos como PRISMA y "Campeones de la Innovación". En conjunto, el ecosistema generó 5.887 nuevos empleos especializados.',
    dataPoint: '5.887 empleos en Ciencia, Tecnología e Innovación',
  },
];

export const NEWS_QUIZ_QUESTIONS: NewsQuizQuestion[] = [
  {
    id: 'nq-1',
    question: '¿Qué demuestra el triunfo de Corona Industrial en el Ranking ANDI 2026 frente a empresas de tecnología o banca?',
    options: [
      'Que solo las empresas de software pueden innovar con éxito.',
      'Que la manufactura tradicional puede liderar la innovación cuando une estrategia, cultura y tecnología.',
      'Que la innovación depende únicamente de comprar maquinaria nueva cada año.',
    ],
    correctIndex: 1,
    explanation:
      'La noticia destaca que la clave fue hacer de la innovación una capacidad transversal conectada con la cultura y la estrategia de negocio.',
  },
  {
    id: 'nq-2',
    question: '¿Para qué implementó la compañía programas internos como "Campeones de la Innovación" y el sistema PRISMA?',
    options: [
      'Para que los empleados participen activamente generando y acelerando ideas en todas las áreas.',
      'Para reemplazar al departamento de ventas por completo.',
      'Para reducir la inversión en capacitación del personal.',
    ],
    correctIndex: 0,
    explanation:
      'Estos programas convierten la generación de ideas en una práctica de toda la organización, conectando directamente con el liderazgo participativo.',
  },
  {
    id: 'nq-3',
    question: '¿Cuál es el mayor desafío de liderazgo cuando se introduce Inteligencia Artificial en procesos productivos?',
    options: [
      'Ocultar los resultados financieros a los equipos operativos.',
      'Alinear la formación del talento humano para que colabore con las nuevas herramientas.',
      'Eliminar la comunicación entre áreas para acelerar decisiones.',
    ],
    correctIndex: 1,
    explanation:
      'Las organizaciones resilientes cierran la brecha de habilidades capacitando a su gente, logrando productividad real con liderazgo empático.',
  },
  {
    id: 'nq-4',
    question: '¿Cómo se refleja el modelo "1200° Corona" en la gestión empresarial?',
    options: [
      'Como un ejemplo de co-creación y diversificación que llevó una capacidad de vajillas a nuevas líneas de negocio.',
      'Como una campaña temporal sin impacto en productos reales.',
      'Como un sistema exclusivo para reducir el horario laboral.',
    ],
    correctIndex: 0,
    explanation:
      '1200° Corona evolucionó de un proyecto puntual de personalización a una plataforma estratégica expandida a revestimientos y soluciones arquitectónicas.',
  },
];

export const SURPRISE_QUESTIONS: SurpriseQuestion[] = [
  {
    id: 'surp-1',
    afterStation: 1,
    title: 'Portal Relámpago I · Curiosidad Científica',
    question:
      'Antes de cruzar hacia La Investigación: ¿Qué famosa científica ganó dos Premios Nobel en distintas áreas (Física y Química) gracias a su rigor experimental?',
    options: ['Ada Lovelace', 'Marie Curie', 'Rosalind Franklin'],
    correctIndex: 1,
    rewardPoints: 50,
    explanation:
      '¡Correcto! Marie Curie es la única persona en ganar premios Nobel en dos ciencias diferentes, demostrando el poder de la constancia investigativa.',
  },
  {
    id: 'surp-2',
    afterStation: 2,
    title: 'Portal Relámpago II · Ojo de Detective',
    question:
      'Si descubres que los días con mayor venta de helados también sube el número de personas usando gafas de sol, ¿puedes afirmar que los helados causan usar gafas?',
    options: [
      'Sí, los datos siempre prueban causalidad directa.',
      'No, ambos responden a una tercera variable común: el calor y el sol.',
      'Solo si se venden helados de chocolate.',
    ],
    correctIndex: 1,
    rewardPoints: 50,
    explanation:
      'Exacto: en investigación distinguimos correlación de causalidad para no sacar conclusiones erróneas.',
  },
  {
    id: 'surp-3',
    afterStation: 3,
    title: 'Portal Relámpago III · Salto Creativo',
    question:
      '¿Qué invento cotidiano nació al combinar el velcro natural de las semillas de bardana con la observación bajo el microscopio?',
    options: ['El cierre de velcro (gancho y bucle)', 'La cremallera metálica', 'El pegamento líquido'],
    correctIndex: 0,
    rewardPoints: 50,
    explanation:
      'En 1941 George de Mestral observó cómo se adherían los cardos al pelo de su perro y transformó ciencia + observación en tecnología cotidiana.',
  },
  {
    id: 'surp-4',
    afterStation: 4,
    title: 'Portal Relámpago IV · Visión Estratégica',
    question:
      '¿Qué porcentaje promedio de sus ventas destinaron a Ciencia, Tecnología e Innovación las empresas del Ranking ANDI 2026?',
    options: ['0,5%', '5,61%', '45%'],
    correctIndex: 1,
    rewardPoints: 50,
    explanation:
      'Las 303 compañías evaluadas destinaron en promedio el 5,61% de sus ventas a CTI, impulsando miles de empleos especializados.',
  },
];

export const EVOLUTION_CHAIN = [
  {
    step: '01',
    title: 'Ciencia',
    verb: 'Comprende',
    description: 'Observa la realidad y formula principios verificables sobre cómo funciona el mundo.',
  },
  {
    step: '02',
    title: 'Investigación',
    verb: 'Indaga',
    description: 'Ordena preguntas, pistas, hipótesis y datos para resolver problemas concretos.',
  },
  {
    step: '03',
    title: 'Tecnología',
    verb: 'Construye',
    description: 'Convierte los hallazgos en herramientas, máquinas y sistemas digitales útiles.',
  },
  {
    step: '04',
    title: 'Generar Ideas',
    verb: 'Reinventa',
    description: 'Combina conocimiento y tecnología con creatividad para crear oportunidades originales.',
  },
  {
    step: '05',
    title: 'Gestión Empresarial',
    verb: 'Transforma',
    description: 'Organiza talento, liderazgo y estrategia para llevar las innovaciones al mercado real.',
  },
];
