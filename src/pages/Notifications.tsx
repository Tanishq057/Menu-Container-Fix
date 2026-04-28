import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Heart, 
  MessageSquare, 
  Users, 
  Share2, 
  Award, 
  TrendingUp,
  Eye,
  Star,
  Zap,
  Filter,
  Check,
  X,
  Clock,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNotifications } from '@/components/NotificationSystem';

export default function Notifications() {
  const { notifications, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'mentions' | 'likes' | 'follows'>('all');
  const [showSettings, setShowSettings] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const filteredNotifications = notifications.filter(notification => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'unread') return !notification.isRead;
    if (selectedFilter === 'mentions') return notification.type === 'mention';
    if (selectedFilter === 'likes') return notification.type === 'like';
    if (selectedFilter === 'follows') return notification.type === 'follow';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type: string) => {
    const iconProps = { className: "w-5 h-5" };
    
    switch (type) {
      case 'like': return <Heart {...iconProps} className="w-5 h-5 text-red-500" />;
      case 'comment': return <MessageSquare {...iconProps} className="w-5 h-5 text-blue-500" />;
      case 'follow': return <Users {...iconProps} className="w-5 h-5 text-green-500" />;
      case 'share': return <Share2 {...iconProps} className="w-5 h-5 text-purple-500" />;
      case 'mention': return <MessageSquare {...iconProps} className="w-5 h-5 text-orange-500" />;
      case 'tool_featured': return <TrendingUp {...iconProps} className="w-5 h-5 text-yellow-500" />;
      case 'achievement': return <Award {...iconProps} className="w-5 h-5 text-gold-500" />;
      case 'system': return <Zap {...iconProps} className="w-5 h-5 text-primary" />;
      default: return <Bell {...iconProps} />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const notificationStats = {
    total: notifications.length,
    unread: unreadCount,
    likes: notifications.filter(n => n.type === 'like').length,
    comments: notifications.filter(n => n.type === 'comment').length,
    follows: notifications.filter(n => n.type === 'follow').length,
    shares: notifications.filter(n => n.type === 'share').length
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Notifications</h1>
                <p className="text-muted-foreground">
                  {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
        
        {/* Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-md">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h3 className="text-lg font-semibold">Notification Settings</h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowSettings(false)}
                  className="p-2"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Notification Toggle */}
                <div className="space-y-4">
                  <h4 className="font-medium">Notifications</h4>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium">
                        {notificationsEnabled ? 'Turn off notifications' : 'Turn on notifications'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {notificationsEnabled 
                          ? 'Stop receiving all notifications' 
                          : 'Start receiving notifications again'
                        }
                      </p>
                    </div>
                    <Button
                      variant={notificationsEnabled ? 'destructive' : 'default'}
                      size="sm"
                      onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    >
                      {notificationsEnabled ? 'Turn Off' : 'Turn On'}
                    </Button>
                  </div>
                </div>
                
                {/* Filters */}
                <div className="space-y-4">
                  <h4 className="font-medium">Filters</h4>
                  <div className="space-y-3">
                    {[
                      { key: 'all', label: 'All Notifications', count: notificationStats.total },
                      { key: 'unread', label: 'Unread Only', count: notificationStats.unread },
                      { key: 'likes', label: 'Likes', count: notificationStats.likes },
                      { key: 'follows', label: 'Follows', count: notificationStats.follows }
                    ].map((filter) => (
                      <div 
                        key={filter.key}
                        className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedFilter === filter.key 
                            ? 'bg-primary/10 border border-primary/20' 
                            : 'bg-muted/30 hover:bg-muted/50'
                        }`}
                        onClick={() => {
                          setSelectedFilter(filter.key as any);
                          setShowSettings(false);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 ${
                            selectedFilter === filter.key 
                              ? 'bg-primary border-primary' 
                              : 'border-muted-foreground'
                          }`}>
                            {selectedFilter === filter.key && (
                              <div className="w-full h-full rounded-full bg-white scale-50" />
                            )}
                          </div>
                          <span className="font-medium">{filter.label}</span>
                        </div>
                        {filter.count > 0 && (
                          <Badge variant="secondary" className="text-xs">
                            {filter.count}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Mark All Read */}
                {unreadCount > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Actions</h4>
                    <Button 
                      onClick={() => {
                        markAllAsRead();
                        setShowSettings(false);
                      }} 
                      variant="outline" 
                      className="w-full gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Mark all as read ({unreadCount})
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            {notifications.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAll}>
                Clear all
              </Button>
            )}
          </div>
          <div>
            {filteredNotifications.length === 0 ? (
              <div className="p-12 text-center">
                <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                <p className="text-muted-foreground">
                  {selectedFilter === 'all' 
                    ? "You're all caught up! No new notifications."
                    : `No ${selectedFilter} notifications found.`
                  }
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredNotifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-6 hover:bg-muted/30 transition-colors cursor-pointer group ${
                      !notification.isRead ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                    }`}
                    onClick={() => {
                      markAsRead(notification.id);
                      if (notification.actionUrl) {
                        window.location.href = notification.actionUrl;
                      }
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {notification.avatar ? (
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={notification.avatar} />
                            <AvatarFallback>{notification.userName?.[0]}</AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                            {getNotificationIcon(notification.type)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{notification.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <div className="flex items-center gap-3 mt-3">
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTime(notification.timestamp)}
                              </span>
                              <Badge 
                                variant="outline" 
                                className="text-xs capitalize"
                              >
                                {notification.type.replace('_', ' ')}
                              </Badge>
                              {!notification.isRead && (
                                <Badge variant="default" className="text-xs">
                                  New
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 ml-4">
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-primary rounded-full" />
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeNotification(notification.id);
                              }}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>


      </div>
    </div>
  );
}