import { UserRole } from '../types/user';
import { ModuleId } from './roles';

export interface ModuleConfig {
  id: ModuleId;
  name: string;
  icon: string;
  path: string;
  roles: UserRole[];
  description: string;
  color: string;
}

export const MODULE_CONFIG: ModuleConfig[] = [
  {
    id: 'dashboard',
    name: 'Clinical Dashboard',
    icon: 'LayoutDashboard',
    path: '/dashboard',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST,
      UserRole.RADIOLOGIST,
    ],
    description: 'Centralized view of all clinical activities and key metrics',
    color: '#1e40af',
  },
  {
    id: 'patients',
    name: 'Patient Registration',
    icon: 'UserPlus',
    path: '/patients',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.RADIOLOGIST,
    ],
    description: 'Register and manage patient records with ABHA integration',
    color: '#16a34a',
  },
  {
    id: 'queue',
    name: 'Queue Management',
    icon: 'ListOrdered',
    path: '/queue',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST,
    ],
    description: 'Real-time OPD queue management with token system',
    color: '#f59e0b',
  },
  {
    id: 'emr',
    name: 'EMR',
    icon: 'FileText',
    path: '/emr',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.LAB_TECHNICIAN, UserRole.RADIOLOGIST,
    ],
    description: 'Electronic Medical Records with complete patient history',
    color: '#9333ea',
  },
  {
    id: 'prescriptions',
    name: 'Smart Prescription',
    icon: 'Stethoscope',
    path: '/prescriptions',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.PHARMACIST,
    ],
    description: 'AI-assisted prescription generation and management',
    color: '#0d9488',
  },
  {
    id: 'billing',
    name: 'Billing & Insurance',
    icon: 'Receipt',
    path: '/billing',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECEPTIONIST,
    ],
    description: 'Complete billing, invoicing, and insurance claim management',
    color: '#ea580c',
  },
  {
    id: 'lab',
    name: 'Lab Management',
    icon: 'FlaskConical',
    path: '/lab',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.LAB_TECHNICIAN,
    ],
    description: 'Laboratory test ordering, results, and reporting',
    color: '#0891b2',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    icon: 'Pill',
    path: '/pharmacy',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PHARMACIST,
    ],
    description: 'Medicine dispensing, inventory, and prescription fulfillment',
    color: '#059669',
  },
  {
    id: 'radiology',
    name: 'Radiology & Imaging',
    icon: 'Scan',
    path: '/radiology',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.RADIOLOGIST,
    ],
    description: 'Medical imaging management and DICOM integration',
    color: '#4f46e5',
  },
  {
    id: 'telemedicine',
    name: 'Telemedicine',
    icon: 'Video',
    path: '/telemedicine',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.RECEPTIONIST,
      UserRole.PATIENT,
    ],
    description: 'Video consultations and remote patient monitoring',
    color: '#db2777',
  },
  {
    id: 'ipd',
    name: 'IPD Management',
    icon: 'BedDouble',
    path: '/ipd',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
    ],
    description: 'In-patient department management and bed allocation',
    color: '#e11d48',
  },
  {
    id: 'staff',
    name: 'Staff & HRM',
    icon: 'Users',
    path: '/staff',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN,
    ],
    description: 'Human resource management for clinical and non-clinical staff',
    color: '#0284c7',
  },
  {
    id: 'attendance',
    name: 'Attendance',
    icon: 'Clock',
    path: '/attendance',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST,
      UserRole.RADIOLOGIST,
    ],
    description: 'Staff attendance tracking and leave management',
    color: '#7c3aed',
  },
  {
    id: 'inventory',
    name: 'Inventory & Stores',
    icon: 'Package',
    path: '/inventory',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.NURSE, UserRole.PHARMACIST,
    ],
    description: 'Medical supplies, equipment, and general inventory management',
    color: '#84cc16',
  },
  {
    id: 'reports',
    name: 'Reports & Analytics',
    icon: 'BarChart3',
    path: '/reports',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR,
    ],
    description: 'Comprehensive reports, analytics, and business intelligence',
    color: '#c026d3',
  },
  {
    id: 'patient-portal',
    name: 'Patient Portal',
    icon: 'UserCircle',
    path: '/patient-portal',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.RECEPTIONIST, UserRole.PATIENT,
    ],
    description: 'Patient self-service portal for appointments and records',
    color: '#0f766e',
  },
  {
    id: 'communication',
    name: 'Communication Hub',
    icon: 'MessageSquare',
    path: '/communication',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE,
      UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST,
      UserRole.RADIOLOGIST, UserRole.PATIENT,
    ],
    description: 'Internal messaging, SMS, and WhatsApp integration',
    color: '#2563eb',
  },
  {
    id: 'referrals',
    name: 'Referral Management',
    icon: 'Share2',
    path: '/referrals',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR,
    ],
    description: 'Patient referral tracking and specialist network management',
    color: '#d97706',
  },
  {
    id: 'compliance',
    name: 'Compliance & Legal',
    icon: 'ShieldCheck',
    path: '/compliance',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN,
    ],
    description: 'Regulatory compliance, legal documents, and audit trails',
    color: '#dc2626',
  },
  {
    id: 'ai-engine',
    name: 'AI Clinical Engine',
    icon: 'Brain',
    path: '/ai-engine',
    roles: [
      UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR,
    ],
    description: 'AI-powered clinical decision support and insights',
    color: '#7c3aed',
  },
] as const;

// Get module by ID
export function getModuleById(id: ModuleId): ModuleConfig | undefined {
  return MODULE_CONFIG.find(module => module.id === id);
}

// Get modules accessible by role
export function getModulesByRole(role: UserRole): ModuleConfig[] {
  return MODULE_CONFIG.filter(module => module.roles.includes(role));
}
