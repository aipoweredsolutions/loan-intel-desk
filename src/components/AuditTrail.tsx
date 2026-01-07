import { useState } from 'react';
import { Search, Filter, Shield, MessageSquare, Zap, Settings } from 'lucide-react';
import { AuditLog } from '../types';

interface AuditTrailProps {
  logs: AuditLog[];
}

export function AuditTrail({ logs }: AuditTrailProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(log => {
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'decision': return <Zap size={16} style={{ color: '#3b82f6' }} />;
      case 'engagement': return <MessageSquare size={16} style={{ color: '#22c55e' }} />;
      case 'compliance': return <Shield size={16} style={{ color: '#f59e0b' }} />;
      default: return <Settings size={16} style={{ color: '#94a3b8' }} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'decision': return '#3b82f6';
      case 'engagement': return '#22c55e';
      case 'compliance': return '#f59e0b';
      default: return '#94a3b8';
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Audit Trail</h2>
        <p>Complete history of decisions, actions, and compliance events</p>
      </div>

      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Decisions</div>
          <div className="value">{logs.filter(l => l.category === 'decision').length}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Engagements</div>
          <div className="value">{logs.filter(l => l.category === 'engagement').length}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">Compliance</div>
          <div className="value">{logs.filter(l => l.category === 'compliance').length}</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #94a3b8' }}>
          <div className="label">System</div>
          <div className="value">{logs.filter(l => l.category === 'system').length}</div>
        </div>
      </div>

      <div className="filters">
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input type="text" className="search-input" placeholder="Search audit logs..." style={{ paddingLeft: 40 }}
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <select className="filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="decision">Decisions</option>
          <option value="engagement">Engagements</option>
          <option value="compliance">Compliance</option>
          <option value="system">System</option>
        </select>
        <button className="btn btn-secondary"><Filter size={16} />Export</button>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Timestamp</th><th>Category</th><th>Action</th><th>User</th><th>Details</th><th>Reference</th></tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => (
                <tr key={log.id}>
                  <td style={{ whiteSpace: 'nowrap', fontSize: '0.875rem' }}>{new Date(log.timestamp).toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {getCategoryIcon(log.category)}
                      <span style={{ color: getCategoryColor(log.category), fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600 }}>{log.category}</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{log.action}</td>
                  <td>{log.user}</td>
                  <td style={{ maxWidth: 300, color: '#94a3b8' }}>{log.details}</td>
                  <td style={{ fontSize: '0.875rem', color: '#14b8a6' }}>{log.applicationId || log.borrowerId || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
