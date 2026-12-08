export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export type QuizBank = {
  moduleId: string;
  passingScore: number;
  questionsPerSession: number;
  questions: QuizQuestion[];
};

export const quizBanks: QuizBank[] = [
  // ── CORE VALUES — EN ──────────────────────────────────────────────────────
  {
    moduleId: "core-values-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "cv-01",
        question: "What are DTEC's five core values?",
        options: [
          "Speed, Cost, Quality, Trust, Teamwork",
          "Trust, Teamwork, Quality, Safety, Respect",
          "Safety, Speed, Profit, Respect, Trust",
          "Teamwork, Trust, Compliance, Speed, Quality",
        ],
        correctIndex: 1,
      },
      {
        id: "cv-02",
        question: "True or False: If you make a mistake on the job, the safest move is to stay quiet about it so you don't get in trouble.",
        options: ["True", "False"],
        correctIndex: 1,
      },
      {
        id: "cv-03",
        question: "Which of these best reflects DTEC's definition of Quality?",
        options: [
          "Quality only matters for the erosion and sediment control devices we install",
          "Quality applies to our installs, but also to how we drive, communicate with clients, and keep our workspace",
          "Quality is mostly the supervisor's job to check",
          "Quality means doing things fast above all else",
        ],
        correctIndex: 1,
      },
      {
        id: "cv-04",
        question: "True or False: If you see a coworker taking a safety shortcut, it's not your place to say anything since it's their job, not yours.",
        options: ["True", "False"],
        correctIndex: 1,
      },
      {
        id: "cv-05",
        question: "True or False: Having a past that includes incarceration, gang affiliation, or a struggle with drugs or alcohol automatically disqualifies someone from working at DTEC.",
        options: ["True", "False"],
        correctIndex: 1,
      },
      {
        id: "cv-06",
        question: "What is an IDP, and who can help you create one?",
        options: [
          "An Individual Development Plan you build with your supervisor or DTEC's trainer",
          "An Incident Documentation Packet filed by your supervisor after a safety event",
          "An Internal Discipline Policy managed solely by HR",
          "An Inspection and Damage Photo log kept by the field crew",
        ],
        correctIndex: 0,
      },
    ],
  },

  // ── CORE VALUES — ES ──────────────────────────────────────────────────────
  {
    moduleId: "core-values-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "cv-es-01",
        question: "¿Cuáles son los cinco valores fundamentales de DTEC?",
        options: [
          "Velocidad, Costo, Calidad, Confianza, Trabajo en Equipo",
          "Confianza, Trabajo en Equipo, Calidad, Seguridad, Respeto",
          "Seguridad, Velocidad, Ganancia, Respeto, Confianza",
          "Trabajo en Equipo, Confianza, Cumplimiento, Velocidad, Calidad",
        ],
        correctIndex: 1,
      },
      {
        id: "cv-es-02",
        question: "Verdadero o Falso: Si cometes un error en el trabajo, lo más seguro es quedarte callado para no meterte en problemas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
      },
      {
        id: "cv-es-03",
        question: "¿Cuál de estas opciones refleja mejor la definición de Calidad de DTEC?",
        options: [
          "La calidad solo importa en los dispositivos de control de erosión y sedimento que instalamos",
          "La calidad aplica a nuestras instalaciones, pero también a cómo manejamos, nos comunicamos con los clientes y mantenemos nuestro espacio de trabajo",
          "La calidad es principalmente responsabilidad del supervisor",
          "La calidad significa hacer las cosas rápido por encima de todo",
        ],
        correctIndex: 1,
      },
      {
        id: "cv-es-04",
        question: "Verdadero o Falso: Si ves a un compañero tomando un atajo de seguridad, no es tu lugar decir nada porque es su trabajo, no el tuyo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
      },
      {
        id: "cv-es-05",
        question: "Verdadero o Falso: Tener un pasado que incluye encarcelamiento, afiliación a pandillas o lucha con drogas o alcohol automáticamente descalifica a alguien para trabajar en DTEC.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
      },
      {
        id: "cv-es-06",
        question: "¿Qué es un IDP, y quién puede ayudarte a crear uno?",
        options: [
          "Un Plan de Desarrollo Individual que construyes con tu supervisor o el capacitador de DTEC",
          "Un Paquete de Documentación de Incidentes que llena tu supervisor después de un evento de seguridad",
          "Una Política de Disciplina Interna manejada únicamente por Recursos Humanos",
          "Un registro de Inspección y Fotos de Daños que mantiene el equipo de campo",
        ],
        correctIndex: 0,
      },
    ],
  },

  // ── THE DTEC WAY — EN ─────────────────────────────────────────────────────
  {
    moduleId: "dtec-way-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "dw-01",
        question: "Why do we put 4–5 staples on a diagonal when attaching silt fence fabric to stakes?",
        options: [
          "Because the client asked for it on every job",
          "If the top of the fabric stays attached, all of the fabric stays attached — it looks good, performs well, and saves maintenance trips",
          "To use up extra staples",
          "It is only required in Denver",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-02",
        question: "True or False: The DTEC Way says you should always pound stakes by hand to prove you're tough.",
        options: ["True", "False"],
        correctIndex: 1,
      },
      {
        id: "dw-03",
        question: "Your Team Lead has to make the final call on an install. What does the DTEC Way expect first?",
        options: [
          "Decide fast and don't ask anyone",
          "Listen to the installers' ideas and consider them before deciding",
          "Let the newest installer decide",
          "Call the client for every decision",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-04",
        question: "DTEC damages property on a project. What is the DTEC Way?",
        options: [
          "Say nothing unless the client notices",
          "Blame another trade",
          "Admit the mistake and make it right, even if it's costly",
          "Fix it only if it's cheap",
        ],
        correctIndex: 2,
      },
      {
        id: "dw-05",
        question: "You see something at work that could be better. What should you do?",
        options: [
          "Complain to your crew about it",
          "Propose a solution — and if the first idea doesn't work, try again",
          "Ignore it, it's not your job",
          "Blame whoever caused it",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-06",
        question: "True or False: One difficult DTEC employee can make a client forget all the good work the rest of the team has done.",
        options: ["True", "False"],
        correctIndex: 0,
      },
      {
        id: "dw-07",
        question: "What is an IDP?",
        options: [
          "An Individual Development Plan you make with your supervisor to grow job skills and personal skills",
          "An Inspection Daily Photo log",
          "An Install Detail Packet from the engineer",
          "An Incident Discipline Policy",
        ],
        correctIndex: 0,
      },
      {
        id: "dw-08",
        question: "You need time off for a family matter. What does the DTEC Way ask of you?",
        options: [
          "Just don't show up",
          "Be clear with your supervisor and team about how and when you need time off",
          "Wait until the season is over",
          "Family needs never come before work",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ── THE DTEC WAY — ES ─────────────────────────────────────────────────────
  {
    moduleId: "dtec-way-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "dw-es-01",
        question: "¿Por qué ponemos de 4 a 5 grapas en diagonal al fijar la tela de silt fence a las estacas?",
        options: [
          "Porque el cliente lo pide en todos los trabajos",
          "Si la parte de arriba de la tela se queda fija, toda la tela se queda fija — se ve bien, funciona bien y ahorra viajes de mantenimiento",
          "Para gastar las grapas que sobran",
          "Solo se requiere en Denver",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-es-02",
        question: "Cierto o Falso: La Manera DTEC dice que siempre debes clavar estacas a mano para demostrar que eres fuerte.",
        options: ["Cierto", "Falso"],
        correctIndex: 1,
      },
      {
        id: "dw-es-03",
        question: "Tu Líder de Equipo tiene que tomar la decisión final en una instalación. ¿Qué espera primero la Manera DTEC?",
        options: [
          "Decidir rápido sin preguntar a nadie",
          "Escuchar las ideas de los instaladores y considerarlas antes de decidir",
          "Dejar que decida el instalador más nuevo",
          "Llamar al cliente para cada decisión",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-es-04",
        question: "DTEC daña una propiedad en un proyecto. ¿Cuál es la Manera DTEC?",
        options: [
          "No decir nada a menos que el cliente se dé cuenta",
          "Culpar a otro contratista",
          "Admitir el error y corregirlo, aunque cueste caro",
          "Arreglarlo solo si sale barato",
        ],
        correctIndex: 2,
      },
      {
        id: "dw-es-05",
        question: "Ves algo en el trabajo que podría estar mejor. ¿Qué debes hacer?",
        options: [
          "Quejarte con tu cuadrilla",
          "Proponer una solución — y si la primera idea no funciona, intentar otra vez",
          "Ignorarlo, no es tu trabajo",
          "Culpar a quien lo causó",
        ],
        correctIndex: 1,
      },
      {
        id: "dw-es-06",
        question: "Cierto o Falso: Un solo empleado difícil de DTEC puede hacer que un cliente olvide todo el buen trabajo del resto del equipo.",
        options: ["Cierto", "Falso"],
        correctIndex: 0,
      },
      {
        id: "dw-es-07",
        question: "¿Qué es un IDP?",
        options: [
          "Un Plan de Desarrollo Individual que haces con tu supervisor para crecer en habilidades del trabajo y personales",
          "Un registro diario de fotos de inspección",
          "Un paquete de detalles de instalación del ingeniero",
          "Una política de disciplina por incidentes",
        ],
        correctIndex: 0,
      },
      {
        id: "dw-es-08",
        question: "Necesitas tiempo libre por un asunto familiar. ¿Qué te pide la Manera DTEC?",
        options: [
          "Simplemente no llegar",
          "Ser claro con tu supervisor y tu equipo sobre cómo y cuándo necesitas tiempo libre",
          "Esperar a que termine la temporada",
          "La familia nunca va primero que el trabajo",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ── MODULE 00 — EN ────────────────────────────────────────────────────────
  {
    moduleId: "00-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "en-01",
        question: "What is stormwater runoff?",
        options: [
          "Treated wastewater released from construction sites",
          "Rain and snowmelt that flows over land instead of soaking in",
          "Underground water that seeps into storm drains",
          "Water used to clean construction equipment on site",
        ],
        correctIndex: 1,
      },
      {
        id: "en-02",
        question: "According to the training, stormwater is the _____ source of water quality impairment in the U.S.",
        options: ["Second largest", "Third largest", "#1", "Fourth largest"],
        correctIndex: 2,
      },
      {
        id: "en-03",
        question: "What does BMP stand for?",
        options: [
          "Basic Management Plan",
          "Bureau of Management and Permits",
          "Building Maintenance Protocol",
          "Best Management Practice",
        ],
        correctIndex: 3,
      },
      {
        id: "en-04",
        question: "What does NPDES stand for?",
        options: [
          "National Permit for Discharge and Environmental Standards",
          "National Pollutant Discharge Elimination System",
          "Northwest Pollution and Drainage Enforcement System",
          "National Program for Drainage and Environmental Safety",
        ],
        correctIndex: 1,
      },
      {
        id: "en-05",
        question: "Which agency administers Colorado's CDPS stormwater permit program?",
        options: [
          "EPA Region 8",
          "CDPHE — Colorado's state health department",
          "Colorado Department of Transportation (CDOT)",
          "Colorado Division of Water Resources",
        ],
        correctIndex: 1,
      },
      {
        id: "en-06",
        question: "What historic event directly led to the passage of the Clean Water Act?",
        options: [
          "The Love Canal chemical disaster",
          "The Deepwater Horizon oil spill",
          "The Three Mile Island nuclear accident",
          "The Cuyahoga River catching fire",
        ],
        correctIndex: 3,
      },
      {
        id: "en-07",
        question: "In what year was the Clean Water Act passed?",
        options: ["1948", "1965", "1972", "1987"],
        correctIndex: 2,
      },
      {
        id: "en-08",
        question: "How many acres of land disturbance require NPDES permit coverage?",
        options: ["5 acres or more", "2 acres or more", "10 acres or more", "1 acre or more"],
        correctIndex: 3,
      },
      {
        id: "en-09",
        question: "How often must site inspections be conducted under the CDPS permit?",
        options: ["Every 7 days", "Every 21 days", "Every 14 days", "Every 30 days"],
        correctIndex: 2,
      },
      {
        id: "en-10",
        question: "What is the maximum fine per day per violation that CDPHE can issue?",
        options: ["$5,000", "$10,000", "$25,000", "$50,000"],
        correctIndex: 2,
      },
      {
        id: "en-11",
        question: "What does NOI stand for in the context of stormwater permits?",
        options: [
          "Notice of Inspection",
          "National Operations Index",
          "Notice of Intent",
          "Notice of Infraction",
        ],
        correctIndex: 2,
      },
      {
        id: "en-12",
        question: "Which of the following inspectors can issue a stop-work order directly on a construction site?",
        options: [
          "Only federal EPA inspectors",
          "Only CDPHE state inspectors",
          "Local MS4 inspectors (city/county)",
          "Only the project general contractor",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── MODULE 00 — ES ────────────────────────────────────────────────────────
  {
    moduleId: "00-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "es-01",
        question: "¿Qué es el agua de lluvia (stormwater runoff)?",
        options: [
          "Aguas residuales tratadas liberadas desde sitios de construcción",
          "La lluvia y el deshielo que corre por el suelo en lugar de absorberse",
          "Agua subterránea que se filtra en los desagüés pluviales",
          "Agua usada para limpiar el equipo de construcción en obra",
        ],
        correctIndex: 1,
      },
      {
        id: "es-02",
        question: "Según la capacitación, el agua de lluvia es la _____ causa de contaminación del agua en EE.UU.",
        options: ["Segunda mayor", "Tercera mayor", "Cuarta mayor", "#1"],
        correctIndex: 3,
      },
      {
        id: "es-03",
        question: "¿Qué significa BMP?",
        options: [
          "Plan Básico de Manejo",
          "Buró de Manejo y Permisos",
          "Best Management Practice (Mejor Práctica de Manejo)",
          "Protocolo de Mantenimiento de Construcción",
        ],
        correctIndex: 2,
      },
      {
        id: "es-04",
        question: "¿Qué significa NPDES?",
        options: [
          "Norma de Permisos para Descargas y Estándares Ambientales",
          "Sistema Nacional de Permisos para Desagüe y Seguridad",
          "National Pollutant Discharge Elimination System",
          "Programa Nacional para Drenaje y Seguridad Ambiental",
        ],
        correctIndex: 2,
      },
      {
        id: "es-05",
        question: "¿Qué agencia administra el programa de permisos CDPS de Colorado?",
        options: [
          "EPA Región 8",
          "Departamento de Transporte de Colorado (CDOT)",
          "División de Recursos Hídricos de Colorado",
          "CDPHE — el departamento de salud del estado",
        ],
        correctIndex: 3,
      },
      {
        id: "es-06",
        question: "¿Qué evento histórico llevó directamente a la aprobación de la Ley de Agua Limpia?",
        options: [
          "El desastre químico de Love Canal",
          "El derrame de petróleo de Deepwater Horizon",
          "El incendio del río Cuyahoga",
          "El accidente nuclear de Three Mile Island",
        ],
        correctIndex: 2,
      },
      {
        id: "es-07",
        question: "¿En qué año se aprobó la Ley de Agua Limpia?",
        options: ["1948", "1965", "1987", "1972"],
        correctIndex: 3,
      },
      {
        id: "es-08",
        question: "¿Cuántos acres de perturbación de terreno requieren cobertura de permiso NPDES?",
        options: ["5 acres o más", "2 acres o más", "1 acre o más", "10 acres o más"],
        correctIndex: 2,
      },
      {
        id: "es-09",
        question: "¿Con qué frecuencia se deben realizar inspecciones bajo el permiso CDPS?",
        options: ["Cada 7 días", "Cada 21 días", "Cada 30 días", "Cada 14 días"],
        correctIndex: 3,
      },
      {
        id: "es-10",
        question: "¿Cuál es la multa máxima por día por violación que puede emitir CDPHE?",
        options: ["$5,000", "$10,000", "$50,000", "$25,000"],
        correctIndex: 3,
      },
      {
        id: "es-11",
        question: "¿Qué significa NOI en el contexto de los permisos de agua de lluvia?",
        options: [
          "Notificación de Inspección",
          "Índice Nacional de Operaciones",
          "Notice of Intent (Aviso de Intención)",
          "Notificación de Infracción",
        ],
        correctIndex: 2,
      },
      {
        id: "es-12",
        question: "¿Cuál de los siguientes inspectores puede emitir una orden de paro de obra directamente en el sitio?",
        options: [
          "Solo inspectores federales de la EPA",
          "Solo inspectores estatales de CDPHE",
          "Solo el contratista general del proyecto",
          "Inspectores MS4 locales (ciudad/condado)",
        ],
        correctIndex: 3,
      },
    ],
  },

  // ── MODULE 01 — EN ────────────────────────────────────────────────────────
  {
    moduleId: "01-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "03-en-01",
        question: "What is the difference between erosion and sediment?",
        options: [
          "They are the same thing — both refer to soil washing off a site",
          "Erosion is the process of soil moving; sediment is the result — soil that already moved",
          "Erosion is the dirt on the street; sediment is the process of it getting there",
          "Erosion only happens on steep slopes; sediment only happens near water",
        ],
        correctIndex: 1,
      },
      {
        id: "03-en-02",
        question: "What is erosion?",
        options: [
          "Soil particles that have settled in a storm drain or creek",
          "The mud left on a road after a rainstorm",
          "The process of wind and water picking up and carrying soil away",
          "A chemical pollutant leaving a construction site",
        ],
        correctIndex: 2,
      },
      {
        id: "03-en-03",
        question: "What is sediment?",
        options: [
          "The process of water carrying soil downhill",
          "A type of BMP used on steep slopes",
          "A stormwater permit issued by CDPHE",
          "Soil that has been eroded and deposited somewhere it doesn't belong",
        ],
        correctIndex: 3,
      },
      {
        id: "03-en-04",
        question: "What is the job of an erosion control BMP?",
        options: [
          "Catch soil that is already moving and keep it on site",
          "Keep soil from moving in the first place",
          "Treat stormwater before it leaves the site",
          "Mark the site boundary for CDPHE inspectors",
        ],
        correctIndex: 1,
      },
      {
        id: "03-en-05",
        question: "Which of the following is an example of an erosion control BMP?",
        options: [
          "Silt fence",
          "Straw wattles",
          "Inlet protection",
          "Erosion control blanket (ECB)",
        ],
        correctIndex: 3,
      },
      {
        id: "03-en-06",
        question: "Which of the following is an example of a sediment control BMP?",
        options: [
          "Erosion control blanket (ECB)",
          "Hydraulic mulch (hydromulch)",
          "Silt fence",
          "Hydroseeding",
        ],
        correctIndex: 2,
      },
      {
        id: "03-en-07",
        question: "Besides soil, what other pollutants can leave a construction site in runoff?",
        options: [
          "Only dust — liquid pollutants sink into the ground",
          "Nothing — CDPS permits only regulate sediment",
          "Hydraulic oil, diesel, and gas from equipment",
          "Only materials stored in a concrete washout area",
        ],
        correctIndex: 2,
      },
      {
        id: "03-en-08",
        question: "According to the training, what is the best strategy for managing sediment on a construction site?",
        options: [
          "Install sediment control BMPs and remove them before inspections",
          "Stop erosion at the source — then use sediment control BMPs as a backup",
          "Focus only on sediment control since erosion control is the owner's responsibility",
          "Wait for a rain event, then install BMPs where runoff is visible",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ── MODULE 01 — ES ────────────────────────────────────────────────────────
  {
    moduleId: "01-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "03-es-01",
        question: "¿Cuál es la diferencia entre erosión y sedimento?",
        options: [
          "Son lo mismo — ambos se refieren a tierra que se lava de una obra",
          "La erosión es la tierra en la calle; el sedimento es el proceso de cómo llegó ahí",
          "La erosión solo ocurre en pendientes; el sedimento solo ocurre cerca del agua",
          "La erosión es el proceso de la tierra moviéndose; el sedimento es el resultado — tierra que ya se movió",
        ],
        correctIndex: 3,
      },
      {
        id: "03-es-02",
        question: "¿Qué es la erosión?",
        options: [
          "Partículas de tierra que se asentaron en una alcantarilla o arroyo",
          "El proceso en que el viento y el agua levantan y arrastran la tierra",
          "El lodo que queda en la calle después de una lluvia",
          "Un contaminante químico que sale de una obra de construcción",
        ],
        correctIndex: 1,
      },
      {
        id: "03-es-03",
        question: "¿Qué es el sedimento?",
        options: [
          "El proceso del agua llevando tierra cuesta abajo",
          "Un tipo de BMP usado en pendientes pronunciadas",
          "Tierra que fue erosionada y depositada donde no debe estar",
          "Un permiso de aguas pluviales emitido por CDPHE",
        ],
        correctIndex: 2,
      },
      {
        id: "03-es-04",
        question: "¿Cuál es la función de un BMP de control de erosión?",
        options: [
          "Atrapar la tierra que ya se está moviendo y mantenerla en el sitio",
          "Evitar que la tierra se mueva desde un principio",
          "Tratar el agua de lluvia antes de que salga del sitio",
          "Marcar el límite del sitio para los inspectores de CDPHE",
        ],
        correctIndex: 1,
      },
      {
        id: "03-es-05",
        question: "¿Cuál de los siguientes es un ejemplo de BMP de control de erosión?",
        options: [
          "Cerca de limo (silt fence)",
          "Rollos de paja (wattles)",
          "Manta de control de erosión (ECB)",
          "Protección de alcantarillas",
        ],
        correctIndex: 2,
      },
      {
        id: "03-es-06",
        question: "¿Cuál de los siguientes es un ejemplo de BMP de control de sedimento?",
        options: [
          "Manta de control de erosión (ECB)",
          "Mulch hidráulico (hydromulch)",
          "Hidrosiembra",
          "Cerca de limo (silt fence)",
        ],
        correctIndex: 3,
      },
      {
        id: "03-es-07",
        question: "Además de la tierra, ¿qué otros contaminantes pueden salir de una obra con el agua de lluvia?",
        options: [
          "Solo polvo — los contaminantes líquidos se absorben en el suelo",
          "Nada — los permisos CDPS solo regulan el sedimento",
          "Solo materiales almacenados en el área de lavado de concreto",
          "Aceite hidráulico, diesel y gasolina de la maquinaria",
        ],
        correctIndex: 3,
      },
      {
        id: "03-es-08",
        question: "Según la capacitación, ¿cuál es la mejor estrategia para manejar el sedimento en una obra?",
        options: [
          "Instalar BMPs de sedimento y quitarlos antes de las inspecciones",
          "Esperar una lluvia y luego instalar BMPs donde se vea el escurrimiento",
          "Detener la erosión en el origen — y usar BMPs de sedimento como respaldo",
          "Enfocarse solo en el sedimento porque el control de erosión es responsabilidad del dueño",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── MODULE 02 — SILT FENCE — EN ──────────────────────────────────────────
  {
    moduleId: "02-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "sf-en-01",
        question: "What does silt fence actually do?",
        options: [
          "Stops soil from moving in the first place",
          "Catches soil that's already moving and lets water pond so sediment drops out",
          "Treats polluted water chemically before it leaves the site",
          "Replaces the need for a SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-02",
        question: "Under the standard spec (most municipalities), what is the minimum trench size for silt fence?",
        options: [
          "6 inches deep x 4 inches wide",
          "10 inches deep x 4 inches wide",
          "4 inches deep x 6 inches wide",
          "12 inches deep x 6 inches wide",
        ],
        correctIndex: 0,
      },
      {
        id: "sf-en-03",
        question: "On a Parker Spec job, how deep must the trench be, and what extra material is required?",
        options: [
          "6 inches deep, no extra material",
          "10 inches deep, with lath stapled to the uphill side of the fabric",
          "8 inches deep, with wire mesh backing",
          "10 inches deep, with a second layer of fabric",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-04",
        question: "What is DTEC's stake spacing standard, and how does it compare to most specs?",
        options: [
          "10 feet — the same as most specs",
          "8 feet — tighter than the 10 feet most specs allow",
          "12 feet — looser than most specs",
          "6 feet — DTEC doesn't follow a fixed spacing",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-05",
        question: "What are the three methods DTEC uses to install silt fence?",
        options: [
          "Hand trench, Trencher (skid / walk-behind), Tommy attachment",
          "Hand trench, Excavator, Silt sock",
          "Trencher, Hydroseeder, Rock check dam",
          "Tommy attachment, Wattle roller, Hand trench",
        ],
        correctIndex: 0,
      },
      {
        id: "sf-en-06",
        question: "What is the DTEC staple pattern, and why does it matter?",
        options: [
          "2 staples straight across — it's the fastest method",
          "4–5 staples on a diagonal across the fabric threads — if the top stays attached, all of it stays attached",
          "1 staple per stake — enough to hold posts, not fabric",
          "Staples aren't used; zip ties are the DTEC standard",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-07",
        question: "On the Tommy attachment method, what should you do if the ground is too hard, compacted, or rocky?",
        options: [
          "Switch immediately to a hand trench",
          "Run the Tommy through without fabric first to loosen the line, then make the install pass",
          "Add extra stakes to compensate",
          "Skip that section and note it in the SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-08",
        question: "What does the red seam on Talon TSF-GA-C fabric tell you?",
        options: [
          "It marks where the fabric was manufactured",
          "It's a factory seam at 12\" and 24\" from the bottom that shows burial depth — near the ground means buried right, riding high means the trench is too shallow",
          "It shows where to place staples",
          "It indicates the fabric has a manufacturing defect",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-09",
        question: "Which side does the fabric go on, and which side do the stakes go on?",
        options: [
          "Fabric downhill, stakes uphill",
          "Fabric uphill, stakes downhill — the stake takes the load",
          "It doesn't matter as long as they're touching",
          "Both go on the downhill side",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-10",
        question: "What's the purpose of a J-hook at the end of a silt fence run?",
        options: [
          "It marks the end of the run for inspectors",
          "It turns the last 10–20 ft upslope so runoff can't sneak around the open end",
          "It anchors the roll of extra fabric",
          "It connects two rolls of fabric together",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-11",
        question: "How should silt fence joints be finished?",
        options: [
          "Overlapped loosely so they can be adjusted later",
          "Both end stakes wrapped together, rotated, and driven so the fabric overlaps with zero gaps",
          "Taped together with waterproof tape",
          "Left with a small gap for drainage",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-en-12",
        question: "According to \"The Final Walk\" checklist, what should happen before you load up and leave the site?",
        options: [
          "Just confirm the stakes are still standing",
          "Photos on the work order, plus a full check of trench, fabric tension, joints, J-hooks, and the red seam line",
          "Nothing — the crew lead checks it the next morning",
          "Only check for rips or holes",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ── MODULE 02 — SILT FENCE — ES ──────────────────────────────────────────
  {
    moduleId: "02-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "sf-es-01",
        question: "¿Qué hace realmente el silt fence (cerca de sedimento)?",
        options: [
          "Evita que la tierra se mueva desde el principio",
          "Atrapa la tierra que ya se está moviendo y deja que el agua se encharque para que el sedimento se asiente",
          "Trata químicamente el agua contaminada antes de que salga del sitio",
          "Reemplaza la necesidad de un SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-02",
        question: "Bajo la especificación estándar (la mayoría de los municipios), ¿cuál es el tamaño mínimo de la zanja para silt fence?",
        options: [
          "6 pulgadas de profundidad x 4 pulgadas de ancho",
          "10 pulgadas de profundidad x 4 pulgadas de ancho",
          "4 pulgadas de profundidad x 6 pulgadas de ancho",
          "12 pulgadas de profundidad x 6 pulgadas de ancho",
        ],
        correctIndex: 0,
      },
      {
        id: "sf-es-03",
        question: "En un trabajo con Parker Spec, ¿qué tan profunda debe ser la zanja y qué material extra se requiere?",
        options: [
          "6 pulgadas de profundidad, sin material extra",
          "10 pulgadas de profundidad, con lath engrapado al lado de arriba (pendiente arriba) de la tela",
          "8 pulgadas de profundidad, con malla de alambre",
          "10 pulgadas de profundidad, con una segunda capa de tela",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-04",
        question: "¿Cuál es el estándar de espaciado de estacas de DTEC, y cómo se compara con la mayoría de las especificaciones?",
        options: [
          "10 pies — igual que la mayoría de las especificaciones",
          "8 pies — más cerrado que los 10 pies que permiten la mayoría de las especificaciones",
          "12 pies — más abierto que la mayoría",
          "6 pies — DTEC no sigue un espaciado fijo",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-05",
        question: "¿Cuáles son los tres métodos que usa DTEC para instalar silt fence?",
        options: [
          "Zanja a mano, Máquina trinchera (skid / caminando), Aditamento Tommy",
          "Zanja a mano, Excavadora, Silt sock",
          "Máquina trinchera, Hidrosembradora, Presa de roca",
          "Aditamento Tommy, Rodillo de wattle, Zanja a mano",
        ],
        correctIndex: 0,
      },
      {
        id: "sf-es-06",
        question: "¿Cuál es el patrón de grapado de DTEC, y por qué importa?",
        options: [
          "2 grapas en línea recta — es el método más rápido",
          "4–5 grapas en diagonal cruzando los hilos de la tela — si la parte de arriba queda sujeta, toda la tela queda sujeta",
          "1 grapa por estaca — suficiente para sujetar los postes, no la tela",
          "No se usan grapas; los amarres de plástico son el estándar de DTEC",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-07",
        question: "En el método del aditamento Tommy, ¿qué debes hacer si el suelo está muy duro, compactado o rocoso?",
        options: [
          "Cambiar de inmediato a zanja a mano",
          "Pasar el Tommy sin tela primero para aflojar la línea, y luego hacer la pasada de instalación",
          "Agregar estacas extra para compensar",
          "Saltar esa sección y anotarlo en el SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-08",
        question: "¿Qué te indica la costura roja en la tela Talon TSF-GA-C?",
        options: [
          "Marca dónde se fabricó la tela",
          "Es una costura de fábrica a 12\" y 24\" desde abajo que muestra la profundidad de enterrado — cerca del suelo significa bien enterrada, alta significa que la zanja quedó muy baja",
          "Muestra dónde poner las grapas",
          "Indica que la tela tiene un defecto de fabricación",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-09",
        question: "¿De qué lado va la tela y de qué lado van las estacas?",
        options: [
          "Tela pendiente abajo, estacas pendiente arriba",
          "Tela pendiente arriba, estacas pendiente abajo — la estaca carga el peso",
          "No importa mientras se toquen",
          "Ambas van del lado de abajo",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-10",
        question: "¿Para qué sirve el J-hook al final de una línea de silt fence?",
        options: [
          "Marca el final de la línea para los inspectores",
          "Gira los últimos 10–20 pies pendiente arriba para que el agua no se escape por el extremo abierto",
          "Ancla el rollo de tela sobrante",
          "Conecta dos rollos de tela entre sí",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-11",
        question: "¿Cómo se deben terminar las uniones (joints) del silt fence?",
        options: [
          "Superpuestas sin apretar para poder ajustarlas después",
          "Ambas estacas del extremo envueltas juntas, rotadas, y clavadas para que la tela se superponga sin espacios",
          "Pegadas con cinta impermeable",
          "Dejadas con un pequeño espacio para drenaje",
        ],
        correctIndex: 1,
      },
      {
        id: "sf-es-12",
        question: "Según la lista de \"La Caminata Final\", ¿qué debe pasar antes de cargar el equipo e irte del sitio?",
        options: [
          "Solo confirmar que las estacas siguen paradas",
          "Fotos en la orden de trabajo, más una revisión completa de la zanja, tensión de la tela, uniones, J-hooks y la línea de costura roja",
          "Nada — el líder de cuadrilla lo revisa la mañana siguiente",
          "Solo revisar que no haya rasgaduras o agujeros",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ── FIELD OPS — READING BMP DRAWINGS — EN ────────────────────────────────
  {
    moduleId: "field-bmp-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "bmp-en-01",
        question: "Which of these is NOT one of the six things to find on a cover sheet?",
        options: ["Project name & address", "Vicinity map", "Sheet list table", "Weather forecast for the site"],
        correctIndex: 3,
      },
      {
        id: "bmp-en-02",
        question: "Where is the sheet number located on every page?",
        options: ["Top-left corner", "Bottom-right corner of the title block", "Center of the page", "It varies by engineer"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-03",
        question: "What should you do first when orienting yourself on a plan?",
        options: ["Read the legend", "Match your position to the plan's North arrow", "Find the scale", "Call the project manager"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-04",
        question: "Why is the vicinity map often your only way to find a project location?",
        options: [
          "Most projects don't have a set address yet",
          "GPS doesn't work on construction sites",
          "The cover sheet doesn't include an address",
          "Vicinity maps replace the need for a sheet index",
        ],
        correctIndex: 0,
      },
      {
        id: "bmp-en-05",
        question: "Besides \"Stormwater,\" what other words should you look for in sheet titles when finding your section?",
        options: ["\"BMP\" or \"Erosion Control\"", "\"Grading\" or \"Utility\"", "\"Landscape\" or \"Irrigation\"", "\"Survey\" or \"Topo\""],
        correctIndex: 0,
      },
      {
        id: "bmp-en-06",
        question: "True or False: Symbols in a BMP legend are standardized and identical across every engineer's plan set.",
        options: ["True", "False"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-07",
        question: "What does LOC stand for?",
        options: ["Limits of Construction", "Location of Contractor", "Line of Control", "Limits of Compliance"],
        correctIndex: 0,
      },
      {
        id: "bmp-en-08",
        question: "What does LOD mark?",
        options: ["The exact center of the project", "The outer edge of any possible disturbance", "The location of the dumpster", "The distance to the nearest fire hydrant"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-09",
        question: "If the scale is 1\" = 40' and you measure 2 inches on the plan, what is the real-world distance?",
        options: ["40 feet", "80 feet", "120 feet", "20 feet"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-10",
        question: "In the Perimeter Controls example, what runs together along the Limits of Construction?",
        options: ["Construction Fence and Silt Fence", "Rock Socks and VTC pads", "Concrete Washout Area and Stockpile", "ECB and Silt Fence"],
        correctIndex: 0,
      },
      {
        id: "bmp-en-11",
        question: "In the Access & Washout Controls example, where does the Concrete Washout Area sit?",
        options: ["South of each VTC pad", "North of each VTC pad", "Inside the LOD only", "Along the west perimeter"],
        correctIndex: 1,
      },
      {
        id: "bmp-en-12",
        question: "Why does ECB go down before seeding?",
        options: [
          "It protects the seed bed as much as the soil underneath",
          "It's required only on slopes steeper than 3:1",
          "It replaces the need for silt fence",
          "It's applied after vegetation is established",
        ],
        correctIndex: 0,
      },
    ],
  },

  // ── FIELD OPS — READING BMP DRAWINGS — ES ────────────────────────────────
  {
    moduleId: "field-bmp-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "bmp-es-01",
        question: "¿Cuál de estas NO es una de las seis cosas que buscar en la hoja de portada?",
        options: ["Nombre y dirección del proyecto", "Mapa de ubicación", "Tabla de hojas", "Pronóstico del clima del sitio"],
        correctIndex: 3,
      },
      {
        id: "bmp-es-02",
        question: "¿Dónde está el número de hoja en cada página?",
        options: ["Arriba a la izquierda", "Abajo a la derecha del bloque de título", "En el centro de la página", "Varía según el ingeniero"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-03",
        question: "¿Qué debes hacer primero para orientarte en un plano?",
        options: ["Leer la leyenda", "Ajustar tu posición con la flecha del norte del plano", "Buscar la escala", "Llamar al gerente del proyecto"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-04",
        question: "¿Por qué el mapa de ubicación suele ser tu única forma de encontrar un proyecto?",
        options: [
          "Muchos proyectos todavía no tienen dirección",
          "El GPS no funciona en sitios de construcción",
          "La hoja de portada no incluye dirección",
          "El mapa de ubicación reemplaza la tabla de hojas",
        ],
        correctIndex: 0,
      },
      {
        id: "bmp-es-05",
        question: "Además de \"Stormwater,\" ¿qué otras palabras debes buscar en los títulos de las hojas?",
        options: ["\"BMP\" o \"Erosion Control\"", "\"Grading\" o \"Utility\"", "\"Landscape\" o \"Irrigation\"", "\"Survey\" o \"Topo\""],
        correctIndex: 0,
      },
      {
        id: "bmp-es-06",
        question: "Verdadero o falso: los símbolos de una leyenda de BMP son estándar e idénticos en el plano de cualquier ingeniero.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-07",
        question: "¿Qué significa LOC?",
        options: ["Limits of Construction (Límites de Construcción)", "Ubicación del Contratista", "Línea de Control", "Límites de Cumplimiento"],
        correctIndex: 0,
      },
      {
        id: "bmp-es-08",
        question: "¿Qué marca el LOD?",
        options: ["El centro exacto del proyecto", "El borde exterior de cualquier alteración posible", "La ubicación del contenedor de basura", "La distancia al hidrante más cercano"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-09",
        question: "Si la escala es 1\" = 40' y mides 2 pulgadas en el plano, ¿cuál es la distancia real?",
        options: ["40 pies", "80 pies", "120 pies", "20 pies"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-10",
        question: "En el ejemplo de Controles de Perímetro, ¿qué va junto por los Limits of Construction?",
        options: ["La CF y la SF", "Los RS y los VTC", "El CWA y el Stock Pile", "El ECB y la SF"],
        correctIndex: 0,
      },
      {
        id: "bmp-es-11",
        question: "En el ejemplo de Controles de Acceso y Lavado, ¿dónde queda el CWA?",
        options: ["Al sur de cada VTC", "Al norte de cada VTC", "Solo dentro del LOD", "Por el perímetro oeste"],
        correctIndex: 1,
      },
      {
        id: "bmp-es-12",
        question: "¿Por qué se coloca el ECB antes de la siembra?",
        options: [
          "Protege la cama de semilla igual que al suelo de abajo",
          "Solo se requiere en taludes más pronunciados que 3:1",
          "Reemplaza la necesidad de silt fence",
          "Se aplica después de que la vegetación esté establecida",
        ],
        correctIndex: 0,
      },
    ],
  },

  // ── MODULE 03 — STRAW WATTLE — EN ────────────────────────────────────────
  {
    moduleId: "03-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "sw-en-01",
        question: "What does straw wattle actually do?",
        options: [
          "Stops soil from moving in the first place",
          "Catches sediment that's already moving and lets water filter through slowly while sediment drops out",
          "Chemically treats polluted runoff before it leaves the site",
          "Replaces the need for a SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-en-02",
        question: "What is the minimum log diameter for straw wattle?",
        options: ["6\" min.", "9\" min.", "12\" min.", "4\" min."],
        correctIndex: 1,
      },
      {
        id: "sw-en-03",
        question: "What size is the center stake?",
        options: [
          "1\"×1\"×12\" wood",
          "1½\"×1½\"×18\" wood",
          "2\"×2\"×24\" wood",
          "1\"×2\"×18\" wood",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-en-04",
        question: "What's the maximum stake spacing?",
        options: ["2' max", "4' max", "6' max", "8' max"],
        correctIndex: 1,
      },
      {
        id: "sw-en-05",
        question: "How deep does the stake need to go into the ground, and how far should it stick up above the log?",
        options: [
          "6\" min. into the ground, 3\" sticking up",
          "3\" into the ground, 6\" sticking up",
          "12\" into the ground, no stick-up required",
          "4\" into the ground, 4\" sticking up",
        ],
        correctIndex: 0,
      },
      {
        id: "sw-en-06",
        question: "Where two straw wattle logs meet, how much must they overlap?",
        options: ["6\" min.", "9\" min.", "12\" min.", "18\" min."],
        correctIndex: 2,
      },
      {
        id: "sw-en-07",
        question: "Which of these is NOT one of DTEC's four straw wattle placement types?",
        options: [
          "On Slope / Perimeter",
          "At Back of Curb",
          "Around Inlets / Structures",
          "Down the middle of a parking lot",
        ],
        correctIndex: 3,
      },
      {
        id: "sw-en-08",
        question: "What's the single most common reason straw wattle fails inspection?",
        options: [
          "The material is the wrong color",
          "The log is left sitting on top of the grass instead of trenched in",
          "It's installed on a slope",
          "Too many stakes are used",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-en-09",
        question: "Besides slopes, curbs, sidewalks, and inlets, where else is straw wattle used?",
        options: [
          "Only on flat pavement",
          "As check dams in ditches/swales and ringed around stockpiles",
          "Inside storm drains",
          "On roofs",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-en-10",
        question: "According to the closing message, who judges DTEC by the wattle line left behind?",
        options: [
          "Only the client",
          "Only the inspector",
          "The inspector, the client, and the next storm",
          "Only DTEC's own crew",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── MODULE 03 — STRAW WATTLE — ES ────────────────────────────────────────
  {
    moduleId: "03-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "sw-es-01",
        question: "¿Qué hace realmente el straw wattle?",
        options: [
          "Evita que la tierra se mueva desde el principio",
          "Atrapa el sedimento que ya se está moviendo y deja que el agua se filtre lentamente mientras el sedimento se asienta",
          "Trata químicamente el agua contaminada antes de que salga del sitio",
          "Reemplaza la necesidad de un SWPPP",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-es-02",
        question: "¿Cuál es el diámetro mínimo del tronco de straw wattle?",
        options: ["6\" mín.", "9\" mín.", "12\" mín.", "4\" mín."],
        correctIndex: 1,
      },
      {
        id: "sw-es-03",
        question: "¿De qué tamaño es la estaca central?",
        options: [
          "Madera de 1\"×1\"×12\"",
          "Madera de 1½\"×1½\"×18\"",
          "Madera de 2\"×2\"×24\"",
          "Madera de 1\"×2\"×18\"",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-es-04",
        question: "¿Cuál es el espaciado máximo entre estacas?",
        options: ["2' máx.", "4' máx.", "6' máx.", "8' máx."],
        correctIndex: 1,
      },
      {
        id: "sw-es-05",
        question: "¿Qué tan profundo debe entrar la estaca en el suelo, y cuánto debe sobresalir sobre el tronco?",
        options: [
          "6\" mín. en el suelo, 3\" sobresaliendo",
          "3\" en el suelo, 6\" sobresaliendo",
          "12\" en el suelo, sin sobresalir",
          "4\" en el suelo, 4\" sobresaliendo",
        ],
        correctIndex: 0,
      },
      {
        id: "sw-es-06",
        question: "Donde se juntan dos troncos de straw wattle, ¿cuánto deben traslaparse?",
        options: ["6\" mín.", "9\" mín.", "12\" mín.", "18\" mín."],
        correctIndex: 2,
      },
      {
        id: "sw-es-07",
        question: "¿Cuál de estos NO es uno de los cuatro lugares donde DTEC coloca straw wattle?",
        options: [
          "En Pendiente / Perímetro",
          "Detrás de la Guarnición",
          "Alrededor de Coladeras / Estructuras",
          "En medio de un estacionamiento",
        ],
        correctIndex: 3,
      },
      {
        id: "sw-es-08",
        question: "¿Cuál es la razón más común por la que el straw wattle falla la inspección?",
        options: [
          "El material es del color equivocado",
          "El tronco se deja encima del pasto en lugar de enterrado",
          "Está instalado en una pendiente",
          "Se usan demasiadas estacas",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-es-09",
        question: "Además de pendientes, guarniciones, banquetas y coladeras, ¿dónde más se usa el straw wattle?",
        options: [
          "Solo en pavimento plano",
          "Como presa de contención en zanjas/cunetas y rodeando montones de tierra",
          "Dentro de las coladeras pluviales",
          "En techos",
        ],
        correctIndex: 1,
      },
      {
        id: "sw-es-10",
        question: "Según el mensaje de cierre, ¿quién juzga a DTEC por la línea de wattle que deja atrás?",
        options: [
          "Solo el cliente",
          "Solo el inspector",
          "El inspector, el cliente, y la próxima tormenta",
          "Solo la propia cuadrilla de DTEC",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── MODULE 04 — INLET PROTECTION — EN ───────────────────────────────
  {
    moduleId: "04-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "ip-en-01",
        question: "What is inlet protection?",
        options: [
          "Erosion control that keeps soil from moving in the first place",
          "Sediment control that catches soil already moving before it enters the storm drain",
          "A cover that seals the inlet so no water gets in",
          "A chemical treatment for runoff",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-02",
        question: "What rock does the spec call for?",
        options: [
          "Round river rock, 3\" minus",
          "Crushed 1½\" minus, fractured face on all sides",
          "Pea gravel",
          "Any rock that is on site",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-03",
        question: "Why do the concrete blocks and the 2x4 go at each end of the inlet?",
        options: [
          "To weigh down the bags",
          "To hold the overflow path open",
          "To mark the inlet for traffic",
          "To keep the rock from being stolen",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-04",
        question: "What is the minimum depth of rock?",
        options: [
          "2\"",
          "4\"",
          "6\"",
          "12\"",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-en-05",
        question: "How high should the top of the inlet protection be?",
        options: [
          "Below the top of curb",
          "Level with the top of curb",
          "6\" above the top of curb",
          "As high as the bags allow",
        ],
        correctIndex: 0,
      },
      {
        id: "ip-en-06",
        question: "Is recycled concrete accepted as rock in Arapahoe County (SEMSWA)?",
        options: [
          "Yes, always",
          "Yes, if it meets gradation",
          "No, it is not accepted",
          "Only on grate inlets",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-en-07",
        question: "The specs differ between counties. Where does the right answer come from?",
        options: [
          "Whatever the crew used last time",
          "The plan sheet for the job you are standing on",
          "The Arapahoe column, every time",
          "The GC's foreman",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-08",
        question: "How do you clean sediment out of the gutter or inlet?",
        options: [
          "Hose it down the drain",
          "Leave it for the street sweeper",
          "Dry recovery only: shovel it and sweep it",
          "Push it into the inlet throat",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-en-09",
        question: "Ahead of an on-grade curb inlet, how are the curb socks set?",
        options: [
          "One sock, right at the opening",
          "At least two, 5 ft apart, angled back against the flow",
          "Three socks stacked on top of each other",
          "Straight across the street",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-10",
        question: "When does inlet protection need to be cleaned out?",
        options: [
          "When sediment upstream reaches half the height of the sock",
          "Only when it is completely buried",
          "Once a month no matter what",
          "Only when the GC asks",
        ],
        correctIndex: 0,
      },
      {
        id: "ip-en-11",
        question: "You arrive at an inlet that is packed solid with mud but looks intact. What is it?",
        options: [
          "Fine, it is still in place",
          "Failed: if water cannot get through it, water goes around it",
          "Better, it is catching more",
          "Only a problem if it is raining",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-en-12",
        question: "The plan calls for a BMP DTEC is not carrying. What do you do?",
        options: [
          "Install something similar and explain it later",
          "Skip that inlet",
          "Make a phone call; an alternative needs inspector approval before it goes in",
          "Use wattles on the pavement instead",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── MODULE 04 — INLET PROTECTION — ES ───────────────────────────────
  {
    moduleId: "04-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "ip-es-01",
        question: "¿Que es la proteccion de inlets?",
        options: [
          "Control de erosion que evita que la tierra se empiece a mover",
          "Control de sedimento que atrapa la tierra que ya se esta moviendo antes de entrar al drenaje",
          "Una tapa que sella el inlet para que no entre agua",
          "Un tratamiento quimico para el agua",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-02",
        question: "¿Que roca pide la especificacion?",
        options: [
          "Piedra de rio redonda, 3\" minus",
          "Triturada 1½\" minus, cara fracturada por todos los lados",
          "Grava chica (pea gravel)",
          "Cualquier roca que haya en la obra",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-03",
        question: "¿Para que van los blocks de concreto y el 2x4 en cada extremo del inlet?",
        options: [
          "Para darle peso a las bolsas",
          "Para mantener abierto el paso de desborde",
          "Para marcar el inlet para el trafico",
          "Para que no se roben la roca",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-04",
        question: "¿Cual es la profundidad minima de roca?",
        options: [
          "2\"",
          "4\"",
          "6\"",
          "12\"",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-es-05",
        question: "¿Que tan alta debe quedar la proteccion del inlet?",
        options: [
          "Abajo del nivel del bordillo",
          "Al mismo nivel del bordillo",
          "6\" arriba del bordillo",
          "Lo mas alto que den las bolsas",
        ],
        correctIndex: 0,
      },
      {
        id: "ip-es-06",
        question: "¿Se acepta concreto reciclado como roca en el condado de Arapahoe (SEMSWA)?",
        options: [
          "Si, siempre",
          "Si, si cumple la gradacion",
          "No, no se acepta",
          "Solo en inlets de rejilla",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-es-07",
        question: "La especificacion cambia por condado. ¿De donde sale la respuesta correcta?",
        options: [
          "De lo que uso la cuadrilla la ultima vez",
          "Del plano de la obra donde estas parado",
          "De la columna de Arapahoe, siempre",
          "Del foreman del GC",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-08",
        question: "¿Como se limpia el sedimento de la cuneta o del inlet?",
        options: [
          "Con manguera hacia el drenaje",
          "Se deja para la barredora",
          "Solo recoleccion en seco: pala y escoba",
          "Se empuja a la garganta del inlet",
        ],
        correctIndex: 2,
      },
      {
        id: "ip-es-09",
        question: "Antes de un inlet de bordillo en pendiente, ¿como se ponen los socks de bordillo?",
        options: [
          "Un sock, pegado a la abertura",
          "Minimo dos, a 5 pies, en angulo contra la corriente",
          "Tres socks uno encima del otro",
          "Derecho de lado a lado de la calle",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-10",
        question: "¿Cuando se tiene que limpiar la proteccion del inlet?",
        options: [
          "Cuando el sedimento de arriba llega a la mitad de la altura del sock",
          "Solo cuando esta completamente enterrada",
          "Una vez al mes pase lo que pase",
          "Solo cuando el GC lo pide",
        ],
        correctIndex: 0,
      },
      {
        id: "ip-es-11",
        question: "Llegas a un inlet tapado de lodo pero que se ve entero. ¿Como esta?",
        options: [
          "Bien, sigue en su lugar",
          "Fallado: si el agua no puede pasar, le da la vuelta",
          "Mejor, esta atrapando mas",
          "Solo es problema si esta lloviendo",
        ],
        correctIndex: 1,
      },
      {
        id: "ip-es-12",
        question: "El plano pide un BMP que DTEC no trae. ¿Que haces?",
        options: [
          "Pones algo parecido y lo explicas despues",
          "Te saltas ese inlet",
          "Haces una llamada; una alternativa necesita aprobacion del inspector antes de ponerla",
          "Pones wattles sobre el pavimento",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── ADVANCED — TALKING TO DOT — EN ───────────────────────────────────────
  {
    moduleId: "dot-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "dot-en-01",
        question: "According to this training, what is the real risk during a traffic stop?",
        options: [
          "The language barrier itself",
          "Staying quiet or guessing when you don't understand",
          "Getting a ticket",
          "Being late to the job site",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-en-02",
        question: "Where is the USDOT number on DTEC trucks?",
        options: [
          "On the front bumper",
          "On the front doors, upper area",
          "On the back doors — both sides, lower area",
          "On the tailgate only",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-en-03",
        question: "Once you've pulled over to a safe spot, what should you do?",
        options: [
          "Get out and walk to the officer's car",
          "Turn off the engine, turn on hazard lights, and keep your hands on the wheel",
          "Start looking for your documents right away",
          "Keep the engine running in case you need to move",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-en-04",
        question: "How should you answer the officer's questions?",
        options: [
          "Explain as much as possible so they understand everything",
          "Stay silent until a supervisor arrives",
          "Keep answers short and factual — don't explain more than what's asked",
          "Answer only in Spanish",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-en-05",
        question: "Which of these requires a CDL?",
        options: [
          "An install truck with a standard load",
          "A maintenance truck with a standard load",
          "Any vehicle under 26,001 lbs GVWR",
          "Gooseneck trailer, dump trailer, Big Brown, or towing a loaded track skid",
        ],
        correctIndex: 3,
      },
      {
        id: "dot-en-06",
        question: "The officer says something you don't understand. What should you do?",
        options: [
          "Nod and say \"yes\" so the stop goes faster",
          "Say you don't understand — ask them to slow down, repeat, or write it down",
          "Guess at the answer",
          "Stay quiet and wait",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-en-07",
        question: "Before reaching for your documents in the glovebox, what should you do?",
        options: [
          "Nothing — just grab them quickly",
          "Get out of the truck first",
          "Tell the officer and ask, \"May I reach for it?\"",
          "Wait for the officer to get them",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-en-08",
        question: "What does the trailer breakaway brake / cable do?",
        options: [
          "Locks the trailer's brakes if it disconnects from the truck",
          "Connects the trailer lights",
          "Secures the load so it doesn't shift",
          "Marks the trailer's size and position",
        ],
        correctIndex: 0,
      },
      {
        id: "dot-en-09",
        question: "When is the Chain Law in effect on the I-70 mountain corridor?",
        options: [
          "Only when it is snowing",
          "December 1 – March 31",
          "September 1 – May 31",
          "All year",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-en-10",
        question: "The officer hands you something to sign that you don't understand. What should you do?",
        options: [
          "Sign it so you can leave",
          "Refuse and argue",
          "Don't sign it until you understand — ask for help, like calling your supervisor",
          "Throw it away after the stop",
        ],
        correctIndex: 2,
      },
    ],
  },

  // ── ADVANCED — TALKING TO DOT — ES ───────────────────────────────────────
  {
    moduleId: "dot-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "dot-es-01",
        question: "Según este entrenamiento, ¿cuál es el verdadero riesgo durante una parada de tráfico?",
        options: [
          "La barrera del idioma en sí",
          "Quedarte callado o adivinar cuando no entiendes",
          "Recibir una multa",
          "Llegar tarde al sitio de trabajo",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-es-02",
        question: "¿Dónde está el número USDOT en los camiones de DTEC?",
        options: [
          "En la defensa delantera",
          "En las puertas delanteras, parte de arriba",
          "En las puertas traseras — de ambos lados, parte de abajo",
          "Solo en la compuerta trasera",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-es-03",
        question: "Una vez que te detuviste en un lugar seguro, ¿qué debes hacer?",
        options: [
          "Bajarte y caminar hacia el carro del oficial",
          "Apagar el motor, encender las luces de emergencia y mantener las manos en el volante",
          "Empezar a buscar tus documentos de inmediato",
          "Dejar el motor encendido por si necesitas moverte",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-es-04",
        question: "¿Cómo debes responder las preguntas del oficial?",
        options: [
          "Explicar lo más posible para que entienda todo",
          "Quedarte callado hasta que llegue un supervisor",
          "Dar respuestas cortas y directas — no explicar más de lo que te preguntan",
          "Contestar solo en español",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-es-05",
        question: "¿Cuál de estos requiere CDL?",
        options: [
          "Un camión de instalación con carga estándar",
          "Un camión de mantenimiento con carga estándar",
          "Cualquier vehículo de menos de 26,001 lbs GVWR",
          "Remolque cuello de ganso, remolque de volteo, Big Brown, o remolcando un minicargador de orugas cargado",
        ],
        correctIndex: 3,
      },
      {
        id: "dot-es-06",
        question: "El oficial dice algo que no entiendes. ¿Qué debes hacer?",
        options: [
          "Asentir y decir \"sí\" para que la parada sea más rápida",
          "Decir que no entiendes — pedir que hable más despacio, que repita, o que lo escriba",
          "Adivinar la respuesta",
          "Quedarte callado y esperar",
        ],
        correctIndex: 1,
      },
      {
        id: "dot-es-07",
        question: "Antes de alcanzar tus documentos en la guantera, ¿qué debes hacer?",
        options: [
          "Nada — solo agarrarlos rápido",
          "Bajarte del camión primero",
          "Avisarle al oficial y preguntar: \"May I reach for it?\" (¿Puedo alcanzarlo?)",
          "Esperar a que el oficial los saque",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-es-08",
        question: "¿Qué hace el cable de freno de emergencia del remolque?",
        options: [
          "Bloquea los frenos del remolque si se desconecta del camión",
          "Conecta las luces del remolque",
          "Asegura la carga para que no se mueva",
          "Marca el tamaño y la posición del remolque",
        ],
        correctIndex: 0,
      },
      {
        id: "dot-es-09",
        question: "¿Cuándo está en vigor la Ley de cadenas en el corredor de montaña de I-70?",
        options: [
          "Solo cuando está nevando",
          "Del 1 de diciembre al 31 de marzo",
          "Del 1 de septiembre al 31 de mayo",
          "Todo el año",
        ],
        correctIndex: 2,
      },
      {
        id: "dot-es-10",
        question: "El oficial te da algo para firmar que no entiendes. ¿Qué debes hacer?",
        options: [
          "Firmarlo para poder irte",
          "Negarte y discutir",
          "No firmarlo hasta que lo entiendas — pide ayuda, como llamar a tu supervisor",
          "Tirarlo después de la parada",
        ],
        correctIndex: 2,
      },
    ],
  },
  // ── MODULE 05 — ECB — EN ───────────────────────────────
  {
    moduleId: "05-en",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "ecb-en-01",
        question: "Is an ECB erosion control or sediment control?",
        options: [
          "Sediment control — it catches soil after it moves",
          "Erosion control — it keeps soil from moving in the first place",
          "Both, depending on the slope",
          "Neither, it's only for looks",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-en-02",
        question: "What should the ground look like before the blanket goes down?",
        options: [
          "Lumpy is fine, the blanket covers it",
          "Smooth, no lumps, no bigger rock",
          "Rock left in place to hold the blanket down",
          "Wet and muddy",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-en-03",
        question: "Where does the seed go?",
        options: [
          "On top of the blanket",
          "Under the blanket",
          "Only at the trench",
          "Seed is spread after the grass grows",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-en-04",
        question: "Besides the seed mix, what else should you double-check on the spec?",
        options: [
          "Amendments like fertilizer and humate",
          "The color of the blanket",
          "Which truck to use",
          "Nothing, seed is all that matters",
        ],
        correctIndex: 0,
      },
      {
        id: "ecb-en-05",
        question: "How do the rolls overlap on a slope?",
        options: [
          "Downhill blanket on top",
          "Uphill blanket on top, like shingles on a roof",
          "Butt the edges together with no overlap",
          "It doesn't matter",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-en-06",
        question: "What is the minimum anchor trench depth DTEC uses?",
        options: [
          "1\"",
          "3\", deeper if the spec says so",
          "12\"",
          "No trench is needed",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-en-07",
        question: "Which stakes does DTEC use unless the spec says otherwise?",
        options: [
          "Round-top metal stakes",
          "Wood 2x4 wedge stakes",
          "Plastic stakes",
          "Rocks on top of the blanket",
        ],
        correctIndex: 0,
      },
      {
        id: "ecb-en-08",
        question: "What do you do with the seed tags?",
        options: [
          "Throw them away with the bag",
          "Give them to your supervisor or keep them in the bag",
          "Leave them on the blanket",
          "Mail them to the county",
        ],
        correctIndex: 1,
      },
    ],
  },
  // ── MODULE 05 — ECB — ES ───────────────────────────────
  {
    moduleId: "05-es",
    passingScore: 0.8,
    questionsPerSession: 6,
    questions: [
      {
        id: "ecb-es-01",
        question: "El ECB es control de erosion o control de sedimento?",
        options: [
          "Control de sedimento — atrapa la tierra despues de que se mueve",
          "Control de erosion — evita que la tierra se mueva desde el principio",
          "Los dos, depende del talud",
          "Ninguno, es solo para que se vea bien",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-es-02",
        question: "Como debe verse el terreno antes de poner la manta?",
        options: [
          "Con bolas esta bien, la manta lo tapa",
          "Parejo, sin bolas, sin piedras grandes",
          "Con piedras para detener la manta",
          "Mojado y con lodo",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-es-03",
        question: "Donde va la semilla?",
        options: [
          "Encima de la manta",
          "Debajo de la manta",
          "Solo en la zanja",
          "La semilla se riega cuando ya crecio el pasto",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-es-04",
        question: "Ademas de la mezcla de semilla, que mas debes revisar en la spec?",
        options: [
          "Enmiendas como fertilizante y humato",
          "El color de la manta",
          "Que troca usar",
          "Nada, solo importa la semilla",
        ],
        correctIndex: 0,
      },
      {
        id: "ecb-es-05",
        question: "Como se traslapan los rollos en un talud?",
        options: [
          "La manta de abajo va encima",
          "La manta de arriba va encima, como tejas en un techo",
          "Se juntan las orillas sin traslape",
          "No importa",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-es-06",
        question: "Cual es la profundidad minima de la zanja de anclaje que usa DTEC?",
        options: [
          "1\"",
          "3\", mas profunda si la spec lo dice",
          "12\"",
          "No se necesita zanja",
        ],
        correctIndex: 1,
      },
      {
        id: "ecb-es-07",
        question: "Que estacas usa DTEC a menos que la spec diga otra cosa?",
        options: [
          "Estacas de metal de cabeza redonda",
          "Estacas de madera 2x4",
          "Estacas de plastico",
          "Piedras encima de la manta",
        ],
        correctIndex: 0,
      },
      {
        id: "ecb-es-08",
        question: "Que haces con las etiquetas de semilla?",
        options: [
          "Tirarlas con el costal",
          "Darselas a tu supervisor o guardarlas en la bolsa",
          "Dejarlas encima de la manta",
          "Mandarlas al condado",
        ],
        correctIndex: 1,
      },
    ],
  },
];

export function getQuizBank(moduleId: string): QuizBank | undefined {
  return quizBanks.find((q) => q.moduleId === moduleId);
}
