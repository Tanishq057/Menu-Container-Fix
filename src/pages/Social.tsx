import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRefresh } from '@/contexts/RefreshContext';
import { usePostDistribution } from '@/contexts/PostDistributionContext';
import { PostSuccessNotification } from '@/components/PostSuccessNotification';
import { UserOnboarding } from '@/components/UserOnboarding';
import { TrendingTopics } from '@/components/TrendingTopics';
import { useAuth } from '@/hooks/useAuth';
import { SEO } from '@/components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { InlinePostCreator } from '@/components/InlinePostCreator';
import { 
  Search, 
  TrendingUp, 
  Users, 
  Sparkles, 
  MessageSquare, 
  Heart, 
  Edit, 
  Zap, 
  PlusCircle, 
  Upload, 
  BarChart3, 
  Calendar, 
  Clock, 
  Activity,
  Repeat2,
  Share2,
  Bookmark,
  ArrowLeft
} from 'lucide-react';
import { Post, User, AITool, ROUTE_PATHS } from '@/lib/index';
import { demoUsers, demoPosts } from '@/data/index';
import { PostCard } from '@/components/Cards';
import { RefreshableContent } from '@/components/RefreshableContent';
import { InlinePostDetail } from '@/components/InlinePostDetail';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { springPresets, staggerContainer, staggerItem } from '@/lib/motion';
import { resetScrollPosition } from '@/lib/scrollUtils';

/**
 * JD Chase Social Feed - X.com Style
 * The main social hub with For You and Following tabs
 */
