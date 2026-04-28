import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useUserInteractions } from '@/contexts/UserInteractionsContext';
import { Post } from '@/lib/index';

interface UniversalPostInteraction {
  postId: string;
  isLiked: boolean;
  isReposted: boolean;
  isSaved: boolean;
  likesCount: number;
  repostsCount: number;
  sharesCount: number;
  repliesCount: number;
}

interface UniversalPostActionsContextType {
  // Get interaction state for a post
  getPostInteraction: (postId: string) => UniversalPostInteraction;
  
  // Toggle actions
  toggleLike: (postId: string, currentCount: number) => void;
  toggleRepost: (postId: string, currentCount: number) => void;
  toggleSave: (postId: string) => void;
  
  // Update counts
  updateReplyCount: (postId: string, count: number) => void;
  updateShareCount: (postId: string, count: number) => void;
  
  // Check states
  isPostLiked: (postId: string) => boolean;
  isPostReposted: (postId: string) => boolean;
  isPostSaved: (postId: string) => boolean;
}

const UniversalPostActionsContext = createContext<UniversalPostActionsContextType | undefined>(undefined);

export function UniversalPostActionsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const {
    isPostLiked: userInteractionsIsLiked,
    isPostSaved: userInteractionsIsSaved,
    isPostReposted: userInteractionsIsReposted,
    likePost,
    unlikePost,
    savePost,
    unsavePost,
    repostPost,
    unrepostPost
  } = useUserInteractions();
  
  // Store post counts and additional data
  const [postCounts, setPostCounts] = useState<Record<string, {
    likesCount: number;
    repostsCount: number;
    sharesCount: number;
    repliesCount: number;
  }>>({});
  
  // Initialize with demo data
  useEffect(() => {
    const demoCounts = {
      'p1': {
        likesCount: 1240,
        repostsCount: 156,
        sharesCount: 230,
        repliesCount: 84
      },
      'p2': {
        likesCount: 4500,
        repostsCount: 890,
        sharesCount: 1200,
        repliesCount: 120
      },
      'p3': {
        likesCount: 892,
        repostsCount: 45,
        sharesCount: 67,
        repliesCount: 23
      },
      'p4': {
        likesCount: 2100,
        repostsCount: 340,
        sharesCount: 180,
        repliesCount: 95
      },
      'p5': {
        likesCount: 756,
        repostsCount: 89,
        sharesCount: 134,
        repliesCount: 67
      }
    };
    
    setPostCounts(demoCounts);
  }, []);

  // Listen for real-time updates from UserInteractionsContext
  useEffect(() => {
    const handleInteractionsChange = () => {
      console.log('🔄 UniversalPostActions: Received interaction change event');
      // Force re-render by updating a dummy state
      setPostCounts(prev => ({ ...prev }));
    };

    window.addEventListener('userInteractionsChanged', handleInteractionsChange);
    return () => {
      window.removeEventListener('userInteractionsChanged', handleInteractionsChange);
    };
  }, []);

  // Get interaction state for a post
  const getPostInteraction = useCallback((postId: string): UniversalPostInteraction => {
    const counts = postCounts[postId] || {
      likesCount: 0,
      repostsCount: 0,
      sharesCount: 0,
      repliesCount: 0
    };

    return {
      postId,
      isLiked: userInteractionsIsLiked(postId),
      isReposted: userInteractionsIsReposted(postId),
      isSaved: userInteractionsIsSaved(postId),
      ...counts
    };
  }, [postCounts, userInteractionsIsLiked, userInteractionsIsReposted, userInteractionsIsSaved]);

  // Toggle like
  const toggleLike = useCallback((postId: string, currentCount: number) => {
    if (!user) return;

    const wasLiked = userInteractionsIsLiked(postId);
    
    // Update UserInteractionsContext
    if (wasLiked) {
      unlikePost(postId);
    } else {
      likePost(postId);
    }

    // Update local counts
    setPostCounts(prev => {
      const current = prev[postId] || { likesCount: currentCount, repostsCount: 0, sharesCount: 0, repliesCount: 0 };
      const newCount = wasLiked ? Math.max(0, current.likesCount - 1) : current.likesCount + 1;
      
      console.log('🔄 Universal toggleLike:', postId, { wasLiked, newLiked: !wasLiked, oldCount: current.likesCount, newCount });
      
      return {
        ...prev,
        [postId]: {
          ...current,
          likesCount: newCount
        }
      };
    });
  }, [user, userInteractionsIsLiked, likePost, unlikePost]);

  // Toggle repost
  const toggleRepost = useCallback((postId: string, currentCount: number) => {
    if (!user) return;

    const wasReposted = userInteractionsIsReposted(postId);
    
    // Update UserInteractionsContext
    if (wasReposted) {
      unrepostPost(postId);
    } else {
      repostPost(postId);
    }

    // Update local counts
    setPostCounts(prev => {
      const current = prev[postId] || { likesCount: 0, repostsCount: currentCount, sharesCount: 0, repliesCount: 0 };
      const newCount = wasReposted ? Math.max(0, current.repostsCount - 1) : current.repostsCount + 1;
      
      console.log('🔄 Universal toggleRepost:', postId, { wasReposted, newReposted: !wasReposted, oldCount: current.repostsCount, newCount });
      
      return {
        ...prev,
        [postId]: {
          ...current,
          repostsCount: newCount
        }
      };
    });
  }, [user, userInteractionsIsReposted, repostPost, unrepostPost]);

  // Toggle save
  const toggleSave = useCallback((postId: string) => {
    if (!user) return;

    const wasSaved = userInteractionsIsSaved(postId);
    
    // Update UserInteractionsContext
    if (wasSaved) {
      unsavePost(postId);
    } else {
      savePost(postId);
    }
    
    console.log('🔄 Universal toggleSave:', postId, { wasSaved, newSaved: !wasSaved });
  }, [user, userInteractionsIsSaved, savePost, unsavePost]);

  // Update reply count
  const updateReplyCount = useCallback((postId: string, count: number) => {
    setPostCounts(prev => {
      const current = prev[postId] || { likesCount: 0, repostsCount: 0, sharesCount: 0, repliesCount: 0 };
      
      return {
        ...prev,
        [postId]: {
          ...current,
          repliesCount: count
        }
      };
    });
  }, []);

  // Update share count
  const updateShareCount = useCallback((postId: string, count: number) => {
    setPostCounts(prev => {
      const current = prev[postId] || { likesCount: 0, repostsCount: 0, sharesCount: 0, repliesCount: 0 };
      
      return {
        ...prev,
        [postId]: {
          ...current,
          sharesCount: count
        }
      };
    });
  }, []);

  // Check states (delegate to UserInteractionsContext)
  const isPostLiked = useCallback((postId: string): boolean => {
    return userInteractionsIsLiked(postId);
  }, [userInteractionsIsLiked]);

  const isPostReposted = useCallback((postId: string): boolean => {
    return userInteractionsIsReposted(postId);
  }, [userInteractionsIsReposted]);

  const isPostSaved = useCallback((postId: string): boolean => {
    return userInteractionsIsSaved(postId);
  }, [userInteractionsIsSaved]);

  const value: UniversalPostActionsContextType = {
    getPostInteraction,
    toggleLike,
    toggleRepost,
    toggleSave,
    updateReplyCount,
    updateShareCount,
    isPostLiked,
    isPostReposted,
    isPostSaved
  };

  return (
    <UniversalPostActionsContext.Provider value={value}>
      {children}
    </UniversalPostActionsContext.Provider>
  );
}

export function useUniversalPostActions() {
  const context = useContext(UniversalPostActionsContext);
  if (context === undefined) {
    throw new Error('useUniversalPostActions must be used within a UniversalPostActionsProvider');
  }
  return context;
}