import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, User } from '@/lib/index';
import { demoPosts, demoUsers } from '@/data/index';

// User interests categories
export const INTEREST_CATEGORIES = [
  'Technology', 'AI & Machine Learning', 'Web Development', 'Mobile Development',
  'Data Science', 'Cybersecurity', 'Cloud Computing', 'DevOps',
  'Design', 'UI/UX', 'Graphic Design', 'Product Design',
  'Business', 'Entrepreneurship', 'Marketing', 'Finance',
  'Science', 'Research', 'Innovation', 'Startups',
  'Gaming', 'Entertainment', 'Sports', 'Travel',
  'Health', 'Fitness', 'Lifestyle', 'Food',
  'Education', 'Career', 'Productivity', 'News'
];

// Suggested accounts for new users
export const SUGGESTED_ACCOUNTS = [
  { id: 'u1', username: 'sarah_chen', name: 'Sarah Chen', category: 'AI & Machine Learning', followers: 15200 },
  { id: 'u2', username: 'alex_dev', name: 'Alex Rivera', category: 'Web Development', followers: 8900 },
  { id: 'u3', username: 'jordan_design', name: 'Jordan Kim', category: 'UI/UX', followers: 12400 },
  { id: 'u4', username: 'marcus_data', name: 'Marcus Johnson', category: 'Data Science', followers: 9800 },
  { id: 'u5', username: 'emily_startup', name: 'Emily Davis', category: 'Entrepreneurship', followers: 18600 },
  { id: 'u6', username: 'david_security', name: 'David Wilson', category: 'Cybersecurity', followers: 7300 },
  { id: 'u7', username: 'lisa_mobile', name: 'Lisa Zhang', category: 'Mobile Development', followers: 11200 },
  { id: 'u8', username: 'ryan_cloud', name: 'Ryan Thompson', category: 'Cloud Computing', followers: 14500 }
];

interface UserProfile {
  id: string;
  interests: string[];
  following: string[];
  followers: string[];
  engagementHistory: Record<string, number>;
  feedPreferences: {
    showFollowing: boolean;
    showTrending: boolean;
    showInterests: boolean;
    contentTypes: string[];
  };
  onboardingCompleted: boolean;
  createdAt: string;
}

interface PostDistributionContextType {
  posts: Post[];
  trendingHashtags: string[];
  trendingKeywords: string[];
  addPost: (post: Post) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  getPostsForUser: (userId: string) => Post[];
  getPostsByHashtag: (hashtag: string) => Post[];
  getPostsByKeyword: (keyword: string) => Post[];
  notifyFollowers: (post: Post, authorId: string) => void;
  refreshPosts: () => void;
  // Advanced feed algorithm functions
  userProfile: UserProfile | null;
  setUserInterests: (interests: string[]) => void;
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  getPersonalizedFeed: (userId: string) => Post[];
  updateEngagement: (userId: string, topic: string, score: number) => void;
  getSuggestedAccounts: (interests: string[]) => typeof SUGGESTED_ACCOUNTS;
  initializeNewUser: (userId: string, interests: string[], initialFollows: string[]) => void;
  needsOnboarding: (userId: string) => boolean;
  markOnboardingComplete: (userId: string) => void;
  resetOnboarding: (userId: string) => void; // For testing purposes
}

const PostDistributionContext = createContext<PostDistributionContextType | undefined>(undefined);

