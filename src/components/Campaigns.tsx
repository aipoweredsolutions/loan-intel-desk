import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Plus, Play, Pause, Mail, MessageSquare, Users, TrendingUp, Target, Clock, CheckCircle, Edit2, Trash2 } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft' | 'completed';
  type: 'reengagement' | 'completion' | 'loyalty' | 'winback';
  channel: 'sms' | 'email' | 'both';
  trigger: string;
  targetSegment: string;
  sent: number;
  opened: number;
  converted: number;
  revenue: number;
  startDate: string;
  lastSent?: string;
}

export function Campaigns() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  const campaigns: Campaign[] = [
    {
      id: '1', name: 'Dormant Borrower Reactivation', status: 'active', type: 'reengagement',
      channel: 'both', trigger: 'No activity for 60 days', targetSegment: 'Prime & Near-Prime',
      sent: 1250, opened: 875, converted: 142, revenue: 485000, startDate: '2025-11-15', lastSent: '2 hours ago'
    },
    {
      id: '2', name: 'Loan Completion Follow-up', status: 'active', type: 'completion',
      channel: 'sms', trigger: '7 days after full repayment', targetSegment: 'All Segments',
      sent: 890, opened: 712, converted: 198, revenue: 612000, startDate: '2025-10-01', lastSent: '45 mins ago'
    },
    {
      id: '3', name: 'Loyalty Reward Notification', status: 'active', type: 'loyalty',
      channel: 'email', trigger: '3+ successful loans completed', targetSegment: 'Repeat Borrowers',
      sent: 456, opened: 389, converted: 167, revenue: 534000, startDate: '2025-12-01', lastSent: '1 day ago'
    },
    {
      id: '4', name: 'Abandoned Application Recovery', status: 'paused', type: 'winback',
      channel: 'sms', trigger: 'Application abandoned > 24 hours', targetSegment: 'All Segments',
      sent: 320, opened: 224, converted: 45, revenue: 128000, startDate: '2025-11-20', lastSent: '3 days ago'
    },
    {
      id: '5', name: 'Holiday Season Offer', status: 'draft', type: 'reengagement',
      channel: 'both', trigger: 'Manual trigger', targetSegment: 'Prime Only',
      sent: 0, opened: 0, converted: 0, revenue: 0, startDate: '2026-01-10'
    },
  ];

  const performanceData = [
    { week: 'W1', sent: 450, opened: 315, converted: 52 },
    { week: 'W2', sent: 520, opened: 390, converted: 68 },
    { week: 'W3', sent: 480, opened: 350, converted: 58 },
    { week: 'W4', sent: 610, opened: 470, converted: 89 },
  ];

  const channelPerformance = [
    { channel: 'SMS', openRate: 78, conversionRate: 12.5, avgRevenue: 3200 },
    { channel: 'Email', openRate: 45, conversionRate: 8.2, avgRevenue: 4100 },
    { channel: 'Combined', openRate: 82, conversionRate: 15.8, avgRevenue: 3850 },
  ];

  const totalStats = {
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    totalSent: campaigns.reduce((sum, c) => sum + c.sent, 0),
    avgOpenRate: Math.round(campaigns.reduce((sum, c) => sum + (c.sent > 0 ? (c.opened / c.sent) * 100 : 0), 0) / campaigns.filter(c => c.sent > 0).length),
    totalRevenue: campaigns.reduce((sum, c) => sum + c.revenue, 0),
    avgConversion: Math.round(campaigns.reduce((sum, c) => sum + (c.sent > 0 ? (c.converted / c.sent) * 100 : 0), 0) / campaigns.filter(c => c.sent > 0).length * 10) / 10,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#22c55e';
      case 'paused': return '#f59e0b';
      case 'draft': return '#64748b';
      case 'completed': return '#3b82f6';
      default: return '#64748b';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'reengagement': return 'Re-engagement';
      case 'completion': return 'Post-Completion';
      case 'loyalty': return 'Loyalty';
      case 'winback': return 'Win-back';
      default: return type;
    }
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Retention Campaigns</h2>
          <p>Automated borrower engagement and re-activation</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={16} /> New Campaign
        </button>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Active Campaigns</div>
          <div className="value" style={{ color: '#22c55e' }}>{totalStats.activeCampaigns}</div>
          <div className="change"><Play size={14} style={{ display: 'inline', marginRight: 4 }} />Running now</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Messages Sent</div>
          <div className="value" style={{ color: '#3b82f6' }}>{totalStats.totalSent.toLocaleString()}</div>
          <div className="change"><Mail size={14} style={{ display: 'inline', marginRight: 4 }} />This month</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Avg Open Rate</div>
          <div className="value" style={{ color: '#14b8a6' }}>{totalStats.avgOpenRate}%</div>
          <div className="change"><TrendingUp size={14} style={{ display: 'inline', marginRight: 4 }} />+5% vs industry</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Campaign Revenue</div>
          <div className="value" style={{ color: '#f59e0b', fontSize: '1.5rem' }}>{formatCurrency(totalStats.totalRevenue)}</div>
          <div className="change"><Target size={14} style={{ display: 'inline', marginRight: 4 }} />{totalStats.avgConversion}% conversion</div>
        </div>
      </div>

      {/* Campaign List */}
      <div className="card">
        <div className="card-header"><h3>All Campaigns</h3></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Status</th>
                <th>Trigger</th>
                <th>Channel</th>
                <th>Sent</th>
                <th>Open Rate</th>
                <th>Conversions</th>
                <th>Revenue</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map(campaign => (
                <tr key={campaign.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedCampaign(campaign)}>
                  <td>
                    <div>
                      <div style={{ fontWeight: 600 }}>{campaign.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{getTypeLabel(campaign.type)} • {campaign.targetSegment}</div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ background: `${getStatusColor(campaign.status)}20`, color: getStatusColor(campaign.status) }}>
                      {campaign.status}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.875rem', color: '#94a3b8' }}>{campaign.trigger}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {(campaign.channel === 'sms' || campaign.channel === 'both') && <MessageSquare size={16} style={{ color: '#3b82f6' }} />}
                      {(campaign.channel === 'email' || campaign.channel === 'both') && <Mail size={16} style={{ color: '#22c55e' }} />}
                    </div>
                  </td>
                  <td>{campaign.sent.toLocaleString()}</td>
                  <td style={{ color: campaign.sent > 0 ? '#22c55e' : '#64748b' }}>
                    {campaign.sent > 0 ? `${Math.round((campaign.opened / campaign.sent) * 100)}%` : '-'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 600 }}>{campaign.converted}</span>
                      {campaign.sent > 0 && <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>({Math.round((campaign.converted / campaign.sent) * 100)}%)</span>}
                    </div>
                  </td>
                  <td style={{ color: '#22c55e', fontWeight: 600 }}>{formatCurrency(campaign.revenue)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }} onClick={e => e.stopPropagation()}>
                      {campaign.status === 'active' ? (
                        <button className="btn" style={{ padding: '0.25rem 0.5rem', background: '#f59e0b20', border: 'none' }} title="Pause">
                          <Pause size={14} style={{ color: '#f59e0b' }} />
                        </button>
                      ) : campaign.status !== 'completed' && (
                        <button className="btn" style={{ padding: '0.25rem 0.5rem', background: '#22c55e20', border: 'none' }} title="Start">
                          <Play size={14} style={{ color: '#22c55e' }} />
                        </button>
                      )}
                      <button className="btn" style={{ padding: '0.25rem 0.5rem', background: '#3b82f620', border: 'none' }} title="Edit">
                        <Edit2 size={14} style={{ color: '#3b82f6' }} />
                      </button>
                      <button className="btn" style={{ padding: '0.25rem 0.5rem', background: '#ef444420', border: 'none' }} title="Delete">
                        <Trash2 size={14} style={{ color: '#ef4444' }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        {/* Performance Trend */}
        <div className="card">
          <div className="card-header"><h3>Campaign Performance (Last 4 Weeks)</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="week" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Line type="monotone" dataKey="sent" stroke="#3b82f6" strokeWidth={2} name="Sent" dot={{ fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="opened" stroke="#22c55e" strokeWidth={2} name="Opened" dot={{ fill: '#22c55e' }} />
                  <Line type="monotone" dataKey="converted" stroke="#f59e0b" strokeWidth={2} name="Converted" dot={{ fill: '#f59e0b' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#3b82f6' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Sent</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#22c55e' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Opened</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 3, background: '#f59e0b' }} /><span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Converted</span></div>
            </div>
          </div>
        </div>

        {/* Channel Comparison */}
        <div className="card">
          <div className="card-header"><h3>Channel Performance</h3></div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={channelPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis dataKey="channel" type="category" stroke="#94a3b8" width={70} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="openRate" fill="#3b82f6" name="Open Rate %" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="conversionRate" fill="#22c55e" name="Conversion %" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#1e293b', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22c55e', marginBottom: '0.5rem' }}>
                <CheckCircle size={16} />
                <span style={{ fontWeight: 600 }}>Best Performer</span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>
                Combined SMS + Email campaigns show 15.8% conversion rate - 26% higher than single-channel.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="card" style={{ width: '500px', maxHeight: '80vh', overflow: 'auto' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Create New Campaign</h3>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1.25rem' }}>×</button>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Campaign Name</label>
                <input type="text" placeholder="e.g., Q1 Re-engagement" style={{ width: '100%', padding: '0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Campaign Type</label>
                <select style={{ width: '100%', padding: '0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0' }}>
                  <option value="reengagement">Re-engagement (Dormant Borrowers)</option>
                  <option value="completion">Post-Completion Follow-up</option>
                  <option value="loyalty">Loyalty Rewards</option>
                  <option value="winback">Win-back (Abandoned Apps)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Trigger Condition</label>
                <select style={{ width: '100%', padding: '0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0' }}>
                  <option>No activity for 30 days</option>
                  <option>No activity for 60 days</option>
                  <option>No activity for 90 days</option>
                  <option>7 days after loan completion</option>
                  <option>Application abandoned &gt; 24 hours</option>
                  <option>3+ successful loans completed</option>
                  <option>Manual trigger</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Target Segment</label>
                <select style={{ width: '100%', padding: '0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0' }}>
                  <option>All Segments</option>
                  <option>Prime Only</option>
                  <option>Prime & Near-Prime</option>
                  <option>Repeat Borrowers</option>
                  <option>First-time Borrowers</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Channel</label>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {['SMS', 'Email', 'Both'].map(ch => (
                    <label key={ch} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input type="radio" name="channel" defaultChecked={ch === 'Both'} />
                      <span>{ch}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Message Template</label>
                <textarea placeholder="Hi {name}, we noticed you haven't visited us in a while..." rows={3} style={{ width: '100%', padding: '0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#e2e8f0', resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button className="btn" onClick={() => setShowCreateModal(false)} style={{ flex: 1, padding: '0.75rem', background: '#334155', border: 'none', borderRadius: '6px', color: '#e2e8f0', cursor: 'pointer' }}>Cancel</button>
                <button className="btn btn-primary" onClick={() => setShowCreateModal(false)} style={{ flex: 1, padding: '0.75rem', background: '#3b82f6', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer' }}>Create Campaign</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="card" style={{ width: '600px', maxHeight: '80vh', overflow: 'auto' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3>{selectedCampaign.name}</h3>
                <span className="status-badge" style={{ background: `${getStatusColor(selectedCampaign.status)}20`, color: getStatusColor(selectedCampaign.status) }}>
                  {selectedCampaign.status}
                </span>
              </div>
              <button onClick={() => setSelectedCampaign(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1.25rem' }}>×</button>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Type</div>
                  <div style={{ fontWeight: 600 }}>{getTypeLabel(selectedCampaign.type)}</div>
                </div>
                <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Target Segment</div>
                  <div style={{ fontWeight: 600 }}>{selectedCampaign.targetSegment}</div>
                </div>
                <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Trigger</div>
                  <div style={{ fontWeight: 600 }}>{selectedCampaign.trigger}</div>
                </div>
                <div style={{ padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '0.25rem' }}>Last Sent</div>
                  <div style={{ fontWeight: 600 }}>{selectedCampaign.lastSent || 'Never'}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#3b82f6' }}>{selectedCampaign.sent.toLocaleString()}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Sent</div>
                </div>
                <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#14b8a6' }}>{selectedCampaign.sent > 0 ? Math.round((selectedCampaign.opened / selectedCampaign.sent) * 100) : 0}%</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Open Rate</div>
                </div>
                <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f59e0b' }}>{selectedCampaign.converted}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Conversions</div>
                </div>
                <div style={{ textAlign: 'center', padding: '1rem', background: '#1e293b', borderRadius: '8px' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#22c55e' }}>{formatCurrency(selectedCampaign.revenue)}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Revenue</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button className="btn" onClick={() => setSelectedCampaign(null)} style={{ flex: 1, padding: '0.75rem', background: '#334155', border: 'none', borderRadius: '6px', color: '#e2e8f0', cursor: 'pointer' }}>Close</button>
                <button className="btn btn-primary" style={{ flex: 1, padding: '0.75rem', background: '#3b82f6', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <Edit2 size={16} /> Edit Campaign
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
