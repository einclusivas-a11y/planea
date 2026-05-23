/**
 * Types representing the state and data structure of the PLANEA system.
 * This file consolidates all types across all modules and views to prevent compilation errors.
 */

export type ViewType = 'editor' | 'preview' | 'history' | 'dashboard' | 'manual' | 'training' | 'login' | 'library' | 'settings' | 'support' | 'migration';

export type LanguageType = 'es' | 'en';

export type ActiveScreen = 'document' | 'notifications';

export type Role = 'Docente' | 'Coordinador';

export type ActiveTab = 'dashboard' | 'creador' | 'biblioteca' | 'configuracion';

export enum PlanningType {
  SECUENCIA = 'secuencia',
  PROYECTO = 'proyecto',
  UNIDAD = 'unidad',
  TALLER = 'taller'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'docente' | 'director' | 'admin' | 'root';
  avatar: string;
  title: string;
  department?: string;
  token?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  cargo?: string;
  position?: string;
  ciclo?: string;
  academicCycle?: string;
  imgUrl?: string;
  avatarUrl?: string;
  rolAcademico?: string;
  role?: string;
  miembroDesde?: string;
  memberSince?: string;
  estado?: string;
  status?: 'ACTIVO' | 'INACTIVO' | string;
  twoFactorEnabled?: boolean;
}

export interface UserSession {
  email: string;
  name: string;
  institution: string;
}

export interface SystemUser {
  name: string;
  role: string;
  department: string;
  avatar: string;
  signatureCertId: string;
}

export interface ActivityLog {
  id: string;
  user: {
    name: string;
    avatarInitials: string;
    avatarColor: 'primary' | 'secondary' | 'neutral';
  };
  celula: string;
  timestamp: string;
  status: 'Processing' | 'Synced' | 'Observed';
}

export interface MetricCardData {
  title: string;
  value: string | number;
  highlightText?: string;
  progressPercent?: number;
  infoText?: string;
}

export interface AuditEntry {
  id: string;
  timestampDate: string;
  timestampTime: string;
  departmentId: string;
  delayMetric: string;
  riskLevel: 'CRITICAL_ERR' | 'HIGH_WARN' | 'MED_NORM';
  authorizedBy: {
    initials: string;
    name: string;
  };
  currentStatus: 'HALTED' | 'ACTIVE' | 'COMMIT_OK';
}

export interface DepartmentStats {
  name: string;
  planes: number;
  avance: number; // 0-100
  alertas: 'Cleared' | 'Pending' | 'Critical';
  alertCount: number;
  latencia: string;
}

export interface SystemNotificationSettings {
  revisionesAcademicas: boolean;
  comentariosFeedback: boolean;
  alertasSistema: boolean;
  frecuencia: 'Inmediato' | 'Resumen Diario' | 'Semanal';
}

export interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  category: 'reviews' | 'signatures' | 'migrations' | 'general';
}

export interface SuggestedSession {
  sessionNum: number;
  title: string;
  description: string;
}

export interface AcademicUnit {
  id: string;
  type: 'unit';
  title: string;
  subject: string;
  grade: string;
  duration: string;
  description: string;
  objectives: string[];
  sessions: SuggestedSession[];
  resources: string[];
  createdAt: string;
}

export interface LessonSequence {
  inicio: {
    motivation: string;
    conflict: string;
    duration: string;
  };
  desarrollo: {
    activities: string;
    duration: string;
  };
  cierre: {
    evaluation: string;
    duration: string;
  };
}

export interface LessonSession {
  id: string;
  type: 'lesson';
  title: string;
  subject: string;
  grade: string;
  date: string;
  duration: string;
  unitId?: string;
  purpose: string;
  indicators: string[];
  sequence: LessonSequence;
  resources: string[];
  createdAt: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  grade: string;
  subject: string;
  modified?: string;
  icon?: 'science' | 'biotech' | 'math' | 'history' | string;
  startDate?: string;
  duration?: string;
  generalObjective?: string;
  specificObjectives?: SpecificObjective[];
  contentTypes?: {
    conceptual: boolean;
    procedural: boolean;
    actitudinal: boolean;
  };
  contentDescription?: string;
  activities?: Activity[];
  suggestedInstruments?: string[];
  selectedInstrument?: string;
  assessmentIndicators?: string;
}

export interface NextStepItem {
  id: string;
  title: string;
  due: string;
  status: 'Borrador' | 'pending';
}

