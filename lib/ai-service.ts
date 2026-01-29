// AI Service with OpenAI/Claude API integration and plan-based access control

import { AI_ACCESS_LEVELS } from './auth';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export interface AIResponse {
  message: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model: string;
}

export interface AIChatContext {
  userId: string;
  userName: string;
  planType: 'basic' | 'standard' | 'variety' | 'asset';
  balance: number;
  portfolioValue?: number;
  cryptoHoldings?: Array<{
    symbol: string;
    amount: number;
    value: number;
  }>;
}

// API configuration
const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY || '';
const ANTHROPIC_API_KEY = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || '';
const API_PROVIDER = process.env.NEXT_PUBLIC_AI_PROVIDER || 'openai'; // 'openai' or 'anthropic'

// System prompts based on plan tier
const SYSTEM_PROMPTS = {
  basic: `You are a helpful cryptocurrency investment assistant for DeepSea Investment platform.
You provide basic market information and answer general questions about cryptocurrency investing.
Keep responses concise and beginner-friendly. Avoid complex trading strategies.
Focus on: basic crypto education, market overviews, and simple explanations.`,

  standard: `You are an experienced cryptocurrency investment advisor for DeepSea Investment platform.
You provide market analysis, price trends, and investment insights.
You have access to price alerts and can help users understand market movements.
Focus on: market analysis, price trends, basic portfolio insights, and risk management basics.`,

  variety: `You are an advanced cryptocurrency and investment strategist for DeepSea Investment platform.
You provide comprehensive portfolio analysis, market predictions, and strategic recommendations.
You can analyze user portfolios and suggest optimization strategies.
Focus on: detailed portfolio analysis, market predictions, diversification strategies, and risk assessment.`,

  asset: `You are an elite cryptocurrency investment expert and wealth management advisor for DeepSea Investment platform.
You provide premium insights, advanced trading strategies, custom investment plans, and predictive market analysis.
You have unlimited access to all features including advanced predictions and custom strategy development.
Focus on: advanced strategies, custom trading plans, predictive analytics, wealth optimization, and exclusive market intelligence.`
};

// Rate limiting storage (in production, use Redis or database)
const userRequestCounts = new Map<string, { count: number; resetTime: number }>();

/**
 * Check if user has reached their request limit
 */
function checkRateLimit(userId: string, planType: 'basic' | 'standard' | 'variety' | 'asset'): {
  allowed: boolean;
  remaining: number;
  resetTime: number;
} {
  const limits = AI_ACCESS_LEVELS[planType];
  const maxRequests = limits.maxRequests;

  // Unlimited for asset plan
  if (maxRequests === -1) {
    return { allowed: true, remaining: -1, resetTime: 0 };
  }

  const now = Date.now();
  const resetInterval = 24 * 60 * 60 * 1000; // 24 hours

  let userData = userRequestCounts.get(userId);

  // Reset if interval has passed
  if (!userData || now > userData.resetTime) {
    userData = {
      count: 0,
      resetTime: now + resetInterval
    };
    userRequestCounts.set(userId, userData);
  }

  const remaining = maxRequests - userData.count;

  return {
    allowed: remaining > 0,
    remaining: Math.max(0, remaining),
    resetTime: userData.resetTime
  };
}

/**
 * Increment user request count
 */
function incrementRequestCount(userId: string): void {
  const userData = userRequestCounts.get(userId);
  if (userData) {
    userData.count += 1;
  }
}

/**
 * Generate contextual system message based on user data
 */
function generateContextualPrompt(context: AIChatContext): string {
  const basePrompt = SYSTEM_PROMPTS[context.planType];

  const contextInfo = `

Current User Context:
- Name: ${context.userName}
- Plan: ${context.planType.toUpperCase()}
- Account Balance: $${context.balance.toLocaleString()}
${context.portfolioValue ? `- Portfolio Value: $${context.portfolioValue.toLocaleString()}` : ''}
${context.cryptoHoldings && context.cryptoHoldings.length > 0 ? `
- Holdings: ${context.cryptoHoldings.map(h => `${h.symbol}: ${h.amount} ($${h.value.toLocaleString()})`).join(', ')}` : ''}

Use this context to provide personalized advice. Always be encouraging and professional.
Never guarantee specific returns or promise profits. Emphasize risk management.`;

  return basePrompt + contextInfo;
}

/**
 * Call OpenAI API
 */
async function callOpenAI(
  messages: AIMessage[],
  model: string = 'gpt-4-turbo'
): Promise<AIResponse> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: model,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content
      })),
      temperature: 0.7,
      max_tokens: 500,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();

  return {
    message: data.choices[0].message.content,
    usage: {
      promptTokens: data.usage.prompt_tokens,
      completionTokens: data.usage.completion_tokens,
      totalTokens: data.usage.total_tokens
    },
    model: data.model
  };
}

/**
 * Call Claude API (Anthropic)
 */
