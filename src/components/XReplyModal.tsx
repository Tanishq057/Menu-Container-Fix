import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Image, Smile, BarChart3, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { Post } from '@/lib/index';
import { formatCompactNumber, getRelativeTime } from '@/lib/index';
import { demoUsers } from '@/data/index';
import { ReplyPermissionIndicator } from './ReplySettings';
import { cn } from '@/lib/utils';

interface XReplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  onReplySubmit: (content: string) => void;
}

export function XReplyModal({ isOpen, onClose, post, onReplySubmit }: XReplyModalProps) {
  const { user } = useAuth();
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const author = demoUsers.find(u => u.id === post.userId);
  const characterLimit = 280;
  const remainingChars = characterLimit - replyContent.length;
  const isOverLimit = remainingChars < 0;
  const isNearLimit = remainingChars <= 20 && remainingChars >= 0;

  const handleSubmit = async () => {
    if (!replyContent.trim() || isOverLimit || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onReplySubmit(replyContent);
      setReplyContent('');
      onClose();
    } catch (error) {
      console.error('Error submitting reply:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-16 px-2 sm:px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50"
          onClick={onClose}
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: {
              duration: 0.2,
              ease: [0.4, 0.0, 0.2, 1]
            }
          }}
          exit={{ 
            opacity: 0, 
            scale: 0.95, 
            y: -20,
            transition: {
              duration: 0.15,
              ease: [0.4, 0.0, 1, 1]
            }
          }}
          className="relative w-full max-w-xl bg-background rounded-2xl shadow-2xl border border-border overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 hover:bg-muted"
            >
              <X className="w-4 h-4" />
            </Button>
            <h2 className="font-semibold text-lg">Reply</h2>
            <div className="w-8" /> {/* Spacer for centering */}
          </div>

          {/* Original Post */}
          <div className="p-4 border-b border-border/50">
            <div className="flex gap-3">
              <Avatar className="w-10 h-10 flex-shrink-0">
                <AvatarImage src={author?.avatar} />
                <AvatarFallback>{author?.name?.[0] || 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm">{author?.name || 'User'}</span>
                  <span className="text-xs text-muted-foreground">@{author?.username || 'user'}</span>
                  {author?.isVerified && (
                    <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    {getRelativeTime(post.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-foreground mb-2 leading-relaxed">{post.content}</p>
                
                {post.media && (
                  <img 
                    src={post.media} 
                    alt="Post media" 
                    className="rounded-lg max-w-full h-auto mb-2" 
                  />
                )}
                
                <div className="text-xs text-muted-foreground">
                  Replying to <span className="text-primary">@{author?.username || 'user'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reply Input */}
          <div className="p-4">
            <div className="flex gap-3">
              <Avatar className="w-10 h-10 flex-shrink-0">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-4">
                <Textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Post your reply"
                  className="min-h-[120px] text-lg resize-none border-none p-0 focus-visible:ring-0 bg-transparent placeholder:text-muted-foreground/60"
                  autoFocus
                  onKeyDown={handleKeyDown}
                />
                
                {/* Reply Permission Indicator */}
                <div className="flex items-center justify-between">
                  <ReplyPermissionIndicator 
                    permission="everyone" 
                    size="sm"
                    showText={true}
                  />
                  
                  {/* Toolbar */}
                  <div className="flex items-center gap-1">
                    {/* Media Upload */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                      title="Add photos or videos"
                    >
                      <Image className="w-4 h-4" />
                    </Button>
                    
                    {/* Poll */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                      title="Add a poll"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                    
                    {/* Emoji */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                      title="Add emoji"
                    >
                      <Smile className="w-4 h-4" />
                    </Button>
                    
                    {/* Schedule */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                      title="Schedule"
                    >
                      <Calendar className="w-4 h-4" />
                    </Button>
                    
                    {/* Location */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                      title="Add location"
                    >
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Character Count and Reply Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {replyContent.length > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="relative w-6 h-6">
                          <svg className="w-6 h-6 transform -rotate-90" viewBox="0 0 24 24">
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="2"
                              fill="none"
                              className="text-muted-foreground/20"
                            />
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="2"
                              fill="none"
                              strokeDasharray={`${2 * Math.PI * 10}`}
                              strokeDashoffset={`${2 * Math.PI * 10 * (1 - Math.min(replyContent.length / characterLimit, 1))}`}
                              className={cn(
                                "transition-all duration-200",
                                isOverLimit ? "text-red-500" : isNearLimit ? "text-yellow-500" : "text-primary"
                              )}
                            />
                          </svg>
                        </div>
                        {(isNearLimit || isOverLimit) && (
                          <span className={cn(
                            "text-xs font-medium",
                            isOverLimit ? "text-red-500" : "text-yellow-600"
                          )}>
                            {remainingChars}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <Button
                    onClick={handleSubmit}
                    disabled={!replyContent.trim() || isOverLimit || isSubmitting}
                    className="rounded-full px-6 font-semibold min-w-[80px]"
                  >
                    {isSubmitting ? 'Replying...' : 'Reply'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}