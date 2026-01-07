import { ArrowLeft, User, Mail, Phone, Calendar, TrendingUp, Target, Shield, Leaf, Wifi, WifiOff, AlertTriangle, CheckCircle } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';
import { Borrower } from '../types';

interface BorrowerDetailProps {
  borrower: Borrower;
  onBack: () => void;
}

export function BorrowerDetail({ borrower, onBack }: BorrowerDetailProps) {
  const scoreData = [
    { name: 'Loyalty', value: borrower.loyaltyScore, fill: '#14b8a6' },
    { name: 'Trust', value: borrower.trustScore, fill: '#3b82f6' },
    { name: 'ESG', value: borrower.esgScore, fill: '#22c55e' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#22c55e';
      case 'dormant': return '#f59e0b';
      case 'at-risk': return '#ef4444';
      case 'churned': return '#94a3b8';
      default: return '#94a3b8';
    }
  };

  const getFlagIcon = (type: string) => {
    switch (type) {
      case 'early-payoff': return <CheckCircle size={16} style={{ color: '#22c55e' }} />;
      case 'payment-stress': return <AlertTriangle size={16} style={{ color: '#ef4444' }} />;
      default: return <AlertTriangle size={16} style={{ color: '#f59e0b' }} />;
    }
  };

  return (
    <div>
      <div className="back-link" onClick={onBack}><ArrowLeft size={18} />Back to Borrowers</div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h2>{borrower.name}</h2>
          <span style={{ color: getStatusColor(borrower.status), fontWeight: 600, textTransform: 'uppercase', fontSize: '0.875rem' }}>{borrower.status}</span>
        </div>
        <p>{borrower.id} • {borrower.segment} segment • Member since {new Date(borrower.joinDate).toLocaleDateString()}</p>
      </div>

      <div className="detail-grid">
        <div>
          <div className="card">
            <div className="card-header"><h3>Demand Prediction</h3></div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Likelihood to Borrow</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, color: borrower.demandPrediction.likelihood >= 60 ? '#22c55e' : '#f59e0b' }}>
                    {borrower.demandPrediction.likelihood}%
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Confidence: {borrower.demandPrediction.confidence}%</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Predicted Amount</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>€{borrower.demandPrediction.predictedAmount.toLocaleString()}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Optimal: {borrower.demandPrediction.optimalWindow}</div>
                </div>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.75rem' }}>Prediction Triggers</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {borrower.demandPrediction.triggers.map((trigger, i) => (
                    <span key={i} style={{ background: 'var(--bg-hover)', padding: '0.375rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.875rem' }}>{trigger}</span>
                  ))}
                </div>
              </div>

              {borrower.demandPrediction.factors && (
                <div style={{ marginTop: '1.5rem' }}>
                  <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.75rem' }}>ML Factor Breakdown</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {borrower.demandPrediction.factors.map((factor, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <span style={{ fontSize: '0.875rem' }}>{factor.name}</span>
                          <span style={{ fontSize: '0.75rem', color: factor.impact === 'positive' ? '#22c55e' : factor.impact === 'negative' ? '#ef4444' : '#94a3b8' }}>
                            {factor.impact === 'positive' ? '↑' : factor.impact === 'negative' ? '↓' : '→'} {factor.weight}%
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div className={`fill ${factor.impact === 'positive' ? 'success' : factor.impact === 'negative' ? 'danger' : 'warning'}`} style={{ width: `${factor.weight}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>Behavior Flags</h3></div>
            <div className="card-body">
              {borrower.behaviorFlags.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '1.5rem', color: '#94a3b8' }}>No behavior flags detected</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {borrower.behaviorFlags.map((flag, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem', background: 'var(--bg-hover)', borderRadius: '0.5rem' }}>
                      {getFlagIcon(flag.type)}
                      <div>
                        <div style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{flag.type.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>
                        <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>{flag.details}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>{new Date(flag.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>Engagement History</h3></div>
            <div className="card-body">
              {borrower.engagementHistory.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '1.5rem', color: '#94a3b8' }}>No engagement history</div>
              ) : (
                <div className="timeline">
                  {borrower.engagementHistory.map(action => (
                    <div key={action.id} className="timeline-item">
                      <div className={`icon ${action.type}`}><Target size={18} /></div>
                      <div className="content">
                        <div className="meta">
                          {action.type.charAt(0).toUpperCase() + action.type.slice(1)} • {new Date(action.date).toLocaleDateString()}
                          {action.automated && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', background: 'var(--bg-card)', padding: '0.125rem 0.375rem', borderRadius: '0.25rem' }}>Auto</span>}
                        </div>
                        <p>{action.message}</p>
                        <span className={`status-badge ${action.status === 'converted' ? 'achieved' : action.status === 'opened' ? 'on-track' : 'at-risk'}`} style={{ marginTop: '0.5rem' }}>{action.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-header"><h3>Scores</h3></div>
            <div className="card-body">
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="30%" outerRadius="90%" data={scoreData} startAngle={180} endAngle={0}>
                    <RadialBar dataKey="value" cornerRadius={5} />
                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <Target size={20} style={{ color: '#14b8a6', marginBottom: '0.25rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{borrower.loyaltyScore}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Loyalty</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Shield size={20} style={{ color: '#3b82f6', marginBottom: '0.25rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{borrower.trustScore}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Trust</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Leaf size={20} style={{ color: '#22c55e', marginBottom: '0.25rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{borrower.esgScore}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>ESG</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>Profile</h3></div>
            <div className="card-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><User size={18} style={{ color: '#94a3b8' }} /><span>{borrower.name}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Mail size={18} style={{ color: '#94a3b8' }} /><span>{borrower.email}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Phone size={18} style={{ color: '#94a3b8' }} /><span>{borrower.phone}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Calendar size={18} style={{ color: '#94a3b8' }} /><span>Last active: {new Date(borrower.lastActivity).toLocaleDateString()}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {borrower.openBankingConnected ? <Wifi size={18} style={{ color: '#22c55e' }} /> : <WifiOff size={18} style={{ color: '#94a3b8' }} />}
                  <span>{borrower.openBankingConnected ? 'Open Banking Connected' : 'Open Banking Not Connected'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>Loan History</h3></div>
            <div className="card-body">
              <div className="info-row"><span className="label">Completed Loans</span><span>{borrower.totalLoansCompleted}</span></div>
              <div className="info-row"><span className="label">Current Loans</span><span>{borrower.currentLoans}</span></div>
              <div className="info-row"><span className="label">Lifetime Value</span><span style={{ color: '#22c55e' }}>€{borrower.lifetimeValue.toLocaleString()}</span></div>
            </div>
          </div>

          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
            <TrendingUp size={16} />
            Create Engagement Action
          </button>
        </div>
      </div>
    </div>
  );
}
