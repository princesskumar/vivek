import { IndianState } from '../types/patient';

export { IndianState };

// GST State Codes (for billing)
export const GST_STATE_CODES: Record<IndianState, string> = {
  [IndianState.ANDHRA_PRADESH]: '37',
  [IndianState.ARUNACHAL_PRADESH]: '12',
  [IndianState.ASSAM]: '18',
  [IndianState.BIHAR]: '10',
  [IndianState.CHHATTISGARH]: '22',
  [IndianState.GOA]: '30',
  [IndianState.GUJARAT]: '24',
  [IndianState.HARYANA]: '06',
  [IndianState.HIMACHAL_PRADESH]: '02',
  [IndianState.JHARKHAND]: '20',
  [IndianState.KARNATAKA]: '29',
  [IndianState.KERALA]: '32',
  [IndianState.MADHYA_PRADESH]: '23',
  [IndianState.MAHARASHTRA]: '27',
  [IndianState.MANIPUR]: '14',
  [IndianState.MEGHALAYA]: '17',
  [IndianState.MIZORAM]: '15',
  [IndianState.NAGALAND]: '13',
  [IndianState.ODISHA]: '21',
  [IndianState.PUNJAB]: '03',
  [IndianState.RAJASTHAN]: '08',
  [IndianState.SIKKIM]: '11',
  [IndianState.TAMIL_NADU]: '33',
  [IndianState.TELANGANA]: '36',
  [IndianState.TRIPURA]: '16',
  [IndianState.UTTAR_PRADESH]: '09',
  [IndianState.UTTARAKHAND]: '05',
  [IndianState.WEST_BENGAL]: '19',
  [IndianState.ANDAMAN_NICOBAR]: '35',
  [IndianState.CHANDIGARH]: '04',
  [IndianState.DADRA_NAGAR_HAVELI]: '26',
  [IndianState.DELHI]: '07',
  [IndianState.JAMMU_KASHMIR]: '01',
  [IndianState.LADAKH]: '38',
  [IndianState.LAKSHADWEEP]: '31',
  [IndianState.PUDUCHERRY]: '34',
};

// ABHA ID format regex (14 digits)
export const ABHA_ID_REGEX = /^\d{14}$/;

// Aadhaar format regex (12 digits, optional spaces)
export const AADHAAR_REGEX = /^\d{4}\s?\d{4}\s?\d{4}$/;

// Indian phone format (+91 followed by 10 digits)
export const INDIAN_PHONE_REGEX = /^\+91[6-9]\d{9}$/;
export const INDIAN_PHONE_REGEX_SIMPLE = /^[6-9]\d{9}$/;

// Patient ID format: UNI-MED-YYYY-XXXXX
export const PATIENT_ID_REGEX = /^UNI-MED-\d{4}-\d{5}$/;

// PIN code regex (6 digits)
export const PINCODE_REGEX = /^\d{6}$/;

// GST Number regex (15 characters)
export const GST_NUMBER_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/;

// Format phone number to Indian format (+91)
export function formatIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+${digits}`;
  }
  return phone;
}

// Format Aadhaar with spaces (1234 5678 9012)
export function formatAadhaar(aadhaar: string): string {
  const digits = aadhaar.replace(/\D/g, '');
  if (digits.length === 12) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 8)} ${digits.slice(8, 12)}`;
  }
  return aadhaar;
}

// Format currency in INR
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Format currency without symbol
export function formatINRNoSymbol(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Format date in Indian format (DD/MM/YYYY)
export function formatDateIndian(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

// Generate Patient ID (UNI-MED-YYYY-XXXXX)
export function generatePatientId(sequenceNumber: number): string {
  const year = new Date().getFullYear();
  const paddedSequence = sequenceNumber.toString().padStart(5, '0');
  return `UNI-MED-${year}-${paddedSequence}`;
}

// Generate Indian GST invoice number
export function generateGSTInvoiceNumber(
  stateCode: string,
  entityCode: string,
  sequenceNumber: number
): string {
  const year = new Date().getFullYear().toString().slice(-2);
  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const paddedSequence = sequenceNumber.toString().padStart(4, '0');
  return `${stateCode}${entityCode}${year}${month}${paddedSequence}`;
}

// Medicine schedule categories (India)
export enum MedicineSchedule {
  SCHEDULE_H = 'H', // Prescription drugs
  SCHEDULE_H1 = 'H1', // Narcotics and psychotropic
  SCHEDULE_X = 'X', // Narcotic drugs
  SCHEDULE_C = 'C', // Biological products
  SCHEDULE_C1 = 'C1', // Other biologicals
  SCHEDULE_P = 'P', // Poison
  OTC = 'OTC', // Over the counter
}
