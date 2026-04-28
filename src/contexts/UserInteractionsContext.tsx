import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, AITool } from '@/lib/index';
import { demoPosts, demoAITools } from '@/data/index';

interface UserInteractions {
  likedPosts: string[];
  likedTools: string[];
  likedComments: string[];
  savedPosts: string[];
  savedTools: string[];
  savedComments: string[];
  repostedPosts: string[];
  repostedComments: string[];
  // Store reply data for profile display
  replyData: Record<string, any>;
}

interface UserInteractionsContextType {
  interactions: UserInteractions;
  // Post functions
  likePost: (postId: string, postData?: any) => void;
  unlikePost: (postId: string) => void;
  savePost: (postId: string, postData?: any) => void;
  unsavePost: (postId: string) => void;
  repostPost: (postId: string, postData?: any) => void;
  unrepostPost: (postId: string) => void;
  // Tool functions
  likeTool: (toolId: string) => void;
  unlikeTool: (toolId: string) => void;
  saveTool: (toolId: string) => void;
  unsaveTool: (toolId: string) => void;
  // Comment functions
  likeComment: (commentId: string) => void;
  unlikeComment: (commentId: string) => void;
  saveComment: (commentId: string) => void;
  unsaveComment: (commentId: string) => void;
  repostComment: (commentId: string) => void;
  unrepostComment: (commentId: string) => void;
  // State checkers
  isPostLiked: (postId: string) => boolean;
  isToolLiked: (toolId: string) => boolean;
  isCommentLiked: (commentId: string) => boolean;
  isPostSaved: (postId: string) => boolean;
  isToolSaved: (toolId: string) => boolean;
  isCommentSaved: (commentId: string) => boolean;
  isPostReposted: (postId: string) => boolean;
  isCommentReposted: (commentId: string) => boolean;
  // Combined getters (posts + tools together)
  getAllLikedItems: () => any[];
  getAllSavedItems: () => any[];
  getAllRepostedItems: () => any[];
  // Individual getters (for backward compatibility)
  getLikedPosts: () => Post[];
  getLikedTools: () => AITool[];
  getSavedPosts: () => Post[];
  getSavedTools: () => AITool[];
  getRepostedPosts: () => Post[];
  // Count getters
  getSavedCount: () => number;
  getLikedCount: () => number;
  getRepostedCount: () => number;
}

const UserInteractionsContext = createContext<UserInteractionsContextType | undefined>(undefined);

