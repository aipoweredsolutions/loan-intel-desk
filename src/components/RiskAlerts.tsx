import { AlertTriangle, AlertCircle, Info, UserX, FileX, Eye } from 'lucide-react';
import { Borrower, RecommendedAction } from '../types';

interface RiskAlertsProps {
  borrowers: Borrower[];
  recommendations: RecommendedAction[];
  onSelectBorrower: (borrower: Borrower) => void;
}

export function RiskAlerts({ borrowers, recommendations, onSelectBorrower }: RiskAlertsProps) {
  const atRiskBorrowers = borrowers.filter(b => b.status === 'at-risk');
  const abandonedApps = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'abandoned-app'));
  const qualifiedNonBorrowers = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'qualified-no-borrow'));
  const paymentStress = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'payment-stress'));
  const repeatBrowsers = borrowers.filter(b => b.behaviorFlags.some(f => f.type === 'repeat-browser'));

  const getSeverityColor = (severity: string) => {
    switch (severity) { case 'high': return '#ef4444'; case 'medium': return '#f59e0b'; default: return '#3b82f6'; }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Risk & Opportunity Alerts</h2>
        <p>Behavioral signals requiring attention or action</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="label">At-Risk Borrowers</div>
          <div className="value" style={{ color: '#ef4444' }}>{atRiskBorrowers.length}</div>
          <div className="change"><AlertTriangle size={14} style={{ display: 'inline', marginRight: 4 }} />Payment stress detected</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Abandoned Applications</div>
          <div className="value" style={{ color: '#f59e0b' }}>{abandonedApps.length}</div>
          <div className="change"><FileX size={14} style={{ display: 'inline', marginRight: 4 }} />Recovery opportunity</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Qualified Non-Borrowers</div>
          <div className="value" style={{ color: '#3b82f6' }}>{qualifiedNonBorrowers.length}</div>
          <div className="change"><UserX size={14} style={{ display: 'inline', marginRight: 4 }} />Pre-approved, didn't proceed</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Repeat Browsers</div>
          <div className="value" style={{ color: '#14b8a6' }}>{repeatBrowsers.length}</div>
          <div className="change"><Eye size={14} style={{ display: 'inline', marginRight: 4 }} />Showing intent signals</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Recommended Actions</h3></div>
        <div className="card-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recommendations.map(rec => {
              const borrower = borrowers.find(b => b.id === rec.borrowerId);
              return (
                <div key={rec.borrowerId} className="clickable" onClick={() => borrower && onSelectBorrower(borrower)}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.25rem', background: 'var(--bg-hover)', borderRadius: '0.5rem', borderLeft: `4px solid ${getSeverityColor(rec.priority)}` }}>
                  <div style={{ color: getSeverityColor(rec.priority), marginTop: 2 }}>
                    {rec.priority === 'high' ? <AlertCircle size={18} /> : rec.priority === 'medium' ? <AlertTriangle size={18} /> : <Info size={18} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div>
                        <span style={{ fontWeight: 600, marginRight: '0.75rem' }}>{rec.borrowerName}</span>
                        <span className={`category-badge ${rec.actionType}`}>{rec.actionType}</span>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: getSeverityColor(rec.priority) }}>{rec.priority}</span>
                    </div>
                    <p style={{ marginBottom: '0.5rem', color: '#94a3b8' }}>{rec.reason}</p>
                    <div style={{ background: 'var(--bg-card)', padding: '0.75rem', borderRadius: '0.25rem', marginBottom: '0.75rem' }}>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Suggested Message</div>
                      <div style={{ fontSize: '0.875rem' }}>{rec.suggestedMessage}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.875rem', color: '#22c55e' }}>{rec.expectedImpact}</span>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" onClick={(e) => e.stopPropagation()}>Dismiss</button>
                        <button className="btn btn-primary" onClick={(e) => e.stopPropagation()}>Execute</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {paymentStress.length > 0 && (
        <div className="card">
          <div className="card-header"><h3>Payment Stress Detected</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="table">
              <thead><tr><th>Borrower</th><th>Details</th><th>Date Detected</th><th>Action</th></tr></thead>
              <tbody>
                {paymentStress.map(b => {
                  const flag = b.behaviorFlags.find(f => f.type === 'payment-stress');
                  return (
                    <tr key={b.id} className="clickable" onClick={() => onSelectBorrower(b)}>
                      <td style={{ fontWeight: 500 }}>{b.name}</td>
                      <td style={{ color: '#94a3b8' }}>{flag?.details}</td>
                      <td>{flag && new Date(flag.date).toLocaleDateString()}</td>
                      <td><button className="btn btn-secondary">Support Outreach</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