export interface CalendarDay {
  dayName: string;
  dayNumber: number;
  isActive: boolean;
  hasEvent?: boolean;
}

export interface FAQItem {
  question: {
    es: string;
    en: string;
  };
  answer: {
    es: string;
    en: string;
  };
}

export interface SystemLogEntry {
  timestamp: string;
  message: string;
  type: 'system' | 'user' | 'success' | 'error' | 'warning';
}

export interface TrainingState {
  currentStep: number; // 1 to 5
  isLogActive: boolean;
  username: string;
  step1Completed: boolean;
  step2Completed: boolean;
  step2Subject: string;
  step2Grade: 'PRIMARIA' | 'SECUNDARIA' | 'SUPERIOR' | '';
  step2Objectives: string;
  step3Completed: boolean;
  step4Completed: boolean;
  step5Completed: boolean;
  logs: SystemLogEntry[];
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  totalPlans: number;
  approvedPlans: number;
  advancePercentage: number;
  alertsCount: number;
  alertsStatus: 'CRÍTICAS' | 'ACTIVAS' | 'NINGUNA';
  responseTime: number;
  director: string;
  isDestacado?: boolean;
  puntualidad: number;
  contenido: number;
  firmaDigital: number;
  recursos: number;
}

export interface ThresholdSettings {
  media: number;
  alta: number;
  critica: number;
  autoNotification: boolean;
}

export interface DepartmentRule {
  id: string;
  departmentName: string;
  icon: string;
  ruleType: 'GRACIA' | 'ESTÁNDAR' | 'ESTRICTO';
  valueText: string;
}

export interface AuditLog {
  id: string;
  dateTime: string;
  user: string;
  role: string;
  action: string;
  previousState: string;
  newState: string;
  accessIP: string;
  accessLocation: string;
  severity: 'CRITICAL' | 'NORMAL' | 'CREATION';
}

export interface Certificate {
  id: string;
  date: string;
  cycle: string;
  code: string;
  department: string;
  downloadUrl: string;
}

export interface LevelCompliance {
  name: string;
  percentage: number;
  colorType: 'primary' | 'secondary' | 'tertiary';
}

export interface AcademicPlan {
  id: string;
  code: string;
  title: string;
  subject: string;
  grade: string;
  department: string;
  teacher: string;
  teacherAvatar: string;
  progress: number;
  status: 'Approved' | 'InRevision' | 'Borrador' | 'Rejected';
  updatedAt: string;
}

export interface SignatureHistory {
  id: string;
  planTitle: string;
  dateTime: string;
  actionType: string;
  hashCode: string;
  status: 'Success' | 'Rejected';
}

export interface SpecificObjective {
  id: string;
  num: string;
  text: string;
}

export interface Activity {
  id: string;
  title: string;
  duration: string;
  description: string;
  type?: 'inicio' | 'desarrollo' | 'cierre' | 'eva';
  phase?: 'Fase de Inicio' | 'Fase de Desarrollo' | 'Fase de Cierre';
  attachment?: string;
}

export interface EvaluationCriterion {
  id: string;
  indicator: string;
  weight: number;
  technique: string;
}

export interface Planificacion {
  id: string;
  title?: string;
  titulo?: string;
  description?: string;
  level?: string;
  grade?: string;
  subject?: string;
  unit?: string;
  date?: string;
  cycle?: string;
  duration?: string;
  status?: 'Borrador' | 'pending' | 'signed' | 'revised' | string;
  estado?: 'PENDIENTE' | 'FINALIZADO' | 'OBSERVADO' | string;
  progress?: number;
  authorId?: string;
  authorName?: string;
  objectives?: string[];
  contents?: {
    conceptual: string;
    procedimental: string;
    actitudinal: string;
  };
  activities?: Activity[];
  criteria?: EvaluationCriterion[];
  selectedInstrument?: string;
  signatureHash?: string;
  signatureDate?: string;
  qrVerified?: boolean;
  docente?: string;
  iniciales?: string;
  departamento?: string;
  fecha?: string;
  ultimaAccion?: string;
  retrasoDias?: number;
  lastModifiedText?: string;
  lastModifiedDate?: string;
  isArchived?: boolean;
  archivedCycle?: string;
  isGuestAuthor?: boolean;
  // Copiloto IA fields
  modeloOrganizativo?: 'unidad' | 'proyecto' | 'secuencia' | 'taller';
  documentos?: DocumentoBibliorafico[];
  imagenesClases?: ImagenClase[];
  adecuaciones?: AdecuacionCurricular[];
  metasAlineadas?: string[];
}

