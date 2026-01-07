import { TrendingUp, Users, Timer, Zap, Send, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Borrower, PortfolioMetrics, RecommendedAction } from '../types';

interface DashboardProps {
  borrowers: Borrower[];
  metrics: PortfolioMetrics;
  recommendations: RecommendedAction[];
  onSelectBorrower: (borrower: Borrower) => void;
}

const COLORS = { high: '#ef4444', medium: '#f59e0b', low: '#22c55e' };

export function Dashboard({ borrowers, metrics, recommendations, onSelectBorrower }: DashboardProps) {
  const hourlyVolume = [
    { hour: '6am', apps: 12 }, { hour: '8am', apps: 45 }, { hour: '10am', apps: 78 },
    { hour: '12pm', apps: 65 }, { hour: '2pm', apps: 82 }, { hour: '4pm', apps: 58 }, { hour: 'Now', apps: 34 }
  ];

  const segmentData = [
    { segment: 'Prime', count: borrowers.filter(b => b.segment === 'prime').length, color: '#22c55e' },
    { segment: 'Near-Prime', count: borrowers.filter(b => b.segment === 'near-prime').length, color: '#f59e0b' },
    { segment: 'Subprime', count: borrowers.filter(b => b.segment === 'subprime').length, color: '#ef4444' }
  ];

  const highPriorityActions = recommendations.filter(r => r.priority === 'high');

  return (
    <div>
      <div className="page-header">
        <h2>Live Operations</h2>
        <p>Digital Lending Intelligence • Sub-15 minute decisioning</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Avg Decision Time</div>
          <div className="value" style={{ color: '#14b8a6' }}>8m 42s</div>
          <div className="change"><Timer size={14} style={{ display: 'inline', marginRight: 4 }} />Target: &lt;15 min</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Auto-Approval Rate</div>
          <div className="value" style={{ color: '#3b82f6' }}>72%</div>
          <div className="change"><Zap size={14} style={{ display: 'inline', marginRight: 4 }} />Zero-touch decisions</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Disbursed Today</div>
          <div className="value" style={{ color: '#22c55e' }}>€127K</div>
          <div className="change"><Send size={14} style={{ display: 'inline', marginRight: 4 }} />23 loans funded</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Approval Rate</div>
          <div className="value" style={{ color: '#f59e0b' }}>68%</div>
          <div className="change"><CheckCircle size={14} style={{ display: 'inline', marginRight: 4 }} />+5% vs last week</div>
        </div>
      </div>

      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="metric-card">
          <div className="label">Applications Today</div>
          <div className="value">374</div>
          <div className="change positive"><TrendingUp size={14} style={{ display: 'inline', marginRight: 4 }} />+18% vs yesterday</div>
        </div>
        <div className="metric-card">
          <div className="label">In Pipeline Now</div>
          <div className="value">12</div>
          <div className="change">Processing live</div>
        </div>
        <div className="metric-card">
          <div className="label">Active Borrowers</div>
          <div className="value">{metrics.activeBorrowers}/{metrics.totalBorrowers}</div>
          <div className="change"><Users size={14} style={{ display: 'inline', marginRight: 4 }} />{metrics.atRiskCount} at-risk</div>
        </div>
        <div className="metric-card">
          <div className="label">Compliance Score</div>
          <div className="value" style={{ color: '#22c55e' }}>{metrics.complianceScore}%</div>
          <div className="change">Ethical lending</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <div className="card-header"><h3>Application Volume (Today)</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="hour" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="apps" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Borrower Segments</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={segmentData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis type="category" dataKey="segment" stroke="#94a3b8" width={80} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {segmentData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Recommended Actions</h3>
          <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{highPriorityActions.length} high priority</span>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr><th>Borrower</th><th>Action</th><th>Priority</th><th>Reason</th><th>Expected Impact</th><th></th></tr>
            </thead>
            <tbody>
              {recommendations.slice(0, 5).map(rec => {
                const borrower = borrowers.find(b => b.id === rec.borrowerId);
                return (
                  <tr key={rec.borrowerId} className="clickable" onClick={() => borrower && onSelectBorrower(borrower)}>
                    <td style={{ fontWeight: 500 }}>{rec.borrowerName}</td>
                    <td><span className={`category-badge ${rec.actionType}`}>{rec.actionType}</span></td>
                    <td><span style={{ color: COLORS[rec.priority], fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>{rec.priority}</span></td>
                    <td style={{ maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rec.reason}</td>
                    <td style={{ color: '#22c55e', fontSize: '0.875rem' }}>{rec.expectedImpact}</td>
                    <td><button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); }}>Execute</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
