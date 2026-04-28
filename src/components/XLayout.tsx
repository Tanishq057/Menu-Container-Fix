import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useRefresh } from '@/contexts/RefreshContext';
import { PostCreationModal } from './PostCreationModal';
import { LogoDropdownMenu } from './LogoDropdownMenu';
import { motion } from 'framer-motion';
import {
  Home,
  MessageSquare,
  ShoppingBag,
  Users,
  User as UserIcon,
  Settings,
  Crown,
  Bookmark,
  Search,
  Bell,
  Mail,
  MoreHorizontal,
  PlusCircle,
  Upload,
  BarChart3,
  Sparkles,
  LogOut,
  LogIn,
  Plus,
  UserPlus,
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { ROUTE_PATHS } from '@/lib/index';
import { useAuth } from '@/hooks/useAuth';
import { useDoubleClickRefresh } from '@/hooks/useDoubleClickRefresh';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

import Social from '@/pages/Social';
import Marketplace from '@/pages/Marketplace';
import { Badge } from '@/components/ui/badge';
import { FollowManager, User as UserType } from '@/lib/followSystem';

interface XLayoutProps {
  children: React.ReactNode;
}

export function XLayout({ children }: XLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPublishOptions, setShowPublishOptions] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showLogoMenu, setShowLogoMenu] = useState(false);
  const [showProfileOptions, setShowProfileOptions] = useState(false);

  const [suggestedUsers, setSuggestedUsers] = useState<UserType[]>([]);
  const [forceUpdate, setForceUpdate] = useState(0);
  const profileOptionsRef = useRef<HTMLDivElement>(null);
  
  // Get refresh functions from context
  const { refreshSocialFeed, refreshAITools, isSocialRefreshing, isAIRefreshing } = useRefresh();
  
  // Refresh functionality for Social feed
  const socialRefresh = useDoubleClickRefresh({
    onRefresh: refreshSocialFeed
  });
  
  // Refresh functionality for AI Network feed
  const aiNetworkRefresh = useDoubleClickRefresh({
    onRefresh: refreshAITools
  });
  
  // Initialize suggested users
  useEffect(() => {
    setSuggestedUsers(FollowManager.getSuggestedUsers(10));
  }, [forceUpdate]);
  
  // Simulate new content availability (for demo)
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        socialRefresh.simulateNewContent();
      }
      if (Math.random() > 0.8) {
        aiNetworkRefresh.simulateNewContent();
      }
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);
  
  // Add swipe gesture for mobile sidebar (X.com style)
  useSwipeGesture({
    onSwipeRight: () => {
      // Open sidebar on mobile
      setShowLogoMenu(true);
    },
    onSwipeLeft: () => {
      // Close sidebar
      setShowLogoMenu(false);
    },
    threshold: 80
  });
  
  // Close profile options when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileOptionsRef.current && !profileOptionsRef.current.contains(event.target as Node)) {
        setShowProfileOptions(false);
      }
    };

    if (showProfileOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileOptions]);
  
  // Follow system handlers
  const handleFollow = (userId: string) => {
    FollowManager.follow(userId);
    // Update suggested users list to remove followed user
    setSuggestedUsers(FollowManager.getSuggestedUsers(10));
    setForceUpdate(prev => prev + 1);
  };
  
  const handleUserClick = (user: UserType) => {
    navigate(`/profile/${user.username}`);
  };
  

  
  // Check if we're on home page to show split-screen layout
  const isHomePage = location.pathname === ROUTE_PATHS.HOME;
  const isSocialPage = location.pathname === ROUTE_PATHS.SOCIAL;
  
  // Mock unread notifications count for mobile header
  const unreadCount = 3;
  const isAINetworkPage = location.pathname === ROUTE_PATHS.AI_NETWORK || location.pathname.startsWith('/tool/');

  const navigationItems = [
    { icon: Users, label: 'Social', path: ROUTE_PATHS.HOME }, // Main page - Social
    { icon: UserPlus, label: 'Clubs', path: ROUTE_PATHS.CLUBS },
    { icon: ShoppingBag, label: 'AI Network', path: ROUTE_PATHS.AI_NETWORK },
    { icon: MessageSquare, label: 'Messages', path: ROUTE_PATHS.MESSAGES },
    { icon: UserIcon, label: 'Profile', path: `/profile/${user?.username}` },
    { icon: Bookmark, label: 'Saved', path: ROUTE_PATHS.SAVED },
    { icon: Bell, label: 'Notifications', path: ROUTE_PATHS.NOTIFICATIONS },
    { icon: Sparkles, label: 'Dashboard', path: ROUTE_PATHS.DASHBOARD },
    { icon: Crown, label: 'Premium', path: ROUTE_PATHS.PREMIUM },
    { icon: HelpCircle, label: 'Help Centre', path: ROUTE_PATHS.HELP_CENTRE },
    { icon: Settings, label: 'Settings & Privacy', path: ROUTE_PATHS.SETTINGS },
  ];

  return (
    <div className="min-h-screen bg-background relative">

      

      
      {/* Mobile Header - Only visible on mobile */}
      <div className="lg:hidden sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          {/* X.com Style: User Profile Icon (Left) */}
          <div className="relative">
            <button 
              onClick={() => setShowLogoMenu(!showLogoMenu)}
              className="hover:bg-accent/50 rounded-full p-1 transition-colors"
            >
              <Avatar className="w-8 h-8">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-sm font-medium">{user?.name?.[0] || 'U'}</AvatarFallback>
              </Avatar>
            </button>
          </div>
          
          {/* X.com Style: Centered App Name */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <span className="text-lg font-bold">JD Chase</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-10 w-10 p-0"
              onClick={() => navigate(ROUTE_PATHS.SEARCH)}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-10 w-10 p-0 relative"
              onClick={() => navigate(ROUTE_PATHS.NOTIFICATIONS)}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex max-w-7xl mx-auto">
        
        {/* Left Sidebar - Hidden on mobile, visible on desktop */}
        <div className="hidden lg:flex lg:w-64 xl:w-80 lg:fixed lg:h-screen lg:border-r lg:border-border lg:bg-background/95 lg:backdrop-blur-sm">
          <div className="flex flex-col h-full p-4">
            
            {/* Logo */}
            <div className="mb-8 mt-2 relative">
              <button 
                onClick={() => setShowLogoMenu(!showLogoMenu)}
                className="flex items-center gap-3 hover:bg-accent/50 rounded-lg p-2 -m-2 transition-colors w-full"
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">S</span>
                </div>
                <span className="linkedin-heading-lg">JD Chase</span>
              </button>

            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">
              {navigationItems.map((item) => {
                const isSocialItem = item.label === 'Social';
                const isAINetworkItem = item.label === 'AI Network';
                const hasNewContent = (isSocialItem && socialRefresh.hasNewContent) || 
                                    (isAINetworkItem && aiNetworkRefresh.hasNewContent);
                const isRefreshing = (isSocialItem && (socialRefresh.isRefreshing || isSocialRefreshing)) || 
                                   (isAINetworkItem && (aiNetworkRefresh.isRefreshing || isAIRefreshing));
                
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-4 px-4 py-3 rounded-full transition-all hover:bg-accent/50 ${
                        isActive ? 'font-bold bg-accent' : 'font-medium'
                      }`
                    }
                    onClick={(e) => {
                      // Handle double-click refresh for Social and AI Network
                      // Handle double-click refresh for Social and AI Network
                      if (isSocialItem) {
                        socialRefresh.handleDoubleClick();
                      } else if (isAINetworkItem) {
                        aiNetworkRefresh.handleDoubleClick();
                      }
                    }}
                  >
                    <div className="relative">
                      <item.icon className={`w-6 h-6 ${isRefreshing ? 'animate-pulse' : ''}`} />
                      {/* Blue dot indicator for new content */}
                      {hasNewContent && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                      )}
                    </div>
                    <span className="text-xl">{item.label}</span>
                    {isRefreshing && (
                      <div className="ml-auto">
                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </NavLink>
                );
              })}
              
              <button
                onClick={() => setShowPublishOptions(true)}
                className="flex items-center gap-4 px-4 py-3 rounded-full transition-all hover:bg-accent/50 font-medium w-full text-left"
              >
                <PlusCircle className="w-6 h-6" />
                <span className="linkedin-body-lg">Publish</span>
              </button>
            </nav>

            {/* User Profile Section */}
            <div className="mt-auto pt-4 border-t border-border">
              {user ? (
                <div className="relative" ref={profileOptionsRef}>
                  <div className="flex items-center gap-3 p-3 rounded-full hover:bg-accent/50 transition-colors w-full">
                    {/* Profile Avatar and Name - Clickable to go to profile */}
                    <button
                      onClick={() => navigate(`/profile/${user.username}`)}
                      className="flex items-center gap-3 flex-1 text-left hover:opacity-80 transition-opacity"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-bold">{user.username?.charAt(0).toUpperCase()}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-sm text-muted-foreground">@{user.username}</p>
                      </div>
                    </button>
                    
                    {/* Three Dots Menu */}
                    <button
                      onClick={() => setShowProfileOptions(!showProfileOptions)}
                      className="p-2 hover:bg-accent/50 rounded-full transition-colors"
                    >
                      <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Profile Options Dropdown */}
                  {showProfileOptions && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-full left-0 right-0 mb-2 bg-card border border-border rounded-2xl shadow-lg overflow-hidden"
                    >
                      {/* Account Management Options */}
                      <button
                        onClick={() => {
                          navigate(ROUTE_PATHS.SIGNUP);
                          setShowProfileOptions(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors w-full text-left"
                      >
                        <UserPlus className="w-5 h-5" />
                        <span>Create new account</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          navigate(ROUTE_PATHS.LOGIN);
                          setShowProfileOptions(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors w-full text-left"
                      >
                        <LogIn className="w-5 h-5" />
                        <span>Log into existing account</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          // Switch account functionality - for demo, just show alert
                          alert('Switch account functionality - would show list of logged in accounts');
                          setShowProfileOptions(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors w-full text-left"
                      >
                        <RefreshCw className="w-5 h-5" />
                        <span>Switch account</span>
                      </button>
                      
                      <div className="border-t border-border">
                        <button
                          onClick={() => {
                            navigate(ROUTE_PATHS.SETTINGS);
                            setShowProfileOptions(false);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors w-full text-left"
                        >
                          <Settings className="w-5 h-5" />
                          <span>Settings & Privacy</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            logout();
                            setShowProfileOptions(false);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors w-full text-left text-destructive"
                        >
                          <LogOut className="w-5 h-5" />
                          <span>Log out @{user.username}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Button
                    onClick={() => navigate('/login')}
                    variant="outline"
                    className="w-full rounded-full"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Log in
                  </Button>
                  <Button
                    onClick={() => navigate('/signup')}
                    className="w-full rounded-full"
                  >
                    Sign up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 lg:ml-64 xl:ml-80">
          <div className="flex">
            {/* Center Content */}
            <div className={`flex-1 w-full ${(isHomePage || isSocialPage) ? 'lg:max-w-2xl lg:border-r lg:border-border' : isAINetworkPage ? 'max-w-none' : 'lg:max-w-4xl'} min-h-screen pb-20 lg:pb-0`}>
              {children}
            </div>

            {/* Right Sidebar - Show on home page and social page */}
            {(isHomePage || isSocialPage) && (
                <div className="w-80 p-4 space-y-4 hidden lg:block">
                  {/* Search */}
                  <div className="sticky top-4">
                    <button 
                      onClick={() => navigate(ROUTE_PATHS.SEARCH)}
                      className="w-full relative"
                    >
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <div className="pl-12 h-12 bg-muted/50 border-none rounded-full flex items-center text-muted-foreground hover:bg-muted/70 transition-colors cursor-pointer">
                          Search JD Chase
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Trending AI Tools */}
                  <div className="bg-card rounded-2xl border border-border p-4">
                    <h3 className="text-xl font-bold mb-4">Trending AI Tools</h3>
                    <div className="space-y-3">
                      {[
                        { name: 'GPT-4 Turbo', category: 'LLM', posts: '12.5K posts' },
                        { name: 'DALL-E 3', category: 'Image Generation', posts: '8.2K posts' },
                        { name: 'Claude 3', category: 'AI Assistant', posts: '6.1K posts' },
                        { name: 'Midjourney V6', category: 'Art Generation', posts: '4.8K posts' },
                      ].map((tool, index) => (
                        <div key={index} className="hover:bg-accent/50 p-2 rounded-lg cursor-pointer transition-colors">
                          <p className="font-semibold">{tool.name}</p>
                          <p className="text-sm text-muted-foreground">{tool.category}</p>
                          <p className="text-xs text-muted-foreground">{tool.posts}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Who to Follow - Enhanced */}
                  <div className="bg-card rounded-2xl border border-border p-4">
                    <h3 className="text-xl font-bold mb-4">Who to follow</h3>
                    <div className="space-y-3">
                      {suggestedUsers.map((user) => (
                        <div key={user.id} className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                            onClick={() => handleUserClick(user)}
                          >
                            <span className="text-primary font-bold">{user.name.charAt(0)}</span>
                          </div>
                          <div className="flex-1 cursor-pointer" onClick={() => handleUserClick(user)}>
                            <div className="flex items-center gap-1">
                              <p className="font-semibold hover:underline">{user.name}</p>
                              {user.verified && <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-primary-foreground text-xs">✓</span>
                              </div>}
                            </div>
                            <p className="text-sm text-muted-foreground hover:underline">@{user.username}</p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFollow(user.id);
                            }}
                          >
                            Follow
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="flex items-center justify-around py-2 px-4 safe-area-pb">
          {/* Navigation Items */}
          {[
            { icon: Users, path: ROUTE_PATHS.HOME, label: 'Social' },
            { icon: UserPlus, path: ROUTE_PATHS.CLUBS, label: 'Clubs' },
            { icon: ShoppingBag, path: ROUTE_PATHS.AI_NETWORK, label: 'AI Network' },
            { icon: MessageSquare, path: ROUTE_PATHS.MESSAGES, label: 'Messages' }
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-colors min-w-0 flex-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-xs font-medium truncate max-w-full">{item.label}</span>
            </NavLink>
          ))}
          
          {/* Publish Button - Opens Modal */}
          <button
            onClick={() => setShowPublishOptions(true)}
            className="flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-colors min-w-0 flex-1 text-muted-foreground hover:text-primary"
          >
            <Plus className="w-5 h-5 flex-shrink-0" />
            <span className="text-xs font-medium truncate max-w-full">Publish</span>
          </button>
        </div>
      </div>

      {/* Mobile Safe Area Bottom Padding */}
      <div className="lg:hidden h-20" />
      
      {/* Logo Dropdown Menu - Rendered at root level for proper z-index */}
      <LogoDropdownMenu 
        isOpen={showLogoMenu}
        onClose={() => setShowLogoMenu(false)}
        onShowPublishOptions={() => setShowPublishOptions(true)}
      />

      {/* Publish Options Modal */}
      {showPublishOptions && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">What would you like to publish?</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPublishOptions(false)}
                className="h-8 w-8 p-0"
              >
                <Plus className="h-4 w-4 rotate-45" />
              </Button>
            </div>
            
            <div className="p-6 space-y-4">
              <button 
                onClick={() => {
                  navigate(ROUTE_PATHS.PUBLISH);
                  setShowPublishOptions(false);
                }}
                className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-accent/50 transition-colors text-left"
              >
                <div className="w-14 h-14 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                  <Upload className="w-7 h-7" />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg">AI Tool / Model</h3>
                  <p className="text-sm opacity-90">Publish your AI model, tool, or API to the AI Network</p>
                </div>
              </button>
              
              <button 
                onClick={() => {
                  setShowCreatePost(true);
                  setShowPublishOptions(false);
                }}
                className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-accent/50 transition-colors text-left"
              >
                <div className="w-14 h-14 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                  <Plus className="w-7 h-7" />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg">Post</h3>
                  <p className="text-sm opacity-90">Share your thoughts, updates, or insights with the community</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Creation Modal */}
      {showCreatePost && (
        <PostCreationModal
          isOpen={showCreatePost}
          onClose={() => setShowCreatePost(false)}
        />
      )}
      


    </div>
  );
}