export type Planification = Planificacion;

// ── Copiloto IA Types ──────────────────────────────────────────
export interface MarcosCurriculares {
  metas: string[];
  contenidos: string[];
  progresiones: string[];
  aprendizajes: string[];
  indicadores: string[];
  metasAlineadas?: string[];
}

export interface DocumentoBibliorafico {
  id: string;
  tipo: 'docx' | 'pdf' | 'imagen' | 'url';
  nombre: string;
  ruta?: string;
  url?: string;
  contenidoExtraido?: string;
  marcosCurriculares?: MarcosCurriculares;
  fechaCarga: string;
}

export interface ImagenClase {
  id: number;
  actividadId?: number;
  claseNumero: number;
  tipo: 'dibujo' | 'foto' | 'tabla' | 'ejemplo' | 'otro';
  ruta: string;
  descripcion?: string;
  ordenamiento: number;
}

export interface AdecuacionCurricular {
  id: number;
  planificacion_original_id: number;
  tipo_adaptacion: 'estudiantes_especiales' | 'bajo_nivel';
  titulo: string;
  objetivos_adaptados?: string[];
  contenidos_adaptados?: {
    conceptual?: string;
    procedimental?: string;
    actitudinal?: string;
  };
  actividades_adaptadas?: string[];
  notas_diferenciacion?: string;
  fecha_generacion: Date;
  generado_por: 'copiloto_ia' | 'manual';
}

export type ModeloOrganizativo = 'unidad' | 'proyecto' | 'secuencia' | 'taller';

export interface CopilotoFormData {
  modeloOrganizativo?: ModeloOrganizativo;
  documentos: DocumentoBibliorafico[];
  marcos?: MarcosCurriculares;
  titulo?: string;
  subject?: string;
  level?: string;
  description?: string;
  objetivos?: string[];
  contenidos?: {
    conceptual: string;
    procedimental: string;
    actitudinal: string;
  };
  actividades?: Activity[];
  imagenesClases?: ImagenClase[];
  adecuaciones?: AdecuacionCurricular[];
  metasAlineadas?: string[];
}

