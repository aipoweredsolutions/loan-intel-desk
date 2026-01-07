import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Borrowers } from './components/Borrowers';
import { BorrowerDetail } from './components/BorrowerDetail';
import { DemandIntel } from './components/DemandIntel';
import { RiskAlerts } from './components/RiskAlerts';
import { Pipeline } from './components/Pipeline';
import { AuditTrail } from './components/AuditTrail';
import { CohortAnalytics } from './components/CohortAnalytics';
import { Reports } from './components/Reports';
import { Campaigns } from './components/Campaigns';
import { ChurnPrediction } from './components/ChurnPrediction';
import { FinancialHealth } from './components/FinancialHealth';
import { Settings } from './components/Settings';
import { NotificationCenter } from './components/NotificationCenter';
import { mockBorrowers, mockRecommendations, mockApplications, mockNotifications, mockAuditLogs, calculateMetrics } from './data/mockData';
import { Borrower, Notification } from './types';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedBorrower, setSelectedBorrower] = useState<Borrower | null>(null);

  const metrics = calculateMetrics(mockBorrowers);

  const handleSelectBorrower = (borrower: Borrower) => {
    setSelectedBorrower(borrower);
    setCurrentView('borrower-detail');
  };

  const handleBack = () => {
    setSelectedBorrower(null);
    setCurrentView('borrowers');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    if (view !== 'borrower-detail') {
      setSelectedBorrower(null);
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (notification.borrowerId) {
      const borrower = mockBorrowers.find(b => b.id === notification.borrowerId);
      if (borrower) {
        handleSelectBorrower(borrower);
      }
    }
  };

  const renderContent = () => {
    if (currentView === 'borrower-detail' && selectedBorrower) {
      return <BorrowerDetail borrower={selectedBorrower} onBack={handleBack} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard borrowers={mockBorrowers} metrics={metrics} recommendations={mockRecommendations} onSelectBorrower={handleSelectBorrower} />;
      case 'borrowers':
        return <Borrowers borrowers={mockBorrowers} onSelectBorrower={handleSelectBorrower} />;
      case 'pipeline':
        return <Pipeline applications={mockApplications} />;
      case 'demand':
        return <DemandIntel borrowers={mockBorrowers} onSelectBorrower={handleSelectBorrower} />;
      case 'alerts':
        return <RiskAlerts borrowers={mockBorrowers} recommendations={mockRecommendations} onSelectBorrower={handleSelectBorrower} />;
      case 'cohorts':
        return <CohortAnalytics />;
      case 'churn':
        return <ChurnPrediction />;
      case 'health':
        return <FinancialHealth />;
      case 'campaigns':
        return <Campaigns />;
      case 'reports':
        return <Reports />;
      case 'audit':
        return <AuditTrail logs={mockAuditLogs} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard borrowers={mockBorrowers} metrics={metrics} recommendations={mockRecommendations} onSelectBorrower={handleSelectBorrower} />;
    }
  };

  return (
    <div className="app">
      <Sidebar currentView={currentView} onNavigate={handleNavigate} />
      <main className="main-content">
        <div style={{ position: 'absolute', top: '1.5rem', right: '2rem', zIndex: 50 }}>
          <NotificationCenter notifications={mockNotifications} onNotificationClick={handleNotificationClick} />
        </div>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
