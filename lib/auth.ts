// Hard-coded admin and user credentials with realistic portfolio data for demo purposes

export interface CryptoHolding {
  symbol: string;
  name: string;
  amount: number;
  valueUSD: number;
  change24h: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'profit' | 'investment';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'rejected';
  date: string;
  description: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  amount: number;
  dailyReturn: number;
  duration: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'pending';
  totalProfit: number;
}

export interface User {
  email: string;
  password: string;
  role: 'admin' | 'user';
  name: string;
  userId: string;
  balance: number;
  totalProfit: number;
  totalDeposit: number;
  totalWithdrawal: number;
  plan: 'basic' | 'standard' | 'variety' | 'asset';
  cryptoHoldings: CryptoHolding[];
  transactions: Transaction[];
  investmentPlans: InvestmentPlan[];
  referralCode: string;
  referralEarnings: number;
  accountVerified: boolean;
  twoFactorEnabled: boolean;
  aiAccessLevel: 'basic' | 'standard' | 'premium' | 'enterprise';
  joinDate: string;
}

export const ADMIN_CREDENTIALS = {
  email: "admin001@deepsea.com",
  password: "Admin001@",
  role: "admin" as const,
  name: "Admin User",
  userId: "admin-001",
  balance: 0,
  totalProfit: 0,
  totalDeposit: 0,
  totalWithdrawal: 0,
  plan: "asset" as const,
  cryptoHoldings: [],
  transactions: [],
  investmentPlans: [],
  referralCode: "ADMIN001",
  referralEarnings: 0,
  accountVerified: true,
  twoFactorEnabled: true,
  aiAccessLevel: "enterprise" as const,
  joinDate: "2024-01-15",
}

export const USER_CREDENTIALS: User = {
  email: "user@deepsea.com",
  password: "User123!",
  role: "user",
  name: "Davi Sage",
  userId: "user-001",
  balance: 24750.85,
  totalProfit: 18925.50,
  totalDeposit: 15000.00,
  totalWithdrawal: 9174.65,
  plan: "variety",
  cryptoHoldings: [
    {
      symbol: "BTC",
      name: "Bitcoin",
      amount: 0.25,
      valueUSD: 11250.00,
      change24h: 2.45
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      amount: 3.5,
      valueUSD: 8925.00,
      change24h: 3.12
    },
    {
      symbol: "USDT",
      name: "Tether",
      amount: 2500.00,
      valueUSD: 2500.00,
      change24h: 0.01
    },
    {
      symbol: "XRP",
      name: "Ripple",
      amount: 1250.00,
      valueUSD: 1562.50,
      change24h: -1.25
    },
    {
      symbol: "ADA",
      name: "Cardano",
      amount: 800.00,
      valueUSD: 512.85,
      change24h: 4.87
    }
  ],
  transactions: [
    {
      id: "tx-001",
      type: "deposit",
      amount: 5000.00,
      currency: "USDT",
      status: "completed",
      date: "2025-01-15T10:30:00Z",
      description: "Deposit via USDT (TRC20)"
    },
    {
      id: "tx-002",
      type: "deposit",
      amount: 10000.00,
      currency: "BTC",
      status: "completed",
      date: "2025-01-10T14:20:00Z",
      description: "Deposit via Bitcoin"
    },
    {
      id: "tx-003",
      type: "profit",
      amount: 850.50,
      currency: "USD",
      status: "completed",
      date: "2025-01-18T09:15:00Z",
      description: "Daily profit from Variety Plan"
    },
    {
      id: "tx-004",
      type: "withdrawal",
      amount: 5000.00,
      currency: "USDT",
      status: "completed",
      date: "2025-01-12T16:45:00Z",
      description: "Withdrawal to USDT wallet"
    },
    {
      id: "tx-005",
      type: "profit",
      amount: 725.30,
      currency: "USD",
      status: "completed",
      date: "2025-01-17T09:15:00Z",
      description: "Daily profit from Variety Plan"
    },
    {
      id: "tx-006",
      type: "investment",
      amount: 5000.00,
      currency: "USD",
      status: "completed",
      date: "2025-01-08T11:00:00Z",
      description: "Investment in Variety Plan"
    },
    {
      id: "tx-007",
      type: "withdrawal",
      amount: 4174.65,
      currency: "ETH",
      status: "completed",
      date: "2025-01-14T13:30:00Z",
      description: "Withdrawal to Ethereum wallet"
    },
    {
      id: "tx-008",
      type: "profit",
      amount: 892.75,
      currency: "USD",
      status: "completed",
      date: "2025-01-19T09:15:00Z",
      description: "Daily profit from Variety Plan"
    },
    {
      id: "tx-009",
      type: "deposit",
      amount: 0,
      currency: "BTC",
      status: "pending",
      date: "2025-01-20T08:00:00Z",
      description: "Pending deposit confirmation"
    }
  ],
  investmentPlans: [
    {
      id: "plan-001",
      name: "Variety Plan",
      amount: 5000.00,
      dailyReturn: 30,
      duration: 30,
      startDate: "2025-01-08",
      endDate: "2025-02-07",
      status: "active",
      totalProfit: 12450.50
    },
    {
      id: "plan-002",
      name: "Standard Plan",
      amount: 1500.00,
      dailyReturn: 20,
      duration: 20,
      startDate: "2024-12-20",
      endDate: "2025-01-09",
      status: "completed",
      totalProfit: 6475.00
    }
  ],
  referralCode: "DAVI2025",
  referralEarnings: 1250.75,
  accountVerified: true,
  twoFactorEnabled: true,
  aiAccessLevel: "premium",
  joinDate: "2024-11-20",
}

