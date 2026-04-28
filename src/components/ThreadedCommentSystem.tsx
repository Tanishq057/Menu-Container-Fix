import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Heart, 
  Repeat2, 
  Share, 
  Bookmark,
  MoreHorizontal,
  Reply,
  ChevronDown,
  ChevronUp,
  Plus,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Post, User, getRelativeTime } from '@/lib/index';
import { useAuth } from '@/hooks/useAuth';
import { useUserInteractions } from '@/contexts/UserInteractionsContext';
import { usePostDistribution } from '@/contexts/PostDistributionContext';
import { demoUsers } from '@/data/index';

interface Comment extends Post {
  replies?: Comment[];
  isExpanded?: boolean;
}

interface ThreadedCommentSystemProps {
  post: Post;
  onClose?: () => void;
  isModal?: boolean;
}

export function ThreadedCommentSystem({ post, onClose, isModal = false }: ThreadedCommentSystemProps) {
  const { user: currentUser } = useAuth();
  const { addPost } = usePostDistribution();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set()); // Comments with expanded replies
  const [inlineReplyInputs, setInlineReplyInputs] = useState<Set<string>>(new Set()); // Comments with open reply inputs
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Get post author
  const author = demoUsers.find(u => u.id === post.userId);

  // Load comments for this post
  useEffect(() => {
    // Mock comments data - in real app, fetch from API
    const mockComments: Comment[] = [
      {
        id: `comment-${post.id}-1`,
        userId: 'u2',
        content: 'Great insights! This really resonates with my experience in the field.',
        media: undefined,
        likes: 12,
        comments: 3,
        shares: 1,
        reposts: 0,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        isComment: true,
        parentPostId: post.id,
        replyLevel: 0,
        replies: [
          {
            id: `reply-${post.id}-1-1`,
            userId: post.userId, // Author's reply - should be on top
            content: 'Thanks! I appreciate your feedback. What specific aspects resonated most with you?',
            media: undefined,
            likes: 8,
            comments: 1,
            shares: 0,
            reposts: 0,
            timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
            isComment: true,
            parentPostId: post.id,
            parentCommentId: `comment-${post.id}-1`,
            replyLevel: 1
          },
          {
            id: `reply-${post.id}-1-2`,
            userId: 'u3',
            content: 'The part about scalability challenges was spot on!',
            media: undefined,
            likes: 5,
            comments: 0,
            shares: 0,
            reposts: 0,
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
            isComment: true,
            parentPostId: post.id,
            parentCommentId: `comment-${post.id}-1`,
            replyLevel: 1
          }
        ]
      },
      {
        id: `comment-${post.id}-2`,
        userId: 'u4',
        content: 'Interesting perspective. Have you considered the implications for smaller teams?',
        media: undefined,
        likes: 7,
        comments: 0,
        shares: 0,
        reposts: 0,
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        isComment: true,
        parentPostId: post.id,
        replyLevel: 0
      }
    ];

    // Sort comments: author's comments first, then by timestamp
    const sortedComments = mockComments.map(comment => ({
      ...comment,
      replies: comment.replies ? sortReplies(comment.replies, post.userId) : []
    }));

    setComments(sortedComments);
  }, [post.id, post.userId]);

  // Sort replies with author's replies first
  const sortReplies = (replies: Comment[], authorId: string): Comment[] => {
    return replies.sort((a, b) => {
      // Author's replies always come first
      if (a.userId === authorId && b.userId !== authorId) return -1;
      if (b.userId === authorId && a.userId !== authorId) return 1;
      // Then sort by timestamp
      return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    });
  };

  // Handle new comment submission
  const handleCommentSubmit = () => {
    if (!newComment.trim() || !currentUser) return;

    const comment: Comment = {
      id: `comment-${post.id}-${Date.now()}`,
      userId: currentUser.id || 'current_user',
      content: newComment,
      likes: 0,
      comments: 0,
      shares: 0,
      reposts: 0,
      timestamp: new Date().toISOString(),
      isComment: true,
      parentPostId: post.id,
      replyLevel: 0,
      replies: []
    };

    setComments(prev => {
      const newComments = [comment, ...prev];
      // Sort to put author's comments first
      return newComments.sort((a, b) => {
        if (a.userId === post.userId && b.userId !== post.userId) return -1;
        if (b.userId === post.userId && a.userId !== post.userId) return 1;
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      });
    });

    setNewComment('');
  };

  // Handle reply submission
  const handleReplySubmit = (parentCommentId: string, replyContent?: string) => {
    const content = replyContent || replyText;
    if (!content.trim() || !currentUser) return;

    const reply: Comment = {
      id: `reply-${parentCommentId}-${Date.now()}`,
      userId: currentUser.id || 'current_user',
      content: content,
      likes: 0,
      comments: 0,
      shares: 0,
      reposts: 0,
      timestamp: new Date().toISOString(),
      isComment: true,
      parentPostId: post.id,
      parentCommentId,
      replyLevel: 1
    };

    setComments(prev => prev.map(comment => {
      if (comment.id === parentCommentId) {
        const newReplies = [...(comment.replies || []), reply];
        return {
          ...comment,
          replies: sortReplies(newReplies, post.userId),
          comments: comment.comments + 1
        };
      }
      return comment;
    }));

    setReplyText('');
    setReplyingTo(null);
  };

  // Toggle comment expansion
  const toggleCommentExpansion = (commentId: string) => {
    setExpandedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };
  
  // Toggle inline reply input
  const toggleInlineReply = (commentId: string) => {
    setInlineReplyInputs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
        // Clear the reply text for this comment
        setReplyTexts(prevTexts => {
          const newTexts = { ...prevTexts };
          delete newTexts[commentId];
          return newTexts;
        });
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };
  
  // Update reply text for specific comment
  const updateReplyText = (commentId: string, text: string) => {
    setReplyTexts(prev => ({
      ...prev,
      [commentId]: text
    }));
  };

  // Render a single comment with replies
  const renderComment = (comment: Comment, level: number = 0) => {
    const commentAuthor = demoUsers.find(u => u.id === comment.userId);
    const isExpanded = expandedComments.has(comment.id);
    const hasReplies = comment.replies && comment.replies.length > 0;
    const isAuthorComment = comment.userId === post.userId;

    return (
      <motion.div
        key={comment.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`border-l-2 ${level > 0 ? 'ml-8 pl-4' : 'pl-4'} ${
          isAuthorComment ? 'border-primary/30 bg-primary/5' : 'border-border/30'
        } py-3`}
      >
        <div className="flex gap-3">
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarImage src={commentAuthor?.avatar} />
            <AvatarFallback>{commentAuthor?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-sm">{commentAuthor?.name || 'User'}</span>
              <span className="text-xs text-muted-foreground">@{commentAuthor?.username || 'user'}</span>
              {isAuthorComment && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  Author
                </Badge>
              )}
              <span className="text-xs text-muted-foreground">
                {getRelativeTime(comment.timestamp)}
              </span>
            </div>
            
            <p 
              className="text-sm text-foreground mb-2 cursor-pointer hover:bg-muted/50 rounded p-1 -m-1 transition-colors"
              onClick={() => {
                // TODO: Open thread view for this specific comment
                console.log('Open thread view for comment:', comment.id);
              }}
              title="Click to view thread"
            >
              {comment.content}
            </p>
            
            {/* Comment Actions */}
            <div className="flex items-center gap-4 text-muted-foreground">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 hover:text-blue-500"
                onClick={() => toggleInlineReply(comment.id)}
              >
                <Reply className="w-3 h-3 mr-1" />
                <span className="text-xs">Reply</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="h-6 px-2 hover:text-red-500">
                <Heart className="w-3 h-3 mr-1" />
                <span className="text-xs">{comment.likes}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="h-6 px-2 hover:text-green-500">
                <Repeat2 className="w-3 h-3 mr-1" />
                <span className="text-xs">{comment.reposts}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="h-6 px-2 hover:text-blue-500">
                <Share className="w-3 h-3" />
              </Button>
              
              {hasReplies && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 hover:text-primary"
                  onClick={() => toggleCommentExpansion(comment.id)}
                >
                  {isExpanded ? (
                    <ChevronUp className="w-3 h-3 mr-1" />
                  ) : (
                    <ChevronDown className="w-3 h-3 mr-1" />
                  )}
                  <span className="text-xs">
                    {comment.replies?.length} {comment.replies?.length === 1 ? 'reply' : 'replies'}
                  </span>
                </Button>
              )}
            </div>
            
            {/* Reply Input */}
            {inlineReplyInputs.has(comment.id) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 space-y-2"
              >
                <Textarea
                  value={replyTexts[comment.id] || ''}
                  onChange={(e) => updateReplyText(comment.id, e.target.value)}
                  placeholder={`Reply to ${commentAuthor?.name}...`}
                  className="min-h-[60px] text-sm"
                  autoFocus
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      const replyContent = replyTexts[comment.id] || '';
                      if (replyContent.trim()) {
                        handleReplySubmit(comment.id, replyContent);
                        toggleInlineReply(comment.id); // Close the reply input
                      }
                    }}
                    disabled={!(replyTexts[comment.id] || '').trim()}
                  >
                    Reply
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleInlineReply(comment.id)}
                  >
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Nested Replies */}
        {hasReplies && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2"
          >
            {comment.replies?.map(reply => renderComment(reply, level + 1))}
          </motion.div>
        )}
      </motion.div>
    );
  };

  const containerClass = isModal 
    ? "max-h-[70vh] overflow-y-auto" 
    : "max-h-screen overflow-y-auto";

  return (
    <div className={`bg-background border rounded-lg ${containerClass}`}>
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={author?.avatar} />
            <AvatarFallback>{author?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{author?.name || 'User'}</h3>
            <p className="text-sm text-muted-foreground">
              {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </p>
          </div>
        </div>
        {isModal && onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Original Post */}
      <div className="p-4 border-b">
        <div className="flex gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={author?.avatar} />
            <AvatarFallback>{author?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-medium">{author?.name || 'User'}</span>
              <span className="text-sm text-muted-foreground">@{author?.username || 'user'}</span>
              <span className="text-sm text-muted-foreground">
                {getRelativeTime(post.timestamp)}
              </span>
            </div>
            <p className="text-foreground mb-3">{post.content}</p>
            {post.media && (
              <img 
                src={post.media} 
                alt="Post media" 
                className="rounded-lg max-w-full h-auto mb-3" 
              />
            )}
          </div>
        </div>
      </div>

      {/* New Comment Input */}
      <div className="p-4 border-b">
        <div className="flex gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={currentUser?.avatar} />
            <AvatarFallback>{currentUser?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <Textarea
              ref={textareaRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Post your reply..."
              className="min-h-[80px] resize-none"
            />
            <div className="flex justify-end">
              <Button
                onClick={handleCommentSubmit}
                disabled={!newComment.trim()}
                size="sm"
              >
                Reply
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="divide-y">
        {comments.map(comment => renderComment(comment))}
      </div>

      {comments.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No comments yet. Be the first to reply!</p>
        </div>
      )}
    </div>
  );
}