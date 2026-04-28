import React, { useState, useEffect } from 'react';
import { Search, ArrowLeft, Users, Hash, Zap } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface SearchResult {
  id: string;
  type: 'account' | 'post' | 'aitool';
  content: any;
}

interface Account {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  isVerified: boolean;
  isFollowing: boolean;
}

interface Post {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    isVerified: boolean;
  };
  content: string;
  timestamp: string;
  likes: number;
  reposts: number;
  replies: number;
}

interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  users: number;
  isPremium: boolean;
  logo: string;
}

const SearchResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [activeTab, setActiveTab] = useState<'accounts' | 'posts' | 'aitools' | 'whoToFollow'>('accounts');
  const [searchQuery, setSearchQuery] = useState(query);

  // Mock data
  const mockAccounts: Account[] = [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      username: 'sarahchen_ai',
      avatar: '/api/placeholder/40/40',
      bio: 'AI Researcher at MIT. Working on machine learning and neural networks.',
      followers: 15400,
      isVerified: true,
      isFollowing: false
    },
    {
      id: '2',
      name: 'Alex Rodriguez',
      username: 'alexr_dev',
      avatar: '/api/placeholder/40/40',
      bio: 'Full Stack Developer. Building the future with code.',
      followers: 8200,
      isVerified: false,
      isFollowing: true
    },
    {
      id: '3',
      name: 'Emma Thompson',
      username: 'emmathompson',
      avatar: '/api/placeholder/40/40',
      bio: 'Climate Scientist. Passionate about environmental research.',
      followers: 22100,
      isVerified: true,
      isFollowing: false
    }
  ];

  const mockPosts: Post[] = [
    {
      id: '1',
      author: {
        name: 'Dr. Sarah Chen',
        username: 'sarahchen_ai',
        avatar: '/api/placeholder/40/40',
        isVerified: true
      },
      content: 'Just published a new paper on transformer architectures. The future of AI is looking incredibly promising! 🚀',
      timestamp: '2h',
      likes: 234,
      reposts: 45,
      replies: 12
    },
    {
      id: '2',
      author: {
        name: 'Alex Rodriguez',
        username: 'alexr_dev',
        avatar: '/api/placeholder/40/40',
        isVerified: false
      },
      content: 'Working on a new React project with the latest AI integration. The possibilities are endless when you combine modern web tech with AI.',
      timestamp: '4h',
      likes: 156,
      reposts: 23,
      replies: 8
    }
  ];

  const mockAITools: AITool[] = [
    {
      id: '1',
      name: 'GPT-4 Assistant',
      description: 'Advanced language model for text generation, analysis, and conversation.',
      category: 'Language Model',
      rating: 4.8,
      users: 1200000,
      isPremium: true,
      logo: '/api/placeholder/40/40'
    },
    {
      id: '2',
      name: 'DALL-E 3',
      description: 'AI-powered image generation from text descriptions.',
      category: 'Image Generation',
      rating: 4.6,
      users: 800000,
      isPremium: true,
      logo: '/api/placeholder/40/40'
    },
    {
      id: '3',
      name: 'Code Copilot',
      description: 'AI pair programmer that helps you write better code faster.',
      category: 'Development',
      rating: 4.7,
      users: 950000,
      isPremium: false,
      logo: '/api/placeholder/40/40'
    }
  ];

  const whoToFollowUsers = mockAccounts.filter(account => !account.isFollowing).slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/results?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleFollowToggle = (accountId: string) => {
    // In a real app, this would make an API call
    console.log('Toggle follow for account:', accountId);
  };

  const tabs = [
    { id: 'accounts', label: 'Accounts', icon: Users },
    { id: 'posts', label: 'Posts', icon: Hash },
    { id: 'aitools', label: 'AI Tools', icon: Zap },
    { id: 'whoToFollow', label: 'Who to Follow', icon: Users }
  ];

  const renderAccounts = () => (
    <div className="space-y-4">
      {mockAccounts.map((account) => (
        <div key={account.id} className="bg-card rounded-lg border p-4">
          <div className="flex items-start justify-between">
            <button
              onClick={() => navigate(`/profile/${account.username}`)}
              className="flex items-start gap-3 flex-1 text-left"
            >
              <img
                src={account.avatar}
                alt={account.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold truncate">{account.name}</span>
                  {account.isVerified && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">@{account.username}</p>
                <p className="text-sm mt-1 line-clamp-2">{account.bio}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {account.followers.toLocaleString()} followers
                </p>
              </div>
            </button>
            <button
              onClick={() => handleFollowToggle(account.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                account.isFollowing
                  ? "bg-muted text-foreground hover:bg-muted/80"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
            >
              {account.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPosts = () => (
    <div className="space-y-4">
      {mockPosts.map((post) => (
        <div key={post.id} className="bg-card rounded-lg border p-4">
          <div className="flex items-start gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 mb-1">
                <span className="font-medium">{post.author.name}</span>
                {post.author.isVerified && (
                  <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
                <span className="text-muted-foreground">@{post.author.username}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">{post.timestamp}</span>
              </div>
              <p className="text-sm mb-3">{post.content}</p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span>{post.replies} replies</span>
                <span>{post.reposts} reposts</span>
                <span>{post.likes} likes</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAITools = () => (
    <div className="space-y-4">
      {mockAITools.map((tool) => (
        <div key={tool.id} className="bg-card rounded-lg border p-4">
          <div className="flex items-start gap-4">
            <img
              src={tool.logo}
              alt={tool.name}
              className="w-12 h-12 rounded-lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{tool.name}</h3>
                {tool.isPremium && (
                  <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                    Premium
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-2">{tool.description}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{tool.category}</span>
                <span>★ {tool.rating}</span>
                <span>{(tool.users / 1000000).toFixed(1)}M users</span>
              </div>
            </div>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              Try Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderWhoToFollow = () => (
    <div className="space-y-4">
      {whoToFollowUsers.map((user) => (
        <div key={user.id} className="bg-card rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(`/profile/${user.username}`)}
              className="flex items-center gap-3 flex-1 text-left"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-medium truncate">{user.name}</span>
                  {user.isVerified && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                <p className="text-xs text-muted-foreground truncate">{user.bio}</p>
                <p className="text-xs text-muted-foreground">{user.followers.toLocaleString()} followers</p>
              </div>
            </button>
            <button
              onClick={() => handleFollowToggle(user.id)}
              className="px-4 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Follow
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'accounts':
        return renderAccounts();
      case 'posts':
        return renderPosts();
      case 'aitools':
        return renderAITools();
      case 'whoToFollow':
        return renderWhoToFollow();
      default:
        return renderAccounts();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-muted rounded-full border-0 focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </form>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors relative",
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4">
        {query && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">
              Search results for "{query}"
            </h2>
            <p className="text-sm text-muted-foreground">
              Showing results in {tabs.find(t => t.id === activeTab)?.label}
            </p>
          </div>
        )}
        
        {renderContent()}
      </div>
    </div>
  );
};

export default SearchResultsPage;