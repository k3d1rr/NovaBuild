import { SubscriptionPlan, TokenUsage } from '@/types';

// Subscription plans configuration
export const SUBSCRIPTION_PLANS: Record<string, SubscriptionPlan> = {
  FREE: {
    tier: 'FREE',
    name: 'Free',
    price: 0,
    tokens: 20,
    models: ['gpt-5-mini', 'deepseek'],
    features: [
      'Limited template edits',
      'Access to GPT-5-mini & DeepSeek',
      'Community support',
      'Basic templates',
    ],
    sandboxAccess: false,
    sandboxMultiplier: 0,
    apiAccess: false,
    ssoEnabled: false,
    byokSupport: false,
  },
  PLUS: {
    tier: 'PLUS',
    name: 'Plus',
    price: 20,
    yearlyPrice: 200,
    tokens: 125,
    models: ['gpt-5-mini', 'gpt-5-fast', 'codex-limited', 'gemini-2.5', 'claude-haiku', 'deepseek'],
    features: [
      'All Free features',
      'Access to GPT-5-fast, Codex, Gemini 2.5',
      'Partial Claude Haiku/Sonnet',
      'Faster template downloads',
      'Priority support',
      'Advanced templates',
    ],
    sandboxAccess: true,
    sandboxMultiplier: 3,
    apiAccess: false,
    ssoEnabled: false,
    byokSupport: false,
  },
  BUSINESS: {
    tier: 'BUSINESS',
    name: 'Business',
    price: 50,
    yearlyPrice: 500,
    tokens: 200,
    models: ['gpt-5-mini', 'gpt-5-fast', 'codex-limited', 'gemini-2.5', 'claude-haiku', 'claude-sonnet', 'deepseek'],
    features: [
      'All Plus features',
      'Manage 3-5 accounts',
      'SSO-ready',
      'API integration',
      'Shared templates',
      'Team collaboration',
      'Advanced analytics',
    ],
    sandboxAccess: true,
    sandboxMultiplier: 2.5,
    maxAccounts: 5,
    apiAccess: true,
    ssoEnabled: true,
    byokSupport: false,
  },
  PRO: {
    tier: 'PRO',
    name: 'Pro',
    price: 100,
    yearlyPrice: 1000,
    tokens: 500,
    models: [
      'gpt-5-mini',
      'gpt-5-fast',
      'codex-limited',
      'gemini-2.5',
      'claude-haiku',
      'claude-sonnet',
      'claude-opus',
      'deepseek',
      'o1-preview',
      'o1-mini',
    ],
    features: [
      'All Business features',
      'Full model access',
      'Partial thinking models (o1)',
      'BYOK support',
      'Unrestricted sandbox',
      'Premium support',
      'Custom integrations',
    ],
    sandboxAccess: true,
    sandboxMultiplier: 2,
    apiAccess: true,
    ssoEnabled: true,
    byokSupport: true,
  },
  ENTERPRISE: {
    tier: 'ENTERPRISE',
    name: 'Enterprise',
    price: 1000,
    yearlyPrice: 10000,
    tokens: -1, // Unlimited
    models: [
      'gpt-5-mini',
      'gpt-5-fast',
      'codex-limited',
      'gemini-2.5',
      'claude-haiku',
      'claude-sonnet',
      'claude-opus',
      'deepseek',
      'o1-preview',
      'o1-mini',
    ],
    features: [
      'All Pro features',
      'Unlimited tokens',
      'Dedicated infrastructure',
      'Unlimited sandbox',
      'Corporate SSO',
      'API hosting',
      'White-label options',
      'Dedicated account manager',
      'SLA guarantee',
    ],
    sandboxAccess: true,
    sandboxMultiplier: 1,
    apiAccess: true,
    ssoEnabled: true,
    byokSupport: true,
  },
};

// Token usage costs (as percentage of a token)
export const TOKEN_COSTS: Record<string, TokenUsage> = {
  CHAT_REQUEST: {
    action: 'chat_request',
    cost: 0.0025, // 0.25% of a token
    description: 'Standard chat request with AI',
  },
  TEMPLATE_EDIT: {
    action: 'template_edit',
    cost: 0.0075, // 0.75% of a token
    description: 'Template editing with AI assistance',
  },
  TEMPLATE_BUILD: {
    action: 'template_build',
    cost: 1.0, // 1 full token
    description: 'Full template build from scratch',
  },
  SANDBOX_BASIC: {
    action: 'sandbox_basic',
    cost: 2.0, // 2 tokens base
    description: 'Basic sandbox session',
  },
  SANDBOX_ADVANCED: {
    action: 'sandbox_advanced',
    cost: 5.0, // 5 tokens base
    description: 'Advanced sandbox with extended resources',
  },
};

// Model-specific token multipliers
export const MODEL_MULTIPLIERS: Record<string, number> = {
  'gpt-5-mini': 1.0,
  'gpt-5-fast': 1.5,
  'codex-limited': 2.0,
  'gemini-2.5': 1.2,
  'claude-haiku': 1.0,
  'claude-sonnet': 1.8,
  'claude-opus': 3.0,
  'deepseek': 0.8,
  'o1-preview': 5.0,
  'o1-mini': 3.0,
};

// Helper function to check if user has access to a model
export function hasModelAccess(tier: string, model: string): boolean {
  const plan = SUBSCRIPTION_PLANS[tier];
  return plan ? plan.models.includes(model as any) : false;
}

// Helper function to calculate token cost
export function calculateTokenCost(
  action: string,
  tier: string,
  model?: string,
  isSandbox: boolean = false
): number {
  const baseCost = TOKEN_COSTS[action]?.cost || 0;
  const modelMultiplier = model ? MODEL_MULTIPLIERS[model] || 1.0 : 1.0;
  const sandboxMultiplier = isSandbox ? SUBSCRIPTION_PLANS[tier]?.sandboxMultiplier || 1.0 : 1.0;

  return baseCost * modelMultiplier * sandboxMultiplier;
}

// Helper function to get token percentage
export function getTokenPercentage(balance: number, tier: string): number {
  const plan = SUBSCRIPTION_PLANS[tier];
  if (!plan || plan.tokens === -1) return 100; // Unlimited
  return Math.max(0, Math.min(100, (balance / plan.tokens) * 100));
}

// Helper function to check if action requires warning
export function requiresTokenWarning(cost: number, tier: string): boolean {
  // Show warning for Plus and Pro users if cost is > 5% of monthly allocation
  if (tier === 'PLUS' || tier === 'PRO') {
    const plan = SUBSCRIPTION_PLANS[tier];
    const warningThreshold = plan.tokens * 0.05;
    return cost > warningThreshold;
  }
  return false;
}