export function PostDistributionProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(demoPosts);
  const [trendingHashtags, setTrendingHashtags] = useState<string[]>([]);
  const [trendingKeywords, setTrendingKeywords] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [userProfiles, setUserProfiles] = useState<Record<string, UserProfile>>(() => {
    // Load user profiles from localStorage
    try {
      const saved = localStorage.getItem('said_matter_user_profiles');
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.warn('Failed to load user profiles from localStorage:', error);
      return {};
    }
  });
  
  // Save user profiles to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('said_matter_user_profiles', JSON.stringify(userProfiles));
    } catch (error) {
      console.warn('Failed to save user profiles to localStorage:', error);
    }
  }, [userProfiles]);
  
  // Initialize default user profile for existing users (prevent onboarding loop)
  useEffect(() => {
    const currentUserId = 'current_user';
    if (!userProfiles[currentUserId]) {
      // Create a default profile for existing users
      const defaultProfile: UserProfile = {
        id: currentUserId,
        interests: ['Technology', 'AI & Machine Learning', 'Web Development'], // Default interests
        following: [],
        followers: [],
        engagementHistory: {},
        feedPreferences: {
          showFollowing: true,
          showTrending: true,
          showInterests: true,
          contentTypes: ['text', 'image', 'video', 'poll']
        },
        onboardingCompleted: true, // Mark as completed to prevent onboarding
        createdAt: new Date().toISOString()
      };
      
      setUserProfiles(prev => ({
        ...prev,
        [currentUserId]: defaultProfile
      }));
      
      console.log('👤 Default profile created for existing user');
    }
  }, []); // Run only once on mount

  // Extract hashtags from content
  const extractHashtags = (content: string): string[] => {
    const hashtags = content.match(/#\w+/g) || [];
    return hashtags.map(tag => tag.toLowerCase());
  };

  // Extract keywords from content (remove common words)
  const extractKeywords = (content: string): string[] => {
    const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'];
    
    const words = content
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !commonWords.includes(word));
    
    return [...new Set(words)];
  };

  // Update trending hashtags and keywords
  const updateTrending = () => {
    const hashtagCount: Record<string, number> = {};
    const keywordCount: Record<string, number> = {};
    
    // Count hashtags and keywords from recent posts (last 24 hours)
    const recentPosts = posts.filter(post => {
      const postTime = new Date(post.timestamp).getTime();
      const dayAgo = Date.now() - (24 * 60 * 60 * 1000);
      return postTime > dayAgo;
    });

    recentPosts.forEach(post => {
      // Count hashtags
      const hashtags = extractHashtags(post.content);
      hashtags.forEach(tag => {
        hashtagCount[tag] = (hashtagCount[tag] || 0) + 1;
      });

      // Count keywords
      const keywords = extractKeywords(post.content);
      keywords.forEach(word => {
        keywordCount[word] = (keywordCount[word] || 0) + 1;
      });
    });

    // Get top trending hashtags (minimum 2 mentions)
    const topHashtags = Object.entries(hashtagCount)
      .filter(([_, count]) => count >= 2)
      .sort(([_, a], [__, b]) => b - a)
      .slice(0, 10)
      .map(([tag, _]) => tag);

    // Get top trending keywords (minimum 3 mentions)
    const topKeywords = Object.entries(keywordCount)
      .filter(([_, count]) => count >= 3)
      .sort(([_, a], [__, b]) => b - a)
      .slice(0, 15)
      .map(([word, _]) => word);

    setTrendingHashtags(topHashtags);
    setTrendingKeywords(topKeywords);
    
    console.log('📈 Updated trending hashtags:', topHashtags);
    console.log('📈 Updated trending keywords:', topKeywords);
  };
  
  // Listen for refresh events from RefreshContext
  useEffect(() => {
    const handleRefreshPosts = (event: CustomEvent) => {
      const { newPosts } = event.detail;
      console.log('📥 PostDistributionContext: Received refresh event with', newPosts.length, 'new posts');
      
      // Add new posts to the beginning of the array
      setPosts(prev => {
        const updated = [...newPosts, ...prev];
        console.log('🔄 PostDistributionContext: Updated posts count:', updated.length);
        return updated;
      });
      
      // Update trending topics after adding new posts
      setTimeout(updateTrending, 100);
    };
    
    window.addEventListener('refreshPosts', handleRefreshPosts as EventListener);
    
    return () => {
      window.removeEventListener('refreshPosts', handleRefreshPosts as EventListener);
    };
  }, [posts]);

  // Get follower IDs for a user (mock implementation)
  const getFollowerIds = (userId: string): string[] => {
    // In a real app, this would come from a followers database
    // For demo, we'll simulate some followers
    const mockFollowers: Record<string, string[]> = {
      'user1': ['user2', 'user3', 'user4'],
      'user2': ['user1', 'user3'],
      'user3': ['user1', 'user2', 'user4'],
      'current_user': ['user1', 'user2', 'user3']
    };
    return mockFollowers[userId] || [];
  };

  // Notify followers about new post
  const notifyFollowers = (post: Post, authorId: string) => {
    const followerIds = getFollowerIds(authorId);
    const author = demoUsers.find(u => u.id === authorId);
    
    followerIds.forEach(followerId => {
      const notification = {
        id: `notif_${Date.now()}_${followerId}`,
        type: 'new_post',
        userId: followerId,
        authorId: authorId,
        authorName: author?.username || 'Someone',
        postId: post.id,
        postContent: post.content.substring(0, 100) + (post.content.length > 100 ? '...' : ''),
        timestamp: new Date().toISOString(),
        read: false
      };
      
      setNotifications(prev => [notification, ...prev]);
      console.log(`🔔 Notified follower ${followerId} about new post by ${author?.username}`);
    });
  };

  // Add a new post with distribution logic
  const addPost = (post: Post) => {
    // Extract and store hashtags and keywords
    const hashtags = extractHashtags(post.content);
    const keywords = extractKeywords(post.content);
    
    // Create enhanced post with extracted data
    const enhancedPost = {
      ...post,
      hashtags,
      keywords,
      isNew: true, // Mark as new for prioritization
      timestamp: new Date().toISOString()
    };
    
    // Add post to the beginning of the array (most recent first) - ONLY ONCE
    setPosts(prev => [enhancedPost, ...prev]);
    
    // Notify followers
    notifyFollowers(enhancedPost, post.userId);
    
    // Update trending topics
    setTimeout(updateTrending, 100);
    
    console.log('📝 New post added with distribution:', {
      id: post.id,
      hashtags,
      keywords,
      author: post.userId
    });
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

  // Get posts for a specific user's feed (including followed users + trending)
  const getPostsForUser = (userId: string): Post[] => {
    const followingIds = getFollowerIds(userId); // In real app, this would be "following" not "followers"
    
    return posts.filter(post => {
      // User's own posts
      if (post.userId === userId) return true;
      
      // Posts from followed users
      if (followingIds.includes(post.userId)) return true;
      
      // Trending posts (posts with trending hashtags/keywords)
      const postHashtags = extractHashtags(post.content);
      const postKeywords = extractKeywords(post.content);
      
      const hasTrendingHashtag = postHashtags.some(tag => trendingHashtags.includes(tag));
      const hasTrendingKeyword = postKeywords.some(word => trendingKeywords.includes(word));
      
      if (hasTrendingHashtag || hasTrendingKeyword) return true;
      
      return false;
    }).sort((a, b) => {
      // Prioritize user's own new posts
      if (a.userId === userId && (a as any).isNew) return -1;
      if (b.userId === userId && (b as any).isNew) return 1;
      
      // Then sort by timestamp
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
  };

  // Get posts by hashtag
  const getPostsByHashtag = (hashtag: string): Post[] => {
    const normalizedHashtag = hashtag.toLowerCase().replace('#', '');
    return posts.filter(post => {
      const postHashtags = extractHashtags(post.content);
      return postHashtags.some(tag => tag.includes(normalizedHashtag));
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  // Get posts by keyword
  const getPostsByKeyword = (keyword: string): Post[] => {
    const normalizedKeyword = keyword.toLowerCase();
    return posts.filter(post => {
      const postKeywords = extractKeywords(post.content);
      return postKeywords.includes(normalizedKeyword) || 
             post.content.toLowerCase().includes(normalizedKeyword);
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  // Refresh posts (reload from demo data)
  const refreshPosts = () => {
    setPosts(demoPosts);
    updateTrending();
    console.log('🔄 Posts refreshed');
  };

  // Update trending topics periodically
  useEffect(() => {
    updateTrending();
    const interval = setInterval(updateTrending, 5 * 60 * 1000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [posts]);

  // Advanced Feed Algorithm Functions
  
  // Calculate content relevance score
  const calculateRelevanceScore = (post: Post, userProfile: UserProfile): number => {
    let score = 0;
    
    // Base engagement score
    score += (post.likes * 1) + (post.reposts || 0) * 2 + (post.shares * 1.5) + (post.comments * 3);
    
    // Recency bonus (newer posts get higher scores)
    const postAge = Date.now() - new Date(post.timestamp).getTime();
    const hoursSincePost = postAge / (1000 * 60 * 60);
    const recencyBonus = Math.max(0, 100 - hoursSincePost * 2); // Decreases over time
    score += recencyBonus;
    
    // Interest matching
    const postContent = post.content.toLowerCase();
    const postHashtags = extractHashtags(post.content);
    const postKeywords = extractKeywords(post.content);
    
    userProfile.interests.forEach(interest => {
      const interestLower = interest.toLowerCase();
      if (postContent.includes(interestLower) || 
          postHashtags.some(tag => tag.includes(interestLower)) ||
          postKeywords.some(word => word.includes(interestLower))) {
        score += 50;
        
        // Bonus for high engagement with this topic
        const engagementScore = userProfile.engagementHistory[interest] || 0;
        score += engagementScore * 10;
      }
    });
    
    // Trending bonus
    const hasTrendingHashtag = postHashtags.some(tag => trendingHashtags.includes(tag));
    const hasTrendingKeyword = postKeywords.some(word => trendingKeywords.includes(word));
    
    if (hasTrendingHashtag) score += 30;
    if (hasTrendingKeyword) score += 20;
    
    // Following bonus
    if (userProfile.following.includes(post.userId)) {
      score += 100; // High priority for followed users
    }
    
    // User's own posts get highest priority
    if (post.userId === userProfile.id) {
      score += 200;
    }
    
    return score;
  };
  
  // Get personalized feed using advanced algorithm
  const getPersonalizedFeed = (userId: string): Post[] => {
    const userProfile = userProfiles[userId];
    if (!userProfile) {
      // Fallback to basic feed for users without profile
      return getPostsForUser(userId);
    }

    // Calculate relevance scores for all posts
    const scoredPosts = posts.map(post => ({
      post,
      score: calculateRelevanceScore(post, userProfile)
    }));

    // Sort by relevance score and return posts
    return scoredPosts
      .sort((a, b) => b.score - a.score)
      .map(item => item.post)
      .slice(0, 50); // Limit to top 50 posts
  };
  
  // Initialize new user
  const initializeNewUser = (userId: string, interests: string[], initialFollows: string[]) => {
    const newProfile: UserProfile = {
      id: userId,
      interests,
      following: initialFollows,
      followers: [],
      engagementHistory: {},
      feedPreferences: {
        showFollowing: true,
        showTrending: true,
        showInterests: true,
        contentTypes: ['text', 'image', 'video', 'poll']
      },
      onboardingCompleted: true,
      createdAt: new Date().toISOString()
    };
    
    setUserProfiles(prev => ({
      ...prev,
      [userId]: newProfile
    }));
    
    console.log('👤 New user initialized:', userId, 'with interests:', interests);
  };

  // Set user interests
  const setUserInterests = (interests: string[]) => {
    const userId = 'current_user';
    
    setUserProfiles(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        interests
      }
    }));
  };

  // Follow/unfollow users
  const followUser = (targetUserId: string) => {
    const userId = 'current_user';
    
    setUserProfiles(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        following: [...(prev[userId]?.following || []), targetUserId]
      },
      [targetUserId]: {
        ...prev[targetUserId],
        followers: [...(prev[targetUserId]?.followers || []), userId]
      }
    }));
  };

  const unfollowUser = (targetUserId: string) => {
    const userId = 'current_user';
    
    setUserProfiles(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        following: (prev[userId]?.following || []).filter(id => id !== targetUserId)
      },
      [targetUserId]: {
        ...prev[targetUserId],
        followers: (prev[targetUserId]?.followers || []).filter(id => id !== userId)
      }
    }));
  };

  // Update engagement score
  const updateEngagement = (userId: string, topic: string, score: number) => {
    setUserProfiles(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        engagementHistory: {
          ...prev[userId]?.engagementHistory,
          [topic]: (prev[userId]?.engagementHistory?.[topic] || 0) + score
        }
      }
    }));
  };

  // Get suggested accounts based on interests
  const getSuggestedAccounts = (interests: string[]) => {
    return SUGGESTED_ACCOUNTS
      .filter(account => interests.includes(account.category))
      .sort((a, b) => b.followers - a.followers)
      .slice(0, 8);
  };
  
  // Check if user needs onboarding
  const needsOnboarding = (userId: string): boolean => {
    const profile = userProfiles[userId];
    return !profile || !profile.onboardingCompleted;
  };
  
  // Mark onboarding as complete
  const markOnboardingComplete = (userId: string) => {
    setUserProfiles(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        onboardingCompleted: true
      }
    }));
  };
  
  // Reset onboarding (for testing)
  const resetOnboarding = (userId: string) => {
    setUserProfiles(prev => {
      const newProfiles = { ...prev };
      delete newProfiles[userId];
      return newProfiles;
    });
    console.log('🔄 Onboarding reset for user:', userId);
  };
  
  const currentUserProfile = userProfiles['current_user'] || null;

  return (
    <PostDistributionContext.Provider value={{
      posts,
      trendingHashtags,
      trendingKeywords,
      addPost,
      updatePost,
      deletePost,
      getPostsForUser,
      getPostsByHashtag,
      getPostsByKeyword,
      notifyFollowers,
      refreshPosts,
      // Advanced feed algorithm functions
      userProfile: currentUserProfile,
      setUserInterests,
      followUser,
      unfollowUser,
      getPersonalizedFeed,
      updateEngagement,
      getSuggestedAccounts,
      initializeNewUser,
      needsOnboarding,
      markOnboardingComplete,
      resetOnboarding
    }}>
      {children}
    </PostDistributionContext.Provider>
  );
}

export function usePostDistribution() {
  const context = useContext(PostDistributionContext);
  if (context === undefined) {
    throw new Error('usePostDistribution must be used within a PostDistributionProvider');
  }
  return context;
}