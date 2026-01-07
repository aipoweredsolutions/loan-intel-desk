import { Borrower, PortfolioMetrics, RecommendedAction, LoanApplication, Notification, AuditLog } from '../types';

// Helper to generate borrowers efficiently
const names = ['Alex Rivera', 'Sophie Brown', 'Marcus Lee', 'Olivia Taylor', 'Ethan Clark', 'Isabella White', 'Noah Harris', 'Mia Robinson', 'Lucas Scott', 'Emma Davis', 'Liam Moore', 'Ava Thompson', 'Mason Garcia', 'Charlotte Lewis', 'Logan Walker', 'Amelia Hall', 'Benjamin Young', 'Harper King', 'Elijah Wright', 'Evelyn Adams'];
const segments: ('prime' | 'near-prime' | 'subprime')[] = ['prime', 'prime', 'prime', 'near-prime', 'near-prime', 'subprime'];
const statuses: ('active' | 'dormant' | 'at-risk' | 'churned')[] = ['active', 'active', 'active', 'dormant', 'at-risk', 'churned'];

const generateBorrower = (i: number): Borrower => {
  const segment = segments[i % segments.length];
  const status = statuses[i % statuses.length];
  const baseScores = segment === 'prime' ? { loyalty: 75, trust: 80, esg: 75 } : segment === 'near-prime' ? { loyalty: 55, trust: 60, esg: 60 } : { loyalty: 35, trust: 40, esg: 45 };
  const likelihood = segment === 'prime' ? 60 + (i % 30) : segment === 'near-prime' ? 35 + (i % 25) : 10 + (i % 20);
  
  return {
    id: `BRW-${String(i + 9).padStart(3, '0')}`,
    name: names[i % names.length],
    email: '[email]',
    phone: '[phone]',
    joinDate: `202${3 + (i % 2)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    segment,
    loyaltyScore: baseScores.loyalty + (i % 20),
    trustScore: baseScores.trust + (i % 15),
    esgScore: baseScores.esg + (i % 25),
    totalLoansCompleted: (i % 5) + 1,
    currentLoans: i % 3 === 0 ? 1 : 0,
    lifetimeValue: (segment === 'prime' ? 8000 : segment === 'near-prime' ? 4000 : 2000) + (i * 200),
    lastActivity: `2026-01-0${(i % 7) + 1}`,
    status,
    openBankingConnected: i % 3 !== 2,
    demandPrediction: {
      likelihood,
      predictedAmount: (segment === 'prime' ? 10000 : segment === 'near-prime' ? 5000 : 2500) + (i * 100),
      optimalWindow: likelihood > 50 ? `Feb ${(i % 15) + 1}-${(i % 15) + 14}, 2026` : 'Unknown',
      confidence: likelihood + 5,
      triggers: likelihood > 50 ? ['Income pattern', 'Seasonal trend'] : ['Limited data'],
      factors: [
        { name: 'Payment History', weight: 35, impact: segment === 'prime' ? 'positive' : 'neutral' },
        { name: 'Income Stability', weight: 30, impact: status === 'at-risk' ? 'negative' : 'positive' },
        { name: 'Account Age', weight: 20, impact: 'positive' },
        { name: 'Debt Ratio', weight: 15, impact: segment === 'subprime' ? 'negative' : 'neutral' }
      ]
    },
    behaviorFlags: status === 'at-risk' ? [{ type: 'payment-stress', date: '2026-01-01', details: 'Payment difficulty detected' }] : [],
    engagementHistory: []
  };
};

const generatedBorrowers = Array.from({ length: 20 }, (_, i) => generateBorrower(i));

export const mockBorrowers: Borrower[] = [
  {
    id: 'BRW-001',
    name: 'Sarah Johnson',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2022-03-15',
    segment: 'prime',
    loyaltyScore: 92,
    trustScore: 88,
    esgScore: 85,
    totalLoansCompleted: 4,
    currentLoans: 1,
    lifetimeValue: 12500,
    lastActivity: '2026-01-05',
    status: 'active',
    openBankingConnected: true,
    demandPrediction: {
      likelihood: 78,
      predictedAmount: 15000,
      optimalWindow: 'Feb 15-28, 2026',
      confidence: 85,
      triggers: ['Seasonal pattern', 'Income increase detected', 'Previous loan completing'],
      factors: [
        { name: 'Payment History', weight: 35, impact: 'positive' },
        { name: 'Income Stability', weight: 28, impact: 'positive' },
        { name: 'Seasonal Pattern', weight: 20, impact: 'positive' },
        { name: 'Account Age', weight: 17, impact: 'positive' }
      ]
    },
    behaviorFlags: [{ type: 'early-payoff', date: '2025-11-20', details: 'Paid off personal loan 3 months early' }],
    engagementHistory: [{ id: 'e1', date: '2025-12-15', type: 'educational', message: 'Financial wellness tips sent', status: 'opened', automated: true }]
  },
  {
    id: 'BRW-002',
    name: 'Michael Torres',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2023-06-01',
    segment: 'prime',
    loyaltyScore: 85,
    trustScore: 91,
    esgScore: 72,
    totalLoansCompleted: 2,
    currentLoans: 0,
    lifetimeValue: 8200,
    lastActivity: '2025-12-28',
    status: 'active',
    openBankingConnected: true,
    demandPrediction: {
      likelihood: 65,
      predictedAmount: 8000,
      optimalWindow: 'Mar 1-15, 2026',
      confidence: 72,
      triggers: ['Home improvement season', 'Stable income pattern'],
      factors: [
        { name: 'Income Stability', weight: 40, impact: 'positive' },
        { name: 'Seasonal Pattern', weight: 25, impact: 'positive' },
        { name: 'Credit Utilization', weight: 20, impact: 'neutral' },
        { name: 'Recent Activity', weight: 15, impact: 'positive' }
      ]
    },
    behaviorFlags: [],
    engagementHistory: []
  },
  {
    id: 'BRW-003',
    name: 'Emily Chen',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2024-01-10',
    segment: 'near-prime',
    loyaltyScore: 68,
    trustScore: 72,
    esgScore: 88,
    totalLoansCompleted: 1,
    currentLoans: 0,
    lifetimeValue: 3200,
    lastActivity: '2025-11-15',
    status: 'dormant',
    openBankingConnected: false,
    demandPrediction: {
      likelihood: 45,
      predictedAmount: 5000,
      optimalWindow: 'Unknown',
      confidence: 40,
      triggers: ['Limited data - Open Banking not connected'],
      factors: [
        { name: 'Data Availability', weight: 50, impact: 'negative' },
        { name: 'Previous Loan', weight: 30, impact: 'positive' },
        { name: 'Account Activity', weight: 20, impact: 'negative' }
      ]
    },
    behaviorFlags: [{ type: 'qualified-no-borrow', date: '2025-10-20', details: 'Pre-approved for $8K, did not proceed' }],
    engagementHistory: [{ id: 'e2', date: '2025-11-01', type: 'check-in', message: 'Re-engagement email sent', status: 'sent', automated: true }]
  },
  {
    id: 'BRW-004',
    name: 'David Kim',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2023-08-20',
    segment: 'near-prime',
    loyaltyScore: 55,
    trustScore: 65,
    esgScore: 60,
    totalLoansCompleted: 1,
    currentLoans: 1,
    lifetimeValue: 4800,
    lastActivity: '2026-01-02',
    status: 'at-risk',
    openBankingConnected: true,
    demandPrediction: {
      likelihood: 25,
      predictedAmount: 3000,
      optimalWindow: 'Not recommended',
      confidence: 80,
      triggers: ['Payment stress detected', 'Reduced income signals'],
      factors: [
        { name: 'Payment Stress', weight: 45, impact: 'negative' },
        { name: 'Income Volatility', weight: 30, impact: 'negative' },
        { name: 'Current Debt', weight: 15, impact: 'negative' },
        { name: 'Account History', weight: 10, impact: 'positive' }
      ]
    },
    behaviorFlags: [{ type: 'payment-stress', date: '2025-12-15', details: 'Late payment on current loan, income volatility detected' }],
    engagementHistory: [{ id: 'e3', date: '2025-12-20', type: 'check-in', message: 'Support resources shared', status: 'opened', automated: false }]
  },
  {
    id: 'BRW-005',
    name: 'Jennifer Martinez',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2024-04-01',
    segment: 'prime',
    loyaltyScore: 78,
    trustScore: 82,
    esgScore: 91,
    totalLoansCompleted: 1,
    currentLoans: 0,
    lifetimeValue: 5500,
    lastActivity: '2025-12-10',
    status: 'active',
    openBankingConnected: true,
    demandPrediction: {
      likelihood: 82,
      predictedAmount: 12000,
      optimalWindow: 'Jan 20-31, 2026',
      confidence: 88,
      triggers: ['Business expansion signals', 'Strong cash flow', 'Previous positive experience'],
      factors: [
        { name: 'Cash Flow', weight: 35, impact: 'positive' },
        { name: 'Business Signals', weight: 30, impact: 'positive' },
        { name: 'Previous Experience', weight: 20, impact: 'positive' },
        { name: 'ESG Profile', weight: 15, impact: 'positive' }
      ]
    },
    behaviorFlags: [],
    engagementHistory: []
  },
  {
    id: 'BRW-006',
    name: 'Robert Williams',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2022-11-01',
    segment: 'subprime',
    loyaltyScore: 42,
    trustScore: 48,
    esgScore: 55,
    totalLoansCompleted: 2,
    currentLoans: 0,
    lifetimeValue: 2800,
    lastActivity: '2025-09-20',
    status: 'churned',
    openBankingConnected: false,
    demandPrediction: {
      likelihood: 15,
      predictedAmount: 2000,
      optimalWindow: 'Cooling-off recommended',
      confidence: 65,
      triggers: ['Previous difficulties', 'No recent engagement'],
      factors: [
        { name: 'Previous Difficulties', weight: 40, impact: 'negative' },
        { name: 'Engagement Gap', weight: 30, impact: 'negative' },
        { name: 'Data Freshness', weight: 20, impact: 'negative' },
        { name: 'Account Age', weight: 10, impact: 'positive' }
      ]
    },
    behaviorFlags: [{ type: 'abandoned-app', date: '2025-08-15', details: 'Started application for $5K, abandoned at income verification' }],
    engagementHistory: [{ id: 'e4', date: '2025-09-01', type: 'cooling-off', message: 'Cooling-off period initiated', status: 'sent', automated: true }]
  },
  {
    id: 'BRW-007',
    name: 'Amanda Foster',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2024-05-15',
    segment: 'prime',
    loyaltyScore: 88,
    trustScore: 85,
    esgScore: 78,
    totalLoansCompleted: 2,
    currentLoans: 1,
    lifetimeValue: 9200,
    lastActivity: '2026-01-06',
    status: 'active',
    openBankingConnected: true,
    demandPrediction: {
      likelihood: 55,
      predictedAmount: 7000,
      optimalWindow: 'Apr 1-15, 2026',
      confidence: 70,
      triggers: ['Current loan on track', 'Consistent savings pattern'],
      factors: [
        { name: 'Savings Pattern', weight: 35, impact: 'positive' },
        { name: 'Current Loan Status', weight: 30, impact: 'positive' },
        { name: 'Debt-to-Income', weight: 20, impact: 'neutral' },
        { name: 'Time Since Last Loan', weight: 15, impact: 'neutral' }
      ]
    },
    behaviorFlags: [],
    engagementHistory: []
  },
  {
    id: 'BRW-008',
    name: 'James Wilson',
    email: '[email]',
    phone: '[phone]',
    joinDate: '2023-02-10',
    segment: 'near-prime',
    loyaltyScore: 62,
    trustScore: 70,
    esgScore: 65,
    totalLoansCompleted: 1,
    currentLoans: 0,
    lifetimeValue: 3500,
    lastActivity: '2025-10-05',
    status: 'dormant',
    openBankingConnected: false,
    demandPrediction: {
      likelihood: 38,
      predictedAmount: 4000,
      optimalWindow: 'Unknown',
      confidence: 35,
      triggers: ['Insufficient recent data'],
      factors: [
        { name: 'Data Availability', weight: 45, impact: 'negative' },
        { name: 'Browser Activity', weight: 25, impact: 'positive' },
        { name: 'Previous Loan', weight: 20, impact: 'positive' },
        { name: 'Account Dormancy', weight: 10, impact: 'negative' }
      ]
    },
    behaviorFlags: [{ type: 'repeat-browser', date: '2025-12-28', details: 'Visited loan calculator 4 times in past week' }],
    engagementHistory: []
  }
];

// Combine original + generated borrowers (total 28 borrowers)
const combinedBorrowers = [...mockBorrowers, ...generatedBorrowers];

// Override mockBorrowers export with combined list
Object.assign(mockBorrowers, combinedBorrowers);
mockBorrowers.length = 0;
mockBorrowers.push(...combinedBorrowers);


export const mockApplications: LoanApplication[] = [
  {
    id: 'APP-001',
    borrowerId: 'BRW-005',
    borrowerName: 'Jennifer Martinez',
    amount: 12000,
    purpose: 'Business expansion',
    status: 'underwriting',
    submittedDate: new Date(Date.now() - 4 * 60000).toISOString(), // 4 mins ago
    riskScore: 22,
    esgImpact: 'positive',
    autoDecisionEligible: true,
    assignedTo: 'Auto-Engine',
    documents: [
      { name: 'ID (Biometric)', status: 'verified' },
      { name: 'Income (Open Banking)', status: 'verified' },
      { name: 'Credit Score', status: 'verified' }
    ],
    timeline: [
      { date: new Date(Date.now() - 4 * 60000).toISOString(), event: 'Application submitted via mobile', automated: true },
      { date: new Date(Date.now() - 3.8 * 60000).toISOString(), event: 'Biometric ID verified', automated: true },
      { date: new Date(Date.now() - 3.5 * 60000).toISOString(), event: 'Open Banking data pulled', automated: true },
      { date: new Date(Date.now() - 3 * 60000).toISOString(), event: 'Credit score retrieved', automated: true },
      { date: new Date(Date.now() - 2 * 60000).toISOString(), event: 'ML risk scoring complete', automated: true }
    ]
  },
  {
    id: 'APP-002',
    borrowerId: 'BRW-001',
    borrowerName: 'Sarah Johnson',
    amount: 8000,
    purpose: 'Emergency expense',
    status: 'approved',
    submittedDate: new Date(Date.now() - 8 * 60000).toISOString(), // 8 mins ago
    riskScore: 15,
    esgImpact: 'positive',
    autoDecisionEligible: true,
    documents: [
      { name: 'ID (Biometric)', status: 'verified' },
      { name: 'Income (Open Banking)', status: 'verified' },
      { name: 'Credit Score', status: 'verified' }
    ],
    timeline: [
      { date: new Date(Date.now() - 8 * 60000).toISOString(), event: 'Application submitted', automated: true },
      { date: new Date(Date.now() - 7.5 * 60000).toISOString(), event: 'All verifications complete', automated: true },
      { date: new Date(Date.now() - 7 * 60000).toISOString(), event: 'Auto-approved (Risk: 15)', automated: true },
      { date: new Date(Date.now() - 6 * 60000).toISOString(), event: 'Loan agreement sent', automated: true }
    ]
  },
  {
    id: 'APP-003',
    borrowerId: 'NEW-001',
    borrowerName: 'Chris Anderson',
    amount: 5000,
    purpose: 'Debt consolidation',
    status: 'verifying',
    submittedDate: new Date(Date.now() - 1.5 * 60000).toISOString(), // 1.5 mins ago
    riskScore: 45,
    esgImpact: 'neutral',
    autoDecisionEligible: false,
    documents: [
      { name: 'ID (Biometric)', status: 'verified' },
      { name: 'Income (Open Banking)', status: 'pending' },
      { name: 'Credit Score', status: 'pending' }
    ],
    timeline: [
      { date: new Date(Date.now() - 1.5 * 60000).toISOString(), event: 'Application submitted', automated: true },
      { date: new Date(Date.now() - 1.2 * 60000).toISOString(), event: 'Biometric ID verified', automated: true },
      { date: new Date(Date.now() - 1 * 60000).toISOString(), event: 'Awaiting Open Banking consent', automated: true }
    ]
  },
  {
    id: 'APP-004',
    borrowerId: 'BRW-002',
    borrowerName: 'Michael Torres',
    amount: 3500,
    purpose: 'Medical expense',
    status: 'submitted',
    submittedDate: new Date(Date.now() - 30000).toISOString(), // 30 secs ago
    riskScore: 18,
    esgImpact: 'neutral',
    autoDecisionEligible: true,
    documents: [
      { name: 'ID (Biometric)', status: 'pending' },
      { name: 'Income (Open Banking)', status: 'pending' },
      { name: 'Credit Score', status: 'pending' }
    ],
    timeline: [
      { date: new Date(Date.now() - 30000).toISOString(), event: 'Application submitted via app', automated: true }
    ]
  },
  {
    id: 'APP-005',
    borrowerId: 'BRW-007',
    borrowerName: 'Amanda Foster',
    amount: 15000,
    purpose: 'Vehicle purchase',
    status: 'funded',
    submittedDate: new Date(Date.now() - 12 * 60000).toISOString(), // 12 mins ago
    riskScore: 20,
    esgImpact: 'neutral',
    autoDecisionEligible: true,
    documents: [
      { name: 'ID (Biometric)', status: 'verified' },
      { name: 'Income (Open Banking)', status: 'verified' },
      { name: 'Credit Score', status: 'verified' }
    ],
    timeline: [
      { date: new Date(Date.now() - 12 * 60000).toISOString(), event: 'Application submitted', automated: true },
      { date: new Date(Date.now() - 11 * 60000).toISOString(), event: 'All verifications complete', automated: true },
      { date: new Date(Date.now() - 10 * 60000).toISOString(), event: 'Auto-approved', automated: true },
      { date: new Date(Date.now() - 8 * 60000).toISOString(), event: 'Customer accepted terms', automated: false },
      { date: new Date(Date.now() - 5 * 60000).toISOString(), event: 'Funds disbursed to account', automated: true }
    ]
  },
  {
    id: 'APP-006',
    borrowerId: 'BRW-006',
    borrowerName: 'Robert Williams',
    amount: 5000,
    purpose: 'Emergency',
    status: 'abandoned',
    submittedDate: '2025-08-15T16:00:00',
    riskScore: 68,
    esgImpact: 'neutral',
    autoDecisionEligible: false,
    documents: [
      { name: 'ID (Biometric)', status: 'verified' },
      { name: 'Income (Open Banking)', status: 'rejected' }
    ],
    timeline: [
      { date: '2025-08-15T16:00:00', event: 'Application submitted', automated: true },
      { date: '2025-08-15T16:01:00', event: 'ID verified', automated: true },
      { date: '2025-08-15T16:05:00', event: 'Open Banking consent denied', automated: true },
      { date: '2025-08-15T16:10:00', event: 'Application abandoned', automated: true }
    ]
  }
];

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'alert', title: 'Payment Stress Detected', message: 'David Kim showing signs of payment difficulty', timestamp: '2026-01-07T08:45:00', read: false, borrowerId: 'BRW-004' },
  { id: 'n2', type: 'success', title: 'Application Auto-Approved', message: 'Sarah Johnson\'s $8K loan auto-approved', timestamp: '2026-01-07T08:30:00', read: false, borrowerId: 'BRW-001' },
  { id: 'n3', type: 'warning', title: 'High-Value Prospect Active', message: 'Jennifer Martinez browsing loan products', timestamp: '2026-01-07T08:15:00', read: false, borrowerId: 'BRW-005' },
  { id: 'n4', type: 'info', title: 'New Application', message: 'Michael Torres submitted $8K application', timestamp: '2026-01-07T08:30:00', read: true, borrowerId: 'BRW-002' },
  { id: 'n5', type: 'alert', title: 'Repeat Browser Detected', message: 'James Wilson visited calculator 4 times', timestamp: '2026-01-06T16:00:00', read: true, borrowerId: 'BRW-008' },
  { id: 'n6', type: 'success', title: 'Loan Funded', message: 'Amanda Foster\'s $15K loan disbursed', timestamp: '2025-12-22T09:00:00', read: true, borrowerId: 'BRW-007' }
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'a1', timestamp: '2026-01-07T08:30:00', action: 'Application Submitted', user: 'System', applicationId: 'APP-004', details: 'New application from Michael Torres for $8,000', category: 'system' },
  { id: 'a2', timestamp: '2026-01-06T10:30:00', action: 'Assigned to Underwriting', user: 'System', applicationId: 'APP-001', details: 'Jennifer Martinez application assigned to Sarah Chen', category: 'decision' },
  { id: 'a3', timestamp: '2026-01-05T14:21:00', action: 'Auto-Decision Executed', user: 'System', applicationId: 'APP-002', details: 'Sarah Johnson approved via zero-touch workflow', category: 'decision' },
  { id: 'a4', timestamp: '2026-01-05T11:00:00', action: 'Cooling-Off Enforced', user: 'System', borrowerId: 'BRW-006', details: 'Robert Williams blocked from new offers per policy', category: 'compliance' },
  { id: 'a5', timestamp: '2026-01-04T09:00:00', action: 'Engagement Sent', user: 'Mike Chen', borrowerId: 'BRW-004', details: 'Support resources shared with David Kim', category: 'engagement' }
];

export const mockRecommendations: RecommendedAction[] = [
  { borrowerId: 'BRW-005', borrowerName: 'Jennifer Martinez', actionType: 'offer', priority: 'high', reason: 'High demand likelihood (82%), optimal window approaching', suggestedMessage: 'Pre-approved business loan offer with competitive rates', expectedImpact: '75% conversion probability' },
  { borrowerId: 'BRW-008', borrowerName: 'James Wilson', actionType: 'check-in', priority: 'high', reason: 'Repeat browser behavior detected - showing intent signals', suggestedMessage: 'Personalized check-in with loan options overview', expectedImpact: '45% re-engagement probability' },
  { borrowerId: 'BRW-003', borrowerName: 'Emily Chen', actionType: 'educational', priority: 'medium', reason: 'Qualified but did not borrow - may need more information', suggestedMessage: 'Educational content about loan benefits and process', expectedImpact: '30% conversion within 60 days' },
  { borrowerId: 'BRW-004', borrowerName: 'David Kim', actionType: 'check-in', priority: 'high', reason: 'Payment stress detected - proactive support needed', suggestedMessage: 'Supportive outreach with hardship options', expectedImpact: 'Reduce default risk by 40%' },
  { borrowerId: 'BRW-006', borrowerName: 'Robert Williams', actionType: 'cooling-off', priority: 'medium', reason: 'Previous difficulties, abandoned application', suggestedMessage: 'Continue cooling-off period, no active outreach', expectedImpact: 'Ethical lending compliance' },
  { borrowerId: 'BRW-001', borrowerName: 'Sarah Johnson', actionType: 'retention', priority: 'low', reason: 'High-value loyal customer, loan completing soon', suggestedMessage: 'Loyalty appreciation with exclusive rate offer', expectedImpact: '85% retention probability' }
];

export const calculateMetrics = (borrowers: Borrower[]): PortfolioMetrics => {
  const active = borrowers.filter(b => b.status === 'active').length;
  const atRisk = borrowers.filter(b => b.status === 'at-risk').length;
  const abandoned = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'abandoned-app')).length;
  const qualified = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'qualified-no-borrow')).length;
  const avgLoyalty = Math.round(borrowers.reduce((sum, b) => sum + b.loyaltyScore, 0) / borrowers.length);
  const avgTrust = Math.round(borrowers.reduce((sum, b) => sum + b.trustScore, 0) / borrowers.length);
  const avgEsg = Math.round(borrowers.reduce((sum, b) => sum + b.esgScore, 0) / borrowers.length);
  const predictedDemand = borrowers.filter(b => b.demandPrediction.likelihood > 50).reduce((sum, b) => sum + b.demandPrediction.predictedAmount, 0);

  return {
    totalBorrowers: borrowers.length,
    activeBorrowers: active,
    avgLoyaltyScore: avgLoyalty,
    avgTrustScore: avgTrust,
    avgEsgScore: avgEsg,
    predictedDemand30Days: predictedDemand,
    abandonedApps: abandoned,
    qualifiedNonBorrowers: qualified,
    atRiskCount: atRisk,
    complianceScore: 94
  };
};
