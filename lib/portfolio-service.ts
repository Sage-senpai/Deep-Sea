// Portfolio management and tracking service

import { CryptoHolding, User } from './auth';
import {
  fetchCryptoPrices,
  getCryptoId,
  formatCurrency,
  formatCryptoAmount,
  formatPercentage
} from './crypto-service';

export interface PortfolioSummary {
  totalValue: number;
  totalChange24h: number;
  totalChangePercent24h: number;
  totalProfit: number;
  totalDeposit: number;
  totalWithdrawal: number;
  roi: number;
  holdings: EnhancedCryptoHolding[];
}

export interface EnhancedCryptoHolding extends CryptoHolding {
  currentPrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercent: number;
  allocation: number; // percentage of portfolio
}

export interface PortfolioPerformance {
  daily: number;
  weekly: number;
  monthly: number;
  yearly: number;
  allTime: number;
}

export interface AssetAllocation {
  crypto: number;
  stablecoins: number;
  other: number;
}

/**
 * Calculate complete portfolio summary with live prices
 */
export async function calculatePortfolioSummary(user: User): Promise<PortfolioSummary> {
  if (!user.cryptoHoldings || user.cryptoHoldings.length === 0) {
    return {
      totalValue: user.balance,
      totalChange24h: 0,
      totalChangePercent24h: 0,
      totalProfit: user.totalProfit,
      totalDeposit: user.totalDeposit,
      totalWithdrawal: user.totalWithdrawal,
      roi: user.totalDeposit > 0 ? (user.totalProfit / user.totalDeposit) * 100 : 0,
      holdings: []
    };
  }

  try {
    // Fetch live prices for all holdings
    const cryptoIds = user.cryptoHoldings.map(h => getCryptoId(h.symbol));
    const prices = await fetchCryptoPrices(cryptoIds);

    let totalValue = 0;
    let totalChange24h = 0;

    // Calculate enhanced holdings with live data
    const holdings: EnhancedCryptoHolding[] = user.cryptoHoldings.map((holding, index) => {
      const livePrice = prices[index];
      const currentPrice = livePrice?.current_price || 0;
      const totalValue = holding.amount * currentPrice;
      const change24h = livePrice?.price_change_percentage_24h || 0;
      const change24hValue = totalValue * (change24h / 100);

      // Calculate profit/loss (assuming valueUSD is the original purchase value)
      const profitLoss = totalValue - holding.valueUSD;
      const profitLossPercent = holding.valueUSD > 0 ? (profitLoss / holding.valueUSD) * 100 : 0;

      return {
        ...holding,
        currentPrice,
        totalValue,
        profitLoss,
        profitLossPercent,
        allocation: 0, // Will be calculated after total
        change24h: change24h
      };
    });

    // Calculate totals
    totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0);
    totalChange24h = holdings.reduce((sum, h) => sum + (h.totalValue * (h.change24h / 100)), 0);

    // Calculate allocations
    holdings.forEach(h => {
      h.allocation = totalValue > 0 ? (h.totalValue / totalValue) * 100 : 0;
    });

    const totalChangePercent24h = totalValue > 0 ? (totalChange24h / totalValue) * 100 : 0;
    const roi = user.totalDeposit > 0 ? (user.totalProfit / user.totalDeposit) * 100 : 0;

    return {
      totalValue,
      totalChange24h,
      totalChangePercent24h,
      totalProfit: user.totalProfit,
      totalDeposit: user.totalDeposit,
      totalWithdrawal: user.totalWithdrawal,
      roi,
      holdings
    };
  } catch (error) {
    console.error('Error calculating portfolio summary:', error);
    // Return fallback with stored values
    return {
      totalValue: user.balance,
      totalChange24h: 0,
      totalChangePercent24h: 0,
      totalProfit: user.totalProfit,
      totalDeposit: user.totalDeposit,
      totalWithdrawal: user.totalWithdrawal,
      roi: user.totalDeposit > 0 ? (user.totalProfit / user.totalDeposit) * 100 : 0,
      holdings: user.cryptoHoldings.map(h => ({
        ...h,
        currentPrice: h.valueUSD / h.amount,
        totalValue: h.valueUSD,
        profitLoss: 0,
        profitLossPercent: 0,
        allocation: 0
      }))
    };
  }
}

