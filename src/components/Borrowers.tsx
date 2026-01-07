import { useState } from 'react';
import { Search, ArrowUpDown, Wifi, WifiOff } from 'lucide-react';
import { Borrower } from '../types';

interface BorrowersProps {
  borrowers: Borrower[];
  onSelectBorrower: (borrower: Borrower) => void;
}

export function Borrowers({ borrowers, onSelectBorrower }: BorrowersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [segmentFilter, setSegmentFilter] = useState<string>('all');

  const filteredBorrowers = borrowers.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const matchesSegment = segmentFilter === 'all' || b.segment === segmentFilter;
    return matchesSearch && matchesStatus && matchesSegment;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'on-track';
      case 'dormant': return 'at-risk';
      case 'at-risk': return 'off-track';
      case 'churned': return 'off-track';
      default: return '';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div>
      <div className="page-header">
        <h2>Borrowers</h2>
        <p>Behavior patterns, loyalty scores, and demand predictions</p>
      </div>

      <div className="filters">
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input type="text" className="search-input" placeholder="Search borrower..." style={{ paddingLeft: 40 }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="dormant">Dormant</option>
          <option value="at-risk">At Risk</option>
          <option value="churned">Churned</option>
        </select>
        <select className="filter-select" value={segmentFilter} onChange={(e) => setSegmentFilter(e.target.value)}>
          <option value="all">All Segments</option>
          <option value="prime">Prime</option>
          <option value="near-prime">Near-Prime</option>
          <option value="subprime">Subprime</option>
        </select>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All Borrowers ({filteredBorrowers.length})</h3>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th><div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Name <ArrowUpDown size={14} /></div></th>
                <th>Segment</th>
                <th>Status</th>
                <th>Loyalty</th>
                <th>Trust</th>
                <th>ESG</th>
                <th>Demand Likelihood</th>
                <th>Open Banking</th>
                <th>LTV</th>
              </tr>
            </thead>
            <tbody>
              {filteredBorrowers.map(borrower => (
                <tr key={borrower.id} className="clickable" onClick={() => onSelectBorrower(borrower)}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{borrower.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{borrower.id}</div>
                  </td>
                  <td><span className={`category-badge ${borrower.segment}`}>{borrower.segment}</span></td>
                  <td><span className={`status-badge ${getStatusColor(borrower.status)}`}>{borrower.status}</span></td>
                  <td style={{ color: getScoreColor(borrower.loyaltyScore), fontWeight: 600 }}>{borrower.loyaltyScore}</td>
                  <td style={{ color: getScoreColor(borrower.trustScore), fontWeight: 600 }}>{borrower.trustScore}</td>
                  <td style={{ color: getScoreColor(borrower.esgScore), fontWeight: 600 }}>{borrower.esgScore}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className={`fill ${borrower.demandPrediction.likelihood >= 60 ? 'success' : borrower.demandPrediction.likelihood >= 40 ? 'warning' : 'danger'}`} 
                          style={{ width: `${borrower.demandPrediction.likelihood}%` }} />
                      </div>
                      <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>{borrower.demandPrediction.likelihood}%</span>
                    </div>
                  </td>
                  <td>{borrower.openBankingConnected ? <Wifi size={18} style={{ color: '#22c55e' }} /> : <WifiOff size={18} style={{ color: '#94a3b8' }} />}</td>
                  <td>€{borrower.lifetimeValue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
