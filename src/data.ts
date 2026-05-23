import { 
  LessonPlan, 
  NextStepItem, 
  CalendarDay, 
  FAQItem, 
  SystemLogEntry,
  User,
  Planificacion,
  ValidationRecord,
  ReviewActivity,
  DepartmentProgress,
  BottleneckAlert,
  CalendarEvent,
  Planification,
  FileResource,
  VersionInfo,
  PlanEstudio
} from './types';

export const initialLessonPlans: LessonPlan[] = [
  {
    id: 'lp-1',
    title: 'Quantum Mechanics Intro',
    grade: 'Grade 11',
    subject: 'Physics',
    modified: '2h ago',
    icon: 'science',
  },
  {
    id: 'lp-2',
    title: 'Cellular Mitosis Lab',
    grade: 'Grade 10',
    subject: 'Biology',
    modified: 'Yesterday',
    icon: 'biotech',
  },
  {
    id: 'lp-3',
    title: 'Calculus Principles',
    grade: 'Grade 12',
    subject: 'Mathematics',
    modified: '3 days ago',
    icon: 'math',
  },
  {
    id: 'lp-4',
    title: 'Ancient civilizations',
    grade: 'Grade 9',
    subject: 'History',
    modified: 'Last week',
    icon: 'history',
  }
];

export const nextStepsList: NextStepItem[] = [
  {
    id: 'ns-1',
    title: 'Submit Unit 3 rubric',
    due: 'Due by EOD Today',
    status: 'pending',
  },
  {
    id: 'ns-2',
    title: 'Coordination meeting',
    due: 'Tomorrow, 09:00 AM',
    status: 'pending',
  },
  {
    id: 'ns-3',
    title: 'Evaluation review',
    due: 'Friday, Oct 24',
    status: 'pending',
  }
];

export const calendarDays: CalendarDay[] = [
  { dayName: 'MON', dayNumber: 19, isActive: false },
  { dayName: 'TUE', dayNumber: 20, isActive: false },
  { dayName: 'WED', dayNumber: 21, isActive: true, hasEvent: true }, // Current Wed 21
  { dayName: 'THU', dayNumber: 22, isActive: false },
  { dayName: 'FRI', dayNumber: 23, isActive: false },
  { dayName: 'SAT', dayNumber: 24, isActive: false },
  { dayName: 'SUN', dayNumber: 25, isActive: false },
];

export const faqs: FAQItem[] = [
  {
    question: {
      es: '¿Cómo activo la firma digital en mis documentos?',
      en: 'How do I activate the digital signature in my documents?'
    },
    answer: {
      es: 'Accede a la sección de "Firmas Digitales" en la barra lateral. Asegúrate de tener tu certificado validado en Configuración > Seguridad. Una vez activo, podrás firmar cualquier plan con un solo click.',
      en: 'Go to the "Digital Signatures" section in the sidebar. Make sure you have your certificate validated in Settings > Security. Once active, you can sign any plan with a single click.'
    }
  },
  {
    question: {
      es: '¿Es posible exportar reportes en formato PDF?',
      en: 'Is it possible to export reports in PDF format?'
    },
    answer: {
      es: 'Sí, todos los reportes generados en la sección de "Analítica" cuentan con un botón de exportación compatible con formatos PDF, CSV y JSON para una integración fluida.',
      en: 'Yes, all reports generated in the "Analytics" section have an export button compatible with PDF, CSV, and JSON formats for seamless integration.'
    }
  },
  {
    question: {
      es: '¿Cómo recupero mi clave de acceso?',
      en: 'How do I recover my access password?'
    },
    answer: {
      es: 'En la pantalla de inicio de sesión, selecciona "¿Olvidaste tu contraseña?". Recibirás un enlace de recuperación encriptado a tu correo registrado.',
      en: 'On the login screen, select "Forgot your password?". You will receive an encrypted recovery link at your registered email address.'
    }
  }
];