export interface ValidationRecord {
  id: string;
  planId: string;
  planTitle: string;
  validatorName: string;
  timestamp: string;
  status: 'approved' | 'rejected' | 'pending';
  hash: string;
  grade: string;
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Reply {
  id: string;
  author: string;
  avatar: string;
  role: string;
  text: string;
  timestamp: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  role: string;
  category: 'objetivos' | 'contenidos' | 'actividades' | 'general';
  text: string;
  timestamp: string;
  isResolved: boolean;
  replies?: Reply[];
}

export interface NotificationItem {
  id: string;
  type: 'observation' | 'correction' | 'approval';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  section?: 'objetivos' | 'contenidos' | 'actividades' | 'general';
  planName?: string;
}

export interface Objective {
  id: string;
  text: string;
}

export interface ContentRow {
  id: string;
  unit: string;
  topic: string;
  duration: string;
}

export interface ActivityCard {
  id: string;
  title: string;
  description: string;
}

export interface PlanDocument {
  title: string;
  teacher: string;
  cycle: string;
  subject: string;
  level: string;
  objectivesQuote: string;
  objectives: Objective[];
  contents: ContentRow[];
  activitiesDescription: string;
  activities: ActivityCard[];
}

export interface Escalamiento {
  id: string;
  fecha: string;
  hora: string;
  departamento: string;
  temaPlan: string;
  retraso: string;
  retrasoDias: number;
  prioridad: 'CRÍTICA' | 'ALTA' | 'MEDIA';
  supervisor: string;
  supervisorIniciales: string;
  estado: 'PENDIENTE' | 'EN PROCESO' | 'RESUELTO';
  observaciones?: string;
  hasIncidentReported?: boolean;
}

export interface SupervisorPerf {
  id: string;
  nombre: string;
  iniciales: string;
  asignadas: number;
  resueltas: number;
  pendientes: number;
  eficiencia: number;
}

export interface DepartamentoCumplimiento {
  nombre: string;
  cumplimiento: number;
}

export interface AlertCuelloBotella {
  id: string;
  departamento: string;
  retrasoDias: number;
  detalles: string;
  categoria: 'planificaciones' | 'firmas';
  conteo: number;
}

export interface Actividad {
  id: string;
  fase: 'Fase de Inicio' | 'Fase de Desarrollo' | 'Fase de Cierre';
  titulo: string;
  duracion: string;
  descripcion: string;
  recursos: string[];
}

export interface PlanEstudio {
  id: string;
  version: string;
  materia: string;
  grado: string;
  fechaInicio: string;
  duracionEstimada: string;
  objetivoGeneral: string;
  objetivosEspecificos: string[];
  tipoConceptual: boolean;
  tipoProcedimental: boolean;
  tipoActitudinal: boolean;
  descripcionTematica: string;
  actividades: Actividad[];
  recursosDigitales: string[];
  instrumentoSugerido: 'RÚBRICA' | 'ESCALA ESTIMATIVA' | 'LISTA DE COTEJO' | 'PORTFOLIO';
  indicadoresEvaluacion: string;
  ultimaActualizacion: string;
  autor: string;
  comentarios: string;
}

export interface VersionInfo {
  version: string;
  fecha: string;
  autor: string;
  comentario: string;
  badge?: string;
  avatarChar: string;
}

export interface FileResource {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'zip' | 'docx';
  uploadDate: string;
}

export interface ReviewActivity {
  id: string;
  docente: string;
  planification: string;
  lastAction: string;
  status: 'PENDIENTE' | 'FINALIZADO' | 'OBSERVADO';
  initials: string;
}

export interface DepartmentProgress {
  name: string;
  percentage: number;
}

export interface BottleneckAlert {
  department: string;
  delayDays: number;
  pendingCount: number;
}

export interface CalendarEvent {
  day: number;
  title: string;
  type: 'quiz' | 'submission' | 'normal';
}

export interface Plan {
  id: string;
  subject: string;
  grade: string;
  title: string;
  startDate: string;
  duration: string;
  objectiveGeneral: string;
  objectivesSpecific: string[];
  contentTypes: {
    conceptual: boolean;
    procedural: boolean;
    actitudinal: boolean;
  };
  contentDescription: string;
  activities: Activity[];
  evaluationInstruments: string[];
  evaluationIndicators: string;
  completedPercentage: number;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  date: string;
  isCompleted: boolean;
  category: 'primary' | 'secondary' | 'pending';
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  subject: string;
  grade: string;
  url?: string;
}

export interface Resource {
  id: string;
  name: string;
  type: 'pdf' | 'video' | 'docx' | 'pptx' | 'zip' | 'other';
  date: string;
  size: string;
  imageUrl?: string;
  category: 'Todos' | 'Documentos' | 'Presentaciones' | 'Multimedia' | 'Otros';
  description?: string;
  tags?: string[];
  version?: string;
}

// Global data constants exported from types as expected by some components
export const initialDepartments: Department[] = [
  {
    id: 'exactas',
    name: 'Ciencias Exactas',
    icon: 'calculate',
    totalPlans: 142,
    approvedPlans: 139,
    advancePercentage: 98,
    alertsCount: 0,
    alertsStatus: 'NINGUNA',
    responseTime: 0.8,
    director: 'Prof. Ricardo Sosa',
    isDestacado: true,
    puntualidad: 95,
    contenido: 90,
    firmaDigital: 85,
    recursos: 92,
  },
  {
    id: 'humanidades',
    name: 'Humanidades',
    icon: 'history_edu',
    totalPlans: 96,
    approvedPlans: 79,
    advancePercentage: 82,
    alertsCount: 3,
    alertsStatus: 'ACTIVAS',
    responseTime: 2.4,
    director: 'Prof. Elisa Martínez',
    puntualidad: 80,
    contenido: 85,
    firmaDigital: 75,
    recursos: 82,
  },
  {
    id: 'idiomas',
    name: 'Idiomas',
    icon: 'translate',
    totalPlans: 80,
    approvedPlans: 60,
    advancePercentage: 75,
    alertsCount: 0,
    alertsStatus: 'NINGUNA',
    responseTime: 1.5,
    director: 'Prof. Jean Durant',
    puntualidad: 75,
    contenido: 72,
    recursos: 70,
    firmaDigital: 68,
  },
  {
    id: 'edfisica',
    name: 'Educación Física',
    icon: 'fitness_center',
    totalPlans: 40,
    approvedPlans: 27,
    advancePercentage: 68,
    alertsCount: 1,
    alertsStatus: 'ACTIVAS',
    responseTime: 3.1,
    director: 'Prof. Marcos Gómez',
    puntualidad: 68,
    contenido: 70,
    recursos: 65,
    firmaDigital: 60,
  },
  {
    id: 'artes',
    name: 'Artes y Cultura',
    icon: 'palette',
    totalPlans: 64,
    approvedPlans: 33,
    advancePercentage: 52,
    alertsCount: 14,
    alertsStatus: 'CRÍTICAS',
    responseTime: 6.2,
    director: 'Prof. Ricardo Sosa',
    puntualidad: 50,
    contenido: 62,
    recursos: 55,
    firmaDigital: 45,
  }
];

export const initialThresholdSettings: ThresholdSettings = {
  media: 3,
  alta: 7,
  critica: 12,
  autoNotification: true,
};

export const initialDepartmentRules: DepartmentRule[] = [
  {
    id: 'rule-artes',
    departmentName: 'Departamento de Artes',
    icon: 'palette',
    ruleType: 'GRACIA',
    valueText: '+2 Días de Gracia',
  },
  {
    id: 'rule-idiomas',
    departmentName: 'Departamento de Idiomas',
    icon: 'translate',
    ruleType: 'ESTÁNDAR',
    valueText: 'Estándar',
  },
  {
    id: 'rule-exactas',
    departmentName: 'Ciencias Exactas',
    icon: 'science',
    ruleType: 'ESTRICTO',
    valueText: '-1 Día (Estricto)',
  },
  {
    id: 'rule-humanidades',
    departmentName: 'Humanidades',
    icon: 'history_edu',
    ruleType: 'ESTÁNDAR',
    valueText: 'Estándar',
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'audit-1',
    dateTime: '2026-05-23 14:22:05 UTC',
    user: 'Sarah Connor',
    role: 'Security Lead',
    action: 'SENSITIVITY_REDUCED',
    previousState: '{"low_bound": 0.85}',
    newState: '{"low_bound": 0.60}',
    accessIP: '192.168.1.104',
    accessLocation: 'London, UK',
    severity: 'CRITICAL',
  },
  {
    id: 'audit-2',
    dateTime: '2026-05-23 12:05:11 UTC',
    user: 'Bob Richards',
    role: 'DevOps',
    action: 'THRESHOLD_UPDATE',
    previousState: '{"timeout": 5000}',
    newState: '{"timeout": 8000}',
    accessIP: '10.0.0.45',
    accessLocation: 'Internal Node',
    severity: 'NORMAL',
  },
  {
    id: 'audit-3',
    dateTime: '2026-05-22 18:45:00 UTC',
    user: 'Alice Miller',
    role: 'Quality Assur.',
    action: 'RULE_CREATION',
    previousState: 'N/A (NEW)',
    newState: '{"id": "LAT-01", "val": 200}',
    accessIP: '74.125.22.101',
    accessLocation: 'Mountain View, US',
    severity: 'CREATION',
  },
  {
    id: 'audit-4',
    dateTime: '2026-05-22 09:12:33 UTC',
    user: 'Sarah Connor',
    role: 'Security Lead',
    action: 'SENSITIVITY_RESET',
    previousState: '{"val": 0.45}',
    newState: '{"val": 0.90}',
    accessIP: '192.168.1.104',
    accessLocation: 'London, UK',
    severity: 'NORMAL',
  }
];

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    date: '15 May 2026',
    cycle: '2025-2026',
    code: 'PLC-2526-X9F2',
    department: 'Ciencias Exactas',
    downloadUrl: '#',
  },
  {
    id: 'cert-2',
    date: '12 Jan 2026',
    cycle: '2025-2026',
    code: 'PLC-2526-K2L0',
    department: 'Humanidades',
    downloadUrl: '#',
  },
  {
    id: 'cert-3',
    date: '10 Aug 2025',
    cycle: '2024-2025',
    code: 'PLC-2425-Z4W8',
    department: 'Idiomas',
    downloadUrl: '#',
  },
  {
    id: 'cert-4',
    date: '14 May 2025',
    cycle: '2024-2025',
    code: 'PLC-2425-A0B5',
    department: 'Artes y Cultura',
    downloadUrl: '#',
  }
];

export const levelsCompliance: LevelCompliance[] = [
  { name: 'Primario', percentage: 98, colorType: 'secondary' },
  { name: 'Secundario', percentage: 92, colorType: 'secondary' },
  { name: 'Secundario Técnico', percentage: 76, colorType: 'primary' },
  { name: 'Educación Especial', percentage: 85, colorType: 'tertiary' },
  { name: 'Adultos', percentage: 90, colorType: 'secondary' }
];
