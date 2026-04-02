import { z } from 'zod';
import {
  ABHA_ID_REGEX,
  AADHAAR_REGEX,
  INDIAN_PHONE_REGEX,
  INDIAN_PHONE_REGEX_SIMPLE,
  PATIENT_ID_REGEX,
  PINCODE_REGEX,
} from '../constants/india';
import { IndianState, Gender, BloodGroup, UserRole } from '../types';

// Email validation
export const emailSchema = z
  .string()
  .email('Please enter a valid email address')
  .min(5, 'Email is too short')
  .max(255, 'Email is too long');

// Indian phone validation (+91 format)
export const indianPhoneSchema = z
  .string()
  .regex(
    INDIAN_PHONE_REGEX,
    'Phone number must be in format +91XXXXXXXXXX (10 digits after +91)'
  );

// Indian phone validation (simple format, no country code)
export const indianPhoneSimpleSchema = z
  .string()
  .regex(
    INDIAN_PHONE_REGEX_SIMPLE,
    'Phone number must be 10 digits starting with 6-9'
  );

// Aadhaar validation (12 digits)
export const aadhaarSchema = z
  .string()
  .regex(
    AADHAAR_REGEX,
    'Aadhaar must be 12 digits (format: 1234 5678 9012 or 123456789012)'
  );

// ABHA ID validation (14 digits)
export const abhaIdSchema = z
  .string()
  .regex(
    ABHA_ID_REGEX,
    'ABHA ID must be exactly 14 digits'
  );

// Patient ID validation (UNI-MED-YYYY-XXXXX)
export const patientIdSchema = z
  .string()
  .regex(
    PATIENT_ID_REGEX,
    'Patient ID must be in format UNI-MED-YYYY-XXXXX'
  );

// PIN code validation (6 digits)
export const pincodeSchema = z
  .string()
  .regex(
    PINCODE_REGEX,
    'PIN code must be exactly 6 digits'
  );

// Indian state validation
export const indianStateSchema = z.nativeEnum(IndianState);

// Gender validation
export const genderSchema = z.nativeEnum(Gender);

// Blood group validation
export const bloodGroupSchema = z.nativeEnum(BloodGroup);

// User role validation
export const userRoleSchema = z.nativeEnum(UserRole);

// Password validation (at least 8 chars, 1 uppercase, 1 lowercase, 1 number)
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// Full address validation schema
export const addressSchema = z.object({
  line1: z.string().min(1, 'Address line 1 is required').max(100, 'Address is too long'),
  line2: z.string().max(100, 'Address is too long').optional(),
  city: z.string().min(1, 'City is required').max(50, 'City name is too long'),
  state: indianStateSchema,
  pincode: pincodeSchema,
  country: z.string().default('India'),
});

// Emergency contact validation schema
export const emergencyContactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  relationship: z.string().min(1, 'Relationship is required').max(50, 'Relationship is too long'),
  phone: indianPhoneSchema,
});

// Pagination params validation
export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .refine((val) => val >= 1, 'Page must be at least 1'),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .refine((val) => val >= 1 && val <= 100, 'Limit must be between 1 and 100'),
});

// Sort params validation
export const sortSchema = z.object({
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

// Search query validation
export const searchSchema = z.object({
  q: z.string().min(1, 'Search query is required').max(100, 'Search query is too long'),
});

// Date range validation
export const dateRangeSchema = z.object({
  startDate: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid start date'),
  endDate: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid end date'),
});

// Helper function to sanitize phone number
export function sanitizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

// Helper function to validate and format phone
export function validateAndFormatPhone(phone: string): string | null {
  const sanitized = sanitizePhone(phone);

  // If 10 digits, add +91
  if (sanitized.length === 10 && INDIAN_PHONE_REGEX_SIMPLE.test(sanitized)) {
    return `+91${sanitized}`;
  }

  // If 12 digits and starts with 91
  if (sanitized.length === 12 && sanitized.startsWith('91')) {
    const withoutCountry = sanitized.slice(2);
    if (INDIAN_PHONE_REGEX_SIMPLE.test(withoutCountry)) {
      return `+${sanitized}`;
    }
  }

  // Already has +91
  if (phone.startsWith('+91') && phone.length === 13) {
    const withoutPlus = phone.slice(1);
    const sanitizedCheck = sanitizePhone(withoutPlus);
    if (sanitizedCheck.length === 12 && sanitizedCheck.startsWith('91')) {
      return phone;
    }
  }

  return null;
}
