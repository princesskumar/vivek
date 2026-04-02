// Provider implementations will be added in Task 4
// This file exports the provider factory and implementations

import { AIProvider, AIProviderConfig } from '../types';

export abstract class BaseAIProvider implements AIProvider {
  abstract readonly name: string;
  protected config: AIProviderConfig;

  constructor(config: AIProviderConfig) {
    this.config = config;
  }

  abstract chat(prompt: string, systemPrompt?: string): Promise<{
    success: boolean;
    data: string;
    confidence: number;
    provider: string;
    model: string;
    tokensUsed: number;
    latencyMs: number;
    cached: boolean;
  }>;

  abstract structured<T>(prompt: string, schema: any, systemPrompt?: string): Promise<{
    success: boolean;
    data: T;
    confidence: number;
    provider: string;
    model: string;
    tokensUsed: number;
    latencyMs: number;
    cached: boolean;
  }>;
}

// Provider factory
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function createProvider(_config: AIProviderConfig): AIProvider {
  // Implementation will be added in Task 4
  throw new Error('Provider factory not yet implemented');
}

// Export provider implementations (to be added)
// export { OpenAIProvider } from './openai';
// export { GeminiProvider } from './gemini';
