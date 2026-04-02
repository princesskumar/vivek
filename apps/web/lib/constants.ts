export const APP_NAME = 'MedAxis';
export const APP_DESCRIPTION = "India's most complete Clinical Management Platform";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const APP_ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  PATIENTS: '/patients',
  QUEUE: '/queue',
  EMR: '/emr',
  PRESCRIPTIONS: '/prescriptions',
  BILLING: '/billing',
  LAB: '/lab',
  PHARMACY: '/pharmacy',
  RADIOLOGY: '/radiology',
  TELEMEDICINE: '/telemedicine',
  IPD: '/ipd',
  STAFF: '/staff',
  ATTENDANCE: '/attendance',
  INVENTORY: '/inventory',
  REPORTS: '/reports',
  PATIENT_PORTAL: '/patient-portal',
  COMMUNICATION: '/communication',
  REFERRALS: '/referrals',
  COMPLIANCE: '/compliance',
  AI_ENGINE: '/ai-engine',
} as const;

export const MODULE_COLORS = {
  dashboard: 'bg-blue-500',
  patients: 'bg-green-500',
  queue: 'bg-amber-500',
  emr: 'bg-purple-500',
  prescriptions: 'bg-teal-500',
  billing: 'bg-orange-500',
  lab: 'bg-cyan-500',
  pharmacy: 'bg-emerald-500',
  radiology: 'bg-indigo-500',
  telemedicine: 'bg-pink-500',
  ipd: 'bg-rose-500',
  staff: 'bg-sky-500',
  attendance: 'bg-violet-500',
  inventory: 'bg-lime-500',
  reports: 'bg-fuchsia-500',
  'patient-portal': 'bg-teal-600',
  communication: 'bg-blue-600',
  referrals: 'bg-amber-600',
  compliance: 'bg-red-500',
  'ai-engine': 'bg-purple-600',
} as const;