/**
 * Calculate asset allocation breakdown
 */
export function calculateAssetAllocation(holdings: EnhancedCryptoHolding[]): AssetAllocation {
  const stablecoins = ['USDT', 'USDC', 'BUSD', 'DAI', 'TUSD'];

  let cryptoValue = 0;
  let stablecoinValue = 0;

  holdings.forEach(holding => {
    if (stablecoins.includes(holding.symbol.toUpperCase())) {
      stablecoinValue += holding.totalValue;
    } else {
      cryptoValue += holding.totalValue;
    }
  });

  const total = cryptoValue + stablecoinValue;

  return {
    crypto: total > 0 ? (cryptoValue / total) * 100 : 0,
    stablecoins: total > 0 ? (stablecoinValue / total) * 100 : 0,
    other: 0
  };
}

/**
 * Get top performers in portfolio
 */
export function getTopPerformers(holdings: EnhancedCryptoHolding[], count: number = 3): EnhancedCryptoHolding[] {
  return [...holdings]
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, count);
}

/**
 * Get worst performers in portfolio
 */
export function getWorstPerformers(holdings: EnhancedCryptoHolding[], count: number = 3): EnhancedCryptoHolding[] {
  return [...holdings]
    .sort((a, b) => a.change24h - b.change24h)
    .slice(0, count);
}

/**
 * Calculate portfolio diversity score (0-100)
 */
export function calculateDiversityScore(holdings: EnhancedCryptoHolding[]): number {
  if (holdings.length === 0) return 0;
  if (holdings.length === 1) return 20;

  // Calculate Herfindahl-Hirschman Index (HHI)
  const hhi = holdings.reduce((sum, h) => {
    const allocation = h.allocation / 100;
    return sum + (allocation * allocation);
  }, 0);

  // Convert HHI to diversity score (0-100)
  // HHI ranges from 1/n to 1, where n is number of holdings
  // Perfect diversity (equal allocations) = 1/n
  // Complete concentration = 1
  const maxHHI = 1;
  const minHHI = 1 / holdings.length;
  const normalizedScore = ((maxHHI - hhi) / (maxHHI - minHHI)) * 100;

  return Math.max(0, Math.min(100, normalizedScore));
}

/**
 * Generate portfolio insights and recommendations
 */
export function generatePortfolioInsights(
  summary: PortfolioSummary,
  allocation: AssetAllocation,
  diversityScore: number
): string[] {
  const insights: string[] = [];

  // ROI insights
  if (summary.roi > 50) {
    insights.push('🎉 Excellent returns! Your portfolio is performing exceptionally well.');
  } else if (summary.roi > 20) {
    insights.push('📈 Strong performance! Your investments are showing healthy growth.');
  } else if (summary.roi > 0) {
    insights.push('✅ Positive returns! Keep monitoring your portfolio for optimization opportunities.');
  } else if (summary.roi < 0) {
    insights.push('⚠️ Portfolio showing losses. Consider rebalancing or dollar-cost averaging.');
  }

  // Diversity insights
  if (diversityScore < 30) {
    insights.push('⚡ Low diversity score. Consider spreading your investments across more assets.');
  } else if (diversityScore > 70) {
    insights.push('🌟 Excellent portfolio diversity! Your risk is well-distributed.');
  }

  // Allocation insights
  if (allocation.stablecoins > 50) {
    insights.push('💰 High stablecoin allocation provides stability but limits growth potential.');
  } else if (allocation.stablecoins < 10 && allocation.crypto > 0) {
    insights.push('⚠️ Consider adding stablecoins for better risk management.');
  }

  // 24h change insights
  if (summary.totalChangePercent24h > 5) {
    insights.push('🚀 Portfolio up significantly in 24h! Consider taking partial profits.');
  } else if (summary.totalChangePercent24h < -5) {
    insights.push('📉 Portfolio down in 24h. This might be a good opportunity to buy the dip.');
  }

  // Top holdings insight
  const topHolding = summary.holdings.sort((a, b) => b.allocation - a.allocation)[0];
  if (topHolding && topHolding.allocation > 50) {
    insights.push(`⚠️ ${topHolding.name} represents ${topHolding.allocation.toFixed(1)}% of your portfolio. Consider rebalancing.`);
  }

  return insights;
}