export const initialTerminalLogs: SystemLogEntry[] = [
  { timestamp: '09:41:02', message: 'Initializing training sequence...', type: 'system' },
  { timestamp: '09:41:03', message: 'Connecting to PLANEA_CORE_NYC...', type: 'system' },
  { timestamp: '09:41:04', message: 'Handshake initiated...', type: 'system' },
  { timestamp: '09:41:05', message: 'Protocol SSL/TLS 1.3 established.', type: 'success' },
  { timestamp: '09:41:07', message: 'Waiting for trainee input @ Target_Interface...', type: 'warning' },
];

export const dictionary = {
  es: {
    dashboard: 'Dashboard',
    lessonCreator: 'Creador de Clases',
    library: 'Biblioteca',
    settings: 'Configuración',
    support: 'Soporte',
    welcome: 'Bienvenido de nuevo,',
    academicSummary: 'Aquí tienes un resumen de tu actividad académica para hoy',
    newLessonPlan: 'NUEVO PLAN DE CLASE',
    cycleStatus: 'Estado del Ciclo',
    plansDelivered: 'PLANES DE CLASE ENTREGADOS',
    quarterCompletion: 'Completado del Primer Trimestre',
    recommended: 'RECURSO RECOMENDADO',
    aiGuide: 'Guía de IA para el',
    classroom: 'Aula',
    exploreHandbook: 'EXPLORAR MANUAL',
    recentPlans: 'Planes de Clase Recientes',
    viewLibrary: 'Ver Biblioteca',
    nextSteps: 'Próximos Pasos',
    classCalendar: 'Calendario de Clases',
    calendarDesc: 'Administra tu agenda de clases y sincronizaciones.',
    nextSession: 'SIGUIENTE SESIÓN',
    supportWidgetTitle: 'SOPORTE EN VIVO',
    supportWidgetGreeting: '¡Hola! Soy el asistente virtual de PLANEA. ¿En qué puedo ayudarte hoy?',
    typeHere: 'Escribe aquí...',
    manualTitle: 'Manual Digital',
    manualSubtitle: 'v2.0 Neon Edition',
    manualHeader: 'Manual de Usuario Digital',
    manualDesc: 'Bienvenido al centro de conocimiento de PLANEA. Aquí encontrarás todo lo necesario para dominar la plataforma de gestión retro-futurista más avanzada.',
    getStarted: 'Empezar ahora',
    quickStartTitle: 'Guía de Inicio Rápido',
    quickStartDesc: 'Aprende los fundamentos de PLANEA en menos de 5 minutos: configuración de perfil, creación de tu primer plan y flujos de trabajo.',
    firstSteps: 'Primeros pasos',
    generalUI: 'Interfaz General',
    readFullGuide: 'LEER GUÍA COMPLETA',
    controlPanel: 'Panel de Control',
    controlPanelDesc: 'Optimiza tu flujo de trabajo con métricas en tiempo real.',
    faqsTitle: 'Preguntas Frecuentes',
    faqsDesc: 'Respuestas rápidas a los problemas más comunes.',
    viewAllFaqs: 'Ver todas las FAQs',
    contactSupport: 'Contactar Soporte',
    legalNotice: 'Aviso Legal',
    allRightsReserved: '© 2026 PLANEA - Documentación Retro-Futurista',
    privacy: 'Privacidad',
    terms: 'Términos',
    security: 'Seguridad',
    
    // Simulator Dictionary
    simulationActive: 'Simulación Activa',
    identityStep: 'Gestión de Identidad',
    identityDesc: 'Capacitación PLANEA: Protocolos de acceso seguro y autenticación de nodos educativos. Siga las instrucciones del instructor virtual para proceder.',
    instructorTitle: 'Instructor ARIA',
    instructorSubtitle: 'SISTEMA DE ASISTENCIA V1.0',
    terminalLogs: 'Terminal_Logs.sh',
    portalTraining: 'Portal de Capacitación',
    portalTrainingDesc: 'Ingrese sus credenciales de simulador',
    institutionalUser: 'Usuario Institucional',
    accessPassword: 'Contraseña de Acceso',
    rememberSession: 'Recordar sesión',
    forgotPassword: '¿Olvidó su clave?',
    authenticateAccess: 'Autenticar Acceso',
    sslEncrypted: 'CIFRADO SSL',
    mfaReady: 'MFA LISTO',
    iso27001: 'ISO 27001',
    region: 'REGIÓN',
    protocol: 'PROTOCOLO',
    systemStable: 'SISTEMA OPERATIVO PLANEA v4.5.2 // ESTADO: ÓPTIMO',
    
    // Step 2 Planner
    lessonPlanner: 'Planificador Académico',
    lessonPlannerSubtitle: 'Lesson Creator v2.0',
    simulationMode: 'Modo Simulación',
    subject: 'Materia',
    grade: 'Grado',
    learningObjectives: 'Objetivos de Aprendizaje',
    learningObjectivesPlaceholder: 'Ej: Los estudiantes serán capaces de resolver ecuaciones cuadráticas utilizando...',
    analyticsPredictor: 'Predictor de Analítica',
    linkedResources: 'Recursos Vinculados',
    successQuote: '"El éxito de una sesión PLANEA reside en la alineación entre el objetivo y el recurso interactivo."',
    back: 'Atrás',
    nextStep: 'Siguiente Paso',
    missionProgress: 'Progreso de Misión',
    pedagogicalStructure: 'Paso 2 de 5: Estructuración Pedagógica',
    completeTraining: 'Completar Entrenamiento',
    listeningInput: 'Escuchando entrada...',
    
    // Step 3 Signature
    signatureTitle: 'Firma Digital',
    signatureDesc: 'Sella digitalmente tus documentos docentes con el protocolo del sistema PLANEA.',
    integritySeal: 'CON TRASFONDO DE INTEGRIDAD',
    biometricVerification: 'Verificación Biométrica',
    biometricDesc: 'Pulse el botón inferior para firmar digitalmente el documento',
    drawPrompt: 'Firma aquí o presiona el botón',
    signatureValid: 'Firma Validada',
    signBtn: 'FIRMAR DOCUMENTO',
    integritySealTitle: 'Sello de Integridad',
 
    // Step 4 Analytics
    step4Title: 'Reportes y Analítica',
    step4Desc: 'Capacitación PLANEA: Módulo de Visualización de Impacto y Cumplimiento Normativo.',
    globalCompliance: 'Cumplimiento Global',
    recentAlerts: 'Alertas Recientes',
    simCompleted: 'Simulación Completa',
    simCompletedDesc: 'Todos los parámetros de cumplimiento han sido validados. Está listo para exportar los resultados finales.',
    generateReport: 'GENERAR REPORTE FINAL',
    finalStep: 'Certificación Final',
    endTraining: 'FINALIZAR ENTRENAMIENTO',
 
    // Step 5 Certificate
    step5Title: 'Certificación',
    step5Subtitle: 'Certificado de Competencia Digital PLANEA',
    congratulations: 'Capacitación Completada Exitosamente',
    authorityGrant: 'Otorga el presente a',
    certMotto: 'Por haber demostrado maestría excepcional en los protocolos de simulación, gestión de datos críticos y navegación de sistemas avanzados dentro del ecosistema digital PLANEA.',
    directorSign: 'Director del Programa',
    supervisorSign: 'Supervisor de Simulación',
    scanToVerify: 'ESCANEA PARA VERIFICAR',
    downloadCert: 'Descargar Certificado',
    backDashboard: 'Volver al Dashboard'
  },
  en: {
    dashboard: 'Dashboard',
    lessonCreator: 'Lesson Creator',
    library: 'Library',
    settings: 'Settings',
    support: 'Support',
    welcome: 'Welcome back,',
    academicSummary: 'Here is a summary of your academic activity for today',
    newLessonPlan: 'NEW LESSON PLAN',
    cycleStatus: 'Cycle Status',
    plansDelivered: 'LESSON PLANS DELIVERED',
    quarterCompletion: 'First Quarter Completion',
    recommended: 'RECOMMENDED RESOURCE',
    aiGuide: 'AI Guide for the',
    classroom: 'Classroom',
    exploreHandbook: 'EXPLORE HANDBOOK',
    recentPlans: 'Recent Lesson Plans',
    viewLibrary: 'View Library',
    nextSteps: 'Next Steps',
    classCalendar: 'Class Calendar',
    calendarDesc: 'Manage your upcoming schedule and session syncs.',
    nextSession: 'NEXT SESSION',
    supportWidgetTitle: 'LIVE SUPPORT',
    supportWidgetGreeting: 'Hello! I am the virtual assistant of PLANEA. How can I help you today?',
    typeHere: 'Type here...',
    manualTitle: 'Digital Manual',
    manualSubtitle: 'v2.0 Neon Edition',
    manualHeader: 'Digital User Manual',
    manualDesc: 'Master the PLANEA ecosystem with our comprehensive retro-futurist guide. Harness the power of neon-optimized plan management and high-frequency digital signatures.',
    getStarted: 'Begin Now',
    quickStartTitle: 'Quick Start Guide',
    quickStartDesc: 'Get up and running in less than 5 minutes: configure your profile, create your first lesson plan, and review workflow pipelines.',
    firstSteps: 'Beginner steps',
    generalUI: 'General Interface',
    readFullGuide: 'READ FULL GUIDE',
    controlPanel: 'Control Panel',
    controlPanelDesc: 'Optimize your workflow with live telemetries and analytics.',
    faqsTitle: 'Common Queries',
    faqsDesc: 'Quick answers to the most common configuration scenarios.',
    viewAllFaqs: 'Explore All FAQs',
    contactSupport: 'Contact Support',
    legalNotice: 'Legal Notice',
    allRightsReserved: '© 2026 PLANEA - Retro-Futurist Documentation',
    privacy: 'Privacy',
    terms: 'Terms',
    security: 'Security',
    
    // Simulator Dictionary
    simulationActive: 'Simulation Active',
    identityStep: 'Digital Identity Protocol',
    identityDesc: 'PLANEA Training: Secure authentication protocols and digital identity verification. Follow instructions from virtual instructor ARIA to proceed.',
    instructorTitle: 'ARIA Instructor',
    instructorSubtitle: 'AI ASSISTANCE v1.0',
    terminalLogs: 'Terminal_Logs.sh',
    portalTraining: 'Training Portal',
    portalTrainingDesc: 'Input your simulator access credentials',
    institutionalUser: 'Institutional User ID',
    accessPassword: 'Access Password Code',
    rememberSession: 'Remember session',
    forgotPassword: 'Forgot credentials?',
    authenticateAccess: 'Authenticate Access',
    sslEncrypted: 'SSL ENCRYPTED',
    mfaReady: 'MFA READY',
    iso27001: 'ISO 27001',
    region: 'REGION',
    protocol: 'PROTOCOL',
    systemStable: 'PLANEA OS v4.5.2 // STATUS: EXCELLENT',
    
    // Step 2 Planner
    lessonPlanner: 'Lesson Planner',
    lessonPlannerSubtitle: 'Lesson Creator v2.0',
    simulationMode: 'Simulation Stage',
    subject: 'Subject Course',
    grade: 'Grade Level',
    learningObjectives: 'Learning Objectives',
    learningObjectivesPlaceholder: 'e.g. Students will be able to evaluate mechanical kinetics using differential...',
    analyticsPredictor: 'Prediction Engine',
    linkedResources: 'Linked Resources',
    successQuote: '"PLANEA class success depends on core alignment between objectives, materials and responsive UI tools."',
    back: 'Back',
    nextStep: 'Next Objective',
    missionProgress: 'Progress Monitor',
    pedagogicalStructure: 'Step 2 of 5: Pedagogical Alignment',
    completeTraining: 'Complete Training',
    listeningInput: 'Processing context input...',
    
    // Step 3 Signature
    signatureTitle: 'Digital Signature Protocol',
    signatureDesc: 'Harness the power of high-frequency digital signatures to sign class agendas securely.',
    integritySeal: 'WITH INTEGRITY ACCENT',
    biometricVerification: 'Biometric Verification',
    biometricDesc: 'Interact with the signature canvas below to approve authorization digitally',
    drawPrompt: 'Draw signature here or click button',
    signatureValid: 'Signature Verified',
    signBtn: 'SIGN DOCUMENT',
    integritySealTitle: 'Integrity Seal',
 
    // Step 4 Analytics
    step4Title: 'Reports and Analytics',
    step4Desc: 'PLANEA Training: Policy Compliance and Interactive Impact Visualizer.',
    globalCompliance: 'Global Compliance',
    recentAlerts: 'System Alerts',
    simCompleted: 'Simulation Done',
    simCompletedDesc: 'All state parameters and compliance records verified. Click final report generation trigger to complete.',
    generateReport: 'GENERATE FINAL REPORT',
    finalStep: 'Certify Onboarding',
    endTraining: 'CONCLUDE TRAINING',
 
    // Step 5 Certificate
    step5Title: 'Certificate',
    step5Subtitle: 'PLANEA Digital Competency Certificate',
    congratulations: 'Simulation Concluded Successfully',
    authorityGrant: 'Hereby proudly awards this to',
    certMotto: 'For outstanding performance, exceptional compliance metrics, and mastery of all advanced features within the PLANEA digital academic environment.',
    directorSign: 'Program Director Sign',
    supervisorSign: 'Simulation Supervisor Sign',
    scanToVerify: 'SCAN TO VERIFY',
    downloadCert: 'Export Certificate',
    backDashboard: 'Done & Back to Home'
  }
};

