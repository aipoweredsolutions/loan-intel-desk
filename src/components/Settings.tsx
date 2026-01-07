import { Bell, Shield, Zap, Users, Database } from 'lucide-react';

export function Settings() {
  return (
    <div>
      <div className="page-header">
        <h2>Settings</h2>
        <p>Configure intelligence engine and compliance settings</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <div className="card-header"><h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Zap size={20} />Zero-Touch Compliance</h3></div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Enable auto-decision for eligible applications</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Open Banking real-time verification</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Automated cooling-off enforcement</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Auto-approval risk threshold</label>
                <input type="number" defaultValue={35} className="search-input" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Bell size={20} />Engagement Rules</h3></div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Auto-send educational content</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Proactive support for at-risk borrowers</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Loyalty offers for high-value customers</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Dormant threshold (days)</label>
                <input type="number" defaultValue={45} className="search-input" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Shield size={20} />Ethical Lending</h3></div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Enforce cooling-off periods</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Block offers during payment stress</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>ESG impact scoring enabled</span>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20 }} />
              </label>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>Cooling-off period (days)</label>
                <input type="number" defaultValue={90} className="search-input" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Database size={20} />Data Sources</h3></div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: '0.5rem' }}>
                <span>Open Banking API</span><span style={{ color: '#22c55e', fontSize: '0.875rem' }}>Connected</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: '0.5rem' }}>
                <span>Core Banking System</span><span style={{ color: '#22c55e', fontSize: '0.875rem' }}>Connected</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: '0.5rem' }}>
                <span>Credit Bureau</span><span style={{ color: '#22c55e', fontSize: '0.875rem' }}>Connected</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: '0.5rem' }}>
                <span>ESG Data Provider</span><span style={{ color: '#f59e0b', fontSize: '0.875rem' }}>Partial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
