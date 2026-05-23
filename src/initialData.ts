import { ActivityLog, AuditEntry, DepartmentStats, UserProfile, SystemNotificationSettings } from './types';

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    user: { name: 'Ricardo Morales', avatarInitials: 'RM', avatarColor: 'secondary' },
    celula: 'Cálculo Diferencial II',
    timestamp: 'Hace 2 ciclos',
    status: 'Processing'
  },
  {
    id: 'log-2',
    user: { name: 'Elena Luna', avatarInitials: 'EL', avatarColor: 'primary' },
    celula: 'Literatura Hispana',
    timestamp: 'Commit Finalizado',
    status: 'Synced'
  },
  {
    id: 'log-3',
    user: { name: 'Javier Vargas', avatarInitials: 'JV', avatarColor: 'neutral' },
    celula: 'Física de Partículas',
    timestamp: 'Log: Comentario',
    status: 'Observed'
  },
  {
    id: 'log-4',
    user: { name: 'Sofía Castro', avatarInitials: 'SC', avatarColor: 'primary' },
    celula: 'Química Orgánica',
    timestamp: 'Hace 5 ciclos',
    status: 'Synced'
  },
  {
    id: 'log-5',
    user: { name: 'Andrés López', avatarInitials: 'AL', avatarColor: 'secondary' },
    celula: 'Historia Moderna',
    timestamp: 'Pendiente de Firma',
    status: 'Processing'
  }
];

export const INITIAL_AUDIT_ENTRIES: AuditEntry[] = [
  {
    id: 'ae-1',
    timestampDate: '2023.10.24',
    timestampTime: '09:45:12 UTC',
    departmentId: 'MAT_ADVANCED',
    delayMetric: '5_DAYS',
    riskLevel: 'CRITICAL_ERR',
    authorizedBy: { name: 'R_MENDOZA', initials: 'RM' },
    currentStatus: 'HALTED'
  },
  {
    id: 'ae-2',
    timestampDate: '2023.10.23',
    timestampTime: '14:20:44 UTC',
    departmentId: 'LANG_COMM',
    delayMetric: '3_DAYS',
    riskLevel: 'HIGH_WARN',
    authorizedBy: { name: 'L_SANCHEZ', initials: 'LS' },
    currentStatus: 'ACTIVE'
  },
  {
    id: 'ae-3',
    timestampDate: '2023.10.22',
    timestampTime: '11:05:01 UTC',
    departmentId: 'NAT_SCIENCES',
    delayMetric: '2_DAYS',
    riskLevel: 'MED_NORM',
    authorizedBy: { name: 'A_GARCIA', initials: 'AG' },
    currentStatus: 'COMMIT_OK'
  },
  {
    id: 'ae-4',
    timestampDate: '2023.10.21',
    timestampTime: '18:12:30 UTC',
    departmentId: 'MAT_ADVANCED',
    delayMetric: '4_DAYS',
    riskLevel: 'CRITICAL_ERR',
    authorizedBy: { name: 'R_MENDOZA', initials: 'RM' },
    currentStatus: 'HALTED'
  },
  {
    id: 'ae-5',
    timestampDate: '2023.10.20',
    timestampTime: '08:30:15 UTC',
    departmentId: 'LANG_COMM',
    delayMetric: '1_DAY',
    riskLevel: 'MED_NORM',
    authorizedBy: { name: 'F_PATEL', initials: 'FP' },
    currentStatus: 'COMMIT_OK'
  },
  {
    id: 'ae-6',
    timestampDate: '2023.10.19',
    timestampTime: '16:02:45 UTC',
    departmentId: 'SOC_SCIENCES',
    delayMetric: '3_DAYS',
    riskLevel: 'HIGH_WARN',
    authorizedBy: { name: 'E_GOMEZ', initials: 'EG' },
    currentStatus: 'ACTIVE'
  },
  {
    id: 'ae-7',
    timestampDate: '2023.10.18',
    timestampTime: '10:44:00 UTC',
    departmentId: 'NAT_SCIENCES',
    delayMetric: '1_DAY',
    riskLevel: 'MED_NORM',
    authorizedBy: { name: 'A_GARCIA', initials: 'AG' },
    currentStatus: 'COMMIT_OK'
  },
  {
    id: 'ae-8',
    timestampDate: '2023.10.17',
    timestampTime: '12:30:11 UTC',
    departmentId: 'SOC_SCIENCES',
    delayMetric: '6_DAYS',
    riskLevel: 'CRITICAL_ERR',
    authorizedBy: { name: 'L_SANCHEZ', initials: 'LS' },
    currentStatus: 'HALTED'
  },
  {
    id: 'ae-9',
    timestampDate: '2023.10.16',
    timestampTime: '09:00:22 UTC',
    departmentId: 'MAT_ADVANCED',
    delayMetric: '2_DAYS',
    riskLevel: 'MED_NORM',
    authorizedBy: { name: 'R_MENDOZA', initials: 'RM' },
    currentStatus: 'COMMIT_OK'
  },
  {
    id: 'ae-10',
    timestampDate: '2023.10.15',
    timestampTime: '15:20:10 UTC',
    departmentId: 'SOC_SCIENCES',
    delayMetric: '2_DAYS',
    riskLevel: 'HIGH_WARN',
    authorizedBy: { name: 'E_GOMEZ', initials: 'EG' },
    currentStatus: 'ACTIVE'
  },
  {
    id: 'ae-11',
    timestampDate: '2023.10.14',
    timestampTime: '11:15:33 UTC',
    departmentId: 'LANG_COMM',
    delayMetric: '3_DAYS',
    riskLevel: 'HIGH_WARN',
    authorizedBy: { name: 'F_PATEL', initials: 'FP' },
    currentStatus: 'ACTIVE'
  },
  {
    id: 'ae-12',
    timestampDate: '2023.10.13',
    timestampTime: '07:11:42 UTC',
    departmentId: 'NAT_SCIENCES',
    delayMetric: '1_DAY',
    riskLevel: 'MED_NORM',
    authorizedBy: { name: 'A_GARCIA', initials: 'AG' },
    currentStatus: 'COMMIT_OK'
  }
];