// --- MERGED MOCK DATA FROM OLDER VERSIONS ---

export const MOCK_USERS: User[] = [
  {
    id: 'user_castillo',
    name: 'Dr. Gabriel Castillo',
    email: 'gabriel.castillo@planea.edu',
    role: 'director',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    title: 'Director de Calidad Académica',
    department: 'Dirección General'
  },
  {
    id: 'user_kairo',
    name: 'Prof. Elena Kairo',
    email: 'elena.kairo@planea.edu',
    role: 'docente',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    title: 'Chemistry Stream Lead',
    department: 'Ciencias Naturales'
  },
  {
    id: 'user_root',
    name: 'Sys_Operator #04',
    email: 'root.sys@planea.edu',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    title: 'Technical Stress Controller',
    department: 'Soporte de Infraestructura'
  }
];

export const MOCK_PLANIFICACIONES: Planificacion[] = [
  {
    id: 'plan_atomic',
    title: 'Estructura Atómica',
    grade: '4to Medio - Cyber Stream',
    subject: 'Química Avanzada',
    unit: 'Unidad 1: Fundamentos de la Materia',
    date: '14/05/2026',
    duration: '4 Ciclos (200 min)',
    status: 'signed',
    progress: 100,
    authorId: 'user_kairo',
    authorName: 'Prof. Elena Kairo',
    objectives: [
      'Explicar la distribución de electrones en diferentes niveles basándose en el modelo mecánico cuántico actual.',
      'Calcular números cuánticos específicos para elementos representativos.',
      'Analizar la relación entre configuración electrónica y posición en la tabla periódica.'
    ],
    contents: {
      conceptual: 'Modelos atómicos (Bohr, Schrödinger), orbitales moleculares y spdf, de Broglie, principio de incertidumbre de Heisenberg, números cuánticos.',
      procedimental: 'Diseño de diagramas orbitales spdf, resolución de problemas prácticos de números cuánticos y análisis espectroscópico simple.',
      actitudinal: 'Respeto por el rigor investigativo científico y apertura a modelos abstractos micro-cósmicos.'
    },
    activities: [
      {
        id: 'act1',
        title: 'Introducción al Enigma Atómico',
        duration: '35 min',
        description: 'Breve simulación interactiva proyectando las inconsistencias del modelo de Bohr clásico frente a las líneas espectrales experimentales.',
        type: 'inicio'
      },
      {
        id: 'act2',
        title: 'Ejercicios guiados de Configuración spdf',
        duration: '75 min',
        description: 'Taller cooperativo empleando plantillas magnéticas para llenar electrones basándose en el principio de exclusión de Pauli y regla de Hund.',
        type: 'desarrollo'
      },
      {
        id: 'act3',
        title: 'Verificación Práctica & Salida',
        duration: '40 min',
        description: 'Pequeño test digital individual usando simuladores web de distribución cuántica y de n, l, m, s.',
        type: 'cierre'
      }
    ],
    criteria: [
      { id: 'crit1', indicator: 'Identifica la configuración electrónica correcta usando regla spdf', weight: 40, technique: 'Rúbrica de Pruebas Escritas' },
      { id: 'crit2', indicator: 'Deduce los cuatro números cuánticos del electrón diferencial', weight: 40, technique: 'Ejercicios de Clase' },
      { id: 'crit3', indicator: 'Cumple normas de seguridad en laboratorio cuántico proyectado', weight: 20, technique: 'Escala de Apreciación' }
    ],
    signatureHash: '0x71AF9D13E22A048C2BDD8E24C71BC8991D94E2F3E7',
    signatureDate: '14/05/2026 10:45:12 UTC',
    qrVerified: true
  }
];