export default function Social() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getPostsForUser, getPersonalizedFeed, addPost, updatePost, trendingHashtags, trendingKeywords, posts: allPosts, userProfile, needsOnboarding, resetOnboarding } = usePostDistribution();
  
  // Add global function for testing onboarding reset
  useEffect(() => {
    (window as any).resetOnboarding = () => {
      resetOnboarding('current_user');
      window.location.reload();
    };
    
    return () => {
      delete (window as any).resetOnboarding;
    };
  }, [resetOnboarding]);
  const [showPostSuccess, setShowPostSuccess] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  // Check if user needs onboarding (only for new users)
  useEffect(() => {
    if (user && needsOnboarding(user.id || 'current_user')) {
      setShowOnboarding(true);
    } else {
      setShowOnboarding(false);
    }
  }, [user, needsOnboarding]);
  const { refreshSocialFeed, isSocialRefreshing, postsVersion } = useRefresh();
  
  // Get personalized feed for current user - use useMemo to ensure updates
  const posts = useMemo(() => {
    // Use advanced personalized feed if user has profile, otherwise fallback to basic feed
    const userPosts = userProfile ? 
      getPersonalizedFeed(user?.id || 'current_user') : 
      getPostsForUser(user?.id || 'current_user');
    
    console.log('📱 Getting posts for user:', user?.id || 'current_user', 'count:', userPosts.length, 'using:', userProfile ? 'personalized' : 'basic');
    return userPosts;
  }, [allPosts, user?.id, getPostsForUser, getPersonalizedFeed, userProfile]);
  const [activeTab, setActiveTab] = useState<'social' | 'marketplace'>('social');
  const [isPostExpanded, setIsPostExpanded] = useState(true);
  const [forceRender, setForceRender] = useState(0);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Debug selectedPost changes and handle scroll restoration
  useEffect(() => {
    console.log('📲 Selected post changed:', selectedPost?.id || 'null');
    
    // Fix scroll issues when navigating between views
    if (selectedPost) {
      // When opening post detail, DON'T save again - already saved in onPostClick
      console.log('💾 Post detail opened, scrolling to top (position already saved)');
      // forceScrollFix(); // DISABLED - was causing auto-scrolling interference
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      // ONLY restore scroll when returning from POST DETAIL, not from other pages
      console.log('🔄 Returning to feed from post detail');
      
      // Get saved scroll position (only exists when coming from post detail)
      const savedPosition = sessionStorage.getItem('socialFeedScrollFromPost');
      console.log('💾 Saved scroll position from post detail:', savedPosition);
      
      // Use setTimeout to ensure DOM is ready, then restore position
      setTimeout(() => {
        if (savedPosition && parseInt(savedPosition) > 0) {
          const targetPos = parseInt(savedPosition);
          console.log('🔄 Restoring to position where clicked post is visible:', targetPos);
          
          // INSTANT restoration like X.com - no animation
          window.scrollTo({ top: targetPos, behavior: 'instant' });
          console.log('✅ Position restored instantly to:', targetPos);
          
          // Clear the saved position after restoring (one-time use)
          sessionStorage.removeItem('socialFeedScrollFromPost');
          console.log('🗑️ Cleared saved scroll position after restore');
        } else {
          console.log('🔄 No saved position from post detail, staying at current location');
        }
      }, 50); // Small delay to ensure DOM is ready
    }
  }, [selectedPost]);
  
  // Disable browser's built-in scroll restoration
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
      console.log('🚫 Disabled browser scroll restoration');
    }
  }, []);
  
  // Clear saved scroll position when navigating away from Social page
  useEffect(() => {
    return () => {
      // Cleanup when component unmounts (user navigates to different page)
      sessionStorage.removeItem('socialFeedScrollFromPost');
      console.log('🗑️ Cleared scroll position on page navigation');
    };
  }, []);
  
  // DEBUG: Monitor ALL scroll calls to detect what's causing auto-scrolling
  useEffect(() => {
    const originalScrollTo = window.scrollTo;
    const originalScrollIntoView = Element.prototype.scrollIntoView;
    
    window.scrollTo = function(...args: any[]) {
      console.log('🚨 SCROLL DETECTED - window.scrollTo called with:', args);
      console.trace('Scroll call stack');
      return originalScrollTo.apply(this, args);
    } as typeof window.scrollTo;
    
    Element.prototype.scrollIntoView = function(...args: any[]) {
      console.log('🚨 SCROLL DETECTED - scrollIntoView called on:', this, 'with:', args);
      console.trace('ScrollIntoView call stack');
      return originalScrollIntoView.apply(this, args);
    } as typeof Element.prototype.scrollIntoView;
    
    return () => {
      window.scrollTo = originalScrollTo;
      Element.prototype.scrollIntoView = originalScrollIntoView;
    };
  }, []);
  
  // DISABLED: Handle refresh scroll issues - was causing auto-scrolling interference
  // useEffect(() => {
  //   forceScrollFix(); // DISABLED - was interfering with scroll restoration
  // }, [posts]);
  
  // DISABLED: Fix scroll on component mount - was causing auto-scrolling interference
  // useEffect(() => {
  //   forceScrollFix(); // DISABLED - was interfering with scroll restoration
  //   const scrollMonitor = setInterval(() => {
  //     if (document.body.style.overflow === 'hidden') {
  //       fixScrollIssues(); // DISABLED
  //     }
  //   }, 100);
  //   return () => clearInterval(scrollMonitor);
  // }, []);
  
  // Temporarily disable scroll jump monitoring to prevent interference
  // useEffect(() => {
  //   if (!selectedPost) {
  //     let lastScrollPos = 0;
  //     const monitorScroll = () => {
  //       const currentPos = window.pageYOffset || document.documentElement.scrollTop;
  //       if (Math.abs(currentPos - lastScrollPos) > 100) {
  //         console.log('🚨 SCROLL JUMP DETECTED! From', lastScrollPos, 'to', currentPos);
  //       }
  //       lastScrollPos = currentPos;
  //     };
  //     
  //     const scrollMonitor = setInterval(monitorScroll, 50);
  //     return () => clearInterval(scrollMonitor);
  //   }
  // }, [selectedPost]);
  
  // DISABLED: Continuous scroll saving was corrupting our restoration positions
  // The scroll event listener was overwriting sessionStorage with wrong values during restoration
  // This was causing the auto-scrolling issue - we save position 4845, but scroll listener overwrites it with 207
  // useEffect(() => {
  //   const handleScroll = () => {
  //     sessionStorage.setItem('socialFeedScrollPosition', currentScroll.toString()); // This was the culprit!
  //   };
  //   window.addEventListener('scroll', handleScroll);
  // }, []);
  
  // Force re-render when posts change
  useEffect(() => {
    console.log('🔄 Posts changed in Social page, count:', posts.length);
    setForceRender(prev => prev + 1);
  }, [posts]);
  
  // Sort posts by priority: user's new posts first, then by recency and engagement
  const sortedPosts = useMemo(() => {
    console.log('🔄 Sorting posts, total count:', posts.length);
    const sorted = [...posts].sort((a, b) => {
      const currentUserId = user?.id || 'current_user';
      
      // Prioritize user's own new posts at the very top
      const aIsUserNew = a.userId === currentUserId && (a as any).isNew;
      const bIsUserNew = b.userId === currentUserId && (b as any).isNew;
      
      if (aIsUserNew && !bIsUserNew) return -1;
      if (!aIsUserNew && bIsUserNew) return 1;
      
      // Then prioritize refresh posts
      const aIsRefresh = a.id.startsWith('refresh-');
      const bIsRefresh = b.id.startsWith('refresh-');
      
      if (aIsRefresh && !bIsRefresh) return -1;
      if (!aIsRefresh && bIsRefresh) return 1;
      
      // Then sort by timestamp (most recent first)
      const timeA = new Date(a.timestamp).getTime();
      const timeB = new Date(b.timestamp).getTime();
      
      if (timeA !== timeB) return timeB - timeA;
      
      // Finally by engagement
      const engagementA = a.likes + (a.reposts || 0) + a.shares;
      const engagementB = b.likes + (b.reposts || 0) + b.shares;
      return engagementB - engagementA;
    });
    console.log('✅ Sorted posts, first 3 IDs:', sorted.slice(0, 3).map(p => p.id));
    return sorted;
  }, [posts, user?.id]);

  // Handle refresh for mobile pull-to-refresh (preserve scroll position)
  const handleRefresh = async () => {
    await refreshSocialFeed();
    // Don't reset scroll position for pull-to-refresh
  };
  
  // Handle manual refresh (double-tap social button) - should go to top
  const handleManualRefresh = async () => {
    resetScrollPosition();
    await refreshSocialFeed();
  };

  // Handle new post creation (demo logic)
  const handlePostSubmit = (data: any) => {
    const newPost: Post = {
      id: `p-new-${Date.now()}`,
      userId: user?.id || 'current_user',
      content: data.content,
      likes: 0,
      comments: 0,
      shares: 0,
      reposts: 0,
      timestamp: new Date().toISOString(),
      isLiked: false,
      isReposted: false,
      hashtags: data.content.match(/#\w+/g) || []
    };
    addPost(newPost);
    
    // Show success notification
    setShowPostSuccess(true);
    
    // Force re-render to ensure UI updates
    setForceRender(prev => prev + 1);
    
    console.log('✅ New post created and added to feed:', newPost.id);
  };

  return (
    <div className="relative">
      {/* Post Success Notification */}
      <PostSuccessNotification 
        show={showPostSuccess}
        onClose={() => setShowPostSuccess(false)}
        message="Your post was sent"
      />
      
      {/* User Onboarding */}
      <UserOnboarding 
        isOpen={showOnboarding}
        onComplete={() => setShowOnboarding(false)}
        userId={user?.id || 'current_user'}
      />
      
      {/* Trending Topics Sidebar */}
      <TrendingTopics 
        trendingHashtags={trendingHashtags}
        trendingKeywords={trendingKeywords}
        onHashtagClick={(hashtag) => console.log('Search hashtag:', hashtag)}
        onKeywordClick={(keyword) => console.log('Search keyword:', keyword)}
      />
      
      <SEO
        title="Social Feed"
        description="Connect with the AI community. Share insights, discover trends, and engage with fellow AI enthusiasts, researchers, and developers in our social network."
        keywords="AI community, social network, AI discussions, machine learning community, AI trends, tech social media"
        canonical={`${window.location.origin}/`}
      />
      
      {/* Post Detail View - Center Column Only (Instant Like X.com) */}
      <div className={`absolute inset-0 z-40 bg-background overflow-y-auto ${
        selectedPost ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {selectedPost && (
          <div className="min-h-screen bg-background">
            {/* Header with Back Button */}
          {/* Post Detail Content */}
          <InlinePostDetail
            post={selectedPost}
            onBack={() => {
              console.log('🔙 Going back to feed (component)');
              // forceScrollFix(); // DISABLED - was causing auto-scrolling interference
              setSelectedPost(null);
            }}
            onLike={() => {
              console.log('❤️ Like post:', selectedPost.id);
              
              // Update the posts state to persist the like
              const isLiked = selectedPost.isLiked || false;
              updatePost(selectedPost.id, {
                isLiked: !isLiked,
                likes: isLiked ? selectedPost.likes - 1 : selectedPost.likes + 1
              });
              
              // Add visual feedback
              const likeBtn = document.querySelector('[data-action="like"]');
              if (likeBtn) {
                likeBtn.classList.add('text-red-500');
                setTimeout(() => likeBtn.classList.remove('text-red-500'), 2000);
              }
            }}
            onRepost={() => {
              console.log('🔁 Repost:', selectedPost.id);
              
              // Update the posts state to persist the repost
              const isReposted = selectedPost.isReposted || false;
              updatePost(selectedPost.id, {
                isReposted: !isReposted,
                reposts: isReposted ? (selectedPost.reposts || 0) - 1 : (selectedPost.reposts || 0) + 1
              });
              
              // Add visual feedback
              const repostBtn = document.querySelector('[data-action="repost"]');
              if (repostBtn) {
                repostBtn.classList.add('text-pink-500'); // Changed to pink
                setTimeout(() => repostBtn.classList.remove('text-pink-500'), 2000);
              }
            }}
            onShare={() => {
              console.log('📤 Share:', selectedPost.id);
              // Add visual feedback
              const shareBtn = document.querySelector('[data-action="share"]');
              if (shareBtn) {
                shareBtn.classList.add('text-blue-500');
                setTimeout(() => shareBtn.classList.remove('text-blue-500'), 2000);
              }
            }}
            onComment={(content: string) => {
              console.log('💬 Comment:', content);
              // Clear the comment input after posting
              const commentInput = document.querySelector('textarea[placeholder="Post your reply"]') as HTMLTextAreaElement;
              if (commentInput) {
                commentInput.value = '';
              }
            }}
          />
          </div>
        )}
      </div>

      {/* X.com Style Pull-to-Refresh - Wraps Entire Feed */}
      <RefreshableContent onRefresh={handleRefresh}>
        <div className={`min-h-screen bg-background ${
          selectedPost ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        }`}>
          {/* Header with Tabs */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
            <div className="flex">
              <button
                onClick={() => setActiveTab('social')}
                className={`flex-1 py-4 px-6 text-center font-semibold transition-colors relative ${
                  activeTab === 'social' 
                    ? 'text-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Social
                {activeTab === 'social' && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full" />
                )}
              </button>
              <button
                onClick={() => {
                  setActiveTab('marketplace');
                  navigate(ROUTE_PATHS.AI_NETWORK);
                }}
                className={`flex-1 py-4 px-6 text-center font-semibold transition-colors relative ${
                  activeTab === 'marketplace' 
                    ? 'text-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                AI Network
                {activeTab === 'marketplace' && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full" />
                )}
              </button>
            </div>
          </div>

      {/* Search Bar */}
      <div className="p-4 border-b border-border/50">
        <button
          onClick={() => navigate('/search')}
          className="w-full flex items-center gap-3 p-3 bg-muted/50 hover:bg-muted/70 rounded-full transition-colors text-left"
        >
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Search</span>
        </button>
      </div>

      {/* Inline Post Creator - X.com Style */}
      <InlinePostCreator 
        onSubmit={handlePostSubmit}
        onCancel={() => setIsPostExpanded(false)}
        isExpanded={isPostExpanded}
        onExpand={() => setIsPostExpanded(true)}
      />

      {/* Posts Feed */}
      <motion.div
          key={`posts-container-${posts.length}-${postsVersion}`}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="popLayout">
            {sortedPosts.map((post) => (
              <motion.div 
                key={post.id} 
                variants={staggerItem}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={springPresets.gentle}
                className="border-b border-border"
              >
                <PostCard 
                  post={post} 
                  onPostClick={() => {
                    console.log('💲 Setting selected post:', post.id);
                    
                    // SAVE SCROLL POSITION - Only for post detail navigation
                    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
                    console.log('💾 Saving scroll position when clicking post:', currentScroll);
                    sessionStorage.setItem('socialFeedScrollFromPost', currentScroll.toString());
                    console.log('💲 Setting selected post:', post.id);
                    
                    setSelectedPost(post);
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        </div>
        
        {/* Trending Topics Sidebar - Desktop Only */}
        <div className="hidden lg:block fixed right-4 top-20 w-80 z-20">
          <TrendingTopics 
            trendingHashtags={trendingHashtags}
            trendingKeywords={trendingKeywords}
            onHashtagClick={(hashtag) => {
              console.log('📍 Searching hashtag:', hashtag);
              // TODO: Implement hashtag search
            }}
            onKeywordClick={(keyword) => {
              console.log('🔍 Searching keyword:', keyword);
              // TODO: Implement keyword search
            }}
          />
        </div>
      </RefreshableContent>
    </div>
  );
}