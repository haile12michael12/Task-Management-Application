import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, AlertTriangle, CheckCircle2, Info, Sparkles, CheckCheck, Trash2 } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'alert' | 'success' | 'info' | 'ai';
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Budget Alert: Dining & Restaurants',
    message: 'You have reached 88% of your monthly dining budget ($350 / $400).',
    timestamp: '2 hours ago',
    type: 'alert',
    read: false,
  },
  {
    id: '2',
    title: 'AI Insight Available',
    message: 'We detected potential savings of $45/mo by auditing your active recurring subscriptions.',
    timestamp: 'Yesterday',
    type: 'ai',
    read: false,
  },
  {
    id: '3',
    title: 'Savings Goal Milestone',
    message: 'Congratulations! You reached 70% of your Emergency Fund goal.',
    timestamp: '2 days ago',
    type: 'success',
    read: true,
  },
  {
    id: '4',
    title: 'Bank Statement Parsed',
    message: 'Successfully imported and categorized 42 transactions from Chase statement.',
    timestamp: '3 days ago',
    type: 'info',
    read: true,
  },
];

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [filter, setFilter] = useState<'all' | 'unread' | 'alerts'>('all');

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'alerts') return n.type === 'alert';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'success': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'ai': return <Sparkles className="h-5 w-5 text-purple-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <DashboardLayout 
      title="Notifications" 
      subtitle="Stay updated on budget limits, anomalies, and financial milestones" 
      showTopNavbar={true}
    >
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-4 rounded-xl border">
          <div className="flex items-center gap-2">
            <Button 
              variant={filter === 'all' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </Button>
            <Button 
              variant={filter === 'unread' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </Button>
            <Button 
              variant={filter === 'alerts' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => setFilter('alerts')}
            >
              Alerts
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0} className="gap-1.5 text-xs">
              <CheckCheck className="h-3.5 w-3.5" />
              Mark All Read
            </Button>
            <Button variant="ghost" size="sm" onClick={clearAll} disabled={notifications.length === 0} className="gap-1.5 text-xs text-destructive hover:text-destructive">
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <Card className="text-center p-12">
              <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
              <h3 className="font-semibold text-lg">No Notifications</h3>
              <p className="text-sm text-muted-foreground mt-1">You are all caught up! No notifications matching your filter.</p>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`transition-all hover:border-primary/40 ${!notification.read ? 'bg-primary/5 border-primary/20' : ''}`}
              >
                <CardContent className="p-4 flex items-start gap-4">
                  <div className="p-2.5 rounded-full bg-secondary shrink-0 mt-0.5">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        {notification.title}
                        {!notification.read && (
                          <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4">New</Badge>
                        )}
                      </h4>
                      <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{notification.message}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;