export const MOCK_VALIDATIONS: ValidationRecord[] = [
  {
    id: 'val_1',
    planId: 'plan_atomic',
    planTitle: 'Estructura Atómica',
    validatorName: 'Dr. Gabriel Castillo',
    timestamp: '14/05/2026 10:45:12 UTC',
    status: 'approved',
    hash: '0x71AF9D13E22A048C2BDD8E24C71BC8991D94E2F3E7',
    grade: '4to Medio'
  },
  {
    id: 'val_2',
    planId: 'plan_temp_0',
    planTitle: 'Enlaces Moleculares y Polaridad',
    validatorName: 'Dr. Gabriel Castillo',
    timestamp: '14/05/2026 09:12:44 UTC',
    status: 'approved',
    hash: '0x3B12A9E3C5FA34816BE00129B7C2DA0F1A1BDEE2B5',
    grade: '3ro Medio'
  }
];

export const STEP_INFOS = [
  {
    stepNum: '01',
    title: 'Bienvenida & Acceso',
    description: 'Ingresa con credenciales PLANEA autenticadas en nodo físico. El sistema carga tu perfil docente con firma digital sincronizada automáticamente en microsegundos.',
    accent: 'cyan'
  },
  {
    stepNum: '02',
    title: 'Creando un Plan',
    description: 'Estructura tus metas, saberes pedagógicos y secuencias didácticas de forma visual o textual. Cambia el idioma inglés/español con un solo clic.',
    accent: 'pink'
  },
  {
    stepNum: '03',
    title: 'Validación Digital',
    description: 'Somete el plan al algoritmo de congruencia. Al firmarse digitalmente, se genera un hash inmutable de integridad y un sello QR institucional escaneable.',
    accent: 'purple'
  },
  {
    stepNum: '04',
    title: 'Métricas en Vivo',
    description: 'Observa en tiempo real los ratios de cobertura y auditorías de planificación escolar a nivel de distrito, ideales para directores y supervisores.',
    accent: 'green'
  },
  {
    stepNum: '05',
    title: 'Certifica tu Éxito',
    description: 'A medida que acumulas firmas válidas e impartes clases validadas, desbloqueas certificaciones holográficas oficiales de desarrollo profesional continuo.',
    accent: 'amber'
  }
];

