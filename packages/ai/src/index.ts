// AI Provider abstraction layer for MedAxis
// Full implementation in Task 4

export * from './types';
export * from './providers';

// Main AI service class (skeleton)
export class MedAxisAI {
  // @ts-expect-error - Will be used when implemented
  private provider: any; // Will be AIProvider type when implemented

  constructor() {
    // Initialize provider based on config
    this.provider = null;
  }

  // Clinical AI methods (to be implemented)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async analyzeSymptoms(_input: any): Promise<any> {
    throw new Error('Not implemented');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async checkDrugInteractions(_input: any): Promise<any> {
    throw new Error('Not implemented');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async suggestPrescription(_input: any): Promise<any> {
    throw new Error('Not implemented');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async analyzeMedicalDocument(_input: any): Promise<any> {
    throw new Error('Not implemented');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async generateClinicalNotes(_input: any): Promise<any> {
    throw new Error('Not implemented');
  }
}

// Export singleton instance creator
export function createMedAxisAI(): MedAxisAI {
  return new MedAxisAI();
}
