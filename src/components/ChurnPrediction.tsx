import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { AlertTriangle, TrendingDown, Zap, MessageSquare, Gift, Clock, CheckCircle, Brain, Target } from 'lucide-react';

interface AtRiskBorrower {
  id: string;
  name: string;
  churnRisk: number;
  defaultRisk: number;
  riskFactors: string[];
  recommendedAction: string;
  actionType: 'outreach' | 'offer' | 'support' | 'monitor';
  daysToIntervene: number;
  potentialLoss: number;
  lastActivity: string;
}

export function ChurnPrediction() {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium'>('all');

  const atRiskBorrowers: AtRiskBorrower[] = [
    {
      id: '1', name: 'David Kim', churnRisk: 89, defaultRisk: 72,
      riskFactors: ['Missed last payment', 'Reduced income detected', 'Increased spending'],
      recommendedAction: 'Proactive payment plan offer',
      actionType: 'support', daysToIntervene: 3, potentialLoss: 4200, lastActivity: '8 days ago'
    },
    {
      id: '2', name: 'Lisa Park', churnRisk: 76, defaultRisk: 45,
      riskFactors: ['Competitor app detected', 'Reduced engagement', 'No recent loans'],
      recommendedAction: 'Loyalty reward + exclusive rate offer',
      actionType: 'offer', daysToIntervene: 7, potentialLoss: 8500, lastActivity: '21 days ago'
    },
    {
      id: '3', name: 'James Wilson', churnRisk: 68, defaultRisk: 58,
      riskFactors: ['Payment delay pattern', 'Savings buffer depleted'],
      recommendedAction: 'Financial wellness check-in call',
      actionType: 'outreach', daysToIntervene: 5, potentialLoss: 3100, lastActivity: '12 days ago'
    },
    {
      id: '4', name: 'Maria Garcia', churnRisk: 54, defaultRisk: 22,
      riskFactors: ['Loan completed', 'No follow-up engagement'],
      recommendedAction: 'Post-completion thank you + future offer',
      actionType: 'offer', daysToIntervene: 14, potentialLoss: 6200, lastActivity: '5 days ago'
    },
    {
      id: '5', name: 'Robert Chen', churnRisk: 45, defaultRisk: 15,
      riskFactors: ['Seasonal income pattern', 'Historical Q1 slowdown'],
      recommendedAction: 'Monitor - seasonal pattern expected',
      actionType: 'monitor', daysToIntervene: 30, potentialLoss: 2800, lastActivity: '2 days ago'
    },
  ];

  const filteredBorrowers = atRiskBorrowers.filter(b => {
    if (filter === 'high') return b.churnRisk >= 70;
    if (filter === 'medium') return b.churnRisk >= 50 && b.churnRisk < 70;
    return true;
  });

  const churnTrend = [
    { week: 'W1', predicted: 12, actual: 10, prevented: 8 },
    { week: 'W2', predicted: 15, actual: 11, prevented: 9 },
    { week: 'W3', predicted: 18, actual: 14, prevented: 12 },
    { week: 'W4', predicted: 14, actual: 9, prevented: 11 },
  ];

  const interventionSuccess = [
    { type: 'Payment Plan', success: 78, attempted: 45 },
    { type: 'Loyalty Offer', success: 65, attempted: 82 },
    { type: 'Wellness Call', success: 52, attempted: 38 },
    { type: 'Rate Discount', success: 71, attempted: 56 },
  ];

  const stats = {
    totalAtRisk: atRiskBorrowers.length,
    highRisk: atRiskBorrowers.filter(b => b.churnRisk >= 70).length,
    potentialLoss: atRiskBorrowers.reduce((sum, b) => sum + b.potentialLoss, 0),
    avgChurnRisk: Math.round(atRiskBorrowers.reduce((sum, b) => sum + b.churnRisk, 0) / atRiskBorrowers.length),
    interventionRate: 73,
    savedRevenue: 142000,
  };

  const getRiskColor = (risk: number) => {
    if (risk >= 70) return '#ef4444';
    if (risk >= 50) return '#f59e0b';
    return '#22c55e';
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'outreach': return <MessageSquare size={16} />;
      case 'offer': return <Gift size={16} />;
      case 'support': return <Zap size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Churn & Default Prediction Engine</h2>
          <p>AI-powered early warning system with automated intervention recommendations</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: '#3b82f620', borderRadius: '8px', border: '1px solid #3b82f640' }}>
          <Brain size={18} style={{ color: '#3b82f6' }} />
          <span style={{ color: '#3b82f6', fontWeight: 600 }}>ML Model v2.4 Active</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <div className="metric-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="label">At-Risk Borrowers</div>
          <div className="value" style={{ color: '#ef4444' }}>{stats.totalAtRisk}</div>
          <div className="change"><AlertTriangle size={14} style={{ display: 'inline', marginRight: 4 }} />{stats.highRisk} high risk</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Potential Loss</div>
          <div className="value" style={{ color: '#f59e0b', fontSize: '1.5rem' }}>{formatCurrency(stats.potentialLoss)}</div>
          <div className="change"><TrendingDown size={14} style={{ display: 'inline', marginRight: 4 }} />If no intervention</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Avg Churn Risk</div>
          <div className="value" style={{ color: '#3b82f6' }}>{stats.avgChurnRisk}%</div>
          <div className="change"><Target size={14} style={{ display: 'inline', marginRight: 4 }} />Portfolio average</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Intervention Success</div>
          <div className="value" style={{ color: '#22c55e' }}>{stats.interventionRate}%</div>
          <div className="change"><CheckCircle size={14} style={{ display: 'inline', marginRight: 4 }} />Churn prevented</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Revenue Saved (MTD)</div>
          <div className="value" style={{ color: '#14b8a6', fontSize: '1.5rem' }}>{formatCurrency(stats.savedRevenue)}</div>
          <div className="change"><Zap size={14} style={{ display: 'inline', marginRight: 4 }} />Via interventions</div>
        </div>
      </div>

      {/* At-Risk Borrowers List */}
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>At-Risk Borrowers</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['all', 'high', 'medium'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '0.375rem 0.75rem',
                  background: filter === f ? '#3b82f6' : '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '4px',
                  color: filter === f ? 'white' : '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  textTransform: 'capitalize',
                }}
              >
                {f === 'all' ? 'All' : f === 'high' ? 'High Risk (70%+)' : 'Medium (50-70%)'}
              </button>
            ))}
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Borrower</th>
                <th>Churn Risk</th>
                <th>Default Risk</th>
                <th>Risk Factors</th>
                <th>Recommended Action</th>
                <th>Urgency</th>
                <th>Potential Loss</th>
              </tr>
            </thead>
            <tbody>
              {filteredBorrowers.map(borrower => (
                <tr key={borrower.id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: 600 }}>{borrower.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Last active: {borrower.lastActivity}</div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: 60, background: '#1e293b', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                        <div style={{ width: `${borrower.churnRisk}%`, height: '100%', background: getRiskColor(borrower.churnRisk), borderRadius: '4px' }} />
                      </div>
                      <span style={{ fontWeight: 600, color: getRiskColor(borrower.churnRisk) }}>{borrower.churnRisk}%</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: getRiskColor(borrower.defaultRisk) }}>{borrower.defaultRisk}%</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {borrower.riskFactors.slice(0, 2).map((factor, i) => (
                        <span key={i} style={{ fontSize: '0.7rem', padding: '0.125rem 0.375rem', background: '#ef444420', color: '#ef4444', borderRadius: '4px' }}>
                          {factor}
                        </span>
                      ))}
                      {borrower.riskFactors.length > 2 && (
                        <span style={{ fontSize: '0.7rem', color: '#64748b' }}>+{borrower.riskFactors.length - 2} more</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: borrower.actionType === 'support' ? '#ef4444' : borrower.actionType === 'offer' ? '#22c55e' : '#3b82f6' }}>
                        {getActionIcon(borrower.actionType)}
                      </span>
                      <span style={{ fontSize: '0.875rem' }}>{borrower.recommendedAction}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${borrower.daysToIntervene <= 5 ? 'off-track' : borrower.daysToIntervene <= 14 ? 'at-risk' : 'on-track'}`}>
                      {borrower.daysToIntervene} days
                    </span>
                  </td>
                  <td style={{ color: '#ef4444', fontWeight: 600 }}>{formatCurrency(borrower.potentialLoss)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Churn Prediction Trend */}
        <div className="card">
          <div className="card-header"><h3>Churn Prediction vs Actual (Last 4 Weeks)</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={churnTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="week" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Area type="monotone" dataKey="predicted" stroke="#ef4444" fill="#ef444420" name="Predicted Churn" />
                  <Area type="monotone" dataKey="actual" stroke="#f59e0b" fill="#f59e0b20" name="Actual Churn" />
                  <Area type="monotone" dataKey="prevented" stroke="#22c55e" fill="#22c55e20" name="Prevented" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#ef4444' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Predicted</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#f59e0b' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Actual</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#22c55e' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Prevented</span></div>
            </div>
          </div>
        </div>

        {/* Intervention Success Rates */}
        <div className="card">
          <div className="card-header"><h3>Intervention Success Rates</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={interventionSuccess} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
                  <YAxis dataKey="type" type="category" stroke="#94a3b8" width={100} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="success" fill="#22c55e" name="Success Rate %" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e', marginBottom: '0.5rem' }}>
                <CheckCircle size={16} />
                <span style={{ fontWeight: 600 }}>Top Performer</span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                Payment Plan interventions show 78% success rate - proactive support prevents 3 out of 4 potential defaults.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
