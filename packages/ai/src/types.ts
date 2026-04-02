export interface AIProviderConfig {
  provider: 'openai' | 'gemini' | 'self-hosted';
  model: string;
  apiKey: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AIResponse<T = any> {
  success: boolean;
  data: T;
  confidence: number; // 0-1 confidence score
  provider: string;
  model: string;
  tokensUsed: number;
  latencyMs: number;
  cached: boolean;
}

export interface AIProvider {
  name: string;
  chat(prompt: string, systemPrompt?: string): Promise<AIResponse<string>>;
  structured<T>(prompt: string, schema: any, systemPrompt?: string): Promise<AIResponse<T>>;
}

// Clinical AI specific types
export interface SymptomAnalysisInput {
  symptoms: string[];
  patientAge: number;
  patientGender: string;
  duration: string;
  medicalHistory?: string[];
  currentMedications?: string[];
}

export interface SymptomAnalysisResult {
  possibleConditions: Array<{
    condition: string;
    probability: number; // 0-1
    urgency: 'low' | 'medium' | 'high' | 'emergency';
    recommendedTests?: string[];
  }>;
  recommendedSpecialist?: string;
  generalAdvice: string;
  disclaimer: string;
}

export interface DrugInteractionInput {
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
  }>;
  patientAge: number;
  patientWeight?: number;
  allergies?: string[];
  medicalConditions?: string[];
}

export interface DrugInteractionResult {
  interactions: Array<{
    drug1: string;
    drug2: string;
    severity: 'minor' | 'moderate' | 'major' | 'contraindicated';
    description: string;
    recommendation: string;
  }>;
  safeToPrescribe: boolean;
  warnings: string[];
}

export interface PrescriptionSuggestionInput {
  diagnosis: string;
  patientAge: number;
  patientGender: string;
  patientWeight?: number;
  allergies?: string[];
  medicalHistory?: string[];
  currentMedications?: string[];
  pregnancyStatus?: 'pregnant' | 'not-pregnant' | 'unknown';
  severity: 'mild' | 'moderate' | 'severe';
}

export interface PrescriptionSuggestionResult {
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    genericAlternative?: string;
  }>;
  notes: string;
  followUp: string;
  warnings: string[];
}

export interface MedicalDocumentAnalysisInput {
  documentType: 'lab-report' | 'prescription' | 'discharge-summary' | 'radiology-report' | 'other';
  content: string;
  patientContext?: {
    age: number;
    gender: string;
    knownConditions?: string[];
  };
}

export interface MedicalDocumentAnalysisResult {
  summary: string;
  keyFindings: string[];
  abnormalValues?: Array<{
    parameter: string;
    value: string;
    referenceRange: string;
    significance: string;
  }>;
  recommendations: string[];
  followUpRequired: boolean;
}
