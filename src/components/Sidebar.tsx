import { LayoutDashboard, Users, TrendingUp, AlertTriangle, Settings, Zap, GitBranch, FileText, BarChart3, ClipboardList, Send, UserX, Heart } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <Zap size={28} />
        <h1>Loan Intel Desk</h1>
      </div>

      <nav>
        <div className="nav-section">
          <h3>Overview</h3>
          <div className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => onNavigate('dashboard')}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>
          <div className={`nav-item ${currentView === 'borrowers' ? 'active' : ''}`} onClick={() => onNavigate('borrowers')}>
            <Users size={20} />
            <span>Borrowers</span>
          </div>
          <div className={`nav-item ${currentView === 'pipeline' ? 'active' : ''}`} onClick={() => onNavigate('pipeline')}>
            <GitBranch size={20} />
            <span>Pipeline</span>
          </div>
        </div>

        <div className="nav-section">
          <h3>Intelligence</h3>
          <div className={`nav-item ${currentView === 'demand' ? 'active' : ''}`} onClick={() => onNavigate('demand')}>
            <TrendingUp size={20} />
            <span>Demand Intel</span>
          </div>
          <div className={`nav-item ${currentView === 'cohorts' ? 'active' : ''}`} onClick={() => onNavigate('cohorts')}>
            <BarChart3 size={20} />
            <span>Cohort Analytics</span>
          </div>
          <div className={`nav-item ${currentView === 'churn' ? 'active' : ''}`} onClick={() => onNavigate('churn')}>
            <UserX size={20} />
            <span>Churn Prediction</span>
          </div>
          <div className={`nav-item ${currentView === 'health' ? 'active' : ''}`} onClick={() => onNavigate('health')}>
            <Heart size={20} />
            <span>Financial Health</span>
          </div>
          <div className={`nav-item ${currentView === 'campaigns' ? 'active' : ''}`} onClick={() => onNavigate('campaigns')}>
            <Send size={20} />
            <span>Campaigns</span>
          </div>
          <div className={`nav-item ${currentView === 'alerts' ? 'active' : ''}`} onClick={() => onNavigate('alerts')}>
            <AlertTriangle size={20} />
            <span>Risk & Alerts</span>
          </div>
        </div>

        <div className="nav-section">
          <h3>Compliance</h3>
          <div className={`nav-item ${currentView === 'reports' ? 'active' : ''}`} onClick={() => onNavigate('reports')}>
            <ClipboardList size={20} />
            <span>Reports</span>
          </div>
          <div className={`nav-item ${currentView === 'audit' ? 'active' : ''}`} onClick={() => onNavigate('audit')}>
            <FileText size={20} />
            <span>Audit Trail</span>
          </div>
          <div className={`nav-item ${currentView === 'settings' ? 'active' : ''}`} onClick={() => onNavigate('settings')}>
            <Settings size={20} />
            <span>Settings</span>
          </div>
        </div>
      </nav>
    </aside>
  );
}