// Additional demo users with different plan tiers
export const DEMO_USERS: User[] = [
  USER_CREDENTIALS,
  {
    email: "basic@deepsea.com",
    password: "Basic123!",
    role: "user",
    name: "Sarah Johnson",
    userId: "user-002",
    balance: 125.50,
    totalProfit: 75.50,
    totalDeposit: 100.00,
    totalWithdrawal: 50.00,
    plan: "basic",
    cryptoHoldings: [
      {
        symbol: "USDT",
        name: "Tether",
        amount: 125.50,
        valueUSD: 125.50,
        change24h: 0.01
      }
    ],
    transactions: [
      {
        id: "tx-b001",
        type: "deposit",
        amount: 100.00,
        currency: "USDT",
        status: "completed",
        date: "2025-01-18T10:00:00Z",
        description: "Initial deposit"
      },
      {
        id: "tx-b002",
        type: "profit",
        amount: 10.50,
        currency: "USD",
        status: "completed",
        date: "2025-01-20T09:00:00Z",
        description: "Daily profit from Basic Plan"
      }
    ],
    investmentPlans: [
      {
        id: "plan-b001",
        name: "Basic Plan",
        amount: 100.00,
        dailyReturn: 10,
        duration: 10,
        startDate: "2025-01-18",
        endDate: "2025-01-28",
        status: "active",
        totalProfit: 75.50
      }
    ],
    referralCode: "SARAH2025",
    referralEarnings: 0,
    accountVerified: true,
    twoFactorEnabled: false,
    aiAccessLevel: "basic",
    joinDate: "2025-01-18",
  },
  {
    email: "asset@deepsea.com",
    password: "Asset123!",
    role: "user",
    name: "Michael Chen",
    userId: "user-003",
    balance: 185750.25,
    totalProfit: 125750.25,
    totalDeposit: 150000.00,
    totalWithdrawal: 90000.00,
    plan: "asset",
    cryptoHoldings: [
      {
        symbol: "BTC",
        name: "Bitcoin",
        amount: 2.5,
        valueUSD: 112500.00,
        change24h: 2.45
      },
      {
        symbol: "ETH",
        name: "Ethereum",
        amount: 15.0,
        valueUSD: 38250.00,
        change24h: 3.12
      },
      {
        symbol: "USDT",
        name: "Tether",
        amount: 25000.00,
        valueUSD: 25000.00,
        change24h: 0.01
      },
      {
        symbol: "BNB",
        name: "Binance Coin",
        amount: 50.0,
        valueUSD: 10000.25,
        change24h: 1.89
      }
    ],
    transactions: [
      {
        id: "tx-a001",
        type: "deposit",
        amount: 100000.00,
        currency: "BTC",
        status: "completed",
        date: "2024-12-01T10:00:00Z",
        description: "Large deposit via Bitcoin"
      },
      {
        id: "tx-a002",
        type: "deposit",
        amount: 50000.00,
        currency: "ETH",
        status: "completed",
        date: "2024-12-15T14:30:00Z",
        description: "Additional deposit via Ethereum"
      },
      {
        id: "tx-a003",
        type: "profit",
        amount: 5250.75,
        currency: "USD",
        status: "completed",
        date: "2025-01-20T09:00:00Z",
        description: "Daily profit from Asset Manfaat Plan"
      },
      {
        id: "tx-a004",
        type: "withdrawal",
        amount: 90000.00,
        currency: "USDT",
        status: "completed",
        date: "2025-01-05T16:00:00Z",
        description: "Profit withdrawal"
      }
    ],
    investmentPlans: [
      {
        id: "plan-a001",
        name: "Asset Manfaat Plan",
        amount: 150000.00,
        dailyReturn: 50,
        duration: 60,
        startDate: "2024-12-01",
        endDate: "2025-01-30",
        status: "active",
        totalProfit: 125750.25
      }
    ],
    referralCode: "MICHAEL2024",
    referralEarnings: 8950.50,
    accountVerified: true,
    twoFactorEnabled: true,
    aiAccessLevel: "enterprise",
    joinDate: "2024-12-01",
  }
];

