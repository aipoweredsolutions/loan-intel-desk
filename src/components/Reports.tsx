import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Download, Calendar, TrendingUp, TrendingDown, DollarSign, Users, CheckCircle, XCircle, Clock } from 'lucide-react';

type Period = 'daily' | 'weekly' | 'monthly' | 'yearly';

export function Reports() {
  const [period, setPeriod] = useState<Period>('daily');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Generate data based on period
  const getReportData = (p: Period) => {
    const baseMultiplier = p === 'daily' ? 1 : p === 'weekly' ? 7 : p === 'monthly' ? 30 : 365;
    return {
      totalApplications: Math.round(45 * baseMultiplier * (0.9 + Math.random() * 0.2)),
      approved: Math.round(32 * baseMultiplier * (0.9 + Math.random() * 0.2)),
      rejected: Math.round(8 * baseMultiplier * (0.9 + Math.random() * 0.2)),
      pending: Math.round(5 * baseMultiplier * (0.9 + Math.random() * 0.2)),
      totalDisbursed: Math.round(125000 * baseMultiplier * (0.9 + Math.random() * 0.2)),
      avgLoanAmount: 3850 + Math.round(Math.random() * 500),
      avgDecisionTime: '8m ' + Math.round(20 + Math.random() * 30) + 's',
      autoApprovalRate: 71 + Math.round(Math.random() * 4),
      defaultRate: 3.8 + Math.round(Math.random() * 10) / 10,
      repeatBorrowers: 48 + Math.round(Math.random() * 8),
    };
  };

  const data = getReportData(period);

  const getTimeLabels = (p: Period) => {
    if (p === 'daily') return ['6am', '9am', '12pm', '3pm', '6pm', '9pm'];
    if (p === 'weekly') return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    if (p === 'monthly') return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  };

  const volumeData = getTimeLabels(period).map(label => ({
    name: label,
    applications: Math.round(20 + Math.random() * 40),
    approved: Math.round(15 + Math.random() * 25),
    disbursed: Math.round(10000 + Math.random() * 30000),
  }));

  const channelData = [
    { name: 'Mobile App', value: 58, color: '#3b82f6' },
    { name: 'Web Portal', value: 28, color: '#22c55e' },
    { name: 'Partner API', value: 14, color: '#f59e0b' },
  ];

  const loanPurpose = [
    { purpose: 'Emergency', count: 35, amount: 45000 },
    { purpose: 'Business', count: 28, amount: 82000 },
    { purpose: 'Education', count: 18, amount: 32000 },
    { purpose: 'Medical', count: 12, amount: 28000 },
    { purpose: 'Other', count: 7, amount: 15000 },
  ];

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  const getPeriodLabel = () => {
    if (period === 'daily') return `Report for ${new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
    if (period === 'weekly') return `Weekly Report - Week of ${new Date(selectedDate).toLocaleDateString()}`;
    if (period === 'monthly') return `Monthly Report - ${new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
    return `Yearly Report - ${new Date(selectedDate).getFullYear()}`;
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Reports</h2>
          <p>{getPeriodLabel()}</p>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={16} /> Export PDF
        </button>
      </div>

      {/* Period Selector */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} style={{ color: '#94a3b8' }} />
            <span style={{ color: '#94a3b8' }}>Period:</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['daily', 'weekly', 'monthly', 'yearly'] as Period[]).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`btn ${period === p ? 'btn-primary' : ''}`}
                style={{
                  background: period === p ? '#3b82f6' : '#1e293b',
                  border: '1px solid #334155',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  color: period === p ? 'white' : '#94a3b8',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {p}
              </button>
            ))}
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '6px',
              padding: '0.5rem',
              color: '#e2e8f0',
              marginLeft: 'auto',
            }}
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Total Applications</div>
          <div className="value" style={{ color: '#3b82f6' }}>{data.totalApplications.toLocaleString()}</div>
          <div className="change"><Users size={14} style={{ display: 'inline', marginRight: 4 }} />{period} volume</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Approved</div>
          <div className="value" style={{ color: '#22c55e' }}>{data.approved.toLocaleString()}</div>
          <div className="change"><CheckCircle size={14} style={{ display: 'inline', marginRight: 4 }} />{Math.round(data.approved / data.totalApplications * 100)}% rate</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="label">Rejected</div>
          <div className="value" style={{ color: '#ef4444' }}>{data.rejected.toLocaleString()}</div>
          <div className="change"><XCircle size={14} style={{ display: 'inline', marginRight: 4 }} />{Math.round(data.rejected / data.totalApplications * 100)}% rate</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Total Disbursed</div>
          <div className="value" style={{ color: '#f59e0b', fontSize: '1.5rem' }}>{formatCurrency(data.totalDisbursed)}</div>
          <div className="change"><DollarSign size={14} style={{ display: 'inline', marginRight: 4 }} />Avg: {formatCurrency(data.avgLoanAmount)}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Avg Decision Time</div>
          <div className="value" style={{ color: '#14b8a6' }}>{data.avgDecisionTime}</div>
          <div className="change"><Clock size={14} style={{ display: 'inline', marginRight: 4 }} />Auto: {data.autoApprovalRate}%</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        {/* Volume Trend */}
        <div className="card">
          <div className="card-header"><h3>Application Volume & Approvals</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="applications" fill="#3b82f6" name="Applications" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="approved" fill="#22c55e" name="Approved" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Channel Distribution */}
        <div className="card">
          <div className="card-header"><h3>Channel Distribution</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={channelData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" nameKey="name" paddingAngle={2}>
                    {channelData.map((entry, index) => (<Pie key={index} fill={entry.color} dataKey="value" data={[]} />))}
                    {channelData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              {channelData.map(ch => (
                <div key={ch.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: ch.color }} />
                    <span style={{ fontSize: '0.875rem' }}>{ch.name}</span>
                  </div>
                  <span style={{ fontWeight: 600 }}>{ch.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Disbursement Trend */}
        <div className="card">
          <div className="card-header"><h3>Disbursement Trend</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" tickFormatter={(v) => `€${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} formatter={(v: number) => [formatCurrency(v), 'Disbursed']} />
                  <Line type="monotone" dataKey="disbursed" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Loan Purpose Breakdown */}
        <div className="card">
          <div className="card-header"><h3>Loan Purpose Breakdown</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Purpose</th>
                  <th>Count</th>
                  <th>Amount</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {loanPurpose.map(lp => (
                  <tr key={lp.purpose}>
                    <td style={{ fontWeight: 500 }}>{lp.purpose}</td>
                    <td>{lp.count}</td>
                    <td style={{ color: '#22c55e' }}>{formatCurrency(lp.amount)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ flex: 1, background: '#1e293b', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                          <div style={{ width: `${lp.count}%`, height: '100%', background: '#3b82f6', borderRadius: '4px' }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{lp.count}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="card">
        <div className="card-header"><h3>Performance Summary</h3></div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#22c55e' }}>{data.autoApprovalRate}%</div>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Auto-Approval Rate</div>
              <div style={{ color: '#22c55e', fontSize: '0.75rem', marginTop: '0.25rem' }}><TrendingUp size={12} style={{ display: 'inline' }} /> +2% vs target</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#ef4444' }}>{data.defaultRate}%</div>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Default Rate</div>
              <div style={{ color: '#22c55e', fontSize: '0.75rem', marginTop: '0.25rem' }}><TrendingDown size={12} style={{ display: 'inline' }} /> -0.5% vs last {period}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#14b8a6' }}>{data.repeatBorrowers}%</div>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Repeat Borrowers</div>
              <div style={{ color: '#22c55e', fontSize: '0.75rem', marginTop: '0.25rem' }}><TrendingUp size={12} style={{ display: 'inline' }} /> +5% loyalty</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#3b82f6' }}>A+</div>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Portfolio Health</div>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '0.25rem' }}>All metrics on target</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
