// Core application types

export type SubscriptionTier = 'FREE' | 'PLUS' | 'BUSINESS' | 'PRO' | 'ENTERPRISE';

export type AIModel =
  | 'gpt-5-mini'
  | 'gpt-5-fast'
  | 'codex-limited'
  | 'gemini-2.5'
  | 'claude-haiku'
  | 'claude-sonnet'
  | 'claude-opus'
  | 'deepseek'
  | 'o1-preview'
  | 'o1-mini';

export interface SubscriptionPlan {
  tier: SubscriptionTier;
  name: string;
  price: number;
  yearlyPrice?: number;
  tokens: number;
  models: AIModel[];
  features: string[];
  sandboxAccess: boolean;
  sandboxMultiplier: number;
  maxAccounts?: number;
  apiAccess: boolean;
  ssoEnabled: boolean;
  byokSupport: boolean;
}

export interface TokenUsage {
  action: string;
  cost: number;
  description: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  subscriptionTier: SubscriptionTier;
  tokenBalance: number;
  tokenResetDate: Date;
  organizationId?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  fileTree: Record<string, any>;
  files: Record<string, string>;
  software: string[];
  authorId: string;
  author?: {
    name: string;
    image?: string;
  };
  isPublic: boolean;
  isMarketplace: boolean;
  price?: number;
  downloads: number;
  rating?: number;
  ratingCount: number;
  views: number;
  aiGenerated: boolean;
  aiModel?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  model?: string;
  tokensUsed?: number;
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  title?: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SandboxSession {
  id: string;
  userId: string;
  templateId?: string;
  containerId?: string;
  status: 'PENDING' | 'RUNNING' | 'STOPPED' | 'FAILED' | 'EXPIRED';
  memoryLimit: string;
  cpuLimit: string;
  timeoutMs: number;
  tokenMultiplier: number;
  tokensConsumed: number;
  createdAt: Date;
  expiresAt: Date;
}

export interface TokenTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'PURCHASE' | 'SUBSCRIPTION_RESET' | 'USAGE' | 'REFUND' | 'BONUS';
  description: string;
  balanceAfter: number;
  createdAt: Date;
}

export interface NovaBudMessage {
  type: 'welcome' | 'introduction' | 'guidance' | 'warning' | 'error';
  content: string;
  streaming?: boolean;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface Theme {
  mode: 'light' | 'dark';
  primaryColor: string;
  accentColor: string;
}