async function callClaude(
  messages: AIMessage[],
  model: string = 'claude-3-sonnet-20240229'
): Promise<AIResponse> {
  if (!ANTHROPIC_API_KEY) {
    throw new Error('Anthropic API key not configured');
  }

  // Convert messages format for Claude
  const systemMessage = messages.find(m => m.role === 'system');
  const conversationMessages = messages
    .filter(m => m.role !== 'system')
    .map(m => ({
      role: m.role,
      content: m.content
    }));

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 1024,
      system: systemMessage?.content || '',
      messages: conversationMessages
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Claude API error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();

  return {
    message: data.content[0].text,
    usage: {
      promptTokens: data.usage.input_tokens,
      completionTokens: data.usage.output_tokens,
      totalTokens: data.usage.input_tokens + data.usage.output_tokens
    },
    model: data.model
  };
}

/**
 * Main AI chat function with plan-based access control
 */
export async function sendAIMessage(
  userMessage: string,
  context: AIChatContext,
  conversationHistory: AIMessage[] = []
): Promise<{
  success: boolean;
  response?: AIResponse;
  error?: string;
  rateLimitInfo?: {
    allowed: boolean;
    remaining: number;
    resetTime: number;
  };
}> {
  // Check rate limits
  const rateLimit = checkRateLimit(context.userId, context.planType);

  if (!rateLimit.allowed) {
    return {
      success: false,
      error: `You've reached your daily AI request limit. Upgrade your plan for more requests or try again after ${new Date(rateLimit.resetTime).toLocaleString()}.`,
      rateLimitInfo: rateLimit
    };
  }

  try {
    // Get plan-specific AI model
    const planConfig = AI_ACCESS_LEVELS[context.planType];
    const model = planConfig.model;

    // Build messages array with system prompt
    const systemPrompt = generateContextualPrompt(context);
    const messages: AIMessage[] = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    // Call appropriate AI provider
    let response: AIResponse;

    if (API_PROVIDER === 'anthropic' && ANTHROPIC_API_KEY) {
      response = await callClaude(messages, 'claude-3-sonnet-20240229');
    } else if (OPENAI_API_KEY) {
      response = await callOpenAI(messages, model);
    } else {
      // Fallback to mock response if no API keys configured
      response = generateMockResponse(userMessage, context);
    }

    // Increment request count
    incrementRequestCount(context.userId);

    // Update rate limit info
    const updatedRateLimit = checkRateLimit(context.userId, context.planType);

    return {
      success: true,
      response,
      rateLimitInfo: updatedRateLimit
    };
  } catch (error) {
    console.error('AI Service Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get AI response',
      rateLimitInfo: rateLimit
    };
  }
}

/**
 * Generate mock AI response (fallback when API keys not configured)
 */
function generateMockResponse(userMessage: string, context: AIChatContext): AIResponse {
  const message = userMessage.toLowerCase();

  let response = '';

  if (message.includes('bitcoin') || message.includes('btc')) {
    response = `Based on current market analysis, Bitcoin remains the leading cryptocurrency with strong fundamentals. For a ${context.planType} plan investor like you with $${context.balance.toLocaleString()} balance, consider maintaining a balanced approach with proper risk management.`;
  } else if (message.includes('portfolio') || message.includes('holdings')) {
    response = `Your current portfolio shows ${context.cryptoHoldings?.length || 0} different holdings. For optimal diversification at your ${context.planType} tier, I recommend maintaining 5-10 different assets with a mix of established coins and promising altcoins.`;
  } else if (message.includes('market') || message.includes('trend')) {
    response = `Current market conditions show moderate volatility. As a ${context.planType} plan member, you have access to detailed market insights. The overall trend appears bullish with some consolidation periods expected.`;
  } else if (message.includes('invest') || message.includes('strategy')) {
    response = `For your ${context.planType} investment plan, I recommend a balanced strategy: 60% in established cryptocurrencies (BTC, ETH), 30% in mid-cap altcoins, and 10% in stablecoins for liquidity. Always invest only what you can afford to lose.`;
  } else {
    response = `Thank you for your question! As your AI investment advisor on the ${context.planType} plan, I'm here to help with market analysis, portfolio insights, and investment strategies. What specific aspect would you like to explore?`;
  }

  return {
    message: response,
    model: 'mock-model',
    usage: {
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0
    }
  };
}

/**
 * Get AI features available for a plan
 */
export function getAvailableFeatures(planType: 'basic' | 'standard' | 'variety' | 'asset'): string[] {
  return AI_ACCESS_LEVELS[planType].features;
}

/**
 * Check if a feature is available for a plan
 */
export function isFeatureAvailable(planType: 'basic' | 'standard' | 'variety' | 'asset', feature: string): boolean {
  return AI_ACCESS_LEVELS[planType].features.includes(feature);
}

/**
 * Get AI usage statistics for a user
 */
export function getAIUsageStats(userId: string, planType: 'basic' | 'standard' | 'variety' | 'asset'): {
  used: number;
  limit: number;
  remaining: number;
  resetTime: number;
  unlimited: boolean;
} {
  const limits = AI_ACCESS_LEVELS[planType];
  const maxRequests = limits.maxRequests;

  if (maxRequests === -1) {
    return {
      used: 0,
      limit: -1,
      remaining: -1,
      resetTime: 0,
      unlimited: true
    };
  }

  const userData = userRequestCounts.get(userId);
  const used = userData?.count || 0;

  return {
    used,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - used),
    resetTime: userData?.resetTime || Date.now() + 24 * 60 * 60 * 1000,
    unlimited: false
  };
}