export function UserInteractionsProvider({ children }: { children: React.ReactNode }) {
  const [interactions, setInteractions] = useState<UserInteractions>({
    likedPosts: [],
    likedTools: [],
    likedComments: [],
    savedPosts: [],
    savedTools: [],
    savedComments: [],
    repostedPosts: [],
    repostedComments: [],
    replyData: {},
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('userInteractions');
    if (saved) {
      try {
        setInteractions(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load user interactions:', error);
      }
    }
  }, []);

  // Save to localStorage whenever interactions change
  useEffect(() => {
    localStorage.setItem('userInteractions', JSON.stringify(interactions));
    // Trigger a custom event to notify other components of changes
    window.dispatchEvent(new CustomEvent('userInteractionsChanged', { detail: interactions }));
  }, [interactions]);

  // Post functions
  const likePost = (postId: string, postData?: any) => {
    setInteractions(prev => {
      const newInteractions = {
        ...prev,
        likedPosts: [...prev.likedPosts.filter(id => id !== postId), postId],
        // Store reply data if provided
        replyData: postData ? { ...prev.replyData, [postId]: postData } : prev.replyData
      };
      console.log('❤️ Liked post:', postId, 'New liked count:', newInteractions.likedPosts.length);
      return newInteractions;
    });
  };

  const unlikePost = (postId: string) => {
    setInteractions(prev => ({
      ...prev,
      likedPosts: prev.likedPosts.filter(id => id !== postId)
    }));
    console.log('💔 Unliked post:', postId);
  };

  const savePost = (postId: string, postData?: any) => {
    setInteractions(prev => {
      const newInteractions = {
        ...prev,
        savedPosts: [...prev.savedPosts.filter(id => id !== postId), postId],
        // Store reply data if provided
        replyData: postData ? { ...prev.replyData, [postId]: postData } : prev.replyData
      };
      console.log('💾 Saved post:', postId, 'New saved count:', newInteractions.savedPosts.length);
      return newInteractions;
    });
  };

  const unsavePost = (postId: string) => {
    setInteractions(prev => ({
      ...prev,
      savedPosts: prev.savedPosts.filter(id => id !== postId)
    }));
    console.log('🗑️ Unsaved post:', postId);
  };

  const repostPost = (postId: string, postData?: any) => {
    setInteractions(prev => {
      const newInteractions = {
        ...prev,
        repostedPosts: [...prev.repostedPosts.filter(id => id !== postId), postId],
        // Store reply data if provided
        replyData: postData ? { ...prev.replyData, [postId]: postData } : prev.replyData
      };
      console.log('🔁 Reposted post:', postId, 'New repost count:', newInteractions.repostedPosts.length);
      return newInteractions;
    });
  };

  const unrepostPost = (postId: string) => {
    setInteractions(prev => ({
      ...prev,
      repostedPosts: prev.repostedPosts.filter(id => id !== postId)
    }));
    console.log('↩️ Unreposted post:', postId);
  };

  // Tool functions
  const likeTool = (toolId: string) => {
    setInteractions(prev => ({
      ...prev,
      likedTools: [...prev.likedTools.filter(id => id !== toolId), toolId]
    }));
    console.log('❤️ Liked tool:', toolId);
  };

  const unlikeTool = (toolId: string) => {
    setInteractions(prev => ({
      ...prev,
      likedTools: prev.likedTools.filter(id => id !== toolId)
    }));
    console.log('💔 Unliked tool:', toolId);
  };

  const saveTool = (toolId: string) => {
    setInteractions(prev => {
      const newInteractions = {
        ...prev,
        savedTools: [...prev.savedTools.filter(id => id !== toolId), toolId]
      };
      console.log('💾 Saved tool:', toolId, 'New saved count:', newInteractions.savedTools.length);
      return newInteractions;
    });
  };

  const unsaveTool = (toolId: string) => {
    setInteractions(prev => ({
      ...prev,
      savedTools: prev.savedTools.filter(id => id !== toolId)
    }));
    console.log('🗑️ Unsaved tool:', toolId);
  };

  // Comment functions
  const likeComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      likedComments: [...prev.likedComments.filter(id => id !== commentId), commentId]
    }));
    console.log('❤️ Liked comment:', commentId);
  };

  const unlikeComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      likedComments: prev.likedComments.filter(id => id !== commentId)
    }));
    console.log('💔 Unliked comment:', commentId);
  };

  const saveComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      savedComments: [...prev.savedComments.filter(id => id !== commentId), commentId]
    }));
    console.log('💾 Saved comment:', commentId);
  };

  const unsaveComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      savedComments: prev.savedComments.filter(id => id !== commentId)
    }));
    console.log('🗑️ Unsaved comment:', commentId);
  };

  const repostComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      repostedComments: [...prev.repostedComments.filter(id => id !== commentId), commentId]
    }));
    console.log('🔁 Reposted comment:', commentId);
  };

  const unrepostComment = (commentId: string) => {
    setInteractions(prev => ({
      ...prev,
      repostedComments: prev.repostedComments.filter(id => id !== commentId)
    }));
    console.log('↩️ Unreposted comment:', commentId);
  };

  // State checkers
  const isPostLiked = (postId: string) => interactions.likedPosts.includes(postId);
  const isToolLiked = (toolId: string) => interactions.likedTools.includes(toolId);
  const isCommentLiked = (commentId: string) => interactions.likedComments.includes(commentId);
  const isPostSaved = (postId: string) => interactions.savedPosts.includes(postId);
  const isToolSaved = (toolId: string) => interactions.savedTools.includes(toolId);
  const isCommentSaved = (commentId: string) => interactions.savedComments.includes(commentId);
  const isPostReposted = (postId: string) => interactions.repostedPosts.includes(postId);
  const isCommentReposted = (commentId: string) => interactions.repostedComments.includes(commentId);

  // Individual getters
  const getLikedPosts = (): Post[] => {
    // Get actual posts from demoPosts
    const actualPosts = demoPosts.filter((post: Post) => interactions.likedPosts.includes(post.id));
    
    // Create virtual posts for liked replies/comments that aren't in demoPosts
    const virtualPosts = interactions.likedPosts
      .filter(id => !demoPosts.some(post => post.id === id))
      .map(id => {
        const replyData = interactions.replyData[id];
        return {
          id,
          userId: replyData?.userId || replyData?.author || 'user123',
          content: replyData?.content || `Reply/Comment ${id}`,
          likes: replyData?.likes || 1,
          comments: replyData?.comments || 0,
          shares: 0,
          reposts: replyData?.reposts || 0,
          timestamp: replyData?.timestamp || new Date().toISOString(),
          isLiked: true,
          isRepost: false,
          itemType: 'reply'
        } as Post;
      });
    
    return [...actualPosts, ...virtualPosts];
  };

  const getLikedTools = (): AITool[] => {
    return demoAITools.filter((tool: AITool) => interactions.likedTools.includes(tool.id));
  };

  const getSavedPosts = (): Post[] => {
    // Get actual posts from demoPosts
    const actualPosts = demoPosts.filter((post: Post) => interactions.savedPosts.includes(post.id));
    
    // Create virtual posts for saved replies/comments that aren't in demoPosts
    const virtualPosts = interactions.savedPosts
      .filter(id => !demoPosts.some(post => post.id === id))
      .map(id => {
        const replyData = interactions.replyData[id];
        return {
          id,
          userId: replyData?.userId || replyData?.author || 'user123',
          content: replyData?.content || `Reply/Comment ${id}`,
          likes: replyData?.likes || 1,
          comments: replyData?.comments || 0,
          shares: 0,
          reposts: replyData?.reposts || 0,
          timestamp: replyData?.timestamp || new Date().toISOString(),
          isLiked: false,
          isRepost: false,
          itemType: 'reply'
        } as Post;
      });
    
    return [...actualPosts, ...virtualPosts];
  };

  const getSavedTools = (): AITool[] => {
    return demoAITools.filter((tool: AITool) => interactions.savedTools.includes(tool.id));
  };

  const getRepostedPosts = (): Post[] => {
    // Get actual posts from demoPosts
    const actualPosts = demoPosts.filter((post: Post) => interactions.repostedPosts.includes(post.id));
    
    // Create virtual posts for reposted replies/comments that aren't in demoPosts
    const virtualPosts = interactions.repostedPosts
      .filter(id => !demoPosts.some(post => post.id === id))
      .map(id => {
        const replyData = interactions.replyData[id];
        return {
          id,
          userId: replyData?.userId || replyData?.author || 'user123',
          content: replyData?.content || `Reply/Comment ${id}`,
          likes: replyData?.likes || 1,
          comments: replyData?.comments || 0,
          shares: 0,
          reposts: replyData?.reposts || 0,
          timestamp: replyData?.timestamp || new Date().toISOString(),
          isLiked: false,
          isRepost: false,
          itemType: 'reply'
        } as Post;
      });
    
    return [...actualPosts, ...virtualPosts];
  };

  // Combined getters (posts + tools together)
  const getAllLikedItems = (): any[] => {
    const likedPosts = getLikedPosts().map(post => ({ ...post, itemType: 'post' }));
    const likedTools = getLikedTools().map(tool => ({ ...tool, itemType: 'tool' }));
    // Sort by timestamp or ID (most recent first)
    return [...likedPosts, ...likedTools].sort((a, b) => {
      // For demo, sort by ID (in real app, use timestamp)
      return b.id.localeCompare(a.id);
    });
  };

  const getAllSavedItems = (): any[] => {
    const savedPosts = getSavedPosts().map(post => ({ ...post, itemType: 'post' }));
    const savedTools = getSavedTools().map(tool => ({ ...tool, itemType: 'tool' }));
    return [...savedPosts, ...savedTools].sort((a, b) => b.id.localeCompare(a.id));
  };

  const getAllRepostedItems = (): any[] => {
    const repostedPosts = getRepostedPosts().map(post => ({ ...post, itemType: 'post' }));
    return repostedPosts.sort((a, b) => b.id.localeCompare(a.id));
  };

  // Count getters
  const getSavedCount = () => interactions.savedPosts.length + interactions.savedTools.length + interactions.savedComments.length;
  const getLikedCount = () => interactions.likedPosts.length + interactions.likedTools.length + interactions.likedComments.length;
  const getRepostedCount = () => interactions.repostedPosts.length + interactions.repostedComments.length;

  return (
    <UserInteractionsContext.Provider value={{
      interactions,
      // Post functions
      likePost,
      unlikePost,
      savePost,
      unsavePost,
      repostPost,
      unrepostPost,
      // Tool functions
      likeTool,
      unlikeTool,
      saveTool,
      unsaveTool,
      // Comment functions
      likeComment,
      unlikeComment,
      saveComment,
      unsaveComment,
      repostComment,
      unrepostComment,
      // State checkers
      isPostLiked,
      isToolLiked,
      isCommentLiked,
      isPostSaved,
      isToolSaved,
      isCommentSaved,
      isPostReposted,
      isCommentReposted,
      // Combined getters
      getAllLikedItems,
      getAllSavedItems,
      getAllRepostedItems,
      // Individual getters
      getLikedPosts,
      getLikedTools,
      getSavedPosts,
      getSavedTools,
      getRepostedPosts,
      // Count getters
      getSavedCount,
      getLikedCount,
      getRepostedCount,
    }}>
      {children}
    </UserInteractionsContext.Provider>
  );
}

export function useUserInteractions() {
  const context = useContext(UserInteractionsContext);
  if (context === undefined) {
    throw new Error('useUserInteractions must be used within a UserInteractionsProvider');
  }
  return context;
}