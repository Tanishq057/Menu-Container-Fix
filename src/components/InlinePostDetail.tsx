import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { Post } from '@/lib/index';
import { formatCompactNumber, getRelativeTime } from '@/lib/index';
import { demoUsers } from '@/data/index';
import { UniversalPostActions } from './UniversalPostActions';
import { ReplyPermissionIndicator } from './ReplySettings';
import { useReplies, Reply } from '@/contexts/ReplyContext';
import { ReplyActions } from './ReplyActions';
import { ShareModal } from './ShareModal';
import { cn } from '@/lib/utils';

interface InlinePostDetailProps {
  post: Post;
  onBack: () => void;
  onLike: () => void;
  onRepost: () => void;
  onShare: () => void;
  onComment: (content: string) => void;
}

export function InlinePostDetail({ 
  post, 
  onBack, 
  onLike, 
  onRepost, 
  onShare, 
  onComment 
}: InlinePostDetailProps) {
  const { user } = useAuth();
  const { getRepliesForPost, addReply, getReplyCount } = useReplies();
  
  // Local state
  const [newReply, setNewReply] = useState('');
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  const [shareModal, setShareModal] = useState<{
    isOpen: boolean;
    reply?: Reply;
  }>({ isOpen: false });

  const author = demoUsers.find(u => u.id === post.userId);
  const replies = getRepliesForPost(post.id);
  const totalReplyCount = getReplyCount(post.id);
  
  // Debug logging
  console.log('🔍 InlinePostDetail Debug:', {
    postId: post.id,
    repliesCount: replies.length,
    totalReplyCount,
    replies: replies.map(r => ({ id: r.id, content: r.content.substring(0, 50), hasSubReplies: r.replies?.length || 0 }))
  });

  // Handle main reply submission
  const handleReplySubmit = () => {
    if (!newReply.trim()) return;

    const reply = addReply(post.id, newReply);
    if (reply) {
      setNewReply('');
      onComment(newReply);
      console.log('✅ Main reply submitted:', reply.id);
    }
  };

  // Handle nested reply submission from modal (X.com style)
  const handleNestedReplySubmit = (content: string, parentId: string) => {
    if (!content?.trim()) return;

    const reply = addReply(post.id, content, parentId);
    if (reply) {
      console.log('✅ Nested reply added:', reply.id, 'to parent:', parentId);
    }
  };
  
  // Handle inline reply submit (for the old inline system)
  const handleInlineReplySubmit = (parentId: string) => {
    const replyContent = replyTexts[parentId];
    if (!replyContent?.trim()) return;

    const reply = addReply(post.id, replyContent, parentId);
    if (reply) {
      // Clear reply input
      setReplyTexts(prev => {
        const newTexts = { ...prev };
        delete newTexts[parentId];
        return newTexts;
      });
      setReplyingTo(null);
      console.log('✅ Inline reply submitted:', reply.id);
    }
  };

  // Toggle reply expansion - X.com style: click on reply text to expand
  const toggleReplyExpansion = (replyId: string) => {
    setExpandedReplies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(replyId)) {
        newSet.delete(replyId);
      } else {
        newSet.add(replyId);
      }
      return newSet;
    });
  };

  // Handle reply actions
  const handleReplyToReply = (replyId: string) => {
    setReplyingTo(replyingTo === replyId ? null : replyId);
  };

  const handleShareReply = (reply: Reply) => {
    setShareModal({ isOpen: true, reply });
  };

  // Render a single reply
  const renderReply = (reply: Reply, level: number = 0) => {
    const replyAuthor = demoUsers.find(u => u.id === reply.userId);
    const isExpanded = expandedReplies.has(reply.id);
    const hasReplies = reply.replies && reply.replies.length > 0;
    const isAuthorReply = reply.userId === post.userId;
    const isReplying = replyingTo === reply.id;
    
    // Debug nested replies
    if (hasReplies) {
      console.log('🔍 Reply with sub-replies:', {
        replyId: reply.id,
        content: reply.content.substring(0, 30),
        subRepliesCount: reply.replies.length,
        isExpanded,
        level
      });
    }

    return (
      <div 
        key={reply.id} 
        className={cn(
          "py-3",
          level > 0 ? "ml-6 pl-4" : "border-b border-border/50"
        )}
      >
        <div className="flex gap-3">
          <Avatar className="w-10 h-10 flex-shrink-0">
            <AvatarImage src={replyAuthor?.avatar} />
            <AvatarFallback>{replyAuthor?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            {/* Reply Header */}
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-sm">{replyAuthor?.name || 'User'}</span>
              <span className="text-xs text-muted-foreground">@{replyAuthor?.username || 'user'}</span>
              {isAuthorReply && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  Author
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                {getRelativeTime(reply.timestamp)}
              </span>
            </div>
            
            {/* Reply Content - Clickable to expand nested replies OR start inline reply */}
            <div 
              className={cn(
                "text-sm text-foreground mb-2",
                hasReplies ? "cursor-pointer hover:bg-muted/30 rounded p-1 -m-1 transition-colors" : "cursor-pointer hover:bg-blue-500/10 rounded p-1 -m-1 transition-colors"
              )}
              onClick={() => {
                if (hasReplies) {
                  toggleReplyExpansion(reply.id);
                } else {
                  // Start inline reply if no sub-replies
                  setReplyingTo(replyingTo === reply.id ? null : reply.id);
                }
              }}
              title={hasReplies ? `Click to ${isExpanded ? 'hide' : 'show'} ${reply.replies.length} ${reply.replies.length === 1 ? 'reply' : 'replies'}` : 'Click to reply'}
            >
              {reply.content}
              {hasReplies && (
                <span className="text-xs text-muted-foreground ml-2">
                  • {reply.replies.length} {reply.replies.length === 1 ? 'reply' : 'replies'}
                </span>
              )}
            </div>
            
            {/* X.com Style Reply Actions */}
            <ReplyActions
              reply={reply}
              postId={post.id}
              onReplySubmit={handleNestedReplySubmit}
              size="sm"
            />
            
            {/* Inline Reply Input */}
            <AnimatePresence>
              {isReplying && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ 
                    opacity: 1, 
                    height: 'auto', 
                    y: 0,
                    transition: {
                      duration: 0.3,
                      ease: [0.4, 0.0, 0.2, 1],
                      height: { duration: 0.4 }
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    height: 0, 
                    y: -10,
                    transition: {
                      duration: 0.2,
                      ease: [0.4, 0.0, 1, 1]
                    }
                  }}
                  className="mt-3 space-y-2"
                >
                  <div className="flex gap-3 py-2">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-3">
                      <Textarea
                        value={replyTexts[reply.id] || ''}
                        onChange={(e) => setReplyTexts(prev => ({
                          ...prev,
                          [reply.id]: e.target.value
                        }))}
                        placeholder={`Replying to @${replyAuthor?.username || 'user'}`}
                        className="min-h-[80px] text-base resize-none border-none p-0 focus-visible:ring-0 bg-transparent"
                        autoFocus
                      />
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-muted-foreground">
                          Replying to @{replyAuthor?.username || 'user'}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setReplyingTo(null)}
                            className="h-8"
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleInlineReplySubmit(reply.id)}
                            disabled={!(replyTexts[reply.id] || '').trim()}
                            className="h-8"
                          >
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Nested Replies */}
            <AnimatePresence>
              {hasReplies && isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0, scale: 0.95 }}
                  animate={{ 
                    opacity: 1, 
                    height: 'auto', 
                    scale: 1,
                    transition: {
                      duration: 0.4,
                      ease: [0.4, 0.0, 0.2, 1],
                      height: { duration: 0.5 },
                      scale: { duration: 0.3, delay: 0.1 }
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    height: 0, 
                    scale: 0.95,
                    transition: {
                      duration: 0.3,
                      ease: [0.4, 0.0, 1, 1]
                    }
                  }}
                  className="mt-3 space-y-3"
                >
                  {reply.replies.map(nestedReply => renderReply(nestedReply, level + 1))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="w-full h-full overflow-y-auto bg-background"
    >
      <div className="max-w-2xl mx-auto">
        {/* Header - Single header only */}
        <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-semibold text-lg">Post</h1>
            </div>
          </div>
        </div>

        {/* Original Post */}
        <div className="p-6 border-b">
          <div className="flex gap-4">
            <Avatar className="w-12 h-12 flex-shrink-0">
              <AvatarImage src={author?.avatar} />
              <AvatarFallback>{author?.name?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold">{author?.name || 'User'}</span>
                <span className="text-muted-foreground">@{author?.username || 'user'}</span>
                {author?.isVerified && (
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground text-sm">
                  {getRelativeTime(post.timestamp)}
                </span>
              </div>
              
              <p className="text-lg mb-4 leading-relaxed">{post.content}</p>
              
              {post.media && (
                <img 
                  src={post.media} 
                  alt="Post media" 
                  className="rounded-xl max-w-full h-auto mb-4" 
                />
              )}
              
              {/* Reply Permission Indicator */}
              <div className="mb-4">
                <ReplyPermissionIndicator 
                  permission="everyone" // Default for demo
                  size="sm"
                />
              </div>
              
              {/* Post Stats */}
              <div className="flex items-center gap-6 py-3 text-sm text-muted-foreground border-y">
                <span>
                  <span className="font-semibold text-foreground">
                    {formatCompactNumber(totalReplyCount)}
                  </span> Replies
                </span>
                <span>
                  <span className="font-semibold text-foreground">
                    {formatCompactNumber(post.reposts || 0)}
                  </span> Reposts
                </span>
                <span>
                  <span className="font-semibold text-foreground">
                    {formatCompactNumber(post.likes)}
                  </span> Likes
                </span>
              </div>
              
              {/* Post Actions */}
              <div className="py-3">
                <UniversalPostActions 
                  post={post}
                  onComment={() => {
                    // Focus on reply input
                    const replyInput = document.querySelector('textarea[placeholder*="Post your reply"]') as HTMLTextAreaElement;
                    replyInput?.focus();
                  }}
                  size="lg"
                  variant="default"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Reply Input */}
        <div className="p-4 border-b">
          <div className="flex gap-3">
            <Avatar className="w-10 h-10 flex-shrink-0">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <Textarea
                value={newReply}
                onChange={(e) => setNewReply(e.target.value)}
                placeholder="Post your reply..."
                className="min-h-[80px] text-base resize-none border-none p-0 focus-visible:ring-0"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleReplySubmit}
                  disabled={!newReply.trim()}
                >
                  Reply
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Replies List */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
              }
            }
          }}
        >
          {replies.map((reply, index) => (
            <motion.div
              key={reply.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: {
                    duration: 0.4,
                    ease: [0.4, 0.0, 0.2, 1]
                  }
                }
              }}
            >
              {renderReply(reply)}
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {replies.length === 0 && (
          <div className="p-12 text-center text-muted-foreground">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg mb-2">No replies yet</p>
            <p className="text-sm">Be the first to reply!</p>
          </div>
        )}
      </div>

      {/* Share Modal for Replies */}
      {shareModal.reply && (
        <ShareModal
          isOpen={shareModal.isOpen}
          onClose={() => setShareModal({ isOpen: false })}
          post={{
            ...shareModal.reply,
            userId: shareModal.reply.userId,
            comments: shareModal.reply.replies?.length || 0,
            reposts: shareModal.reply.reposts,
            shares: shareModal.reply.shares || 0
          } as any}
        />
      )}
    </motion.div>
  );
}