export const INITIAL_DEPT_STATS: DepartmentStats[] = [
  {
    name: 'Exactas',
    planes: 142,
    avance: 98,
    alertas: 'Cleared',
    alertCount: 0,
    latencia: '0.8d'
  },
  {
    name: 'Humanidades',
    planes: 96,
    avance: 82,
    alertas: 'Pending',
    alertCount: 3,
    latencia: '2.4d'
  },
  {
    name: 'Idiomas',
    planes: 75,
    avance: 75,
    alertas: 'Pending',
    alertCount: 5,
    latencia: '3.1d'
  },
  {
    name: 'Física',
    planes: 55,
    avance: 68,
    alertas: 'Cleared',
    alertCount: 0,
    latencia: '1.2d'
  },
  {
    name: 'Artes',
    planes: 64,
    avance: 52,
    alertas: 'Critical',
    alertCount: 14,
    latencia: '6.2d'
  }
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Dr. Alejandro Castillo Morales',
  email: 'castillo.edu@planea.inst',
  cargo: 'Docente Senior',
  ciclo: 'Ciclo 2024',
  imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO5ewQX08LqR9C7WtaHITMd8Dm0m3WGPVVWlKfXtvQODTJaLYSjXhDBn7Z08XQZy98fJGD7RmMpeJ1GLOE7YynihpPtANZsRXLk15vEla1HSU-8McUvIN-uFO9kFvodushRGdfFpRg75rwdCptZ2mTZiVTWNw-na6BCHuXK01xP5glc0GUIY1QSyrTKK5CBFX61V5wm8yOU7NOUZKkLgggwNJDHcPowHBJ4GCbIJ1jGA9lUZZfOtQzdxridiBE9Cnf1TbMZV4KnzE',
  rolAcademico: 'Docente Senior',
  miembroDesde: 'Feb 2022',
  estado: 'En Línea',
  twoFactorEnabled: true
};

export const DEFAULT_NOTIFICATIONS: SystemNotificationSettings = {
  revisionesAcademicas: true,
  comentariosFeedback: true,
  alertasSistema: false,
  frecuencia: 'Inmediato'
};
