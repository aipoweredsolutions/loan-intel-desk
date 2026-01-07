import { useState, useEffect } from 'react';
import { Bell, X, AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onNotificationClick?: (notification: Notification) => void;
}

export function NotificationCenter({ notifications, onNotificationClick }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localNotifications, setLocalNotifications] = useState(notifications);
  const [toast, setToast] = useState<Notification | null>(null);

  const unreadCount = localNotifications.filter(n => !n.read).length;

  useEffect(() => {
    // Simulate real-time notification
    const timer = setTimeout(() => {
      const newNotification: Notification = {
        id: 'live-' + Date.now(),
        type: 'warning',
        title: 'Intent Signal Detected',
        message: 'James Wilson is currently viewing loan products',
        timestamp: new Date().toISOString(),
        read: false,
        borrowerId: 'BRW-008'
      };
      setToast(newNotification);
      setLocalNotifications(prev => [newNotification, ...prev]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const markAsRead = (id: string) => {
    setLocalNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setLocalNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle size={18} style={{ color: '#ef4444' }} />;
      case 'success': return <CheckCircle size={18} style={{ color: '#22c55e' }} />;
      case 'warning': return <AlertTriangle size={18} style={{ color: '#f59e0b' }} />;
      default: return <Info size={18} style={{ color: '#3b82f6' }} />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, right: 20, background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: '0.75rem', padding: '1rem', width: 350, zIndex: 1000, boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          animation: 'slideIn 0.3s ease'
        }}>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {getIcon(toast.type)}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{toast.title}</div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>{toast.message}</div>
            </div>
            <button onClick={() => setToast(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={18} /></button>
          </div>
        </div>
      )}

      {/* Bell Icon */}
      <div style={{ position: 'relative' }}>
        <button onClick={() => setIsOpen(!isOpen)} style={{
          background: isOpen ? 'var(--primary)' : 'var(--bg-hover)', border: 'none', borderRadius: '0.5rem',
          padding: '0.625rem', cursor: 'pointer', color: 'var(--text-primary)', position: 'relative'
        }}>
          <Bell size={20} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -4, background: '#ef4444', color: 'white',
              fontSize: '0.7rem', fontWeight: 700, width: 18, height: 18, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>{unreadCount}</span>
          )}
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: '0.5rem', width: 380,
            background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '0.75rem',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)', zIndex: 100, overflow: 'hidden'
          }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4>Notifications</h4>
              {unreadCount > 0 && (
                <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: '#14b8a6', cursor: 'pointer', fontSize: '0.875rem' }}>
                  Mark all read
                </button>
              )}
            </div>
            <div style={{ maxHeight: 400, overflowY: 'auto' }}>
              {localNotifications.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>No notifications</div>
              ) : (
                localNotifications.map(notification => (
                  <div
                    key={notification.id}
                    onClick={() => { markAsRead(notification.id); onNotificationClick?.(notification); }}
                    className="clickable"
                    style={{
                      padding: '1rem', borderBottom: '1px solid var(--border)',
                      background: notification.read ? 'transparent' : 'rgba(20, 184, 166, 0.05)',
                      display: 'flex', gap: '0.75rem'
                    }}
                  >
                    {getIcon(notification.type)}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span style={{ fontWeight: notification.read ? 400 : 600 }}>{notification.title}</span>
                        <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{getTimeAgo(notification.timestamp)}</span>
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '0.25rem' }}>{notification.message}</div>
                    </div>
                    {!notification.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#14b8a6', flexShrink: 0, marginTop: 6 }} />}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
