export interface Borrower {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  segment: 'prime' | 'near-prime' | 'subprime';
  loyaltyScore: number;
  trustScore: number;
  esgScore: number;
  totalLoansCompleted: number;
  currentLoans: number;
  lifetimeValue: number;
  lastActivity: string;
  status: 'active' | 'dormant' | 'at-risk' | 'churned';
  demandPrediction: DemandPrediction;
  behaviorFlags: BehaviorFlag[];
  engagementHistory: EngagementAction[];
  openBankingConnected: boolean;
}

export interface DemandPrediction {
  likelihood: number;
  predictedAmount: number;
  optimalWindow: string;
  confidence: number;
  triggers: string[];
  factors: PredictionFactor[];
}

export interface PredictionFactor {
  name: string;
  weight: number;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface BehaviorFlag {
  type: 'abandoned-app' | 'qualified-no-borrow' | 'repeat-browser' | 'payment-stress' | 'early-payoff';
  date: string;
  details: string;
}

export interface EngagementAction {
  id: string;
  date: string;
  type: 'educational' | 'offer' | 'cooling-off' | 'check-in';
  message: string;
  status: 'pending' | 'sent' | 'opened' | 'converted';
  automated: boolean;
}

export interface RecommendedAction {
  borrowerId: string;
  borrowerName: string;
  actionType: 'educational' | 'offer' | 'cooling-off' | 'check-in' | 'retention';
  priority: 'high' | 'medium' | 'low';
  reason: string;
  suggestedMessage: string;
  expectedImpact: string;
}

export interface PortfolioMetrics {
  totalBorrowers: number;
  activeBorrowers: number;
  avgLoyaltyScore: number;
  avgTrustScore: number;
  avgEsgScore: number;
  predictedDemand30Days: number;
  abandonedApps: number;
  qualifiedNonBorrowers: number;
  atRiskCount: number;
  complianceScore: number;
}

export interface LoanApplication {
  id: string;
  borrowerId: string;
  borrowerName: string;
  amount: number;
  purpose: string;
  status: 'submitted' | 'verifying' | 'underwriting' | 'approved' | 'funded' | 'declined' | 'abandoned';
  submittedDate: string;
  riskScore: number;
  esgImpact: 'positive' | 'neutral' | 'negative';
  autoDecisionEligible: boolean;
  assignedTo?: string;
  notes?: string;
  documents: DocumentStatus[];
  timeline: TimelineEvent[];
}

export interface DocumentStatus {
  name: string;
  status: 'pending' | 'received' | 'verified' | 'rejected';
}

export interface TimelineEvent {
  date: string;
  event: string;
  user?: string;
  automated: boolean;
}

export interface Notification {
  id: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  borrowerId?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  borrowerId?: string;
  applicationId?: string;
  details: string;
  category: 'decision' | 'engagement' | 'compliance' | 'system';
}
