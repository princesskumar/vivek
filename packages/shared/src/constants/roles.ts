import { UserRole } from '../types/user';

export { UserRole };

// Module identifiers
export type ModuleId =
  | 'dashboard'
  | 'patients'
  | 'queue'
  | 'emr'
  | 'prescriptions'
  | 'billing'
  | 'lab'
  | 'pharmacy'
  | 'radiology'
  | 'telemedicine'
  | 'ipd'
  | 'staff'
  | 'attendance'
  | 'inventory'
  | 'reports'
  | 'patient-portal'
  | 'communication'
  | 'referrals'
  | 'compliance'
  | 'ai-engine'
  | 'settings';

// Permissions for each role
export const ROLE_PERMISSIONS: Record<UserRole, ModuleId[]> = {
  [UserRole.SUPER_ADMIN]: [
    'dashboard', 'patients', 'queue', 'emr', 'prescriptions', 'billing', 'lab',
    'pharmacy', 'radiology', 'telemedicine', 'ipd', 'staff', 'attendance',
    'inventory', 'reports', 'patient-portal', 'communication', 'referrals',
    'compliance', 'ai-engine', 'settings',
  ],
  [UserRole.ADMIN]: [
    'dashboard', 'patients', 'queue', 'emr', 'prescriptions', 'billing', 'lab',
    'pharmacy', 'radiology', 'telemedicine', 'ipd', 'staff', 'attendance',
    'inventory', 'reports', 'patient-portal', 'communication', 'referrals',
    'compliance', 'ai-engine', 'settings',
  ],
  [UserRole.DOCTOR]: [
    'dashboard', 'patients', 'queue', 'emr', 'prescriptions', 'lab',
    'radiology', 'telemedicine', 'ipd', 'communication', 'referrals', 'ai-engine',
  ],
  [UserRole.NURSE]: [
    'dashboard', 'patients', 'queue', 'emr', 'prescriptions', 'lab',
    'ipd', 'communication', 'inventory',
  ],
  [UserRole.RECEPTIONIST]: [
    'dashboard', 'patients', 'queue', 'billing', 'telemedicine',
    'communication', 'patient-portal',
  ],
  [UserRole.LAB_TECHNICIAN]: [
    'dashboard', 'patients', 'lab', 'emr', 'communication',
  ],
  [UserRole.PHARMACIST]: [
    'dashboard', 'pharmacy', 'prescriptions', 'inventory', 'communication',
  ],
  [UserRole.RADIOLOGIST]: [
    'dashboard', 'patients', 'radiology', 'emr', 'communication',
  ],
  [UserRole.PATIENT]: [
    'patient-portal', 'telemedicine', 'communication',
  ],
};

// Helper function to check if a role has access to a module
export function hasModuleAccess(role: UserRole, moduleId: ModuleId): boolean {
  return ROLE_PERMISSIONS[role]?.includes(moduleId) ?? false;
}

// Role display names
export const ROLE_DISPLAY_NAMES: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: 'Super Admin',
  [UserRole.ADMIN]: 'Administrator',
  [UserRole.DOCTOR]: 'Doctor',
  [UserRole.NURSE]: 'Nurse',
  [UserRole.RECEPTIONIST]: 'Receptionist',
  [UserRole.LAB_TECHNICIAN]: 'Lab Technician',
  [UserRole.PHARMACIST]: 'Pharmacist',
  [UserRole.RADIOLOGIST]: 'Radiologist',
  [UserRole.PATIENT]: 'Patient',
};