/**
 * Calculate expected monthly returns based on active investment plans
 */
export function calculateExpectedReturns(user: User): {
  daily: number;
  weekly: number;
  monthly: number;
} {
  const activePlans = user.investmentPlans.filter(p => p.status === 'active');

  const dailyReturn = activePlans.reduce((sum, plan) => {
    const dailyRate = plan.dailyReturn / 100;
    return sum + (plan.amount * dailyRate);
  }, 0);

  return {
    daily: dailyReturn,
    weekly: dailyReturn * 7,
    monthly: dailyReturn * 30
  };
}

/**
 * Format portfolio summary for display
 */
export function formatPortfolioSummary(summary: PortfolioSummary): {
  totalValue: string;
  totalChange24h: string;
  totalChangePercent24h: string;
  totalProfit: string;
  roi: string;
} {
  return {
    totalValue: formatCurrency(summary.totalValue),
    totalChange24h: formatCurrency(Math.abs(summary.totalChange24h)),
    totalChangePercent24h: formatPercentage(summary.totalChangePercent24h),
    totalProfit: formatCurrency(summary.totalProfit),
    roi: formatPercentage(summary.roi)
  };
}

/**
 * Calculate risk score for portfolio (0-100, higher = riskier)
 */
export function calculateRiskScore(holdings: EnhancedCryptoHolding[], allocation: AssetAllocation): number {
  // Risk factors:
  // 1. Volatility of holdings (based on 24h changes)
  // 2. Allocation to stablecoins (lower = higher risk)
  // 3. Diversity (lower = higher risk)

  const diversityScore = calculateDiversityScore(holdings);

  // Calculate volatility score (0-100)
  const avgVolatility = holdings.reduce((sum, h) => sum + Math.abs(h.change24h), 0) / holdings.length;
  const volatilityScore = Math.min(100, avgVolatility * 5); // Scale up volatility

  // Calculate risk components
  const volatilityRisk = volatilityScore * 0.4; // 40% weight
  const stablecoinRisk = (100 - allocation.stablecoins) * 0.3; // 30% weight
  const diversityRisk = (100 - diversityScore) * 0.3; // 30% weight

  const totalRisk = volatilityRisk + stablecoinRisk + diversityRisk;

  return Math.max(0, Math.min(100, totalRisk));
}

/**
 * Get risk level label
 */
export function getRiskLevel(riskScore: number): {
  label: string;
  color: string;
  description: string;
} {
  if (riskScore < 25) {
    return {
      label: 'Low Risk',
      color: 'text-green-500',
      description: 'Conservative portfolio with stable returns'
    };
  } else if (riskScore < 50) {
    return {
      label: 'Moderate Risk',
      color: 'text-blue-500',
      description: 'Balanced portfolio with moderate growth potential'
    };
  } else if (riskScore < 75) {
    return {
      label: 'High Risk',
      color: 'text-orange-500',
      description: 'Aggressive portfolio with high growth potential'
    };
  } else {
    return {
      label: 'Very High Risk',
      color: 'text-red-500',
      description: 'Very aggressive portfolio with maximum volatility'
    };
  }
}
