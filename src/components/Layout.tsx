import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Home,
  ShoppingBag,
  Users,
  MessageSquare,
  PlusSquare,
  Bell,
  TrendingUp,
  Menu,
  X,
  ChevronRight,
  User as UserIcon,
  LogOut,
  Sparkles,
  Upload,
  PlusCircle
} from 'lucide-react';
import { ROUTE_PATHS, formatCompactNumber } from '@/lib/index';
import { useAuth } from '@/hooks/useAuth';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showPublishOptions, setShowPublishOptions] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(64);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []);

  const navItems = [
    { label: 'Home', path: ROUTE_PATHS.HOME, icon: Home },
    { label: 'AI Network', path: ROUTE_PATHS.HOME, icon: ShoppingBag },
    { label: 'Social', path: ROUTE_PATHS.SOCIAL, icon: Users },
    { label: 'Messages', path: ROUTE_PATHS.MESSAGES, icon: MessageSquare },
  ];

  const trendingTopics = [
    { name: '#QuantumLLM', posts: '12.4k' },
    { name: '#MorganFeedConf', posts: '8.2k' },
    { name: '#AutoAgents2026', posts: '5.1k' },
    { name: '#EthicalAI', posts: '3.9k' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation Header */}
      <header
        ref={headerRef}
        className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md transition-all duration-300"
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center gap-8">
              <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                  <Sparkles size={24} />
                </div>
                <span className="hidden sm:block text-xl font-bold tracking-tight text-foreground">
                  JD Chase
                </span>
              </Link>

              {/* Desktop Search Bar */}
              <div className="hidden md:flex relative group">
                <div className={`flex items-center bg-muted rounded-full px-4 py-2 transition-all duration-200 border ${isSearchFocused ? 'ring-2 ring-primary/20 border-primary w-80' : 'border-transparent w-64'}`}>
                  <Search className="text-muted-foreground mr-2" size={18} />
                  <input
                    type="text"
                    placeholder="Search tools, models, or people..."
                    className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground"
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                  />
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    }`
                  }
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            {/* User Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowPublishOptions(true)}
                className="hidden lg:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
              >
                <PlusSquare size={18} />
                <span>Publish</span>
              </button>

              <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                <Bell size={22} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
              </button>

              {user ? (
                <div className="flex items-center gap-3 pl-2 border-l border-border">
                  <Link 
                    to={ROUTE_PATHS.PROFILE.replace(':username', user.username)}
                    className="flex items-center gap-3 group"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary/40 transition-all"
                    />
                    <div className="hidden xl:block">
                      <p className="text-xs font-semibold leading-none">{user.name}</p>
                      <p className="text-[10px] text-muted-foreground">@{user.username}</p>
                    </div>
                  </Link>
                  <button 
                    onClick={() => logout()}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-sm font-semibold bg-secondary text-secondary-foreground px-5 py-2 rounded-full hover:bg-accent transition-colors"
                >
                  Sign In
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-muted-foreground"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background animate-in slide-in-from-top duration-300">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-4 p-4 rounded-xl text-foreground hover:bg-muted"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon size={22} className="text-primary" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setShowPublishOptions(true);
                }}
                className="flex items-center gap-4 p-4 rounded-xl bg-primary text-primary-foreground w-full text-left"
              >
                <PlusSquare size={22} />
                <span className="font-semibold">Publish</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Layout - Proper Desktop Grid */}
      <main
        style={{ paddingTop: `${headerHeight}px` }}
        className="min-h-screen bg-background"
      >
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-lg border-t border-border flex justify-around items-center h-16 z-50 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        ))}
        {user && (
          <NavLink
            to={ROUTE_PATHS.PROFILE.replace(':username', user.username)}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            <UserIcon size={20} />
            <span className="text-[10px] font-medium">Profile</span>
          </NavLink>
        )}
      </nav>
      
      {/* Publish Options Modal */}
      {showPublishOptions && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">What would you like to publish?</h2>
              <button 
                onClick={() => setShowPublishOptions(false)}
                className="rounded-full w-8 h-8 p-0 hover:bg-accent transition-colors flex items-center justify-center text-xl font-bold"
              >
                ×
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <button 
                onClick={() => {
                  setShowPublishOptions(false);
                  navigate(ROUTE_PATHS.PUBLISH);
                }}
                className="w-full p-5 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all flex items-center gap-4"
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
                  setShowPublishOptions(false);
                  setShowCreatePost(true);
                }}
                className="w-full p-5 bg-secondary text-secondary-foreground rounded-xl font-semibold border border-border hover:bg-accent transition-all flex items-center gap-4"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center">
                  <PlusCircle className="w-7 h-7" />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg">Post</h3>
                  <p className="text-sm text-muted-foreground">Share your thoughts, updates, or insights with the community</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* X.com Style Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-12 bg-black/30 backdrop-blur-[2px]">
          <div className="bg-card border border-border rounded-2xl w-full max-w-2xl mx-4 shadow-2xl animate-in slide-in-from-top-4 duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">Create Post</h2>
              <button 
                onClick={() => setShowCreatePost(false)}
                className="rounded-full w-8 h-8 p-0 hover:bg-accent transition-colors flex items-center justify-center text-xl font-bold"
              >
                ×
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              <div className="flex gap-4">
                {/* User Avatar */}
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                
                {/* Post Content */}
                <div className="flex-1 space-y-6">
                  <textarea
                    placeholder="What's happening in AI?"
                    className="w-full min-h-[200px] p-4 bg-transparent border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 text-xl placeholder:text-muted-foreground"
                    maxLength={280}
                  />
                  
                  {/* Post Options */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-6">
                      <button className="text-primary hover:bg-primary/10 p-3 rounded-full transition-colors text-lg">
                        📷 Photo
                      </button>
                      <button className="text-primary hover:bg-primary/10 p-3 rounded-full transition-colors text-lg">
                        🔗 Link
                      </button>
                      <button className="text-primary hover:bg-primary/10 p-3 rounded-full transition-colors text-lg">
                        #️⃣ Tag
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-lg text-muted-foreground">280</span>
                      <button 
                        className="rounded-full px-8 py-3 bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-50 text-lg"
                        onClick={() => {
                          // Add post logic here
                          setShowCreatePost(false);
                        }}
                      >
                        Post
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