export function verifyCredentials(email: string, password: string) {
  // Check admin credentials
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    return { success: true, ...ADMIN_CREDENTIALS }
  }

  // Check all demo users
  const user = DEMO_USERS.find(u => u.email === email && u.password === password);
  if (user) {
    return { success: true, ...user }
  }

  return { success: false }
}

export function getUserByEmail(email: string): User | undefined {
  if (email === ADMIN_CREDENTIALS.email) {
    return ADMIN_CREDENTIALS as User;
  }
  return DEMO_USERS.find(u => u.email === email);
}

export function getUserById(userId: string): User | undefined {
  if (userId === ADMIN_CREDENTIALS.userId) {
    return ADMIN_CREDENTIALS as User;
  }
  return DEMO_USERS.find(u => u.userId === userId);
}

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const userStr = localStorage.getItem('user');
  if (!userStr) {
    return null;
  }

  try {
    const user = JSON.parse(userStr);
    return user;
  } catch {
    return null;
  }
}

// AI access level mapping based on plan
export const AI_ACCESS_LEVELS = {
  basic: {
    maxRequests: 10,
    features: ['basic-chat', 'market-overview'],
    model: 'gpt-3.5-turbo'
  },
  standard: {
    maxRequests: 50,
    features: ['basic-chat', 'market-overview', 'price-alerts'],
    model: 'gpt-3.5-turbo'
  },
  variety: {
    maxRequests: 200,
    features: ['basic-chat', 'market-overview', 'price-alerts', 'portfolio-analysis'],
    model: 'gpt-4-turbo'
  },
  asset: {
    maxRequests: -1, // unlimited
    features: ['basic-chat', 'market-overview', 'price-alerts', 'portfolio-analysis', 'advanced-predictions', 'custom-strategies'],
    model: 'gpt-4-turbo'
  }
};

// Plan to AI access level mapping
export function getAIAccessLevel(plan: string): 'basic' | 'standard' | 'premium' | 'enterprise' {
  switch (plan) {
    case 'basic':
      return 'basic';
    case 'standard':
      return 'standard';
    case 'variety':
      return 'premium';
    case 'asset':
      return 'enterprise';
    default:
      return 'basic';
  }
}