export const INITIAL_PLANIFICATIONS: Planification[] = [
  {
    id: 'plan-1',
    title: 'Introducción al Cálculo Diferencial',
    description: 'Exploración de límites y derivadas aplicadas a problemas de ingeniería básica para 5to año.',
    subject: 'Matemáticas',
    level: '5to Año - Nivel Secundario',
    grade: '5to Año - Nivel Secundario',
    cycle: '2024',
    status: 'Borrador',
    lastModifiedText: 'Recién migrado',
    lastModifiedDate: '2024-05-23'
  },
  {
    id: 'plan-2',
    title: 'Análisis Literario: Realismo Mágico',
    description: 'Secuencia didáctica centrada en la obra de Gabriel García Márquez y Julio Cortázar.',
    subject: 'Lengua y Literatura',
    level: '4to Año - Orientación Letras',
    grade: '4to Año - Orientación Letras',
    cycle: '2024',
    status: 'Borrador',
    lastModifiedText: 'Recién migrado',
    lastModifiedDate: '2024-05-23'
  }
];

export const HISTORIC_PLANIFICATIONS: Planification[] = [
  {
    id: 'hist-1',
    title: 'Álgebra Lineal y Vectores',
    description: 'Planificación integral cubriendo espacios vectoriales, matrices y transformaciones lineales para el nivel secundario técnico.',
    subject: 'Matemáticas',
    level: '5to Año - A',
    grade: '5to Año - A',
    cycle: '2023',
    status: 'Borrador',
    lastModifiedText: 'Dic 2023',
    lastModifiedDate: '2023-12-15',
    isArchived: true,
    archivedCycle: 'Ciclo Lectivo 2023'
  }
];

