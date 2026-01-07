import { useState, useEffect } from 'react';
import { Clock, FileText, Zap, X, CheckCircle, Send, Timer } from 'lucide-react';
import { LoanApplication } from '../types';

interface PipelineProps {
  applications: LoanApplication[];
}

const stages = [
  { id: 'submitted', label: 'Submitted', color: '#94a3b8', targetMins: 0 },
  { id: 'verifying', label: 'Auto-Verifying', color: '#3b82f6', targetMins: 2 },
  { id: 'underwriting', label: 'Decisioning', color: '#f59e0b', targetMins: 5 },
  { id: 'approved', label: 'Approved', color: '#22c55e', targetMins: 10 },
  { id: 'funded', label: 'Disbursed', color: '#14b8a6', targetMins: 15 }
];

export function Pipeline({ applications }: PipelineProps) {
  const [selectedApp, setSelectedApp] = useState<LoanApplication | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getAppsByStage = (stageId: string) => applications.filter(a => a.status === stageId);

  const getRiskColor = (score: number) => {
    if (score <= 25) return '#22c55e';
    if (score <= 50) return '#f59e0b';
    return '#ef4444';
  };

  const getDocStatus = (docs: LoanApplication['documents']) => {
    const verified = docs.filter(d => d.status === 'verified').length;
    return `${verified}/${docs.length}`;
  };

  const getProcessingTime = (submittedDate: string) => {
    const submitted = new Date(submittedDate);
    const diff = Math.floor((currentTime.getTime() - submitted.getTime()) / 1000);
    if (diff < 60) return `${diff}s`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ${diff % 60}s`;
    return `${Math.floor(diff / 3600)}h ${Math.floor((diff % 3600) / 60)}m`;
  };

  const todayApps = applications.filter(a => new Date(a.submittedDate).toDateString() === new Date().toDateString());
  const avgProcessingTime = '8m 42s';
  const autoApprovalRate = 72;
  const disbursedToday = applications.filter(a => a.status === 'funded').length;

  return (
    <div>
      <div className="page-header">
        <h2>Live Pipeline</h2>
        <p>Real-time application processing • Target: Under 15 minutes</p>
      </div>

      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="metric-card" style={{ borderLeft: '4px solid #14b8a6' }}>
          <div className="label">Avg Processing Time</div>
          <div className="value" style={{ color: '#14b8a6' }}>{avgProcessingTime}</div>
          <div className="change"><Timer size={14} style={{ display: 'inline', marginRight: 4 }} />Target: &lt;15 min</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="label">Auto-Approval Rate</div>
          <div className="value" style={{ color: '#3b82f6' }}>{autoApprovalRate}%</div>
          <div className="change"><Zap size={14} style={{ display: 'inline', marginRight: 4 }} />Zero-touch decisions</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #22c55e' }}>
          <div className="label">Disbursed Today</div>
          <div className="value" style={{ color: '#22c55e' }}>{disbursedToday}</div>
          <div className="change"><Send size={14} style={{ display: 'inline', marginRight: 4 }} />Instant transfer</div>
        </div>
        <div className="metric-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="label">In Progress</div>
          <div className="value" style={{ color: '#f59e0b' }}>{applications.filter(a => ['submitted', 'verifying', 'underwriting'].includes(a.status)).length}</div>
          <div className="change"><Clock size={14} style={{ display: 'inline', marginRight: 4 }} />Active now</div>
        </div>
      </div>

      {/* Processing Timeline */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-body" style={{ padding: '1rem 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {stages.map((stage, i) => (
              <div key={stage.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: stage.color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontWeight: 700 }}>
                    {getAppsByStage(stage.id).length}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>{stage.label}</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{stage.targetMins > 0 ? `~${stage.targetMins} min` : 'Start'}</div>
                </div>
                {i < stages.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: 'var(--border)', margin: '0 0.5rem' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
        {stages.map(stage => (
          <div key={stage.id} style={{ minWidth: 260, flex: 1 }}>
            <div style={{ background: stage.color, color: 'white', padding: '0.625rem 1rem', borderRadius: '0.5rem 0.5rem 0 0', fontWeight: 600, fontSize: '0.875rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>{stage.label}</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0 0.5rem', borderRadius: '0.25rem' }}>{getAppsByStage(stage.id).length}</span>
            </div>
            <div style={{ background: 'var(--bg-card)', borderRadius: '0 0 0.5rem 0.5rem', padding: '0.5rem', minHeight: 350, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {getAppsByStage(stage.id).map(app => (
                <div key={app.id} onClick={() => setSelectedApp(app)} className="clickable"
                  style={{ background: 'var(--bg-hover)', borderRadius: '0.5rem', padding: '0.875rem', borderLeft: `3px solid ${getRiskColor(app.riskScore)}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{app.borrowerName}</span>
                    {app.autoDecisionEligible && <Zap size={14} style={{ color: '#3b82f6' }} />}
                  </div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>€{app.amount.toLocaleString()}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} />
                      {['submitted', 'verifying', 'underwriting'].includes(app.status) ? getProcessingTime(app.submittedDate) : 'Complete'}
                    </span>
                    <span>Risk: {app.riskScore}</span>
                  </div>
                </div>
              ))}
              {getAppsByStage(stage.id).length === 0 && (
                <div style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem', fontSize: '0.8rem' }}>No applications</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedApp && (
        <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 420, background: 'var(--bg-card)', borderLeft: '1px solid var(--border)', padding: '1.25rem', overflowY: 'auto', zIndex: 100 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem' }}>Application Details</h3>
            <button onClick={() => setSelectedApp(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><X size={20} /></button>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '0.125rem' }}>{selectedApp.id}</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.125rem' }}>{selectedApp.borrowerName}</div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>€{selectedApp.amount.toLocaleString()}</span>
              <span style={{ color: '#64748b' }}>•</span>
              <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{selectedApp.purpose}</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ background: 'var(--bg-hover)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: getRiskColor(selectedApp.riskScore) }}>{selectedApp.riskScore}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Risk</div>
            </div>
            <div style={{ background: 'var(--bg-hover)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: selectedApp.autoDecisionEligible ? '#22c55e' : '#f59e0b' }}>{selectedApp.autoDecisionEligible ? 'Auto' : 'Manual'}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Decision</div>
            </div>
            <div style={{ background: 'var(--bg-hover)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#14b8a6' }}>{getProcessingTime(selectedApp.submittedDate)}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Time</div>
            </div>
          </div>

          {/* Documents */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ marginBottom: '0.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} />Verification Status</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {selectedApp.documents.map((doc, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', background: 'var(--bg-hover)', borderRadius: '0.25rem', fontSize: '0.875rem' }}>
                  <span>{doc.name}</span>
                  <span style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 4, color: doc.status === 'verified' ? '#22c55e' : doc.status === 'rejected' ? '#ef4444' : '#f59e0b' }}>
                    {doc.status === 'verified' && <CheckCircle size={12} />}
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ marginBottom: '0.5rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} />Processing Timeline</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {selectedApp.timeline.map((event, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#14b8a6', marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.8rem' }}>{event.event}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                      {new Date(event.date).toLocaleTimeString()} 
                      {event.automated && <span style={{ background: 'var(--bg-card)', padding: '0.1rem 0.3rem', borderRadius: '0.2rem', marginLeft: '0.4rem', fontSize: '0.65rem' }}>Auto</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-primary" style={{ flex: 1, fontSize: '0.875rem', padding: '0.5rem' }}>
              <CheckCircle size={16} />Approve & Disburse
            </button>
            <button className="btn btn-secondary" style={{ flex: 1, fontSize: '0.875rem', padding: '0.5rem' }}>Request Info</button>
          </div>
        </div>
      )}
    </div>
  );
}
