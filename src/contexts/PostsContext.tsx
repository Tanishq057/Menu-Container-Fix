import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post } from '@/lib/index';
import { demoPosts } from '@/data/index';

interface PostsContextType {
  posts: Post[];
  addPost: (post: Post) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  refreshPosts: () => void;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(demoPosts);

  // Add a new post (will appear at the top)
  const addPost = (post: Post) => {
    setPosts(prev => [post, ...prev]);
    console.log('📝 New post added:', post.id);
  };

  // Update an existing post
  const updatePost = (postId: string, updates: Partial<Post>) => {
    setPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, ...updates } : post
    ));
    console.log('✏️ Post updated:', postId);
  };

  // Delete a post
  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(post => post.id !== postId));
    console.log('🗑️ Post deleted:', postId);
  };

  // Refresh posts (reload from demo data)
  const refreshPosts = () => {
    setPosts(demoPosts);
    console.log('🔄 Posts refreshed');
  };

  return (
    <PostsContext.Provider value={{
      posts,
      addPost,
      updatePost,
      deletePost,
      refreshPosts
    }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
}