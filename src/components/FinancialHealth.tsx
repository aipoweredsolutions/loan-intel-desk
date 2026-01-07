import { useState } from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Heart, TrendingUp, TrendingDown, Shield, Lightbulb, DollarSign, PiggyBank, CreditCard, Activity } from 'lucide-react';

interface HealthMetric {
  name: string;
  score: number;
  trend: 'up' | 'down' | 'stable';
  insight: string;
}

export function FinancialHealth() {
  const [selectedBorrower, setSelectedBorrower] = useState('sarah-johnson');

  const borrowers = [
    { id: 'sarah-johnson', name: 'Sarah Johnson', healthScore: 82 },
    { id: 'michael-torres', name: 'Michael Torres', healthScore: 68 },
    { id: 'emily-chen', name: 'Emily Chen', healthScore: 91 },
    { id: 'david-kim', name: 'David Kim', healthScore: 45 },
  ];

  const currentBorrower = borrowers.find(b => b.id === selectedBorrower)!;

  const healthMetrics: HealthMetric[] = [
    { name: 'Income Stability', score: 85, trend: 'up', insight: 'Consistent salary deposits for 18 months' },
    { name: 'Spending Discipline', score: 72, trend: 'stable', insight: 'Discretionary spending within healthy range' },
    { name: 'Savings Buffer', score: 68, trend: 'up', insight: '2.3 months emergency fund detected' },
    { name: 'Debt Management', score: 78, trend: 'down', insight: 'Debt-to-income ratio increased 3% this quarter' },
    { name: 'Payment Reliability', score: 94, trend: 'up', insight: 'Zero missed payments across all accounts' },
    { name: 'Financial Resilience', score: 71, trend: 'stable', insight: 'Could sustain 45 days without income' },
  ];

  const healthTrend = [
    { month: 'Aug', score: 74 },
    { month: 'Sep', score: 76 },
    { month: 'Oct', score: 78 },
    { month: 'Nov', score: 75 },
    { month: 'Dec', score: 79 },
    { month: 'Jan', score: 82 },
  ];

  const responsibleLimits = {
    maxLoanAmount: 8500,
    recommendedAmount: 5000,
    maxMonthlyPayment: 450,
    optimalTerm: '6 months',
    riskLevel: 'Low',
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Attention';
  };

  const radialData = [{ name: 'Health', value: currentBorrower.healthScore, fill: getScoreColor(currentBorrower.healthScore) }];

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Financial Health Intelligence</h2>
          <p>Holistic borrower wellness assessment for responsible lending</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: '#22c55e20', borderRadius: '8px', border: '1px solid #22c55e40' }}>
          <Shield size={18} style={{ color: '#22c55e' }} />
          <span style={{ color: '#22c55e', fontWeight: 600 }}>Responsible Lending Mode</span>
        </div>
      </div>

      {/* Borrower Selector */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#94a3b8' }}>Analyzing:</span>
          <select
            value={selectedBorrower}
            onChange={(e) => setSelectedBorrower(e.target.value)}
            style={{ padding: '0.5rem 1rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0', minWidth: '200px' }}
          >
            {borrowers.map(b => (
              <option key={b.id} value={b.id}>{b.name} (Score: {b.healthScore})</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '1.5rem' }}>
        {/* Health Score Gauge */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Heart size={20} style={{ color: '#ef4444' }} /> Financial Health Score
            </h3>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '200px', height: '200px', position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={radialData} startAngle={180} endAngle={0}>
                  <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#1e293b' }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -30%)', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', fontWeight: 700, color: getScoreColor(currentBorrower.healthScore) }}>{currentBorrower.healthScore}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{getScoreLabel(currentBorrower.healthScore)}</div>
              </div>
            </div>
            <div style={{ width: '100%', marginTop: '1rem', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Lightbulb size={16} style={{ color: '#f59e0b' }} />
                <span style={{ fontWeight: 600, color: '#f59e0b' }}>AI Insight</span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                This borrower shows strong financial discipline with improving savings habits. 
                Low risk for default, high potential for repeat business.
              </p>
            </div>
          </div>
        </div>

        {/* Health Metrics Breakdown */}
        <div className="card">
          <div className="card-header"><h3>Health Metrics Breakdown</h3></div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {healthMetrics.map(metric => (
                <div key={metric.name} style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500 }}>{metric.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {metric.trend === 'up' && <TrendingUp size={14} style={{ color: '#22c55e' }} />}
                      {metric.trend === 'down' && <TrendingDown size={14} style={{ color: '#ef4444' }} />}
                      {metric.trend === 'stable' && <Activity size={14} style={{ color: '#94a3b8' }} />}
                      <span style={{ fontWeight: 700, color: getScoreColor(metric.score) }}>{metric.score}</span>
                    </div>
                  </div>
                  <div style={{ background: '#0f172a', borderRadius: '4px', height: '6px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                    <div style={{ width: `${metric.score}%`, height: '100%', background: getScoreColor(metric.score), borderRadius: '4px' }} />
                  </div>
                  <p style={{ color: '#64748b', fontSize: '0.75rem', margin: 0 }}>{metric.insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Health Trend */}
        <div className="card">
          <div className="card-header"><h3>Health Score Trend</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={healthTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Responsible Lending Limits */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={20} style={{ color: '#3b82f6' }} /> Responsible Lending Limits
            </h3>
          </div>
          <div className="card-body">
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}>
              AI-calculated limits based on financial health, not just credit score
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px', textAlign: 'center' }}>
                <DollarSign size={24} style={{ color: '#22c55e', margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#22c55e' }}>€{responsibleLimits.maxLoanAmount.toLocaleString()}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Maximum Loan</div>
              </div>
              <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px', textAlign: 'center' }}>
                <PiggyBank size={24} style={{ color: '#3b82f6', margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#3b82f6' }}>€{responsibleLimits.recommendedAmount.toLocaleString()}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Recommended Amount</div>
              </div>
              <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px', textAlign: 'center' }}>
                <CreditCard size={24} style={{ color: '#f59e0b', margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f59e0b' }}>€{responsibleLimits.maxMonthlyPayment}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Max Monthly Payment</div>
              </div>
              <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px', textAlign: 'center' }}>
                <Activity size={24} style={{ color: '#14b8a6', margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#14b8a6' }}>{responsibleLimits.optimalTerm}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Optimal Term</div>
              </div>
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#22c55e15', borderRadius: '8px', border: '1px solid #22c55e30' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e' }}>
                <Shield size={16} />
                <span style={{ fontWeight: 600 }}>Responsible Lending Assessment</span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: '0.5rem 0 0' }}>
                Lending up to €{responsibleLimits.recommendedAmount.toLocaleString()} poses minimal risk to borrower's financial wellbeing. 
                Amounts above €{responsibleLimits.maxLoanAmount.toLocaleString()} may cause financial stress.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What Makes This Unique */}
      <div className="card" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', border: '1px solid #3b82f640' }}>
        <div className="card-body">
          <h3 style={{ color: '#3b82f6', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lightbulb size={20} /> Why Financial Health Intelligence is Different
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            <div>
              <h4 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>Beyond Credit Scores</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                Traditional credit scores are backward-looking. Our Health Score analyzes real-time Open Banking data 
                to understand current financial behavior and future capacity.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>Protects Borrowers</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                Responsible lending limits prevent over-borrowing. We recommend amounts that borrowers can 
                comfortably repay without financial stress - reducing defaults AND protecting customers.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>Regulatory Ready</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                As regulators push for affordability assessments and responsible lending, this feature 
                positions lenders ahead of compliance requirements while building customer trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