export const INITIAL_RESOURCES: FileResource[] = [
  { id: 'res-1', name: 'Plan_Estudios_2024.pdf', size: '2.4 MB', type: 'pdf', uploadDate: '2024-05-10' },
  { id: 'res-2', name: 'Recursos_Semana_1.zip', size: '8.1 MB', type: 'zip', uploadDate: '2024-05-18' }
];

export const RECENT_DRAFTS_ACTIVITY = [
  { id: 'act-1', code: 'MAT', title: 'Advanced Calculus II - Unit 3', progress: 85, status: 'Borrador', dateText: 'Modificado hace 2 horas' }
];

export const COORDINATOR_REVIEWS: ReviewActivity[] = [
  { id: 'rev-1', docente: 'Ricardo Morales', initials: 'RM', planification: 'Cálculo Diferencial II', lastAction: 'Revisión enviada hace 2h', status: 'PENDIENTE' },
  { id: 'rev-2', docente: 'Elena Luna', initials: 'EL', planification: 'Literatura Hispana', lastAction: 'Firma digital registrada', status: 'FINALIZADO' },
  { id: 'rev-3', docente: 'Javier Vargas', initials: 'JV', planification: 'Física de Partículas', lastAction: 'Comentario agregado', status: 'OBSERVADO' }
];

