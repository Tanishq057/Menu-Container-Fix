import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { 
  Search, 
  Settings, 
  Mail, 
  MoreHorizontal, 
  Send,
  Plus,
  ArrowLeft,
  Phone,
  Video,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
}

interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantUsername: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isOnline: boolean;
  isVerified: boolean;
}

export default function Messages() {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');

  // Mock data
  const conversations: Conversation[] = [
    {
      id: '1',
      participantId: 'sarah_ai',
      participantName: 'Sarah Chen',
      participantAvatar: '/api/placeholder/40/40',
      participantUsername: 'sarah_ai',
      lastMessage: 'Hey! How\'s the new AI model coming along?',
      lastMessageTime: new Date(Date.now() - 5 * 60 * 1000),
      unreadCount: 2,
      isOnline: true,
      isVerified: true
    },
    {
      id: '2',
      participantId: 'alex_dev',
      participantName: 'Alex Rivera',
      participantAvatar: '/api/placeholder/40/40',
      participantUsername: 'alex_dev',
      lastMessage: 'Thanks for sharing that research paper!',
      lastMessageTime: new Date(Date.now() - 30 * 60 * 1000),
      unreadCount: 0,
      isOnline: false,
      isVerified: false
    },
    {
      id: '3',
      participantId: 'neural_labs',
      participantName: 'Neural Labs',
      participantAvatar: '/api/placeholder/40/40',
      participantUsername: 'neural_labs',
      lastMessage: 'The collaboration proposal looks great!',
      lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      unreadCount: 1,
      isOnline: true,
      isVerified: true
    },
    {
      id: '4',
      participantId: 'ai_researcher',
      participantName: 'Dr. Emily Watson',
      participantAvatar: '/api/placeholder/40/40',
      participantUsername: 'ai_researcher',
      lastMessage: 'Looking forward to our meeting tomorrow',
      lastMessageTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
      unreadCount: 0,
      isOnline: false,
      isVerified: true
    }
  ];

  const messages: Message[] = [
    {
      id: '1',
      senderId: 'sarah_ai',
      senderName: 'Sarah Chen',
      senderAvatar: '/api/placeholder/40/40',
      content: 'Hey! How\'s the new AI model coming along?',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      isRead: true
    },
    {
      id: '2',
      senderId: user?.id || 'current_user',
      senderName: user?.username || 'You',
      senderAvatar: '/api/placeholder/40/40',
      content: 'It\'s going really well! Just finished training the latest version.',
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      isRead: true
    },
    {
      id: '3',
      senderId: 'sarah_ai',
      senderName: 'Sarah Chen',
      senderAvatar: '/api/placeholder/40/40',
      content: 'That\'s awesome! Can\'t wait to see the results. Are you planning to publish the findings?',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      isRead: false
    }
  ];

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  // Mobile view - show conversation list or chat view
  const isMobile = window.innerWidth < 768;

  if (isMobile && selectedConversation) {
    // Mobile Chat View
    return (
      <div className="h-screen bg-background flex flex-col">
        <SEO 
          title="Messages"
          description="Connect and communicate with the AI community. Send direct messages, collaborate on projects, and build professional relationships."
          keywords="messages, chat, communication, AI community, direct messages, collaboration"
          canonical={`${window.location.origin}/messages`}
        />
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedConversation(null)}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedConv?.participantAvatar} />
                  <AvatarFallback>{selectedConv?.participantName.charAt(0)}</AvatarFallback>
                </Avatar>
                {selectedConv?.isOnline && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                )}
              </div>
              
              <div>
                <div className="flex items-center gap-1">
                  <h2 className="font-semibold text-sm">{selectedConv?.participantName}</h2>
                  {selectedConv?.isVerified && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">@{selectedConv?.participantUsername}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Video className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Info className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => {
            const isCurrentUser = message.senderId === user?.id || message.senderId === 'current_user';
            
            return (
              <div
                key={message.id}
                className={`flex gap-3 ${isCurrentUser ? 'flex-row-reverse' : ''}`}
              >
                {!isCurrentUser && (
                  <Avatar className="w-8 h-8 flex-shrink-0">
                    <AvatarImage src={message.senderAvatar} />
                    <AvatarFallback>{message.senderName.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`max-w-[75%] ${isCurrentUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      isCurrentUser
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <span className="text-xs text-muted-foreground px-2">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-background">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Start a new message"
                className="pr-12 rounded-full border-muted-foreground/20 bg-muted/50"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 rounded-full"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mobile Conversations List or Desktop View
  return (
    <div className="h-screen bg-background">
      <SEO 
        title="Messages"
        description="Connect and communicate with the AI community. Send direct messages, collaborate on projects, and build professional relationships."
        keywords="messages, chat, communication, AI community, direct messages, collaboration"
        canonical={`${window.location.origin}/messages`}
      />
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold">Messages</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Search */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Direct Messages"
              className="pl-10 rounded-full bg-muted/50 border-muted-foreground/20"
            />
          </div>
        </div>
      </div>

      {/* Conversations List */}
      <div className="overflow-y-auto">
        {conversations
          .filter(conv => 
            conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            conv.participantUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
            conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((conversation) => (
            <motion.div
              key={conversation.id}
              whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedConversation(conversation.id)}
              className="flex items-center gap-3 p-4 border-b border-border/50 cursor-pointer hover:bg-accent/30 transition-colors"
            >
              <div className="relative">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={conversation.participantAvatar} />
                  <AvatarFallback>{conversation.participantName.charAt(0)}</AvatarFallback>
                </Avatar>
                {conversation.isOnline && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm truncate">{conversation.participantName}</h3>
                    {conversation.isVerified && (
                      <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-foreground text-xs">✓</span>
                      </div>
                    )}
                    <span className="text-xs text-muted-foreground">@{conversation.participantUsername}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {formatTime(conversation.lastMessageTime)}
                    </span>
                    {conversation.unreadCount > 0 && (
                      <Badge variant="default" className="h-5 min-w-[20px] text-xs rounded-full px-1.5">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground truncate">
                  {conversation.lastMessage}
                </p>
              </div>
            </motion.div>
          ))}
      </div>
      
      {/* Empty State */}
      {conversations.length === 0 && (
        <div className="flex flex-col items-center justify-center h-64 text-center px-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Welcome to your inbox!</h3>
          <p className="text-muted-foreground mb-4">
            Drop a line, share posts and more with private conversations between you and others on JD Chase.
          </p>
          <Button className="rounded-full">
            Write a message
          </Button>
        </div>
      )}
    </div>
  );
}