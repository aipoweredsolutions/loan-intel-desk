import { TrendingUp, Calendar, DollarSign, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Borrower } from '../types';

interface DemandIntelProps {
  borrowers: Borrower[];
  onSelectBorrower: (borrower: Borrower) => void;
}

export function DemandIntel({ borrowers, onSelectBorrower }: DemandIntelProps) {
  const highDemand = borrowers.filter(b => b.demandPrediction.likelihood >= 60).sort((a, b) => b.demandPrediction.likelihood - a.demandPrediction.likelihood);
  const mediumDemand = borrowers.filter(b => b.demandPrediction.likelihood >= 40 && b.demandPrediction.likelihood < 60);
  const lowDemand = borrowers.filter(b => b.demandPrediction.likelihood < 40);

  const totalPredicted = highDemand.reduce((sum, b) => sum + b.demandPrediction.predictedAmount, 0);

  const demandBySegment = [
    { segment: 'Prime', amount: borrowers.filter(b => b.segment === 'prime').reduce((sum, b) => sum + (b.demandPrediction.likelihood > 50 ? b.demandPrediction.predictedAmount : 0), 0), color: '#22c55e' },
    { segment: 'Near-Prime', amount: borrowers.filter(b => b.segment === 'near-prime').reduce((sum, b) => sum + (b.demandPrediction.likelihood > 50 ? b.demandPrediction.predictedAmount : 0), 0), color: '#f59e0b' },
    { segment: 'Subprime', amount: borrowers.filter(b => b.segment === 'subprime').reduce((sum, b) => sum + (b.demandPrediction.likelihood > 50 ? b.demandPrediction.predictedAmount : 0), 0), color: '#ef4444' },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Demand Intelligence</h2>
        <p>Predict loan demand and identify optimal engagement windows</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="label">High Likelihood Borrowers</div>
          <div className="value" style={{ color: '#22c55e' }}>{highDemand.length}</div>
          <div className="change"><TrendingUp size={14} style={{ display: 'inline', marginRight: 4 }} />60%+ likelihood</div>
        </div>
        <div className="metric-card">
          <div className="label">Predicted Demand (High)</div>
          <div className="value">${(totalPredicted / 1000).toFixed(0)}K</div>
          <div className="change"><DollarSign size={14} style={{ display: 'inline', marginRight: 4 }} />Next 30 days</div>
        </div>
        <div className="metric-card">
          <div className="label">Medium Likelihood</div>
          <div className="value" style={{ color: '#f59e0b' }}>{mediumDemand.length}</div>
          <div className="change">40-60% likelihood</div>
        </div>
        <div className="metric-card">
          <div className="label">Low/Cooling Off</div>
          <div className="value" style={{ color: '#94a3b8' }}>{lowDemand.length}</div>
          <div className="change">Below 40% likelihood</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Demand by Segment</h3></div>
        <div className="card-body">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandBySegment}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="segment" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(v) => `€${v/1000}K`} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} formatter={(v: number) => [`€${v.toLocaleString()}`, 'Predicted']} />
                <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                  {demandBySegment.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>High Demand Prospects</h3>
          <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Sorted by likelihood</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Borrower</th><th>Segment</th><th>Likelihood</th><th>Predicted Amount</th><th>Optimal Window</th><th>Confidence</th><th>Key Triggers</th></tr>
            </thead>
            <tbody>
              {highDemand.map(borrower => (
                <tr key={borrower.id} className="clickable" onClick={() => onSelectBorrower(borrower)}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{borrower.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{borrower.id}</div>
                  </td>
                  <td><span className={`category-badge ${borrower.segment}`}>{borrower.segment}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="fill success" style={{ width: `${borrower.demandPrediction.likelihood}%` }} />
                      </div>
                      <span style={{ fontWeight: 600, color: '#22c55e' }}>{borrower.demandPrediction.likelihood}%</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600 }}>€{borrower.demandPrediction.predictedAmount.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={14} style={{ color: '#14b8a6' }} />
                      <span style={{ fontSize: '0.875rem' }}>{borrower.demandPrediction.optimalWindow}</span>
                    </div>
                  </td>
                  <td style={{ color: borrower.demandPrediction.confidence >= 80 ? '#22c55e' : '#f59e0b' }}>{borrower.demandPrediction.confidence}%</td>
                  <td style={{ maxWidth: 200 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {borrower.demandPrediction.triggers.slice(0, 2).map((t, i) => (
                        <span key={i} style={{ fontSize: '0.7rem', background: 'var(--bg-hover)', padding: '0.125rem 0.375rem', borderRadius: '0.25rem' }}>{t}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