export const DEPARTMENT_PROGRESS_DATA: DepartmentProgress[] = [
  { name: 'Ciencias Exactas', percentage: 98 },
  { name: 'Humanidades', percentage: 85 },
  { name: 'Artes y Cultura', percentage: 72 },
  { name: 'Educación Física', percentage: 64 }
];

export const BOTTLENECK_ALERTS: BottleneckAlert[] = [
  { department: 'Arte y Cultura', delayDays: 12, pendingCount: 8 },
  { department: 'Idiomas', delayDays: 8, pendingCount: 5 }
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  { day: 4, title: 'Calc-II Quiz', type: 'quiz' },
  { day: 12, title: 'Submission!', type: 'submission' }
];

export const VERSIONES_HISTORIAL: VersionInfo[] = [
  {
    version: 'v4.0',
    fecha: 'Hoy, 10:45 AM',
    autor: 'Docente PLANEA',
    comentario: 'Ajuste de objetivos de aprendizaje...',
    badge: 'ACTUAL',
    avatarChar: 'D'
  },
  {
    version: 'v3.2',
    fecha: 'Ayer, 03:20 PM',
    autor: 'Marta Rodríguez',
    comentario: 'Inclusión de recursos audiovisuales.',
    avatarChar: 'M'
  }
];

export const INICIAL_PLAN: PlanEstudio = {
  id: 'plan_lógica',
  version: 'v4.0',
  materia: 'Lógica Formal y Argumentación',
  grado: '3ero Secundaria',
  fechaInicio: '2026-06-01',
  duracionEstimada: '4 semanas',
  objetivoGeneral: 'Desarrollar habilidades críticas de razonamiento lógico y argumentación...',
  objetivosEspecificos: [
    'Identificar y clasificar falacias formales e informales...'
  ],
  tipoConceptual: true,
  tipoProcedimental: true,
  tipoActitudinal: false,
  descripcionTematica: 'Lógica formal proposicional...',
  actividades: [
    {
      id: 'act_1',
      fase: 'Fase de Inicio',
      titulo: 'Activación de Conocimientos: El Dilema del Tranvía',
      duracion: '45 min',
      descripcion: 'Se presenta el dilema...',
      recursos: ['Recurso_A_12.pdf']
    }
  ],
  recursosDigitales: ['Plataforma Interactiva'],
  instrumentoSugerido: 'RÚBRICA',
  indicadoresEvaluacion: 'Valora la lógica formal...',
  ultimaActualizacion: 'Hoy, 10:45 AM',
  autor: 'Docente PLANEA',
  comentarios: 'Ajuste de objetivos'
};
