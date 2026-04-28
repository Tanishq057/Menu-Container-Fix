import React, { createContext, useContext, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { demoUsers } from '@/data/index';
import { usePostDistribution } from './PostDistributionContext';

export interface Reply {
  id: string;
  postId: string;
  parentReplyId?: string;
  userId: string;
  content: string;
  timestamp: string;
  likes: number;
  reposts: number;
  shares: number;
  replies: Reply[];
  isHidden: boolean;
  hiddenBy?: string;
  mentionedUsers: string[];
}

interface ReplyContextType {
  // Get replies for a post
  getRepliesForPost: (postId: string) => Reply[];
  
  // Add a new reply
  addReply: (postId: string, content: string, parentReplyId?: string, mentionedUsers?: string[]) => Reply | null;
  
  // Toggle reply like
  toggleReplyLike: (postId: string, replyId: string) => void;
  
  // Toggle reply repost
  toggleReplyRepost: (postId: string, replyId: string) => void;
  
  // Hide a reply (post author only)
  hideReply: (postId: string, replyId: string) => boolean;
  
  // Get reply count for a post
  getReplyCount: (postId: string) => number;
  
  // Check if user liked a reply
  isReplyLiked: (replyId: string) => boolean;
  
  // Check if user reposted a reply
  isReplyReposted: (replyId: string) => boolean;
}

const ReplyContext = createContext<ReplyContextType | undefined>(undefined);

export function ReplyProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { updatePost } = usePostDistribution();
  
  // Store all replies by post ID
  const [postReplies, setPostReplies] = useState<Record<string, Reply[]>>({});
  
  // Store user interactions
  const [likedReplies, setLikedReplies] = useState<Set<string>>(new Set());
  const [repostedReplies, setRepostedReplies] = useState<Set<string>>(new Set());

  // Initialize mock data for demo
  React.useEffect(() => {
    // Add some mock replies for demo posts
    const mockReplies: Record<string, Reply[]> = {
      'p1': [
        {
          id: 'reply-p1-1',
          postId: 'p1',
          userId: 'u2',
          content: 'Great insights! This really resonates with my experience in the field.',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          likes: 12,
          reposts: 2,
          shares: 1,
          replies: [
            {
              id: 'reply-p1-1-1',
              postId: 'p1',
              parentReplyId: 'reply-p1-1',
              userId: 'u1', // Post author
              content: 'Thanks! What specific aspects resonated most?',
              timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
              likes: 8,
              reposts: 1,
              shares: 0,
              replies: [],
              isHidden: false,
              mentionedUsers: ['marcus']
            },
            {
              id: 'reply-p1-1-2',
              postId: 'p1',
              parentReplyId: 'reply-p1-1',
              userId: 'u3',
              content: 'I agree! The part about AI integration was particularly insightful.',
              timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
              likes: 5,
              reposts: 0,
              shares: 0,
              replies: [],
              isHidden: false,
              mentionedUsers: []
            }
          ],
          isHidden: false,
          mentionedUsers: []
        },
        {
          id: 'reply-p1-2',
          postId: 'p1',
          userId: 'u4',
          content: 'This is exactly what we need in the industry right now. Looking forward to more content like this!',
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          likes: 18,
          reposts: 4,
          shares: 2,
          replies: [
            {
              id: 'reply-p1-2-1',
              postId: 'p1',
              parentReplyId: 'reply-p1-2',
              userId: 'u1', // Post author
              content: 'Thank you! I have more content planned on this topic.',
              timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
              likes: 6,
              reposts: 0,
              shares: 0,
              replies: [],
              isHidden: false,
              mentionedUsers: []
            }
          ],
          isHidden: false,
          mentionedUsers: []
        },
        {
          id: 'reply-p1-3',
          postId: 'p1',
          userId: 'u5',
          content: 'Could you elaborate on the implementation details?',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          likes: 7,
          reposts: 1,
          shares: 0,
          replies: [],
          isHidden: false,
          mentionedUsers: []
        }
      ]
    };
    
    setPostReplies(mockReplies);
  }, []);

  // Get replies for a post with smart sorting
  const getRepliesForPost = useCallback((postId: string): Reply[] => {
    const replies = postReplies[postId] || [];
    
    // Sort replies: author first, then by engagement, then by time
    return replies
      .filter(reply => !reply.isHidden)
      .sort((a, b) => {
        // Get post author ID (assuming it's the first character of postId for demo)
        const postAuthorId = postId.startsWith('p') ? 'u1' : postId.split('-')[0];
        
        // Author replies first
        if (a.userId === postAuthorId && b.userId !== postAuthorId) return -1;
        if (b.userId === postAuthorId && a.userId !== postAuthorId) return 1;
        
        // Then by engagement
        const aEngagement = a.likes + a.reposts;
        const bEngagement = b.likes + b.reposts;
        if (aEngagement !== bEngagement) return bEngagement - aEngagement;
        
        // Finally by time (newest first)
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      })
      .map(reply => ({
        ...reply,
        replies: reply.replies
          .filter(r => !r.isHidden)
          .sort((a, b) => {
            // Same sorting for nested replies
            const postAuthorId = postId.startsWith('p') ? 'u1' : postId.split('-')[0];
            if (a.userId === postAuthorId && b.userId !== postAuthorId) return -1;
            if (b.userId === postAuthorId && a.userId !== postAuthorId) return 1;
            return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
          })
      }));
  }, [postReplies]);

  // Add a new reply
  const addReply = useCallback((
    postId: string, 
    content: string, 
    parentReplyId?: string,
    mentionedUsers: string[] = []
  ): Reply | null => {
    if (!user || !content.trim()) return null;

    const newReply: Reply = {
      id: `reply-${postId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      postId,
      parentReplyId,
      userId: user.id || 'current_user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
      likes: 0,
      reposts: 0,
      shares: 0,
      replies: [],
      isHidden: false,
      mentionedUsers
    };

    setPostReplies(prev => {
      const currentReplies = prev[postId] || [];
      
      if (parentReplyId) {
        // Add to nested reply
        const addToNestedReply = (replies: Reply[]): Reply[] => {
          return replies.map(reply => {
            if (reply.id === parentReplyId) {
              return {
                ...reply,
                replies: [...reply.replies, newReply]
              };
            }
            if (reply.replies.length > 0) {
              return {
                ...reply,
                replies: addToNestedReply(reply.replies)
              };
            }
            return reply;
          });
        };
        
        return {
          ...prev,
          [postId]: addToNestedReply(currentReplies)
        };
      } else {
        // Add to top-level replies
        return {
          ...prev,
          [postId]: [newReply, ...currentReplies]
        };
      }
    });

    // Trigger notification for post author (if not replying to own post)
    const postAuthorId = postId.startsWith('p') ? 'u1' : postId.split('-')[0]; // Demo logic
    if (postAuthorId !== (user.id || 'current_user')) {
      const currentUserData = demoUsers.find(u => u.id === (user.id || 'current_user'));
      // In a real app, you would use a notification service here
      console.log('🔔 Would notify', postAuthorId, 'about reply from', currentUserData?.name);
    }

    console.log('✅ Reply added:', newReply.id, 'to post:', postId);
    return newReply;
  }, [user]);

  // Note: Post comment count sync moved after getReplyCount definition

  // Toggle reply like
  const toggleReplyLike = useCallback((postId: string, replyId: string) => {
    const wasLiked = likedReplies.has(replyId);
    
    setLikedReplies(prev => {
      const newSet = new Set(prev);
      if (wasLiked) {
        newSet.delete(replyId);
      } else {
        newSet.add(replyId);
      }
      return newSet;
    });

    // Update reply likes count
    setPostReplies(prev => {
      const updateReplyLikes = (replies: Reply[]): Reply[] => {
        return replies.map(reply => {
          if (reply.id === replyId) {
            return {
              ...reply,
              likes: wasLiked ? Math.max(0, reply.likes - 1) : reply.likes + 1
            };
          }
          if (reply.replies.length > 0) {
            return {
              ...reply,
              replies: updateReplyLikes(reply.replies)
            };
          }
          return reply;
        });
      };

      return {
        ...prev,
        [postId]: updateReplyLikes(prev[postId] || [])
      };
    });

    console.log(wasLiked ? '💔 Unliked reply:' : '❤️ Liked reply:', replyId);
  }, [likedReplies]);

  // Toggle reply repost
  const toggleReplyRepost = useCallback((postId: string, replyId: string) => {
    const wasReposted = repostedReplies.has(replyId);
    
    setRepostedReplies(prev => {
      const newSet = new Set(prev);
      if (wasReposted) {
        newSet.delete(replyId);
      } else {
        newSet.add(replyId);
      }
      return newSet;
    });

    // Update reply reposts count
    setPostReplies(prev => {
      const updateReplyReposts = (replies: Reply[]): Reply[] => {
        return replies.map(reply => {
          if (reply.id === replyId) {
            return {
              ...reply,
              reposts: wasReposted ? Math.max(0, reply.reposts - 1) : reply.reposts + 1
            };
          }
          if (reply.replies.length > 0) {
            return {
              ...reply,
              replies: updateReplyReposts(reply.replies)
            };
          }
          return reply;
        });
      };

      return {
        ...prev,
        [postId]: updateReplyReposts(prev[postId] || [])
      };
    });

    console.log(wasReposted ? '🔄 Unreposted reply:' : '🔄 Reposted reply:', replyId);
  }, [repostedReplies]);

  // Hide a reply
  const hideReply = useCallback((postId: string, replyId: string): boolean => {
    if (!user) return false;

    setPostReplies(prev => {
      const hideInReplies = (replies: Reply[]): Reply[] => {
        return replies.map(reply => {
          if (reply.id === replyId) {
            return { ...reply, isHidden: true, hiddenBy: user.id };
          }
          if (reply.replies.length > 0) {
            return { ...reply, replies: hideInReplies(reply.replies) };
          }
          return reply;
        });
      };

      return {
        ...prev,
        [postId]: hideInReplies(prev[postId] || [])
      };
    });

    console.log('🙈 Hidden reply:', replyId);
    return true;
  }, [user]);

  // Get total reply count for a post
  const getReplyCount = useCallback((postId: string): number => {
    const replies = postReplies[postId] || [];
    
    const countReplies = (replyList: Reply[]): number => {
      return replyList.reduce((count, reply) => {
        if (reply.isHidden) return count;
        return count + 1 + countReplies(reply.replies);
      }, 0);
    };
    
    return countReplies(replies);
  }, [postReplies]);

  // Update post comment counts when replies change
  React.useEffect(() => {
    Object.keys(postReplies).forEach(postId => {
      const replyCount = getReplyCount(postId);
      updatePost(postId, { comments: replyCount });
    });
  }, [postReplies, getReplyCount, updatePost]);

  // Check if user liked a reply
  const isReplyLiked = useCallback((replyId: string): boolean => {
    return likedReplies.has(replyId);
  }, [likedReplies]);

  // Check if user reposted a reply
  const isReplyReposted = useCallback((replyId: string): boolean => {
    return repostedReplies.has(replyId);
  }, [repostedReplies]);

  const value: ReplyContextType = {
    getRepliesForPost,
    addReply,
    toggleReplyLike,
    toggleReplyRepost,
    hideReply,
    getReplyCount,
    isReplyLiked,
    isReplyReposted
  };

  return (
    <ReplyContext.Provider value={value}>
      {children}
    </ReplyContext.Provider>
  );
}

export function useReplies(): ReplyContextType {
  const context = useContext(ReplyContext);
  if (context === undefined) {
    throw new Error('useReplies must be used within a ReplyProvider');
  }
  return context;
}