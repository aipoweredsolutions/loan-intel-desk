import { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingDown, Clock, RefreshCw, Target } from 'lucide-react';

export function CohortAnalytics() {
  const [timeRange, setTimeRange] = useState('6m');
  const [selectedSegment, setSelectedSegment] = useState('all');

  // Segment performance data (full dataset)
  const allSegmentPerformance = [
    { segment: 'Prime', defaultRate: 2.1, avgRepayDays: 28, repeatRate: 68, profitMargin: 12.5, volume: 1250, color: '#22c55e' },
    { segment: 'Near-Prime', defaultRate: 5.8, avgRepayDays: 32, repeatRate: 45, profitMargin: 8.2, volume: 890, color: '#f59e0b' },
    { segment: 'Subprime', defaultRate: 12.4, avgRepayDays: 38, repeatRate: 28, profitMargin: 4.1, volume: 340, color: '#ef4444' }
  ];

  // Filter segment performance based on selection
  const segmentPerformance = selectedSegment === 'all' 
    ? allSegmentPerformance 
    : allSegmentPerformance.filter(s => s.segment.toLowerCase().replace('-', '') === selectedSegment.replace('-', ''));

  // Monthly cohort trends (full data)
  const allCohortTrends = [
    { month: 'Aug', prime: 1.8, nearPrime: 5.2, subprime: 11.8 },
    { month: 'Sep', prime: 2.0, nearPrime: 5.5, subprime: 12.1 },
    { month: 'Oct', prime: 1.9, nearPrime: 5.9, subprime: 11.5 },
    { month: 'Nov', prime: 2.2, nearPrime: 6.1, subprime: 12.8 },
    { month: 'Dec', prime: 2.4, nearPrime: 5.6, subprime: 13.2 },
    { month: 'Jan', prime: 2.1, nearPrime: 5.8, subprime: 12.4 }
  ];

  // Filter by time range
  const cohortTrends = timeRange === '3m' ? allCohortTrends.slice(-3) : allCohortTrends;

  // ML Factor effectiveness
  const factorEffectiveness = [
    { factor: 'Payment History', predictiveScore: 92, weight: 35, trend: 'up' },
    { factor: 'Income Stability', predictiveScore: 88, weight: 28, trend: 'up' },
    { factor: 'Open Banking Data', predictiveScore: 85, weight: 18, trend: 'up' },
    { factor: 'Account Age', predictiveScore: 72, weight: 12, trend: 'stable' },
    { factor: 'Debt-to-Income', predictiveScore: 68, weight: 7, trend: 'down' }
  ];

  // Repayment distribution
  const repaymentDistribution = [
    { days: 'Early (<25d)', count: 320, pct: 28 },
    { days: 'On-time (25-30d)', count: 580, pct: 51 },
    { days: 'Late (31-45d)', count: 180, pct: 16 },
    { days: 'Very Late (>45d)', count: 60, pct: 5 }
  ];

  // Approval threshold analysis
  const thresholdAnalysis = [
    { threshold: 20, approvalRate: 45, defaultRate: 1.2, profit: 8.5 },
    { threshold: 25, approvalRate: 58, defaultRate: 2.1, profit: 10.2 },
    { threshold: 30, approvalRate: 68, defaultRate: 3.4, profit: 11.8 },
    { threshold: 35, approvalRate: 72, defaultRate: 4.2, profit: 12.1 },
    { threshold: 40, approvalRate: 78, defaultRate: 5.8, profit: 11.5 },
    { threshold: 45, approvalRate: 85, defaultRate: 8.2, profit: 9.8 }
  ];

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div>
      <div className="page-header">
        <h2>Cohort Performance Analytics</h2>
        <p>Segment analysis, default prediction, and threshold optimization</p>
      </div>

      <div className="filters" style={{ marginBottom: '1.5rem' }}>
        <select className="filter-select" value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
          <option value="3m">Last 3 Months</option>
          <option value="6m">Last 6 Months</option>
          <option value="12m">Last 12 Months</option>
        </select>
        <select className="filter-select" value={selectedSegment} onChange={(e) => setSelectedSegment(e.target.value)}>
          <option value="all">All Segments</option>
          <option value="prime">Prime Only</option>
          <option value="near-prime">Near-Prime Only</option>
          <option value="subprime">Subprime Only</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Overall Default Rate</div>
          <div className="value" style={{ color: '#22c55e' }}>4.2%</div>
          <div className="change"><TrendingDown size={14} style={{ display: 'inline', marginRight: 4 }} />-0.8% vs last quarter</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Avg Time to Repay</div>
          <div className="value" style={{ color: '#3b82f6' }}>29 days</div>
          <div className="change"><Clock size={14} style={{ display: 'inline', marginRight: 4 }} />-2 days improvement</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Repeat Borrower Rate</div>
          <div className="value" style={{ color: '#14b8a6' }}>52%</div>
          <div className="change"><RefreshCw size={14} style={{ display: 'inline', marginRight: 4 }} />+5% vs last quarter</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Optimal Auto-Approval</div>
          <div className="value" style={{ color: '#f59e0b' }}>35</div>
          <div className="change"><Target size={14} style={{ display: 'inline', marginRight: 4 }} />Risk threshold score</div>
        </div>
      </div>

      {/* Segment Performance Table */}
      <div className="card">
        <div className="card-header"><h3>Segment Performance Comparison</h3></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Volume</th>
                <th>Default Rate</th>
                <th>Avg Repay (days)</th>
                <th>Repeat Rate</th>
                <th>Profit Margin</th>
                <th>Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {segmentPerformance.map(seg => (
                <tr key={seg.segment}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: seg.color }} />
                      <span style={{ fontWeight: 600 }}>{seg.segment}</span>
                    </div>
                  </td>
                  <td>{seg.volume.toLocaleString()}</td>
                  <td style={{ color: seg.defaultRate < 5 ? '#22c55e' : seg.defaultRate < 10 ? '#f59e0b' : '#ef4444' }}>
                    {seg.defaultRate}%
                  </td>
                  <td>{seg.avgRepayDays} days</td>
                  <td>{seg.repeatRate}%</td>
                  <td style={{ color: '#22c55e' }}>{seg.profitMargin}%</td>
                  <td>
                    <span className={`status-badge ${seg.defaultRate < 5 ? 'on-track' : seg.defaultRate < 10 ? 'at-risk' : 'off-track'}`}>
                      {seg.defaultRate < 5 ? 'Low' : seg.defaultRate < 10 ? 'Medium' : 'High'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Default Rate Trends */}
        <div className="card">
          <div className="card-header"><h3>Default Rate Trends by Segment</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cohortTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} formatter={(v: number) => [`${v}%`, '']} />
                  <Line type="monotone" dataKey="prime" stroke="#22c55e" strokeWidth={2} name="Prime" dot={{ fill: '#22c55e' }} />
                  <Line type="monotone" dataKey="nearPrime" stroke="#f59e0b" strokeWidth={2} name="Near-Prime" dot={{ fill: '#f59e0b' }} />
                  <Line type="monotone" dataKey="subprime" stroke="#ef4444" strokeWidth={2} name="Subprime" dot={{ fill: '#ef4444' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#22c55e' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Prime</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#f59e0b' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Near-Prime</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#ef4444' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Subprime</span></div>
            </div>
          </div>
        </div>

        {/* Repayment Distribution */}
        <div className="card">
          <div className="card-header"><h3>Repayment Timing Distribution</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={repaymentDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="count" nameKey="days" paddingAngle={2}>
                    {repaymentDistribution.map((_, index) => (<Cell key={index} fill={COLORS[index]} />))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
              {repaymentDistribution.map((item, i) => (
                <div key={item.days} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i] }} />
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{item.days}: {item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ML Factor Effectiveness */}
      <div className="card">
        <div className="card-header"><h3>ML Factor Effectiveness</h3></div>
        <div className="card-body">
          <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}>
            How well each factor predicts successful loan repayment
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {factorEffectiveness.map(factor => (
              <div key={factor.factor}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                  <span style={{ fontWeight: 500 }}>{factor.factor}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Weight: {factor.weight}%</span>
                    <span style={{ 
                      color: factor.trend === 'up' ? '#22c55e' : factor.trend === 'down' ? '#ef4444' : '#94a3b8',
                      fontSize: '0.875rem'
                    }}>
                      {factor.trend === 'up' ? '↑' : factor.trend === 'down' ? '↓' : '→'}
                    </span>
                    <span style={{ fontWeight: 600, color: factor.predictiveScore >= 85 ? '#22c55e' : factor.predictiveScore >= 70 ? '#f59e0b' : '#94a3b8' }}>
                      {factor.predictiveScore}%
                    </span>
                  </div>
                </div>
                <div style={{ background: '#1e293b', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${factor.predictiveScore}%`, 
                    height: '100%', 
                    background: factor.predictiveScore >= 85 ? '#22c55e' : factor.predictiveScore >= 70 ? '#f59e0b' : '#64748b',
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Approval Threshold Optimization */}
      <div className="card">
        <div className="card-header">
          <h3>Approval Threshold Optimization</h3>
          <span style={{ fontSize: '0.75rem', color: '#f59e0b', background: '#f59e0b20', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
            Current: 35 (72% approval)
          </span>
        </div>
        <div className="card-body">
          <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Trade-off analysis between approval rate, default risk, and profitability
          </p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={thresholdAnalysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="threshold" stroke="#94a3b8" label={{ value: 'Risk Score Threshold', position: 'bottom', fill: '#94a3b8', fontSize: 12 }} />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                <Area type="monotone" dataKey="approvalRate" stroke="#3b82f6" fill="#3b82f620" name="Approval Rate %" />
                <Area type="monotone" dataKey="profit" stroke="#22c55e" fill="#22c55e20" name="Profit Margin %" />
                <Area type="monotone" dataKey="defaultRate" stroke="#ef4444" fill="#ef444420" name="Default Rate %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#3b82f6' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Approval Rate</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#22c55e' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Profit Margin</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '2px', background: '#ef4444' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Default Rate</span></div>
          </div>
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#1e293b', borderRadius: '8px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f59e0b' }}>
              <Target size={16} />
              <span style={{ fontWeight: 600 }}>Recommendation</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '0.5rem' }}>
              Threshold of 35 maximizes profit margin (12.1%) while maintaining acceptable default rate (4.2%). 
              Increasing to 40 would boost approvals to 78% but raise defaults to 5.8%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
